window.BaseIA = window.BaseIA || {};

window.BaseIA.STATIC_HOST = window.document?.documentElement?.dataset?.campusMode === "static" || /\.github\.io$/i.test(window.location.hostname);

window.BaseIA.API_BASE_URL = window.BaseIA.API_BASE_URL || 'http://localhost:8000';

const STORAGE_KEY = 'baseia_state_v2';

function createDefaultState() { return {
  currentView: 'inicio',
  selectedLevel: 1,
  plan: 'free',
  user: null,
  cookieConsent: null,
  studySeconds: 0,
  notes: '',
  selectedCareer: 'ai-engineer',
  tutorMode: 'Profesor',
  exercisesDone: {},
  exerciseCode: {},
  quizScores: {},
  labProjects: {
    p1: {
      title: 'Nivel 1 · CLI Gestor de Tareas en Python',
      arch: 'Script modular con argparse, JSON local y manejo de excepciones.',
      code: '# Tu código Python aquí\nimport json\n'
    },
    p2: {
      title: 'Nivel 10 · Chatbot Avanzado con RAG',
      arch: 'FastAPI + Qdrant + Embeddings + Evaluación automática.',
      code: '# Pendiente de iniciar en Nivel 6\n'
    },
    p3: {
      title: 'Nivel 10 · Agente Autónomo con Herramientas',
      arch: 'Tool calling estructurado, memoria y guardrails.',
      code: '# Pendiente de iniciar en Nivel 7\n'
    }
  },
  activeLabId: 'p1'
}; }

window.BaseIA.Store = {
  state: null,
  syncTimer: null,
  syncStatus: 'local', // 'local' | 'syncing' | 'synced' | 'offline'

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this.state = raw ? { ...createDefaultState(), ...JSON.parse(raw) } : createDefaultState();
    } catch {
      this.state = createDefaultState();
    }
    return this.state;
  },

  save(skipRemote = false) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    if (window.BaseIA.Tutor) {
      window.BaseIA.Tutor.updateContext();
    }
    if (!skipRemote) {
      this.scheduleSyncToBackend();
    }
  },

  getAuthToken() {
    if (window.BaseIA.STATIC_HOST) return null;
    return localStorage.getItem('baseia_jwt_token');
  },

  setSyncBadge(status) {
    this.syncStatus = status;
    const el = document.getElementById('sync-status-badge');
    if (!el) return;
    const labels = {
      local: 'Guardado local',
      syncing: 'Sincronizando BBDD...',
      synced: 'Sincronizado en BBDD ✓',
      offline: 'Solo local (backend offline)'
    };
    const colors = {
      local: 'bg-slate-100 text-slate-600',
      syncing: 'bg-blue-100 text-blue-700',
      synced: 'bg-emerald-100 text-emerald-800',
      offline: 'bg-amber-100 text-amber-800'
    };
    el.textContent = labels[status] || labels.local;
    el.className = `text-[11px] font-mono px-2.5 py-1 rounded ${colors[status] || colors.local}`;
  },

  scheduleSyncToBackend() {
    const token = this.getAuthToken();
    if (!token || !this.state.user) {
      this.setSyncBadge('local');
      return;
    }
    this.setSyncBadge('syncing');
    if (this.syncTimer) clearTimeout(this.syncTimer);
    this.syncTimer = setTimeout(() => {
      this.syncToBackend();
    }, 1000);
  },

  async syncToBackend() {
    const token = this.getAuthToken();
    if (!token || !this.state.user) return;
    try {
      const resp = await fetch(`${window.BaseIA.API_BASE_URL}/api/progress`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          selected_career: this.state.selectedCareer || 'ai-engineer',
          study_seconds: this.state.studySeconds || 0,
          notes: this.state.notes || '',
          quiz_scores: this.state.quizScores || {},
          exercises_done: this.state.exercisesDone || {},
          exercise_code: this.state.exerciseCode || {},
          lab_projects: this.state.labProjects || {}
        })
      });
      if (resp.ok) {
        this.setSyncBadge('synced');
      } else if (resp.status === 401) {
        this.setSyncBadge('local');
      } else {
        this.setSyncBadge('offline');
      }
    } catch {
      this.setSyncBadge('offline');
    }
  },

  async syncFromBackend() {
    const token = this.getAuthToken();
    if (!token) {
      this.setSyncBadge('local');
      return false;
    }
    this.setSyncBadge('syncing');
    try {
      const resp = await fetch(`${window.BaseIA.API_BASE_URL}/api/progress`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!resp.ok) {
        this.setSyncBadge(resp.status === 401 ? 'local' : 'offline');
        return false;
      }
      const remote = await resp.json();

      // Fusión segura: conserva la mayor nota y mayor tiempo de estudio si hubo trabajo offline
      const mergedScores = { ...(this.state.quizScores || {}) };
      for (const [k, v] of Object.entries(remote.quiz_scores || {})) {
        mergedScores[k] = Math.max(mergedScores[k] ?? -1, v);
      }

      const mergedExercises = { ...(this.state.exercisesDone || {}), ...(remote.exercises_done || {}) };
      const mergedCode = { ...(this.state.exerciseCode || {}), ...(remote.exercise_code || {}) };
      const mergedLabs = Object.keys(remote.lab_projects || {}).length > 0
        ? { ...this.state.labProjects, ...remote.lab_projects }
        : this.state.labProjects;

      this.state.selectedCareer = remote.selected_career || this.state.selectedCareer;
      this.state.studySeconds = Math.max(this.state.studySeconds || 0, remote.study_seconds || 0);
      this.state.notes = remote.notes || this.state.notes;
      this.state.quizScores = mergedScores;
      this.state.exercisesDone = mergedExercises;
      this.state.exerciseCode = mergedCode;
      this.state.labProjects = mergedLabs;

      this.save(true);
      this.setSyncBadge('synced');
      return true;
    } catch {
      this.setSyncBadge('offline');
      return false;
    }
  },

  getAllModules() {
    return Object.values(window.BaseIA.MODULES_BY_LEVEL || {}).flat();
  },

  getWeakModules() {
    const scores = this.state.quizScores || {};
    return this.getAllModules().filter(m => scores[m.id] !== undefined && scores[m.id] < 70);
  },

  exportJSON() {
    const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `baseia_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  },

  importJSON(event, onSuccess) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        this.state = { ...createDefaultState(), ...JSON.parse(reader.result) };
        this.save();
        if (onSuccess) onSuccess();
        alert('Progreso restaurado correctamente.');
      } catch {
        alert('Archivo JSON no válido.');
      }
    };
    reader.readAsText(file);
  }
};
