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

  let rotating = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let showMovie = rotating;
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      syncTurn(target);
    }
  }, {threshold: 0.1});

  function videoPath(name) {
    return 'turns/' + name + '.mp4';
  }

  function syncTurn(host) {
    const video = host.querySelector('video');
    const canPlay = rotating && !detail?.open && !document.hidden && visible.has(host);
    if (!canPlay) {
      video?.remove();
      return;
    }
    if (video) return;
    const player = make('video');
    player.loop = player.muted = player.playsInline = true;
    player.setAttribute('aria-hidden', 'true');
    player.src = videoPath(host.dataset.stem);
    host.append(player);
    player.play().catch(() => player.remove());
  }

  function observeTurns(images) {
    for (const image of images) {
      const host = make('span', 'turntable');
      host.dataset.stem = image.dataset.stem || image.getAttribute('src').split('/').pop().split('.')[0];
      image.replaceWith(host);
      host.append(image);
      observer.observe(host);
    }
  }

  function updateMotion() {
    find('#motion').textContent = rotating ? text('Show stills', '切换静态图') : text('Play rotations', '播放旋转');
    visible.forEach(syncTurn);
  }

  function overview() {
    for (const link of document.querySelectorAll('#overview a')) visible.delete(link);
    find('#overview').replaceChildren(...cases.map(item => {
      const link = make('a');
      link.href = '#case-' + item.id;
      link.title = item.id + ' · ' + text(...item.title);
      const image = make('img');
      image.src = imagePath(item.views[0]);
      image.alt = link.title;
      link.className = 'turntable';
      link.dataset.stem = stem(item.views[0]);
      const preview = () => {
        visible.add(link);
        syncTurn(link);
      };
      const stop = () => {
        visible.delete(link);
        syncTurn(link);
      };
      link.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') preview();
      });
      link.addEventListener('pointerleave', stop);
      link.addEventListener('focus', preview);
      link.addEventListener('blur', stop);
      link.append(image);
      return link;
    }));
  }

  async function savePoster() {
    const button = find('#poster');
    button.disabled = true;
    try {
      const canvas = make('canvas');
      canvas.width = 4000;
      canvas.height = 4000;
      const ctx = canvas.getContext('2d');
      const images = Array.from(document.querySelectorAll('#overview img'));
      ctx.font = '500 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#405879';
      for (const [i, image] of images.entries()) {
        await image.decode();
        const x = (i % 10) * 400, y = Math.floor(i / 10) * 500;
        ctx.drawImage(image, x + 24, y, 352, 440);
        const label = text(...cases[i].title).split(' · ')[0];
        ctx.fillText(cases[i].id + '  ' + label, x + 200, y + 466, 382);
      }
      const link = make('a');
      link.href = URL.createObjectURL(await new Promise(resolve => canvas.toBlob(resolve)));
      link.download = 'LLMPDB-80-' + root.lang + '.png';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      button.textContent = text('Retry download', '重新下载');
    } finally {
      button.disabled = false;
    }
  }

  function switchPreview() {
    const player = find('#turn');
    const button = find('#change-view');
    find('#full-image').hidden = showMovie;
    player.hidden = !showMovie;
    button.textContent = showMovie ? text('View transparent still', '查看透明静态图') : text('Play rotation', '播放旋转');
    if (showMovie) player.play().catch(() => {});
    else player.pause();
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
    image.dataset.stem = stem(item.views[0]);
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
    ...item.views.flatMap(view => view.label || []), ...item.scope, ...item.af3
  ].join(' '))]));

  function renderGrid() {
    const words = normalize(query.value).split(' ');
    const group = find('#group').value;
    const question = find('#question').value;
    const matches = cases.filter(item => (!category || category === item.category[0])
      && (!group || group === item.group[0]) && (!question || question === item.question[0])
      && words.every(term => searchable.get(item).includes(term)));
    for (const host of document.querySelectorAll('#grid .turntable')) {
      observer.unobserve(host);
      visible.delete(host);
    }
    find('#grid').replaceChildren(...matches.map(caseCard));
    observeTurns(document.querySelectorAll('#grid img'));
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
    const player = find('#turn');
    player.poster = preview.src;
    player.setAttribute('aria-label', preview.alt);
    player.preload = showMovie ? 'auto' : 'none';
    player.src = videoPath(name);
    switchPreview();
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
    for (const field of ['af3','background','limit','scope','check']) {
      find('#' + field).textContent = text(...current[field]);
    }
    find('#sources').replaceChildren(...Object.entries(current.sources).map(([key, url]) => externalLink(url, key)));
    find('#sources').prepend(externalLink(current.ref, text('Research article', '相关论文')));
    variant.replaceChildren(...current.views.map((view, i) => new Option(variantName(view, i), i)));
    variant.hidden = current.views.length < 2;
    variant.selectedIndex = index;
    displayView();
    if (!detail.open) detail.showModal();
    updateMotion();
    detail.scrollTop = 0;
    find('#detail .reading').scrollTop = 0;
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
    overview();
    updateMotion();
    renderChoices();
    renderQuestions();
    renderGrid();
    if (detail.open) displayCase(variant.selectedIndex);
  }

  setupAppearance(updateLanguage);
  language.addEventListener('click', () => find('#language').click());
  import('./counters.js?v=1').catch(() => {});
  if (!atlas) return;
  observeTurns(document.querySelectorAll('.story figure img,.story .example img'));
  find('#motion').onclick = () => {
    rotating = !rotating;
    showMovie = rotating;
    updateMotion();
  };
  find('#poster').onclick = savePoster;
  find('#change-view').onclick = () => {
    showMovie = !showMovie;
    switchPreview();
  };
  document.addEventListener('visibilitychange', updateMotion);
  query.addEventListener('input', renderGrid);
  for (const selector of ['#group', '#question']) find(selector).addEventListener('change', renderGrid);
  find('#reset').onclick = () => resetFilters();
  find('#all-sites').onchange = updateMeasurements;
  find('.close').onclick = () => detail.close();
  detail.addEventListener('click', event => {
    if (event.target === detail) detail.close();
  });
  detail.addEventListener('close', () => {
    const player = find('#turn');
    player.pause();
    player.removeAttribute('src');
    player.load();
    updateMotion();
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
