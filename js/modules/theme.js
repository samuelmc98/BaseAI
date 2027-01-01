/* One theme for the campus and independent pages; no study data is changed. */
(() => {
  const root = document.documentElement;
  // Mark an English return visit before the body can paint. Fail open even
  // if the deferred language module is unavailable.
  if(document.currentScript?.hasAttribute('data-language-boot')){
    try{
      if(localStorage.getItem('baseai:language')==='en'){
        root.dataset.loadingEnglish='true';
        setTimeout(()=>{delete root.dataset.loadingEnglish;},10000);
      }
    }catch{}
  }
  let dark = true;
  try { dark = localStorage.getItem('study-theme') !== 'light'; } catch {}
  function sync() {
    root.dataset.theme = dark ? 'slate' : 'light';
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', dark ? 'Modo oscuro activo; cambiar a claro' : 'Modo claro activo; cambiar a oscuro');
      button.querySelector('[data-theme-icon]').textContent = dark ? '☾' : '☀';
      button.querySelector('[data-theme-label]').textContent = dark ? 'Oscuro' : 'Claro';
    });
    document.getElementById('view-inicio')?.classList.toggle('slate', dark);
  }
  window.BaseAITheme = {
    isDark: () => dark,
    set(value) {
      dark = Boolean(value);
      try { localStorage.setItem('study-theme', dark ? 'slate' : 'light'); } catch {}
      sync();
      document.dispatchEvent(new CustomEvent('bai-theme-change', { detail: {dark} }));
    }
  };
  window.addEventListener('storage', event => {
    if (event.key !== 'study-theme' && event.key !== null) return;
    if (event.storageArea !== localStorage) return;
    dark = localStorage.getItem('study-theme') !== 'light';
    sync();
    document.dispatchEvent(new CustomEvent('bai-theme-change', { detail: {dark} }));
  });
  sync();
  document.addEventListener('DOMContentLoaded', sync, { once: true });
  document.addEventListener('click', event => {
    if (event.target.closest('[data-theme-toggle]')) window.BaseAITheme.set(!dark);
  });
})();
