window.BaseIA = window.BaseIA || {};

window.BaseIA.Tutor = {
  MODES: ['Profesor', 'Examinador', 'Revisor', 'Mentor', 'Orientador'],

  getEndpoint() {
    const host = window.location.hostname;
    const isLocal = !host || host === 'localhost' || host === '127.0.0.1';
    return isLocal ? 'http://localhost:8000/api/tutor' : '/.netlify/functions/tutor';
  },

  toggle(open) {
    const drawer = document.getElementById('tutor-drawer');
    drawer.classList.toggle('translate-x-full', !open);
    if (open) {
      this.renderModes();
      this.updateContext();
      this.checkBackendStatus();
    }
  },

  async checkBackendStatus() {
    const statusEl = document.getElementById('tutor-status-banner');
    if (!statusEl) return;

    if (BaseIA.STATIC_HOST) {
      statusEl.className = 'bg-blue-50 border border-blue-200 text-blue-900 rounded-lg p-3 text-xs';
      statusEl.textContent = 'El alojamiento gratuito no incluye una API de IA. Prepara una pregunta con el contexto de la clase y cópiala a tu asistente habitual. No se envía ningún dato automáticamente.';
      return;
    }
    const endpoint = this.getEndpoint();
    const healthUrl = endpoint.includes('localhost') ? 'http://localhost:8000/api/health' : endpoint;

    try {
      const resp = await fetch(healthUrl);
      if (resp.ok) {
        const data = await resp.json();
        if (data.configured === false) {
          statusEl.className = 'bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-3 text-xs';
          statusEl.innerHTML = '<strong>Falta API Key:</strong> Añade <code class="font-mono">GEMINI_API_KEY</code> en Netlify (Site configuration → Environment variables) y haz Redeploy.';
          return;
        }
        statusEl.className = 'bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg p-3 text-xs';
        statusEl.innerHTML = '<strong>Tutor IA conectado ✓</strong> Listo para responder en vivo de forma segura.';
        return;
      }
    } catch {
      // Sin conexión con el endpoint
    }

    statusEl.className = 'bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-3 text-xs';
    statusEl.innerHTML = '<strong>Función no detectada:</strong> Asegúrate de haber subido <code class="font-mono">netlify/functions/tutor.js</code> y vuelto a desplegar en Netlify.';
  },

  renderModes() {
    const current = window.BaseIA.Store.state.tutorMode;
    document.getElementById('tutor-modes').innerHTML = this.MODES.map(m => `
      <button onclick="BaseIA.Tutor.setMode('${m}')" class="text-xs px-2.5 py-1 rounded-md border font-medium transition ${m === current ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}">${m}</button>
    `).join('');
  },

  setMode(mode) {
    window.BaseIA.Store.state.tutorMode = mode;
    window.BaseIA.Store.save();
    this.renderModes();
  },

  updateContext() {
    const state = window.BaseIA.Store.state;
    const weak = window.BaseIA.Store.getWeakModules().map(m => m.id).join(', ') || 'Ninguno';
    const el = document.getElementById('tutor-context-summary');
    if (!el) return;
    if (state.currentView === 'inicio') {
      el.textContent = BaseIA.Campus.context();
      return;
    }
    el.innerHTML = `
      <div><strong>Vista:</strong> ${state.currentView} · <strong>Modo:</strong> ${state.tutorMode}</div>
      <div><strong>Career Path:</strong> ${window.BaseIA.CAREERS[state.selectedCareer].name}</div>
      <div><strong>Módulos a repasar (&lt;70%):</strong> ${weak}</div>`;
  },

  escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },

  buildStudyPrompt(question) {
    const state = BaseIA.Store.state;
    const context = state.currentView === 'inicio'
      ? BaseIA.Campus.context()
      : 'Sección: ' + state.currentView;
    return [
      'Actúa como tutor de QA Engineering e IA para una persona principiante en programación y pruebas.',
      'Modo: ' + state.tutorMode,
      context,
      'Explica paso a paso, usa ejemplos pequeños, ofrece pistas antes de dar soluciones y comprueba mi comprensión.',
      'Pregunta: ' + question
    ].join('\n\n');
  },

  showStudyPrompt(question, box) {
    const card = document.createElement('div');
    card.className = 'bg-slate-100 border border-slate-200 text-slate-800 rounded-lg p-3 text-xs space-y-3';
    const title = document.createElement('p');
    title.textContent = 'Pregunta preparada · revisa y copia el texto';
    const field = document.createElement('textarea');
    field.readOnly = true;
    field.rows = 7;
    field.className = 'w-full p-2 border rounded bg-white text-xs';
    field.setAttribute('aria-label', 'Pregunta contextual preparada');
    field.value = this.buildStudyPrompt(question);
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'bg-blue-600 text-white px-3 py-2 rounded';
    copy.textContent = 'Copiar pregunta';
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        copy.textContent = 'Copiada';
      } catch {
        field.focus();
        field.select();
        copy.textContent = 'Copia el texto seleccionado';
      }
    });
    const link = document.createElement('a');
    link.href = 'https://chatgpt.com/';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'inline-block ml-2 text-blue-700 underline';
    link.textContent = 'Abrir ChatGPT';
    card.append(title, field, copy, link);
    box.append(card);
    box.scrollTop = box.scrollHeight;
  },

  async sendMessage(e) {
    e.preventDefault();
    const state = window.BaseIA.Store.state;
    const input = document.getElementById('tutor-input');
    const text = input.value.trim();
    if (!text) return;

    const box = document.getElementById('tutor-messages');
    box.insertAdjacentHTML('beforeend', `<div class="bg-blue-600 text-white rounded-lg p-3 ml-8 text-xs whitespace-pre-wrap">${this.escapeHtml(text)}</div>`);
    if (BaseIA.STATIC_HOST) {
      input.value = '';
      this.showStudyPrompt(text, box);
      return;
    }
    const loadingId = `tutor-load-${Date.now()}`;
    box.innerHTML += `<div id="${loadingId}" class="bg-slate-100 border border-slate-200 text-slate-500 rounded-lg p-3 mr-6 text-xs font-mono">Consultando al Tutor IA (${state.tutorMode})...</div>`;
    input.value = '';
    box.scrollTop = box.scrollHeight;

    try {
      const resp = await fetch(this.getEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: state.currentView === 'inicio' ? BaseIA.Campus.context() + '\nDa pistas sin resolver el ejercicio. Pregunta: ' + text : text,
          mode: state.tutorMode,
          current_view: state.currentView,
          career_path: state.currentView === 'inicio' ? 'QA Automation y AI Quality Engineering' : window.BaseIA.CAREERS[state.selectedCareer].name,
          weak_modules: state.currentView === 'inicio' ? [] : window.BaseIA.Store.getWeakModules().map(m => m.title)
        })
      });
      const data = await resp.json();
      const loadingEl = document.getElementById(loadingId);

      if (!resp.ok) {
        loadingEl.className = 'bg-amber-50 border border-amber-200 text-amber-900 rounded-lg p-3 mr-6 text-xs';
        loadingEl.textContent = data.detail || 'Error al responder desde el servidor.';
      } else {
        loadingEl.className = 'bg-slate-100 border border-slate-200 text-slate-800 rounded-lg p-3 mr-6 text-xs whitespace-pre-wrap leading-relaxed';
        loadingEl.textContent = data.reply;
      }
    } catch {
      const loadingEl = document.getElementById(loadingId);
      loadingEl.className = 'bg-rose-50 border border-rose-200 text-rose-900 rounded-lg p-3 mr-6 text-xs';
      loadingEl.textContent = 'No se pudo conectar con la función de Netlify. Comprueba que el despliegue ha terminado.';
    }
    box.scrollTop = box.scrollHeight;
  }
};
