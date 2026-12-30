window.BaseIA = window.BaseIA || {};

window.BaseIA.App = {
  timerInterval: null,

  async init() {
    const state = window.BaseIA.Store.load();
    document.getElementById('header-timer-display').textContent = this.formatTime(state.studySeconds);
    if (state.cookieConsent === null && !BaseIA.STATIC_HOST) {
      document.getElementById('cookie-banner').classList.remove('hidden');
    }
    this.updatePlanAndAds();
    if (BaseIA.STATIC_HOST) {
      document.body.classList.add('static-campus');
    } else {
      document.getElementById('tutor-launch').hidden = false;
      if (window.BaseIA.Auth) window.BaseIA.Auth.updateHeaderButton();
    }

    if (window.BaseIA.Store.getAuthToken() && state.user) {
      await window.BaseIA.Store.syncFromBackend();
      document.getElementById('header-timer-display').textContent = this.formatTime(window.BaseIA.Store.state.studySeconds);
    }

    this.navigate(window.BaseIA.Store.state.currentView || 'inicio');
  },

  navigate(view) {
    if (!['inicio', 'academia', 'aprendizaje', 'laboratorio'].includes(view)) view = 'inicio';
    const state = window.BaseIA.Store.state;
    state.currentView = view;

    document.querySelectorAll('.view-section').forEach(s => s.classList.add('hidden'));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('nav-active', btn.dataset.nav === view);
      if (btn.dataset.nav === view) btn.setAttribute('aria-current','page'); else btn.removeAttribute('aria-current');
    });

    if (view === 'inicio') window.BaseIA.Campus.render();
    if (view === 'academia') window.BaseIA.Academia.render();
    if (view === 'aprendizaje') window.BaseIA.Aprendizaje.render();
    if (view === 'laboratorio') window.BaseIA.Laboratorio.render();

    window.BaseIA.Store.save(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  formatTime(sec) {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  },

  toggleTimer() {
    const dot = document.getElementById('timer-dot');
    const state = window.BaseIA.Store.state;
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
      dot.className = 'w-2 h-2 rounded-full bg-slate-400';
      window.BaseIA.Store.save();
    } else {
      dot.className = 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse';
      this.timerInterval = setInterval(() => {
        state.studySeconds++;
        document.getElementById('header-timer-display').textContent = this.formatTime(state.studySeconds);
        if (state.currentView === 'aprendizaje') {
          document.getElementById('kpi-time').textContent = this.formatTime(state.studySeconds);
        }
        if (state.studySeconds % 15 === 0) window.BaseIA.Store.save();
      }, 1000);
    }
  },

  togglePlanMode() {
    const state = window.BaseIA.Store.state;
    state.plan = state.plan === 'free' ? 'pro' : 'free';
    this.updatePlanAndAds();
    if (window.BaseIA.Auth) window.BaseIA.Auth.updateHeaderButton();
    window.BaseIA.Store.save(true);
  },

  setCookieConsent(accepted) {
    window.BaseIA.Store.state.cookieConsent = accepted;
    document.getElementById('cookie-banner').classList.add('hidden');
    this.updatePlanAndAds();
    window.BaseIA.Store.save(true);
  },

  updatePlanAndAds() {
    const state = window.BaseIA.Store.state;
    const planBtn = document.getElementById('plan-toggle-btn');
    if (planBtn) planBtn.textContent = state.plan === 'pro' ? 'Plan: Pro' : 'Plan: Free';
    const showAds = !BaseIA.STATIC_HOST && state.plan === 'free' && state.cookieConsent === true;
    document.querySelectorAll('.ad-slot').forEach(el => el.classList.toggle('hidden', !showAds));
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.BaseIA.App.init();
});
