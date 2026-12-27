window.BaseIA.guias = {
  "4": {
    "theory": "Una historia de usuario expresa una necesidad y sus criterios de aceptación describen condiciones observables. Un riesgo combina impacto y probabilidad, aunque sin datos solo puedas estimarlos cualitativamente. Pide aclaraciones cuando el criterio sea ambiguo; documenta el supuesto y su validación.",
    "tasks": [
      "Analiza cinco requisitos de un editor de notas y subraya términos ambiguos.",
      "Redacta criterios Dado/Cuando/Entonces para guardar, borrar y editar.",
      "Crea una matriz impacto/probabilidad de los tres flujos.",
      "Solicita a la IA contraejemplos y revisa si se apoyan en criterios reales.",
      "Reescribe un criterio sin mirar y conviértelo en un caso reproducible.",
      "Entrega una tabla de riesgos, cinco criterios de aceptación y tres casos priorizados."
    ],
    "quiz": [
      [
        "¿Qué haces con «la app debe ser rápida»?",
        [
          "Marcarlo como aprobado",
          "Inventar un umbral de producción",
          "Acordar condiciones y umbral medible"
        ],
        2,
        "Un criterio ambiguo necesita aclaración antes de medir."
      ],
      [
        "¿Qué combina un análisis cualitativo de riesgo?",
        [
          "Probabilidad e impacto",
          "Número de botones y colores",
          "Prioridad y número de commits"
        ],
        0,
        "El riesgo orienta el esfuerzo de testing."
      ],
      [
        "¿Qué describe Entonces en BDD?",
        [
          "Solo el dato introducido",
          "El resultado esperado observable",
          "Solo el estado previo"
        ],
        1,
        "Dado es el contexto, Cuando la acción, Entonces el resultado."
      ],
      [
        "¿Qué haces con un supuesto no confirmado?",
        [
          "Tratarlo como requisito definitivo",
          "Ocultarlo en el informe",
          "Etiquetarlo y consultar al responsable"
        ],
        2,
        "Los supuestos deben quedar diferenciados."
      ]
    ]
  },
  "5": {
    "theory": "La equivalencia reduce combinaciones cuando es razonable esperar el mismo comportamiento. Los límites deben probar ambos lados del umbral. Una tabla de decisión permite combinar reglas, por ejemplo sesión iniciada y contenido válido, sin repetir casos irrelevantes.",
    "tasks": [
      "Identifica particiones válidas e inválidas para notas.",
      "Construye una tabla con datos de 0, 1, 99, 100 y 101 caracteres.",
      "Ejecuta cada caso en los dos modos del laboratorio.",
      "Pide a la IA sugerir límites de espacios y tipos no válidos; compruébalos.",
      "Diseña una tabla de decisión de sesión y contenido.",
      "Entrega ocho casos ejecutados con esperado, obtenido y estado."
    ],
    "quiz": [
      [
        "¿Qué valor falta al probar 99 y 100 con máximo 100?",
        [
          "101",
          "50",
          "90"
        ],
        0,
        "Hay que cruzar el máximo permitido."
      ],
      [
        "¿Cuándo es útil una tabla de decisión?",
        [
          "Cuando no hay condiciones",
          "Cuando varias condiciones combinadas cambian la salida",
          "Solo para elegir colores"
        ],
        1,
        "Permite cubrir combinaciones relevantes."
      ],
      [
        "¿Cuándo un caso negativo pasa?",
        [
          "Cuando provoca cualquier fallo",
          "Cuando se ignora su resultado",
          "Cuando el sistema rechaza correctamente la entrada inválida"
        ],
        2,
        "El esperado determina el veredicto."
      ],
      [
        "¿Debe incluirse el resultado observado al diseñar un caso?",
        [
          "Se registra después de ejecutar",
          "Sí, se inventa antes",
          "Solo si el caso pasa"
        ],
        0,
        "El esperado se fija antes de observar."
      ]
    ]
  },
  "6": {
    "theory": "Explora con una carta de pruebas que delimite objetivo, alcance y duración. Registra los datos usados y los cambios de estado. Ante una incidencia, reduce los pasos hasta hallar un caso mínimo que conserve el fallo y distingue reproducibilidad de frecuencia observada.",
    "tasks": [
      "Define una misión de exploración y un límite de 30 minutos.",
      "Prepara datos ficticios y registra el entorno.",
      "Explora el formulario de notas; busca pérdida, duplicación y validación.",
      "Pide a la IA revisar pasos del informe, no inventar causas.",
      "Reduce uno de los fallos a los pasos imprescindibles.",
      "Entrega carta, registro de sesión e informe con evidencias."
    ],
    "quiz": [
      [
        "¿Qué es una carta de pruebas?",
        [
          "Solo un historial de clics",
          "Objetivo y alcance de una sesión exploratoria",
          "Un certificado oficial"
        ],
        1,
        "La carta guía la exploración."
      ],
      [
        "¿Qué debe incluir un informe reproducible?",
        [
          "Solo captura de pantalla",
          "Una causa supuesta",
          "Entorno, pasos, esperado y observado"
        ],
        2,
        "Los detalles permiten repetir y analizar."
      ],
      [
        "¿Qué indica «ocurrió 2 de 5 veces»?",
        [
          "Frecuencia observada",
          "Gravedad definitiva",
          "Ausencia de error"
        ],
        0,
        "La frecuencia se describe con las condiciones observadas."
      ],
      [
        "¿Qué mejora un caso mínimo?",
        [
          "Probar todo a la vez",
          "Aislar el comportamiento sin pasos innecesarios",
          "Ocultar los datos"
        ],
        1,
        "Eliminar ruido facilita investigar la causa."
      ]
    ]
  },
  "7": {
    "theory": "Diseña una suite por capas: smoke pequeño, casos críticos de regresión y pruebas específicas del cambio. La aceptación se refiere a necesidades de usuario. Para un informe de salida indica alcance, versiones, casos pasados, fallados, bloqueados y riesgos pendientes.",
    "tasks": [
      "Elige tres flujos esenciales del laboratorio.",
      "Etiqueta tus 15 casos por tipo e impacto.",
      "Simula una nueva versión con cambio de validación y repite casos.",
      "Pide revisar cobertura; justifica los casos que conservas.",
      "Ensaya una decisión de salida con un fallo de impacto alto.",
      "Entrega suite de regresión, resumen de ejecución y recomendación condicionada."
    ],
    "quiz": [
      [
        "¿Qué se ejecuta primero para detectar una versión inutilizable?",
        [
          "Todo el conjunto de pruebas de rendimiento",
          "Solo casos aleatorios",
          "Smoke"
        ],
        2,
        "Smoke comprueba funcionalidad crítica rápidamente."
      ],
      [
        "¿Qué distingue un caso bloqueado de uno fallado?",
        [
          "No pudo ejecutarse por una condición externa o previa",
          "Es un fallo confirmado",
          "Es un caso pasado"
        ],
        0,
        "Bloqueado informa falta de ejecución verificable."
      ],
      [
        "¿Qué comprueba la aceptación?",
        [
          "Solo que compila",
          "Necesidades y criterios de usuario acordados",
          "Solo estilo del código"
        ],
        1,
        "Aceptación contrasta requisitos del usuario."
      ],
      [
        "¿Qué debe incluir un informe de salida?",
        [
          "Solo número de casos",
          "Una garantía absoluta",
          "Alcance, resultados y riesgos restantes"
        ],
        2,
        "El equipo necesita contexto para decidir."
      ]
    ]
  },
  "8": {
    "theory": "JavaScript permite conversión explícita, pero una conversión inválida puede producir NaN. Los formularios entregan a menudo cadenas. Elige tipos adecuados, usa igualdad estricta y comprueba la validez numérica antes de utilizar un valor en cálculos.",
    "tasks": [
      "Predice diez expresiones con tipos distintos.",
      "Declara variables de casos ejecutados, pasados y fallados.",
      "Escribe una función que calcule tasa de éxito con total mayor que cero.",
      "Prueba entradas texto, decimal, NaN y cero; contrasta resultados.",
      "Repite el cálculo sin IA y explica por qué conviertes el total.",
      "Entrega diez expresiones y una función de cálculo con casos."
    ],
    "quiz": [
      [
        "¿Qué indica typeof true?",
        [
          "boolean",
          "string",
          "number"
        ],
        0,
        "Los booleanos representan verdadero o falso."
      ],
      [
        "¿Qué produce Number(\"abc\")?",
        [
          "\"abc\"",
          "NaN",
          "0"
        ],
        1,
        "La conversión no representa un número válido."
      ],
      [
        "¿Qué evita dividir por cero al calcular una tasa?",
        [
          "Concatenar cadenas",
          "Redondear siempre",
          "Validar total mayor que cero"
        ],
        2,
        "El contrato debe definir qué sucede si no hay casos."
      ],
      [
        "¿Qué hace const con una referencia?",
        [
          "Impide reasignarla",
          "Impide cualquier cambio dentro de un objeto",
          "Obliga a que sea numérica"
        ],
        0,
        "Las propiedades de objetos pueden seguir siendo mutables."
      ]
    ]
  },
  "9": {
    "theory": "Una función pura facilita pruebas aisladas. Expresa el contrato antes de implementar. Usa guardas para tipos incorrectos y condiciones claras para límites. Un retorno temprano reduce ramas anidadas y permite identificar el motivo de rechazo.",
    "tasks": [
      "Escribe el contrato del validador de notas.",
      "Diseña casos para texto, null y número.",
      "Implementa la función y ejecuta límites.",
      "Pide únicamente una pista para el primer fallo y compruébala.",
      "Reescribe la función y modifica el máximo a 200.",
      "Entrega función, tabla esperados/obtenidos y explicación de las guardas."
    ],
    "quiz": [
      [
        "¿Qué es un retorno temprano?",
        [
          "Mostrar un log",
          "Salir de la función cuando se cumple una condición",
          "Parar todo JavaScript"
        ],
        1,
        "return finaliza la invocación."
      ],
      [
        "¿Qué evalúa typeof texto !== \"string\"?",
        [
          "Si está vacío",
          "Si usa minúsculas",
          "Si el valor no es una cadena"
        ],
        2,
        "Permite validar el tipo antes de acceder a métodos."
      ],
      [
        "¿Qué hace una función pura?",
        [
          "Devuelve el mismo resultado ante la misma entrada sin efectos externos",
          "Cambia siempre el DOM",
          "Llama a una API obligatoriamente"
        ],
        0,
        "La previsibilidad simplifica pruebas."
      ],
      [
        "¿Qué devuelve una función sin return explícito?",
        [
          "null siempre",
          "undefined",
          "true siempre"
        ],
        1,
        "JavaScript devuelve undefined de forma implícita."
      ]
    ]
  },
  "10": {
    "theory": "Modela resultados como objetos y usa arrays para agruparlos. Separa el código bajo prueba del código que ejecuta casos. Puedes usar filter para seleccionar fallos y map para transformar datos; compara siempre el obtenido con un esperado predefinido.",
    "tasks": [
      "Diseña objetos con ID, entrada y esperado.",
      "Crea seis casos variados en un array.",
      "Recorre casos con for...of y cuenta resultados.",
      "Revisa con la IA si falta algún caso; agrégalo y ejecuta.",
      "Intenta obtener fallados con filter y muestra sus IDs.",
      "Entrega runner con resumen y salida detallada."
    ],
    "quiz": [
      [
        "¿Qué devuelve array.filter(fn)?",
        [
          "Una modificación obligatoria del original",
          "Un booleano único",
          "Un array con los elementos que cumplen la condición"
        ],
        2,
        "filter selecciona elementos."
      ],
      [
        "¿Qué hace array.map(fn)?",
        [
          "Genera un array con valores transformados",
          "Elimina siempre elementos",
          "Ordena de forma automática"
        ],
        0,
        "map aplica una función a cada elemento."
      ],
      [
        "¿Qué campo fija el oráculo del caso?",
        [
          "fecha de ejecución",
          "esperado",
          "obtenido"
        ],
        1,
        "El esperado debe definirse independientemente."
      ],
      [
        "¿Qué ventaja tiene separar validador y runner?",
        [
          "Evitar cualquier aserción",
          "Impedir que cambie el número de casos",
          "Reutilizar y probar la lógica de forma aislada"
        ],
        2,
        "Se separan responsabilidades."
      ]
    ]
  },
  "11": {
    "theory": "El DOM representa elementos interactivos. Los eventos submit e input activan funciones. preventDefault evita la acción predeterminada del evento cuando la aplicación gestiona el formulario. La consola permite localizar errores y revisar qué datos llegan a la lógica.",
    "tasks": [
      "Diseña un formulario HTML mínimo con etiqueta y botón.",
      "Identifica los eventos y qué resultado observar.",
      "Conecta el validador al submit y muestra el mensaje.",
      "Introduce un nombre de variable incorrecto y analiza la consola.",
      "Corrige el error y repite cuatro casos del formulario.",
      "Entrega HTML, JS, casos y explicación de la causa."
    ],
    "quiz": [
      [
        "¿Qué hace preventDefault en submit?",
        [
          "Evita el envío predeterminado del formulario",
          "Borra los campos siempre",
          "Valida automáticamente la entrada"
        ],
        0,
        "Deja que tu código gestione la acción."
      ],
      [
        "¿Qué devuelve document.getElementById si no existe el ID?",
        [
          "false siempre",
          "null",
          "El primer input"
        ],
        1,
        "Hay que comprobar la existencia del elemento."
      ],
      [
        "¿Qué registra addEventListener?",
        [
          "Una consulta de base de datos",
          "Un cambio de CSS obligatorio",
          "Una función ante un evento"
        ],
        2,
        "El callback se ejecuta al ocurrir el evento."
      ],
      [
        "¿Qué detectaría el mensaje ReferenceError por variable no definida?",
        [
          "Un problema de referencia en tiempo de ejecución",
          "Un código HTTP 404",
          "Un error de CSS"
        ],
        0,
        "La traza ayuda a encontrar el nombre incorrecto."
      ]
    ]
  },
  "12": {
    "theory": "Un contrato REST especifica método, ruta, autenticación, estado y cuerpo; no toda API REST usa exactamente los mismos códigos. Para probar creación comprueba efectos del POST y consulta posterior si el contrato lo permite. No uses servicios de producción sin permiso.",
    "tasks": [
      "Enumera rutas y métodos de una API ficticia de notas.",
      "Define entrada y estados aceptados y rechazados.",
      "Usa el simulador para siete solicitudes y registra respuestas.",
      "Verifica el cuerpo además del estado; identifica el caso incompleto.",
      "Diseña prueba de creación seguida de consulta.",
      "Entrega tabla de contratos y casos por ruta."
    ],
    "quiz": [
      [
        "¿Qué diferencia hay entre GET y POST típicos?",
        [
          "GET solo cambia colores",
          "GET consulta; POST suele crear o procesar",
          "Ambos borran siempre"
        ],
        1,
        "Los métodos comunican intención."
      ],
      [
        "¿Qué debes comprobar además de HTTP 201?",
        [
          "Solo la duración",
          "Nada más",
          "Cuerpo y efecto esperado"
        ],
        2,
        "Un estado exitoso puede acompañar datos incorrectos."
      ],
      [
        "¿Qué indica un 500?",
        [
          "Error interno del servidor",
          "Éxito de validación",
          "Un fallo de CSS"
        ],
        0,
        "No prueba por sí mismo la causa exacta."
      ],
      [
        "¿Qué es el cuerpo de una respuesta?",
        [
          "Solo el método HTTP",
          "Datos devueltos por la operación",
          "Siempre el dominio web"
        ],
        1,
        "La respuesta puede incluir datos estructurados."
      ]
    ]
  },
  "13": {
    "theory": "Una promesa representa una operación que puede completarse o fallar después. fetch suele resolver ante respuestas HTTP como 404; usa response.ok o status. Una excepción al analizar JSON exige tratamiento separado del estado y del contrato de campos.",
    "tasks": [
      "Dibuja los estados de una promesa y el flujo async.",
      "Escribe pseudocódigo con await, comprobación de status y lectura JSON.",
      "Simula 200, 404 y cuerpo inválido con objetos ficticios.",
      "Revisa qué fallos capturaría try/catch.",
      "Crea una función de validación de campos y casos.",
      "Entrega diagrama y gestión de los tres tipos de error."
    ],
    "quiz": [
      [
        "¿Qué hace await en una función async?",
        [
          "Congela siempre todo el navegador",
          "Convierte todo a texto",
          "Espera el resultado de una promesa dentro de esa función"
        ],
        2,
        "Permite escribir flujo asíncrono legible."
      ],
      [
        "¿Qué significa response.ok?",
        [
          "El estado HTTP está en el rango 200 a 299",
          "El cuerpo cumple todos los contratos",
          "El servidor es seguro"
        ],
        0,
        "No valida la estructura del contenido."
      ],
      [
        "¿Qué ocurre si response.json recibe JSON inválido?",
        [
          "Cambia el código a 500",
          "Puede rechazar la promesa",
          "Devuelve siempre un objeto vacío"
        ],
        1,
        "La lectura y parseo también pueden fallar."
      ],
      [
        "¿Qué controla try/catch?",
        [
          "Cualquier error de requisitos automáticamente",
          "Solo colores CSS",
          "Excepciones y rechazos esperados con await"
        ],
        2,
        "Hay que programar el tratamiento adecuado."
      ]
    ]
  },
  "14": {
    "theory": "SQL consulta datos tabulares. WHERE aplica filtros y GROUP BY agrupa filas para calcular agregados. COUNT(*) cuenta filas; COUNT(columna) excluye valores NULL de esa columna. Prueba con datos ficticios y consultas de solo lectura cuando investigues sistemas reales.",
    "tasks": [
      "Dibuja una tabla de notas con ID, título y curso.",
      "Crea cinco registros ficticios en SQLite cuando tengas PC.",
      "Escribe SELECT, WHERE y COUNT; predice cada resultado.",
      "Contrasta GROUP BY y el tratamiento de NULL.",
      "Revisa una consulta incorrecta; limita el alcance de la búsqueda.",
      "Entrega datos de prueba, cuatro consultas y resultados esperados."
    ],
    "quiz": [
      [
        "¿Qué hace SELECT título FROM notas?",
        [
          "Devuelve la columna título",
          "Borra título",
          "Actualiza todas las filas"
        ],
        0,
        "SELECT consulta."
      ],
      [
        "¿Cómo detectas títulos NULL?",
        [
          "ORDER BY NULL",
          "WHERE título IS NULL",
          "WHERE título = NULL"
        ],
        1,
        "NULL se comprueba con IS NULL."
      ],
      [
        "¿Qué cuenta COUNT(*)?",
        [
          "Solo valores no nulos de título",
          "Columnas de la tabla",
          "Todas las filas del conjunto"
        ],
        2,
        "COUNT(*) cuenta filas."
      ],
      [
        "¿Qué permite GROUP BY curso?",
        [
          "Agrupar registros por curso",
          "Eliminar todos los cursos",
          "Ordenar únicamente"
        ],
        0,
        "Se combina a menudo con agregados."
      ]
    ]
  },
  "15": {
    "theory": "Las relaciones conectan registros mediante claves. PRIMARY KEY identifica filas de forma única y FOREIGN KEY referencia otra tabla cuando se aplica la restricción. LEFT JOIN conserva filas de la tabla izquierda; INNER JOIN requiere coincidencia. Comprueba IDs que deberían aparecer en API y base de datos.",
    "tasks": [
      "Diseña tablas cursos y notas con claves.",
      "Introduce un curso sin notas en los datos ficticios.",
      "Escribe INNER JOIN y LEFT JOIN; predice diferencias.",
      "Compara una respuesta JSON con filas SQL.",
      "Investiga un ID duplicado o ausente sin cambiar datos reales.",
      "Entrega esquema, consultas y tabla de discrepancias."
    ],
    "quiz": [
      [
        "¿Qué garantiza una clave primaria válida?",
        [
          "Que la tabla está ordenada",
          "Identificación única de cada fila",
          "Que nunca hay datos incompletos"
        ],
        1,
        "Las claves primarias identifican filas."
      ],
      [
        "¿Qué devuelve INNER JOIN?",
        [
          "Todas las filas izquierdas siempre",
          "Solo filas con NULL",
          "Filas con coincidencia según la condición"
        ],
        2,
        "INNER JOIN exige coincidencia."
      ],
      [
        "¿Qué hace una clave foránea aplicada?",
        [
          "Restringe referencias a filas válidas según el esquema",
          "Encripta automáticamente datos",
          "Impide consultar la tabla"
        ],
        0,
        "Protege integridad referencial."
      ],
      [
        "¿Qué compruebas al contrastar API y SQL?",
        [
          "El color de la interfaz",
          "Correspondencia según contrato y condiciones de acceso",
          "Que ambos textos tengan igual longitud"
        ],
        1,
        "Datos, filtros, IDs y tiempos importan."
      ]
    ]
  },
  "16": {
    "theory": "TypeScript añade tipos estáticos sobre JavaScript y permite comprobar incompatibilidades antes de ejecutar. Una interfaz describe estructuras, pero los datos externos aún necesitan validación en tiempo de ejecución. Playwright Test proporciona runner, fixtures y aserciones; crea un proyecto separado para practicar.",
    "tasks": [
      "Identifica tipos de seis casos JS escritos anteriormente.",
      "Declara type Caso con entrada y esperado.",
      "Configura Playwright en una carpeta de práctica con Node y npm.",
      "Escribe un test simple que compare un valor y su esperado.",
      "Provoca y explica un error de tipos; corrígelo.",
      "Entrega estructura de proyecto, tipos, ejecución y README."
    ],
    "quiz": [
      [
        "¿Qué comprueba TypeScript antes de ejecutar?",
        [
          "Comportamiento real del servidor",
          "Toda la seguridad",
          "Compatibilidad estática de tipos"
        ],
        2,
        "El análisis estático tiene un alcance definido."
      ],
      [
        "¿Qué es una fixture de Playwright?",
        [
          "Recurso preparado para una prueba",
          "Imagen de un selector",
          "Un tipo de SQL"
        ],
        0,
        "Las fixtures pueden gestionar páginas y contexto."
      ],
      [
        "¿Qué ejecuta npx playwright test?",
        [
          "Un modelo LLM",
          "El runner de pruebas de Playwright",
          "Una consulta SQL"
        ],
        1,
        "El runner descubre y ejecuta los tests configurados."
      ],
      [
        "¿Un JSON externo cumple tipos solo por anotarlo?",
        [
          "Sí, sin excepción",
          "Solo si usa HTTP 200",
          "No, requiere validación en ejecución"
        ],
        2,
        "Los tipos se eliminan al generar JavaScript."
      ]
    ]
  },
  "17": {
    "theory": "Prioriza localizadores según significado visible: getByRole para roles y nombres, getByLabel para campos. Si hay varias coincidencias, especifica el contexto o el nombre adecuado. No uses nth sin justificar el orden; cambia estilos para comprobar la resistencia de la prueba.",
    "tasks": [
      "Identifica nombres accesibles del laboratorio.",
      "Redacta pasos del acceso con localizadores semánticos.",
      "Implementa acceso correcto con getByRole y getByLabel.",
      "Prueba un cambio de clase CSS en una copia.",
      "Crea escenario negativo con datos incorrectos y aserción.",
      "Entrega dos pruebas independientes con localizadores explicados."
    ],
    "quiz": [
      [
        "¿Qué localiza getByLabel?",
        [
          "Campos relacionados con una etiqueta",
          "Todas las URLs",
          "Los códigos de estado"
        ],
        0,
        "Se basa en asociaciones accesibles."
      ],
      [
        "¿Qué localiza getByRole(\"button\",{name:\"Entrar\"})?",
        [
          "El segundo elemento",
          "Un botón con ese nombre accesible",
          "Cualquier texto Entrar sin rol"
        ],
        1,
        "Rol y nombre reducen acoplamiento visual."
      ],
      [
        "¿Qué haces si un localizador encuentra dos botones?",
        [
          "Elegir por azar",
          "Esperar más tiempo sin revisar",
          "Refinar el contexto o nombre"
        ],
        2,
        "El selector debe representar la intención."
      ],
      [
        "¿Qué mejora la estabilidad del localizador?",
        [
          "Semántica acordada o identificador de prueba estable",
          "Clases CSS generadas aleatorias",
          "Posiciones cambiantes"
        ],
        0,
        "Los estilos y posiciones suelen cambiar."
      ]
    ]
  },
  "18": {
    "theory": "Una aserción verifica una condición. Las aserciones web de Playwright reintentan hasta que se cumple una condición o vence el límite. Las trazas muestran acciones, capturas y otros datos de diagnóstico. No añadas esperas fijas para ocultar fallos intermitentes sin investigarlos.",
    "tasks": [
      "Escribe resultados esperados para tres flujos.",
      "Define aserciones de texto, visibilidad y URL.",
      "Ejecuta un caso negativo y fuerza una expectativa errónea.",
      "Analiza el informe y la traza para encontrar el paso.",
      "Corrige la expectativa o la aplicación según el contrato.",
      "Entrega un informe de antes/después y evidencia de fallo."
    ],
    "quiz": [
      [
        "¿Qué comprueba toBeVisible?",
        [
          "Que la URL cambió",
          "Que el elemento es visible en las condiciones del test",
          "Que la base de datos guarda siempre"
        ],
        1,
        "La aserción tiene un alcance específico."
      ],
      [
        "¿Por qué evitar una pausa fija arbitraria?",
        [
          "Garantiza sincronización",
          "Detecta los defectos por sí sola",
          "Puede ser demasiado corta o desperdiciar tiempo"
        ],
        2,
        "Es preferible esperar una condición verificable."
      ],
      [
        "¿Qué aporta una traza?",
        [
          "Contexto de ejecución y acciones para investigar",
          "Una solución automática al bug",
          "Un título de prueba"
        ],
        0,
        "Sirve como evidencia de diagnóstico."
      ],
      [
        "¿Qué es una prueba flaky?",
        [
          "Una que no tiene requisito",
          "Una que falla y pasa de forma intermitente con condiciones similares",
          "Una que siempre pasa"
        ],
        1,
        "Investiga aislamiento y sincronización."
      ]
    ]
  },
  "19": {
    "theory": "El aislamiento evita dependencias entre pruebas. Fixtures preparan datos y los limpian; Page Object Model puede agrupar interacciones reutilizadas. CI ejecuta pruebas en un entorno reproducible. Conserva informes y evita subir tokens del servicio como texto plano.",
    "tasks": [
      "Identifica dependencias de datos entre casos.",
      "Diseña fixtures y datos únicos.",
      "Extrae las interacciones repetidas de una página a un objeto.",
      "Prepara los pasos de instalación y ejecución reproducibles.",
      "Ejecuta casos en orden distinto y revisa resultados.",
      "Entrega suite E2E, README y propuesta CI con informes."
    ],
    "quiz": [
      [
        "¿Qué facilita una fixture?",
        [
          "Ocultar fallos",
          "Sustituir toda aserción",
          "Preparar y limpiar recursos de cada prueba"
        ],
        2,
        "Los recursos deben ser reproducibles."
      ],
      [
        "¿Qué aporta un Page Object?",
        [
          "Agrupar acciones/localizadores de una página",
          "Guardar contraseñas obligatoriamente",
          "Eliminar el runner"
        ],
        0,
        "Reduce duplicación cuando tiene sentido."
      ],
      [
        "¿Qué instala npm ci?",
        [
          "Un modelo local",
          "Dependencias conforme al lockfile en un entorno limpio",
          "El sistema operativo"
        ],
        1,
        "Ayuda a reproducir instalaciones."
      ],
      [
        "¿Qué se debe conservar ante un fallo en CI?",
        [
          "Solo un mensaje de éxito",
          "Tokens en un archivo público",
          "Informes y trazas con datos no sensibles"
        ],
        2,
        "Las evidencias permiten investigar."
      ]
    ]
  },
  "20": {
    "theory": "Python usa indentación para estructurar bloques. Las listas y diccionarios representan colecciones y registros. A diferencia de JS, len calcula tamaño y strip elimina espacios extremos. Comprueba isinstance antes de llamar a métodos del tipo.",
    "tasks": [
      "Instala Python o usa el laboratorio Python de la biblioteca.",
      "Escribe una función valida con isinstance, strip y len.",
      "Construye seis casos mediante listas de diccionarios.",
      "Ejecuta un bucle que compare cada resultado esperado.",
      "Traduce una función simple de JavaScript sin copiarla.",
      "Entrega código Python y tabla de resultados."
    ],
    "quiz": [
      [
        "¿Qué comprueba isinstance(x,str)?",
        [
          "Si x es una cadena",
          "Si x está vacío",
          "Si x es un número"
        ],
        0,
        "Permite validar el tipo."
      ],
      [
        "¿Qué hace strip()?",
        [
          "Convierte a entero",
          "Quita espacios exteriores de una cadena",
          "Elimina todos los caracteres"
        ],
        1,
        "Los espacios internos permanecen."
      ],
      [
        "¿Qué delimita un bloque en Python?",
        [
          "Llaves obligatorias",
          "Etiquetas HTML",
          "La indentación"
        ],
        2,
        "La estructura depende de la sangría."
      ],
      [
        "¿Cómo accedes al valor de una clave \"estado\" de un diccionario?",
        [
          "registro[\"estado\"]",
          "registro[0] siempre",
          "registro::estado"
        ],
        0,
        "Los diccionarios usan claves."
      ]
    ]
  },
  "21": {
    "theory": "La separación entre lectura, parseo y validación facilita el diagnóstico. Un archivo ausente provoca FileNotFoundError; JSON mal formado puede provocar JSONDecodeError. Un dato con JSON correcto pero campos incorrectos requiere validación aparte. Evita capturar excepciones demasiado amplias sin explicación.",
    "tasks": [
      "Crea archivos ficticios válido, incompleto y corrupto.",
      "Lee los archivos con pathlib y codificación UTF-8.",
      "Analiza con json.loads y valida campos.",
      "Distingue archivo ausente, sintaxis y contrato.",
      "Refactoriza lector y validador en funciones.",
      "Entrega analizador y tres informes de error."
    ],
    "quiz": [
      [
        "¿Qué hace json.loads?",
        [
          "Valida requisitos del dominio",
          "Convierte texto JSON en objetos Python",
          "Guarda automáticamente en disco"
        ],
        1,
        "Analiza sintaxis del formato."
      ],
      [
        "¿Qué puede indicar FileNotFoundError?",
        [
          "JSON inválido",
          "División por cero",
          "Ruta de archivo inexistente"
        ],
        2,
        "La lectura falla antes del parseo."
      ],
      [
        "¿Qué controla try/except?",
        [
          "Excepciones capturadas por tipo",
          "Toda la lógica de negocio",
          "El número de commits"
        ],
        0,
        "El programa decide qué hacer ante el error."
      ],
      [
        "¿Qué ventajas tiene indicar UTF-8 al leer?",
        [
          "Encriptar el archivo",
          "Interpretación de texto más predecible",
          "Evitar campos ausentes"
        ],
        1,
        "La codificación determina cómo leer bytes como texto."
      ]
    ]
  },
  "22": {
    "theory": "Una clase agrupa comportamiento de objetos con atributos. __init__ inicializa una instancia y self permite acceder a sus atributos. Un entorno virtual aísla dependencias; un archivo de requisitos documenta versiones. Evita guardar claves API dentro del código.",
    "tasks": [
      "Diseña atributos y métodos de un Informe.",
      "Implementa inicialización y cuenta de fallos.",
      "Crea dos instancias con resultados distintos.",
      "Configura un entorno virtual y registra dependencias si tienes PC.",
      "Razona cuándo basta una función y cuándo usar clase.",
      "Entrega clase y pasos reproducibles de instalación."
    ],
    "quiz": [
      [
        "¿Qué es self en un método de instancia?",
        [
          "Un archivo de configuración",
          "Toda la clase estática",
          "La propia instancia"
        ],
        2,
        "Permite acceder a atributos de ese objeto."
      ],
      [
        "¿Qué hace __init__?",
        [
          "Inicializa atributos de la instancia",
          "Cierra Python",
          "Borra dependencias"
        ],
        0,
        "Se llama al construir una instancia."
      ],
      [
        "¿Qué ayuda a reproducir dependencias?",
        [
          "Instalar sin documentar",
          "Registrar versiones de paquetes",
          "Guardar solo capturas"
        ],
        1,
        "Los requisitos reducen variaciones."
      ],
      [
        "¿Qué deberías hacer con una clave API?",
        [
          "Escribirla en README público",
          "Compartirla con cualquier asistente",
          "Gestionarla fuera del repositorio y según permisos"
        ],
        2,
        "Las claves son secretas."
      ]
    ]
  },
  "23": {
    "theory": "pytest descubre pruebas siguiendo convenciones y muestra aserciones fallidas. Organiza pruebas con patrón preparar-actuar-comprobar. Las fixtures ayudan a crear datos y monkeypatch o mocks permiten sustituir dependencias para comprobar casos sin red. No confundir prueba simulada con integración real.",
    "tasks": [
      "Selecciona comportamientos del analizador para probar.",
      "Escribe casos test_ con assert.",
      "Ejecuta pytest con datos válidos, vacíos e inválidos.",
      "Sustituye una consulta externa por una respuesta de ejemplo.",
      "Provoca un fallo y revisa el resultado de pytest.",
      "Entrega suite, informe y documentación de límites del mock."
    ],
    "quiz": [
      [
        "¿Qué hace assert resultado == esperado?",
        [
          "Comprueba una condición y falla si es falsa",
          "Repite hasta que el resultado cambia",
          "Imprime siempre éxito"
        ],
        0,
        "Expresa una aserción."
      ],
      [
        "¿Qué comprueba un mock de API?",
        [
          "Coste de producción exacto",
          "Comportamiento local ante la respuesta simulada",
          "Disponibilidad real del servicio remoto"
        ],
        1,
        "El mock controla la dependencia."
      ],
      [
        "¿Qué ayuda a aislar un caso de prueba?",
        [
          "Depender del último caso ejecutado",
          "Compartir estado mutable sin limpieza",
          "Preparar sus propios datos"
        ],
        2,
        "El aislamiento facilita repetición."
      ],
      [
        "¿Qué ejecuta python -m pytest?",
        [
          "pytest con el intérprete seleccionado",
          "El servidor HTTP",
          "Un archivo SQL"
        ],
        0,
        "Usa el entorno Python activo."
      ]
    ]
  },
  "24": {
    "theory": "Un clasificador supervisado necesita etiquetas definidas y ejemplos representativos. Evita fugas de datos: un caso casi duplicado en entrenamiento y prueba puede hacer que el resultado parezca mejor de lo real. Una referencia simple permite medir si el modelo añade valor.",
    "tasks": [
      "Define categorías de incidencias y reglas de etiquetado.",
      "Escribe 40 incidencias ficticias variadas.",
      "Agrupa duplicados por familia y separa conjuntos.",
      "Calcula un baseline que predice la clase más frecuente.",
      "Revisa etiquetas ambiguas con una rúbrica, sin consultar resultados del test.",
      "Entrega dataset, reparto y métrica baseline."
    ],
    "quiz": [
      [
        "¿Qué es una etiqueta en ML supervisado?",
        [
          "El color de la pantalla",
          "La salida objetivo del ejemplo",
          "Siempre su nombre de archivo"
        ],
        1,
        "La etiqueta es el objetivo de entrenamiento."
      ],
      [
        "¿Qué sucede si casi duplicados cruzan entrenamiento y test?",
        [
          "Se garantiza generalización",
          "Reduce siempre precisión",
          "Puede inflarse la estimación"
        ],
        2,
        "El test deja de ser suficientemente independiente."
      ],
      [
        "¿Qué aporta una referencia de clase mayoritaria?",
        [
          "Punto de comparación simple",
          "Prueba exacta de precisión futura",
          "Entrenamiento obligatorio de redes"
        ],
        0,
        "Permite saber si el modelo mejora una estrategia trivial."
      ],
      [
        "¿Qué utilidad tiene un conjunto de validación?",
        [
          "Evaluar producción sin límites",
          "Ajustar decisiones sin usar el test final",
          "Sustituir todas las etiquetas"
        ],
        1,
        "Separa ajuste de evaluación final."
      ]
    ]
  },
  "25": {
    "theory": "CountVectorizer crea características de frecuencia a partir del vocabulario aprendido; un clasificador como LogisticRegression estima categorías utilizando características. Un Pipeline organiza transformaciones y modelo para ajustar solo con datos de entrenamiento. El texto sigue necesitando revisión de privacidad y calidad.",
    "tasks": [
      "Crea ejemplos de dos categorías con palabras compartidas.",
      "Representa a mano tres frases por recuentos.",
      "Construye Pipeline con vectorizador y clasificador.",
      "Ajusta con entrenamiento y predice el conjunto separado.",
      "Compara aciertos con la referencia mayoritaria.",
      "Entrega script, predicciones y errores analizados."
    ],
    "quiz": [
      [
        "¿Qué representa una característica en un modelo?",
        [
          "Siempre la etiqueta final",
          "Solo el nombre del archivo",
          "Información numérica usada como entrada"
        ],
        2,
        "Los modelos procesan características."
      ],
      [
        "¿Qué hace CountVectorizer?",
        [
          "Convierte textos en recuentos de términos",
          "Genera imágenes",
          "Devuelve siempre una categoría"
        ],
        0,
        "Produce una representación numérica."
      ],
      [
        "¿Qué ayuda a evitar fuga de vocabulario?",
        [
          "Duplicar ejemplos",
          "Ajustar el vectorizador solo con entrenamiento",
          "Ajustarlo con test antes de entrenar"
        ],
        1,
        "El test debe permanecer sin influir en el ajuste."
      ],
      [
        "¿Qué produce predict?",
        [
          "Etiquetas verdaderas siempre",
          "Un conjunto de entrenamiento",
          "Predicciones para nuevas entradas"
        ],
        2,
        "Aplica el modelo aprendido."
      ]
    ]
  },
  "26": {
    "theory": "Una matriz de confusión distingue verdaderos positivos, falsos positivos, verdaderos negativos y falsos negativos. Accuracy mide aciertos globales. Precision y recall positivos pueden ser más útiles con clases desequilibradas. El umbral debe responder al coste de los errores.",
    "tasks": [
      "Construye la matriz para una categoría de incidencias críticas.",
      "Calcula accuracy, precision y recall con números pequeños.",
      "Usa classification_report o calcula manualmente con predicciones.",
      "Identifica qué tipo de fallo es más perjudicial.",
      "Cambia un umbral hipotético y explica el compromiso.",
      "Entrega matriz, métricas y recomendación condicionada."
    ],
    "quiz": [
      [
        "¿Qué divide recall positivo?",
        [
          "VP entre VP más FN",
          "VP entre VP más FP",
          "VP entre TN"
        ],
        0,
        "Mide positivos reales detectados."
      ],
      [
        "¿Qué divide precision positiva?",
        [
          "FP entre TN",
          "VP entre VP más FP",
          "VP entre VP más FN"
        ],
        1,
        "Mide proporción de predicciones positivas correctas."
      ],
      [
        "¿Por qué accuracy puede engañar con categorías desbalanceadas?",
        [
          "Nunca calcula aciertos",
          "Impide construir matriz",
          "La clase mayoritaria domina la métrica"
        ],
        2,
        "Conviene desglosar por clase."
      ],
      [
        "¿Qué representa un falso negativo para incidencia crítica?",
        [
          "Una incidencia crítica que el modelo no detectó",
          "Un caso normal marcado crítico",
          "Un resultado correcto"
        ],
        0,
        "Es un positivo real omitido."
      ]
    ]
  },
  "27": {
    "theory": "Una red neuronal combina transformaciones lineales y activaciones no lineales. Una función de pérdida cuantifica el error y backpropagation permite calcular gradientes; el optimizador ajusta parámetros. Evalúa por separado en validación y test para detectar sobreajuste.",
    "tasks": [
      "Dibuja entradas, capas, activaciones y salida.",
      "Define una tarea pequeña y un baseline lineal.",
      "Implementa un ejemplo PyTorch con datos ficticios.",
      "Registra pérdida de entrenamiento y validación.",
      "Compara red simple y dos capas, conserva condiciones.",
      "Entrega gráfica o tabla de pérdidas y limitaciones."
    ],
    "quiz": [
      [
        "¿Qué añade una activación no lineal?",
        [
          "Más etiquetas verdaderas",
          "Capacidad de representar relaciones no lineales",
          "Un archivo JSON"
        ],
        1,
        "Sin no linealidad, combinar capas lineales sigue siendo lineal."
      ],
      [
        "¿Qué mide la función de pérdida?",
        [
          "Valor del ordenador",
          "Número de archivos",
          "Discrepancia entre salida y objetivo según criterio"
        ],
        2,
        "Guía el proceso de ajuste."
      ],
      [
        "¿Qué hace el optimizador?",
        [
          "Actualiza parámetros usando gradientes u otra regla",
          "Cambia etiquetas de test",
          "Busca todos los bugs"
        ],
        0,
        "Ajusta pesos del modelo."
      ],
      [
        "¿Qué debes hacer durante evaluación en PyTorch?",
        [
          "Modificar las etiquetas después de predecir",
          "Usar modo eval y evitar gradientes cuando corresponda",
          "Entrenar con los ejemplos de test"
        ],
        1,
        "La evaluación requiere comportamiento y datos adecuados."
      ]
    ]
  },
  "28": {
    "theory": "Los tokenizadores convierten texto en IDs, y el modelo genera una distribución para el siguiente token. El contexto incluye instrucciones y datos disponibles; las ventanas y costes dependen del modelo. Temperatura puede influir en diversidad, pero no garantiza veracidad. No memorices límites sin consultar documentación.",
    "tasks": [
      "Escribe tres prompts con contexto suficiente e insuficiente.",
      "Define cinco preguntas respaldadas y cinco sin datos.",
      "Prueba un modelo disponible o usa ejemplos simulados.",
      "Registra diferencias entre varias ejecuciones.",
      "Compara explicaciones del agente con las fuentes.",
      "Entrega diez casos y observaciones sobre contexto y consistencia."
    ],
    "quiz": [
      [
        "¿Qué hace un tokenizador?",
        [
          "Valida automáticamente hechos",
          "Entrena un agente completo",
          "Representa texto mediante tokens e identificadores"
        ],
        2,
        "El tokenizador transforma la entrada."
      ],
      [
        "¿Qué significa inferencia?",
        [
          "Usar un modelo ya entrenado para producir salida",
          "Modificar parámetros obligatoriamente",
          "Etiquetar todos los datos"
        ],
        0,
        "Es el uso del modelo para una tarea."
      ],
      [
        "¿Qué información cabe en el contexto?",
        [
          "Solo la última palabra",
          "Instrucciones y datos disponibles dentro de su límite",
          "Toda Internet siempre"
        ],
        1,
        "El contexto tiene límites."
      ],
      [
        "¿Temperatura baja garantiza factualidad?",
        [
          "Sí, siempre",
          "Solo con mensajes largos",
          "No"
        ],
        2,
        "La diversidad y la veracidad son distintas."
      ]
    ]
  },
  "29": {
    "theory": "Una salida estructurada facilita validación sintáctica y de tipos. Un esquema puede especificar campos obligatorios y tipos; las reglas de negocio y factualidad requieren comprobaciones adicionales. Aplica límites de tamaño y manejo de errores al integrar APIs. Mantén las claves fuera del navegador y del repositorio.",
    "tasks": [
      "Diseña JSON con respuesta, referencia y abstención.",
      "Escribe ejemplos válidos e inválidos.",
      "Crea una función Python que valide tipos y campos.",
      "Simula errores de tiempo, respuesta incompleta y cuota.",
      "Compara dos prompts manteniendo el mismo contrato.",
      "Entrega esquema, validador y pruebas con datos ficticios."
    ],
    "quiz": [
      [
        "¿Qué garantiza JSON parseable?",
        [
          "Sintaxis válida",
          "Exactitud factual",
          "Que cumple todos los campos"
        ],
        0,
        "Se necesita validar el esquema y el contenido."
      ],
      [
        "¿Qué debe ocurrir si falta un campo obligatorio?",
        [
          "Ignorar siempre",
          "Reportar incumplimiento del contrato",
          "Suponer un valor inventado"
        ],
        1,
        "El esquema define exigencias."
      ],
      [
        "¿Dónde guardar una API key en una app pública?",
        [
          "En JS servido al navegador",
          "En el README",
          "En un entorno de backend autorizado"
        ],
        2,
        "El cliente público no debe contener secretos."
      ],
      [
        "¿Qué debes hacer con un error de cuota?",
        [
          "Gestionar el fallo y registrar o limitar reintentos",
          "Reintentar infinitamente",
          "Cambiar datos esperados"
        ],
        0,
        "Evita costes y bucles."
      ]
    ]
  },
  "30": {
    "theory": "Define una evaluación antes de comparar versiones: datos, referencias, rúbrica, métricas, repeticiones y umbral. Un juez LLM puede tener sesgos de formato, posición y estilo; contrástalo con revisión humana y ejemplos conocidos. Clasifica los fallos críticos por separado.",
    "tasks": [
      "Construye categorías y criterios verificables.",
      "Crea 20 preguntas con referencias y casos adversos.",
      "Amplía de forma gradual a 100 casos sin duplicados triviales.",
      "Evalúa dos prompts y revisa desacuerdos manualmente.",
      "Calcula métricas por categoría y analiza errores críticos.",
      "Entrega dataset, resultados, rúbrica y recomendación."
    ],
    "quiz": [
      [
        "¿Qué debe fijarse antes de ejecutar la comparación?",
        [
          "Los fallos que se ocultarán",
          "Casos y criterios",
          "El ganador del experimento"
        ],
        1,
        "Reduce sesgo de evaluación."
      ],
      [
        "¿Qué riesgo tiene un LLM usado como juez?",
        [
          "Garantiza siempre imparcialidad",
          "No produce resultados",
          "Puede equivocarse o sesgar la puntuación"
        ],
        2,
        "Su calidad necesita validación."
      ],
      [
        "¿Qué revela un desglose por categoría?",
        [
          "Diferencias ocultas por la media",
          "Elimina todos los errores",
          "Asegura coste cero"
        ],
        0,
        "Permite observar fortalezas y debilidades."
      ],
      [
        "¿Qué hace un oráculo en testing de IA?",
        [
          "Ejecuta herramientas sin permisos",
          "Define referencia o criterio para valorar la salida",
          "Agrupa tokens por longitud"
        ],
        1,
        "Ayuda a distinguir resultados conformes y errores."
      ]
    ]
  },
  "31": {
    "theory": "Regresión significa perder calidad respecto a una referencia bajo condiciones comparables. Los resultados pueden variar entre ejecuciones del mismo modelo; repite casos y guarda versiones. Combina comprobaciones deterministas, rúbricas y revisión humana; mide latencia y coste si dispones de datos reales.",
    "tasks": [
      "Crea una matriz con versión, caso, métrica y resultado.",
      "Define umbrales globales y de fallos críticos.",
      "Automatiza validación de estructura e identifica discrepancias.",
      "Repite casos variables y calcula dispersión descriptiva.",
      "Compara dos versiones y revisa tres diferencias.",
      "Entrega informe de regresión con recomendación y evidencia."
    ],
    "quiz": [
      [
        "¿Qué permite reproducir una comparación?",
        [
          "Cambiar simultáneamente todo",
          "Solo una captura",
          "Guardar versión, prompt, casos y criterios"
        ],
        2,
        "La trazabilidad documenta condiciones."
      ],
      [
        "¿Qué mide latencia?",
        [
          "Tiempo de respuesta o de una operación",
          "Número de caracteres correctos",
          "Precisión factual"
        ],
        0,
        "Es una dimensión de rendimiento."
      ],
      [
        "¿Qué pasa si mejora la media pero aparece un fallo crítico?",
        [
          "Se descarta toda evidencia",
          "Hay que evaluar el fallo crítico antes de recomendar",
          "Se aprueba necesariamente"
        ],
        1,
        "Los riesgos no se reducen a un promedio."
      ],
      [
        "¿Qué puede automatizarse de forma determinista?",
        [
          "Verdad de todas las afirmaciones abiertas",
          "Satisfacción humana completa",
          "Validación de campos JSON requeridos"
        ],
        2,
        "Las reglas exactas pueden comprobarse directamente."
      ]
    ]
  },
  "32": {
    "theory": "Los embeddings representan contenido mediante vectores; modelos diferentes generan espacios distintos. La similitud coseno compara orientaciones y permite priorizar posibles coincidencias semánticas. El tamaño de fragmentos influye en el contexto recuperado; una coincidencia cercana no demuestra factualidad.",
    "tasks": [
      "Elige tres documentos ficticios con identificadores.",
      "Fragmenta cada documento y registra tamaño y posición.",
      "Define cinco consultas parafraseadas y sus fuentes esperadas.",
      "Compara búsqueda literal y semántica real o simulada.",
      "Analiza un resultado relevante que no contiene respuesta.",
      "Entrega tabla de recuperación y criterios de fragmentación."
    ],
    "quiz": [
      [
        "¿Qué representa un embedding?",
        [
          "Un vector asociado a contenido",
          "Un certificado de exactitud",
          "Una respuesta obligatoria"
        ],
        0,
        "Codifica características para comparar."
      ],
      [
        "¿Qué compara similitud coseno?",
        [
          "La cantidad de líneas de código",
          "Orientaciones de vectores",
          "La exactitud factual"
        ],
        1,
        "Permite estimar semejanza en un espacio."
      ],
      [
        "¿Qué riesgo tienen fragmentos demasiado pequeños?",
        [
          "Asegurar todas las respuestas",
          "Impide siempre calcular similitud",
          "Perder contexto necesario"
        ],
        2,
        "Hay un compromiso entre contexto y precisión."
      ],
      [
        "¿Puedes comparar vectores de modelos distintos sin revisar compatibilidad?",
        [
          "No necesariamente",
          "Sí, siempre",
          "Solo si el texto incluye números"
        ],
        0,
        "Los espacios vectoriales pueden diferir."
      ]
    ]
  },
  "33": {
    "theory": "En RAG, el recuperador localiza documentos y el generador responde con ellos. Evalúa por separado recuperación y generación. Recall@k mide cuántos documentos relevantes aparecen en los primeros k, cuando tienes anotaciones completas. Fidelidad comprueba si la respuesta se apoya en el contenido recuperado.",
    "tasks": [
      "Define consultas y documentos relevantes esperados.",
      "Registra top 3 de cada recuperación.",
      "Calcula aciertos de recuperación y analiza documentos omitidos.",
      "Genera o simula respuestas usando solo fragmentos recuperados.",
      "Evalúa fidelidad y abstención apropiada.",
      "Entrega dataset de RAG y dos análisis de fallo separados."
    ],
    "quiz": [
      [
        "¿Qué significa RAG?",
        [
          "Un tipo de GPU",
          "Generación aumentada con recuperación de información",
          "Regresión automática global"
        ],
        1,
        "Combina recuperación de fuentes y generación."
      ],
      [
        "¿Qué mide recall@k con documentos anotados?",
        [
          "Número de tokens generados",
          "Tiempo de respuesta solo",
          "Fracción de documentos relevantes recuperados en los primeros k"
        ],
        2,
        "Aísla calidad del recuperador."
      ],
      [
        "¿Qué evalúa fidelidad de respuesta?",
        [
          "Respaldo de afirmaciones en el contexto recuperado",
          "Solo el formato de JSON",
          "Número total de documentos"
        ],
        0,
        "Detecta afirmaciones no fundamentadas."
      ],
      [
        "¿Qué conviene hacer cuando falta una fuente necesaria?",
        [
          "Cambiar la referencia a posteriori",
          "Reconocer límite y revisar recuperación",
          "Inventar un dato"
        ],
        1,
        "Hay que tratar falta de evidencia."
      ]
    ]
  },
  "34": {
    "theory": "Un LLM puede proponer llamadas a herramientas, pero el código de la aplicación decide qué ejecutar y valida argumentos. Memoria significa almacenar o recuperar contexto, no conocimiento perfecto. Controla permisos, datos obsoletos y tratamiento de errores. Utiliza herramientas ficticias para evaluar acciones.",
    "tasks": [
      "Define una herramienta consultar_progreso con esquema de parámetros.",
      "Crea respuestas simuladas correctas, ausentes y caducadas.",
      "Valida argumentos antes de llamar al adaptador.",
      "Prueba error de servicio y pide aclaración cuando falte curso.",
      "Añade control de permisos y evidencia de ejecución.",
      "Entrega función, contratos, casos y resultados de seguridad básica."
    ],
    "quiz": [
      [
        "¿Quién valida una solicitud de herramienta?",
        [
          "Solo el texto del asistente",
          "El usuario sin registro",
          "La aplicación que ejecuta la llamada"
        ],
        2,
        "La app protege el contrato y permisos."
      ],
      [
        "¿Qué hacer con memoria potencialmente obsoleta?",
        [
          "Comprobar vigencia y recuperar datos actuales cuando proceda",
          "Tratarla como verdad absoluta",
          "Borrarla sin criterio siempre"
        ],
        0,
        "El contexto almacenado puede cambiar."
      ],
      [
        "¿Qué ocurre si el argumento obligatorio no está presente?",
        [
          "Ejecutar otra herramienta al azar",
          "Validar o pedir aclaración",
          "Inventarlo y actuar"
        ],
        1,
        "Una acción debe tener precondiciones válidas."
      ],
      [
        "¿Qué prueba una afirmación del agente de que hizo algo?",
        [
          "Garantía de ejecución",
          "Permiso de acceso",
          "Nada por sí sola; revisa resultado de herramienta o efecto"
        ],
        2,
        "Hace falta evidencia externa."
      ]
    ]
  },
  "35": {
    "theory": "Un flujo con varios componentes puede generar ciclos o respuestas duplicadas. Define límites de pasos, tiempo y coste, y resultados explícitos de error. Una traza registra llamadas, entradas y salidas relevantes sin exponer información sensible. El objetivo es aislar dónde ocurrió un fallo.",
    "tasks": [
      "Dibuja flujo búsqueda, respuesta y verificación.",
      "Define contratos entre sus tres componentes.",
      "Simula resultados correctos, timeout y error de herramienta.",
      "Registra trazas con IDs y duración ficticia.",
      "Provoca un ciclo y deténlo tras el límite fijado.",
      "Entrega diagrama, traza y explicación de límites."
    ],
    "quiz": [
      [
        "¿Qué limita un presupuesto de pasos?",
        [
          "Cantidad de operaciones en un flujo",
          "Longitud exacta de cada palabra",
          "Precisión factual"
        ],
        0,
        "Protege frente a bucles y coste."
      ],
      [
        "¿Qué registra una traza?",
        [
          "Código fuente público siempre",
          "Secuencia de operaciones y resultados relevantes",
          "Solo usuario y contraseña"
        ],
        1,
        "Permite localizar problemas sin compartir secretos."
      ],
      [
        "¿Por qué separar validación y ejecución?",
        [
          "Para dar acceso ilimitado al LLM",
          "Para evitar todos los tests",
          "Aislar responsabilidades y controlar acciones"
        ],
        2,
        "Facilita pruebas por componente."
      ],
      [
        "¿Qué haces si una herramienta agota tiempo?",
        [
          "Registrar fallo y aplicar una política de recuperación limitada",
          "Esperar infinitamente",
          "Marcar éxito"
        ],
        0,
        "Un error debe gestionarse de forma verificable."
      ]
    ]
  },
  "36": {
    "theory": "Una arquitectura mantenible separa dominio, adaptadores y entrada/salida. Un endpoint puede validar el contrato antes de llamar al servicio de evaluación. Define errores y pruebas unitarias del núcleo e integración de adaptadores. Utiliza ejemplos locales antes de depender de una API de pago.",
    "tasks": [
      "Dibuja componentes de AI Testing Lab.",
      "Define POST /evaluar con entrada, salida y errores.",
      "Implementa la evaluación determinista de una respuesta simulada.",
      "Diseña adaptador de modelo intercambiable.",
      "Escribe pruebas del núcleo y de validación del endpoint.",
      "Entrega arquitectura, contrato API, prototipo y tests."
    ],
    "quiz": [
      [
        "¿Qué se beneficia de un adaptador de proveedor?",
        [
          "Entrenamiento automático",
          "Sustitución del modelo sin rehacer el dominio",
          "Eliminación de toda validación"
        ],
        1,
        "El adaptador encapsula las particularidades externas."
      ],
      [
        "¿Qué debe ocurrir ante entrada fuera de contrato?",
        [
          "Resultado inventado",
          "Éxito incondicional",
          "Rechazo con error comprensible"
        ],
        2,
        "Valida antes de ejecutar."
      ],
      [
        "¿Qué comprueba una prueba unitaria del evaluador?",
        [
          "Lógica aislada del evaluador",
          "Disponibilidad real de todos los proveedores",
          "Estado de la red mundial"
        ],
        0,
        "Una prueba unitaria aísla el componente."
      ],
      [
        "¿Qué aporta OpenAPI en una API?",
        [
          "Servicio de GPU",
          "Descripción de operaciones y esquemas",
          "Garantía de todos los datos"
        ],
        1,
        "Documenta contratos de interfaz."
      ]
    ]
  },
  "37": {
    "theory": "Docker construye imágenes a partir de un contexto y ejecuta contenedores a partir de ellas. Fija dependencias, minimiza archivos copiados y configura variables de entorno al ejecutar. Un contenedor puede perder datos al eliminarse si no hay almacenamiento persistente. Comprueba puertos y salud desde una instalación limpia.",
    "tasks": [
      "Identifica archivos y dependencias de tu servicio.",
      "Redacta Dockerfile con base, requisitos y comando.",
      "Construye imagen en local y arranca con puerto explícito.",
      "Comprueba endpoint de salud y una evaluación con datos ficticios.",
      "Simula un error de configuración y documenta solución.",
      "Entrega Dockerfile, pasos de arranque y resultados."
    ],
    "quiz": [
      [
        "¿Qué contiene una imagen?",
        [
          "Una instancia ya en ejecución obligatoria",
          "Solo una URL",
          "Sistema de archivos y configuración necesarios para ejecutar"
        ],
        2,
        "Sirve como base del contenedor."
      ],
      [
        "¿Qué representa un contenedor?",
        [
          "Instancia de ejecución de una imagen",
          "Un commit de Git",
          "Una métrica ML"
        ],
        0,
        "El contenedor ejecuta procesos."
      ],
      [
        "¿Dónde configurar secretos de backend?",
        [
          "En un comentario del Dockerfile",
          "Mediante entorno o gestor de secretos autorizado",
          "En una capa pública de imagen"
        ],
        1,
        "Evita incluir secretos en artefactos distribuidos."
      ],
      [
        "¿Qué comprueba un endpoint de salud?",
        [
          "Todas las funcionalidades sin excepción",
          "La ausencia de fallos futuros",
          "Una condición de disponibilidad definida"
        ],
        2,
        "Tiene un alcance concreto."
      ]
    ]
  },
  "38": {
    "theory": "Observabilidad reúne métricas, logs y trazas para investigar calidad y rendimiento. Media y percentiles aportan perspectivas distintas; registra muestras, unidades y versión. Establece criterios de alerta y reversión incluyendo fallos críticos, coste y latencia. No uses datos sensibles en logs.",
    "tasks": [
      "Define métricas de éxito, latencia y coste hipotético.",
      "Genera 100 ejecuciones simuladas con tiempos en ms.",
      "Calcula media y percentil 95 con método documentado.",
      "Compara dos versiones usando el mismo conjunto de casos.",
      "Propón alerta y criterio de rollback razonado.",
      "Entrega informe de monitorización con métricas y límites."
    ],
    "quiz": [
      [
        "¿Qué es una métrica de calidad?",
        [
          "Medida definida del comportamiento o resultados",
          "Un adorno de interfaz",
          "Una contraseña"
        ],
        0,
        "Debe tener criterio y unidad."
      ],
      [
        "¿Qué indica aproximadamente el percentil 95?",
        [
          "La media aritmética",
          "Valor que no supera la gran mayoría (95 %) de observaciones según método",
          "Mayor valor siempre"
        ],
        1,
        "Describe un punto alto de la distribución."
      ],
      [
        "¿Qué riesgo existe al guardar logs sin revisar?",
        [
          "Ganancia automática de exactitud",
          "Eliminación de trazas",
          "Exposición de datos sensibles"
        ],
        2,
        "Minimiza datos y controla acceso."
      ],
      [
        "¿Qué permite un criterio de rollback?",
        [
          "Decidir cuándo revertir una versión por impacto definido",
          "Aprobar sin pruebas",
          "Cambiar el modelo cada minuto"
        ],
        0,
        "Reduce exposición a una regresión."
      ]
    ]
  },
  "39": {
    "theory": "Un portfolio técnico enseña problemas que resolviste, decisiones, resultados reproducibles y límites. No afirmes experiencia que no puedas explicar. En entrevistas, describe requisitos, diseño de pruebas, fallo observado, diagnóstico y corrección. Adapta tu CV a competencias verificables.",
    "tasks": [
      "Lista proyectos y selecciona tus tres mejores evidencias.",
      "Prepara README con instalación, pruebas y resultados.",
      "Graba o ensaya una demostración de cinco minutos sin ocultar límites.",
      "Practica explicar un test, una función y una evaluación IA sin asistente.",
      "Revisa ofertas y adapta el CV con evidencias honestas.",
      "Entrega portfolio, CV borrador, demo y plan de candidaturas."
    ],
    "quiz": [
      [
        "¿Qué debe demostrar un README técnico?",
        [
          "Un sueldo garantizado",
          "Cómo ejecutar y reproducir resultados",
          "Solo cantidad de líneas"
        ],
        1,
        "Facilita verificar el proyecto."
      ],
      [
        "¿Qué conviene explicar en una entrevista?",
        [
          "Conocimientos inventados",
          "Secretos del empleador",
          "Decisiones, errores y lo que aprendiste"
        ],
        2,
        "La claridad y veracidad respaldan tu competencia."
      ],
      [
        "¿Qué aporta un portfolio de QA e IA?",
        [
          "Evidencia de diseño, ejecución y evaluación",
          "Una acreditación oficial automática",
          "Garantía de contratación"
        ],
        0,
        "Permite mostrar habilidades concretas."
      ],
      [
        "¿Qué es una afirmación profesional verificable?",
        [
          "Soy experto por utilizar un agente",
          "Implementé y probé una suite con evidencia reproducible",
          "Domino todo ML sin pruebas"
        ],
        1,
        "La contribución debe poder explicarse y comprobarse."
      ]
    ]
  }
};

// Se conserva el control original de la guía y la numeración del expediente.
window.BaseIA.guias[5].detail = {
  lab:'qa',
  resource:['ISTQB · Fundamentos de pruebas','https://www.istqb.org/'],
  project:'Ocho casos de notas en dos versiones y un informe reproducible. Usa datos ficticios. El laboratorio funciona desde el móvil.',
  lessons:[
    {
      title:'Agrupa las entradas por comportamiento',
      objectives:['Distinguir tres grupos de longitud y elegir un ejemplo de cada uno.'],
      theory:['El editor admite de 1 a 100 caracteres después de quitar los espacios exteriores. Divide los datos en grupos que deberían comportarse igual. A esto lo llamamos partición de equivalencia.',
      'Una nota vacía y una demasiado larga se rechazan por razones distintas. Comprobar solo la vacía dejaría sin probar la regla del máximo. Usa letras sencillas para aislar la longitud.'],
      example:'«  Pan  » conserva tres letras. «Pan y sal» conserva nueve caracteres porque los espacios interiores cuentan.',
      tasks:['En 15 minutos, clasifica una nota vacía, tres espacios, una x, 20 letras, 100 letras y 101 letras. Predice antes de probar.',
      'Abre el laboratorio QA en Referencia. Entra con los datos de demostración que aparecen en sus requisitos. Prueba un representante por grupo y registra el mensaje y el cambio en la lista.',
      'Sustituye cada representante por otro del mismo grupo cuando sea posible. Explica qué regla dejarías sin comprobar si solo probaras «Hola».'],
      hint:'Cuenta lo que queda tras quitar los espacios de los extremos.',
      answer:'Vacía y tres espacios quedan en cero. Las longitudes 1, 20 y 100 son válidas. 101 supera el máximo. El grupo de longitud cero admite distintas entradas originales.',
      deliverable:'Tres grupos con regla, dato, predicción y observación.'
    },
    {
      title:'Busca el punto exacto donde cambia la regla',
      objectives:['Elegir los vecinos de cada límite y distinguir un máximo incluido de uno excluido.'],
      theory:['En una frontera, cambiar una sola letra puede cambiar el resultado. Para el mínimo 1 compara 0, 1 y 2. Para el máximo 100 compara 99, 100 y 101.',
      'Si una prueba con 99 pasa, todavía desconoces si 100 se acepta. Si 100 pasa, todavía desconoces si 101 se rechaza. Cada vecino responde a una pregunta distinta.'],
      example:'En un cine que admite desde los 12 años, probar solo 13 no detectaría un error que excluyera a quienes tienen exactamente 12.',
      tasks:['Dibuja seis filas en el cuaderno y escribe el resultado esperado para cada longitud sin abrir el laboratorio.',
      'Copia las muestras largas de abajo. Para cero, deja el campo vacío. Para uno y dos usa x y xx. Prueba las seis en Referencia y vacía el campo entre intentos.',
      'Imagina que la regla cambia a menos de 100. Señala la fila cuyo resultado debería cambiar y explica por qué.'],
      hint:'¿Qué diferencia hay entre «hasta 100 inclusive» y «menos de 100»?',
      answer:'Se aceptan 1, 2, 99 y 100. Se rechazan 0 y 101. Con el máximo exclusivo solo cambia 100 entre esas seis filas.',
      deliverable:'Seis filas con longitud, esperado, observado y explicación del cambio de regla.'
    },
    {
      title:'Compara dos versiones con los mismos datos',
      objectives:['Ejecutar ocho casos por versión y localizar una diferencia reproducible.'],
      theory:['El resultado esperado sale del requisito. La versión de referencia también es software y podría equivocarse. Anota tu predicción antes de mirar cualquiera de las dos versiones.',
      'Para aislar el efecto de la versión conserva entrada, sesión iniciada y pasos. Cuenta cuántas notas se añaden en cada intento, aunque ya existan notas iguales.'],
      example:'C03 · xx · espero una nota más · antes 3, después 4 · pasa. Si el mensaje dice «añadida» pero el total sigue en 3, investiga la discrepancia.',
      tasks:['Numera C01 a C06 las longitudes 0, 1, 2, 99, 100 y 101 en ese orden. Añade C07 con tres espacios y C08 con una x entre dos espacios.',
      'Ejecuta la serie en Referencia. Cambia a Con incidencias intencionales, vuelve a entrar y repite. Borra el contenido del campo después de cada rechazo.',
      'Compara las dos columnas con tu predicción. Repite por separado cualquier diferencia y anota los pasos exactos.'],
      hint:'Si un caso falla, repite primero el valor vecino que debería pasar.',
      answer:'En ambos modos deberían aceptarse C02, C03, C04, C05 y C08. En la versión con incidencias C06 se acepta indebidamente. Si observas algo distinto conserva tu evidencia y revisa la longitud copiada.',
      deliverable:'Ocho filas con resultado esperado y dos observaciones por fila. Marca lo que no hayas podido ejecutar.'
    },
    {
      title:'Revisa una propuesta de IA sobre espacios',
      objectives:['Detectar una premisa falsa y diseñar un contraejemplo sin depender de un asistente.'],
      theory:['Una sugerencia puede sonar convincente y contradecir el requisito. Localiza primero la regla que presupone. Después elige una entrada que produzca resultados distintos bajo ambas interpretaciones.',
      'Un campo de texto entrega texto. Escribir null introduce cuatro letras. No demuestra qué haría una función al recibir un valor nulo.'],
      example:'Propuesta ficticia de IA «El editor elimina todos los espacios». Con «a b», conservar el espacio interior da tres caracteres y eliminarlo da dos. Ambas longitudes se aceptan, así que el mensaje por sí solo no distingue las reglas.',
      tasks:['Evalúa otra afirmación ficticia «Una entrada de 102 caracteres siempre falla». Escribe tu predicción y justifícala.',
      'Rodea la muestra de 100 letras con un espacio a cada lado. Compárala en Referencia con 102 letras sin espacios. Comprueba el texto guardado además del mensaje.',
      'Escribe una corrección para la IA y diseña otra prueba que distinga un espacio interior de uno exterior.'],
      hint:'La longitud que importa se mide después del recorte.',
      answer:'Con dos espacios exteriores quedan 100 letras válidas. Con 102 letras quedan 102 y se rechaza. Para probar el interior usa 100 letras e inserta un espacio en medio. Quedan 101.',
      deliverable:'Afirmación, contraejemplo, evidencia y regla corregida.'
    },
    {
      title:'Combina sesión y contenido en una tabla de decisión',
      objectives:['Diferenciar una acción inaccesible de una validación fallida.'],
      theory:['Una tabla de decisión cruza condiciones con acciones esperadas. Aquí importan dos preguntas. ¿Se ve el panel de notas? ¿Es válida la longitud?',
      'Si el panel está oculto, la interfaz no permite enviar una nota. En ese flujo la longitud es irrelevante. Agrupa las dos combinaciones sin sesión en una sola regla.'],
      example:'En una tienda cerrada no puedes llegar a caja. Eso no demuestra que tu tarjeta haya sido rechazada.',
      tasks:['Escribe las cuatro combinaciones de sesión abierta o cerrada y texto válido o inválido. Predice qué podrás observar.',
      'En el laboratorio cierra la sesión de demostración. Registra qué controles ves. Vuelve a entrar y compara una x con tres espacios.',
      'Reduce las cuatro filas a tres reglas. Justifica por qué una fila sin acceso al formulario no prueba la validación del texto.'],
      hint:'Marca con un guion la condición que no cambia la acción.',
      answer:'Sin sesión se ve el acceso y no se puede enviar la nota. Con sesión y texto válido se añade una nota. Con sesión y texto inválido aparece un error y el total no cambia.',
      deliverable:'Tabla reducida de tres reglas y una limitación de lo comprobado desde la interfaz.'
    },
    {
      title:'Convierte tus pruebas en una entrega de portfolio',
      objectives:['Escribir un informe que otra persona pueda repetir y justificar una decisión de entrega.'],
      theory:['Separa los datos observados de las posibles causas. Puedes demostrar que se guardó una nota fuera del límite sin conocer el código que produjo ese resultado.',
      'Distingue casos diseñados de ejecuciones. Ocho casos repetidos en dos versiones son dieciséis ejecuciones previstas. Un caso sin ejecutar queda pendiente y no cuenta como aprobado.'],
      example:'Plantilla · versión y navegador → estado inicial → dato exacto → pasos → esperado → observado → evidencia → impacto. Evita incluir correos reales o capturas con información personal.',
      tasks:['Recupera las ocho filas del día 3. Cuenta por versión cuántas pasan, fallan o quedan pendientes. Comprueba que cada suma da ocho.',
      'Elige una discrepancia y escribe el informe. Intenta reproducirla siguiendo únicamente tu texto. Si no encuentras diferencias, documenta lo probado sin inventar un fallo.',
      'Propón una prueba para confirmar la corrección y otra para comprobar que una entrada válida sigue funcionando. Termina con el control semanal.'],
      hint:'Un buen título identifica la acción, la condición y el efecto visible.',
      answer:'Si reprodujiste el fallo del máximo, comprueba que 101 se rechaza tras corregirlo y que 100 sigue aceptándose. No des por corregida una versión que todavía no has probado.',
      deliverable:'Ocho casos, resumen por versión, informe con evidencia y recomendación razonada para el portfolio.'
    }
  ]
};

// Cada taller usa el mismo formulario de demostración y el control de su guía.
function tallerNotas(project, sesiones) {
  return {
    lab:'qa', resource:['ISTQB · Fundamentos de pruebas','https://www.istqb.org/'], project,
    lessons:sesiones.map(([title,objective,theory,example,tasks,hint,answer,deliverable])=>({
      title,objectives:[objective],theory,example,tasks,hint,answer,deliverable
    }))
  };
}
window.BaseIA.guias[6].detail=tallerNotas(
  'Prepara una misión, un registro de sesión y un informe reproducible. Usa solo las notas ficticias que crees para este ejercicio.',[
  ['Define una misión de exploración',
   'Delimitar una pregunta que puedas investigar desde el móvil en 20 minutos.',
   ['En una prueba exploratoria decides el siguiente paso a partir de lo que acabas de observar. La misión fija el objetivo, los datos, el tiempo y lo que queda fuera.',
    'El laboratorio permite crear, recargar y eliminar notas. La edición de una nota guardada queda fuera del alcance. Usa el acceso de demostración indicado en el propio laboratorio.'],
   'Misión: averiguar si al borrar una de dos notas parecidas se conserva la otra después de recargar. Reservo cinco minutos para documentar el estado final.',
   ['Escribe qué daño quieres detectar y qué evidencia lo demostraría.','En Referencia dedica 20 minutos a crear dos notas distintas, eliminar una y comprobar qué queda. Tras recargar vuelve a entrar si se muestra el acceso.','Reserva diez minutos para resumir la sesión. Cambia el orden de borrado con un par nuevo y explica qué aprendes.'],
   'Elige dos textos que solo difieran en el último carácter.',
   'Con QA-A y QA-B, al eliminar QA-A debería permanecer QA-B. Si solo cuentas filas podrías pasar por alto que se borró la equivocada.',
   'Una misión con alcance, duración, datos, riesgo y una pregunta pendiente.'],
  ['Registra cambios de estado',
   'Crear una bitácora que permita reconstruir una sesión sin grabar la pantalla.',
   ['El estado inicial incluye la versión elegida y las notas presentes. En este laboratorio cambiar de versión cierra la sesión de demostración y las notas pueden seguir en el navegador.',
    'Anota la hora aproximada, la acción, el resultado y la próxima pregunta. Distingue lo que has visto de lo que aún quieres comprobar.'],
   '10:05 · Referencia · guardo QA-12 · aparece una fila nueva · ¿seguirá después de recargar?',
   ['Anota dispositivo, navegador, versión del laboratorio y cantidad inicial de notas. Evita información personal.','Crea QA-12 con un sufijo único, cierra la sesión de práctica, vuelve a entrar y después recarga. Registra cada transición.','Repite con otro sufijo y compara los resultados. Elimina solo tus dos notas de prueba.'],
   'Si ves el formulario de acceso, aún no has observado la lista.',
   'Volver a ver la nota tras iniciar sesión y verla tras recargar son dos comprobaciones distintas. Ninguna demuestra sincronización con otro móvil.',
   'Bitácora de al menos cinco acciones con estado inicial y final.'],
  ['Investiga una diferencia entre versiones',
   'Repetir un caso controlado y expresar la frecuencia observada.',
   ['Mantén constantes los datos y los pasos mientras cambias la versión. Una nota válida tiene entre 1 y 100 caracteres después del recorte.',
    'Registra cada intento. Un resultado de 2 de 3 describe esa sesión y esas condiciones. No permite estimar cuántos usuarios se verán afectados.'],
   'Si una nota de 101 letras aparece en la lista, la versión incumple el máximo aunque muestre un mensaje de éxito.',
   ['Copia la muestra de 101 letras. Antes de probar, predice qué debería pasar y prepara dos columnas, una por versión.','Haz tres intentos por versión. Vacía el campo antes de pegar, entra de nuevo al cambiar de modo y comprueba la lista. Retira cada nota de prueba añadida antes de repetir.','Prueba 100 letras como comparación. Si una ejecución se interrumpe, regístrala por separado.'],
   'Comprueba que no haya quedado texto del intento anterior.',
   'Referencia debería rechazar 101 y aceptar 100. Con incidencias intencionales admite 101 por error. Usa tus cifras reales y explica cualquier diferencia.',
   'Dos recuentos de fallos sobre intentos completados y el resultado del caso de 100 letras.'],
  ['Revisa un informe escrito por IA',
   'Separar evidencia, hipótesis y datos que faltan.',
   ['Un título útil indica la acción, la condición y el efecto. El cuerpo identifica la versión, el entorno, el requisito y los pasos. Una causa técnica requiere evidencia adicional.',
    'Puedes revisar la siguiente respuesta ficticia sin cuenta ni servicio externo. Conserva tu registro original para contrastarla.'],
   'Borrador de IA: «La base de datos está rota. A todos los usuarios se les guardan notas demasiado largas. Hay que cambiar el servidor».',
   ['Señala las afirmaciones que no se pueden deducir del día 3.','Reescribe el informe con la longitud exacta, el modo, el esperado, el observado y tu frecuencia. Si no ejecutaste la prueba, marca el informe como simulación.','Sigue tu propio texto desde el formulario inicial. Añade cualquier paso que hayas tenido que adivinar.'],
   '¿Basta con mirar la pantalla para saber dónde está la causa?',
   'El borrador inventa la causa, el alcance y la solución. Un título verificable, si lo reprodujiste, sería «Con incidencias intencionales permite guardar una nota de 101 letras».',
   'Borrador corregido y dos afirmaciones descartadas con su motivo.'],
  ['Reduce los pasos para reproducir',
   'Identificar qué acciones son necesarias para que aparezca una discrepancia.',
   ['Quita una acción cada vez y repite desde el mismo estado. Si el resultado cambia, vuelve a incluirla y comprueba la diferencia.',
    'Una precondición permite abreviar el informe, pero debe explicar cómo llegar al estado necesario. Conserva la versión y los datos exactos.'],
   'Secuencia inicial: entrar, crear una nota corta, borrarla, intentar guardar 101 letras y recargar. Si investigas la aceptación inmediata, la recarga comprueba otra cosa.',
   ['Repite la secuencia de ejemplo en el modo con incidencias.','Retira la recarga. Después elimina el par de pasos de crear y borrar la nota corta. Compara los resultados y conserva las evidencias.','En Referencia repite la secuencia mínima con idénticos datos. Describe qué observación haría falta para investigar persistencia.'],
   'Define primero el instante en que consideras observado el fallo.',
   'Para la aceptación basta con tener abierto el panel correcto, pegar 101 letras, guardar y comprobar si aparece una fila. La persistencia requiere además recargar y volver al panel.',
   'Dos secuencias, larga y reducida, con una justificación por cada paso retirado.'],
  ['Entrega una incidencia defendible',
   'Distinguir gravedad de prioridad y justificar una recomendación.',
   ['La gravedad describe el daño. La prioridad indica cuándo conviene resolverlo según exposición, alternativas y contexto. Son decisiones relacionadas que pueden diferir.',
    'Un informe puede incluir una hipótesis si está claramente señalada. Evita datos privados y diferencia la práctica con errores intencionales de un fallo del campus.'],
   'Caso ficticio: perder notas guardadas afecta al trabajo del alumno. Una falta ortográfica puede tener impacto menor y aun así requerir atención inmediata antes de una presentación.',
   ['Reúne tu misión, bitácora, datos de prueba y pasos mínimos.','Redacta el informe con esperado, observado, frecuencia, gravedad y prioridad. Si no hubo discrepancia documenta el alcance cubierto y deja el ejemplo como simulación.','Comprueba si alguien podría repetirlo desde otro teléfono. Añade un criterio de cierre y realiza el control.'],
   'Distingue el daño demostrado del que solo sería posible en otro sistema.',
   'Aceptar 101 letras rompe una regla. No has demostrado pérdida de datos. Para cerrar la incidencia exigirías rechazar 101 y conservar el comportamiento válido de 100.',
   'Informe para portfolio con evidencia ficticia identificada, limitaciones y criterio de cierre.']
]);
window.BaseIA.guias[7].detail=tallerNotas(
  'Convierte 15 casos, un informe de incidencia y una decisión de entrega en un proyecto de QA manual. Puedes hacerlo desde el móvil sin una cuenta real.',[
  ['Selecciona tres pruebas de humo',
   'Determinar si merece la pena continuar una ronda de pruebas.',
   ['Una prueba de humo, o smoke, cubre rápidamente las funciones imprescindibles. Si falla el acceso de demostración, las pruebas que necesitan el panel quedan bloqueadas hasta resolverlo.',
    'Un resultado positivo permite seguir probando. Todavía quedan riesgos en los límites, la persistencia y el borrado.'],
   'Al abrir una tienda comprobarías que la puerta abre y la caja funciona antes de revisar todos los descuentos.',
   ['En Referencia prepara tres casos. A01: entrar con los datos de demostración. S01: guardar una nota con un identificador único. S02: recargar, volver a entrar y localizarla.','Escribe el esperado antes de ejecutar. Dedica 15 minutos a probar los tres y anota qué evidencia te permite continuar.','Imagina que A01 falla. Clasifica los otros dos y explica qué información faltaría para ejecutarlos.'],
   'Un caso que no pudiste iniciar no tiene resultado observado.',
   'A01 debe abrir el panel, S01 añadir una fila y S02 conservar el texto. Si A01 impide acceder, S01 y S02 quedan bloqueados. No registres tres fallos.',
   'Tres casos con precondiciones, esperado, observado y decisión de continuar.'],
  ['Construye un plan de 15 casos',
   'Organizar los casos por riesgo y vincular cada uno a una regla.',
   ['Reutiliza los ocho casos de la semana 6. C01 a C06 corresponden a 0, 1, 2, 99, 100 y 101 letras. C07 son tres espacios y C08 es una x rodeada de espacios.',
    'Añade A01, S01 y S02 del día 1. Completa con A02, cerrar sesión y volver al formulario. A03, entrar de nuevo con los datos de demostración. B01, borrar solo una de dos notas ficticias. B02, comprobar tras recargar que la eliminada sigue ausente y la otra se conserva.'],
   'B01 · riesgo de borrar la nota equivocada · existen QA-A y QA-B · eliminar QA-A · queda QA-B y desaparece QA-A.',
   ['Numera las 15 filas en el cuaderno y anota versión, requisito, dato, pasos y esperado.','Señala qué casos dependen de otros y qué datos necesitas volver a preparar. Elige tres riesgos que justifiquen el orden.','Asigna impacto alto, medio o bajo con una razón concreta. Marca las tres pruebas de humo sin duplicar filas.'],
   'Cuenta por familias. A son acciones de sesión, S comprueba guardado, C valida contenido y B cubre borrado.',
   '3 de sesión + 2 de guardado + 8 de contenido + 2 de borrado = 15. B02 necesita una eliminación previa. Si B01 falla, comprueba el estado antes de seguir.',
   'Plan de 15 casos con identificadores únicos y dependencias.'],
  ['Confirma un arreglo y busca regresiones',
   'Distinguir la prueba del fallo original de las que protegen funciones relacionadas.',
   ['Simula una entrega. Toma el modo Con incidencias intencionales como versión anterior y Referencia como candidata. Son modos de práctica, no dos publicaciones reales.',
    'La confirmación repite el caso que fallaba. La regresión revisa comportamientos que funcionaban y podrían haber cambiado. Anota cualquier diferencia en los datos iniciales.'],
   'Si se corrige el máximo de longitud, rechazar 101 confirma el arreglo. Aceptar 100 comprueba que el cambio no excluyó un valor permitido.',
   ['Reproduce C06 con 101 letras en el modo con incidencias. Registra el resultado y elimina únicamente la nota que acabas de crear si se añadió.','Cambia a Referencia, vuelve a entrar y ejecuta el smoke. Si puedes seguir, repite C06 y después C05 y C08.','Completa las filas restantes del plan en Referencia. Reutiliza las ya ejecutadas en esta ronda. Marca pendientes las que no hayas podido terminar.'],
   'Diferencia el intento en la versión anterior de los 15 resultados de la candidata.',
   'Para confirmar necesitas comparar el mismo caso C06 en ambos modos. C05 protege el límite permitido y C08 el recorte. Un fallo en la versión anterior no cuenta como fallo de la candidata.',
   'Resultados de la candidata separados de la evidencia de reproducción anterior.'],
  ['Revisa cobertura con una propuesta de IA',
   'Detectar qué riesgo se pierde al quitar una prueba aparentemente repetida.',
   ['Dos casos con el mismo resultado esperado pueden cubrir reglas diferentes. Una revisión de cobertura relaciona cada caso con el error que podría detectar.',
    'La aceptación parte de una necesidad de la persona que usa la aplicación. Por ejemplo, poder retomar una nota al día siguiente exige algo más que un mensaje de éxito.'],
   'Sugerencia ficticia de IA: «Elimina C07 porque C01 también rechaza la nota. Elimina S02 porque S01 ya muestra el texto».',
   ['Escribe una razón a favor y otra en contra de cada eliminación.','Imagina que se comprueba la longitud antes de recortar y que las notas solo viven mientras la página está abierta. Predice qué pruebas detectarían cada problema.','Redacta un criterio Dado, Cuando, Entonces para volver a consultar una nota. Vincúlalo con una fila y explica qué parte de la necesidad queda sin probar.'],
   'Pregúntate si la misma implementación defectuosa podría pasar un caso y fallar el otro.',
   'C01 puede pasar aunque tres espacios se acepten. S01 puede pasar aunque la nota desaparezca al recargar. S02 demuestra persistencia inmediata en el mismo navegador, no conservación indefinida.',
   'Dos decisiones sobre cobertura y un criterio de aceptación verificable.'],
  ['Decide si recomendarías publicar',
   'Justificar una decisión cuando el porcentaje de aprobados oculta un riesgo importante.',
   ['Usa cuatro estados excluyentes. Pasa y falla requieren ejecución. Bloqueado implica un obstáculo concreto. Pendiente significa que aún no se ha probado.',
    'Antes de revisar las cifras define una condición de salida. Para este ejercicio exige que las tres pruebas de humo pasen y que no haya pérdida de notas ni riesgos críticos sin evaluar.'],
   'Simulación independiente de tus resultados: de 15 casos, 12 pasan, B01 falla porque elimina ambas notas, B02 queda bloqueado y C03 queda pendiente.',
   ['Calcula cuántos casos se ejecutaron y qué proporción pasó entre los ejecutados.','Decide si publicarías la simulación. Indica el daño, una acción correctiva y qué repetirías después.','Aplica el mismo criterio a tus propios resultados del día 3. Mantén separadas las dos decisiones.'],
   'Los casos bloqueados y pendientes cuentan en el plan, pero no en el denominador de casos ejecutados.',
   'Se ejecutaron 13 de 15 y pasaron 12 de 13, aproximadamente el 92 %. La pérdida de la otra nota basta para frenar la entrega. Repite B01, B02 y los flujos esenciales tras corregirla.',
   'Decisión para la simulación y recomendación independiente para tu ronda, con riesgos pendientes.'],
  ['Presenta tu primer proyecto de QA manual',
   'Preparar una entrega que otra persona pueda revisar y repetir.',
   ['Ordena el trabajo por preguntas. ¿Qué versión probaste? ¿Qué querías proteger? ¿Qué ocurrió? ¿Qué queda por comprobar? Una conclusión debe remitir a los casos que la respaldan.',
    'Usa solo datos ficticios. El cuaderno es local. Prepara una selección de evidencias para el portfolio y conserva en privado la copia completa del expediente.'],
   'Modelo: «En Referencia comprobé el límite con C05 y C06. No evalué la persistencia en otro navegador. Mi recomendación se limita al entorno indicado». Adáptalo a lo que realmente hiciste.',
   ['Reúne el plan de 15 casos, el informe de la semana 7 y la comparación entre modos. Comprueba que cada resultado indica su versión.','Escribe un resumen de cinco líneas con alcance, recuento por estado, evidencia clave, riesgo pendiente y decisión. Repite un caso usando únicamente tus instrucciones.','Autoevalúa el proyecto con cuatro preguntas. ¿Suman 15 los estados? ¿Cada fallo tiene evidencia? ¿Se distinguen simulaciones y observaciones? ¿Tu decisión cita un criterio? Corrige las lagunas y realiza el control.'],
   'Puedes entregar un informe honesto con casos pendientes. Explica qué impidió ejecutarlos y qué probarías después.',
   'Tu entrega es reproducible si alguien puede reconstruir los datos, repetir el caso y entender la decisión sin preguntarte qué versión usaste. El control de conocimientos no califica automáticamente el portfolio.',
   'Dossier de QA manual con plan, informe, evidencias seleccionadas y recomendación de entrega.']
]);

window.BaseIA.guias[4].detail=tallerNotas(
  'Entrega cinco criterios de aceptación, una tabla de riesgos y tres casos priorizados. Usa el laboratorio de notas con datos ficticios desde el móvil.',[
  ['Del requisito a la pregunta',
   'Separar lo que necesita una persona de lo que falta por decidir.',
   ['Una historia de usuario explica quién quiere hacer algo y para qué. Un criterio de aceptación indica qué resultado observable permitiría dar esa necesidad por satisfecha.',
    'Un supuesto es una respuesta provisional. Si el requisito dice «guardar sin demora», pregunta cuándo empieza la medición, qué señal la termina y cuánto tiempo se admite. Evita inventar un plazo para declarar un fallo.'],
   'Como estudiante quiero recuperar mi nota al volver a abrir la página para poder retomar el estudio. Ver «Nota añadida» solo demuestra que apareció un mensaje.',
   ['En 15 minutos revisa estas frases: guardar rápido, rechazar notas vacías, conservar notas al recargar, eliminar fácilmente y permitir editar. Anota una pregunta por frase.',
    'Abre los requisitos del laboratorio QA. Para cada frase copia la regla que la respalda o marca «sin confirmar». Usa únicamente el acceso de demostración.',
    'Transforma dos frases en condiciones medibles y explica qué observarías. Si propones un tiempo, identifícalo como propuesta.'],
   'Busca verbos que puedas observar y adjetivos que cada persona interpretaría de manera distinta.',
   'La lista debe conservar la nota al recargar en el mismo navegador. El formulario permite eliminar, pero «fácilmente» carece de medida. La edición y un plazo concreto de guardado quedan sin confirmar.',
   'Cinco preguntas, su estado y dos criterios provisionales.'],
  ['Escribe criterios que se puedan probar',
   'Describir el estado inicial, una acción y el resultado esperado.',
   ['Dado sitúa la prueba, Cuando identifica la acción y Entonces describe el resultado observable. Incluye datos concretos para que otra persona pueda repetirla.',
    'Divide el guardado y la persistencia en dos comprobaciones. Si la primera falla, puede que falten los datos necesarios para ejecutar la segunda.'],
   'Dado el panel abierto sin ninguna nota QA-51, cuando guardo QA-51 una vez, entonces la lista contiene exactamente una fila nueva con ese texto.',
   ['Redacta C1 para guardar una letra y C2 para volver a ver esa nota al recargar. Indica qué hacer si vuelve a aparecer el formulario de acceso.',
    'Escribe C3 para rechazar tres espacios, C4 para conservar el texto interior de «  a b  » y C5 para eliminar QA-A sin borrar QA-B.',
    'En Referencia ensaya C1 y C2. Añade aparte una idea de edición como propuesta y explica por qué no la evaluarías todavía.'],
   'Un mensaje de éxito y el contenido de la lista son dos evidencias distintas.',
   'En C2, vuelve a entrar si hace falta y localiza la misma nota en ese navegador. En C3 debe aparecer un error y no crecer la lista. En C4 debe quedar «a b».',
   'Cinco criterios numerados con sus datos y una propuesta claramente separada.'],
  ['Decide qué probar primero',
   'Ordenar pruebas por daño potencial y probabilidad estimada.',
   ['El impacto describe el daño si algo falla. La probabilidad estima lo fácil que sería que ocurriera. Sin datos históricos puedes marcarla como desconocida y explicar qué evidencia pedirías.',
    'Haz una tabla con riesgo, criterio, impacto, probabilidad y motivo. Elige un orden que respete las dependencias entre pruebas.'],
   'Si al borrar una nota desaparecen todas, el impacto sería alto. Que todavía no lo hayas visto no basta para afirmar que sea improbable.',
   ['Escribe tres riesgos: perder una nota al recargar, borrar otra por equivocación y aceptar una entrada vacía. Vincúlalos con C2, C5 y C3.',
    'Supón que solo quedan diez minutos. Elige dos comprobaciones y detalla cómo prepararías sus datos antes de empezar.',
    'Cronometra diez minutos en Referencia. Anota lo observado, qué quedó pendiente y cómo cambiaría tu orden si hubiera avisos recientes de borrados incorrectos.'],
   'Una prueba de borrado necesita dos notas identificables. Cuenta el tiempo de prepararlas.',
   'Un orden defendible es crear dos notas, recargar y luego borrar una. Compruebas persistencia y borrado con los mismos datos. La entrada vacía queda pendiente. Justifica otro orden si tienes otra evidencia.',
   'Tres filas de riesgo, dos prioridades y una limitación.'],
  ['Contrasta los consejos de una IA',
   'Detectar condiciones inventadas y convertir una sugerencia útil en una prueba.',
   ['Una IA puede mezclar buenas ideas de producto con requisitos acordados. Antes de aceptar una sugerencia busca la regla y piensa qué resultado la refutaría.',
    'Practica con las propuestas ficticias de abajo. No necesitas cuenta ni compartir tus notas con otro servicio.'],
   'La IA sugiere exigir que se guarde sin conexión, conservar espacios interiores y rechazar la contraseña de demostración por tener menos de doce caracteres.',
   ['Clasifica las tres propuestas como respaldada, sin confirmar o contradictoria. Justifica cada decisión con el texto del laboratorio.',
    'Prueba «  a b  » en Referencia y compara el contenido de la fila con C4. Registra el resultado sin copiar datos privados.',
    'Reescribe la propuesta sobre trabajo sin conexión como pregunta para el equipo. Distingue guardar sin red de abrir por primera vez la página sin red.'],
   'Guardar en este navegador no garantiza que la aplicación pueda abrirse sin conexión.',
   'El recorte solo afecta a los extremos. El uso sin conexión necesita aclaración. Rechazar el acceso de demostración indicado contradiría la regla que permite entrar con él.',
   'Tres veredictos razonados y un caso con resultado observado.'],
  ['Reproduce un resultado sin ayuda',
   'Convertir un criterio en pasos que otra persona pueda repetir.',
   ['Un caso incluye identificador, criterio, versión, estado inicial, dato, pasos y esperado. Escribe el observado después de probar. Marca como pendiente cualquier paso que no ejecutes.',
    'Cambia un único dato entre intentos. Si cambias la versión y el texto juntos, no sabrás cuál explica la diferencia.'],
   'Con « x » quedan una letra y ningún espacio exterior. Con tres espacios no queda ninguna letra. Escribe tus predicciones antes de abrir el panel.',
   ['Sin mirar el día 2, reconstruye C3 y escribe dos casos para las entradas del ejemplo. Anota la cantidad inicial de filas.',
    'Ejecuta ambos en Referencia. Vacía el campo entre intentos y comprueba tanto el mensaje como la cantidad de notas. Elimina solo la que acabas de crear.',
    'Redacta un tercer caso para C5. Repite desde cero siguiendo solo tus instrucciones y apunta cualquier aclaración que hayas necesitado.'],
   'Para C5 utiliza dos textos distintos y busca ambos después de eliminar uno.',
   'Una x entre espacios debe añadir una fila con x. Tres espacios deben dejar el total igual. Para C5 contar filas no basta, hay que comprobar cuál permanece.',
   'Tres casos reproducibles con esperado, observado, estado y prioridad.'],
  ['Defiende una decisión de calidad',
   'Relacionar requisitos, riesgos y evidencia para recomendar el siguiente paso.',
   ['La trazabilidad permite seguir una decisión desde la necesidad hasta la prueba que la respalda. Usa los identificadores de tus criterios y casos para evitar repetir páginas de texto.',
    'Una prueba superada respalda las condiciones que ejecutaste. Las funciones propuestas, las comprobaciones pendientes y los resultados observados deben distinguirse en el informe.'],
   'Ejemplo simulado: «C5 · riesgo de eliminar otra nota · caso P03 · QA-B permaneció al borrar QA-A en Referencia. Falta repetir tras recargar».',
   ['Reúne tus cinco criterios, los tres riesgos y los tres casos. Marca los criterios que todavía no tienen un caso asociado.',
    'Prepara un resumen de cinco líneas con versión, alcance, evidencia, riesgo pendiente y recomendación. Decide qué comprobarías si tuvieras diez minutos más.',
    'Comprueba que cada resultado se basa en una observación. Identifica qué parte del informe podrías enseñar sin datos privados y completa el control semanal.'],
   'Si dos criterios siguen sin prueba, nómbralos en la conclusión.',
   'Un informe útil permite localizar el caso que justifica cada conclusión. Si solo probaste en Referencia, limita la recomendación a ese modo. Conserva los pendientes para la siguiente ronda.',
   'Dossier de requisitos y riesgos con cinco criterios, tres riesgos, tres casos y una decisión justificada.']
]);
