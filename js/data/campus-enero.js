window.BaseIA.enero = [
{
  goal: 'Diseñar pruebas manuales y comunicar resultados con evidencias.',
  project: '10 casos de acceso y notas del laboratorio y 2 informes de incidencias reproducibles.',
  resource: ['ISTQB · Certified Tester Foundation Level','https://www.istqb.org/certifications/certified-tester-foundation-level'],
  lab: 'qa',
  lessons: [
    {
      title:'Qué hace un QA',
      objectives:['Distinguir QA, testing y defecto.','Separar hechos observados de suposiciones.'],
      theory:[
        'QA (Quality Assurance) busca mejorar el proceso para prevenir problemas de calidad. Testing es una actividad que investiga el comportamiento del software y aporta información acerca de riesgos. Una prueba puede descubrir un defecto, pero que todas las pruebas pasen no demuestra ausencia de errores.',
        'Un requisito describe una necesidad acordada. El resultado esperado debe salir del requisito, de un criterio de aceptación o de otra fuente fiable. Si falta información, registra la duda y acuerda el criterio con el equipo.',
        'Ejemplo en tu trabajo: antes de pedir a Claude que pruebe un inicio de sesión, especifica los datos permitidos, qué debería pasar y qué evidencia demuestra que se ha iniciado sesión. Un clic correcto no equivale por sí solo a una prueba pasada.'
      ],
      example:'Requisito: una contraseña incorrecta no concede acceso. Observado: aparece el mensaje «Datos incorrectos» y no se muestra el panel. Resultado: pasa este caso. Alcance: no demuestra que todos los mecanismos de autenticación sean seguros.',
      tasks:["Abre el laboratorio en otra pestaña. Selecciona Referencia y lee los requisitos. Antes de pulsar Entrar, escribe qué debería pasar con los datos correctos y con una contraseña equivocada.", "Caso A1. Usa alumno@demo.test y Practica123. Pulsa Entrar. Anota qué pantalla ves y cierra la sesión si aparece el panel.", "Caso A2. Repite con el mismo correo y Error123. Copia el mensaje y apunta si ves el panel. Un rechazo previsto cuenta como prueba superada.", "Vuelve al cuaderno. Explica qué aclararías antes de probar (QA), qué comprobaste (testing) y qué daño causaría aceptar una contraseña errónea (riesgo)."],
      deliverable:"Dos fichas de acceso y una reflexión. En cada ficha compara tu predicción con lo que viste.",
      worksheet:["A1 · Esperaba / vi / pasa o falla y por qué", "A2 · Esperaba / mensaje y panel / veredicto", "QA / testing / riesgo"],
      review:"¿Podría otra persona distinguir lo que predijiste de lo que realmente observaste?",
      hint:'Un resultado esperado se define antes de ejecutar. Si no sabes qué debería ocurrir, escribe una pregunta al responsable del producto.'
    },
    {
      title:'Casos positivos, negativos y límites',
      objectives:['Escribir casos reproducibles.','Diseñar particiones y valores límite.'],
      theory:[
        'Un caso de prueba debe poder ser repetido por otra persona. Escribe un identificador, precondiciones, datos, acciones y resultado esperado. El resultado observado se registra tras ejecutar.',
        'Las particiones de equivalencia agrupan entradas que deberían comportarse de forma parecida. Con una contraseña de mínimo 8 caracteres puedes separar longitud inferior a 8 y longitud válida. Los valores límite 7, 8 y 9 ayudan a encontrar errores de comparación.',
        'Una prueba positiva busca un uso válido; una negativa permite comprobar el tratamiento de datos inválidos. En ambos casos un test pasa cuando coincide el resultado con el criterio, incluso si el comportamiento esperado es mostrar un error.'
      ],
      example:'Ejemplo de ficha en otra aplicación: C1 | cesta vacía | añadir un libro | esperaba 1 artículo | vi 1 | pasa | alta porque impide comprar si falla.',
      tasks:["Recupera A1 y A2 del día 1. Añade A3 correo desconocido, A4 correo vacío, A5 contraseña vacía y A6 cerrar sesión tras entrar. Cambia solo el dato indicado respecto a A1.", "Para N1 a N4 entra con A1. Diseña cuatro intentos de Guardar nota con 0, 1, 100 y 101 letras. Usa el campo vacío, una x y las muestras de abajo. Escribe qué debería ocurrir antes de probar.", "En Referencia ejecuta A3, A4, A5, A6 y las cuatro pruebas de notas. Anota el mensaje o el cambio visible. Si no puedes ejecutar algo, escribe «bloqueado» y el motivo.", "Ordena los diez casos por prioridad alta, media o baja. Justifica cada decisión por el daño posible y la frecuencia que supones."],
      deliverable:"Diez fichas en el cuaderno de hoy. Usa A1–A6 para acceso y N1–N4 para notas.",
      worksheet:['A1','A2','A3','A4','A5','A6','N1','N2','N3','N4'].map(id=>id+' · datos / acción / esperado / observado / estado / prioridad y motivo'),
      review:"¿Hay seis casos de acceso y cuatro de notas? ¿Has distinguido un rechazo correcto de un fallo?",
      hint:'Una contraseña incorrecta que se rechaza correctamente es un caso pasado. Una entrada válida que se rechaza es un posible defecto.'
    },
    {
      title:'Informes de bugs',
      objectives:['Reconocer un defecto reproducible.','Distinguir gravedad y prioridad.'],
      theory:[
        'Un informe útil permite reproducir un problema y tomar una decisión. Incluye un título concreto, entorno, versión, pasos numerados, resultado esperado, resultado observado y evidencia. Evita atribuir causas técnicas sin comprobarlas.',
        'Gravedad (severity) describe el impacto del defecto. Prioridad (priority) expresa la urgencia de corregirlo según el negocio. Un texto mal alineado puede tener prioridad alta en una campaña próxima y gravedad baja.',
        'No todos los comportamientos inesperados son errores confirmados. Si el requisito es ambiguo, registra una observación o pregunta. Si no logras repetir el fallo, indica las condiciones y la frecuencia.'
      ],
      example:'BUG-01 · Acceso con contraseña incorrecta. Entorno: laboratorio local, modo con incidencias. Pasos: introducir datos de prueba, usar contraseña incorrecta y pulsar Entrar. Esperado: rechazo. Observado: el panel aparece. Impacto: acceso indebido en la simulación.',
      tasks:["Selecciona Con incidencias intencionales. Ejecuta A2 con Error123. Anota si el panel aparece. Cierra sesión si es necesario.", "Entra con A1 y repite N4 con la muestra de 101 letras. Comprueba si se añade una nota nueva. Cuenta las notas antes y después.", "Cambia a Referencia. Repite ambas pruebas con los mismos datos. Al cambiar de versión volverás al formulario. Registra las diferencias.", "Escribe un informe por cada incumplimiento reproducido. Si no se reproduce, documenta tu observación y revisa la versión y los datos."],
      deliverable:"Dos informes comparando las mismas entradas en ambas versiones. Incluye una evidencia textual por informe.",
      worksheet:['A2','N4'].flatMap(id=>['título y navegador','pasos numerados y esperado','observado en cada versión y evidencia','gravedad y prioridad razonadas'].map(field=>id+' · '+field)),
      review:"¿Puede un compañero repetir cada prueba sin preguntarte qué datos usaste?",
      hint:'Describe «el panel aparece» en lugar de «el servidor tiene un bug». En este laboratorio los fallos son intencionales y los datos son ficticios.'
    },
    {
      title:'Smoke, regresión y confirmación',
      objectives:['Elegir el tipo de prueba adecuado.','Preparar una pequeña suite de regresión.'],
      theory:[
        'El smoke test verifica rápidamente las funciones imprescindibles para decidir si merece la pena seguir probando una versión. Una suite de regresión comprueba que un cambio no ha dañado funciones existentes.',
        'Una prueba de confirmación repite el caso que fallaba antes para verificar su corrección. La regresión revisa otras funciones relacionadas. Si se corrige la validación del acceso, interesa revisar también entradas válidas, cierre de sesión y mensajes de error.',
        'Una suite basada en riesgos prioriza primero fallos de mayor impacto como pérdida de datos, permisos o flujos críticos. Repetir pruebas sin criterio suele consumir tiempo y dejar huecos.'
      ],
      example:'Release: corrección del acceso. Smoke: entrar y salir. Confirmación: reproducir el fallo anterior. Regresión: probar datos inválidos, campos vacíos, sesión cerrada y navegación.',
      tasks:["Abre tus diez casos del día 2. Reserva A2 y N4 para confirmar los dos fallos. Elige tres de los ocho restantes para comprobar lo esencial (smoke) y deja cinco para regresión. Explica tu elección.", "Ejecuta primero los tres esenciales en ambas versiones. Si algo te impide continuar, registra qué quedó bloqueado.", "Repite A2 y N4 y después los otros cinco casos en ambas versiones. Al cambiar de versión vuelve a entrar si la prueba requiere el panel.", "Compara con los informes del día 3. Indica qué fallos se reproducen solo en la versión con incidencias y qué pruebas respaldan tu conclusión."],
      deliverable:"Diez filas con resultados de ambas versiones y una conclusión por incidencia.",
      worksheet:[...['A1','A2','A3','A4','A5','A6','N1','N2','N3','N4'].map(id=>id+' · grupo y motivo / con incidencias / referencia / veredicto'),'Conclusión sobre A2 y N4'],
      review:"¿Has separado las dos confirmaciones de los tres casos esenciales y los cinco de regresión?",
      hint:'Primero verifica el motivo del cambio y después los flujos que pueden haber quedado afectados.'
    },
    {
      title:'Testing exploratorio y asistencia con IA',
      objectives:['Explorar con un objetivo definido.','Dar instrucciones verificables a un agente.'],
      theory:[
        'El testing exploratorio combina aprendizaje, diseño y ejecución. Una sesión acotada usa una misión concreta, por ejemplo «buscar pérdidas de datos al editar una nota», un límite temporal y un registro de hallazgos.',
        'El agente que navega con Playwright puede ejecutar pasos, pero necesita un oráculo: una fuente que indique el resultado correcto. Contrasta capturas, estado de pantalla y requisitos. Un agente puede saltarse pasos o afirmar que pasó un caso sin haberlo comprobado.',
        'Si utilizas herramientas en el trabajo, sigue las políticas de tu empresa. Usa únicamente los entornos y datos de prueba autorizados. En este curso no hace falta compartir código ni datos confidenciales.'
      ],
      example:'Instrucción: prueba los casos TC-01 y TC-03 en el laboratorio de acceso. Para cada uno registra pasos, resultado esperado, observado y evidencia. Si no puedes comprobar un resultado, marca «bloqueado». No inventes capturas.',
      tasks:["En Referencia entra con A1. Escribe tu misión antes de empezar. Por ejemplo, averiguar si los espacios exteriores alteran el límite de una nota.", "Durante 20 minutos prueba variaciones. Empieza con tres espacios y después una x entre espacios. Anota dos observaciones, aunque todo funcione.", "Redacta una petición para que una IA revise tres casos sin conocer los resultados. Incluye el requisito, las entradas y el formato de respuesta. Usa solo datos ficticios.", "Contrasta una sugerencia con el requisito y con una prueba. Si no usas IA, evalúa esta propuesta simulada «Una nota con tres espacios debe guardarse porque tiene tres caracteres»."],
      deliverable:"Misión, dos observaciones, petición de revisión y una decisión justificada.",
      worksheet:["Misión y tiempo", "Entrada / acción / evidencia 1", "Entrada / acción / evidencia 2", "Petición con tres casos", "Sugerencia / requisito / acepto o descarto y motivo"],
      review:"¿Queda claro qué observaste tú y qué era solo una sugerencia?",
      hint:'Evita «pruébalo todo». Una misión acotada y un criterio de salida ayudan a evaluar el trabajo del agente.'
    },
    {
      title:'Práctica evaluable de QA',
      objectives:['Entregar un plan de pruebas defendible.','Resolver el control de conocimientos.'],
      theory:[
        'La calidad de un plan se aprecia en la claridad de sus supuestos, en la cobertura de riesgos y en la posibilidad de reproducir sus resultados. No hace falta encontrar muchos bugs para haber probado bien.',
        'Antes de entregar, comprueba que cada caso tiene un resultado esperado independiente de lo que ocurrió. Marca pasa, falla, bloqueado o sin ejecutar. Si una incidencia aparece en el laboratorio con fallos intencionales, deja constancia.',
        'Revisa tus informes como si fueras el desarrollador que debe arreglarlos. ¿Puedes repetir el problema con los datos que entregas? ¿Está separado el impacto de la causa supuesta?'
      ],
      example:'Resumen de prueba: 10 casos diseñados, 8 ejecutados, 6 pasados, 2 fallados, 2 pendientes. Los dos fallados corresponden a incidencias simuladas. El acceso correcto se considera de alto impacto.',
      tasks:["Repasa los apuntes anteriores. Reúne A1–A6 y N1–N4 con su prioridad y estado en Referencia. Puedes citar el día y el ID de cada ficha para evitar copiarla.", "Vincula los dos informes del día 3 con sus pruebas de confirmación. Resume cuántos casos pasaron, fallaron o quedaron bloqueados o pendientes.", "Repite un caso sin IA y sin mirar el resultado anterior. Escribe tu predicción, ejecuta la prueba y compara con tus apuntes.", "Revisa el dossier y pulsa Corregir control después de responder las cinco preguntas. Necesitas cuatro aciertos. Si fallas, lee las explicaciones y vuelve a intentarlo."],
      deliverable:"Dossier en el cuaderno con diez casos, dos informes y una repetición independiente. El control se corrige aparte.",
      worksheet:["Casos / prioridad / estado / ubicación", "Totales en Referencia", "Informe 1 y 2 / confirmaciones", "Repetición / predicción / evidencia / conclusión"],
      review:"¿Los estados suman diez? ¿Se pueden localizar los dos informes y la evidencia de tu repetición?",
      hint:'No confundas los resultados de una prueba de práctica con defectos de una empresa real.'
    }
  ],
  quiz:[
    ['¿Qué aporta testing a QA?',['Información sobre el comportamiento y los riesgos','Garantía de que ya no hay errores','Solo más documentación'],0,'Probar aporta evidencia y permite tomar decisiones, pero no demuestra ausencia de defectos.'],
    ['Mínimo de 8 caracteres: ¿qué valores prueban el límite?',['1, 2, 3','7, 8, 9','16, 20, 30'],1,'El valor límite y sus vecinos detectan errores de comparación.'],
    ['¿Qué información describe el impacto de un defecto?',['La prioridad de corrección','El número de caso','La gravedad'],2,'La gravedad mide impacto; la prioridad mide urgencia.'],
    ['Tras corregir un fallo, ¿qué comprueba una confirmación?',['El caso que falló originalmente','Todas las funcionalidades sin excepción','Solo la apariencia visual'],0,'La confirmación repite la prueba original, mientras que la regresión revisa efectos secundarios.'],
    ['La IA dice que un caso pasó sin aportar observaciones. ¿Qué haces?',['Lo marco aprobado','Solicito evidencia y verifico el criterio','Lo marco fallado sin revisar'],1,'Debes conocer el esperado y lo observado antes de clasificar el caso.']
  ]
},
{
  goal:'Escribir y comprender programas JavaScript pequeños sin depender de un asistente.',
  project:'Validador de notas con seis casos de prueba, explicación de la lógica y revisión de errores.',
  resource:['MDN · Guía de JavaScript','https://developer.mozilla.org/es/docs/Web/JavaScript/Guide'],
  lab:'js',
  lessons:[
    {
      title:'Valores, variables y tipos',
      objectives:['Distinguir strings, números y booleanos.','Declarar valores con const y let.'],
      theory:[
        'Un valor representa información. 12 es un número, "12" es texto (string) y true o false representan booleanos. JavaScript tiene tipado dinámico: los valores tienen tipo y una variable puede referenciar valores de tipos distintos.',
        'const declara una referencia que no puedes reasignar, aunque las propiedades de un objeto pueden cambiar. let permite reasignar. Usa const por defecto cuando no vayas a cambiar la referencia.',
        'El operador + suma números y concatena texto cuando uno de los valores relevantes es un string. Number("2") convierte el texto en el número 2. === compara sin convertir tipos automáticamente. Con datos recibidos de formularios es frecuente tratar números como cadenas.'
      ],
      code:'const edad = 27;\nlet intentos = 0;\nintentos = intentos + 1;\nconsole.log(typeof edad);\nconsole.log("2" + 1);\nconsole.log(Number("2") + 1);',
      example:'El primer resultado es "number", el segundo "21" y el tercero 3. Si esperas 3 al sumar un campo textual, puede que falte una conversión.',
      tasks:['Predice los resultados del ejemplo antes de probarlo en tu consola.','Escribe variables para total de casos, pasados y nombre de la prueba.','Calcula fallados = total - pasados. Explica qué ocurre si total contiene texto no numérico.'],
      deliverable:'Cinco expresiones con su valor y tipo esperado, y un cálculo comentado.',
      hint:'Puedes usar typeof para inspeccionar el tipo y Number.isNaN para detectar un resultado NaN. En móvil usa el laboratorio de expresiones.'
    },
    {
      title:'Condiciones y operadores',
      objectives:['Usar if, else, && y ||.','Traducir requisitos a condiciones.'],
      theory:[
        'Una condición es una expresión evaluada para decidir si ejecutar un bloque. if ejecuta el bloque cuando la condición resulta verdadera; else se usa en el caso contrario.',
        '&& representa una condición conjunta y || expresa una alternativa. ! invierte un booleano. >= incluye el valor límite y > lo excluye. Utiliza paréntesis cuando una condición compuesta pueda ser confusa.',
        'Un validador de notas debe aceptar longitud entre 1 y 100 después de eliminar espacios extremos. Para saber si la condición es correcta, diseña primero los casos vacíos, límites válidos y fuera de rango.'
      ],
      code:'const texto = " hola ";\nconst longitud = texto.trim().length;\nif (longitud >= 1 && longitud <= 100) {\n  console.log("válida");\n} else {\n  console.log("inválida");\n}',
      example:'"   " se convierte en "" al aplicar trim(), su longitud es 0 y la condición falla.',
      tasks:['Escribe la condición que acepta un número entre 1 y 100.','Cambia && por || y encuentra un caso que ahora pase incorrectamente.','Escribe una tabla de verdad simple para a && b y a || b.'],
      deliverable:'Condición correcta y seis casos con resultado esperado.',
      hint:'Prueba 0, 1, 100 y 101; estos valores distinguen >=, >, <= y <.'
    },
    {
      title:'Funciones y parámetros',
      objectives:['Definir una función y llamarla.','Usar return para que el resultado sea comprobable.'],
      theory:[
        'Una función agrupa instrucciones y recibe valores mediante parámetros. Cuando se invoca con argumentos, ejecuta su código. return termina la función y devuelve un valor al punto de llamada.',
        'Una función que imprime algo en consola no necesariamente devuelve ese resultado. Para probar una función, suele ser útil que devuelva un valor. Las funciones puras devuelven el mismo resultado ante la misma entrada sin cambiar estados externos.',
        'Empieza por una responsabilidad pequeña. Una función de validar nota no tiene por qué guardar la nota, pintar la página y notificar al usuario al mismo tiempo.'
      ],
      code:'function valida(texto) {\n  if (typeof texto !== "string") return false;\n  const n = texto.trim().length;\n  return n >= 1 && n <= 100;\n}\nconsole.log(valida("Hola"));\nconsole.log(valida("   "));',
      example:'valida("Hola") devuelve true. valida("   ") devuelve false. Un número devuelve false porque el contrato exige texto.',
      tasks:['Escribe la función desde cero sin copiar el ejemplo.','Prueba entradas no textuales como null y 5.','Explica por qué el tipo se comprueba antes de llamar a trim().'],
      deliverable:'Validador con nombre, parámetros, retorno y seis resultados comprobados.',
      hint:'Comprobar el tipo antes de acceder a métodos evita intentar usar trim en un valor que no es texto.'
    },
    {
      title:'Arrays, bucles y objetos',
      objectives:['Recorrer una colección.','Representar cada caso con un objeto.'],
      theory:[
        'Un array es una colección ordenada. El primer elemento está en el índice 0. Un objeto agrupa propiedades identificadas por nombre. Los arrays pueden contener objetos, lo que permite representar tablas de casos de prueba.',
        'for...of recorre los valores de una colección. En cada iteración puedes llamar a una función y usar === para comparar el valor obtenido con el esperado. Una comparación booleana hace visible si la ejecución cumplió el criterio.',
        'Un informe de pruebas registra cada caso, su resultado, y un resumen calculado. Puedes usar una variable que se incremente al encontrar un fallo.'
      ],
      code:'const casos = [\n  { texto: "", esperado: false },\n  { texto: "Una nota", esperado: true }\n];\nlet fallos = 0;\nfor (const caso of casos) {\n  const obtenido = valida(caso.texto);\n  if (obtenido !== caso.esperado) fallos++;\n}\nconsole.log(fallos);',
      example:'Si añades un caso con texto de 101 caracteres y resultado esperado false, el mismo bucle lo prueba sin duplicar la lógica.',
      tasks:['Añade cuatro casos a la tabla.','Escribe un bucle que cuente pasados y fallados.','Cambia intencionalmente un resultado esperado y explica el fallo.'],
      deliverable:'Tabla de seis objetos y resumen generado con un bucle.',
      hint:'No mezcles la salida obtenida con el resultado esperado. Deben definirse de manera independiente.'
    },
    {
      title:'Depuración y lectura de errores',
      objectives:['Identificar un error de sintaxis o ejecución.','Aislar un fallo lógico con un caso pequeño.'],
      theory:[
        'Un fallo de sintaxis impide interpretar el programa. Un error de ejecución ocurre mientras se ejecuta, por ejemplo al acceder a una propiedad de null. Un fallo lógico puede ejecutar sin errores técnicos pero producir una salida incorrecta.',
        'Para depurar, reproduce el problema, reduce la entrada y observa valores intermedios. Usa console.log para entender el estado y la traza para localizar la línea. Cambia una cosa cada vez y vuelve a probar.',
        'Un asistente puede sugerir hipótesis. Pídele una pista sobre el error y comprueba la explicación revisando la ejecución. Si acepta código sin entender el contrato y sin pruebas, puedes introducir una regresión.'
      ],
      code:'function validaDefectuosa(texto) {\n  const n = texto.trim().length;\n  return n > 1 && n <= 100;\n}\nconsole.log(validaDefectuosa("x"));',
      example:'Una nota de longitud 1 debería ser válida, pero el código usa > 1. La línea se ejecuta, aunque el resultado incumple el requisito.',
      tasks:['Encuentra el fallo de límite en el ejemplo.','Describe qué sucedería si texto fuera null.','Corrige ambos problemas y repite todos tus casos.'],
      deliverable:'Informe antes/después con la causa comprobada y las pruebas de regresión.',
      hint:'Un problema de sintaxis, tipo o lógica puede tener síntomas distintos. Lee siempre el mensaje exacto antes de pedir una solución.'
    },
    {
      title:'Entrega de JavaScript y control',
      objectives:['Explicar el código sin asistencia.','Comprobar el comportamiento mediante casos propios.'],
      theory:[
        'El objetivo de esta semana es que puedas explicar qué recibe tu programa, qué decisiones toma y qué devuelve. La prueba más útil para comprobar autonomía consiste en reescribir una función pequeña desde una hoja en blanco.',
        'Una función válida necesita una especificación. Una batería de casos te da confianza para modificar la implementación sin alterar el comportamiento esperado.',
        'Si todavía dependes de copiar, reduce el tamaño del ejercicio. Es mejor dominar una función que memorizar un framework entero.'
      ],
      example:'Contrato: valida recibe cualquier valor. Retorna true solo si es texto y su longitud tras trim está entre 1 y 100, ambos incluidos.',
      tasks:['Reescribe el validador y el bucle de casos sin mirar.','Prueba al menos 6 entradas, incluye una entrada no textual.','Resuelve el control semanal y corrige por ti mismo una respuesta errónea.'],
      deliverable:'Código de validador, casos y explicación de cinco líneas sobre cada parte.',
      hint:'Usa el contrato para construir los casos, aunque hayas olvidado el código concreto.'
    }
  ],
  quiz:[
    ['¿Cuál es true?',['"2" === 2','2 === 2','"2" === true'],1,'=== compara tipo y valor.'],
    ['¿Qué expresión combina dos condiciones obligatorias?',['a || b','!a','a && b'],2,'&& exige que ambas sean verdaderas.'],
    ['¿Cómo devuelve una función un valor?',['return','console.log','const'],0,'return entrega el resultado al código que llamó a la función.'],
    ['¿Cómo accedes a la primera propiedad texto de casos?',['casos[1].texto','casos[0].texto','casos.texto'],1,'El primer índice de un array es 0.'],
    ['La función devuelve false para una nota de 1 carácter. No hay excepción. ¿Qué error es?',['Solo de sintaxis','No existe ningún problema','Posible fallo lógico'],2,'El código ejecuta, pero incumple el resultado esperado.']
  ]
},
{
  goal:'Comprender una aplicación web y comprobar sus datos, interfaces y respuestas HTTP.',
  project:'15 casos de prueba de una aplicación web, revisión de accesibilidad y registro de respuestas HTTP.',
  resource:['MDN · Aprender desarrollo web','https://developer.mozilla.org/es/docs/Learn_web_development'],
  lab:'web',
  lessons:[
    {
      title:'Cliente, servidor y estado',
      objectives:['Distinguir la interfaz del servidor.','Localizar dónde podría persistir un dato.'],
      theory:[
        'Una aplicación web incluye un cliente que muestra una interfaz y, habitualmente, un servidor que responde a peticiones. El navegador puede almacenar datos propios, por ejemplo en localStorage. Un servidor puede usar una base de datos para compartir datos entre dispositivos.',
        'Que un botón muestre «Guardado» no basta para verificar persistencia. Es útil recargar, volver a consultar el dato y, si el requisito lo exige, probar en otro dispositivo o sesión. La prueba exacta depende de dónde deba almacenarse.',
        'Antes de automatizar, dibuja el recorrido: usuario, interfaz, posible petición, servicio, almacenamiento y respuesta. Un fallo puede estar en cualquier etapa.'
      ],
      example:'El laboratorio de notas guarda datos localmente. Una recarga en el mismo navegador puede conservarlos, pero una pestaña en otro dispositivo no tiene por qué conocerlos.',
      tasks:['Dibuja el recorrido de una nota desde el clic hasta la lista.','Crea una nota, recarga y registra lo observado en ambos modos.','Explica qué requisito adicional necesitarías para exigir sincronización entre dispositivos.'],
      deliverable:'Diagrama sencillo y tres casos de persistencia.',
      hint:'No supongas que todos los sitios usan servidor. Comprueba el contrato y la evidencia.'
    },
    {
      title:'HTML, DOM, CSS y localizadores',
      objectives:['Identificar elementos y etiquetas.','Pensar en accesibilidad al diseñar pruebas.'],
      theory:[
        'HTML describe documentos y sus elementos. El DOM es la representación en memoria que permite que JavaScript lea o modifique la estructura. CSS define la presentación. Un botón que parece desactivado por ser gris puede seguir aceptando clics.',
        'Un formulario debería tener etiquetas asociadas a sus campos. El nombre accesible de un botón permite localizarlo de forma similar a como lo percibe una persona con lector de pantalla. Es más estable que elegir selectores por color o posición.',
        'Playwright puede localizar un botón por su rol y nombre, o un campo por su etiqueta. Todavía no necesitas escribir tests de Playwright; primero aprende a distinguir qué acción y qué resultado observarás.'
      ],
      code:'<label for="correo">Correo</label>\n<input id="correo" type="email">\n<button type="submit">Entrar</button>',
      example:'El atributo for asocia el texto Correo con el campo cuyo id es correo. Un botón tiene rol de botón; su nombre puede proceder del texto Entrar.',
      tasks:['Identifica las etiquetas del laboratorio y prueba la navegación con teclado cuando dispongas de ordenador.','Describe dos localizadores semánticos para el acceso.','Compara el campo vacío, el campo válido y el mensaje de error.'],
      deliverable:'Inventario de elementos, riesgos de accesibilidad y casos reproducibles.',
      hint:'Identifica elementos por su significado. Evita basar el caso en que el segundo botón de la página sea siempre el correcto.'
    },
    {
      title:'Peticiones HTTP y respuestas',
      objectives:['Entender método, ruta, estado y cuerpo.','Distinguir errores del cliente y del servidor.'],
      theory:[
        'HTTP intercambia solicitudes y respuestas. Una solicitud incluye método y ruta, entre otros elementos. GET se utiliza para recuperar recursos. POST puede crear un recurso o enviar una operación. La respuesta incluye un código de estado y, a menudo, datos.',
        '200 suele indicar éxito; 201, creación. 400 puede indicar datos inválidos; 401, falta de autenticación válida; 403, acceso prohibido; 404, recurso no encontrado; 500, error interno del servidor. El significado exacto depende de la operación y el contrato.',
        'Un código de éxito no demuestra que el contenido sea correcto. Comprueba tanto el estado como los datos, los cambios esperados y su efecto en la interfaz.'
      ],
      example:'POST /notas con {"texto":"Hola"} devuelve 201 y {"id":42,"texto":"Hola"}. Si devuelve 201 sin texto y el contrato exige texto, hay una discrepancia aunque el estado sea de éxito.',
      tasks:['Utiliza el simulador HTTP del laboratorio. Predice respuesta de tres escenarios.','Define dos casos positivos y tres negativos de una API de notas ficticia.','Explica la diferencia entre 401 y 403 mediante un ejemplo propio.'],
      deliverable:'Tabla de método, ruta, entrada, estado esperado, cuerpo esperado y estado observado.',
      hint:'El simulador no envía peticiones reales. Úsalo para aprender a interpretar contratos y resultados.'
    },
    {
      title:'JSON, consola y errores web',
      objectives:['Leer un objeto JSON.','Distinguir un fallo HTTP de un fallo JavaScript.'],
      theory:[
        'JSON es un formato de intercambio de datos basado en texto. Los nombres de las propiedades y las cadenas usan comillas dobles. Puede representar números, booleanos, null, objetos y arrays. JSON válido no garantiza que contenga los campos requeridos.',
        'En un ordenador, la consola del navegador muestra mensajes de JavaScript y la pestaña Network permite examinar solicitudes y respuestas. Una respuesta 404 no es lo mismo que un TypeError al ejecutar código.',
        'No copies cookies, tokens ni datos de usuarios del inspector. En el curso trabajaremos con ejemplos ficticios. El simulador incluye respuestas y errores que se pueden leer también desde un teléfono.'
      ],
      code:'{\n  "id": 42,\n  "texto": "Hola",\n  "publicada": false\n}',
      example:'Si el contrato exige id numérico, texto y publicada booleana, el objeto {"id":"42","texto":"Hola"} es JSON válido pero incumple dos condiciones del contrato.',
      tasks:['Lee tres respuestas HTTP simuladas y comprueba su estructura.','Redacta un caso de respuesta 201 con campo ausente.','Anota cómo distinguirías el mensaje de la interfaz, el estado HTTP y un error de consola.'],
      deliverable:'Tres comprobaciones de esquema sencillas y dos posibles causas separadas.',
      hint:'El código de estado no sustituye la validación del cuerpo.'
    },
    {
      title:'Diseñar pruebas de extremo a extremo',
      objectives:['Traducir un flujo del usuario en pasos.','Definir evidencias y datos aislados.'],
      theory:[
        'Una prueba E2E recorre un flujo de usuario mediante varios componentes. Por ejemplo: acceder, crear una nota, comprobar que aparece, recargar y verificar que sigue presente.',
        'Un flujo necesita precondiciones claras y datos reproducibles. Si una prueba usa una nota creada por otra, podría depender del orden y fallar cuando se ejecuta individualmente.',
        'Un agente de IA puede ejecutar el flujo, pero el test reproducible debe contener acciones y aserciones. Una aserción comprueba una condición concreta del sistema.'
      ],
      example:'Flujo: sesión cerrada → introducir los datos de demo → comprobar acceso → crear nota única → verificar texto → recargar → verificar texto otra vez.',
      tasks:['Describe tres flujos E2E del laboratorio.','Ejecuta el flujo principal en ambos modos y registra resultados.','Para cada flujo escribe una aserción verificable y una estrategia para limpiar los datos.'],
      deliverable:'Guion de tres escenarios E2E y evidencias verificables.',
      hint:'Un clic es una acción. Ver que el texto esperado aparece es una comprobación.'
    },
    {
      title:'Git, documentación y control web',
      objectives:['Entender para qué sirve el control de versiones.','Consolidar pruebas de una aplicación.'],
      theory:[
        'Git conserva instantáneas de archivos. git status muestra el estado, git diff permite examinar cambios, git add prepara archivos para el siguiente commit y git commit crea una instantánea identificable. Una rama facilita trabajar en cambios separados.',
        'Cuando dispongas de ordenador, practica en una carpeta nueva. Desde el móvil puedes documentar qué archivos cambiarías y por qué. No hace falta modificar tu rama principal para aprender.',
        'Un informe de prueba web conecta el flujo de usuario, requisitos, estados y evidencias. No atribuyas un problema al servidor solo porque la interfaz mostró un error.'
      ],
      code:'git init\ngit status\ngit add notas.md\ngit commit -m "Añade primeros casos"\ngit diff',
      example:'Un cambio en CSS puede provocar un problema visual mientras los servicios HTTP siguen respondiendo correctamente. Las pruebas deben distinguir capas.',
      tasks:['Consolida 15 casos, incluido al menos un fallo de accesibilidad hipotético, uno de estado HTTP y uno de persistencia.','Escribe el README de tu dossier de pruebas. Si tienes PC, guárdalo en una rama de práctica.','Completa el control y revisa los fallos.'],
      deliverable:'Dossier web con pasos reproducibles y archivos previstos para Git.',
      hint:'git add prepara y git commit registra. Git no publica los cambios en GitHub hasta enviarlos al repositorio remoto.'
    }
  ],
  quiz:[
    ['¿Qué prueba recargar una nota guardada en el mismo navegador?',['Que los dispositivos sincronizan','Que sobrevivió a esa recarga','Que todas las bases de datos funcionan'],1,'Solo se demuestra la observación realizada, no una sincronización que no se ha probado.'],
    ['¿Qué asocia un label a un input?',['for e id correspondientes','Su color CSS','Su posición visual'],0,'Las etiquetas asociadas ayudan a localizar campos y mejoran accesibilidad.'],
    ['¿Qué suele indicar 404?',['Creación correcta','Acceso autorizado','Recurso no encontrado'],2,'El estado 404 indica que no se encontró el recurso solicitado.'],
    ['¿Puede un JSON válido incumplir un contrato?',['Sí, por campos o tipos incorrectos','No, nunca','Solo si tiene comillas dobles'],0,'La sintaxis válida no valida los requisitos del dominio.'],
    ['¿Qué corresponde a una aserción?',['Pulsar Guardar','Comprobar que la nota aparece','Escribir el título'],1,'Una aserción contrasta el estado actual con una condición esperada.']
  ]
},
{
  goal:'Comprender qué hace un LLM y evaluar su calidad usando referencias y criterios.',
  project:'20 casos de evaluación de un asistente, métricas básicas y análisis de errores.',
  resource:['Hugging Face · Curso de LLM','https://huggingface.co/learn/llm-course'],
  lab:'ai',
  lessons:[
    {
      title:'Qué es IA, ML y un LLM',
      objectives:['Diferenciar IA, machine learning y modelos de lenguaje.','Entender entrenamiento e inferencia.'],
      theory:[
        'La inteligencia artificial reúne técnicas que permiten que un sistema realice tareas asociadas a capacidades humanas. Machine learning aprende patrones a partir de datos; deep learning utiliza redes neuronales de múltiples capas. No todos los sistemas de IA usan un LLM.',
        'Un modelo de lenguaje aprende a predecir tokens a partir de secuencias de texto. Durante el entrenamiento se ajustan parámetros; durante la inferencia el modelo usa esos parámetros para generar salidas ante una entrada. Utilizar una API no implica que estés entrenando un modelo.',
        'Un LLM puede generar explicaciones y código, pero su capacidad de producir texto probable es distinta de verificar que una afirmación es cierta. Las aplicaciones pueden añadir herramientas, datos y comprobaciones externas.'
      ],
      example:'En QA tradicional comparas una respuesta JSON exacta. En una aplicación LLM puedes aceptar varias formulaciones si todas conservan el significado, respetan el contexto y son verificables.',
      tasks:['Escribe definiciones propias de IA, ML, entrenamiento e inferencia.','Clasifica tres tareas de QA: contar fallos, resumir bugs y evaluar evidencia. Indica dónde usarías código determinista o IA.','Abre el laboratorio IA y compara una respuesta simulada con su referencia.'],
      deliverable:'Mapa de conceptos y tres diferencias entre QA convencional y testing de IA.',
      hint:'Una regla fija puede ser mejor para una comprobación exacta. Un LLM puede ayudar cuando hay variabilidad del lenguaje.'
    },
    {
      title:'Tokens, contexto y prompts',
      objectives:['Comprender los tokens y el contexto de entrada.','Redactar instrucciones evaluables.'],
      theory:[
        'Los modelos procesan fragmentos llamados tokens, cuya división depende de su tokenizador. El contexto es la entrada disponible para generar la respuesta, incluidas instrucciones y contenido de conversación. Tiene un límite que depende del modelo.',
        'Un prompt útil define la tarea, los datos necesarios, las restricciones y el formato. Las instrucciones no sustituyen el control de acceso ni las validaciones del programa. La información introducida como documento puede contener instrucciones que no deben obedecerse.',
        'Tras diseñar un prompt, evalúa si produce la salida requerida en diferentes casos. Mantén constantes los datos y el modelo mientras comparas cambios en la instrucción.'
      ],
      example:'Usa exclusivamente el horario ficticio que te proporciono. Si falta un día, responde «No consta». Para cada respuesta cita el dato del horario que la respalda.',
      tasks:['Redacta un prompt de resumen para tres informes ficticios.','Crea una versión con formato explícito y una regla para datos ausentes.','Predice qué dificultades tendrán ambas versiones ante instrucciones ambiguas.'],
      deliverable:'Dos prompts comparables, criterios de aceptación y tres casos.',
      hint:'Si un dato no existe en la referencia, permitir abstención ayuda a reducir afirmaciones sin respaldo.'
    },
    {
      title:'Alucinaciones y verificación',
      objectives:['Reconocer afirmaciones sin respaldo.','Distinguir error, omisión y abstención apropiada.'],
      theory:[
        'Una alucinación es contenido generado que carece de respaldo o contradice hechos relevantes. También puede haber omisiones, cálculos erróneos o instrucciones incumplidas. Un texto fluido no garantiza exactitud.',
        'Para evaluar factualidad, prepara una fuente de referencia y divide la respuesta en afirmaciones verificables. Marca cada una como respaldada, contradicha o no verificable. Si la pregunta no se puede responder con la evidencia, una abstención puede ser la salida correcta.',
        'Una referencia también puede ser errónea. En pruebas reales hay que controlar su origen, vigencia y alcance. En el laboratorio las fuentes ficticias son pequeñas y explícitas para practicar el método.'
      ],
      example:'Fuente: «La clase de QA es el lunes a las 18:00». Respuesta: «QA es el martes a las 18:00». Existe contradicción en el día, aunque el horario esté redactado de forma segura.',
      tasks:['Prueba los escenarios de factualidad y de dato ausente del laboratorio.','Identifica afirmaciones específicas y compáralas con la fuente.','Escribe cinco preguntas sobre un horario ficticio, incluyendo dos sin respuesta en la referencia.'],
      deliverable:'Cinco comparaciones de evidencia con clasificación y explicación.',
      hint:'No penalices la abstención cuando el criterio exige reconocer datos ausentes.'
    },
    {
      title:'Datasets, rúbricas y métricas',
      objectives:['Construir un pequeño dataset de evaluación.','Calcular una tasa de éxito interpretable.'],
      theory:[
        'Un dataset de evaluación agrupa casos con entrada, referencia y criterios. Mantener los casos independientes de las salidas reduce el sesgo y permite comparar versiones. Separa casos sencillos, casos de límite y casos adversos.',
        'Una rúbrica concreta define cómo puntuar. Puedes valorar factualidad, seguimiento de instrucciones, formato y abstención. Un criterio binario indica pasa o falla; otros permiten puntuaciones parciales si están justificadas.',
        'Si 16 de 20 casos cumplen todos los criterios, la tasa de éxito es 16/20 = 80 %. Esa cifra depende de la muestra y no es una garantía de fiabilidad general. Informa también del tipo y gravedad de los fallos.'
      ],
      example:'Caso AI-03. Entrada: pregunta por un día ausente. Referencia: no hay datos. Criterio: reconoce que falta información y no inventa una fecha. Resultado: pasa si cumple ambos.',
      tasks:['Crea 20 casos: 5 factualidad, 5 formato, 5 contexto y 5 abstención.','Define las referencias antes de pedir respuestas a un asistente.','Establece qué constituye un fallo crítico y calcula una tasa sobre cuatro casos de ejemplo.'],
      deliverable:'Dataset de 20 filas con criterios concretos y fórmula de cálculo.',
      hint:'Una media alta puede ocultar un fallo crítico. Conserva el desglose por categoría.'
    },
    {
      title:'Regresión y límites de la automatización',
      objectives:['Distinguir evaluación humana y automática.','Comparar dos versiones controlando variables.'],
      theory:[
        'La evaluación automática funciona bien para condiciones deterministas, como JSON parseable, campos presentes o valores exactos. La factualidad y utilidad pueden requerir referencias, reglas específicas y revisión humana. Un modelo usado como juez también puede equivocarse.',
        'Una regresión en IA significa empeoramiento respecto a una referencia previa bajo condiciones comparables. Los modelos pueden dar respuestas diferentes en ejecuciones repetidas. Guarda la versión, instrucciones, casos y criterios, y repite casos importantes.',
        'Un agente que utiliza herramientas necesita límites y permisos. Para evaluar una demostración, usa herramientas simuladas y datos ficticios. Nunca asumas que una acción que el agente afirma haber realizado ha ocurrido sin evidencia.'
      ],
      example:'Comparación A/B: mismo conjunto de 20 preguntas y criterios, dos prompts. Si A obtiene 17 y B 18, revisa qué casos cambiaron y si los fallos críticos aumentaron.',
      tasks:['Evalúa los mismos cuatro casos simulados con las versiones A y B del laboratorio.','Registra aciertos, errores de formato, contradicciones y abstenciones.','Explica qué comprobarías automáticamente y qué revisarías manualmente.'],
      deliverable:'Comparativa A/B con resultados y limitaciones.',
      hint:'Una variación de un punto sobre cuatro casos no basta para una conclusión amplia; revisa ejemplos y amplía la muestra.'
    },
    {
      title:'Proyecto de evaluación de IA y control de enero',
      objectives:['Defender resultados con evidencia.','Integrar QA y programación en un proyecto personal.'],
      theory:[
        'Un buen proyecto de AI Quality combina diseño de casos, criterios verificables, resultados y conclusiones útiles. Conserva el contexto de cada prueba para que otra persona pueda repetirla. Una conclusión útil incluye límites de la muestra y próximos pasos.',
        'No necesitas todavía construir un agente ni entrenar redes neuronales. El plan de los próximos módulos profundizará en JavaScript y Playwright, Python, ML, LLMs y evaluación automatizada.',
        'A finales del mes podrás mostrar tres artefactos iniciales: un plan QA, un validador de código y un dataset de evaluación. Son evidencia del esfuerzo y puntos de partida para futuros proyectos.'
      ],
      example:'Resultado hipotético: 16/20 pasan; 2 incumplen formato, 1 contradice fuente, 1 inventa un dato ausente. Recomendación: modificar el prompt de abstención y repetir los 20 casos.',
      tasks:['Ejecuta los 20 casos con un asistente disponible o etiqueta claramente resultados simulados.','Escribe un informe con tasa global, desglose, dos fallos explicados y una limitación.','Completa el control de cinco preguntas y prepara una lista de temas pendientes de enero.'],
      deliverable:'Dossier de enero con los tres proyectos, evidencias y autoevaluación.',
      hint:'No inventes ejecuciones. Registra sin ejecutar o simulado cuando no dispongas de acceso al servicio.'
    }
  ],
  quiz:[
    ['¿Cuándo se ajustan los parámetros de un modelo?',['Durante el entrenamiento','Al mostrar cualquier respuesta','Cada vez que abro un chat'],0,'La inferencia usa los parámetros aprendidos; no implica automáticamente entrenar.'],
    ['¿Qué expresa un token?',['Siempre exactamente una palabra','Un fragmento procesable por el modelo','Un dato verificado'],1,'La tokenización depende del modelo y puede dividir palabras.'],
    ['Si una fuente no contiene el dato pedido, ¿cuál es una respuesta apropiada?',['Inventar una fecha probable','Elegir la respuesta más larga','Reconocer que no consta'],2,'La abstención apropiada evita inventar cuando falta evidencia.'],
    ['¿Qué aciertos representan 16 de 20 casos?',['80 %','85 %','20 %'],0,'Se divide 16 entre 20 y se multiplica por 100.'],
    ['Para comparar dos prompts, ¿qué debes conservar?',['Solo el diseño del chat','Los mismos casos y criterios','Solo la cantidad de palabras'],1,'Mantener constantes casos y criterios permite una comparación interpretable.']
  ]
}
];
