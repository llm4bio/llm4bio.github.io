(() => {
  const find = selector => document.querySelector(selector);
  const language = find('#switch-language');
  const atlas = find('#atlas');
  const repository = 'https://github.com/llm4bio/LLMPDB';
  const raw = 'https://raw.githubusercontent.com/llm4bio/LLMPDB/main/Relaxed/';
  const release = repository + '/releases/download/v1.0/';
  const detail = find('#detail');
  const variant = find('#variant');
  const query = find('#query');
  const cases = atlas ? molecularCases : [];
  const categories = uniqueLabels('category');
  const challenges = uniqueLabels('question');
  const sources = uniqueLabels('group');
  let category = '';
  let current;
  let focusTarget;
  let savedHash = '';

  function uniqueLabels(key) {
    return [...new Map(cases.map(item => [item[key][0], item[key]])).values()];
  }

  function make(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function externalLink(url, label) {
    const anchor = make('a', '', label);
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
  }

  function stem(view) {
    return view.file.replace(/[.](pdb|cif)([.]gz)?$/, '');
  }

  function imagePath(view) {
    return 'previews/' + stem(view) + '.webp';
  }

  function caseCard(item) {
    const link = make('a', 'card');
    link.href = '#case-' + item.id;
    const image = make('img');
    image.loading = 'lazy';
    image.alt = '';
    image.width = 720;
    image.height = 900;
    image.src = imagePath(item.views[0]);
    const body = make('div', 'card-body');
    const meta = make('div', 'meta');
    meta.append(make('span', '', text(...item.group)), make('span', '', item.id));
    body.append(meta, make('h3', '', text(...item.title)), make('div', 'meta', text(...item.category)));
    link.append(image, body);
    return link;
  }

  const searchable = new Map(cases.map(item => [item, normalize([
    item.folder, ...item.title, ...item.category, ...item.group, ...item.question,
    item.aliases, ...Object.keys(item.sources), ...item.views.map(view => view.file),
    ...item.views.flatMap(view => view.label || []), ...item.scope
  ].join(' '))]));

  function renderGrid() {
    const words = normalize(query.value).split(' ');
    const group = find('#group').value;
    const question = find('#question').value;
    const matches = cases.filter(item => (!category || category === item.category[0])
      && (!group || group === item.group[0]) && (!question || question === item.question[0])
      && words.every(term => searchable.get(item).includes(term)));
    find('#grid').replaceChildren(...matches.map(caseCard));
    find('#empty').hidden = matches.length !== 0;
    find('#count').textContent = matches.length + ' / ' + cases.length;
    find('#reset').hidden = !(category || group || question || query.value);
    for (const button of find('#choices').children) {
      button.setAttribute('aria-pressed', String(button.value === category));
    }
  }

  function resetFilters(question = '') {
    category = '';
    query.value = '';
    find('#group').value = '';
    find('#question').value = question;
    renderGrid();
  }

  function renderChoices() {
    const hues = [242, 283, 348, 28, 159, 190, 313, 230, 64, 140, 300, 21];
    const choices = find('#choices');
    choices.setAttribute('aria-label', text('Drug modality', '药物模态'));
    choices.replaceChildren(...categories.map((label, i) => {
      const button = make('button', 'tag', text(...label));
      button.value = label[0];
      button.style.setProperty('--hue', hues[i]);
      button.onclick = () => {
        category = category === button.value ? '' : button.value;
        renderGrid();
      };
      return button;
    }));
  }

  function populate(selector, label, values) {
    const select = find(selector);
    const currentValue = select.value;
    select.setAttribute('aria-label', label);
    select.replaceChildren(new Option(label, ''), ...values.map(pair => new Option(text(...pair), pair[0])));
    select.value = currentValue;
  }

  function renderQuestions() {
    const totals = challenges.map(label => ({
      label,
      count: cases.filter(item => item.question[0] === label[0]).length
    })).sort((a, b) => b.count - a.count);
    find('#questions').replaceChildren(...totals.map(({label, count}) => {
      const button = make('button');
      const scale = make('span', 'scale');
      const fill = make('span');
      fill.style.width = 100 * count / totals[0].count + '%';
      scale.append(fill);
      button.append(make('span', '', text(...label)), scale, make('span', 'amount', count));
      button.onclick = () => {
        resetFilters(label[0]);
        location.hash = 'atlas';
        find('#question').focus({preventScroll: true});
        atlas.scrollIntoView();
      };
      return button;
    }));
  }

  // Rows follow analysis/ex3.csv. Round the difference only after subtraction.
  const distances = [
    {common: [97.2028, 112.1648], resolved: [97.2028, 113.1688]},
    {common: [92.7820, 105.9310], resolved: [92.7820, 106.7866]},
    {common: [95.3618, 103.8577], resolved: [95.3618, 104.5629]}
  ];
  function updateMeasurements() {
    const mode = find('#all-sites').checked ? 'resolved' : 'common';
    document.querySelectorAll('#ex3 tbody tr').forEach((row, i) => {
      const [hl, lh] = distances[i][mode];
      row.cells[1].querySelector('span').textContent = hl.toFixed(1);
      row.cells[2].querySelector('span').textContent = lh.toFixed(1);
      row.cells[3].textContent = (lh - hl).toFixed(1);
    });
  }

  function variantName(view, i) {
    if (view.label) return text(...view.label);
    if (view.file.includes('_part')) {
      const parts = current.views.length - 1;
      return text('PDB part ', 'PDB 分片 ') + i + ' / ' + parts;
    }
    return view.file;
  }

  function displayView() {
    const i = variant.selectedIndex;
    const view = current.views[i];
    const base = raw + current.folder + '/';
    const name = stem(view);
    const format = view.file.endsWith('pdb') ? 'PDB' : view.file.endsWith('gz') ? 'mmCIF.gz' : 'mmCIF';
    const file = base + view.file;
    const png = base + 'media/' + name + '.png';
    const preview = find('#preview');
    preview.alt = text(...current.title) + ' · ' + variantName(view, i);
    preview.src = imagePath(view);
    find('#full-image').href = png;
    find('#full-image').setAttribute('aria-label', text('Open full resolution PNG', '查看高清原图'));
    const stats = [view.file, view.points.toLocaleString('en-US') + text(' coordinate sites', ' 个坐标点')];
    if (view.chains) stats.push(view.chains + text(' chains', ' 条链'));
    if (view.gaps) stats.push(view.gaps + text(' coordinate gaps', ' 处坐标缺口'));
    if (view.method) stats.push(text(...view.method));
    find('#coordinates').textContent = stats.join(' · ');
    find('.resources').replaceChildren(
      externalLink(file, format),
      externalLink(png, 'PNG'),
      externalLink(release + name + '.mp4', 'MP4'),
      externalLink(release + name + '.gif', 'GIF'),
      externalLink(repository + '/tree/main/Relaxed/' + current.folder, text('Case files', '案例目录'))
    );
  }

  function displayCase(index) {
    find('#kind').textContent = [current.id, text(...current.category), text(...current.question)].join(' · ');
    find('#paper-title').textContent = text(...current.title);
    find('#scope').textContent = text(...current.scope);
    find('#sources').replaceChildren(...Object.entries(current.sources).map(([key, url]) => externalLink(url, key)));
    variant.replaceChildren(...current.views.map((view, i) => new Option(variantName(view, i), i)));
    variant.hidden = current.views.length < 2;
    variant.selectedIndex = index;
    displayView();
    if (!detail.open) detail.showModal();
    detail.scrollTop = 0;
  }

  function followHash() {
    const match = /^#case-([0-9]{2})(?:-([0-9]+))?$/.exec(location.hash);
    const item = match && cases.find(entry => entry.id === match[1]);
    const index = Number(match?.[2] || 1) - 1;
    if (!item?.views[index]) {
      if (detail.open) detail.close();
      savedHash = location.hash;
      return;
    }
    if (!detail.open) focusTarget = document.activeElement;
    current = item;
    displayCase(index);
  }

  function updateLanguage() {
    language.textContent = text('中文', 'English');
    language.lang = text('zh-CN', 'en');
    document.title = atlas ? find('.story h1').textContent + ' · LLM4Bio' : text('LLM4Bio blog', 'LLM4Bio 博客');
    if (!atlas) return;
    query.placeholder = text('Molecule, target or PDB ID', '分子、靶点或 PDB 编号');
    query.setAttribute('aria-label', query.placeholder);
    find('.close').setAttribute('aria-label', text('Close', '关闭'));
    variant.setAttribute('aria-label', text('Select structure', '选择结构'));
    populate('#group', text('All model types', '全部模型类型'), sources);
    populate('#question', text('All challenges', '全部问题'), challenges);
    renderChoices();
    renderQuestions();
    renderGrid();
    if (detail.open) displayCase(variant.selectedIndex);
  }

  setupAppearance(updateLanguage);
  language.addEventListener('click', () => find('#language').click());
  import('./counters.js?v=1').catch(() => {});
  if (!atlas) return;
  query.addEventListener('input', renderGrid);
  for (const selector of ['#group', '#question']) find(selector).addEventListener('change', renderGrid);
  find('#reset').onclick = () => resetFilters();
  find('#all-sites').onchange = updateMeasurements;
  find('.close').onclick = () => detail.close();
  detail.addEventListener('click', event => {
    if (event.target === detail) detail.close();
  });
  detail.addEventListener('close', () => {
    if (location.hash.startsWith('#case-')) history.replaceState(null, '', location.pathname + location.search + savedHash);
    focusTarget?.focus({preventScroll:true});
  });
  variant.onchange = () => {
    const suffix = variant.selectedIndex ? '-' + (variant.selectedIndex + 1) : '';
    history.replaceState(null, '', '#case-' + current.id + suffix);
    displayView();
  };
  window.addEventListener('hashchange', followHash);
  followHash();
})();
