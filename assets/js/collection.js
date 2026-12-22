import {connectOwner, isRefs, openEditor} from './tag-store.js?v=17';

const collectionRoot = new URL('../../paper-collection/', import.meta.url);
const $ = selector => document.querySelector(selector);
const grid = $('#grid');
const community = grid.querySelector('.community');
const cardTemplate = $('#card-template').content.firstElementChild;
const search = $('#query');
const year = $('#year');
const choices = $('#choices');
const chosen = $('#chosen');
const suggestions = $('#suggestions');
const detail = $('#detail');
const editor = $('#editor');
const input = $('#tag-input');
const titleInput = $('#title-input');
const retry = $('#retry-save');
const saveState = $('#save-state');
const deletePaper = $('#delete-paper');
const movePaper = $('#move-paper');
const otherCollection = $('#other-collection');
const resourceActions = $('.resource-actions');
const linkWork = $('#link-work');
const picker = $('#related-picker');
const workQuery = $('#work-query');
const workLabel = $('#work-label');
const workForm = $('#work-link-form');
const editMessage = $('#editor-message');
const selected = new Set();
// Both collections share stable paper IDs, including links between them.
const catalog = new Map();
const cards = new Map();
const pending = new Map();
const sourceTags = new Set(['Amir', 'Xinming Tu']);
const reviewTag = 'Unread';
let papers = [];
let overrides = {};
let tagNames = [];
let owner;
let current;
let draft;
let related;
let saving;
let saveTimer;
let emptyTimer;
let noticeTimer;

// Match the colors of related subjects on the Publications page.
const hues = new Map(Object.entries({
  Unread: 28, Amir: 155, 'Xinming Tu': 305,
  Protein: 245, Agent: 317, Design: 263, Benchmark: 157, AI: 289,
  Cell: 188, AI4Science: 252, Optimization: 20, DNA: 342, RNA: 248,
  'De novo': 147, Folding: 294, AIVC: 309, Binder: 252, LLM: 289,
  Review: 231, Health: 197, News: 16, Peptide: 168, Antibody: 180,
  Structure: 242, 'Drug discovery': 245,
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

// Match whole tag names. GLM here denotes genome language models.
const brandColors = new Map(Object.entries({
  claude: '#d97757', anthropic: '#d97757',
  openai: 'var(--ink)', chatgpt: 'var(--ink)', gpt: 'var(--ink)',
  google: '#4285f4', gemini: '#4285f4', deepmind: '#4285f4', 'google deepmind': '#4285f4',
  qwen: '#082dff', nvidia: '#76b900', tencent: '#0053e0',
  apple: '#555', phylo: 'var(--ink)', biomni: 'var(--ink)', xaira: '#002f6c'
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
  const brandColor = brandColors.get(name.trim().toLowerCase());
  if (brandColor) {
    button.classList.add('brand-tag');
    button.style.setProperty('--brand-color', brandColor);
  } else {
    button.style.setProperty('--hue', hue(name));
  }
  button.textContent = name;
  button.title = description + name;
  button.setAttribute('aria-label', button.title);
  button.addEventListener('click', () => action(name, button));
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
  const tags = pending.get(paper)?.after?.tags ?? overrides[paper.id] ?? paper.tags ?? [];
  return tags.filter(tag => typeof tag === 'string' && tag.trim());
}

// Source labels alone do not finish a review, even after the paper is opened.
function needsTopic(paper) {
  const tags = overrides[paper.id] ?? paper.tags ?? [];
  return tags.every(tag => sourceTags.has(tag));
}

const tagPriority = new Map([['LLM', 0], ['Protein', 1], [reviewTag, 3]]);
function collectionTagOrder(a, b) {
  const priority = (tagPriority.get(a) ?? 2) - (tagPriority.get(b) ?? 2);
  return priority || compareTags(a, b);
}

function titleOf(paper) {
  return pending.get(paper)?.after?.title ?? paper.title;
}

function keywordsOf(paper, tags) {
  return ' ' + normalize([titleOf(paper), paper.source, paper.date, paper.url, ...paper.links, ...tags].join(' '));
}

function metadata(time, paper) {
  time.dateTime = paper.date;
  time.textContent = paper.date.replaceAll('-', '/');
  time.title = text('Publication date', '发表日期');
  if (paper.dateBasis === 'documented') {
    time.textContent = text('By ', '见于 ') + time.textContent;
    time.title = text('The linked article mentions this platform by this date', '关联文章已于此日公开提及该平台');
  }
}

function loadPreview(image) {
  if (image.hasAttribute('src')) return;
  const cover = new URL(image.dataset.src);
  if (!cover.search) {
    // New imports can be published before a smaller preview is available.
    image.addEventListener('error', () => { image.src = image.dataset.src; }, {once: true});
    cover.pathname = cover.pathname.replace('/covers/', '/thumbs/');
  }
  image.src = cover.href;
}

// Only measure tags and start decoding covers close to the viewport.
const nearCards = new Set();
const cardObserver = new IntersectionObserver(entries => {
  for (const {target: card, isIntersecting} of entries) {
    if (!isIntersecting || !card.isConnected) {
      nearCards.delete(card);
      continue;
    }
    nearCards.add(card);
    loadPreview(card.firstElementChild);
  }
  scheduleTagLayout();
}, {rootMargin: '460px 0px'});

function makeCard(paper, index, parent = grid) {
  const card = cardTemplate.cloneNode(true);
  const image = card.querySelector('img');
  const cover = new URL('covers/' + paper.id + '.webp', collectionRoot);
  if (paper.coverVersion) cover.searchParams.set('v', paper.coverVersion);
  image.dataset.src = cover.href;
  if (index < (compact.matches ? 1 : 4)) {
    image.fetchPriority = 'high';
    loadPreview(image);
  }
  cardObserver.observe(card);
  const title = card.querySelector('.open-paper');
  title.addEventListener('click', () => showPaper(paper));
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'more-tags';
  more.textContent = '…';
  more.setAttribute('aria-haspopup', 'dialog');
  more.addEventListener('click', () => showPaper(paper));
  const source = card.querySelector('.source');
  source.href = paper.url;
  source.textContent = paper.source;
  source.addEventListener('click', () => markRead(paper));
  source.addEventListener('auxclick', event => {
    if (event.button === 1) markRead(paper);
  });
  card.querySelector('.edit').addEventListener('click', () => showPaper(paper));
  cards.set(paper, {card, more, title, group: card.querySelector('.tags')});
  parent.append(card);
}

function setReadState(paper) {
  const {card, title} = cards.get(paper);
  const unread = owner?.unread.has(paper.id) ?? false;
  card.classList.toggle('unread', unread);
  const label = (unread ? text('New · ', '新加入 · ') : '') + titleOf(paper);
  title.title = label;
  title.setAttribute('aria-label', label);
}

const buttonVersions = new WeakMap();
function updateButtons(container, names, makeButton) {
  const version = JSON.stringify([root.lang, names]);
  if (buttonVersions.get(container) === version) return;
  buttonVersions.set(container, version);
  container.replaceChildren(...names.map(makeButton));
}

function refresh() {
  const activeTags = new Set();
  for (const paper of papers) {
    const entry = cards.get(paper);
    const {card, more, group} = entry;
    const tags = tagsOf(paper);
    // A tagged paper can be marked unread again without changing its public tags.
    if (owner && (owner.unread.has(paper.id) || needsTopic(paper))) tags.push(reviewTag);
    entry.tags = tags;
    for (const tag of tags) activeTags.add(tag);
    const title = titleOf(paper);
    const failed = Boolean(pending.get(paper)?.error);
    const version = JSON.stringify([title, tags, root.lang, Boolean(owner), failed]);
    if (version === entry.version) continue;
    entry.version = version;
    entry.title.firstElementChild.textContent = title;
    setReadState(paper);
    entry.keywords = keywordsOf(paper, tags);
    more.hidden = true;
    more.setAttribute('aria-label', text('Show all tags for ', '查看全部标签 · ') + title);
    group.replaceChildren(...tags.sort(collectionTagOrder).map(filterButton), more);
    group.classList.toggle('measure', tags.length > 2);
    card.querySelector('.source').title = text('Open source · ', '打开原文 · ') + paper.source;
    metadata(card.querySelector('time'), paper);
    const edit = card.querySelector('.edit');
    edit.hidden = !owner;
    edit.classList.toggle('unsaved', failed);
    edit.title = failed ? text('Unsaved changes. Retry', '尚未保存，点击重试') : text('Edit paper', '编辑论文');
    edit.setAttribute('aria-label', edit.title + ' · ' + title);
  }
  for (const tag of selected) if (!activeTags.has(tag)) selected.delete(tag);
  updateButtons(choices, [...activeTags].sort(collectionTagOrder), filterButton);
  if (owner) {
    // Suggest existing topics even for the very first paper moved to Refs.
    const topics = new Set();
    for (const paper of catalog.values()) {
      if (pending.get(paper)?.remove) continue;
      for (const tag of tagsOf(paper)) topics.add(tag);
    }
    tagNames = [...topics].sort(collectionTagOrder);
  }
  filter();
}

function filter() {
  const query = normalize(search.value);
  const terms = query ? query.split(' ').map(term => /^[a-z]{1,3}$/.test(term) ? ' ' + term : term) : [];
  const filters = [...selected].sort(collectionTagOrder);
  const filtered = Boolean(query || year.value || filters.length);
  if (community) community.hidden = filtered;
  let count = 0;
  let firstVisible;
  for (const [paper, {card, keywords, tags}] of cards) {
    if (leavingCollection(paper)) {
      card.hidden = true;
      continue;
    }
    const visible = !filtered || (paper.date.startsWith(year.value) && filters.every(tag => tags.includes(tag))
      && terms.every(term => keywords.includes(term)));
    if (card.hidden === visible) card.hidden = !visible;
    if (visible) {
      firstVisible ??= card;
      count++;
    }
  }
  if (firstVisible !== measuredCard) {
    cardSize.disconnect();
    measuredCard = firstVisible;
    if (measuredCard) cardSize.observe(measuredCard);
  }
  $('#empty').hidden = !papers.length || count > 0;
  $('#applied').hidden = !filtered;
  $('#count').textContent = filtered ? count + ' / ' + papers.length : papers.length;
  $('#count').setAttribute('aria-label', text(count + ' collection entries', count + ' 条收藏'));
  updateButtons(chosen, filters, name => tagButton(name, selectTag, text('Remove filter ', '移除筛选 ')));
  for (const tag of choices.children) {
    const pressed = String(selected.has(tag.textContent));
    if (tag.getAttribute('aria-pressed') !== pressed) tag.setAttribute('aria-pressed', pressed);
  }
  year.parentElement.classList.toggle('active', Boolean(year.value));
  scheduleTagLayout();
}

// Reserve the actual row height while offscreen cards skip layout and painting.
let measuredCard;
const cardSize = new ResizeObserver(([entry]) => {
  if (entry.contentRect.height) grid.style.setProperty('--card-height', entry.contentRect.height + 'px');
});

// Measure the wrapped chips together, then hide whole chips to make room for the ellipsis.
let layoutFrame;
function scheduleTagLayout() {
  if (layoutFrame) return;
  layoutFrame = requestAnimationFrame(() => {
    layoutFrame = null;
    const groups = [];
    for (const card of nearCards) {
      if (card.hidden) continue;
      const group = card.querySelector('.tags.measure');
      if (group) groups.push(group);
    }
    for (const group of groups) {
      for (const button of group.querySelectorAll('[hidden]')) button.hidden = false;
    }
    const hidden = [];
    for (const group of groups) {
      const more = group.lastElementChild;
      const last = more.previousElementSibling;
      const {top, right, bottom} = group.getBoundingClientRect();
      if (!last || last.getBoundingClientRect().bottom <= bottom + 0.5) {
        hidden.push(more);
        continue;
      }
      const limit = right - more.offsetWidth - parseFloat(getComputedStyle(group).columnGap);
      for (let chip = last; chip; chip = chip.previousElementSibling) {
        const box = chip.getBoundingClientRect();
        if (box.top <= top + 0.5 || (box.bottom <= bottom + 0.5 && box.right <= limit)) break;
        hidden.push(chip);
      }
    }
    for (const button of hidden) button.hidden = true;
    for (const group of groups) group.classList.remove('measure');
  });
}
function measureAllTags() {
  for (const {group, tags} of cards.values()) {
    if (tags?.length > 2) group.classList.add('measure');
  }
  scheduleTagLayout();
}
let layoutWidth = window.innerWidth;
window.addEventListener('resize', () => {
  if (window.innerWidth === layoutWidth) return;
  layoutWidth = window.innerWidth;
  measureAllTags();
});
document.fonts.ready.then(measureAllTags);

function selectTag(name, button) {
  if (selected.has(name)) selected.delete(name);
  else selected.add(name);
  if (detail.open) detail.close();
  filter();
  if (!choices.contains(button)) choices.scrollIntoView({block: 'start', behavior: 'instant'});
  else if (compact.matches && selected.size) $('#applied').scrollIntoView({block: 'start', behavior: 'instant'});
}

function reset() {
  selected.clear();
  search.value = '';
  year.value = '';
  filter();
}

search.addEventListener('input', filter);
year.addEventListener('change', filter);
$('#reset').addEventListener('click', reset);
$('#show-all').addEventListener('click', reset);

function resource(url, primary) {
  const {hostname, pathname} = new URL(url);
  let label = primary ? text('View original', '查看原文') : hostname.replace(/^www\./, '');
  if (/\.pdf$|\/pdf\b|\/getPdf$/i.test(pathname)) label = 'PDF';
  else if (hostname === 'github.com') label = 'GitHub';
  else if (hostname === 'x.com') label = 'X';
  else if (hostname === 'arxiv.org') label = 'arXiv';
  else if (hostname === 'huggingface.co') label = 'Hugging Face';
  else if (hostname === 'doi.org') label = pathname.includes('zenodo.') ? 'Zenodo' : 'DOI';
  else if (pathname.startsWith('/genome-gazing/')) label = 'Genome Gazing #' + pathname.split('/').at(-1);
  const anchor = link(url, label);
  if (label === 'GitHub') anchor.title = pathname.split('/').slice(1, 3).join('/');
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

function renderResources() {
  const resources = $('.resources');
  resources.replaceChildren();
  const repositories = new Set();
  for (const url of [current.url, ...current.links]) {
    const anchor = resource(url, url === current.url);
    if (anchor.textContent === 'GitHub') {
      if (repositories.has(anchor.title)) continue;
      repositories.add(anchor.title);
    }
    resources.append(anchor);
  }
  for (const item of related) {
    const target = item.id ? catalog.get(item.id) : item;
    if (!target || pending.get(target)?.remove) continue;
    const name = item.id ? titleOf(target) : item.label;
    const pill = document.createElement('span');
    pill.className = 'related-link';
    const anchor = new URL(target.url).hostname === 'github.com' ? resource(target.url, false) : link(target.url, name);
    anchor.title = name;
    if (item.id) anchor.addEventListener('click', () => markRead(target));
    pill.append(anchor);
    if (owner) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', text('Unlink ', '解除关联 ') + name);
      remove.addEventListener('click', () => {
        related = related.filter(work => work !== item);
        renderResources();
        queueSave();
      });
      pill.append(remove);
    }
    resources.append(pill);
  }
  resourceActions.hidden = !owner;
  resources.append(resourceActions);
}

function addWork(work) {
  related = [...related, work];
  picker.close();
  renderResources();
  queueSave();
}

function workURL() {
  try {
    const url = new URL(workQuery.value.trim());
    if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url;
  } catch { /* A search term is also valid input. */ }
}

function findWorks() {
  const results = $('#work-results');
  const message = $('#work-message');
  results.replaceChildren();
  message.textContent = '';
  workForm.hidden = true;
  const url = workURL();
  const linked = new Set([current.url, ...current.links]);
  for (const item of related) linked.add(item.url || catalog.get(item.id)?.url);
  if (url && linked.has(url.href)) {
    message.textContent = text('This link is already on the paper.', '这篇论文已有此链接。');
    return;
  }
  const terms = normalize(workQuery.value).split(' ');
  for (const paper of catalog.values()) {
    if (linked.has(paper.url) || pending.get(paper)?.remove) continue;
    const keywords = cards.get(paper)?.keywords ?? keywordsOf(paper, tagsOf(paper));
    if (url ? paper.url !== url.href : !terms.every(term => keywords.includes(term))) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = titleOf(paper);
    const info = document.createElement('small');
    info.textContent = paper.source + ' · ' + paper.date;
    button.append(info);
    button.addEventListener('click', () => addWork({id: paper.id}));
    results.append(button);
  }
  if (results.childElementCount) return;
  if (url) workForm.hidden = false;
  else message.textContent = text('No match. Paste a full web address to add a link.', '未找到匹配项，可粘贴完整网址添加外部链接。');
}

linkWork.addEventListener('click', () => {
  workQuery.value = workLabel.value = '';
  findWorks();
  picker.showModal();
});
$('#related-picker .close').addEventListener('click', () => picker.close());
workQuery.addEventListener('input', findWorks);
workForm.addEventListener('submit', event => {
  event.preventDefault();
  const url = workURL();
  if (url && !workForm.hidden) addWork({url: url.href, label: workLabel.value.trim() || url.hostname});
});

async function markRead(paper) {
  if (!owner?.unread.delete(paper.id)) return;
  if (cards.has(paper)) setReadState(paper);
  try {
    await owner.markRead(paper.id);
  } catch {
    owner.unread.add(paper.id);
    if (cards.has(paper)) setReadState(paper);
    notify(text('Could not save reading status. Reopen to retry.', '已读状态保存失败，请重新打开这篇文章。'));
    return;
  }
  if (cards.has(paper) && !needsTopic(paper)) refresh();
}

function showPaper(paper) {
  clearTimeout(emptyTimer);
  current = paper;
  draft = [...tagsOf(paper)];
  related = pending.get(paper)?.after?.related ?? paper.related ?? [];
  input.value = '';
  editMessage.textContent = '';
  saveState.textContent = '';
  editor.hidden = !owner;
  $('#title-editor').hidden = !owner;
  $('#paper-title').hidden = Boolean(owner);
  detail.classList.toggle('editing', !editor.hidden);
  if (!owner) $('#cover').src = cards.get(paper).card.querySelector('img').dataset.src;
  $('#paper-title').textContent = titleInput.value = titleOf(paper);
  $('#source').textContent = paper.source;
  metadata($('#detail time'), paper);
  renderCredit(paper);
  renderResources();
  renderTags();
  detail.showModal();
  markRead(paper);
  if (owner) renderSaveState();
  detail.scrollTop = 0;
  if (!editor.hidden && !compact.matches) input.focus({preventScroll: true});
}

function notify(message) {
  clearTimeout(noticeTimer);
  $('#notice').textContent = message;
  noticeTimer = setTimeout(() => { $('#notice').textContent = ''; }, 4200);
}

function renderTags() {
  const tags = $('#paper-tags');
  const ordered = [...draft].sort(collectionTagOrder);
  if (editor.hidden) {
    tags.replaceChildren(...ordered.map(filterButton));
    return;
  }
  tags.replaceChildren(...ordered.map(name => tagButton(name, removeTag, text('Remove ', '移除标签 '))));
  if (needsTopic(current)) {
    const status = document.createElement('span');
    status.textContent = reviewTag;
    status.style.setProperty('--hue', hue(reviewTag));
    status.title = text('Add a topic tag to finish reviewing', '添加主题标签后自动完成审阅');
    tags.append(status);
  }
  renderSuggestions();
}

function removeTag(name) {
  draft = draft.filter(tag => tag !== name);
  queueSave();
  renderTags();
}

function renderSuggestions() {
  const query = normalize(input.value);
  const available = tagNames.filter(name => !draft.includes(name) && normalize(name).includes(query));
  updateButtons(suggestions, available, name => tagButton(name, addTags, text('Add ', '添加标签 ')));
  $('#add-tag').disabled = !input.value.trim();
}

function addTags(value) {
  const added = value.split(/[,，;；、\r\n\t]+/).map(s => s.trim().replace(/\s+/g, ' ')).filter(Boolean);
  const next = [...draft];
  for (const name of added) {
    if (name.toLowerCase() === reviewTag.toLowerCase()) continue;
    const matches = tag => tag.toLowerCase() === name.toLowerCase();
    if (!next.some(matches)) next.push(tagNames.find(matches) || name);
  }
  if (next.length > 40 || next.some(name => name.length > 60)) {
    editMessage.textContent = text('Use up to 40 tags of 60 characters each.', '每篇最多 40 个标签，每个最多 60 个字符。');
    return false;
  }
  const changed = next.length !== draft.length;
  draft = next;
  input.value = '';
  editMessage.textContent = '';
  if (changed) queueSave();
  renderTags();
  input.focus({preventScroll: true});
  return true;
}

titleInput.addEventListener('input', event => {
  if (!event.isComposing) queueSave();
});
titleInput.addEventListener('compositionend', () => queueSave());
titleInput.addEventListener('keydown', event => {
  if (event.isComposing || event.key !== 'Enter') return;
  event.preventDefault();
  input.focus();
  flushSaves();
});
input.addEventListener('input', () => {
  renderSuggestions();
  scheduleEmptyRemoval();
});
input.addEventListener('keydown', event => {
  if (event.isComposing || !/^[,，;；、]$/.test(event.key)) return;
  event.preventDefault();
  addTags(input.value);
});
input.addEventListener('paste', event => {
  const value = event.clipboardData?.getData('text') || '';
  if (!/[,，;；、\r\n\t]/.test(value)) return;
  event.preventDefault();
  addTags(input.value.slice(0, input.selectionStart) + value + input.value.slice(input.selectionEnd));
});
editor.addEventListener('submit', event => {
  event.preventDefault();
  addTags(input.value);
});
detail.addEventListener('keydown', event => {
  if (editor.hidden || event.isComposing || !(event.metaKey || event.ctrlKey)) return;
  if (event.key.toLowerCase() === 's' || event.key === 'Enter') {
    event.preventDefault();
    if (input.value.trim()) addTags(input.value);
    flushSaves();
  }
});

function errorMessage(error) {
  switch (error.message) {
    case 'owner':
    case '401': return text('Reopen the editor with your GitHub account.', '请用站主的 GitHub 账号重新打开编辑器。');
    case '403':
    case '404': return text('Check the GitHub app’s access to the website repository.', '请检查 GitHub 应用对网站仓库的授权。');
    case '409':
    case '422': return text('The collection changed. Reload and check the paper again.', '收藏已更新，请刷新后重新核对论文。');
    default: return text('Could not reach the editor or GitHub. Retry.', '连接编辑器或 GitHub 失败，请重试。');
  }
}

function renderSaveState() {
  const edit = pending.get(current);
  const invalidTitle = !titleInput.value.trim();
  retry.hidden = !edit?.error;
  if (edit) saveState.textContent = edit.error ? '' : text('Saving…', '保存中…');
  if (edit?.error) editMessage.textContent = errorMessage(edit.error);
  if (invalidTitle) editMessage.textContent = text('Enter a title.', '请输入标题。');
  $('#done-edit').disabled = invalidTitle && !removedLastTag();
  // Moving must never enter the delete path while the first tag is still saving.
  const removingInFlightTag = saving?.paper === current && saving.edit.after?.tags.length && !draft.length;
  movePaper.disabled = invalidTitle || removedLastTag() || removingInFlightTag;
  scheduleEmptyRemoval();
}

// An imported paper can start without topics. Only removing the last saved tag deletes it.
function removedLastTag() {
  return !draft.length && pending.get(current)?.before?.tags.length > 0;
}

function scheduleEmptyRemoval() {
  clearTimeout(emptyTimer);
  if (!owner || !detail.open || !removedLastTag()) return;
  if (input.value.trim() || picker.open) {
    saveState.textContent = text('Add a tag', '请添加标签');
    return;
  }
  saveState.textContent = text('Deleting in 3s', '3 秒后删除');
  const paper = current;
  emptyTimer = setTimeout(() => {
    if (current === paper && !draft.length && !input.value.trim() && !picker.open) removeCurrent(true);
  }, 3000);
}
picker.addEventListener('close', scheduleEmptyRemoval);

function queueSave(moveTo) {
  if (!owner) return;
  const previous = pending.get(current);
  const tagsChanged = JSON.stringify(tagsOf(current)) !== JSON.stringify(draft);
  const before = previous?.before ?? {title: current.title, tags: tagsOf(current), related: current.related ?? []};
  const title = titleInput.value.trim().replace(/\s+/g, ' ') || titleOf(current);
  const after = {title, tags: draft, related};
  editMessage.textContent = '';
  if (previous || moveTo || JSON.stringify(before) !== JSON.stringify(after)) {
    pending.set(current, {before, after, moveTo});
    if (tagsChanged) refresh();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSaves, tagsChanged ? 300 : 600);
  }
  renderSaveState();
}

// Wait for the last-tag removal timer, but allow title and link edits on new imports.
async function flushSaves() {
  clearTimeout(saveTimer);
  saveTimer = null;
  if (saving) return;
  const next = [...pending].find(([, edit]) => !edit.error && (edit.remove || edit.after.tags.length || !edit.before.tags.length));
  if (!next) return;
  const [paper, edit] = next;
  saving = {paper, edit};
  if (detail.open) renderSaveState();
  try {
    const result = edit.remove
      ? await owner.remove(paper, edit.expectedTags)
      : await owner.save(paper, edit.before, edit.after, edit.moveTo);
    if (edit.moveTo && result.entries[paper.id]?.collection !== edit.moveTo) throw new Error('409');
    const latest = pending.get(paper);
    if (latest === edit) pending.delete(paper);
    else if (latest.remove) {
      if (latest.expectedTags) latest.expectedTags = edit.after.tags;
    } else if (edit.after.tags.length && !latest.after.tags.length && (current !== paper || !detail.open)) {
      // The first tag was saved after the editor closed with that tag removed.
      pending.set(paper, {remove: true, expectedTags: edit.after.tags});
    } else latest.before = edit.after;
    syncCollection(result);
    if (edit.remove) notify(text('Paper deleted.', '论文已删除。'));
    if (edit.moveTo) notify(isRefs ? text('Moved to Home.', '已移回首页。') : text('Moved to Refs.', '已移至 Refs。'));
    if (current === paper && detail.open && latest === edit) {
      if (titleInput.value.trim() && document.activeElement !== titleInput) titleInput.value = paper.title;
      draft = [...tagsOf(paper)];
      related = paper.related ?? [];
      renderResources();
      renderTags();
      saveState.textContent = text('Saved', '已保存');
    }
  } catch (error) {
    if (edit.remove) {
      pending.delete(paper);
      refreshCollection();
      notify(text('Deletion failed. Paper restored. Try again.', '删除失败，已恢复原卡片，请重试。'));
    } else if (edit.moveTo) {
      if (JSON.stringify(edit.before) === JSON.stringify(edit.after)) pending.delete(paper);
      else edit.error = error;
      refreshCollection();
      notify(text('Move failed. Reopen the paper to retry.', '移动失败，请重新打开论文重试。'));
    } else if (pending.get(paper) === edit) {
      edit.error = error;
      refresh();
      if (current !== paper || !detail.open) notify(text('Save failed. Reopen the marked card to retry.', '保存失败，请重新打开红色标记的卡片重试。'));
    }
  } finally {
    saving = null;
    if (detail.open) renderSaveState();
    if (!saveTimer) flushSaves();
  }
}

retry.addEventListener('click', () => {
  if (pending.get(current)?.moveTo) return moveCurrent();
  queueSave();
  flushSaves();
});
window.addEventListener('beforeunload', event => {
  if (pending.size) event.preventDefault();
});

function removeCurrent(automatic) {
  if (!owner || !detail.open || !cards.has(current)) return;
  clearTimeout(emptyTimer);
  const expectedTags = automatic ? pending.get(current)?.before.tags ?? tagsOf(current) : undefined;
  pending.set(current, {remove: true, expectedTags});
  detail.close();
  refreshCollection();
  notify(text('Removed. Syncing…', '已移除，正在同步…'));
  flushSaves();
}
deletePaper.addEventListener('click', () => removeCurrent(false));

function moveCurrent() {
  if (!owner || !detail.open || movePaper.disabled || !cards.has(current)) return;
  if (input.value.trim() && !addTags(input.value)) return;
  queueSave(isRefs ? 'main' : 'refs');
  detail.close();
  refreshCollection();
  notify(text('Moving paper…', '正在移动论文…'));
  flushSaves();
}
movePaper.addEventListener('click', moveCurrent);

function closeDetail() {
  if (owner && removedLastTag()) {
    if (!input.value.trim()) return removeCurrent(true);
    if (!addTags(input.value)) return;
  }
  detail.close();
  if (pending.size) {
    refresh();
    flushSaves();
  }
}

$('#done-edit').addEventListener('click', () => {
  if (!input.value.trim() || addTags(input.value)) closeDetail();
});
$('#detail .close').addEventListener('click', closeDetail);
detail.addEventListener('cancel', event => {
  event.preventDefault();
  closeDetail();
});
detail.addEventListener('click', event => {
  if (event.target !== detail) return;
  const rect = detail.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDetail();
});

const compact = matchMedia('(max-width: 550px)');
function setPlaceholder() {
  search.placeholder = compact.matches ? text('Search', '搜索') : text('Search title, source or tag', '搜索标题、来源或标签');
  search.setAttribute('aria-label', search.placeholder);
  input.placeholder = compact.matches ? text('Search or add tags', '搜索或新建标签') : text('Search or add tags, separated by commas', '搜索或新建标签，多个标签用逗号分隔');
  input.setAttribute('aria-label', input.placeholder);
}
compact.addEventListener('change', setPlaceholder);
setupAppearance(() => {
  setPlaceholder();
  choices.setAttribute('aria-label', text('Filter by all selected tags', '筛选同时包含所选标签的论文'));
  year.setAttribute('aria-label', text('Publication year', '发表年份'));
  workQuery.placeholder = text('Search papers or paste a URL', '搜索收藏或粘贴网址');
  workLabel.placeholder = text('Link name (optional)', '链接名称（可选）');
  workQuery.setAttribute('aria-label', workQuery.placeholder);
  workLabel.setAttribute('aria-label', workLabel.placeholder);
  document.querySelectorAll('.close').forEach(button => button.setAttribute('aria-label', text('Close', '关闭')));
  refresh();
});

function updateYears() {
  const previous = year.value;
  year.replaceChildren(year.options[0]);
  const years = new Set(papers.map(paper => paper.date.slice(0, 4)));
  for (const value of [...years].sort().reverse()) year.add(new Option(value, value));
  if (years.has(previous)) year.value = previous;
  $('#no-papers').hidden = papers.length > 0;
}

function leavingCollection(paper) {
  const edit = pending.get(paper);
  return edit?.remove || (edit?.moveTo && !edit.error);
}

// Keep hidden cards in insertion order until GitHub acknowledges a move or deletion.
function refreshCollection() {
  papers = [...cards.keys()].filter(paper => !leavingCollection(paper));
  updateYears();
  refresh();
}

function belongsHere(paper) {
  return (paper.collection === 'refs') === isRefs;
}

// The owner can reopen the editor before GitHub Pages publishes a change.
function syncCollection({entries, tags}) {
  overrides = tags;
  for (const paper of catalog.values()) {
    const entry = entries[paper.id];
    if (entry) {
      paper.title = entry.title;
      paper.related = entry.related;
      paper.collection = entry.collection;
      if (belongsHere(paper) || pending.has(paper)) {
        if (!cards.has(paper)) makeCard(paper, cards.size);
        continue;
      }
    } else {
      catalog.delete(paper.id);
      pending.delete(paper);
    }
    const card = cards.get(paper)?.card;
    if (card) {
      cardObserver.unobserve(card);
      nearCards.delete(card);
      card.remove();
      cards.delete(paper);
    }
  }
  if (detail.open && !cards.has(current)) detail.close();
  refreshCollection();
}

function displayCollection(records, tags) {
  overrides = tags;
  catalog.clear();
  for (const paper of records) {
    const imported = paper.tags?.length === 0 && !Object.hasOwn(tags, paper.id);
    if (imported || tagsOf(paper).length) catalog.set(paper.id, paper);
  }
  papers = [...catalog.values()].filter(belongsHere);
  updateYears();
  const fragment = document.createDocumentFragment();
  papers.forEach((paper, index) => makeCard(paper, index, fragment));
  refresh();
  grid.append(fragment);
}

async function loadCollection() {
  if (openEditor()) return;
  // A failed counter request must never prevent loading the collection.
  import('./counters.js?v=1').catch(() => {});
  const verification = connectOwner().catch(error => {
    notify(errorMessage(error));
    return null;
  });
  const [data, tags] = await Promise.all(['papers.json?v=18', 'tags.json?v=17'].map(file =>
    fetch(new URL(file, collectionRoot), {cache: 'no-cache'})
  ));
  if (!data.ok || !tags.ok) throw new Error('collection');
  const [records, labels] = await Promise.all([data.json(), tags.json()]);
  displayCollection(records, labels);
  $('#status').hidden = true;
  if (window.top === window) {
    const paper = catalog.get(new URLSearchParams(location.search).get('paper'));
    if (cards.has(paper)) showPaper(paper);
    return;
  }
  owner = await verification;
  if (owner) {
    otherCollection.href = owner.otherCollection;
    otherCollection.hidden = false;
    // GitHub Pages may still serve the previous release while the repository has new papers.
    if (owner.papers && JSON.stringify(owner.papers) !== JSON.stringify(records)) {
      const opened = current?.id;
      cardObserver.disconnect();
      nearCards.clear();
      for (const {card} of cards.values()) card.remove();
      cards.clear();
      displayCollection(owner.papers, owner.tags);
      current = papers.find(paper => paper.id === opened);
      if (detail.open && !current) detail.close();
    } else {
      syncCollection(owner);
    }
    if (detail.open) showPaper(current);
  }
}
loadCollection().catch(() => {
  const status = $('#status');
  status.removeAttribute('data-zh');
  status.replaceChildren(link('./', text('Could not load the collection. Retry', '加载失败，点击重试')));
  status.firstChild.target = '_self';
});
