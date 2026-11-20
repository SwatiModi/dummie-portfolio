const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {execFileSync} = require('child_process');
const {chromium} = require('playwright');
const root = path.resolve(__dirname,'..');
const origin = 'https://swatimodi.com';
const get = url => execFileSync('curl',['--fail','--location','--silent','--show-error','--max-time','40',url],{maxBuffer:30 * 1024 * 1024});
const escape = value => String(value).replace(/[&<>"']/g,char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

(async () => {
  const sitemap = get(`${origin}/sitemap.xml`).toString();
  const urls = [...sitemap.matchAll(/<loc>(https:\/\/swatimodi\.com\/posts\/[^<]+\/)<\/loc>/g)].map(match => match[1]);
  if (!urls.length) throw new Error('No posts found in sitemap');
  const browser = await chromium.launch({executablePath:'/usr/local/bin/chromium',headless:true,args:['--no-sandbox']});
  const page = await browser.newPage();
  const posts = [];
  const sources = [];
  const imageCache = new Map();
  try {
    for (const url of urls) {
      const source = get(url).toString();
      const slug = new URL(url).pathname.split('/').filter(Boolean).pop();
      const parsed = await page.evaluate(({source,url,urls}) => {
        const doc = new DOMParser().parseFromString(source,'text/html');
        const content = doc.querySelector('.post-content');
        if (!content) throw new Error(`Missing article body: ${url}`);
        const title = doc.querySelector('.post-title h1')?.textContent.trim();
        const published = doc.querySelector('meta[property="article:published_time"]')?.content;
        const date = doc.querySelector('.post-meta time')?.textContent.trim();
        const authors = [...doc.querySelectorAll('.post-meta .authors a')].map(author => author.textContent.trim().replace(/-/g,' '));
        const tags = [...doc.querySelectorAll('.post-meta .tags a')].map(tag => tag.textContent.trim());
        const description = doc.querySelector('meta[name="description"]')?.content || '';
        if (!title || !published || !date) throw new Error(`Missing article metadata: ${url}`);
        content.querySelectorAll('script,style,link,object,embed,form,input,button,.heading-link').forEach(node => node.remove());
        content.querySelectorAll('iframe').forEach(frame => {
          const link = doc.createElement('a');
          link.href = new URL(frame.getAttribute('src'),url).href;
          link.textContent = frame.title || 'Watch the original embedded video';
          const paragraph = doc.createElement('p');
          paragraph.append(link);
          frame.replaceWith(paragraph);
        });
        const text = content.textContent.replace(/\s+/g,' ').trim();
        const allowed = new Set(['DIV','SPAN','P','BR','HR','H1','H2','H3','H4','H5','H6','UL','OL','LI','STRONG','EM','B','I','S','DEL','SUP','SUB','BLOCKQUOTE','PRE','CODE','TABLE','THEAD','TBODY','TFOOT','TR','TH','TD','A','IMG','FIGURE','FIGCAPTION','DETAILS','SUMMARY','VIDEO','SOURCE']);
        const images = [];
        for (const node of [...content.querySelectorAll('*')]) {
          if (!allowed.has(node.tagName)) {
            node.replaceWith(...node.childNodes);
            continue;
          }
          const attributes = [...node.attributes];
          const safe = new Set(['id','href','src','alt','title','width','height','colspan','rowspan','scope','start','type','controls','poster']);
          attributes.forEach(attribute => {
            if (!safe.has(attribute.name)) node.removeAttribute(attribute.name);
          });
          if (node.tagName === 'PRE') {
            node.setAttribute('tabindex','0');
            node.setAttribute('aria-label','Code example');
          }
          for (const attribute of ['href','src','poster']) {
            if (!node.hasAttribute(attribute)) continue;
            const value = node.getAttribute(attribute);
            if (attribute === 'href' && value.startsWith('#')) continue;
            const resolved = new URL(value,url);
            if (!['https:','http:','mailto:'].includes(resolved.protocol)) {
              node.removeAttribute(attribute);
              continue;
            }
            if (attribute === 'href' && urls.includes(resolved.origin + resolved.pathname)) {
              node.setAttribute(attribute,resolved.pathname + resolved.search + resolved.hash);
            } else if (attribute === 'href' && resolved.origin === new URL(url).origin && resolved.pathname === '/about/') {
              node.setAttribute(attribute,'/about');
            } else {
              node.setAttribute(attribute,resolved.href);
            }
          }
          if (node.tagName === 'A' && /^https?:/.test(node.getAttribute('href') || '')) node.setAttribute('rel','noopener noreferrer');
          if (node.tagName === 'IMG') {
            images.push({url:node.getAttribute('src'),alt:node.getAttribute('alt') || ''});
            node.setAttribute('loading','lazy');
            node.setAttribute('decoding','async');
          }
        }
        return {title,published,date,authors,tags,description,text,html:content.innerHTML,images};
      },{source,url,urls});
      let body = parsed.html;
      const assets = [];
      for (const image of parsed.images) {
        if (!image.url) continue;
        let local = imageCache.get(image.url);
        if (!local) {
          const extension = path.extname(new URL(image.url).pathname).toLowerCase();
          if (!['.png','.jpg','.jpeg','.gif','.webp','.svg'].includes(extension)) throw new Error(`Unsupported image format: ${image.url}`);
          const bytes = get(image.url);
          const signature = bytes.subarray(0,100).toString();
          if (signature.includes('<!DOCTYPE html') || signature.includes('<html')) throw new Error(`Image URL returned HTML: ${image.url}`);
          local = `/assets/posts/imported/${crypto.createHash('sha256').update(image.url).digest('hex').slice(0,16)}${extension}`;
          fs.mkdirSync(path.dirname(path.join(root,local)),{recursive:true});
          fs.writeFileSync(path.join(root,local),bytes);
          imageCache.set(image.url,local);
        }
        body = body.split(escape(image.url)).join(local);
        assets.push({source:image.url,local,alt:image.alt});
      }
      const externalUrl = parsed.text.split(/\s+/).length < 50 ? await page.evaluate(body => {
        const doc = new DOMParser().parseFromString(body,'text/html');
        return doc.querySelector('a[href^="https:"]')?.getAttribute('href') || null;
      },body) : null;
      const post = {slug,path:`/posts/${slug}`,title:parsed.title,published:parsed.published,date:parsed.date,authors:parsed.authors,tags:parsed.tags,description:parsed.description,words:parsed.text.split(/\s+/).length,externalUrl,preview:`/assets/posts/${slug}.svg`};
      posts.push(post);
      sources.push({url,title:post.title,sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),bodyTextSha256:crypto.createHash('sha256').update(parsed.text).digest('hex'),words:post.words,assets});
      const document = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<meta name="theme-color" content="#faf9f5">\n<meta name="description" content="${escape(post.description)}">\n<meta name="author" content="${escape(post.authors.join(', '))}">\n<meta property="og:type" content="article">\n<meta property="og:title" content="${escape(post.title)}">\n<meta property="og:description" content="${escape(post.description)}">\n<meta property="article:published_time" content="${escape(post.published)}">\n<link rel="canonical" href="${url}">\n<title>${escape(post.title)} — Swati Modi</title>\n<link rel="stylesheet" href="/styles.css">\n<script src="/wellbeing-content.js" defer></script>\n<script src="/books-content.js" defer></script>\n<script src="/posts-content.js" defer></script>\n<script src="/site.js" defer></script>\n<script src="/interactions.js" defer></script>\n</head>\n<body><div id="app"><div class="wrap"><main class="post-page"><a class="text-link" href="/notes#writing">← All writing</a><header class="post-heading"><p class="tiny-label">${escape(post.date)} · ${escape(post.authors.join(' & '))}</p><h1>${escape(post.title)}</h1></header><div class="post-body" data-post-content>${body}</div></main></div></div></body>\n</html>\n`;
      const directory = path.join(root,'posts',slug);
      fs.mkdirSync(directory,{recursive:true});
      fs.writeFileSync(path.join(directory,'index.html'),document);
      console.log(`${slug}: ${post.words} words, ${assets.length} images, authors: ${post.authors.join(', ')}`);
    }
    posts.sort((a,b) => b.published.localeCompare(a.published));
    fs.writeFileSync(path.join(root,'posts-content.js'),`const postsContent = ${JSON.stringify(posts,null,2)};\n`);
    fs.mkdirSync(path.join(root,'content'),{recursive:true});
    fs.writeFileSync(path.join(root,'content','article-sources.json'),JSON.stringify({importedAt:new Date().toISOString(),sitemap:`${origin}/sitemap.xml`,posts:sources},null,2)+'\n');
    console.log(`Imported ${posts.length} articles and ${imageCache.size} unique images.`);
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error);process.exit(1);});
