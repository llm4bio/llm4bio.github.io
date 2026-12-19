const root = document.documentElement;
const compareTags = new Intl.Collator('en', {sensitivity: 'base', numeric: true}).compare;

try {
  if (localStorage.getItem('jun.theme') === 'dark') root.dataset.theme = 'dark';
  if (sessionStorage.getItem('jun.language') === 'zh-CN') root.lang = 'zh-CN';
} catch { /* The page also works without persistent storage. */ }

function text(en, zh) {
  return root.lang === 'zh-CN' ? zh : en;
}

function normalize(value) {
  return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function setupAppearance(onLanguageChange) {
  const language = document.querySelector('#language');
  const theme = document.querySelector('#theme');
  const translated = document.querySelectorAll('[data-zh]');
  translated.forEach(el => { el.dataset.en = el.textContent; });

  function applyLanguage() {
    translated.forEach(el => {
      el.lang = root.lang;
      el.textContent = text(el.dataset.en, el.dataset.zh);
    });
    language.textContent = text('中文', 'English');
    language.lang = text('zh-CN', 'en');
    theme.setAttribute('aria-label', text('Dark mode', '深色模式'));
    onLanguageChange();
  }

  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  applyLanguage();
  language.addEventListener('click', () => {
    root.lang = text('zh-CN', 'en');
    applyLanguage();
    try {
      sessionStorage.setItem('jun.language', root.lang);
    } catch { /* Keep the language for this page view. */ }
  });
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    try {
      localStorage.setItem('jun.theme', root.dataset.theme);
    } catch { /* Keep the theme for this page view. */ }
  });
}
