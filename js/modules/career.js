window.BaseIA = window.BaseIA || {};

window.BaseIA.Career = {
  render() {
    const state = window.BaseIA.Store.state;
    document.getElementById('career-tabs').innerHTML = Object.entries(window.BaseIA.CAREERS).map(([id, c]) => `
      <button onclick="BaseIA.Career.select('${id}')" class="text-left p-4 rounded-xl border transition ${id === state.selectedCareer ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-slate-200 bg-white hover:border-slate-300'}">
        <div class="font-bold text-sm text-slate-950">${c.name}</div>
        <div class="text-xs text-slate-500 mt-1 line-clamp-2">${c.tagline}</div>
      </button>`).join('');

    const c = window.BaseIA.CAREERS[state.selectedCareer];
    const modules = window.BaseIA.LEVEL1_MODULES;
    const passedN1 = modules.filter(m => (state.quizScores[m.id] || 0) >= 70).length === modules.length;
    const affinityPct = passedN1 ? Math.round((1 / c.levelsRequired.length) * 100) : 0;

    document.getElementById('career-detail').innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200 mb-5">
        <div>
          <span class="font-mono text-xs uppercase text-blue-600 font-semibold">Itinerario Seleccionado</span>
          <h3 class="text-2xl font-extrabold text-slate-950 mt-0.5">${c.name}</h3>
          <p class="text-sm text-slate-600 mt-1">${c.tagline}</p>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-right shrink-0">
          <div class="text-[11px] font-mono text-slate-500 uppercase">Progreso real en ruta</div>
          <div class="text-2xl font-extrabold text-blue-600">${affinityPct}%</div>
        </div>
      </div>
      <div class="grid md:grid-cols-3 gap-6 text-sm">
        <div>
          <h4 class="font-bold text-slate-900 mb-2">Competencias y Stack</h4>
          <ul class="space-y-1.5 text-slate-700">${c.skills.map(s => `<li>• ${s}</li>`).join('')}</ul>
        </div>
        <div>
          <h4 class="font-bold text-slate-900 mb-2">Proyectos de Portfolio</h4>
          <ul class="space-y-1.5 text-slate-700">${c.projects.map(p => `<li>• ${p}</li>`).join('')}</ul>
        </div>
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">Entrevista, CV y GitHub</h4>
          <p class="text-xs text-slate-600 leading-relaxed mb-3">${c.interview}</p>
          <div class="text-[11px] font-mono text-slate-500">Niveles clave: ${c.levelsRequired.map(n => `N${n}`).join(', ')}</div>
        </div>
      </div>`;
  },

  select(id) {
    window.BaseIA.Store.state.selectedCareer = id;
    window.BaseIA.Store.save();
    this.render();
  }
};
