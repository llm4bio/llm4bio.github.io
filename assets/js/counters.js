const api = 'https://abacus.jasoncameron.dev/';
const namespace = 'llm4bio.github.io';
const prefix = 'llm4bio.counted.';
const format = new Intl.NumberFormat('en');

// Framed editor sessions can read the totals without contributing to them.
function visitorStorage() {
  if (window.top !== window) return null;
  try {
    localStorage.setItem(prefix + 'check', '1');
    localStorage.removeItem(prefix + 'check');
    return localStorage;
  } catch {
    return null;
  }
}

async function request(name, action) {
  const response = await fetch(api + action + '/' + namespace + '/' + name, {
    cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
    keepalive: action === 'hit', signal: AbortSignal.timeout(10000)
  });
  const result = await response.json();
  // Abacus creates a counter on its first hit.
  if (action === 'get' && response.status === 404 && result.error === 'Key not found') return 0;
  if (!response.ok || !Number.isSafeInteger(result.value) || result.value < 0) {
    throw new Error('Counter unavailable');
  }
  return result.value;
}

function startCounters() {
  const stats = document.querySelector('#site-stats');
  const storage = visitorStorage();
  const totals = {};
  let sending = false;
  let retry = false;

  stats.innerHTML = `
    <span class="visitors">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
      <span></span><b>—</b>
    </span>
    <button type="button" id="like" aria-live="polite" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.6 5.6 0 0 0-7.9 0l-.9.9-.9-.9a5.6 5.6 0 0 0-7.9 7.9L12 21l8.8-8.5a5.6 5.6 0 0 0 0-7.9Z"/></svg>
      <span></span><b>—</b>
    </button>`;
  const visitors = stats.querySelector('.visitors');
  const button = stats.querySelector('#like');

  function render() {
    const liked = storage?.getItem(prefix + 'likes') === '1';
    visitors.title = text('Estimated unique visitors, counted once per browser', '累计访客，按浏览器去重');
    visitors.querySelector('span').textContent = text('Visitors', '访客');
    button.disabled = !storage || sending || liked;
    button.setAttribute('aria-pressed', String(liked));
    button.title = text('Like LLM4Bio once per browser', '支持 LLM4Bio，每个浏览器可点赞一次');
    let label = text('Like', '点赞');
    if (!storage) {
      label = text('Likes', '点赞');
      button.title = window.top === window ? text('Enable site storage to like', '允许网站存储后即可点赞') : label;
    } else if (liked) {
      label = text('Liked', '已赞');
      button.title = text('Thank you for your support!', '感谢你的支持！');
    } else if (retry) {
      label = text('Retry', '重试');
      button.title = text('Could not save your like. Try again.', '点赞失败，请重试。');
    }
    button.querySelector('span').textContent = label;
    button.setAttribute('aria-label', label + ' · LLM4Bio · ' + button.querySelector('b').textContent);
  }

  // Keep the check and the server increment together across same-origin tabs.
  function countOnce(name) {
    const key = prefix + name;
    async function record() {
      if (storage.getItem(key)) return request(name, 'get');
      // A visitor may follow a link while the keepalive request is in flight.
      // Likes only appear as confirmed once the service acknowledges the click.
      if (name === 'visitors') storage.setItem(key, '1');
      try {
        const total = await request(name, 'hit');
        if (name === 'likes') storage.setItem(key, '1');
        return total;
      } catch (error) {
        storage.removeItem(key);
        throw error;
      }
    }
    return navigator.locks ? navigator.locks.request(key, record) : record();
  }

  async function update(name, add) {
    const target = name === 'visitors' ? visitors : button;
    try {
      const value = await (add && storage ? countOnce(name) : request(name, 'get'));
      // A slow initial read can finish after a successful click.
      totals[name] = Math.max(totals[name] ?? 0, value);
      target.querySelector('b').textContent = format.format(totals[name]);
    } catch {
      if (name === 'likes' && add) retry = true;
    }
    render();
  }

  function refresh() {
    if (document.hidden) return;
    update('visitors', true);
    update('likes', false);
  }

  button.addEventListener('click', async () => {
    sending = true;
    retry = false;
    render();
    await update('likes', true);
    sending = false;
    render();
  });
  document.querySelector('#language').addEventListener('click', render);
  window.addEventListener('storage', event => {
    if (event.key === prefix + 'likes') update('likes', false);
  });
  document.addEventListener('visibilitychange', refresh);
  render();
  stats.hidden = false;
  refresh();
}

if (location.origin === 'https://' + namespace) startCounters();
