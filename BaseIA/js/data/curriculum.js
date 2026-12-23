window.BaseIA = window.BaseIA || {};

window.BaseIA.LEVELS = [
  { id: 1, title: 'Programación y Python', status: 'Disponible', desc: 'Python funcional, estructuras, tipado, Git, APIs REST y JSON estricto.' },
  { id: 2, title: 'Matemáticas y Fundamentos IA', status: 'Disponible', desc: 'Vectores, similitud coseno, descenso del gradiente, MSE, estadística y Softmax.' },
  { id: 3, title: 'Machine Learning', status: 'En desarrollo', desc: 'Regresión, clasificación, árboles, validación y Scikit-learn.' },
  { id: 4, title: 'Deep Learning', status: 'Próximamente', desc: 'Redes neuronales, backpropagation, CNN, Transformers y PyTorch.' },
  { id: 5, title: 'IA Generativa y LLMs', status: 'Próximamente', desc: 'Tokens, atención, prompt engineering, fine-tuning y evaluación.' },
  { id: 6, title: 'RAG y Bases Vectoriales', status: 'Próximamente', desc: 'Embeddings, chunking, búsqueda semántica, Qdrant/Chroma.' },
  { id: 7, title: 'Agentes de IA', status: 'Próximamente', desc: 'Tool calling, memoria, LangGraph, MCP y sistemas multiagente.' },
  { id: 8, title: 'Apps con IA', status: 'Próximamente', desc: 'FastAPI, streaming, SQL/NoSQL, costes y seguridad.' },
  { id: 9, title: 'MLOps y Despliegue', status: 'Próximamente', desc: 'Docker, CI/CD, Cloud, observabilidad y monitorización.' },
  { id: 10, title: 'Especialización y Portfolio', status: 'Próximamente', desc: 'Arquitectura empresarial y 6 proyectos en producción.' }
];

window.BaseIA.LEVEL1_MODULES = [
  {
    id: 'm1_1',
    shortLabel: 'M1.1',
    title: 'Módulo 1.1 · Python Funcional, Tipado y Errores',
    duration: '45 min',
    objectives: 'Escribir funciones limpias con type hints, validar entradas lanzando ValueError, usar redondeo numérico y transformar listas de texto con list comprehensions.',
    prerequisites: 'Lógica básica de programación en cualquier lenguaje.',
    theory: [
      {
        heading: 'Funciones con Type Hints y valores por defecto',
        body: 'En Python profesional no escribimos funciones "a ciegas". Anotamos el tipo de cada parámetro (tokens: int) y el tipo que devuelve la función (-> float). Además, podemos asignar valores por defecto a parámetros opcionales (precio_por_millon: float = 0.15).\n\nEn sistemas de IA esto es vital porque librerías como FastAPI y Pydantic leen exactamente estas anotaciones para validar peticiones HTTP y respuestas de LLMs automáticamente.',
        code: [
          'def estimar_latencia(tokens: int, tokens_por_seg: float = 80.0) -> float:',
          '    segundos = tokens / tokens_por_seg',
          '    return round(segundos, 2)  # Redondea a 2 decimales',
          '',
          'print(estimar_latencia(400))        # Usa 80.0 por defecto -> 5.0',
          'print(estimar_latencia(400, 100.0)) # Sobrescribe -> 4.0'
        ].join('\n'),
        tip: 'Usa guiones bajos en números grandes (1_000_000) para que sean legibles; Python los ignora al ejecutar.'
      },
      {
        heading: 'Programación defensiva: Fail Fast con raise ValueError',
        body: 'Cuando una función recibe un dato absurdo (por ejemplo, -50 tokens o una lista vacía), nunca debes devolver 0 silenciosamente ni continuar ejecutando: si llamas a un LLM con datos corruptos, gastarás dinero y propagarás errores difíciles de rastrear.\n\nEl patrón "Fail Fast" consiste en validar las precondiciones en las primeras líneas de la función y lanzar explícitamente una excepción ValueError si algo no cumple el contrato.',
        code: [
          'def dividir_lote(total_items: int, tamano_lote: int) -> int:',
          '    if total_items < 0 or tamano_lote <= 0:',
          '        raise ValueError("total_items debe ser >= 0 y tamano_lote > 0")',
          '    return (total_items + tamano_lote - 1) // tamano_lote'
        ].join('\n'),
        tip: 'En tus ejercicios, coloca siempre la comprobación "if ...: raise ValueError(...)" antes de hacer cualquier cálculo.'
      },
      {
        heading: 'Limpieza de texto y List Comprehensions (clave para RAG)',
        body: 'Antes de convertir documentos en embeddings para un sistema RAG, los textos llegan llenos de saltos de línea, espacios sobrantes y fragmentos vacíos. En Python:\n• texto.strip() elimina espacios, tabulaciones y saltos de línea al principio y al final.\n• len(texto) devuelve el número de caracteres.\n• Una list comprehension permite filtrar y transformar una lista completa en una sola línea limpia y rápida.',
        code: [
          'crudos = ["  hola  ", "   ", "  documento importante  "]',
          '',
          '# Forma clásica con bucle:',
          'limpios = []',
          'for t in crudos:',
          '    limpio = t.strip()',
          '    if len(limpio) > 0:',
          '        limpios.append(limpio)',
          '',
          '# Forma idiomática (List Comprehension):',
          'limpios_pro = [t.strip() for t in crudos if len(t.strip()) > 0]'
        ].join('\n'),
        tip: 'Fíjate en que primero aplicas .strip() y luego compruebas len(...): así un texto de 20 espacios en blanco no pasa el filtro.'
      },
      {
        heading: 'Entornos virtuales (venv) y reproducibilidad',
        body: 'Cada proyecto de IA en tu máquina debe tener su propio entorno virtual aislado (python -m venv .venv). Así las versiones de openai, fastapi o pytorch de un proyecto nunca rompen otro proyecto distinto. Todas las dependencias se registran en requirements.txt.'
      }
    ],
    keyConcepts: [
      'Type Hints: documentan contratos de datos y habilitan validación en FastAPI/Pydantic.',
      'round(valor, n): redondea flotantes a n decimales.',
      'raise ValueError("mensaje"): detiene la ejecución ante entradas inválidas.',
      'List Comprehension: [expresion for item in lista if condicion].'
    ],
    commonMistakes: [
      'Usar except Exception: pass ocultando errores reales de red o formato.',
      'Comprobar len(t) antes de hacer t.strip(), dejando pasar strings llenos de espacios.',
      'Instalar paquetes en el Python global sin activar .venv.'
    ],
    code: [
      'def calcular_coste_tokens(tokens: int, precio_por_millon: float = 0.15) -> float:',
      '    if not isinstance(tokens, int) or tokens < 0:',
      '        raise ValueError("El número de tokens debe ser un entero >= 0")',
      '    return round((tokens / 1_000_000) * precio_por_millon, 6)',
      '',
      'print("50k tokens:", calcular_coste_tokens(50_000), "USD")'
    ].join('\n'),
    exercises: [
      {
        id: 'm1_1_ex_0',
        title: 'Reto 1 · Calculadora segura de coste de tokens',
        difficulty: 'Básico',
        prompt: 'Completa calcular_coste(tokens, precio_por_millon=0.15) para devolver el coste redondeado a 6 decimales. Si tokens es negativo, lanza ValueError.',
        starterCode: [
          'def calcular_coste(tokens: int, precio_por_millon: float = 0.15) -> float:',
          '    # Valida tokens >= 0 y calcula el coste redondeado a 6 decimales',
          '    pass',
          '',
          'print(calcular_coste(100_000))'
        ].join('\n'),
        testCode: [
          'assert calcular_coste(1_000_000, 0.15) == 0.15',
          'assert calcular_coste(50_000, 0.20) == 0.01',
          'assert calcular_coste(0) == 0.0',
          'try:',
          '    calcular_coste(-10)',
          '    assert False, "Debía lanzar ValueError"',
          'except ValueError:',
          '    pass',
          'print("OK: Todos los tests del Reto 1 han pasado.")'
        ].join('\n'),
        hint: 'Usa "if tokens < 0: raise ValueError(...)" y luego "return round((tokens / 1_000_000) * precio_por_millon, 6)".',
        solution: [
          'def calcular_coste(tokens: int, precio_por_millon: float = 0.15) -> float:',
          '    if tokens < 0:',
          '        raise ValueError("Los tokens no pueden ser negativos")',
          '    return round((tokens / 1_000_000) * precio_por_millon, 6)'
        ].join('\n')
      },
      {
        id: 'm1_1_ex_1',
        title: 'Reto 2 · Limpiador de chunks de texto para RAG',
        difficulty: 'Intermedio',
        prompt: 'Implementa limpiar_chunks(textos) que elimine espacios sobrantes (strip) y descarte fragmentos con menos de 10 caracteres.',
        starterCode: [
          'def limpiar_chunks(textos: list[str]) -> list[str]:',
          '    pass',
          '',
          'print(limpiar_chunks(["  Hola  ", "  Este es un fragmento válido para RAG.  "]))'
        ].join('\n'),
        testCode: [
          'res = limpiar_chunks(["  corto ", "  Texto suficientemente largo para embeddings  ", "   ", "1234567890"])',
          'assert res == ["Texto suficientemente largo para embeddings", "1234567890"]',
          'assert limpiar_chunks([]) == []',
          'print("OK: Todos los tests del Reto 2 han pasado.")'
        ].join('\n'),
        hint: 'Usa una list comprehension: [t.strip() for t in textos if len(t.strip()) >= 10].',
        solution: [
          'def limpiar_chunks(textos: list[str]) -> list[str]:',
          '    return [t.strip() for t in textos if len(t.strip()) >= 10]'
        ].join('\n')
      }
    ],
    quiz: [
      { q: '¿Por qué es obligatorio usar entornos virtuales (venv) en proyectos de IA?', opts: ['Para acelerar la GPU', 'Para aislar dependencias y evitar conflictos entre proyectos', 'Para compilar Python a binario'], ans: 1 },
      { q: '¿Qué estructura nativa de Python se corresponde directamente con un objeto JSON?', opts: ['set', 'tuple', 'dict'], ans: 2 },
      { q: '¿Cuál es la mejor práctica si una función recibe tokens = -5?', opts: ['Devolver 0 silenciosamente', 'Lanzar un ValueError explícito', 'Imprimir un aviso y continuar'], ans: 1 },
      { q: '¿Para qué sirven los type hints en Python?', opts: ['Documentan contratos de datos y son usados por FastAPI/Pydantic para validar', 'Hacen que Python sea 10x más rápido', 'Son obligatorios para que compile'], ans: 0 }
    ]
  },
  {
    id: 'm1_2',
    shortLabel: 'M1.2',
    title: 'Módulo 1.2 · Git, Secretos y Configuración Segura',
    duration: '40 min',
    objectives: 'Gestionar ramas en Git, proteger claves API con .gitignore y .env, usar conjuntos (set) para auditar reglas y manipular strings (slicing) para enmascarar secretos en logs.',
    prerequisites: 'Módulo 1.1 completado.',
    theory: [
      {
        heading: 'Gestión de secretos (.env) y el riesgo real en GitHub',
        body: 'El error de seguridad número uno de un perfil junior es hacer commit de una clave API (OPENAI_API_KEY, GEMINI_API_KEY) en GitHub. Existen bots escaneando commits públicos en cuestión de segundos para robar claves y generar facturas masivas.\n\nRegla innegociable: las claves viven únicamente en un archivo .env local, ese archivo se excluye en .gitignore, y al repositorio solo se sube un .env.example con nombres de variables vacíos.',
        code: [
          '# Contenido mínimo obligatorio en .gitignore:',
          '.env',
          '.venv/',
          '__pycache__/'
        ].join('\n'),
        tip: 'Si alguna vez subes una clave por error, borrarla en un commit posterior NO sirve: sigue visible en git log. Debes revocar la clave inmediatamente en el panel del proveedor.'
      },
      {
        heading: 'Conjuntos (set) en Python para búsquedas y auditorías',
        body: 'Para comprobar rápidamente si un elemento existe dentro de una colección (por ejemplo, verificar si ".env" aparece en las líneas de un .gitignore), la estructura ideal en Python es el conjunto o set ({...}).\n\nA diferencia de una lista, buscar "elemento in conjunto" tiene coste O(1) (instantáneo) y elimina duplicados automáticamente.',
        code: [
          'lineas = [" .env ", "README.md", ".env"]',
          'presentes = {linea.strip() for linea in lineas}  # Set comprehension',
          'print(presentes)  # {".env", "README.md"}',
          '',
          'requeridas = [".env", ".venv/"]',
          'faltantes = [r for r in requeridas if r not in presentes]',
          'print("Faltan:", faltantes)  # [".venv/"]'
        ].join('\n'),
        tip: 'Fíjate en las llaves { ... }: igual que la list comprehension usa corchetes [], la set comprehension usa llaves {}.'
      },
      {
        heading: 'Slicing de strings y f-strings para logs seguros',
        body: 'Al depurar problemas de autenticación en producción, nunca imprimas la API Key completa en los logs del servidor. Lo habitual es enmascararla mostrando solo el principio y el final.\n\nEn Python, el slicing permite extraer subcadenas fácilmente:\n• texto[:4] obtiene los primeros 4 caracteres (índices 0, 1, 2, 3).\n• texto[-4:] obtiene los últimos 4 caracteres contando desde el final.\n• Las f-strings (f"{inicio}***{fin}") combinan variables y texto de forma limpia.',
        code: [
          'clave = "sk-proj-9876543210wxyz"',
          'inicio = clave[:4]   # "sk-p"',
          'fin = clave[-4:]     # "wxyz"',
          'print(f"{inicio}***{fin}")  # sk-p***wxyz'
        ].join('\n'),
        tip: 'Siempre comprueba primero la longitud (len(clave) < 10) para no revelar toda la clave si fuera muy corta.'
      },
      {
        heading: 'Flujo de trabajo profesional con ramas en Git',
        body: 'Trabajar siempre sobre main impide experimentar con seguridad. Crea una rama por tarea con git checkout -b feat/nombre-tarea, haz commits pequeños con prefijos semánticos (feat:, fix:, chore:, docs:) y fusiona cuando los tests pasen.'
      }
    ],
    keyConcepts: [
      '.gitignore: excluye .env, .venv/ y __pycache__/ del control de versiones.',
      'Set comprehension: {x.strip() for x in lista} para búsquedas rápidas.',
      'Slicing: s[:n] (primeros n caracteres) y s[-n:] (últimos n caracteres).',
      'f-strings: interpolación legible de variables en texto.'
    ],
    commonMistakes: [
      'Borrar una clave en un commit posterior creyendo que desaparece del historial.',
      'Comparar strings leídos de archivo sin aplicar .strip() (pueden traer espacios o \\n).',
      'Subir la carpeta .venv/ completa al repositorio.'
    ],
    code: [
      'git checkout -b feat/cliente-llm',
      'printf ".env\\n.venv/\\n__pycache__/\\n" >> .gitignore',
      'git add .gitignore && git commit -m "chore: configurar gitignore seguro"'
    ].join('\n'),
    exercises: [
      {
        id: 'm1_2_ex_0',
        title: 'Reto 1 · Auditor automático de .gitignore',
        difficulty: 'Básico',
        prompt: 'Escribe auditar_gitignore(lineas) que devuelva las reglas que FALTEN entre [".env", ".venv/", "__pycache__/"].',
        starterCode: [
          'def auditar_gitignore(lineas: list[str]) -> list[str]:',
          '    obligatorias = [".env", ".venv/", "__pycache__/"]',
          '    pass',
          '',
          'print(auditar_gitignore([".env", "node_modules/"]))'
        ].join('\n'),
        testCode: [
          'assert auditar_gitignore([".env", ".venv/", "__pycache__/"]) == []',
          'assert auditar_gitignore([".env ", "README.md"]) == [".venv/", "__pycache__/"]',
          'assert auditar_gitignore([]) == [".env", ".venv/", "__pycache__/"]',
          'print("OK: Auditoría de .gitignore superada.")'
        ].join('\n'),
        hint: 'presentes = {l.strip() for l in lineas}; return [r for r in obligatorias if r not in presentes]',
        solution: [
          'def auditar_gitignore(lineas: list[str]) -> list[str]:',
          '    obligatorias = [".env", ".venv/", "__pycache__/"]',
          '    presentes = {l.strip() for l in lineas}',
          '    return [r for r in obligatorias if r not in presentes]'
        ].join('\n')
      },
      {
        id: 'm1_2_ex_1',
        title: 'Reto 2 · Enmascarador de API Keys para logs',
        difficulty: 'Intermedio',
        prompt: 'Implementa enmascarar_clave(api_key): devuelve los 4 primeros + "***" + los 4 últimos. Si len < 10, devuelve "***".',
        starterCode: [
          'def enmascarar_clave(api_key: str) -> str:',
          '    pass',
          '',
          'print(enmascarar_clave("sk-proj-1234567890abcd"))'
        ].join('\n'),
        testCode: [
          'assert enmascarar_clave("sk-proj-1234567890abcd") == "sk-p***abcd"',
          'assert enmascarar_clave("123456789") == "***"',
          'assert enmascarar_clave("abcdefghij") == "abcd***ghij"',
          'print("OK: Enmascarador de claves validado.")'
        ].join('\n'),
        hint: 'Usa slicing: f"{api_key[:4]}***{api_key[-4:]}" cuando len(api_key) >= 10.',
        solution: [
          'def enmascarar_clave(api_key: str) -> str:',
          '    if len(api_key) < 10:',
          '        return "***"',
          '    return f"{api_key[:4]}***{api_key[-4:]}"'
        ].join('\n')
      }
    ],
    quiz: [
      { q: '¿Qué archivo NUNCA debe subirse a un repositorio Git?', opts: ['requirements.txt', '.env con API Keys reales', '.env.example sin valores'], ans: 1 },
      { q: '¿Qué comando crea y cambia a una nueva rama en Git?', opts: ['git checkout -b feat/nueva', 'git merge feat/nueva', 'git init feat/nueva'], ans: 0 },
      { q: 'Si subiste tu API Key a un repo público y la borras en el siguiente commit, ¿es seguro seguir usándola?', opts: ['Sí', 'No, sigue en el historial de Git y debes revocarla', 'Solo si cambias el nombre'], ans: 1 },
      { q: '¿Para qué sirve .env.example?', opts: ['Documentar qué variables requiere el proyecto sin exponer secretos', 'Guardar contraseñas cifradas', 'Sustituir requirements.txt'], ans: 0 }
    ]
  },
  {
    id: 'm1_3',
    shortLabel: 'M1.3',
    title: 'Módulo 1.3 · APIs REST y Parsing de JSON Estricto',
    duration: '50 min',
    objectives: 'Parsear JSON de forma segura con json.loads y bloques try/except, validar tipos y claves obligatorias en diccionarios y distinguir códigos HTTP reintentables de errores definitivos.',
    prerequisites: 'Módulos 1.1 y 1.2 completados.',
    theory: [
      {
        heading: 'De texto JSON a diccionarios Python con json.loads()',
        body: 'Las APIs de modelos de lenguaje devuelven texto (str). Cuando pedimos al modelo una salida estructurada en JSON, debemos convertir ese string en una estructura de Python usando json.loads(texto).\n\nProblema real: si el modelo corta la respuesta a medias o añade texto fuera del JSON, json.loads() lanzará una excepción json.JSONDecodeError. Por eso siempre envolvemos la llamada en un bloque try / except.',
        code: [
          'import json',
          '',
          'raw = \'{"modelo": "gemini-2.5-flash", "tokens": 120}\'',
          'try:',
          '    datos = json.loads(raw)',
          '    print(datos["modelo"])  # gemini-2.5-flash',
          'except json.JSONDecodeError as e:',
          '    raise ValueError("La respuesta no es JSON válido") from e'
        ].join('\n'),
        tip: 'Ten cuidado: "[]" o "123" son JSON válidos para json.loads(), pero NO son diccionarios. Por eso debes comprobar también isinstance(datos, dict).'
      },
      {
        heading: 'Validación de esquema: comprobar claves obligatorias',
        body: 'Que un JSON se parsee correctamente no garantiza que contenga los campos que tu base de datos espera. Antes de acceder a datos["categoria"] (lo que lanzaría KeyError si no existe), verifica explícitamente con el operador "in" que todas las claves obligatorias están presentes.',
        code: [
          'if not isinstance(datos, dict):',
          '    raise ValueError("Se esperaba un objeto JSON (dict)")',
          'if "categoria" not in datos or "prioridad" not in datos:',
          '    raise ValueError("Faltan campos obligatorios")'
        ].join('\n')
      },
      {
        heading: 'Códigos HTTP y estrategia de reintentos (Retries)',
        body: 'Al consumir APIs de LLMs (OpenAI, Gemini, Anthropic), la red y los servidores pueden fallar. No todos los errores se tratan igual:\n• 200 / 201 (Éxito): todo bien, no reintentar.\n• 400 / 401 / 403 / 404 (Error del cliente): tu JSON está mal o tu API Key es inválida. Reintentar en bucle NO lo arreglará y puede bloquear tu cuenta.\n• 429 (Too Many Requests / Rate Limit) y 500, 502, 503, 504 (Errores temporales del servidor): SÍ conviene reintentar esperando unos segundos (exponential backoff).',
        code: [
          'CODIGOS_TEMPORALES = {429, 500, 502, 503, 504}',
          'print(503 in CODIGOS_TEMPORALES)  # True -> reintentar',
          'print(401 in CODIGOS_TEMPORALES)  # False -> revisar API Key'
        ].join('\n'),
        tip: 'Usar un conjunto (set) con el operador "in" devuelve directamente un booleano (True o False).'
      },
      {
        heading: 'Timeouts y raise_for_status() en clientes HTTP',
        body: 'En producción con httpx o requests, define SIEMPRE timeout=10.0 (o el límite adecuado) para evitar que una petición colgada bloquee tu servidor FastAPI, y llama a resp.raise_for_status() para detectar inmediatamente respuestas 4xx/5xx.'
      }
    ],
    keyConcepts: [
      'json.loads(str): convierte texto JSON a dict/list; lanza json.JSONDecodeError si falla.',
      'isinstance(obj, dict): confirma que el JSON raíz es un objeto y no una lista o número.',
      'Códigos reintentables: 429 (Rate Limit) y 5xx (500, 502, 503, 504).',
      'Timeouts explícitos: obligatorios en toda llamada HTTP externa.'
    ],
    commonMistakes: [
      'Asumir que json.loads() siempre devuelve un dict (puede devolver una lista [] si el texto es "[]").',
      'Reintentar errores 401 (Unauthorized) o 400 (Bad Request) en bucle infinito.',
      'Hacer llamadas HTTP sin parámetro timeout.'
    ],
    code: [
      'import httpx',
      '',
      'def fetch_repo_stars(repo: str) -> int:',
      '    resp = httpx.get(f"https://api.github.com/repos/{repo}", timeout=10.0)',
      '    resp.raise_for_status()',
      '    return int(resp.json()["stargazers_count"])'
    ].join('\n'),
    exercises: [
      {
        id: 'm1_3_ex_0',
        title: 'Reto 1 · Validador de respuesta JSON de un LLM',
        difficulty: 'Intermedio',
        prompt: 'Completa parsear_respuesta_llm(raw_json) para convertir a dict y comprobar que existan "categoria" y "prioridad". Si falla o faltan claves, lanza ValueError.',
        starterCode: [
          'import json',
          '',
          'def parsear_respuesta_llm(raw_json: str) -> dict:',
          '    pass',
          '',
          'print(parsear_respuesta_llm(\'{"categoria": "bug", "prioridad": "high"}\'))'
        ].join('\n'),
        testCode: [
          'ok = parsear_respuesta_llm(\'{"categoria": "bug", "prioridad": "high"}\')',
          'assert ok["categoria"] == "bug" and ok["prioridad"] == "high"',
          'for bad in ["no es json", \'{"categoria": "bug"}\', "[]"]:',
          '    try:',
          '        parsear_respuesta_llm(bad)',
          '        assert False',
          '    except ValueError:',
          '        pass',
          'print("OK: Validador JSON superado.")'
        ].join('\n'),
        hint: 'Captura json.JSONDecodeError y lanza ValueError; comprueba isinstance(data, dict) y las dos claves.',
        solution: [
          'import json',
          '',
          'def parsear_respuesta_llm(raw_json: str) -> dict:',
          '    try:',
          '        data = json.loads(raw_json)',
          '    except json.JSONDecodeError as e:',
          '        raise ValueError("JSON mal formado") from e',
          '    if not isinstance(data, dict) or "categoria" not in data or "prioridad" not in data:',
          '        raise ValueError("Faltan claves obligatorias")',
          '    return data'
        ].join('\n')
      },
      {
        id: 'm1_3_ex_1',
        title: 'Reto 2 · Decisor de reintentos HTTP',
        difficulty: 'Básico',
        prompt: 'Implementa debe_reintentar(status_code) que devuelva True solo para errores temporales (429, 500, 502, 503, 504).',
        starterCode: [
          'def debe_reintentar(status_code: int) -> bool:',
          '    pass',
          '',
          'print(429, "->", debe_reintentar(429))'
        ].join('\n'),
        testCode: [
          'for c in [429, 500, 502, 503, 504]: assert debe_reintentar(c) is True',
          'for c in [200, 400, 401, 403, 404]: assert debe_reintentar(c) is False',
          'print("OK: Política de reintentos HTTP correcta.")'
        ].join('\n'),
        hint: 'return status_code in {429, 500, 502, 503, 504}',
        solution: [
          'def debe_reintentar(status_code: int) -> bool:',
          '    return status_code in {429, 500, 502, 503, 504}'
        ].join('\n')
      }
    ],
    quiz: [
      { q: '¿Qué método de httpx/requests lanza excepción si el código es 4xx o 5xx?', opts: ['resp.json()', 'resp.raise_for_status()', 'resp.close()'], ans: 1 },
      { q: '¿Por qué es crítico definir un timeout al llamar a un LLM?', opts: ['Evitar que la app quede bloqueada indefinidamente', 'Pagar menos tokens', 'No es necesario'], ans: 0 },
      { q: '¿Qué código HTTP indica Rate Limit?', opts: ['401', '404', '429'], ans: 2 },
      { q: '¿Qué hacer ante un 401 Unauthorized?', opts: ['Reintentar 10 veces', 'Revisar la API Key sin reintentar en bucle', 'Ignorarlo'], ans: 1 }
    ]
  }
];

window.BaseIA.LEVEL2_MODULES = [
  {
    id: 'm2_1',
    shortLabel: 'M2.1',
    title: 'Módulo 2.1 · Vectores, Producto Escalar y Similitud Coseno',
    duration: '50 min',
    objectives: 'Entender cómo los modelos representan texto como embeddings numéricos y programar en Python el producto escalar, la norma L2 y la similitud coseno desde cero.',
    prerequisites: 'Nivel 1 completado (funciones, listas, zip y excepciones en Python).',
    theory: [
      {
        heading: 'Qué es un vector (Embedding) en Inteligencia Artificial',
        body: 'Los modelos de IA no operan con letras ni palabras: convierten cada frase o documento en una lista ordenada de números decimales llamada vector o embedding (por ejemplo, de 768 o 1.536 números).\n\nTextos con significado parecido ("restablecer contraseña" y "olvidé mi clave") producen vectores que apuntan en direcciones muy cercanas en el espacio geométrico. Así es como un buscador RAG encuentra párrafos relevantes aunque no coincidan las palabras exactas.'
      },
      {
        heading: 'Producto Escalar (Dot Product) y la función zip()',
        body: 'El producto escalar de dos vectores A y B de la misma dimensión consiste en multiplicar cada pareja de elementos en la misma posición y sumar todos los resultados:\n  dot(A, B) = A[0]*B[0] + A[1]*B[1] + ... + A[n-1]*B[n-1]\n\nEn Python, zip(v1, v2) empareja elemento a elemento ambas listas. Combinado con sum(...) se escribe de forma muy limpia.',
        code: [
          'a = [1, 2, 3]',
          'b = [4, 5, 6]',
          '# 1*4 + 2*5 + 3*6 = 4 + 10 + 18 = 32',
          'dot = sum(x * y for x, y in zip(a, b))',
          'print("Producto escalar:", dot)  # 32'
        ].join('\n'),
        tip: 'IMPORTANTE: zip() se detiene al llegar al final de la lista más corta sin avisar. Valida SIEMPRE "if not v1 or len(v1) != len(v2): raise ValueError(...)" antes de usarlo.'
      },
      {
        heading: 'Norma L2 (magnitud) y Similitud Coseno',
        body: 'El producto escalar tiene un inconveniente: si multiplicas un vector por 10, su producto escalar crece 10 veces aunque siga apuntando en la misma dirección. Para medir solo el ángulo (similitud semántica), normalizamos dividiendo por la magnitud (Norma L2) de ambos vectores:\n\n1. Norma L2 de un vector v: ||v|| = sqrt(v[0]^2 + v[1]^2 + ...)\n2. Similitud Coseno: cos(A, B) = dot(A, B) / (||A|| * ||B||)\n\nEl resultado siempre cae en el rango [-1, 1]:\n• 1.0 = misma dirección (significado idéntico).\n• 0.0 = perpendiculares (sin relación).\n• -1.0 = direcciones opuestas.',
        code: [
          'import math',
          '',
          'v = [3.0, 4.0]',
          'norma = math.sqrt(sum(x * x for x in v))  # sqrt(9 + 16) = 5.0',
          'print("Norma L2:", norma)'
        ].join('\n'),
        tip: 'Si un vector es todo ceros ([0, 0]), su norma es 0. Comprueba "if n1 == 0 or n2 == 0: raise ValueError(...)" para evitar ZeroDivisionError.'
      }
    ],
    keyConcepts: [
      'Vector / Embedding: representación numérica del significado de un texto.',
      'Producto escalar: sum(a * b for a, b in zip(v1, v2)).',
      'Norma L2: math.sqrt(sum(x * x for x in v)).',
      'Similitud Coseno: dot(A, B) / (||A|| * ||B||), siempre entre -1 y 1.'
    ],
    commonMistakes: [
      'Olvidar comprobar si alguna norma es 0 (división por cero con vectores nulos).',
      'Usar zip(v1, v2) sin verificar primero que len(v1) == len(v2).'
    ],
    code: [
      'import math',
      '',
      'def norma_l2(v: list[float]) -> float:',
      '    return math.sqrt(sum(x * x for x in v))',
      '',
      'embedding_a = [0.8, 0.6]',
      'print("Norma L2:", norma_l2(embedding_a))  # 1.0 (vector unitario)'
    ].join('\n'),
    exercises: [
      {
        id: 'm2_1_ex_0',
        title: 'Reto 1 · Producto escalar seguro (Dot Product)',
        difficulty: 'Básico',
        prompt: 'Implementa producto_escalar(v1, v2) que calcule la suma de v1[i] * v2[i]. Si los vectores tienen distinta longitud o están vacíos, lanza ValueError.',
        starterCode: [
          'def producto_escalar(v1: list[float], v2: list[float]) -> float:',
          '    # 1. Valida que no estén vacíos y tengan la misma longitud',
          '    # 2. Devuelve la suma de productos componente a componente',
          '    pass',
          '',
          'print(producto_escalar([1, 2, 3], [4, 5, 6]))'
        ].join('\n'),
        testCode: [
          'assert producto_escalar([1, 2, 3], [4, 5, 6]) == 32',
          'assert producto_escalar([1, 0], [0, 1]) == 0',
          'for a, b in [([1, 2], [1]), ([], [])]:',
          '    try:',
          '        producto_escalar(a, b)',
          '        assert False, "Debía lanzar ValueError"',
          '    except ValueError:',
          '        pass',
          'print("OK: Producto escalar validado correctamente.")'
        ].join('\n'),
        hint: 'Comprueba if not v1 or len(v1) != len(v2): raise ValueError(...), luego return sum(a * b for a, b in zip(v1, v2)).',
        solution: [
          'def producto_escalar(v1: list[float], v2: list[float]) -> float:',
          '    if not v1 or len(v1) != len(v2):',
          '        raise ValueError("Vectores vacíos o de distinta dimensión")',
          '    return sum(a * b for a, b in zip(v1, v2))'
        ].join('\n')
      },
      {
        id: 'm2_1_ex_1',
        title: 'Reto 2 · Similitud Coseno para búsqueda RAG',
        difficulty: 'Intermedio',
        prompt: 'Implementa similitud_coseno(v1, v2) usando math.sqrt. Si las longitudes difieren o alguna norma es 0, lanza ValueError. Devuelve el resultado redondeado a 4 decimales.',
        starterCode: [
          'import math',
          '',
          'def similitud_coseno(v1: list[float], v2: list[float]) -> float:',
          '    # Calcula dot(v1, v2) / (norma(v1) * norma(v2)) redondeado a 4 decimales',
          '    pass',
          '',
          'print("Idénticos:", similitud_coseno([1, 2], [2, 4]))'
        ].join('\n'),
        testCode: [
          'assert similitud_coseno([1, 0], [1, 0]) == 1.0',
          'assert similitud_coseno([1, 2], [2, 4]) == 1.0',
          'assert similitud_coseno([1, 0], [0, 1]) == 0.0',
          'assert similitud_coseno([1, 0], [-1, 0]) == -1.0',
          'try:',
          '    similitud_coseno([0, 0], [1, 2])',
          '    assert False, "Debía lanzar ValueError con vector nulo"',
          'except ValueError:',
          '    pass',
          'print("OK: Similitud coseno lista para RAG.")'
        ].join('\n'),
        hint: 'n1 = math.sqrt(sum(x*x for x in v1)); si n1 == 0 o n2 == 0 lanza ValueError.',
        solution: [
          'import math',
          '',
          'def similitud_coseno(v1: list[float], v2: list[float]) -> float:',
          '    if not v1 or len(v1) != len(v2):',
          '        raise ValueError("Dimensiones incompatibles")',
          '    dot = sum(a * b for a, b in zip(v1, v2))',
          '    n1 = math.sqrt(sum(a * a for a in v1))',
          '    n2 = math.sqrt(sum(b * b for b in v2))',
          '    if n1 == 0 or n2 == 0:',
          '        raise ValueError("No se puede calcular coseno con vector nulo")',
          '    return round(dot / (n1 * n2), 4)'
        ].join('\n')
      }
    ],
    quiz: [
      { q: '¿Qué rango de valores puede tomar la Similitud Coseno?', opts: ['De 0 a infinito', 'De -1 a 1', 'De 0 a 100'], ans: 1 },
      { q: 'Si dos embeddings apuntan exactamente en la misma dirección aunque uno sea el doble de largo, su similitud coseno es:', opts: ['0.5', '2.0', '1.0'], ans: 2 },
      { q: '¿Qué ocurre si intentas calcular similitud coseno con un vector de ceros [0, 0, 0]?', opts: ['Devuelve 1.0', 'División por cero porque su norma es 0', 'Devuelve -1.0'], ans: 1 },
      { q: '¿Por qué es peligroso usar zip(v1, v2) sin comprobar len(v1) == len(v2)?', opts: ['Porque trunca silenciosamente al vector más corto sin avisar', 'Porque lanza siempre un TypeError', 'Porque ordena los elementos'], ans: 0 }
    ]
  },
  {
    id: 'm2_2',
    shortLabel: 'M2.2',
    title: 'Módulo 2.2 · Cálculo, Función de Pérdida y Descenso del Gradiente',
    duration: '50 min',
    objectives: 'Medir el error de un modelo mediante el Error Cuadrático Medio (MSE) y programar un bucle de optimización con Descenso del Gradiente entendiendo el papel del learning rate.',
    prerequisites: 'Módulo 2.1 completado.',
    theory: [
      {
        heading: 'Qué significa "entrenar" un modelo: Funciones de Pérdida (Loss)',
        body: 'Cuando entrenamos un modelo de Machine Learning o una red neuronal, el modelo hace predicciones (y_pred) y las comparamos con los valores reales (y_real). Una función de pérdida convierte esas diferencias en un único número: cuanto más cerca de 0, mejor es el modelo.\n\nLa función de pérdida clásica para problemas de regresión (predecir un número, como precios o demanda) es el Error Cuadrático Medio (MSE):\n  MSE = (1 / N) * suma((y_real[i] - y_pred[i])^2)\n\nElevar al cuadrado hace dos cosas: elimina los signos negativos (un error de -2 y uno de +2 no se cancelan entre sí) y penaliza mucho más los errores grandes.',
        code: [
          'y_real = [3.0, 5.0]',
          'y_pred = [2.5, 5.5]',
          '# Errores: (3.0 - 2.5)^2 = 0.25 y (5.0 - 5.5)^2 = 0.25',
          '# Promedio: (0.25 + 0.25) / 2 = 0.25',
          'errores = [(r - p) ** 2 for r, p in zip(y_real, y_pred)]',
          'print("MSE:", sum(errores) / len(errores))'
        ].join('\n'),
        tip: 'En Python, la potencia al cuadrado se escribe con doble asterisco: (r - p) ** 2.'
      },
      {
        heading: 'Derivadas y Descenso del Gradiente (Gradient Descent)',
        body: 'Imagina que estás en una montaña con niebla y quieres bajar al valle más bajo (donde el error es 0). La derivada (o gradiente) te dice hacia dónde sube la pendiente en tu posición actual.\n\nPara BAJAR hacia el mínimo, avanzas en dirección contraria al gradiente multiplicado por un tamaño de paso llamado learning rate (lr):\n  x_nuevo = x_actual - lr * gradiente\n\nEjemplo con la parábola f(x) = x^2 (su mínimo está en x = 0 y su derivada es f\'(x) = 2 * x):\n• Si empiezas en x = 10 y lr = 0.1:\n• Paso 1: grad = 2*10 = 20 -> x = 10 - 0.1 * 20 = 8.0\n• Paso 2: grad = 2*8 = 16 -> x = 8 - 0.1 * 16 = 6.4\nCada iteración te acerca más al mínimo 0.',
        code: [
          'x = 10.0',
          'lr = 0.1',
          'for _ in range(3):',
          '    gradiente = 2 * x',
          '    x = x - lr * gradiente',
          '    print(round(x, 4))  # 8.0, 6.4, 5.12'
        ].join('\n'),
        tip: 'Usamos "_" como variable del bucle "for _ in range(pasos):" cuando solo queremos repetir una acción N veces sin usar el índice.'
      },
      {
        heading: 'El equilibrio del Learning Rate (Tasa de aprendizaje)',
        body: 'Elegir el learning rate correcto es uno de los ajustes más importantes al entrenar modelos:\n• Si lr es demasiado pequeño (ej. 0.00001): el modelo tarda miles de iteraciones en avanzar.\n• Si lr es demasiado grande (ej. 1.5 en f(x)=x^2): cada paso salta al otro lado del valle cada vez más alto, haciendo que el error explote hacia infinito (divergencia).'
      }
    ],
    keyConcepts: [
      'MSE: promedio de (y_real - y_pred) ** 2. Siempre es >= 0.',
      'Gradiente: dirección de máximo crecimiento de la función de error.',
      'Regla de actualización: x = x - lr * gradiente.',
      'Learning Rate: controla el tamaño del paso en cada iteración.'
    ],
    commonMistakes: [
      'Sumar el gradiente en lugar de restarlo (subir la montaña del error en vez de bajarla).',
      'Elegir un learning rate demasiado grande que provoca divergencia.',
      'No validar que y_real y y_pred tengan la misma longitud y no estén vacías.'
    ],
    code: [
      '# Minimizar f(x) = x^2 cuya derivada es f\'(x) = 2x',
      'x = 10.0',
      'lr = 0.1',
      'for paso in range(5):',
      '    grad = 2 * x',
      '    x = x - lr * grad',
      '    print(f"Paso {paso+1}: x = {x:.4f}")'
    ].join('\n'),
    exercises: [
      {
        id: 'm2_2_ex_0',
        title: 'Reto 1 · Error Cuadrático Medio (MSE)',
        difficulty: 'Básico',
        prompt: 'Implementa mse(y_real, y_pred) que devuelva el promedio de (r - p)^2 redondeado a 4 decimales. Si las listas están vacías o difieren en longitud, lanza ValueError.',
        starterCode: [
          'def mse(y_real: list[float], y_pred: list[float]) -> float:',
          '    pass',
          '',
          'print("MSE:", mse([3.0, 5.0], [2.5, 5.5]))'
        ].join('\n'),
        testCode: [
          'assert mse([3.0, 5.0], [3.0, 5.0]) == 0.0',
          'assert mse([3.0, 5.0], [2.0, 4.0]) == 1.0',
          'assert mse([3.0, 5.0], [2.5, 5.5]) == 0.25',
          'try:',
          '    mse([1.0], [1.0, 2.0])',
          '    assert False',
          'except ValueError:',
          '    pass',
          'print("OK: Función de pérdida MSE correcta.")'
        ].join('\n'),
        hint: 'errores = [(r - p) ** 2 for r, p in zip(y_real, y_pred)]; return round(sum(errores) / len(errores), 4)',
        solution: [
          'def mse(y_real: list[float], y_pred: list[float]) -> float:',
          '    if not y_real or len(y_real) != len(y_pred):',
          '        raise ValueError("Listas vacías o de distinta longitud")',
          '    return round(sum((r - p) ** 2 for r, p in zip(y_real, y_pred)) / len(y_real), 4)'
        ].join('\n')
      },
      {
        id: 'm2_2_ex_1',
        title: 'Reto 2 · Simulador de Descenso del Gradiente',
        difficulty: 'Intermedio',
        prompt: 'Implementa optimizar_cuadratica(x_inicial, lr, pasos) para minimizar f(x) = x^2 (derivada = 2*x). Aplica "x = x - lr * (2 * x)" el número de pasos indicado y devuelve x redondeado a 4 decimales.',
        starterCode: [
          'def optimizar_cuadratica(x_inicial: float, lr: float, pasos: int) -> float:',
          '    x = x_inicial',
          '    # Ejecuta el bucle de descenso del gradiente',
          '    pass',
          '',
          'print(optimizar_cuadratica(10.0, 0.1, 10))'
        ].join('\n'),
        testCode: [
          'assert optimizar_cuadratica(10.0, 0.1, 1) == 8.0',
          'assert optimizar_cuadratica(10.0, 0.1, 2) == 6.4',
          'assert optimizar_cuadratica(0.0, 0.1, 5) == 0.0',
          'assert abs(optimizar_cuadratica(10.0, 0.1, 50)) < 0.001',
          'print("OK: Descenso del gradiente funcionando.")'
        ].join('\n'),
        hint: 'for _ in range(pasos): x = x - lr * (2 * x); return round(x, 4)',
        solution: [
          'def optimizar_cuadratica(x_inicial: float, lr: float, pasos: int) -> float:',
          '    x = x_inicial',
          '    for _ in range(pasos):',
          '        x = x - lr * (2 * x)',
          '    return round(x, 4)'
        ].join('\n')
      }
    ],
    quiz: [
      { q: 'En el descenso del gradiente, ¿por qué restamos el gradiente en vez de sumarlo?', opts: ['Porque queremos ir en sentido contrario al crecimiento del error', 'Por convención histórica sin efecto', 'Para aumentar la varianza'], ans: 0 },
      { q: '¿Qué suele ocurrir si el learning rate es demasiado grande?', opts: ['El modelo converge instantáneamente', 'El error oscila o diverge hacia infinito', 'El modelo usa menos memoria RAM'], ans: 1 },
      { q: 'Si las predicciones coinciden exactamente con los valores reales, el MSE vale:', opts: ['1.0', '0.0', '-1.0'], ans: 1 },
      { q: '¿Qué caracteriza al Error Cuadrático Medio (MSE) frente al error absoluto?', opts: ['Penaliza proporcionalmente más los errores grandes al elevarlos al cuadrado', 'Puede devolver números negativos', 'Solo sirve para texto'], ans: 0 }
    ]
  },
  {
    id: 'm2_3',
    shortLabel: 'M2.3',
    title: 'Módulo 2.3 · Probabilidad, Normalización y Softmax',
    duration: '45 min',
    objectives: 'Escalar variables numéricas con Normalización Min-Max contemplando casos límite y programar la función Softmax numéricamente estable que usan los LLMs para generar texto.',
    prerequisites: 'Módulos 2.1 y 2.2 completados.',
    theory: [
      {
        heading: 'Por qué escalamos datos: Normalización Min-Max',
        body: 'Muchos algoritmos de IA calculan distancias o gradientes sobre las columnas de tus datos. Si una columna mide "años de experiencia" (0 a 30) y otra mide "salario anual" (20.000 a 120.000), la diferencia de escala distorsionará el entrenamiento.\n\nLa Normalización Min-Max reescala cualquier lista de números al rango exacto [0.0, 1.0]:\n  x_norm = (x - minimo) / (maximo - minimo)\n\nCaso límite importante: si todos los números de la lista son iguales (ej. [5, 5, 5]), entonces maximo - minimo == 0 y dividir provocaría ZeroDivisionError. En ese caso devolvemos [0.0] * len(valores).',
        code: [
          'vals = [10, 20, 30]',
          'mn, mx = min(vals), max(vals)  # 10 y 30',
          '# (10-10)/20 = 0.0 | (20-10)/20 = 0.5 | (30-10)/20 = 1.0',
          'norm = [round((x - mn) / (mx - mn), 4) for x in vals]',
          'print(norm)  # [0.0, 0.5, 1.0]'
        ].join('\n'),
        tip: 'Comprueba siempre primero if not valores: raise ValueError(...) y luego if mx == mn: return [0.0] * len(valores).'
      },
      {
        heading: 'Softmax: cómo elige un LLM la siguiente palabra',
        body: 'Al predecir el siguiente token de una frase, la última capa de un Transformer calcula una puntuación numérica bruta para cada palabra del vocabulario llamada "logit" (puede ser negativa, cero o positiva).\n\nPara convertir esos logits en probabilidades válidas (todas positivas y cuya suma sea 1.0), aplicamos Softmax:\n1. Elevamos el número e a cada logit: e_i = math.exp(logit_i)\n2. Dividimos cada exponencial entre la suma total de exponenciales: p_i = e_i / sum(exps)',
        code: [
          'import math',
          '',
          'logits = [2.0, 1.0, 0.1]',
          'exps = [math.exp(x) for x in logits]',
          'total = sum(exps)',
          'probs = [round(e / total, 4) for e in exps]',
          'print(probs)  # [0.659, 0.2424, 0.0986] -> suman 1.0'
        ].join('\n')
      },
      {
        heading: 'Estabilidad numérica en Softmax (El truco de restar max)',
        body: 'Si un modelo produce un logit grande como 1000.0, ejecutar math.exp(1000.0) en Python provoca un error OverflowError porque el número supera la capacidad de un float de 64 bits.\n\nPor una propiedad matemática de las exponenciales, restar una constante (el máximo de la lista, m = max(logits)) a todos los logits produce EXACTAMENTE las mismas probabilidades finales, pero garantiza que el exponente mayor sea 0 (e^0 = 1.0) y nunca haya overflow.',
        code: [
          'import math',
          '',
          'logits = [1000.0, 1000.0]',
          'm = max(logits)                      # 1000.0',
          'exps = [math.exp(x - m) for x in logits]  # [exp(0), exp(0)] = [1.0, 1.0]',
          'total = sum(exps)                    # 2.0',
          'print([e / total for e in exps])     # [0.5, 0.5] sin OverflowError!'
        ].join('\n'),
        tip: 'Este truco de restar max(logits) es una pregunta muy habitual en entrevistas técnicas de ML/AI Engineer.'
      }
    ],
    keyConcepts: [
      'Normalización Min-Max: (x - min) / (max - min) lleva datos a [0, 1].',
      'Logits: puntuaciones sin normalizar a la salida de una red neuronal.',
      'Softmax: convierte logits en probabilidades positivas que suman 1.0.',
      'Estabilidad numérica: restar max(logits) antes de math.exp() evita OverflowError.'
    ],
    commonMistakes: [
      'Dividir por cero en Min-Max cuando todos los valores son iguales (max == min).',
      'Calcular math.exp(x) sin restar max(logits), rompiendo la función con logits grandes.'
    ],
    code: [
      'import math',
      '',
      'logits = [2.0, 1.0, 0.1]',
      'm = max(logits)',
      'exps = [math.exp(x - m) for x in logits]',
      'probs = [round(e / sum(exps), 4) for e in exps]',
      'print("Probabilidades:", probs, "Suma:", round(sum(probs), 2))'
    ].join('\n'),
    exercises: [
      {
        id: 'm2_3_ex_0',
        title: 'Reto 1 · Normalización Min-Max',
        difficulty: 'Básico',
        prompt: 'Implementa normalizar_min_max(valores) que escale una lista de números al rango [0, 1] redondeados a 4 decimales. Si la lista está vacía lanza ValueError; si todos los valores son iguales devuelve ceros [0.0, ...].',
        starterCode: [
          'def normalizar_min_max(valores: list[float]) -> list[float]:',
          '    pass',
          '',
          'print(normalizar_min_max([10, 20, 30]))'
        ].join('\n'),
        testCode: [
          'assert normalizar_min_max([10, 20, 30]) == [0.0, 0.5, 1.0]',
          'assert normalizar_min_max([5, 5, 5]) == [0.0, 0.0, 0.0]',
          'try:',
          '    normalizar_min_max([])',
          '    assert False',
          'except ValueError:',
          '    pass',
          'print("OK: Normalización Min-Max validada.")'
        ].join('\n'),
        hint: 'mn, mx = min(valores), max(valores); si mx == mn devuelve [0.0] * len(valores).',
        solution: [
          'def normalizar_min_max(valores: list[float]) -> list[float]:',
          '    if not valores:',
          '        raise ValueError("Lista vacía")',
          '    mn, mx = min(valores), max(valores)',
          '    if mx == mn:',
          '        return [0.0] * len(valores)',
          '    return [round((x - mn) / (mx - mn), 4) for x in valores]'
        ].join('\n')
      },
      {
        id: 'm2_3_ex_1',
        title: 'Reto 2 · Función Softmax estable',
        difficulty: 'Intermedio',
        prompt: 'Implementa softmax(logits) usando math.exp. Resta max(logits) a cada elemento para estabilidad numérica y devuelve las probabilidades redondeadas a 4 decimales. Si la lista está vacía lanza ValueError.',
        starterCode: [
          'import math',
          '',
          'def softmax(logits: list[float]) -> list[float]:',
          '    pass',
          '',
          'print(softmax([2.0, 1.0, 0.1]))'
        ].join('\n'),
        testCode: [
          'p = softmax([2.0, 1.0, 0.1])',
          'assert p == [0.659, 0.2424, 0.0986], f"Esperado [0.659, 0.2424, 0.0986], obtenido {p}"',
          'assert softmax([1000.0, 1000.0]) == [0.5, 0.5], "Debe ser estable con logits grandes"',
          'print("OK: Softmax estable implementado.")'
        ].join('\n'),
        hint: 'm = max(logits); exps = [math.exp(x - m) for x in logits]; total = sum(exps).',
        solution: [
          'import math',
          '',
          'def softmax(logits: list[float]) -> list[float]:',
          '    if not logits:',
          '        raise ValueError("Logits vacíos")',
          '    m = max(logits)',
          '    exps = [math.exp(x - m) for x in logits]',
          '    total = sum(exps)',
          '    return [round(e / total, 4) for e in exps]'
        ].join('\n')
      }
    ],
    quiz: [
      { q: '¿Cuánto suman siempre las probabilidades devueltas por Softmax?', opts: ['0', '1.0 (100 %)', 'Depende del número de tokens'], ans: 1 },
      { q: '¿Por qué restamos max(logits) antes de calcular math.exp() en Softmax?', opts: ['Para evitar overflow numérico con números grandes sin cambiar el resultado', 'Para que haya probabilidades negativas', 'Para acelerar la red'], ans: 0 },
      { q: '¿Qué rango produce la normalización Min-Max?', opts: ['[-1, 1]', '[0, 1]', '[-inf, +inf]'], ans: 1 },
      { q: '¿Qué transforma Softmax al final de un LLM?', opts: ['Texto en archivos PDF', 'Logits brutos en probabilidades de selección de cada token', 'JSON en SQL'], ans: 1 }
    ]
  }
];

window.BaseIA.MODULES_BY_LEVEL = {
  1: window.BaseIA.LEVEL1_MODULES,
  2: window.BaseIA.LEVEL2_MODULES
};
