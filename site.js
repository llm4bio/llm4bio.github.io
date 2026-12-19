const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
const publications = document.querySelector('#publications');
const selected = document.querySelector('#selected');
const all = document.querySelector('#all');
const more = document.querySelector('#more');
const find = document.querySelector('#find');
const search = document.querySelector('#search');
const input = search.querySelector('input');
const closeSearch = document.querySelector('#close');
const results = document.querySelector('#results');
const translated = document.querySelectorAll('[data-zh]');
const scholar = document.querySelector('.scholar');
let selectedOnly = true;

function text(en, zh) {
  return root.lang === 'zh-CN' ? zh : en;
}

// Keep the full byline in the document and the search index, including on long papers.
function compactByline(line) {
  const names = line.textContent.split(', ');
  if (names.length <= 7) return;

  const button = document.createElement('button');
  const full = document.createElement('span');
  const short = document.createElement('span');
  full.append(...line.childNodes);
  let last = -1;
  names.forEach((name, index) => {
    if (index >= 3 && index < names.length - 1 && name !== 'Jun Li') return;
    if (index > 0) short.append(', ');
    if (index > last + 1) {
      const dots = document.createElement('span');
      dots.className = 'ellipsis';
      dots.textContent = '…, ';
      short.append(dots);
    }
    short.append(name === 'Jun Li' ? full.querySelector('b').cloneNode(true) : name);
    last = index;
  });
  button.append(short, full);
  line.append(button);

  function expand(open) {
    button.setAttribute('aria-expanded', String(open));
    full.hidden = !open;
    short.hidden = open;
  }
  expand(false);
  button.addEventListener('click', () => expand(full.hidden));
}

function normalize(value) {
  return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const papers = Array.from(document.querySelectorAll('#papers li'), row => {
  const link = row.querySelector('h3 a');
  const chineseTags = Array.from(row.querySelectorAll('.tags span'), tag => tag.dataset.zh);
  const index = normalize([row.textContent, link.href, row.dataset.keywords, ...chineseTags].join(' '));
  link.target = '_blank';
  link.rel = 'noopener';
  compactByline(row.querySelector('p'));
  return {row, index, featured: row.hasAttribute('data-selected')};
});

function filterPapers() {
  const query = normalize(input.value);
  // Match short Latin terms at word starts so a search for RNA skips “Journal”.
  const terms = query.split(' ').map(term => /^[a-z]{1,3}$/.test(term) ? ` ${term}` : term);
  const featured = search.hidden && selectedOnly;
  let count = 0;
  for (const paper of papers) {
    const visible = (!featured || paper.featured) && terms.every(term => paper.index.includes(term));
    paper.row.hidden = !visible;
    if (visible) count++;
  }
  selected.setAttribute('aria-pressed', String(featured));
  all.setAttribute('aria-pressed', String(!featured));
  more.hidden = !featured;
  results.hidden = !query;
  results.textContent = count
    ? text(`${count} ${count === 1 ? 'publication' : 'publications'} found`, `找到 ${count} 篇论文`)
    : text('No matching publications.', '没有找到匹配的论文。');
}

function setSearch(open) {
  search.hidden = !open;
  find.setAttribute('aria-expanded', String(open));
  input.value = '';
  filterPapers();
  if (open) input.focus();
}

function showPapers(onlySelected) {
  selectedOnly = onlySelected;
  setSearch(false);
}

function updateLanguage() {
  translated.forEach(el => {
    el.lang = root.lang;
    el.textContent = text(el.dataset.en, el.dataset.zh);
  });
  language.textContent = text('中文', 'English');
  language.lang = text('zh-CN', 'en');
  theme.setAttribute('aria-label', text('Dark mode', '深色模式'));
  find.setAttribute('aria-label', text('Search publications', '搜索论文'));
  closeSearch.setAttribute('aria-label', text('Close search', '关闭搜索'));
  input.placeholder = text('Search by title, author, tag, venue or year', '搜索论文标题、作者、标签、期刊或年份');
  input.setAttribute('aria-label', input.placeholder);
  document.querySelectorAll('article button').forEach(button => {
    button.title = text('Show or hide the full author list', '展开或收起完整作者名单');
  });
  const url = new URL(scholar.href);
  url.searchParams.set('hl', root.lang);
  scholar.href = url.href;
  filterPapers();
}

translated.forEach(el => { el.dataset.en = el.textContent; });
document.querySelector('#total').textContent = papers.length;
document.querySelector('.filters').hidden = false;
theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
updateLanguage();

language.addEventListener('click', () => {
  root.lang = text('zh-CN', 'en');
  updateLanguage();
});
theme.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  try {
    localStorage.setItem('jun.theme', root.dataset.theme);
  } catch { /* Keep the theme for this page view. */ }
});
selected.addEventListener('click', () => showPapers(true));
all.addEventListener('click', () => showPapers(false));
more.addEventListener('click', () => {
  showPapers(false);
  all.focus({preventScroll: true});
  publications.scrollIntoView();
});
find.addEventListener('click', () => setSearch(search.hidden));
input.addEventListener('input', filterPapers);
closeSearch.addEventListener('click', () => {
  setSearch(false);
  find.focus();
});
input.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.isComposing) closeSearch.click();
});

const aboutLink = document.querySelector('nav a[href="#about"]');
const papersLink = document.querySelector('nav a[href="#publications"]');
const sectionObserver = new IntersectionObserver(([entry]) => {
  const onPapers = !entry.isIntersecting;
  const active = onPapers ? papersLink : aboutLink;
  const inactive = onPapers ? aboutLink : papersLink;
  active.setAttribute('aria-current', 'location');
  inactive.removeAttribute('aria-current');
}, {rootMargin: '-92px 0px 0px'});
sectionObserver.observe(document.querySelector('.profile'));
