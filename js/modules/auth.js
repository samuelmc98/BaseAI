window.BaseIA = window.BaseIA || {};

window.BaseIA.API_BASE_URL = window.BaseIA.API_BASE_URL || 'http://localhost:8000';

window.BaseIA.Auth = {
  mode: 'login',
  TOKEN_KEY: 'baseia_jwt_token',

  escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  getToken() {
    return localStorage.getItem(this.TOKEN_KEY);
  },

  openModal(mode = 'login') {
    this.mode = mode;
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    this.renderModalContent();
  },

  closeModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.add('hidden');
  },

  renderModalContent(errorMsg = '') {
    const state = window.BaseIA.Store.state;
    const container = document.getElementById('auth-modal-body');
    if (!container) return;

    if (state.user) {
      const safeName = this.escapeHtml(state.user.name);
      const safeEmail = this.escapeHtml(state.user.email);
      const safePlan = this.escapeHtml(state.plan);
      container.innerHTML = `
        <div class="space-y-4">
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div class="text-xs font-mono text-emerald-700 uppercase">Sesión autenticada (JWT + BBDD)</div>
            <div class="font-bold text-slate-950 text-base mt-1">${safeName}</div>
            <div class="text-xs text-slate-600">${safeEmail}</div>
            <div class="mt-3 flex items-center justify-between pt-3 border-t border-slate-200">
              <span class="text-xs font-mono">Plan actual: <strong class="${state.plan === 'pro' ? 'text-blue-600' : 'text-slate-700'} uppercase">${safePlan}</strong></span>
              <button onclick="BaseIA.Store.syncToBackend()" class="text-xs font-semibold text-blue-600 hover:underline">
                Forzar sincronización
              </button>
            </div>
          </div>
          <button onclick="BaseIA.Auth.logout()" class="w-full bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold py-2.5 rounded-lg transition">
            Cerrar sesión
          </button>
        </div>`;
      return;
    }

    const safeError = errorMsg ? this.escapeHtml(errorMsg) : '';
    container.innerHTML = `
      <div class="flex gap-2 mb-4 bg-slate-100 p-1 rounded-lg text-xs font-semibold">
        <button type="button" onclick="BaseIA.Auth.openModal('login')" class="flex-1 py-2 rounded-md transition ${this.mode === 'login' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'}">Iniciar sesión</button>
        <button type="button" onclick="BaseIA.Auth.openModal('register')" class="flex-1 py-2 rounded-md transition ${this.mode === 'register' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'}">Crear cuenta</button>
      </div>
      ${safeError ? `<div class="mb-3 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">${safeError}</div>` : ''}
      <form onsubmit="BaseIA.Auth.handleSubmit(event)" class="space-y-3">
        ${this.mode === 'register' ? `
          <div>
            <label class="block text-xs font-medium text-slate-700 mb-1">Nombre</label>
            <input id="auth-name" type="text" required minlength="2" maxlength="120" placeholder="Tu nombre" class="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>` : ''}
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Correo electrónico</label>
          <input id="auth-email" type="email" required placeholder="tu@correo.com" class="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Contraseña</label>
          <input id="auth-pass" type="password" required minlength="8" maxlength="128" placeholder="${this.mode === 'register' ? 'Mín. 8 caracteres, mayús., minús. y número' : 'Tu contraseña'}" class="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <button id="auth-submit-btn" type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-lg transition">
          ${this.mode === 'login' ? 'Entrar y sincronizar progreso' : 'Crear cuenta gratuita'}
        </button>
      </form>`;
  },

  async handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('auth-submit-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Conectando...'; }

    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-pass').value;
    const nameEl = document.getElementById('auth-name');
    const endpoint = this.mode === 'register' ? '/api/auth/register' : '/api/auth/login';
    const body = this.mode === 'register'
      ? { name: nameEl.value.trim(), email, password }
      : { email, password };

    try {
      const resp = await fetch(`${window.BaseIA.API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await resp.json();
      if (!resp.ok) {
        const msg = Array.isArray(data.detail)
          ? data.detail.map(d => d.msg).join(' · ')
          : (data.detail || 'Error de autenticación.');
        this.renderModalContent(msg);
        return;
      }

      localStorage.setItem(this.TOKEN_KEY, data.access_token);
      window.BaseIA.Store.state.user = data.user;
      window.BaseIA.Store.state.plan = data.user.plan || 'free';
      window.BaseIA.Store.save(true);

      if (this.mode === 'login') {
        await window.BaseIA.Store.syncFromBackend();
      } else {
        await window.BaseIA.Store.syncToBackend();
      }

      window.BaseIA.App.updatePlanAndAds();
      this.updateHeaderButton();
      window.BaseIA.App.navigate(window.BaseIA.Store.state.currentView);
      this.closeModal();
    } catch {
      this.renderModalContent('No se pudo conectar con el backend FastAPI en ' + window.BaseIA.API_BASE_URL + '. Arranca uvicorn primero.');
    }
  },

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    window.BaseIA.Store.state.user = null;
    window.BaseIA.Store.state.plan = 'free';
    window.BaseIA.Store.save(true);
    window.BaseIA.Store.setSyncBadge('local');
    window.BaseIA.App.updatePlanAndAds();
    this.updateHeaderButton();
    this.closeModal();
    if (window.BaseIA.Store.state.currentView === 'inicio') {
      window.BaseIA.Campus?.render();
    }
  },

  updateHeaderButton() {
    const btn = document.getElementById('auth-header-btn');
    if (!btn) return;
    const state = window.BaseIA.Store.state;
    if (state.user) {
      const badge = state.plan === 'pro' ? 'PRO' : 'FREE';
      const safeName = this.escapeHtml(state.user.name);
      btn.innerHTML = `<span class="truncate max-w-[90px]">${safeName}</span> <span class="text-[10px] font-mono px-1.5 py-0.5 rounded ${state.plan === 'pro' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-700'}">${badge}</span>`;
    } else {
      btn.textContent = 'Acceder';
    }
  }
};
