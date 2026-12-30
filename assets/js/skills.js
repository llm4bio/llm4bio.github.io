const $ = selector => document.querySelector(selector);
const repositoryName = 'llm4bio/BioSkills';
const repository = 'https://github.com/' + repositoryName;
const noticeURL = repository + '/blob/main/THIRD_PARTY_NOTICES.md';
const pageSize = 36;
const commonTopics = ['fold', 'cofold', 'search', 'msa', 'ab', 'pep', 'enz', 'bind'];
const hues = [242, 283, 348, 28, 159, 190, 313, 230, 64, 140, 300, 21, 204, 341, 75, 255, 178];
const kinds = {
  skill: ['Skill', '技能'], workflow: ['Workflow', '工作流'],
  method: ['Method', '方法'], support: ['Support guide', '辅助指南']
};
const accessTypes = {file: ['In repository', '仓库内有文件'], reference: ['Index only', '仅索引']};
const licenseNames = {
  'Unspecified': ['Unspecified', '授权未明确'], 'Provider terms': ['Provider terms', '提供方条款'],
  'Mixed': ['Mixed licenses', '多种许可'], 'Per entry': ['See entry', '见单项条款'],
  'Proprietary': ['Proprietary', '专有许可'], 'VenusFactory NC': ['VenusFactory NC', 'VenusFactory 非商业'],
  'Noncommercial': ['Noncommercial', '非商业许可']
};
const inputs = {
  q: $('#query'), source: $('#sourceFilter'), license: $('#license'),
  access: $('#access'), kind: $('#kind'), primary: $('#primary')
};
const detail = $('#detail');
const topicMap = new Map();
let groups, sources, entries, results;
let group = 'research';
let tag = '';
let limit = pageSize;
let expanded = false;
let starsUpdated = '';
const starFormat = new Intl.NumberFormat('en-US');

function element(type, value, className) {
  const el = document.createElement(type);
  el.textContent = value;
  if (className) el.className = className;
  return el;
}

function licenseLabel(name) {
  return licenseNames[name] ? text(...licenseNames[name]) : name;
}

function link(label, url) {
  const a = element('a', label);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function populate(select, title, values) {
  const current = select.value;
  select.setAttribute('aria-label', title);
  select.replaceChildren(new Option(title, ''));
  for (const [value, label] of values) select.add(new Option(label, value));
  if (current) select.value = current;
}

function labels() {
  const query = text('Search skills, tasks or sources', '搜索技能、任务或来源');
  inputs.q.placeholder = query;
  inputs.q.setAttribute('aria-label', query);
  $('#choices').setAttribute('aria-label', text('Research area', '研究方向'));
  $('#topics').setAttribute('aria-label', text('Tasks', '具体任务'));
  $('.close').setAttribute('aria-label', text('Close', '关闭'));
  const projects = Object.entries(sources).map(([id, s]) => [id, s.label]);
  projects.sort((a, b) => compareTags(a[1], b[1]));
  populate(inputs.source, text('All sources', '全部来源'), projects);
  const licenses = [...new Set(entries.map(a => a.license))].sort(compareTags);
  populate(inputs.license, text('All licenses', '全部许可'), licenses.map(l => [l, licenseLabel(l)]));
  const choices = types => Object.entries(types).map(([id, name]) => [id, text(...name)]);
  populate(inputs.access, text('All locations', '全部收录方式'), choices(accessTypes));
  populate(inputs.kind, text('All types', '全部类型'), choices(kinds));
}

function readFilters() {
  const params = new URLSearchParams(location.search);
  expanded = params.get('rank') === 'stars';
  for (const [name, input] of Object.entries(inputs)) {
    if (name === 'primary') input.checked = params.get(name) === '1';
    else {
      input.value = params.get(name) || '';
      if (input.selectedIndex === -1) input.value = '';
    }
  }
  const requested = params.get('group');
  group = groups.some(g => g.id === requested) || requested === 'all' ? requested : 'research';
  const topic = topicMap.get(params.get('tag'));
  tag = topic ? topic.key : '';
  if (topic) group = topic.group;
  limit = pageSize;
  render();
}

function update() {
  const params = new URLSearchParams();
  if (expanded) params.set('rank', 'stars');
  if (tag) params.set('tag', tag);
  else if (group !== 'research') params.set('group', group);
  for (const [name, input] of Object.entries(inputs)) {
    const value = name === 'primary' ? (input.checked ? '1' : '') : input.value;
    if (value) params.set(name, value);
  }
  history.replaceState(null, '', location.pathname + (params.size ? '?' + params : ''));
  limit = pageSize;
  render();
}

function reset() {
  history.replaceState(null, '', location.pathname + (expanded ? '?rank=stars' : ''));
  readFilters();
}

function pill(label, hue, onClick, active) {
  const button = element('button', label, 'tag');
  button.style.setProperty('--hue', hue);
  if (active !== undefined) button.setAttribute('aria-pressed', String(active));
  button.addEventListener('click', onClick);
  return button;
}

function topicPill(key, count) {
  const topic = topicMap.get(key);
  const isFilter = count !== undefined;
  const suffix = isFilter ? ' · ' + count : '';
  return pill(text(...topic.names) + suffix, topic.hue, () => {
    if (detail.open) detail.close();
    group = topic.group;
    tag = isFilter && tag === key ? '' : key;
    update();
    if (!isFilter) window.scrollTo(0, 0);
    $('#topics [aria-pressed="true"]')?.focus({preventScroll: true});
  }, isFilter ? tag === key : undefined);
}

function matchesQuery(entry, project, words) {
  return words.every(word => entry.search.includes(word) || project?.search.includes(word));
}

function matchesFilters(a, words) {
  return (!inputs.source.value || String(a.source) === inputs.source.value)
    && (!inputs.license.value || a.license === inputs.license.value)
    && (!inputs.access.value || (a.file ? 'file' : 'reference') === inputs.access.value)
    && (!inputs.kind.value || a.kind === inputs.kind.value)
    && (matchesQuery(a, null, words) || a.projects.some(project => matchesQuery(a, project, words)));
}

function render() {
  const q = normalize(inputs.q.value);
  const words = q.split(' ').filter(Boolean);
  const counts = new Map();
  const increment = key => counts.set(key, (counts.get(key) || 0) + 1);
  results = [];
  for (const entry of entries) {
    if (!matchesFilters(entry, words)) continue;
    const tasks = inputs.primary.checked ? entry.primary : entry.tags;
    const areas = new Set(tasks.map(key => topicMap.get(key).group));
    if (!areas.has('tools')) areas.add('research');
    areas.add('all');
    areas.forEach(increment);
    tasks.forEach(key => increment('tag-' + key));
    if (areas.has(group) && (!tag || tasks.includes(tag))) results.push(entry);
  }
  const categories = [
    {id: 'research', en: 'Research', zh: '全部科研', hue: 250},
    ...groups, {id: 'all', en: 'All entries', zh: '全部条目', hue: 250}
  ];
  const area = $('#area');
  area.setAttribute('aria-label', text('Research area', '研究方向'));
  area.replaceChildren();
  $('#choices').replaceChildren(...categories.map(g => {
    const label = text(g.en, g.zh) + ' · ' + (counts.get(g.id) || 0).toLocaleString('en-US');
    area.add(new Option(label, g.id, false, group === g.id));
    const b = pill(label, g.hue, () => {
      group = g.id;
      tag = '';
      update();
      $('#choices [aria-pressed="true"]').focus({preventScroll: true});
    }, g.id === group);
    b.dataset.group = g.id;
    return b;
  }));
  const current = categories.find(g => g.id === group);
  const tasks = current.tags ? Object.keys(current.tags) : commonTopics;
  const topicButtons = tasks.map(key => topicPill(key, counts.get('tag-' + key) || 0));
  const topicLabel = current.tags ? text('Tasks', '具体任务') : text('Quick filters', '常用任务');
  $('#topics').replaceChildren(element('strong', topicLabel), ...topicButtons);
  $('#count').textContent = results.length.toLocaleString('en-US');
  $('#empty').hidden = results.length !== 0;
  $('#reset').disabled = !location.search || location.search === '?rank=stars';
  for (const select of document.querySelectorAll('select')) select.classList.toggle('active', !!select.value);
  $('#grid').replaceChildren();
  renderRanking(tag ? text(...topicMap.get(tag).names) : text(current.en, current.zh), words);
  showCards(0);
}

async function loadStars() {
  const response = await fetch('./stars.json', {cache: 'no-cache', signal: AbortSignal.timeout(12000)});
  if (!response.ok) throw new Error(String(response.status));
  const snapshot = await response.json();
  const updated = new Date(snapshot.updatedAt).toISOString().slice(0, 10);
  const byId = new Map(entries.map(a => [a.id, a]));
  for (const project of snapshot.repositories) {
    if (!Number.isSafeInteger(project.stars) || project.stars < 0
        || !/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(project.repo)) continue;
    project.search = normalize(project.name + ' ' + project.repo);
    for (const id of project.entries) {
      const entry = byId.get(id);
      if (!entry) continue;
      entry.projects.push(project);
    }
  }
  starsUpdated = updated;
}

function starCount(count) {
  const stars = element('span', '', 'rank-stars');
  const icon = element('span', '★', 'star-icon');
  icon.setAttribute('aria-hidden', 'true');
  const value = starFormat.format(count);
  stars.append(icon, ' ' + value);
  stars.setAttribute('aria-label', value + text(' GitHub stars', ' 个 GitHub Star'));
  return stars;
}

function rankRow(project, matches, place, maximum) {
  const row = element('div', '', 'rank-row');
  row.dataset.place = place;
  const rank = element('span', String(place), 'rank-place');
  const title = element('strong', project.name, 'rank-name');
  const repo = link(project.repo, 'https://github.com/' + project.repo);
  const bar = element('div', '', 'rank-bar');
  bar.setAttribute('aria-hidden', 'true');
  bar.style.setProperty('--share', (maximum ? project.stars / maximum * 100 : 0) + '%');
  const label = text(matches.length === 1 ? 'entry' : 'entries', '条记录');
  const toggle = element('button', matches.length + ' ' + label, 'rank-entries');
  const related = element('div', '', 'rank-links');
  related.id = 'entries-' + project.repo;
  related.hidden = true;
  toggle.setAttribute('aria-label', project.name + ' · ' + toggle.textContent);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', related.id);
  toggle.addEventListener('click', () => {
    related.hidden = !related.hidden;
    toggle.setAttribute('aria-expanded', String(!related.hidden));
    if (related.hidden || related.childElementCount) return;
    for (const a of matches) {
      const button = element('button', displayName(a) + ' · ' + sources[a.source].label);
      button.setAttribute('aria-haspopup', 'dialog');
      button.addEventListener('click', () => showDetail(a));
      related.append(button);
    }
  });
  row.append(rank, title, repo, bar, starCount(project.stars), toggle, related);
  return row;
}

function renderRanking(area, words) {
  const section = $('#leaderboard');
  section.hidden = !results.length;
  if (section.hidden) return;
  const grouped = new Map();
  let covered = 0;
  for (const entry of results) {
    if (entry.projects.length) covered++;
    for (const project of entry.projects) {
      if (!matchesQuery(entry, project, words)) continue;
      if (!grouped.has(project)) grouped.set(project, []);
      grouped.get(project).push(entry);
    }
  }
  const projects = [...grouped.keys()].sort((a, b) => b.stars - a.stars || compareTags(a.name, b.name));
  const size = projects.length;
  const board = $('#ranking');
  const toggle = $('#rank-toggle');
  const full = expanded && size > 3;
  board.classList.toggle('expanded', full);
  board.replaceChildren();
  $('#rank-columns').hidden = !full;
  toggle.hidden = size <= 3;
  toggle.setAttribute('aria-expanded', String(full));
  toggle.textContent = full ? text('Show top 3', '收起榜单') : text('View all ' + size, '完整榜单 · ' + size);
  $('#rank-collapse').hidden = !full || size < 12;
  $('#rank-area').textContent = area;
  const note = $('#rank-note');
  if (!starsUpdated) {
    note.textContent = text('Star counts unavailable. Reload to retry.', 'Star 数据加载失败，请刷新重试。');
    return;
  }
  if (!size) {
    note.textContent = text('No verified tool repository for these entries.', '当前条目尚未匹配到可核实的工具原仓库。');
    return;
  }
  const fraction = starFormat.format(covered) + ' / ' + starFormat.format(results.length);
  note.textContent = text(
    size + (size === 1 ? ' original repository' : ' original repositories') + ' · ' + fraction + ' entries linked',
    size + ' 个工具原仓库 · 已匹配 ' + fraction + ' 条记录'
  );
  const date = element('time', text('Updated ', '更新于 ') + starsUpdated + '\u00a0UTC', 'rank-date');
  date.dateTime = starsUpdated;
  note.append(date);
  let place = 0;
  for (const [index, project] of projects.entries()) {
    if (!full && index === 3) break;
    if (!index || projects[index - 1].stars !== project.stars) place = index + 1;
    board.append(rankRow(project, grouped.get(project), place, projects[0].stars));
  }
}

function displayName(a) {
  return a.context && a.source !== 34 ? a.context + ' / ' + a.name : a.name;
}

function card(a) {
  const box = $('#card-template').content.firstElementChild.cloneNode(true);
  const source = sources[a.source];
  const open = box.querySelector('.open-paper');
  open.textContent = displayName(a);
  open.addEventListener('click', () => showDetail(a));
  box.querySelector('p').textContent = text(a.en, a.zh);
  const tags = box.querySelector('.tags');
  const keys = tag ? [tag, ...a.tags.filter(key => key !== tag)] : a.tags;
  for (const key of keys.slice(0, 2)) tags.append(topicPill(key));
  const publisher = box.querySelector('.source');
  publisher.textContent = source.label;
  publisher.href = source.home;
  const terms = box.querySelector('.terms');
  terms.textContent = licenseLabel(a.license);
  if (!a.file) terms.prepend(text('Index · ', '索引 · '));
  terms.title = terms.textContent;
  return box;
}

function showCards(offset) {
  const cards = results.slice(offset, limit).map(card);
  $('#grid').append(...cards);
  $('#more').hidden = limit >= results.length;
  $('#more').textContent = text('Show more', '加载更多') + '  ·  ' + limit + ' / ' + results.length;
  if (offset && cards.length) cards[0].querySelector('button').focus({preventScroll: true});
}

function blob(project, ref, path) {
  return 'https://github.com/' + project + '/blob/' + ref + '/' + path.split('/').map(encodeURIComponent).join('/');
}

function showDetail(a) {
  const source = sources[a.source];
  const facts = $('#facts');
  const actions = $('.resources');
  const heading = displayName(a) + (a.source === 34 ? ' · ' + a.context : '');
  $('#paper-title').textContent = heading;
  $('#byline').textContent = source.label + ' · ' + text(...kinds[a.kind]);
  $('#purpose').textContent = text(a.en, a.zh);
  $('#paper-tags').replaceChildren(...a.primary.map(k => topicPill(k)));
  facts.replaceChildren();
  actions.replaceChildren();
  function fact(title, content) {
    const dd = document.createElement('dd');
    dd.append(content);
    facts.append(element('dt', title), dd);
  }
  if (a.related?.length) {
    const related = element('div', '', 'tags');
    related.append(...a.related.map(k => topicPill(k)));
    fact(text('Also covers', '辅助用途'), related);
  }
  for (const project of a.projects) {
    const repo = link(project.repo, 'https://github.com/' + project.repo);
    repo.append(' ', starCount(project.stars));
    fact(text('Tool repository', '工具原仓库'), repo);
  }
  fact(text('Access', '收录方式'), text(...accessTypes[a.file ? 'file' : 'reference']));
  if (source.project) {
    fact(text('Source', '来源'), link(source.project, source.home));
    if (source.revision) fact(text('Revision', '上游版本'), link(source.revision.slice(0, 12), source.home));
  }
  const license = a.terms || source.terms;
  const title = licenseLabel(a.license);
  fact(text('License', '许可'), license ? link(title, license) : title);
  if (a.file) actions.append(link(text('View in repository', '仓库文件'), blob(repositoryName, 'main', a.file)));
  if (a.path) actions.append(link(text('Upstream file', '上游原文'), blob(source.project, source.revision, a.path)));
  else if (a.relatedURL) actions.append(link(text('Related resource', '相关资源'), a.relatedURL));
  else if (!a.file) actions.append(link(text('Source page', '来源页面'), source.home));
  actions.append(link(text('License notes', '许可说明'), noticeURL));
  detail.showModal();
  detail.scrollTop = 0;
}

async function start() {
  const response = await fetch('./directory.json?v=2');
  if (!response.ok) throw new Error(String(response.status));
  ({entries, sources, groups} = await response.json());
  groups.forEach((g, i) => {
    g.hue = hues[i];
    for (const [key, names] of Object.entries(g.tags)) {
      topicMap.set(key, {key, names, group: g.id, hue: g.hue});
    }
  });
  for (const a of entries) {
    a.projects = [];
    const s = sources[a.source];
    // A research tool can also have generic tags. Count it in the research view.
    const researchTags = a.tags.filter(key => topicMap.get(key).group !== 'tools');
    if (researchTags.length) a.tags = researchTags;
    a.primary = a.tags.filter(key => !a.related?.includes(key));
    const topics = a.tags.flatMap(k => topicMap.get(k).names);
    a.search = normalize([a.name, a.context, a.en, a.zh, s.label, s.project, a.license, ...topics].join(' '));
  }
  await loadStars().catch(error => console.warn('Skills leaderboard:', error));
  setupAppearance(() => {
    labels();
    readFilters();
  });
  import('./counters.js?v=1').catch(() => {});
  inputs.q.addEventListener('input', update);
  $('#area').addEventListener('change', event => {
    group = event.target.value;
    tag = '';
    update();
  });
  for (const select of document.querySelectorAll('.facets select, input[type="checkbox"]')) {
    select.addEventListener('change', update);
  }
  $('#reset').addEventListener('click', reset);
  $('#rank-toggle').addEventListener('click', () => {
    expanded = !expanded;
    update();
  });
  $('#rank-collapse').addEventListener('click', () => {
    expanded = false;
    update();
    $('#leaderboard').scrollIntoView();
    $('#rank-toggle').focus({preventScroll: true});
  });
  $('#show-all').addEventListener('click', reset);
  $('#more').addEventListener('click', () => {
    const offset = limit;
    limit += pageSize;
    showCards(offset);
  });
  $('.close').addEventListener('click', () => detail.close());
  detail.addEventListener('click', event => {
    if (event.target === detail) detail.close();
  });
  $('#status').hidden = true;
  $('#browser').hidden = false;
}

start().catch(error => {
  console.error(error);
  $('#status').replaceChildren(link(text('Open the directory on GitHub', '在 GitHub 查看目录'), repository));
});
