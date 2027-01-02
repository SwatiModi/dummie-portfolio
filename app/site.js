const path = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
const external = 'target="_blank" rel="noopener noreferrer"';
const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
const pages = {
  '/': 'Home',
  '/about': 'About',
  '/engineering': 'Engineering',
  '/wellbeing': 'Fitness & food',
  '/wellbeing/workouts': 'Exercises',
  '/wellbeing/recipes': 'What I cook',
  '/wellbeing/dead-taste-buds': 'Dead Taste Buds',
  '/notes': 'Notes',
  '/books': 'Books'
};
const postEntry = postsContent.find(post => post.path === path);
const recipeEntry = wellbeingContent.recipes.find(recipe => path === `/wellbeing/recipes/${recipe.id}`);
const importedPostContent = document.querySelector('[data-post-content]')?.innerHTML || '';
const page = pages[path] || (recipeEntry ? recipeEntry.title : postEntry ? 'Writing' : undefined);
document.title = `${postEntry ? postEntry.title : page || 'Page not found'} — Swati Modi`;
const active = name => path === name || name === '/wellbeing' && path.startsWith('/wellbeing/') || name === '/notes' && path.startsWith('/posts/');
const navLink = (href, text) => `<a href="${href}" ${active(href) ? 'class="active" aria-current="page"' : ''}>${text}</a>`;
const header = `<header class="header"><a class="brand" href="/" aria-label="Swati Modi home"><span class="monogram">sm.</span><span class="brand-name">Swati Modi</span></a><button class="menu" aria-expanded="false" aria-label="Open navigation" aria-controls="navigation">☰</button><nav class="nav" id="navigation" aria-label="Main navigation">${navLink('/about','About')}${navLink('/engineering','Engineering')}${navLink('/notes','Notes')}${navLink('/books','Books')}${navLink('/wellbeing','Fitness & food')}<button class="search-trigger" type="button" aria-haspopup="dialog">Find <kbd>⌘ K</kbd></button></nav></header>`;
const footer = `<footer class="footer"><span>© ${new Date().getFullYear()} Swati Modi</span><div class="socials"><a href="mailto:hello@swatimodi.com">Email ↗</a><a href="https://github.com/SwatiModi" ${external}>GitHub ↗</a><a href="https://www.linkedin.com/in/swati-modi/" ${external}>LinkedIn ↗</a></div></footer>`;

function heading(kicker, title, text, wellness = false) {
  return `<div class="page-heading"><div class="breadcrumb"><a href="/">Home</a><span>/</span>${wellness ? '<a href="/wellbeing">Fitness & food</a><span>/</span>' : ''}<span>${page || '404'}</span></div><div class="eyebrow"><span class="dot"></span>${kicker}</div><h1>${title}</h1><p>${text}</p></div>`;
}

const contact = `<div class="contact-line"><span>Engineering enquiries</span><a class="text-link link" href="mailto:hello@swatimodi.com">hello@swatimodi.com ${arrow}</a></div>`;

function featuredTalk() {
  return `<section class="talk-feature" aria-labelledby="talk-title"><a class="talk-image" href="https://www.youtube.com/watch?v=gNQ6j2Y2HFs" ${external} aria-label="Watch Swati’s GopherCon India 2023 talk on YouTube"><img src="/assets/gophercon-2023.jpg" alt="Video thumbnail for Swati Modi’s Golang concurrency talk" loading="lazy"><span class="play-icon" aria-hidden="true">▶</span></a><div class="talk-copy"><div class="eyebrow">Speaking / GopherCon India 2023</div><h2 id="talk-title">Golang concurrency: Locks, Lock Free and everything in between</h2><p>Presented while at Last9.</p><div class="talk-actions"><a class="button link" href="https://www.youtube.com/watch?v=gNQ6j2Y2HFs" ${external}>Watch the talk ${arrow}</a><a class="text-link link" href="/posts/go-concurrency--locks-lock-free-and-everything-in-between/">Read the related post ${arrow}</a></div></div></section>`;
}

const helixWork = [
  ['01', 'Unified workplace search', 'Built and scaled the backend for a workplace search product that indexed cloud drives, email, and bookmarks. Redesigned its distributed services, caching, indexing, and retrieval to lower infrastructure costs and improve query times.', ['Cloud sources', 'Index & cache', 'Unified search']],
  ['02', 'Real-time communication', 'Built fault-tolerant backend services for VOIP and messaging, covering call signaling, session management, and low-latency delivery to mobile clients.', ['Call signaling', 'Sessions', 'Voice & chat']],
  ['03', 'On-device computer vision', 'Built real-time background segmentation, fitness pose correction, and hand-tracking systems with MediaPipe. Ran models offline at 30 FPS on mid-range devices and eliminated iOS latency spikes that hurt gesture responsiveness.', ['Camera frames', 'MediaPipe', 'Real-time output']]
];

function helixCard([number,title,description,flow]) {
  return `<article class="helix-card"><div class="helix-card-heading"><span class="helix-card-number">${number}</span><h3>${title}</h3></div><p>${description}</p><div class="helix-card-system"><span class="tiny-label">System flow</span><div class="helix-card-flow" aria-label="${flow.join(' to ')}">${flow.map((step,index) => `${index ? '<span aria-hidden="true">→</span>' : ''}<strong>${step}</strong>`).join('')}</div></div></article>`;
}

const interests = [
  {id: 'helix', label: 'Helix', x: 15, y: 15, title: 'Helix Software Services', text: 'The company I founded. Search, real-time systems, and on-device ML.', href: '/engineering#helix', link: 'Selected work'},
  {id: 'go', label: 'Go', x: 78, y: 10, title: 'Go & distributed systems', text: 'Concurrency, database internals, and high-throughput infrastructure.', href: '/engineering#projects', link: 'Explore projects'},
  {id: 'ml', label: '<span class="node-wide">On-device </span>ML', x: 86, y: 45, title: 'On-device machine learning', text: 'Segmentation, face filters, and pose tracking with MediaPipe.', href: '/engineering#helix', link: 'See the work'},
  {id: 'writing', label: 'Writing', x: 83, y: 77, title: 'Writing & speaking', text: 'Technical posts and my GopherCon India concurrency talk.', href: '/notes', link: 'Read & watch'},
  {id: 'books', label: 'Books', x: 62, y: 97, title: 'My bookshelf', text: 'Books I’ve read and the ones I want to read.', href: '/books', link: 'Browse the shelves'},
  {id: 'fitness', label: 'Fitness', x: 27, y: 94, title: 'Exercises I do', text: 'Exercises I’ve learned and practise. Personal notes coming soon.', href: '/wellbeing/workouts', link: 'Exercise notes'},
  {id: 'food', label: 'Food', x: 13, y: 65, title: 'What I cook & eat', text: 'Vegetarian meals focused on protein and fibre. Recipes and snack notes from my kitchen.', href: '/wellbeing/recipes', link: 'From my kitchen'}
];

function interestMap() {
  return `<div class="interest-map"><div class="map-stage"><span class="map-caption">SWATI / CONNECTIONS</span><svg class="connection-lines" viewBox="0 0 500 400" preserveAspectRatio="none" fill="none" aria-hidden="true">${interests.map(item => `<path data-connection="${item.id}" d="M250 200 L${item.x * 5} ${item.y * 4}" />`).join('')}</svg><figure class="home-portrait"><img src="/assets/swati.jpeg" alt="Swati smiling at a café" fetchpriority="high"></figure><div class="map-nodes" role="group" aria-label="Explore my work and interests">${interests.map(item => `<button type="button" data-interest="${item.id}" aria-pressed="false" aria-controls="interest-detail" style="--x:${item.x}%;--y:${item.y}%"><span class="node-dot" aria-hidden="true"></span>${item.label}</button>`).join('')}</div></div><div class="interest-detail" id="interest-detail" aria-live="polite" aria-atomic="true"><span class="map-prompt">Click a label to explore.</span><span class="map-prompt-arrow" aria-hidden="true">↖</span></div></div>`;
}

function helixSection() {
  return `<section class="helix-feature" id="helix" aria-labelledby="helix-title"><div class="helix-top"><div><div class="eyebrow">Founder / Engineering consultancy</div><h2 id="helix-title">Helix<br><span>Software Services.</span></h2></div><div class="helix-intro"><p>I founded Helix and lead a small engineering team working with startups and growth-stage companies. We build and improve systems where speed, scale, and real-world performance matter.</p><a class="button link" href="mailto:hello@swatimodi.com?subject=Engineering%20with%20Helix">Work with Helix ${arrow}</a></div></div><div class="helix-selected"><div class="helix-selected-heading"><div><div class="eyebrow">Selected work</div><h3>What we’ve built.</h3></div><p>Three examples of the engineering problems we’ve worked on, what we changed, and how each system fits together.</p></div><div class="helix-card-grid">${helixWork.map(helixCard).join('')}</div></div><div class="helix-bottom"><span>Backend infrastructure · Real-time systems · On-device machine learning</span></div></section>`;
}

function home() {
  return `<section class="home-hero"><div><div class="eyebrow"><span class="dot"></span>Bangalore, India</div><h1>Hi, I’m Swati.<br><em>Software engineer.</em></h1><p class="lead">I build backend systems and on-device ML.<br>Founder of <a class="inline-link" href="/engineering#helix">Helix Software Services</a>.</p><div class="hero-links"><a class="button link" href="/engineering#helix">Work at Helix ${arrow}</a><a class="text-link link" href="/about">About me ${arrow}</a></div><p class="hero-tools">Go / Distributed systems / Computer vision</p></div>${interestMap()}</section>
  <section class="explorer" aria-labelledby="explorer-title"><div class="explorer-intro"><div class="eyebrow">Site explorer</div><h2 id="explorer-title">Prefer the terminal?</h2><p>Type a command or tap one below.</p><div class="command-chips">${['whoami','helix','projects','talk','help'].map(command => `<button type="button" data-command="${command}">${command}</button>`).join('')}</div><span class="explorer-hint">↑ ↓ history · Tab autocomplete</span></div><div class="site-terminal"><div class="terminal-bar"><span class="terminal-lights" aria-hidden="true"><i></i><i></i><i></i></span><span>swati@website: ~</span><button type="button" id="terminal-clear" aria-label="Clear terminal">clear</button></div><div class="terminal-output" id="terminal-output" role="log" aria-label="Site explorer responses" aria-live="polite" tabindex="0"><p class="terminal-welcome">Hello. Start with <span>help</span>, or try <span>ls</span>.</p></div><form class="terminal-form" id="terminal-form"><label for="terminal-input">swati:~ $</label><input id="terminal-input" type="text" placeholder="type a command…" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="160" aria-label="Site explorer command"><button type="submit" aria-label="Run command">↵</button></form></div></section>
  <nav class="home-shortcuts" aria-label="Featured destinations"><a href="/notes#talk" class="link"><span class="tiny-label">Speaking</span><strong>GopherCon India 2023</strong>${arrow}</a><a href="/notes#writing" class="link"><span class="tiny-label">Writing</span><strong>Go, databases & systems</strong>${arrow}</a><a href="/wellbeing" class="link"><span class="tiny-label">Outside work</span><strong>Exercises & vegetarian food</strong>${arrow}</a></nav>`;
}

function bookShelf(key,title,id) {
  const entries = booksContent[key];
  return `<section class="book-shelf" id="${id}" aria-labelledby="${id}-title"><div class="shelf-heading"><h2 id="${id}-title">${title}</h2><span class="shelf-count">${entries.length}</span></div>${entries.length ? entries.map(book => `<article class="book-card"><div class="book-spine" aria-hidden="true"></div><div><h3>${escapeText(book.title)}</h3><p class="book-author">${escapeText(book.author || '')}</p>${key === 'read' && book.finishedYear ? `<p class="book-finished">Read in ${escapeText(book.finishedYear)}</p>` : ''}${book.note ? `<details class="book-note"><summary>My notes</summary><p>${escapeText(book.note)}</p></details>` : ''}</div></article>`).join('') : '<div class="shelf-empty"><svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><path d="M15 15h39l11 8v42H26l-11-8V15Zm0 0 11 8h39M26 23v42M34 34h21M34 40h15" stroke="currentColor" stroke-width="1.2"/></svg><p>No books added yet.</p></div>'}</section>`;
}

function books() {
  return `${heading('Reading','Books.','Books I’ve finished, and the ones on my list.')}<div class="bookshelves">${bookShelf('read','Read','read')}${bookShelf('wantToRead','Want to read','want-to-read')}</div>`;
}

function about() {
  return `${heading('About','The person behind<br>the work.','Software engineer, product-minded builder, and maker at heart.')}
  <div class="about-layout"><aside class="about-side"><img src="/assets/swati.jpeg" alt="Swati Modi smiling at a café"><div class="about-facts"><span>Bangalore, India</span><a class="inline-link" href="mailto:hello@swatimodi.com">hello@swatimodi.com</a></div></aside><div class="prose">
  <section><h2>Hi, I’m Swati</h2><p>I’m a software engineer who is passionate about products and a maker at heart. I like figuring things out, and side projects are my love language — there is usually something half-working on my laptop that I’m weirdly excited about.</p><p>I strongly believe in end-to-end ownership and having a holistic product vision, rather than simply ticking feature boxes.</p></section>
  <section><h2>Work</h2><p>I’m currently at <a class="inline-link" href="https://www.cyberhaven.com" ${external}>Cyberhaven</a>, building backend and MLOps systems for AI-powered data security. I work mostly in Go and Rust, focusing on reliable model pipelines, lower infrastructure costs, and efficient GPU utilization.</p><p>Before that, I worked across observability at <strong>Last9</strong>, logistics systems at <strong>Delhivery</strong>, and real-time virtual try-on at <strong>Fynd</strong>. The common thread has been building systems that perform reliably in the real world.</p><p>I founded <strong>Helix Software Services</strong>, where I lead a focused engineering team partnering with startups and growth-stage companies. We work on backend systems, distributed infrastructure, real-time communication, and practical on-device machine learning.</p><p>I care about clean infrastructure, fast code, and getting things to run where they actually need to run — whether that means shaving latency, squeezing models onto devices, or making backend systems cheaper and more reliable.</p><a class="text-link link" href="/engineering">Work, projects & experience ${arrow}</a></section>
  <section><h2>Things I find interesting</h2><ul class="about-list"><li>Distributed systems</li><li>On-device machine learning</li><li>WebAssembly and augmented reality</li></ul></section>
  <section><h2>Outside work</h2><p>I like reading <a class="inline-link" href="/books">fiction and nonfiction</a>, writing about tech, running, biking, lifting things, cooking healthy vegetarian food, and pretending to meditate.</p><p>I’m collecting my own exercise and food notes here as I go.</p><a class="text-link link" href="/wellbeing">Fitness & food ${arrow}</a></section>
  </div></div>`;
}

const repos = [
  ['lsm-visualizer','LSM Visualizer','Go · Database internals','A Go project exploring log-structured merge trees and write-optimized databases.',2025,false],
  ['argus','Argus','AWS · Infrastructure','A fork of an AWS Spot Placement Score tracker with a regional heatmap dashboard and JSON API.',2026,true],
  ['virtual-background-app','Virtual Background','C++ · MediaPipe','A Zoom-like real-time virtual background app using portrait segmentation and Google’s MediaPipe.',2020,false],
  ['go-set-go','Go Set Go','Go · Concurrency','An implementation of a concurrent set in Go.',2023,false],
  ['portrait-segmentation-mediapipe','Portrait Segmentation','C++ · TFLite','Real-time portrait segmentation with TFLite and MediaPipe.',2020,false],
  ['zoekbot','Zoekbot','Python · Discord','A Discord bot to help you search Google and retrieve search history.',2021,false]
];

function engineering() {
  return `${heading('Engineering','Work & projects.','6+ years across backend infrastructure, real-time systems, and applied ML.')}
  ${helixSection()}
  <div class="section-head" id="experience"><h2>Experience</h2><a class="text-link link" href="https://www.linkedin.com/in/swati-modi/" ${external}>LinkedIn ${arrow}</a></div><div class="engineering-grid"><article class="experience"><div class="eyebrow">Conversational AI</div><h2>Personify</h2><span class="role">Consultant & Lead Engineer · Apr 2024 – present</span><p>Designed an ASR → LLM → TTS pipeline with p95 round-trip latency under 300 ms. Built endpointing, barge-in, and emotion-tagging modules for 5,000+ concurrent voice sessions.</p><div class="experience-stack">Go · GCP · WebSockets · Whisper · GPT-4o</div></article><article class="experience"><div class="eyebrow">Observability</div><h2><a href="https://last9.io" ${external}>Last9 ↗</a></h2><span class="role">Staff Software Engineer · Jun 2022 – Mar 2024</span><p>Designed durable metrics ingestion and owned real-time ingestion of approximately 400 million events/min. Built streaming PromQL aggregations and a per-tenant cardinality limiter using an extended HyperLogLog sketch.</p><p>Cardinality-aware usage billing enabled approximately 30% cost recovery. Co-designed a PromQL alerting service and migrated 3,000+ alert rules.</p><div class="stat">1.5B time-series / min</div><div class="experience-stack">Go · RocksDB · Parquet · Redis · PromQL · Kubernetes</div></article><article class="experience"><div class="eyebrow">Logistics</div><h2><a href="https://www.delhivery.com" ${external}>Delhivery ↗</a></h2><span class="role">Software Engineer · Mar 2021 – May 2022</span><p>Partnered with product and field operations to model real delivery workflows. Built asynchronous pipelines for order processing, dispatch, routing, and package movement across hubs using Kafka and Redis.</p><div class="experience-stack">Go · Kafka · ScyllaDB · AWS · Kubernetes</div></article><article class="experience"><div class="eyebrow">Applied machine learning</div><h2><a href="https://www.fynd.com" ${external}>Fynd ↗</a></h2><span class="role">Software Engineer (Applied ML) · Jul 2019 – Mar 2021</span><p>Built an edge-device virtual makeup solution with a custom face mesh, working across Android, iOS, and web. Extended it to real-time face filters and optimized SKU and payment APIs with Redis caching.</p><div class="experience-stack">C++ · Python · PostgreSQL · Computer vision · AWS</div></article></div>
  <div class="section-head" id="projects"><h2>Projects</h2><a class="text-link link" href="https://github.com/SwatiModi" ${external}>GitHub ${arrow}</a></div><p class="project-dates-note">Years below indicate GitHub repository creation, not project duration. Forks are labelled.</p><div class="project-filters" role="group" aria-label="Filter projects">${['All','Go','ML','Other'].map((label,i) => `<button type="button" data-project-filter="${label}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div><div class="repo-grid">${repos.map(([slug,title,tag,description,year,fork]) => `<a class="repo link" data-project-category="${tag.includes('Go') ? 'Go' : tag.includes('C++') ? 'ML' : 'Other'}" href="https://github.com/SwatiModi/${slug}" ${external}><div class="repo-meta"><span class="tiny-label">${tag}</span><span class="repo-year"><time datetime="${year}">${year}</time><span>${fork ? 'Fork created' : 'Repo created'}</span></span></div><h3>${title}</h3><p>${description}</p><span class="text-link">View source ${arrow}</span></a>`).join('')}</div><p class="filter-status" id="project-status" role="status">${repos.length} projects</p>${contact}`;
}

const wellbeingSections = {
  workouts: {label: 'Exercises I do', kicker: 'Movement', title: 'Exercises I do.', summary: 'Exercises I’ve learned and do, organized by muscle group.', empty: 'I’ll share the exercises I’ve learned, how I do them, and my notes along the way.'},
  recipes: {label: 'What I cook & eat', kicker: 'Vegetarian / Protein & fibre', title: 'From my kitchen.', summary: 'Vegetarian food I make and eat, with a focus on protein- and fibre-rich meals.', empty: 'I’ll add my own meals and recipes here, with ingredients and how I make them.'}
};

function wellTabs() {
  return `<nav class="well-tabs" aria-label="Wellbeing pages">${[['/wellbeing','Overview'], ...Object.entries(wellbeingSections).map(([key,section]) => [`/wellbeing/${key}`,section.label]), ['/wellbeing/dead-taste-buds','Dead Taste Buds']].map(([href,name]) => `<a href="${href}" ${path === href || href === '/wellbeing/recipes' && recipeEntry ? 'class="active" aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
}

function wellbeing() {
  return `${heading('Outside work','Fitness & food.','My exercises and vegetarian meals. Personal notes, not prescriptions.')}${wellTabs()}
  <div class="wellbeing-directory">${Object.entries(wellbeingSections).map(([key,section],i) => `<a class="wellbeing-row link" href="/wellbeing/${key}"><span class="tiny-label">0${i + 1}</span><div><h2>${section.label}</h2><p>${section.summary}</p></div><span class="publication-state">${wellbeingContent[key].length ? `${wellbeingContent[key].length} published` : 'Coming soon'}</span>${arrow}</a>`).join('')}<a class="wellbeing-row link" href="/wellbeing/dead-taste-buds/"><span class="tiny-label">03</span><div><h2>Dead Taste Buds</h2><p>The phase where I tried to squeeze tofu into everything. Even instead of rice and idlis.</p></div><span class="publication-state">A food story</span>${arrow}</a></div>`;
}

function deadTasteBuds() {
  const photos = [
    ['curry-tofu', 'Homemade curry with crumbled tofu, chopped onion and crunchy toppings', 'Homemade curry. Crumbled tofu instead of rice.'],
    ['chana-tofu', 'A plate of chana and crumbled tofu with chopped onion and crunchy toppings', 'Yes, more tofu.'],
    ['another-curry', 'Crumbled tofu in a yellow homemade curry, with a small bowl of crunchy toppings alongside', 'Another curry, same idea.']
  ];
  return `${heading('From the archives / A food story','Dead Taste Buds.','The “can I add tofu to this?” era.',true)}${wellTabs()}<article class="food-story" aria-label="Dead Taste Buds: a personal food story"><div class="food-story-copy"><p>Basically, at some point when I was on a crazy cut, I used to eat Indian homemade curries with crumbled tofu instead of rice :)</p><p>I had tried cauliflower rice, and I did not like it. I also ate boiled tofu with coconut chutney instead of idli and coconut chutney.</p><p>There’s no problem with eating rice and idlis. I just wanted to squeeze in tofu wherever I could when I visited home during my cut.</p><p class="food-story-punchline">Don’t worry, I’m healed now :)</p></div><div class="food-story-gallery">${photos.map(([name,alt,caption],index) => `<figure><a href="/assets/dead-taste-buds/${name}.jpg" aria-label="View photo: ${escapeText(alt)}"><img src="/assets/dead-taste-buds/${name}.jpg" alt="${escapeText(alt)}" width="825" height="1100" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></a><figcaption>${escapeText(caption)}</figcaption></figure>`).join('')}</div><p class="food-story-footnote">A personal food story, not a recommendation to swap out rice or idlis.</p><a class="text-link link" href="/wellbeing/recipes/">← Back to my recipes</a></article>`;
}

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function recipeNutrition(nutrition) {
  if (!nutrition) return '';
  if (nutrition.pending) return `<section class="recipe-nutrition" aria-label="Nutrition information"><h3>Whole-dish macros</h3><p>${escapeText(nutrition.pending)}</p>${nutrition.partial ? `<p>${escapeText(nutrition.partial)}</p>` : ''}</section>`;
  return `<section class="recipe-nutrition" aria-label="Estimated nutrition for the whole dish"><h3>Estimated macros <span>whole batch</span></h3><dl class="macro-grid">${[['Calories',nutrition.calories,'kcal'],['Protein',nutrition.protein,'g'],['Carbs',nutrition.carbs,'g'],['Fat',nutrition.fat,'g']].map(([label,value,unit]) => `<div><dt>${label}</dt><dd>≈${value} <span>${unit}</span></dd></div>`).join('')}</dl><details><summary>What’s included in this estimate?</summary><p>${escapeText(nutrition.assumptions)}</p><p>Calculated from generic ingredient nutrition values, not your exact product labels. These are estimates for the entire recipe, not a measured serving or a lab-tested dish. Divide by the portions you actually serve.</p></details></section>`;
}

function recipeCard(entry, index = 0, detail = false) {
  const image = entry.image;
  return `<article class="personal-note recipe-card" id="${escapeText(entry.id)}" aria-labelledby="${escapeText(entry.id)}-title">
    <div class="recipe-intro"><div class="recipe-copy"><div class="eyebrow">${escapeText(entry.category)}</div><${detail ? 'h1' : 'h2'} id="${escapeText(entry.id)}-title">${escapeText(entry.title)}</${detail ? 'h1' : 'h2'}>${(entry.body || []).map(text => `<p>${escapeText(text)}</p>`).join('')}<dl class="recipe-facts">${(entry.details || []).map(detail => `<div><dt>${escapeText(detail.label)}</dt><dd>${escapeText(detail.value)}</dd></div>`).join('')}</dl></div>${image ? `<figure class="recipe-cover"><img src="${escapeText(image.src)}" alt="${escapeText(image.alt)}" width="${image.width}" height="${image.height}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><figcaption>${escapeText(image.caption || 'From my kitchen.')}</figcaption></figure>` : ''}</div>
    <div class="recipe-method"><section class="recipe-ingredients" aria-labelledby="${escapeText(entry.id)}-ingredients"><h3 id="${escapeText(entry.id)}-ingredients">What you’ll need</h3><ul>${entry.ingredients.map(item => `<li>${escapeText(item)}</li>`).join('')}</ul></section><section class="recipe-steps" aria-labelledby="${escapeText(entry.id)}-steps"><h3 id="${escapeText(entry.id)}-steps">How I make it</h3><ol>${entry.steps.map(step => `<li><h4>${escapeText(step.title)}</h4><p>${escapeText(step.text)}</p></li>`).join('')}</ol>${entry.note ? `<aside class="recipe-note"><strong>${escapeText(entry.noteTitle || (entry.id === 'chana-chor-garam' ? 'A little air-fryer note' : 'My notes'))}</strong><p>${escapeText(entry.note)}</p></aside>` : ''}</section></div>
    ${(entry.photos || []).length ? `<section class="recipe-photos" aria-label="${escapeText(entry.title)} in the making">${entry.photos.map(photo => `<figure><a href="${escapeText(photo.src)}" aria-label="View photo: ${escapeText(photo.alt)}"><img src="${escapeText(photo.src)}" alt="${escapeText(photo.alt)}" width="${photo.width}" height="${photo.height}"${photo.fit === 'contain' ? ' class="recipe-photo-contain"' : ''} loading="lazy" decoding="async"></a><figcaption>${escapeText(photo.caption)}</figcaption></figure>`).join('')}</section>` : ''}
    ${recipeNutrition(entry.nutrition)}
    ${entry.source ? `<p class="recipe-source"><a class="inline-link" href="${escapeText(entry.source.href)}" ${external}>${escapeText(entry.source.label)} ↗</a></p>` : ''}
    <a class="text-link recipe-back" href="/wellbeing/recipes/#recipe-index">← All recipes</a>
  </article>`;
}

function recipeListing(entries) {
  return `<section class="recipe-collection" id="recipe-index" aria-labelledby="recipe-index-title"><div class="section-head"><h2 id="recipe-index-title">What’s cooking</h2><span class="tiny-label">${entries.length} recipes</span></div><p class="recipe-collection-intro">Mostly no-added-oil or little-oil recipes. Pick a dish for ingredients, steps, photos, and estimated whole-dish macros.</p><div class="recipe-preview-grid">${entries.map((entry,index) => `<article class="recipe-preview"><a href="/wellbeing/recipes/${escapeText(entry.id)}/">${entry.image ? `<img src="${escapeText(entry.image.src)}" alt="${escapeText(entry.image.alt)}" width="${entry.image.width}" height="${entry.image.height}" ${index < 3 ? '' : 'loading="lazy"'} decoding="async">` : ''}<div class="recipe-preview-copy"><div class="eyebrow">${escapeText(entry.category)}</div><h3>${escapeText(entry.title)}</h3><p>${escapeText(entry.body?.[0] || '')}</p><span class="text-link">View recipe →</span></div></a></article>`).join('')}</div></section>`;
}

function recipePage() {
  return `<div class="recipe-page-heading"><div class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/wellbeing">Fitness & food</a><span>/</span><a href="/wellbeing/recipes/">Recipes</a></div></div>${wellTabs()}${recipeCard(recipeEntry,0,true)}`;
}

function wellbeingPage(key) {
  const section = wellbeingSections[key];
  const entries = wellbeingContent[key];
  const content = entries.length
    ? key === 'recipes' ? recipeListing(entries) : `<div class="personal-notes">${entries.map(entry => `<article class="personal-note"><div class="eyebrow">${escapeText(entry.category || section.kicker)}</div><h2>${escapeText(entry.title)}</h2>${(entry.body || []).map(paragraph => `<p>${escapeText(paragraph)}</p>`).join('')}</article>`).join('')}</div>`
    : `<section class="quiet-empty"><span class="empty-mark" aria-hidden="true">✳</span><div class="eyebrow">Coming soon</div><h2>Nothing published here yet.</h2><p>${section.empty}</p></section>`;
  return `${heading(section.kicker,section.title,section.summary,true)}${wellTabs()}${key === 'recipes' ? '<aside class="food-story-teaser"><span class="eyebrow">A little kitchen lore</span><a class="text-link link" href="/wellbeing/dead-taste-buds/">Dead Taste Buds: the “tofu instead of rice” era ↗</a></aside>' : ''}${content}`;
}

const articles = postsContent.map(post => [post.date,post.title,post.tags.slice(0,2).join(' · '),post.slug]);
const postHref = slug => {
  const post = postsContent.find(entry => entry.slug === slug);
  return post.externalUrl || `${post.path}/`;
};
const postHost = post => new URL(post.externalUrl).hostname.replace(/^www\./,'');

function articlePreview(slug) {
  return typeof articlePreviews !== 'undefined' && articlePreviews[slug] ? articlePreviews[slug] : `<img src="/assets/posts/${slug}.svg" alt="" width="640" height="400" loading="lazy" decoding="async">`;
}

function postPage() {
  const content = document.createElement('div');
  content.innerHTML = importedPostContent;
  const headings = [...content.querySelectorAll('h2[id],h3[id],h4[id]')];
  const toc = headings.length ? `<aside class="post-toc"><details open><summary>On this page</summary><nav aria-label="Article sections"><ol>${headings.map(node => `<li><a href="#${escapeText(node.id)}">${escapeText(node.textContent.trim())}</a></li>`).join('')}</ol></nav></details></aside>` : '';
  const next = postsContent[postsContent.indexOf(postEntry) + 1];
  return `<article class="post-page"><div class="breadcrumb"><a href="/notes#writing">Writing</a><span>/</span><span>${postEntry.externalUrl ? 'Published externally' : 'Article'}</span></div><header class="post-heading"><div class="eyebrow"><span class="dot"></span>${escapeText(postEntry.tags.slice(0,2).join(' · '))}</div><h1>${escapeText(postEntry.title)}</h1><div class="post-byline"><time datetime="${postEntry.published}">${escapeText(postEntry.date)}</time><span>${escapeText(postEntry.authors.join(' & '))}</span>${postEntry.externalUrl ? `<span>Published on ${escapeText(postHost(postEntry))}</span>` : `<span>${Math.max(1,Math.ceil(postEntry.words / 220))} min read</span>`}<button type="button" class="copy-url" data-copy-url>Copy link</button></div></header><div class="post-layout${headings.length ? '' : ' no-toc'}"><div class="post-body" data-post-content>${importedPostContent}</div>${toc}</div><div class="post-bottom"><a class="text-link link" href="/notes#writing">← All writing</a>${next ? `<a class="post-next link" href="${postHref(next.slug)}" ${next.externalUrl ? external : ''}><span class="tiny-label">Next post</span><span>${escapeText(next.title)} ${arrow}</span></a>` : ''}</div></article>`;
}

function notes() {
  return `${heading('Notes','Writing & speaking.','Go, database internals, distributed systems, and applied ML.')}<div class="section-head" id="talk"><h2>Speaking</h2></div>${featuredTalk()}<div class="section-head" id="writing"><h2>Writing</h2><span class="tiny-label" id="article-count" role="status">${articles.length} posts</span></div><div class="writing-search"><label for="article-search">Filter posts</label><input id="article-search" type="search" placeholder="Try concurrency, Go, databases…" autocomplete="off"></div><div class="article-list">${postsContent.map(post => `<div class="article-row" data-article-row><a class="article link" data-article-search="${escapeText(`${post.title} ${post.tags.join(' ')} ${post.description}`.toLowerCase())}" href="${postHref(post.slug)}" ${post.externalUrl ? external : ''}><div class="article-preview">${articlePreview(post.slug)}</div><div class="article-copy"><time datetime="${post.published}">${escapeText(post.date)}</time><h2>${escapeText(post.title)}</h2><span class="tiny-label">${escapeText(post.tags.slice(0,2).join(' · ').toUpperCase())}</span>${post.externalUrl ? `<span class="article-source">On ${escapeText(postHost(post))} ↗</span>` : ''}</div>${post.externalUrl ? arrow : '<span class="arrow" aria-hidden="true">→</span>'}</a><button class="preview-play" type="button" data-preview-play aria-label="Animate preview for ${escapeText(post.title)}" title="Play preview"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 6 4-6 4Z" fill="currentColor"/></svg></button></div>`).join('')}<p class="no-posts" hidden>No matching posts. Try another topic.</p></div>`;
}

const renderers = {
  '/': home,
  '/about': about,
  '/engineering': engineering,
  '/wellbeing': wellbeing,
  '/wellbeing/workouts': () => wellbeingPage('workouts'),
  '/wellbeing/recipes': () => wellbeingPage('recipes'),
  '/wellbeing/dead-taste-buds': deadTasteBuds,
  '/notes': notes,
  '/books': books
};

document.getElementById('app').innerHTML = `<div class="wrap">${header}<main class="page-enter" id="main">${renderers[path] ? renderers[path]() : recipeEntry ? recipePage() : postEntry ? postPage() : '<div class="page-heading"><h1>Page not found.</h1><p>That page doesn’t exist.</p><a class="button" href="/">Back home ↗</a></div>'}</main>${footer}</div>`;

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','Open navigation');
  menu.textContent = '☰';
}
menu.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(opened));
  menu.setAttribute('aria-label',opened ? 'Close navigation' : 'Open navigation');
  menu.textContent = opened ? '×' : '☰';
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
if (location.hash) {
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
