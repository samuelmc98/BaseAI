window.BaseIA = window.BaseIA || {};

window.BaseIA.Laboratorio = {
  render() {
    const state = window.BaseIA.Store.state;
    const list = document.getElementById('lab-project-list');
    list.innerHTML = Object.entries(state.labProjects).map(([id, p]) => `
      <button onclick="BaseIA.Laboratorio.select('${id}')" class="w-full text-left p-3 rounded-lg border text-sm transition ${id === state.activeLabId ? 'border-blue-600 bg-blue-50 font-semibold text-blue-950' : 'border-slate-200 hover:bg-slate-50 text-slate-700'}">
        ${p.title}
      </button>`).join('');

    const cur = state.labProjects[state.activeLabId];
    document.getElementById('lab-title').textContent = cur.title;
    document.getElementById('lab-arch').value = cur.arch;
    document.getElementById('lab-code').value = cur.code;
  },

  select(id) {
    window.BaseIA.Store.state.activeLabId = id;
    window.BaseIA.Store.save();
    this.render();
  },

  saveCurrent() {
    const state = window.BaseIA.Store.state;
    const cur = state.labProjects[state.activeLabId];
    cur.arch = document.getElementById('lab-arch').value;
    cur.code = document.getElementById('lab-code').value;
    window.BaseIA.Store.save();
  },

  exportReadme() {
    const state = window.BaseIA.Store.state;
    const cur = state.labProjects[state.activeLabId];
    const md = `# ${cur.title}\n\n## Arquitectura\n${cur.arch}\n\n## Código Base\n\`\`\`python\n${cur.code}\n\`\`\`\n`;
    const blob = new Blob([md], { type: 'text/markdown' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'README.md';
    a.click();
  }
};
