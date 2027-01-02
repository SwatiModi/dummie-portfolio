const destinations = [
  {title: 'Home', detail: 'Introduction & interactive explorer', href: '/', keywords: 'terminal start'},
  {title: 'About', detail: 'Background, interests & education', href: '/about', keywords: 'swati bangalore university biography'},
  {title: 'Helix Software Services', detail: 'Founder · Selected client work', href: '/engineering#helix', keywords: 'search voip mediapipe consultancy'},
  {title: 'Experience', detail: 'Personify, Last9, Delhivery & Fynd', href: '/engineering#experience', keywords: 'career jobs resume backend staff'},
  {title: 'Projects', detail: 'Open-source repositories', href: '/engineering#projects', keywords: 'github go ml code'},
  {title: 'GopherCon India 2023', detail: 'Go concurrency · Talk & recording', href: '/notes#talk', keywords: 'speaking video locks lock-free'},
  {title: 'Writing', detail: 'Technical posts', href: '/notes#writing', keywords: 'notes blog articles'},
  {title: 'Books', detail: 'Read & want to read', href: '/books', keywords: 'reading bookshelf fiction nonfiction'},
  {title: 'Exercises I do', detail: 'Personal notes · Coming soon', href: '/wellbeing/workouts', keywords: 'fitness workouts muscle training'},
  {title: 'What I cook & eat', detail: 'Vegetarian · Protein & fibre', href: '/wellbeing/recipes', keywords: 'food recipes fiber meals'},
  {title: 'A love letter, in Blood', detail: 'Random · A WebAssembly experiment', href: '/random/a-love-letter-in-blood/', keywords: 'random love letter blood wasm handwriting experiment'},
  {title: 'Email Swati', detail: 'hello@swatimodi.com', href: 'mailto:hello@swatimodi.com', keywords: 'contact work enquiries'}
];
const searchEntries = [
  ...destinations,
  ...wellbeingContent.recipes.map(recipe => ({title: recipe.title, detail: `Recipe · ${recipe.category || 'From my kitchen'}`, href: `/wellbeing/recipes${recipe.id ? `#${recipe.id}` : ''}`, keywords: `food snack ${recipe.ingredients?.join(' ') || ''}`})),
  ...repos.map(([slug,title,tag,,year,fork]) => ({title, detail: `${year} · ${fork ? 'Fork' : 'Repository'} · ${tag}`, href: `https://github.com/SwatiModi/${slug}`, keywords: `${tag} ${year}`})),
  ...Object.entries(booksContent).flatMap(([shelf,entries]) => entries.map(book => ({title: book.title, detail: `Book · ${book.author || ''} · ${shelf === 'read' ? 'Read' : 'Want to read'}`, href: `/books#${shelf === 'read' ? 'read' : 'want-to-read'}`, keywords: 'reading bookshelf'}))),
  ...postsContent.map(post => ({title: post.title, detail: `${post.externalUrl ? 'External article' : 'Article'} · ${post.tags.slice(0,2).join(' · ')}`, href: postHref(post.slug), keywords: `${post.tags.join(' ')} ${post.description}`}))
];

document.body.insertAdjacentHTML('beforeend', `<dialog class="command-dialog" id="command-dialog" aria-labelledby="command-title"><div class="palette-top"><h2 id="command-title">Find your way</h2><button type="button" id="palette-close" aria-label="Close search">Esc</button></div><label class="palette-label" for="palette-search">Search pages, projects & writing</label><input id="palette-search" type="search" placeholder="Try Helix, concurrency, recipes…" autocomplete="off"><nav aria-label="Search results"><ul class="palette-results" id="palette-results"></ul></nav><p class="palette-status" id="palette-status" role="status"></p><div class="palette-footer"><span>↑ ↓ to move · Enter to open</span><span>Esc to close</span></div></dialog>`);
const palette = document.getElementById('command-dialog');
const paletteInput = document.getElementById('palette-search');
const paletteResults = document.getElementById('palette-results');
let paletteReturnFocus;

function updatePalette() {
  const query = paletteInput.value.trim().toLowerCase();
  const matches = searchEntries.filter(entry => `${entry.title} ${entry.detail} ${entry.keywords}`.toLowerCase().includes(query));
  const shown = query ? matches.slice(0, 10) : destinations;
  paletteResults.innerHTML = shown.map(entry => `<li><a href="${entry.href}" ${entry.href.startsWith('https:') ? external : ''}><span><strong>${escapeText(entry.title)}</strong><small>${escapeText(entry.detail)}</small></span><span class="palette-arrow" aria-hidden="true">${entry.href.startsWith('https:') ? '↗' : '↵'}</span></a></li>`).join('');
  document.getElementById('palette-status').textContent = matches.length ? (query ? `${matches.length} result${matches.length === 1 ? '' : 's'}${matches.length > 10 ? ' · showing first 10' : ''}` : 'Pages & shortcuts') : 'No results. Try a different word.';
}
function openPalette() {
  if (palette.open) {
    palette.close();
    return;
  }
  paletteReturnFocus = nav.classList.contains('open') ? menu : document.activeElement;
  closeMenu();
  paletteInput.value = '';
  updatePalette();
  palette.showModal();
  paletteInput.focus();
}
document.querySelector('.search-trigger').addEventListener('click', openPalette);
document.getElementById('palette-close').addEventListener('click', () => palette.close());
paletteInput.addEventListener('input', updatePalette);
palette.addEventListener('close', () => paletteReturnFocus?.focus());
paletteResults.addEventListener('click', event => {
  if (event.target.closest('a')) palette.close();
});
palette.addEventListener('click', event => {
  const bounds = palette.getBoundingClientRect();
  if (event.target === palette && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) palette.close();
});
palette.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    palette.close();
    return;
  }
  const links = [...paletteResults.querySelectorAll('a')];
  if (event.key === 'Enter' && document.activeElement === paletteInput && links.length) {
    event.preventDefault();
    links[0].click();
  }
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  if (!links.length) return;
  event.preventDefault();
  const current = links.indexOf(document.activeElement);
  if (event.key === 'ArrowDown') links[(current + 1) % links.length].focus();
  else if (current <= 0) paletteInput.focus();
  else links[current - 1].focus();
});
document.addEventListener('keydown', event => {
  const editing = event.target.closest('input, textarea, select, [contenteditable="true"]');
  if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') || (event.key === '/' && !editing && !event.ctrlKey && !event.metaKey && !event.altKey && !palette.open)) {
    event.preventDefault();
    openPalette();
  }
});
const shortcutKey = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
document.querySelector('.search-trigger kbd').textContent = shortcutKey;

const interestButtons = [...document.querySelectorAll('[data-interest]')];
interestButtons.forEach((button,index) => {
  button.addEventListener('click', () => {
    const item = interests.find(interest => interest.id === button.dataset.interest);
    interestButtons.forEach(node => node.setAttribute('aria-pressed',String(node === button)));
    document.querySelectorAll('[data-connection]').forEach(line => line.classList.toggle('is-selected',line.dataset.connection === item.id));
    document.getElementById('interest-detail').innerHTML = `<div><h2>${escapeText(item.title)}</h2><p>${escapeText(item.text)}</p></div><a class="text-link link" href="${item.href}">${escapeText(item.link)} ${arrow}</a>`;
  });
  button.addEventListener('keydown', event => {
    if (!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    interestButtons[(index + direction + interestButtons.length) % interestButtons.length].focus();
  });
});

const terminalInput = document.getElementById('terminal-input');
if (terminalInput) {
  const output = document.getElementById('terminal-output');
  const history = [];
  let historyIndex = 0;
  let draft = '';
  let completionPrefix = '';
  let completionIndex = 0;
  const openTargets = {
    home: '/', about: '/about', work: '/engineering', helix: '/engineering#helix',
    projects: '/engineering#projects', notes: '/notes#writing', talk: '/notes#talk', books: '/books',
    exercises: '/wellbeing/workouts', food: '/wellbeing/recipes'
  };
  const commandNames = ['help','whoami','ls','helix','projects','talk','notes','books','exercises','food','contact','clear', ...Object.keys(openTargets).map(name => `open ${name}`)];
  const terminalLink = (href, title) => `<a href="${href}" ${href.startsWith('https:') ? external : ''}>${escapeText(title)} ${href.startsWith('https:') ? '↗' : '→'}</a>`;
  const responses = {
    help: () => `<div class="terminal-help">${[
      ['whoami','A short introduction'], ['ls','Pages & shortcuts'], ['helix','Selected work at Helix'],
      ['projects','GitHub projects'], ['talk','GopherCon recording'], ['notes','Recent writing'], ['books','Read & want to read'],
      ['exercises','Exercise notes'], ['food','Vegetarian food'], ['contact','Get in touch'],
      ['open <page>','Navigate, e.g. open about'], ['clear','Clear this window']
    ].map(([command,description]) => `<div><span>${escapeText(command)}</span><span>${description}</span></div>`).join('')}</div>`,
    whoami: () => `<p>Swati Modi · Bangalore, India<br>Software engineer. Founder, Helix Software Services.<br>Go, distributed systems, and on-device ML.</p>${terminalLink('/about', 'About me')}`,
    ls: () => `<div class="terminal-link-list">${Object.entries(openTargets).map(([name,href]) => terminalLink(href,name)).join('')}</div>`,
    helix: () => `<p>Helix Software Services · Founder<br>Selected work:</p><ul>${helixWork.map(([,title]) => `<li>${escapeText(title)}</li>`).join('')}</ul>${terminalLink('/engineering#helix','Project details')}`,
    projects: () => `<div class="terminal-link-list">${repos.map(([slug,title,tag,,year,fork]) => terminalLink(`https://github.com/SwatiModi/${slug}`, `${title} · ${year} ${fork ? 'fork' : 'repo'} · ${tag}`)).join('')}</div>`,
    talk: () => `<p>GopherCon India 2023<br>Golang concurrency — Locks, Lock Free and everything in between</p>${terminalLink('https://www.youtube.com/watch?v=gNQ6j2Y2HFs','Watch the recording')}`,
    notes: () => `<div class="terminal-link-list">${articles.slice(0,3).map(([,title,,slug]) => terminalLink(postHref(slug),title)).join('')}${terminalLink('/notes#writing','All writing')}</div>`,
    exercises: () => `<p>Exercises I’ve learned and do, by muscle group.<br>${wellbeingContent.workouts.length ? `${wellbeingContent.workouts.length} published.` : 'Nothing published yet.'}</p>${terminalLink('/wellbeing/workouts','Exercise notes')}`,
    food: () => `<p>Vegetarian meals I make and eat, focused on protein & fibre.<br>${wellbeingContent.recipes.length ? `${wellbeingContent.recipes.length} published.` : 'Nothing published yet.'}</p>${terminalLink('/wellbeing/recipes','Food notes')}`,
    books: () => `<p>Read: ${booksContent.read.length} · Want to read: ${booksContent.wantToRead.length}<br>${booksContent.read.length + booksContent.wantToRead.length ? 'Books and personal notes.' : 'No titles added yet.'}</p>${terminalLink('/books','My bookshelf')}`,
    contact: () => terminalLink('mailto:hello@swatimodi.com','hello@swatimodi.com')
  };
  function runCommand(raw) {
    const entered = raw.trim().slice(0,160);
    if (!entered) return;
    history.push(entered);
    if (history.length > 50) history.shift();
    historyIndex = history.length;
    draft = '';
    completionPrefix = '';
    terminalInput.value = '';
    const command = entered.toLowerCase().replace(/\s+/g,' ');
    if (command === 'clear') {
      output.replaceChildren();
      return;
    }
    if (command.startsWith('open ') && openTargets[command.slice(5)]) {
      location.assign(openTargets[command.slice(5)]);
      return;
    }
    const response = responses[command] ? responses[command]() : `<p>Unknown command: <span>${escapeText(entered)}</span><br>Type help to see available commands.</p>`;
    const entry = document.createElement('div');
    entry.className = 'terminal-entry';
    entry.innerHTML = `<div class="terminal-echo"><span aria-hidden="true">$</span> ${escapeText(entered)}</div><div class="terminal-response">${response}</div>`;
    output.append(entry);
    while (output.childElementCount > 20) output.firstElementChild.remove();
    output.scrollTop = output.scrollHeight;
  }
  document.getElementById('terminal-form').addEventListener('submit', event => {
    event.preventDefault();
    runCommand(terminalInput.value);
  });
  document.querySelectorAll('[data-command]').forEach(button => button.addEventListener('click', () => {
    runCommand(button.dataset.command);
    terminalInput.focus({preventScroll:true});
  }));
  document.getElementById('terminal-clear').addEventListener('click', () => {
    runCommand('clear');
    terminalInput.focus({preventScroll:true});
  });
  terminalInput.addEventListener('input', () => {
    completionPrefix = '';
    completionIndex = 0;
  });
  terminalInput.addEventListener('keydown', event => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex === history.length) draft = terminalInput.value;
      historyIndex = Math.max(0,Math.min(history.length,historyIndex + (event.key === 'ArrowUp' ? -1 : 1)));
      terminalInput.value = historyIndex === history.length ? draft : history[historyIndex];
      completionPrefix = '';
      terminalInput.setSelectionRange(terminalInput.value.length,terminalInput.value.length);
    }
    if (event.key === 'Tab' && !event.shiftKey && terminalInput.value.trim()) {
      const prefix = completionPrefix || terminalInput.value.trim().toLowerCase();
      const matches = commandNames.filter(command => command.startsWith(prefix));
      if (!matches.length) return;
      event.preventDefault();
      completionPrefix = prefix;
      terminalInput.value = matches[completionIndex % matches.length];
      completionIndex++;
    }
  });
}

document.querySelectorAll('[data-project-filter]').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.projectFilter;
  document.querySelectorAll('[data-project-filter]').forEach(item => item.setAttribute('aria-pressed',String(item === button)));
  let count = 0;
  document.querySelectorAll('[data-project-category]').forEach(repo => {
    repo.hidden = filter !== 'All' && repo.dataset.projectCategory !== filter;
    if (!repo.hidden) count++;
  });
  document.getElementById('project-status').textContent = `${count} project${count === 1 ? '' : 's'}`;
}));
const helixExplorer = document.querySelector('[data-helix-explorer]');
if (helixExplorer) {
  const tabs = [...helixExplorer.querySelectorAll('[data-helix-project]')];
  const panel = helixExplorer.querySelector('#helix-project-panel');
  const helixMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const compactTabs = matchMedia('(max-width: 700px)');
  let projectIndex = 0;
  let traceTimers = [];
  function stopTrace() {
    traceTimers.forEach(clearTimeout);
    traceTimers = [];
    panel.classList.remove('is-tracing');
    const button = panel.querySelector('[data-trace-flow]');
    button.disabled = false;
    button.querySelector('[data-trace-label]').textContent = 'Trace flow';
  }
  function selectStage(stage) {
    panel.querySelectorAll('[data-helix-stage]').forEach(button => button.setAttribute('aria-pressed',String(Number(button.dataset.helixStage) === stage)));
    panel.querySelectorAll('.interactive-flow-arrow').forEach((arrow,index) => arrow.classList.toggle('is-passed',index < stage));
    panel.querySelector('#helix-stage-note').innerHTML = `<span class="tiny-label">Stage 0${stage + 1} / ${escapeText(helixFlows[projectIndex][stage])}</span><p>${escapeText(helixStageNotes[projectIndex][stage])}</p>`;
  }
  function selectProject(index) {
    stopTrace();
    projectIndex = index;
    tabs.forEach((tab,tabIndex) => {
      tab.setAttribute('aria-selected',String(tabIndex === index));
      tab.tabIndex = tabIndex === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby',`helix-tab-${index}`);
    panel.innerHTML = helixPanel(index);
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click',() => selectProject(index));
    tab.addEventListener('keydown',event => {
      if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const direction = ['ArrowRight','ArrowDown'].includes(event.key) ? 1 : -1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + direction + tabs.length) % tabs.length;
      selectProject(next);
      tabs[next].focus();
    });
  });
  panel.addEventListener('click',event => {
    const stage = event.target.closest('[data-helix-stage]');
    if (stage) {
      stopTrace();
      selectStage(Number(stage.dataset.helixStage));
      return;
    }
    const trace = event.target.closest('[data-trace-flow]');
    if (!trace) return;
    stopTrace();
    if (helixMotion.matches) {
      selectStage(2);
      return;
    }
    panel.classList.add('is-tracing');
    trace.disabled = true;
    trace.querySelector('[data-trace-label]').textContent = 'Tracing…';
    selectStage(0);
    traceTimers = [setTimeout(() => selectStage(1),850),setTimeout(() => selectStage(2),1700),setTimeout(stopTrace,2550)];
  });
  helixMotion.addEventListener('change',() => { if (helixMotion.matches) stopTrace(); });
  document.addEventListener('visibilitychange',() => { if (document.hidden) stopTrace(); });
  const updateOrientation = () => helixExplorer.querySelector('[role=tablist]').setAttribute('aria-orientation',compactTabs.matches ? 'horizontal' : 'vertical');
  compactTabs.addEventListener('change',updateOrientation);
  updateOrientation();
}

const previewMotion = matchMedia('(prefers-reduced-motion: reduce)');
const previewRows = [...document.querySelectorAll('[data-article-row]')];
let activePreview = null;
let previewTimer;
function playPreview(row) {
  if (previewMotion.matches) return;
  clearTimeout(previewTimer);
  activePreview?.classList.remove('is-playing');
  row.classList.remove('is-playing');
  void row.offsetWidth;
  row.classList.add('is-playing');
  activePreview = row;
  previewTimer = setTimeout(() => {
    row.classList.remove('is-playing');
    activePreview = null;
  },2600);
}
function syncPreviewMotion() {
  previewRows.forEach(row => {
    const button = row.querySelector('[data-preview-play]');
    button.disabled = previewMotion.matches;
    button.title = previewMotion.matches ? 'Animation disabled: reduced motion is enabled' : 'Play preview';
  });
  if (previewMotion.matches) {
    clearTimeout(previewTimer);
    activePreview?.classList.remove('is-playing');
    activePreview = null;
  }
}
previewRows.forEach(row => {
  row.addEventListener('pointerenter',event => {
    if (event.pointerType !== 'touch') playPreview(row);
  });
  row.addEventListener('focusin',() => playPreview(row));
  row.querySelector('[data-preview-play]').addEventListener('click',() => playPreview(row));
});
previewMotion.addEventListener('change',syncPreviewMotion);
syncPreviewMotion();

async function copyText(button,text,resetLabel) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Copy unavailable';
  }
  setTimeout(() => { button.textContent = resetLabel; },1800);
}
document.querySelectorAll('.post-body pre').forEach(pre => {
  const block = document.createElement('div');
  block.className = 'code-block';
  pre.before(block);
  block.append(pre);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'code-copy';
  button.textContent = 'Copy code';
  button.addEventListener('click',() => copyText(button,pre.innerText,'Copy code'));
  block.prepend(button);
});
document.querySelector('[data-copy-url]')?.addEventListener('click',event => copyText(event.currentTarget,location.href,'Copy link'));

const articleSearch = document.getElementById('article-search');
articleSearch?.addEventListener('input', () => {
  const query = articleSearch.value.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll('[data-article-search]').forEach(article => {
    article.hidden = !article.dataset.articleSearch.includes(query);
    article.closest('[data-article-row]').hidden = article.hidden;
    if (!article.hidden) count++;
  });
  document.getElementById('article-count').textContent = `${count} post${count === 1 ? '' : 's'}`;
  document.querySelector('.no-posts').hidden = count !== 0;
});
