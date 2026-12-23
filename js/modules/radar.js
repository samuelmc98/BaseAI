window.BaseIA = window.BaseIA || {};

window.BaseIA.Radar = {
  render(filterCat = 'Todos') {
    const cats = ['Todos', 'Modelos', 'Investigación', 'PyTorch', 'RAG', 'Agentes', 'Desarrollo'];
    document.getElementById('radar-filters').innerHTML = cats.map(c => `
      <button onclick="BaseIA.Radar.render('${c}')" class="text-xs font-mono px-3 py-1.5 rounded-full border transition ${c === filterCat ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}">${c}</button>
    `).join('');

    const filtered = filterCat === 'Todos'
      ? window.BaseIA.RADAR_ITEMS
      : window.BaseIA.RADAR_ITEMS.filter(i => i.cat === filterCat);

    document.getElementById('radar-grid').innerHTML = filtered.map(item => `
      <article class="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 text-[11px] font-mono mb-2">
            <span class="text-blue-700 bg-blue-50 px-2 py-0.5 rounded">${item.cat}</span>
            <span class="text-slate-500">${item.level}</span>
          </div>
          <h3 class="font-bold text-slate-950 text-base mb-1.5">${item.title}</h3>
          <p class="text-xs text-slate-600 leading-relaxed mb-4">${item.summary}</p>
        </div>
        <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          <span class="font-mono text-slate-400">${item.source}</span>
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="font-semibold text-blue-600 hover:underline">Fuente oficial ↗</a>
        </div>
      </article>`).join('');
  }
};
