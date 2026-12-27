window.BaseIA.programa = [
  [
    "Introducción a QA y AI Engineering",
    "Dossier de enero: plan de pruebas, validador JavaScript y evaluación de IA",
    [
      [
        "QA desde cero",
        "QA previene defectos y organiza la calidad. El testing contrasta el comportamiento observado con criterios claros. Aprende a diseñar casos, registrar evidencias y comunicar defectos.",
        "Prueba el formulario del laboratorio QA. Entrega al menos 10 casos priorizados y dos informes verificables.",
        "¿Qué define un caso de prueba?",
        "Datos, pasos y resultado esperado",
        "Únicamente una lista de botones"
      ],
      [
        "JavaScript desde cero",
        "JavaScript representa valores, toma decisiones, repite tareas y agrupa lógica en funciones. Esta semana aprenderás a leer y escribir pequeños programas.",
        "Construye un validador de notas con JavaScript y una tabla de seis casos de prueba.",
        "¿Qué devuelve una función mediante return?",
        "Un valor al código que la llamó",
        "El resultado se guarda siempre en la consola"
      ],
      [
        "Pruebas web y HTTP",
        "HTML describe contenido, CSS su apariencia y JavaScript modifica el DOM. HTTP permite al cliente y al servidor intercambiar solicitudes y respuestas. Git conserva un historial verificable.",
        "Analiza los formularios del laboratorio, diseña pruebas de interfaz y contrasta respuestas HTTP simuladas.",
        "¿Qué aporta recargar después de guardar?",
        "Evidencia de que el cambio sobrevive a esa recarga",
        "Demuestra sincronización entre dispositivos"
      ],
      [
        "Fundamentos de IA y evaluación",
        "Un LLM predice secuencias de tokens. Puede generar respuestas útiles e incorrectas con apariencia similar. Una evaluación define casos, referencias y criterios verificables.",
        "Evalúa un asistente con 20 preguntas ficticias y combina factualidad, formato, contexto y abstención.",
        "¿Qué respalda una respuesta factual?",
        "Evidencia verificable",
        "Tono seguro"
      ]
    ]
  ],
  [
    "QA manual",
    "Plan de 15 casos y un informe reproducible",
    [
      [
        "Requisitos y riesgos",
        "QA incluye prevenir defectos al revisar requisitos. Probar consiste en comparar lo observado con un criterio. «Guardar rápido» es ambiguo hasta acordar un límite y condiciones.",
        "Redacta criterios para guardar notas sin conexión. Separa requisitos confirmados de supuestos.",
        "¿Qué criterio puedes medir?",
        "Confirmación en dos segundos con red estable",
        "Respuesta ágil"
      ],
      [
        "Casos y límites",
        "Un caso incluye estado inicial, datos, acciones y resultado esperado. Divide entradas en grupos equivalentes y revisa los bordes. Para un mínimo de 8 caracteres prueba 7, 8 y 9.",
        "Diseña casos positivos y negativos para una nota de 1 a 100 caracteres. Incluye espacios y aclara cómo se cuentan.",
        "¿Qué pareja cruza el máximo?",
        "100 y 101",
        "98 y 99"
      ],
      [
        "Exploración e incidencias",
        "Explora con una misión y tiempo limitado. Registra entorno, pasos, esperado, observado y frecuencia. La gravedad describe impacto y la prioridad indica urgencia.",
        "Explora la creación y eliminación de notas durante 20 minutos. Documenta una incidencia real o etiqueta claramente una simulación.",
        "¿Qué indica gravedad?",
        "Pérdida de datos",
        "Fecha prevista de arreglo"
      ],
      [
        "Regresión y aceptación",
        "Una prueba de humo revisa funciones esenciales. La confirmación repite el fallo corregido. La regresión busca efectos secundarios. La aceptación contrasta necesidades de usuario.",
        "Organiza tus 15 casos por riesgo. Pide a la IA detectar huecos y justifica qué sugerencias aceptas.",
        "Tras corregir edición, ¿qué comprueba una regresión?",
        "Que crear notas sigue funcionando",
        "Solo el fallo original"
      ]
    ]
  ],
  [
    "JavaScript desde cero",
    "Validador de notas con pruebas",
    [
      [
        "Valores y tipos",
        "Una variable da nombre a un valor. const fija la referencia y let permite reasignar. La comparación estricta === distingue el número 2 del texto \"2\".",
        "Predice y después ejecuta en consola const n = \"2\"; console.log(n + 1, Number(n) + 1). Explica ambos resultados.",
        "¿Cuánto da \"2\" + 1?",
        "El texto 21",
        "El número 3"
      ],
      [
        "Funciones y decisiones",
        "Una función agrupa instrucciones. return devuelve un valor al código que la llama. function valida(s) { return s.trim().length > 0 } elimina espacios extremos antes de contar.",
        "Reescribe valida sin mirar, añade el máximo de 100 con && y prueba cuatro entradas.",
        "¿Qué devuelve valida(\"  \")?",
        "false",
        "true"
      ],
      [
        "Arrays y objetos",
        "Un array agrupa elementos ordenados. Un objeto asocia claves y valores. En const casos = [{texto:\"\", esperado:false}] el primer elemento tiene índice 0.",
        "Amplía casos y recórrelo con for (const c of casos). Compara valida(c.texto) con c.esperado y cuenta fallos.",
        "¿Cómo lees el primer texto?",
        "casos[0].texto",
        "casos[1].texto"
      ],
      [
        "Eventos y errores",
        "Un evento comunica una acción. addEventListener registra una función para ejecutarla después. Un error en consola incluye la línea donde se detectó.",
        "Conecta el validador a un formulario local. Usa preventDefault() para evitar la recarga. Localiza un nombre mal escrito con la consola.",
        "¿Qué registra la función sin invocarla al instante?",
        "addEventListener(\"click\", validar)",
        "addEventListener(\"click\", validar())"
      ]
    ]
  ],
  [
    "APIs y SQL",
    "Informe de consistencia entre interfaz, API y datos",
    [
      [
        "HTTP y REST",
        "Una petición lleva método, ruta y a veces cuerpo. GET consulta y POST suele crear. Un 201 indica creación, pero verifica también el contenido devuelto.",
        "Diseña peticiones para crear y consultar una nota ficticia. Compara 201, 404 y 500 en respuestas simuladas.",
        "¿Qué sugiere un 404?",
        "Recurso no encontrado",
        "Creación correcta"
      ],
      [
        "JSON y asincronía",
        "JSON representa datos como texto. fetch devuelve una promesa. Dentro de async usa const r = await fetch(url) y comprueba r.ok antes de await r.json().",
        "Simula una respuesta 404 y otra con JSON incompleto. Distingue el estado HTTP de los campos obligatorios.",
        "¿Un 404 siempre rechaza la promesa de fetch?",
        "No, revisa el estado",
        "Sí, siempre"
      ],
      [
        "Consultas SQL",
        "SELECT elige columnas y WHERE filtra filas. SELECT id FROM notas WHERE curso = 2 devuelve identificadores del curso 2. IS NULL detecta ausencia de valor.",
        "Crea una tabla SQLite con cinco notas ficticias. Cuenta por curso usando GROUP BY y busca títulos ausentes.",
        "¿Qué filtra filas antes de agrupar?",
        "WHERE",
        "ORDER BY"
      ],
      [
        "Relaciones y contratos",
        "Un contrato especifica campos y tipos esperados. LEFT JOIN conserva filas de la izquierda aunque falte la relación de la derecha.",
        "Une cursos y notas usando curso_id. Contrasta los identificadores con una respuesta JSON y registra discrepancias.",
        "¿Cómo conservar cursos sin notas?",
        "LEFT JOIN desde cursos",
        "INNER JOIN obligatorio"
      ]
    ]
  ],
  [
    "TypeScript y Playwright",
    "Suite E2E del campus",
    [
      [
        "Tipos y pruebas",
        "TypeScript detecta incompatibilidades antes de ejecutar. type Caso = {texto:string; esperado:boolean} describe datos, pero no valida por sí solo el JSON recibido.",
        "Convierte los casos de JavaScript a Caso[]. En un directorio de práctica inicia npm init playwright@latest con TypeScript y ejecuta npx playwright test.",
        "¿Qué detecta el tipo Caso?",
        "Un esperado declarado como número en un literal tipado",
        "Una caída real del servidor"
      ],
      [
        "Localizadores",
        "La fixture page representa una pestaña. await page.getByRole('button',{name:'Guardar'}).click() busca un botón por función y nombre accesible.",
        "Escribe un test con page.goto para tu formulario y getByLabel para rellenarlo. Cambia una clase CSS y repite.",
        "¿Qué suele resistir cambios de estilo?",
        "getByRole",
        "Una cadena de clases visuales"
      ],
      [
        "Aserciones y trazas",
        "await expect(page.getByText('Guardado')).toBeVisible() reintenta hasta cumplir la condición o agotar el plazo. Una pausa fija puede acabar demasiado pronto.",
        "Provoca un fallo de texto en tu copia. Ejecuta npx playwright test --trace on y revisa el informe con npx playwright show-report.",
        "¿Qué verifica el resultado?",
        "La aserción",
        "El clic por sí solo"
      ],
      [
        "Fixtures y CI",
        "Una fixture prepara y limpia recursos. Un objeto de página agrupa interacciones repetidas. La integración continua ejecuta pruebas en un entorno limpio.",
        "Aísla datos de cada prueba, extrae el formulario a una clase y prepara un flujo con npm ci y npx playwright test. Conserva informes de fallo.",
        "¿Qué evita dependencia del orden?",
        "Datos independientes",
        "Compartir la última nota creada"
      ]
    ]
  ],
  [
    "Python para QA",
    "Analizador de informes JSON",
    [
      [
        "Sintaxis y colecciones",
        "Python usa sangría para agrupar instrucciones. def pasa(n): return n >= 7 define una función. Los diccionarios relacionan claves con valores.",
        "Traduce el validador a Python usando strip() y len(). Recorre una lista de diccionarios con for.",
        "¿Qué mide len([])?",
        "Cero elementos",
        "Uno"
      ],
      [
        "Archivos y excepciones",
        "json.loads convierte texto en datos. Un documento mal formado puede generar JSONDecodeError. Una clave ausente requiere otra comprobación.",
        "Lee un archivo con pathlib.Path.read_text, analiza el JSON e informa por separado de sintaxis y campos ausentes.",
        "¿Equivale JSON válido a datos completos?",
        "No",
        "Sí"
      ],
      [
        "Clases y entornos",
        "Una clase combina datos y comportamiento. Un entorno virtual separa dependencias. python -m venv .venv crea uno en tu carpeta.",
        "Crea una clase Informe con un método que cuente fallos. Instala pytest en tu entorno activado.",
        "¿Qué aísla venv?",
        "Dependencias de Python",
        "Historial de Git"
      ],
      [
        "pytest y APIs",
        "pytest descubre funciones test_ y evalúa assert. Una respuesta guardada permite repetir una prueba sin depender de un servicio externo.",
        "Prueba el analizador con una lista vacía, un fallo y datos incompletos. Ejecuta python -m pytest y exporta un resumen.",
        "¿Qué facilita repetir el caso sin red?",
        "Respuesta de ejemplo local",
        "Servicio externo en vivo"
      ]
    ]
  ],
  [
    "Aprendizaje automático",
    "Clasificador experimental de incidencias",
    [
      [
        "Datos y etiquetas",
        "Un modelo supervisado aprende a asociar entradas con etiquetas. Reserva datos de prueba antes de ajustar el modelo. Los duplicados pueden inflar el resultado.",
        "Crea 40 incidencias ficticias etiquetadas por área. Separa familias de ejemplos similares y define una referencia que siempre prediga la mayoría.",
        "¿Qué debe quedar fuera del ajuste?",
        "Conjunto de prueba",
        "Conjunto de entrenamiento"
      ],
      [
        "Vectores y entrenamiento",
        "Un vector reúne números. Puedes representar un informe con recuentos de palabras. fit ajusta parámetros y predict aplica lo aprendido.",
        "Entrena CountVectorizer y LogisticRegression en un Pipeline de scikit-learn solo con entrenamiento. Compara con la referencia.",
        "¿Qué operación ajusta parámetros?",
        "fit",
        "predict"
      ],
      [
        "Métricas y validación",
        "La precisión positiva divide aciertos positivos entre todas las predicciones positivas. La sensibilidad divide esos aciertos entre positivos reales.",
        "Con 8 aciertos positivos, 2 falsos positivos y 4 omitidos calcula ambas métricas. Explica qué error te preocupa.",
        "¿Cuál es la precisión positiva?",
        "80 %",
        "67 %"
      ],
      [
        "Redes neuronales",
        "Una red combina capas de pesos y activaciones. La pérdida mide error. El gradiente orienta el ajuste. Si mejora entrenamiento y empeora validación puede haber sobreajuste.",
        "En PyTorch compara una capa lineal con dos capas y ReLU. Registra pérdida por época y documenta el tamaño limitado de la muestra.",
        "¿Qué señal apunta a sobreajuste?",
        "Empeora validación mientras mejora entrenamiento",
        "Ambas pérdidas disminuyen"
      ]
    ]
  ],
  [
    "LLM y calidad de IA",
    "Banco de 100 preguntas para el tutor",
    [
      [
        "Tokens y contexto",
        "Un modelo de lenguaje predice tokens, fragmentos de texto. La atención relaciona partes del contexto. Una continuación probable puede incluir hechos inventados.",
        "Da al tutor un horario ficticio con un día ausente. Pregunta por ese día y registra si admite la falta de información.",
        "¿Qué respalda una respuesta factual?",
        "Evidencia verificable",
        "Tono seguro"
      ],
      [
        "Prompts y contratos",
        "Una instrucción puede definir tarea, fuente y formato. Un esquema comprueba estructura. La exactitud del contenido requiere evidencia adicional.",
        "Pide una salida con respuesta y cita. Simula la API con JSON local y valida los dos campos en Python.",
        "¿Qué garantiza un esquema bien aplicado?",
        "Estructura conforme",
        "Verdad de la cita"
      ],
      [
        "Evaluación y rúbricas",
        "Define ejemplos con referencia y criterios antes de comparar versiones. Separa factualidad, cobertura y abstención. Revisa manualmente desacuerdos con jueces automáticos.",
        "Escribe 20 preguntas de cinco categorías cada una con referencia. Amplía hasta 100 casos y compara dos prompts sobre los mismos datos.",
        "¿Cómo aislar el efecto del prompt?",
        "Mantener modelo y casos",
        "Cambiar también el conjunto"
      ],
      [
        "Regresión de IA",
        "Una media puede ocultar fallos graves. Repite casos variables, conserva versiones y compara por categoría. Promptfoo o DeepEval permiten organizar comprobaciones.",
        "Automatiza formato y revisa hechos manualmente. Define umbrales, mide latencia y explica tres errores antes de recomendar versión.",
        "¿Qué revela fallos en una categoría pequeña?",
        "Resultados desglosados",
        "Solo la media global"
      ]
    ]
  ],
  [
    "RAG y agentes",
    "Tutor con fuentes y herramientas simuladas",
    [
      [
        "Embeddings",
        "Un embedding representa contenido mediante un vector. La similitud coseno compara direcciones. Cercanía temática no implica que el documento conteste la pregunta.",
        "Divide tres apuntes en fragmentos con identificador. Compara búsqueda literal y semántica con cinco paráfrasis.",
        "¿Qué indica similitud alta?",
        "Posible relevancia",
        "Respuesta verificada"
      ],
      [
        "Recuperación y generación",
        "RAG recupera fragmentos y los incluye en el contexto del modelo. Si falta la fuente correcta, revisa recuperación antes de cambiar la generación.",
        "Registra si la fuente esperada aparece entre las tres primeras. Evalúa luego fidelidad de respuesta con una rúbrica o Ragas.",
        "Si falta la fuente en los resultados, ¿qué revisas primero?",
        "Recuperación",
        "Color del chat"
      ],
      [
        "Herramientas y memoria",
        "Un agente propone llamadas a funciones. La aplicación valida argumentos y ejecuta la acción permitida. El historial aporta contexto y puede quedar obsoleto.",
        "Simula consultar_progreso(curso). Prueba curso ausente, datos antiguos y servicio caído. Define cuándo pedir aclaración.",
        "¿Quién ejecuta la función externa?",
        "La aplicación",
        "El texto generado por sí solo"
      ],
      [
        "Trazas y límites",
        "Una traza enlaza pasos, duración y resultados. Un límite de pasos evita reintentos indefinidos. En un flujo con dos agentes identifica qué recibe cada uno.",
        "Separa búsqueda y revisión. Registra llamadas ficticias y detén el flujo tras tres intentos. Describe cómo inspeccionarlo en Langfuse.",
        "¿Qué evita un ciclo interminable?",
        "Presupuesto de pasos",
        "Historial más largo"
      ]
    ]
  ],
  [
    "Proyecto final y empleo",
    "AI Testing Lab reproducible y defensa técnica",
    [
      [
        "Arquitectura",
        "Separar casos, ejecución y evaluación permite cambiar de proveedor sin rehacer las métricas. Una ruta FastAPI puede recibir casos y devolver resultados.",
        "Diseña POST /evaluar con entrada, salida y errores. Implementa un adaptador simulado con los informes de Python.",
        "¿Dónde cambiar de proveedor?",
        "Adaptador de ejecución",
        "Referencias esperadas"
      ],
      [
        "Docker y despliegue",
        "Una imagen empaqueta aplicación y dependencias. Un contenedor es una instancia. La configuración de ejecución debe quedar separada del código.",
        "Prepara un Dockerfile con dependencias fijadas. Arranca en local y comprueba la API desde un entorno limpio.",
        "¿Qué ejecutas a partir de una imagen?",
        "Contenedor",
        "Commit"
      ],
      [
        "Monitorización",
        "El percentil 95 describe la latencia que no supera aproximadamente el 95 % de las observaciones. Combina rendimiento con calidad y coste por consulta.",
        "Mide 100 ejecuciones simuladas y compara dos versiones. Define cuándo volverías a la anterior.",
        "¿Qué ayuda a detectar respuestas lentas en la cola?",
        "Percentil 95",
        "Solo el mínimo"
      ],
      [
        "Portfolio y entrevista",
        "Una demostración reproducible explica problema, decisiones, resultados y límites. Distingue tu contribución de la asistencia de IA.",
        "Redacta README, enlaza pruebas y explica un fallo en cinco minutos. Repite una corrección sin asistente y adapta el CV con resultados medidos.",
        "¿Qué respalda una mejora de calidad?",
        "Comparación reproducible con los mismos casos",
        "Número de líneas generadas"
      ]
    ]
  ]
];
