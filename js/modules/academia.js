window.BaseIA = window.BaseIA || {};

window.BaseIA.Academia = {
  activeModuleByLevel: { 1: 'm1_1', 2: 'm2_1' },
  pyodideInstance: null,
  pyodideLoading: null,

  async ensurePyodide(outputEl) {
    if (this.pyodideInstance) return this.pyodideInstance;
    if (outputEl) {
      outputEl.textContent = 'Cargando entorno Python aislado (Pyodide WebAssembly)... Primera carga: ~3-5 s.';
      outputEl.className = 'mt-3 p-3 rounded-lg bg-slate-900 text-amber-300 font-mono text-xs whitespace-pre-wrap';
    }
    if (!this.pyodideLoading) {
      this.pyodideLoading = new Promise((resolve, reject) => {
        if (window.loadPyodide) {
          window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/' })
            .then(resolve).catch(reject);
          return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
        script.onload = () => {
          window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/' })
            .then(resolve).catch(reject);
        };
        script.onerror = () => reject(new Error('No se pudo cargar Pyodide. Comprueba tu conexión a internet.'));
        document.head.appendChild(script);
      });
    }
    this.pyodideInstance = await this.pyodideLoading;
    return this.pyodideInstance;
  },

  escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },

  scrollToStep(stepId) {
    const el = document.getElementById(stepId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  render() {
    const state = window.BaseIA.Store.state;
    state.exerciseCode = state.exerciseCode || {};

    const weak = window.BaseIA.Store.getWeakModules();
    const banner = document.getElementById('academia-review-banner');
    if (weak.length > 0) {
      banner.classList.remove('hidden');
      document.getElementById('academia-review-text').textContent =
        weak.map(m => `${m.title} (${state.quizScores[m.id]}%)`).join(', ');
    } else {
      banner.classList.add('hidden');
    }

    document.getElementById('levels-grid').innerHTML = window.BaseIA.LEVELS.map(l => {
      const active = l.id === state.selectedLevel;
      const badgeColor =
        l.status === 'Disponible'
          ? 'bg-emerald-100 text-emerald-800'
          : l.status === 'En desarrollo'
            ? 'bg-amber-100 text-amber-800'
            : 'bg-slate-100 text-slate-600';
      return `
        <button onclick="BaseIA.Academia.selectLevel(${l.id})" class="text-left p-3.5 rounded-xl border transition ${active ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-600' : 'border-slate-200 bg-white hover:border-slate-300'}">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="font-mono text-[11px] font-bold text-slate-500">NIVEL ${l.id}</span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded-full ${badgeColor}">${l.status}</span>
          </div>
          <div class="font-bold text-xs sm:text-sm text-slate-950 leading-snug">${l.title}</div>
        </button>`;
    }).join('');

    const lvl = window.BaseIA.LEVELS.find(l => l.id === state.selectedLevel);
    const modules = window.BaseIA.MODULES_BY_LEVEL[lvl.id];
    const container = document.getElementById('level-detail-container');

    if (!modules || modules.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12 max-w-xl mx-auto">
          <span class="font-mono text-xs uppercase px-3 py-1 rounded-full bg-slate-100 text-slate-600">${lvl.status}</span>
          <h3 class="text-xl font-bold text-slate-950 mt-3">Nivel ${lvl.id}: ${lvl.title}</h3>
          <p class="text-sm text-slate-600 mt-2">${lvl.desc}</p>
          <p class="text-xs font-mono text-slate-400 mt-4">Contenido en preparación. Consolida los Niveles 1 y 2 con ≥70 % mientras se publica este nivel.</p>
        </div>`;
      return;
    }

    const activeId = this.activeModuleByLevel[lvl.id] || modules[0].id;
    const mod = modules.find(m => m.id === activeId) || modules[0];
    this.activeModuleByLevel[lvl.id] = mod.id;

    const score = state.quizScores[mod.id];
    const exPassedCount = mod.exercises.filter(ex => state.exercisesDone[ex.id]).length;

    container.innerHTML = `
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <span class="font-mono text-xs uppercase text-blue-600 font-semibold">Nivel ${lvl.id} · ${lvl.title}</span>
          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-950 mt-0.5">${mod.title}</h3>
        </div>
        <div class="flex flex-wrap gap-2">
          ${modules.map((m, idx) => {
            const mScore = state.quizScores[m.id];
            const isActive = m.id === mod.id;
            const dot = mScore >= 70 ? 'bg-emerald-500' : mScore !== undefined ? 'bg-amber-500' : 'bg-slate-300';
            return `
              <button onclick="BaseIA.Academia.selectModule(${lvl.id}, '${m.id}')" class="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg border transition ${isActive ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}">
                <span class="w-2 h-2 rounded-full ${dot}"></span>
                <span>${m.shortLabel || `M${lvl.id}.${idx + 1}`}</span>
              </button>`;
          }).join('')}
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2 py-4 border-b border-slate-100 mb-8 text-xs font-medium">
        <button onclick="BaseIA.Academia.scrollToStep('step-descripcion')" class="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 transition">1. Descripción</button>
        <span class="text-slate-300">→</span>
        <button onclick="BaseIA.Academia.scrollToStep('step-teoria')" class="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 transition">2. Teoría detallada (${mod.theory.length} bloques)</button>
        <span class="text-slate-300">→</span>
        <button onclick="BaseIA.Academia.scrollToStep('step-laboratorio')" class="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 transition">3. Laboratorio (${exPassedCount}/${mod.exercises.length})</button>
        <span class="text-slate-300">→</span>
        <button onclick="BaseIA.Academia.scrollToStep('step-evaluacion')" class="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 transition">4. ${BaseIA.STATIC_HOST ? 'Puntuar' : 'Profesor / Puntuar'} ${score !== undefined ? `(${score}%)` : ''}</button>
      </div>

      <div class="space-y-10">
        <!-- PASO 1: DESCRIPCIÓN -->
        <section id="step-descripcion" class="scroll-mt-24">
          <div class="flex items-center justify-between mb-3">
            <h4 class="font-mono text-xs uppercase tracking-wider text-blue-600 font-bold">Paso 1 · Descripción de la lección</h4>
            <span class="text-xs font-mono text-slate-500">Tiempo estimado: ${mod.duration}</span>
          </div>
          <div class="grid md:grid-cols-2 gap-4">
            <div class="bg-blue-50/70 border border-blue-100 rounded-xl p-4">
              <div class="font-mono text-[11px] uppercase text-blue-700 font-semibold mb-1">Qué vas a aprender (Objetivo)</div>
              <p class="text-sm text-slate-800 leading-relaxed">${mod.objectives}</p>
            </div>
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div class="font-mono text-[11px] uppercase text-slate-500 font-semibold mb-1">Conocimientos previos</div>
              <p class="text-sm text-slate-700 leading-relaxed">${mod.prerequisites}</p>
            </div>
          </div>
        </section>

        <!-- PASO 2: TEORÍA DETALLADA CON SUB-EJEMPLOS -->
        <section id="step-teoria" class="scroll-mt-24 pt-6 border-t border-slate-200">
          <h4 class="font-mono text-xs uppercase tracking-wider text-blue-600 font-bold mb-4">Paso 2 · Información detallada y teoría</h4>
          <div class="space-y-5 mb-6">
            ${mod.theory.map((sec, idx) => `
              <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div class="flex items-center gap-2">
                  <span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700">2.${idx + 1}</span>
                  <h5 class="font-bold text-slate-950 text-base">${sec.heading}</h5>
                </div>
                <p class="text-sm text-slate-700 leading-relaxed whitespace-pre-line">${sec.body}</p>
                ${sec.code ? `<pre class="bg-slate-950 text-sky-300 font-mono text-xs p-3.5 rounded-lg overflow-x-auto"><code>${this.escapeHtml(sec.code)}</code></pre>` : ''}
                ${sec.tip ? `<div class="bg-blue-50/60 border-l-4 border-blue-500 px-3.5 py-2.5 text-xs text-blue-950"><strong>Clave práctica:</strong> ${sec.tip}</div>` : ''}
              </div>
            `).join('')}
          </div>

          <div class="grid md:grid-cols-2 gap-4 mb-5">
            <div class="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5">
              <h5 class="font-bold text-emerald-950 text-sm mb-2">Resumen de conceptos clave</h5>
              <ul class="space-y-1.5 text-xs sm:text-sm text-emerald-900">${mod.keyConcepts.map(c => `<li>• ${c}</li>`).join('')}</ul>
            </div>
            <div class="bg-amber-50/60 border border-amber-200 rounded-xl p-5">
              <h5 class="font-bold text-amber-950 text-sm mb-2">Errores frecuentes en producción</h5>
              <ul class="space-y-1.5 text-xs sm:text-sm text-amber-900">${mod.commonMistakes.map(c => `<li>• ${c}</li>`).join('')}</ul>
            </div>
          </div>

          <div>
            <div class="text-xs font-mono uppercase text-slate-500 font-semibold mb-2">Ejemplo integrador completo antes del laboratorio</div>
            <pre class="bg-slate-950 text-emerald-300 font-mono text-xs p-4 rounded-xl overflow-x-auto"><code>${this.escapeHtml(mod.code)}</code></pre>
          </div>
        </section>

        <!-- PASO 3: LABORATORIO -->
        <section id="step-laboratorio" class="scroll-mt-24 pt-6 border-t border-slate-200">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h4 class="font-mono text-xs uppercase tracking-wider text-blue-600 font-bold">Paso 3 · Laboratorio práctico (Python en vivo)</h4>
              <p class="text-xs text-slate-500 mt-0.5">Todo lo que necesitas para resolver estos retos acaba de ser explicado en el Paso 2. Valida tu solución con los tests automáticos.</p>
            </div>
            <span class="font-mono text-xs px-2.5 py-1 rounded bg-slate-100 text-slate-700 self-start sm:self-auto">Completados: ${exPassedCount} / ${mod.exercises.length}</span>
          </div>
          <div class="space-y-5">
            ${mod.exercises.map(ex => {
              const savedCode = state.exerciseCode[ex.id] ?? ex.starterCode;
              const isPassed = !!state.exercisesDone[ex.id];
              return `
                <div class="border ${isPassed ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200 bg-white'} rounded-xl p-5">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div class="flex items-center gap-2">
                      <h5 class="font-bold text-slate-950 text-base">${ex.title}</h5>
                      <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">${ex.difficulty}</span>
                    </div>
                    <span id="badge-${ex.id}" class="font-mono text-xs px-2.5 py-1 rounded ${isPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}">
                      ${isPassed ? 'Tests superados ✓' : 'Pendiente'}
                    </span>
                  </div>
                  <p class="text-sm text-slate-700 mb-3">${ex.prompt}</p>
                  <textarea id="editor-${ex.id}" oninput="BaseIA.Academia.saveExerciseCode('${ex.id}', this.value)" rows="8" spellcheck="false" class="w-full font-mono text-xs bg-slate-950 text-emerald-300 border border-slate-800 rounded-lg p-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500">${this.escapeHtml(savedCode)}</textarea>
                  <div class="flex flex-wrap items-center gap-2 mt-3">
                    <button onclick="BaseIA.Academia.runExercise(${lvl.id}, '${mod.id}', '${ex.id}', false)" class="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-lg transition">▶ Ejecutar código</button>
                    <button onclick="BaseIA.Academia.runExercise(${lvl.id}, '${mod.id}', '${ex.id}', true)" class="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition">✓ Comprobar Tests</button>
                    <button onclick="BaseIA.Academia.resetExercise(${lvl.id}, '${mod.id}', '${ex.id}')" class="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-medium px-3 py-2 rounded-lg transition">Restaurar</button>
                    <button onclick="document.getElementById('hint-${ex.id}').classList.toggle('hidden')" class="bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-medium px-3 py-2 rounded-lg transition">Ver pista</button>
                    <button onclick="document.getElementById('sol-${ex.id}').classList.toggle('hidden')" class="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium px-3 py-2 rounded-lg transition">Ver solución</button>
                  </div>
                  <div id="hint-${ex.id}" class="hidden mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900"><strong>Pista:</strong> ${this.escapeHtml(ex.hint)}</div>
                  <div id="sol-${ex.id}" class="hidden mt-3">
                    <div class="text-[11px] font-mono text-slate-500 mb-1">Solución de referencia:</div>
                    <pre class="bg-slate-900 text-sky-300 font-mono text-xs p-3 rounded-lg overflow-x-auto"><code>${this.escapeHtml(ex.solution)}</code></pre>
                  </div>
                  <pre id="output-${ex.id}" class="mt-3 p-3 rounded-lg bg-slate-900 text-slate-400 font-mono text-xs whitespace-pre-wrap">Consola lista. Pulsa "Ejecutar código" o "Comprobar Tests".</pre>
                </div>`;
            }).join('')}
          </div>
        </section>

        <!-- PASO 4: PROFESOR / PUNTUAR / RESOLVER -->
        <section id="step-evaluacion" class="scroll-mt-24 pt-6 border-t border-slate-200">
          <h4 class="font-mono text-xs uppercase tracking-wider text-blue-600 font-bold mb-4">Paso 4 · ${BaseIA.STATIC_HOST ? 'Puntuación y resolución' : 'Profesor, Puntuación y Resolución'}</h4>
          ${BaseIA.STATIC_HOST ? '' : `
          <div class="bg-slate-950 text-slate-100 rounded-xl p-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="font-mono text-[11px] uppercase text-blue-400 font-semibold">Asistencia del Profesor IA</div>
              <p class="text-sm text-slate-200 mt-1">¿Te has atascado en un ejercicio o quieres que revise tu código antes de puntuarte?</p>
            </div>
            <div class="flex flex-wrap gap-2 shrink-0">
              <button onclick="BaseIA.Academia.openTutorWithPrompt('Profesor', 'Explícame con otro ejemplo práctico el contenido de ${mod.title}.')" class="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition">Explicar teoría</button>
              <button onclick="BaseIA.Academia.openTutorWithPrompt('Revisor', 'Revisa mi solución del laboratorio en ${mod.title} y dime qué mejorar sin darme la respuesta directa.')" class="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition">Revisar mi código</button>
              <button onclick="BaseIA.Academia.openTutorWithPrompt('Examinador', 'Hazme 2 preguntas técnicas de entrevista sobre ${mod.title} y puntúa mis respuestas.')" class="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition">Examinarme</button>
            </div>
          </div>`}

          <div class="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200">
              <div>
                <h5 class="font-bold text-slate-950 text-base">Puntuación del Módulo</h5>
                <p class="text-xs text-slate-600 mt-0.5">
                  ${score === undefined ? 'Responde las preguntas para registrar tu nota real en Mi Aprendizaje y sincronizarla con la base de datos.' : score >= 70 ? `Módulo dominado con un ${score}% (≥70 %).` : `Nota actual: ${score}% (<70 %). Se ha activado una alerta de repaso en tu Dashboard.`}
                </p>
              </div>
              <span class="font-mono text-xs px-2.5 py-1 rounded ${score >= 70 ? 'bg-emerald-100 text-emerald-800' : score !== undefined ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'}">Mínimo para dominar: 70%</span>
            </div>
            <form onsubmit="BaseIA.Academia.submitQuiz(event, ${lvl.id}, '${mod.id}')" class="space-y-4">
              ${mod.quiz.map((q, qi) => `
                <div class="bg-white border border-slate-200 rounded-lg p-4 text-sm">
                  <p class="font-semibold text-slate-900 mb-2">${qi + 1}. ${q.q}</p>
                  <div class="space-y-1.5">
                    ${q.opts.map((opt, oi) => `
                      <label class="flex items-center gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer hover:text-slate-950">
                        <input type="radio" name="${mod.id}_q_${qi}" value="${oi}" required>
                        <span>${opt}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
              <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition">Corregir y puntuar módulo</button>
            </form>
          </div>
        </section>
      </div>
    `;
  },

  async runExercise(levelId, moduleId, exId, runTests) {
    const mod = window.BaseIA.MODULES_BY_LEVEL[levelId].find(m => m.id === moduleId);
    const ex = mod.exercises.find(e => e.id === exId);
    const code = document.getElementById(`editor-${exId}`).value;
    const outputEl = document.getElementById(`output-${exId}`);

    try {
      const pyodide = await this.ensurePyodide(outputEl);
      const scriptToRun = runTests ? `${code}\n\n# --- TESTS AUTOMÁTICOS ---\n${ex.testCode}` : code;
      pyodide.globals.set('_user_code', scriptToRun);
      const result = await pyodide.runPythonAsync(`
import sys, io, traceback
_buf = io.StringIO()
_old_stdout = sys.stdout
sys.stdout = _buf
_ok = True
_err = ""
try:
    _ns = {}
    exec(_user_code, _ns)
except Exception:
    _ok = False
    _err = traceback.format_exc()
finally:
    sys.stdout = _old_stdout
(_ok, _buf.getvalue(), _err)
      `);

      const [ok, stdout, err] = result.toJs();
      if (ok) {
        outputEl.textContent = stdout.trim() || '(Ejecutado correctamente sin salida en consola)';
        outputEl.className = 'mt-3 p-3 rounded-lg bg-slate-900 text-emerald-300 font-mono text-xs whitespace-pre-wrap';
        if (runTests) {
          window.BaseIA.Store.state.exercisesDone[exId] = true;
          window.BaseIA.Store.save();
          const badge = document.getElementById(`badge-${exId}`);
          if (badge) {
            badge.textContent = 'Tests superados ✓';
            badge.className = 'font-mono text-xs px-2.5 py-1 rounded bg-emerald-100 text-emerald-800';
          }
        }
      } else {
        outputEl.textContent = (stdout ? stdout + '\n' : '') + err;
        outputEl.className = 'mt-3 p-3 rounded-lg bg-slate-950 text-rose-400 font-mono text-xs whitespace-pre-wrap border border-rose-900';
      }
    } catch (e) {
      outputEl.textContent = `Error del entorno: ${e.message}`;
      outputEl.className = 'mt-3 p-3 rounded-lg bg-slate-950 text-rose-400 font-mono text-xs whitespace-pre-wrap';
    }
  },

  saveExerciseCode(exId, val) {
    const state = window.BaseIA.Store.state;
    state.exerciseCode = state.exerciseCode || {};
    state.exerciseCode[exId] = val;
    window.BaseIA.Store.save();
  },

  resetExercise(levelId, moduleId, exId) {
    const mod = window.BaseIA.MODULES_BY_LEVEL[levelId].find(m => m.id === moduleId);
    const ex = mod.exercises.find(e => e.id === exId);
    document.getElementById(`editor-${exId}`).value = ex.starterCode;
    this.saveExerciseCode(exId, ex.starterCode);
  },

  openTutorWithPrompt(mode, promptText) {
    if (BaseIA.STATIC_HOST) return;
    window.BaseIA.Tutor.setMode(mode);
    window.BaseIA.Tutor.toggle(true);
    const input = document.getElementById('tutor-input');
    if (input) {
      input.value = promptText;
      input.focus();
    }
  },

  selectLevel(id) {
    window.BaseIA.Store.state.selectedLevel = id;
    window.BaseIA.Store.save();
    this.render();
  },

  selectModule(levelId, modId) {
    this.activeModuleByLevel[levelId] = modId;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  submitQuiz(e, levelId, moduleId) {
    e.preventDefault();
    const mod = window.BaseIA.MODULES_BY_LEVEL[levelId].find(m => m.id === moduleId);
    let correct = 0;
    mod.quiz.forEach((q, qi) => {
      const val = Number(e.target.querySelector(`input[name="${moduleId}_q_${qi}"]:checked`).value);
      if (val === q.ans) correct++;
    });
    const pct = Math.round((correct / mod.quiz.length) * 100);
    window.BaseIA.Store.state.quizScores[moduleId] = pct;
    window.BaseIA.Store.save();
    this.render();
    this.scrollToStep('step-evaluacion');
  }
};
