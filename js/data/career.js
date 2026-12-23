window.BaseIA = window.BaseIA || {};

window.BaseIA.CAREERS = {
  'ai-engineer': {
    name: 'AI Engineer',
    tagline: 'Construye aplicaciones y productos completos sobre modelos fundacionales.',
    levelsRequired: [1, 5, 6, 7, 8, 9],
    skills: ['Python + FastAPI', 'APIs de LLMs y JSON estricto', 'RAG y evaluación', 'Agentes y Tool Calling', 'Docker y observabilidad'],
    projects: ['Asistente RAG sobre documentación técnica', 'Microservicio LLM con control de costes y evaluación automática'],
    interview: 'Domina diseño de sistemas con LLMs, reducción de latencia, mitigación de alucinaciones y pruebas de regresión.'
  },
  'llm-rag': {
    name: 'LLM / RAG Engineer',
    tagline: 'Especialista en recuperación de información, contexto y precisión de LLMs.',
    levelsRequired: [1, 5, 6, 8, 9],
    skills: ['Chunking avanzado y Embeddings', 'Búsqueda híbrida (BM25 + Vector)', 'Reranking', 'Qdrant / pgvector / Chroma', 'Evaluación RAG (Faithfulness, Recall)'],
    projects: ['Motor de búsqueda semántica sobre 500+ PDFs con citas verificables', 'Benchmark comparativo de estrategias de chunking'],
    interview: 'Prepárate para explicar trade-offs de chunk size, evaluación sin ground truth y cómo diagnosticar fallos de retrieval vs generación.'
  },
  'ml-engineer': {
    name: 'ML Engineer',
    tagline: 'Diseña, entrena y despliega modelos predictivos y redes neuronales a escala.',
    levelsRequired: [1, 2, 3, 4, 9],
    skills: ['Álgebra, estadística y optimización', 'Scikit-learn, XGBoost', 'PyTorch y Deep Learning', 'Validación cruzada y feature engineering', 'MLOps y versionado de datasets'],
    projects: ['Pipeline predictivo end-to-end con tracking de experimentos', 'Clasificador con PyTorch desplegado en contenedor'],
    interview: 'Foco en overfitting/underfitting, fuga de datos (data leakage), métricas desbalanceadas y despliegue reproducible.'
  },
  'ai-automation': {
    name: 'AI Automation Engineer',
    tagline: 'Orquesta flujos empresariales, agentes y automatización con impacto directo en negocio.',
    levelsRequired: [1, 5, 7, 8],
    skills: ['Python scripting y APIs REST', 'Workflows y agentes autónomos', 'MCP y conectores externos', 'Clasificación estructurada de tickets/documentos', 'Seguridad y control de costes'],
    projects: ['Sistema de triaje automático de incidencias con escalado humano', 'Agente multi-paso conectado a APIs corporativas'],
    interview: 'Demuestra fiabilidad: manejo de reintentos, guardrails, auditoría de acciones y cálculo de ROI/coste por ejecución.'
  }
};
