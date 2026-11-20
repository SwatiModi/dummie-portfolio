const fs = require('fs');
const path = require('path');
const {chromium} = require('playwright');
const root = path.resolve(__dirname,'..');
(async () => {
  const browser = await chromium.launch({executablePath:'/usr/local/bin/chromium',headless:true,args:['--no-sandbox']});
  try {
    const page = await browser.newPage();
    const previews = {};
    for (const filename of fs.readdirSync(path.join(root,'assets/posts')).filter(name => name.endsWith('.svg'))) {
      const slug = filename.slice(0,-4);
      const source = fs.readFileSync(path.join(root,'assets/posts',filename),'utf8');
      previews[slug] = await page.evaluate(({source,slug}) => {
        const doc = new DOMParser().parseFromString(source,'image/svg+xml');
        const svg = doc.documentElement;
        svg.setAttribute('aria-hidden','true');
        svg.setAttribute('focusable','false');
        const mark = (selector,className,delay = 0) => {
          svg.querySelectorAll(selector).forEach((node,index) => {
            node.setAttribute('class',className);
            node.setAttribute('style',`--delay:${index * delay}s`);
          });
        };
        if (slug === 'lsm_trees') {
          mark('g[fill="#b87959"] circle','diagram-write',.12);
          mark('g[fill="#b87959"] rect','diagram-merge');
        } else if (slug === 'go-select-demystified') {
          mark('g[fill="#b87755"] circle:nth-child(2)','diagram-channel');
          mark('g[fill="#b87755"] circle:nth-child(4)','diagram-deliver');
        } else if (slug === 'serialization-vs-encoding-vs-marshaling') {
          mark('g[stroke] rect','diagram-stage',.4);
          mark('text','diagram-code',.06);
        } else if (slug === 'serialization-at-scale-techniques-for-high-throughput-systems') {
          mark('g[fill="#ba7c59"] rect','diagram-batch',.12);
          mark('g[fill="none"] rect:nth-of-type(2),g[fill="none"] rect:nth-of-type(3),g[fill="none"] rect:nth-of-type(4)','diagram-stage',.22);
        } else if (slug === 'technical-deep-dive-scaling-go-app') {
          mark('g rect[fill]','diagram-bar',.15);
          mark('path[stroke="#b97952"]','diagram-trend');
        } else if (slug === 'golang-unbuffered-channels') {
          mark('svg > rect[fill="#bd815d"]','diagram-transfer');
        } else if (slug === 'go-concurrency--locks-lock-free-and-everything-in-between') {
          mark('rect[fill="#c3d1b0"]','diagram-lock');
          mark('g[fill="#b47e57"] circle','diagram-wait',.18);
        } else if (slug === 'metric-cardinality-counter-in-timeseries-database') {
          mark('g[fill="#b88059"] rect','diagram-bar',.16);
          mark('rect[fill="url(#dots)"]','diagram-count');
        } else if (slug === 'virtual-background-app') {
          mark('rect[fill="#c6d7bb"],path[fill="#8eab7c"]','diagram-background',.1);
          mark('g[fill="#f8f6ed"] circle,g[fill="#f8f6ed"] path','diagram-subject',.05);
        } else if (slug === 'google-mediapipe') {
          mark('g[fill="#b87b54"] circle','diagram-landmark',.06);
          mark('g[fill="none"] path','diagram-pose');
        }
        return new XMLSerializer().serializeToString(svg);
      },{source,slug});
    }
    fs.writeFileSync(path.join(root,'article-previews.js'),`const articlePreviews = ${JSON.stringify(previews,null,2)};\n`);
    console.log(`Built ${Object.keys(previews).length} interactive SVG previews.`);
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error);process.exit(1);});
