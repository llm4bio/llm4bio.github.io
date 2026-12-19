import {connectOwner} from './tag-store.js';

const $ = selector => document.querySelector(selector);
const grid = $('#grid');
const search = $('#query');
const year = $('#year');
const menu = $('#tag-menu');
const toggle = $('#toggle-tags');
const detail = $('#detail');
const account = $('#account');
const signIn = $('#sign-in');
const editor = $('#editor');
const input = $('#tag-input');
const save = $('#save-tags');
const editMessage = $('#editor-message');
const selected = new Set();
const cards = new Map();
let papers = [];
let overrides = {};
let tagNames = [];
let owner;
let current;
let draft;
let saving = false;
let noticeTimer;

// Match the colors of related subjects on the Publications page.
const hues = new Map(Object.entries({
  Protein: 245, Agent: 317, Design: 263, Benchmark: 157, AI: 289,
  Cell: 188, AI4Science: 252, Optimization: 20, DNA: 342, RNA: 248,
  'De novo': 147, Folding: 294, AIVC: 309, Binder: 252, LLM: 289,
  Review: 231, Health: 197, News: 16, Peptide: 168, Antibody: 180,
  'Structure prediction': 294, Structure: 242, 'Drug discovery': 245,
  'Small molecule': 220, Dynamics: 152, 'Generative model': 298,
  Biology: 163, Cancer: 354, 'David Baker': 283, Skills: 270,
  LLMs: 289, 'Cyclic peptides': 168, 'Peptide design': 263, 'Binder design': 252,
  'Flow matching': 298, 'Protein dynamics': 152, 'Protein surfaces': 242,
  Benchmarking: 157, 'World models': 309, 'Virtual screening': 302,
  'Enzyme evolution': 283, 'Multi-agent AI': 317, 'All-atom design': 258,
  'Interaction design': 235, 'Binding interfaces': 180, 'Small molecules': 220,
  'High throughput': 175, 'Target discovery': 227, 'Disease biology': 197,
  'RNA folding': 248, 'Cotranscriptional folding': 349, 'RNA biosensors': 238,
  Riboswitches: 163, 'Receptor states': 4, GPCRs: 147, TLR4: 192,
  'Biomolecular dynamics': 354, 'MD simulations': 312, 'Conformational ensembles': 188,
  'Hydration water': 200, smFRET: 322, Diffusion: 359, Subdiffusion: 270,
  'Self-similarity': 231, 'Neutron scattering': 288, 'Many-body effects': 10,
  'Non-ergodicity': 16, Anharmonicity: 20, Ergodicity: 333, Entropy: 338, Aging: 342
}));

function hue(name) {
  if (hues.has(name)) return hues.get(name);
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.codePointAt(0)) % 360;
  return hash;
}

function tagButton(name, action, description) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tag';
  button.style.setProperty('--hue', hue(name));
  button.textContent = name;
  button.title = description + name;
  button.setAttribute('aria-label', button.title);
  button.addEventListener('click', () => action(name));
  return button;
}

function filterButton(name) {
  return tagButton(name, selectTag, text('Filter by ', '筛选标签 '));
}

function link(url, label) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.textContent = label;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

function tagsOf(paper) {
  return overrides[paper.id] ?? paper.tags;
}

function metadata(time, paper) {
  time.dateTime = paper.date;
  time.textContent = paper.date.replaceAll('-', '/');
  time.title = text('Collection date', '收藏日期');
}

function makeCard(paper, index) {
  const card = $('#card-template').content.firstElementChild.cloneNode(true);
  const image = card.querySelector('img');
  image.loading = index < 4 ? 'eager' : 'lazy';
  image.src = 'covers/' + paper.id + '.webp';
  const title = card.querySelector('.open-paper');
  title.textContent = paper.title;
  title.addEventListener('click', () => showPaper(paper));
  const source = card.querySelector('.source');
  source.href = paper.url;
  source.querySelector('span').textContent = paper.source;
  card.querySelector('.edit').addEventListener('click', () => showPaper(paper));
  cards.set(paper, {card});
  grid.append(card);
}

function refresh() {
  const frequency = new Map();
  account.querySelector('span').textContent = owner ? text('Sign out', '退出登录') : text('Sign in', '登录');
  account.title = owner ? text('Sign out of llm4protein', '退出 llm4protein 账号') : text('Owner sign-in', '站主登录');
  account.setAttribute('aria-label', account.title);
  account.classList.toggle('signed-in', Boolean(owner));
  for (const paper of papers) {
    const entry = cards.get(paper);
    const {card} = entry;
    const tags = tagsOf(paper);
    for (const tag of tags) frequency.set(tag, (frequency.get(tag) || 0) + 1);
    const keywords = [paper.title, paper.source, paper.date, paper.url, ...paper.links, ...tags];
    entry.keywords = ' ' + normalize(keywords.join(' '));
    card.querySelector('.tags').replaceChildren(...tags.map(filterButton));
    card.querySelector('.source').title = text('Open source · ', '打开原文 · ') + paper.source;
    metadata(card.querySelector('time'), paper);
    const edit = card.querySelector('.edit');
    edit.hidden = !owner;
    edit.title = text('Edit tags', '编辑标签');
    edit.setAttribute('aria-label', edit.title + ' · ' + paper.title);
  }
  tagNames = [...frequency.keys()].sort((a, b) => frequency.get(b) - frequency.get(a) || a.localeCompare(b));
  for (const tag of selected) if (!frequency.has(tag)) selected.delete(tag);
  $('#choices').replaceChildren(...tagNames.map(filterButton));
  filter();
}

function filter() {
  const query = normalize(search.value);
  const terms = query.split(' ').map(term => /^[a-z]{1,3}$/.test(term) ? ' ' + term : term);
  let count = 0;
  for (const [paper, {card, keywords}] of cards) {
    const visible = paper.date.startsWith(year.value) && [...selected].every(tag => tagsOf(paper).includes(tag))
      && terms.every(term => keywords.includes(term));
    card.hidden = !visible;
    if (visible) count++;
  }
  const filtered = Boolean(query || year.value || selected.size);
  $('#empty').hidden = !papers.length || count > 0;
  $('#applied').hidden = !filtered;
  $('#count').textContent = filtered ? count + ' / ' + papers.length : papers.length || '';
  $('#count').setAttribute('aria-label', text(count + ' collection entries', count + ' 条收藏'));
  $('#chosen').replaceChildren(...Array.from(selected, name => tagButton(name, selectTag, text('Remove filter ', '移除筛选 '))));
  $('#clear-tags').disabled = !selected.size;
  for (const tag of $('#choices').children) tag.setAttribute('aria-pressed', String(selected.has(tag.textContent)));
  toggle.classList.toggle('active', selected.size > 0);
  year.parentElement.classList.toggle('active', Boolean(year.value));
}

function selectTag(name) {
  if (selected.has(name)) selected.delete(name);
  else selected.add(name);
  if (detail.open) detail.close();
  filter();
  window.scrollTo({top: 0, behavior: 'instant'});
}

function reset() {
  selected.clear();
  search.value = '';
  year.value = '';
  filter();
}

function showMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => showMenu(menu.hidden));
$('#clear-tags').addEventListener('click', () => {
  selected.clear();
  filter();
});
search.addEventListener('input', filter);
year.addEventListener('change', filter);
$('#reset').addEventListener('click', reset);
$('#show-all').addEventListener('click', reset);
document.addEventListener('click', event => {
  if (!event.target.closest('#tag-filter')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    showMenu(false);
    toggle.focus();
  }
});

function resource(url, primary) {
  const {hostname, pathname} = new URL(url);
  let label = primary ? text('View original', '查看原文') : hostname.replace(/^www\./, '');
  if (/\.pdf$|\/pdf\b|\/getPdf$/i.test(pathname)) label = 'PDF';
  else if (hostname === 'github.com') label = primary ? 'GitHub' : 'GitHub · ' + pathname.split('/')[2];
  else if (hostname === 'huggingface.co') label = 'Hugging Face';
  else if (hostname === 'doi.org') label = pathname.includes('zenodo.') ? 'Zenodo' : 'DOI';
  else if (pathname.startsWith('/genome-gazing/')) label = 'Genome Gazing #' + pathname.split('/').at(-1);
  const anchor = link(url, label);
  anchor.append($('.source svg').cloneNode(true));
  return anchor;
}

function renderCredit(paper) {
  const credit = $('#credit');
  credit.replaceChildren();
  if (paper.cover === 'typography') credit.textContent = text('Collection cover', '收藏页自制封面');
  if (paper.cover === 'chart') credit.textContent = text('Chart redrawn from ', '图表数据来源 ');
  if (paper.credit) {
    for (const [label, url] of Object.entries(paper.credit)) credit.append(link(url, label));
  } else if (paper.cover === 'chart') credit.append(link(paper.url, paper.source));
}

function showPaper(paper) {
  current = paper;
  draft = [...tagsOf(paper)];
  input.value = '';
  editMessage.textContent = '';
  detail.classList.toggle('editing', Boolean(owner));
  editor.hidden = !owner;
  $('#cover').src = cards.get(paper).card.querySelector('img').src;
  $('#paper-title').textContent = paper.title;
  $('#source').textContent = paper.source;
  metadata($('#detail time'), paper);
  renderCredit(paper);
  const resources = $('.resources');
  resources.replaceChildren(resource(paper.url, true));
  for (const url of paper.links) resources.append(resource(url, false));
  renderTags();
  detail.showModal();
  detail.scrollTop = 0;
}

function notify(message) {
  clearTimeout(noticeTimer);
  $('#notice').textContent = message;
  noticeTimer = setTimeout(() => { $('#notice').textContent = ''; }, 4200);
}

function renderTags() {
  const tags = $('#paper-tags');
  if (!owner) {
    tags.replaceChildren(...draft.map(filterButton));
    return;
  }
  tags.replaceChildren(...draft.map(name => tagButton(name, removeTag, text('Remove ', '删除标签 '))));
  const available = tagNames.filter(name => !draft.includes(name));
  $('#tag-names').replaceChildren(...available.map(name => new Option(name, name)));
  updateSave();
}

function removeTag(name) {
  if (saving) return;
  draft = draft.filter(tag => tag !== name);
  editMessage.textContent = '';
  renderTags();
}

function updateSave() {
  const unchanged = JSON.stringify(draft) === JSON.stringify(tagsOf(current));
  save.disabled = saving || (unchanged && !input.value.trim());
  $('#add-tag').disabled = saving || !input.value.trim();
}

function addTag() {
  const name = input.value.trim().replace(/\s+/g, ' ');
  if (!name || saving) return;
  const existing = tagNames.find(tag => tag.toLowerCase() === name.toLowerCase());
  if (!draft.some(tag => tag.toLowerCase() === name.toLowerCase())) draft.push(existing || name);
  input.value = '';
  editMessage.textContent = '';
  renderTags();
}

input.addEventListener('input', updateSave);
editor.addEventListener('submit', event => {
  event.preventDefault();
  addTag();
  input.focus();
});

function errorMessage(error) {
  switch (error.message) {
    case 'owner': return text('Use the llm4protein GitHub account.', '请使用 llm4protein 的 GitHub 账号。');
    case '401': return text('The token is invalid or expired. Sign in again.', '令牌已失效，请重新登录。');
    case '403':
    case '404': return text('Check repository access and Contents write permission.', '请检查令牌的仓库范围和 Contents 读写权限。');
    case '409':
    case '422': return text('The file changed. Try saving again.', '文件已发生变更，请重新保存。');
    default: return text('Could not reach GitHub. Please retry.', '无法连接 GitHub，请重试。');
  }
}

function setSaving(busy) {
  saving = busy;
  save.textContent = busy ? text('Saving…', '保存中…') : text('Save tags', '保存标签');
  input.disabled = busy;
  $('#detail .close').disabled = busy;
  for (const button of $('#paper-tags').children) button.disabled = busy;
  updateSave();
}

save.addEventListener('click', async () => {
  if (!owner || saving) return;
  addTag();
  if (save.disabled) return;
  editMessage.textContent = '';
  setSaving(true);
  try {
    overrides = await owner.save(current, tagsOf(current), draft);
    refresh();
    detail.close();
    notify(text('Tags saved on GitHub. Publishing changes…', '标签已保存到 GitHub，网站正在更新。'));
  } catch (error) {
    editMessage.textContent = errorMessage(error);
  } finally {
    setSaving(false);
  }
});

function signOut() {
  owner = undefined;
  refresh();
}

account.addEventListener('click', () => {
  if (owner) {
    signOut();
    notify(text('Signed out', '已退出登录'));
  } else {
    $('#auth-error').textContent = '';
    signIn.showModal();
  }
});

const credentials = $('#credentials');
credentials.addEventListener('submit', async event => {
  event.preventDefault();
  const field = $('#token');
  const message = $('#auth-error');
  const submit = $('#credentials button');
  if (submit.disabled) return;
  const token = field.value.trim();
  if (!token.startsWith('github_pat_')) {
    message.textContent = text('Enter a fine-grained GitHub token.', '请填写 GitHub 细粒度访问令牌。');
    return;
  }
  submit.disabled = true;
  submit.textContent = text('Signing in…', '登录中…');
  field.disabled = true;
  message.textContent = '';
  try {
    const session = await connectOwner(token);
    if (!signIn.open || !field.value) return;
    owner = session;
    overrides = session.tags;
    signIn.close();
    refresh();
    notify(text('Signed in as llm4protein. Open a card to edit tags.', '已登录 llm4protein。打开任意卡片即可编辑标签。'));
  } catch (error) {
    message.textContent = errorMessage(error);
  } finally {
    field.value = '';
    field.disabled = false;
    submit.disabled = false;
    submit.textContent = text('Sign in', '登录');
  }
});
signIn.addEventListener('close', () => credentials.reset());
for (const dialog of [detail, signIn]) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('cancel', event => { if (saving) event.preventDefault(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog || saving) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
window.addEventListener('pagehide', () => {
  credentials.reset();
  if (signIn.open) signIn.close();
  if (owner) {
    if (detail.open) detail.close();
    signOut();
  }
});

const compact = matchMedia('(max-width: 550px)');
function setPlaceholder() {
  search.placeholder = compact.matches ? text('Search', '搜索') : text('Search title, source or tag', '搜索标题、来源或标签');
  search.setAttribute('aria-label', search.placeholder);
}
compact.addEventListener('change', setPlaceholder);
setupAppearance(() => {
  document.title = text('Paper Collection', '论文收藏') + ' · Jun Li';
  setPlaceholder();
  year.setAttribute('aria-label', text('Collection year', '收藏年份'));
  input.placeholder = text('Choose or create a tag', '选择或新建标签');
  input.setAttribute('aria-label', input.placeholder);
  document.querySelectorAll('.close').forEach(button => button.setAttribute('aria-label', text('Close', '关闭')));
  refresh();
});

async function loadCollection() {
  const [data, tags] = await Promise.all([fetch('papers.json'), fetch('tags.json', {cache: 'no-cache'})]);
  if (!data.ok || !tags.ok) throw new Error('collection');
  [papers, overrides] = await Promise.all([data.json(), tags.json()]);
  const years = new Set(papers.map(paper => paper.date.slice(0, 4)));
  for (const value of years) year.add(new Option(value, value));
  papers.forEach(makeCard);
  refresh();
  $('#status').hidden = true;
  account.disabled = false;
}
loadCollection().catch(() => {
  const status = $('#status');
  status.removeAttribute('data-zh');
  status.replaceChildren(link('./', text('Could not load the collection. Retry', '加载失败，点击重试')));
  status.firstChild.target = '_self';
});
