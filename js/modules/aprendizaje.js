window.BaseIA = window.BaseIA || {};

window.BaseIA.Aprendizaje = {
  render() {
    const state = window.BaseIA.Store.state;
    const allModules = window.BaseIA.Store.getAllModules();
    const passed = allModules.filter(m => (state.quizScores[m.id] || 0) >= 70).length;
    const pct = allModules.length ? Math.round((passed / allModules.length) * 100) : 0;

    document.getElementById('kpi-progress').textContent = `${pct}%`;
    document.getElementById('kpi-progress-bar').style.width = `${pct}%`;
    document.getElementById('kpi-modules').textContent = `${passed} / ${allModules.length}`;
    document.getElementById('kpi-time').textContent = window.BaseIA.App.formatTime(state.studySeconds);
    document.getElementById('kpi-career').textContent = window.BaseIA.CAREERS[state.selectedCareer].name;
    document.getElementById('personal-notes').value = state.notes || '';

    // Certificado Nivel 1
    const n1Modules = window.BaseIA.LEVEL1_MODULES || [];
    const passedN1 = n1Modules.filter(m => (state.quizScores[m.id] || 0) >= 70).length;
    const certStatus = document.getElementById('cert-status');
    const certBtn = document.getElementById('cert-print-btn');
    if (passedN1 === n1Modules.length && n1Modules.length > 0) {
      certStatus.textContent = `Desbloqueado (${passedN1}/${n1Modules.length} superados)`;
      certStatus.className = 'text-xs font-mono px-2.5 py-1 rounded bg-emerald-100 text-emerald-800';
      certBtn.disabled = false;
      certBtn.className = 'text-xs font-semibold px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white cursor-pointer';
    } else {
      certStatus.textContent = `Bloqueado (${passedN1}/${n1Modules.length} superados)`;
      certStatus.className = 'text-xs font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-600';
      certBtn.disabled = true;
      certBtn.className = 'text-xs font-semibold px-4 py-2 rounded-lg bg-slate-200 text-slate-500 cursor-not-allowed';
    }

    // Motor adaptativo (< 70%) en todos los niveles disponibles
    const weak = window.BaseIA.Store.getWeakModules();
    const pending = allModules.filter(m => state.quizScores[m.id] === undefined);
    const box = document.getElementById('adaptive-recommendations');

    const syncHtml = `
      <div class="flex items-center justify-between text-xs pb-3 mb-3 border-b border-slate-100">
        <span class="text-slate-500">Estado de persistencia:</span>
        <span id="sync-status-badge" class="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-600">Comprobando...</span>
      </div>`;

    if (weak.length > 0) {
      box.innerHTML = syncHtml + weak.map(m => `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-sm">
          <div>
            <span class="font-mono text-xs font-bold text-amber-800 uppercase">Repaso Prioritario (&lt;70%)</span>
            <div class="font-semibold text-slate-900">${m.title} — Nota actual: ${state.quizScores[m.id]}%</div>
          </div>
          <button onclick="BaseIA.App.navigate('academia')" class="text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded-md">Repasar ahora</button>
        </div>`).join('');
    } else if (pending.length > 0) {
      box.innerHTML = syncHtml + `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-lg bg-blue-50 border border-blue-200 text-sm">
          <div>
            <span class="font-mono text-xs font-bold text-blue-700 uppercase">Siguiente paso recomendado</span>
            <div class="font-semibold text-slate-900">Completar evaluación de ${pending[0].title}</div>
          </div>
          <button onclick="BaseIA.App.navigate('academia')" class="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md">Ir al módulo</button>
        </div>`;
    } else {
      box.innerHTML = syncHtml + `<div class="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 font-medium">Todos los módulos disponibles (Niveles 1 y 2) superados con ≥70 %. Listo para el Nivel 3.</div>`;
    }

    window.BaseIA.Store.setSyncBadge(window.BaseIA.Store.syncStatus);
  },

  saveNotes(val) {
    window.BaseIA.Store.state.notes = val;
    window.BaseIA.Store.save();
  }
};
