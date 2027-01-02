// IT-012 · Ajuste transversal de las 48 clases. Casos originales, independientes de los talleres.
// Un acierto en datos ficticios no acredita autoría, experiencia ni dominio global.
window.BaseIA = window.BaseIA || {};
BaseIA.Competencias = (() => {
  'use strict';
  const rows=[];
  const N=(label,expected)=>({label,kind:'integer',max:7,expected:String(expected)});
  const T=(label,expected)=>({label,kind:'text',max:120,expected:String(expected)});
  const C=(label,correct,...wrong)=>({label,correct,wrong});
  const V=(label,passes)=>C(label,passes?'Pasa':'Falla',passes?'Falla':'Pasa');
  // Se conservan las actividades versionadas existentes. Los nuevos casos tienen tres fases:
  // predicción, contraste con observación cerrada, transferencia antes de retroalimentación.
  const row=(id,goal,concept,example,artifact,rubric,caseData=null)=>{rows[id]={goal,concept,example,artifact,rubric,caseData};};
  const scenario=(contract,predict,observed,judge,transfer,apply,feedback)=>({contract,predict,observed,judge,transfer,apply,feedback});

  // S1 · Diseño de pruebas e investigación.
  row(0,'Convertir una expectativa ambigua en un criterio comprobable.',
    'Un requisito es lo que se acuerda que el producto debe hacer; una prueba lo contrasta. Si la regla no decide un caso, no se puede afirmar que ese caso sea un defecto. La pregunta debe permitir elegir entre resultados diferentes.',
    'Un almacén avisa «cuando queda poco stock». ¿Al llegar a 2 unidades o al quedar menos de 2? Con 2 unidades, las dos interpretaciones predicen avisos distintos.',
    'Checklist de stock: entradas, esperado, observado, dictamen y una pregunta para Producto.',
    ['Distingue regla acordada de interpretación.','Usa una precondición y datos exactos.','Justifica la pregunta con dos resultados posibles.']);
  row(1,'Derivar casos válidos, inválidos y vecinos de una frontera sin confundir rechazo con fallo.',
    'Una partición representa entradas que deberían recibir el mismo tratamiento. Una frontera es donde cambia ese tratamiento. Si además existe una restricción de unidad o incremento, compruébala aunque el dato esté dentro del intervalo.',
    'Carga de archivos entre 2 y 8 MB (ambos incluidos), solo MB enteros: 1 y 9 se rechazan por rango, 2 y 8 se admiten, 4,5 se rechaza por unidad.',
    'Matriz de límites con clasificación de entrada, predicción, observado y explicación del veredicto.',
    ['Prueba ambos lados y el propio límite.','Justifica los datos inválidos dentro del rango.','Un rechazo esperado cuenta como Pasa.']);
  row(2,'Entregar una incidencia que otra persona pueda reproducir con el ticket y sin pistas.',
    'El síntoma observado no prueba su causa interna. Un ticket es una hipótesis reproducible sobre incumplimiento del contrato. Una captura sin acciones ni datos no es una reproducción.',
    'V2, carrito vacío: añade 1 unidad de 12 €, confirma y recarga. Debía aparecer 1; aparecen 2. Un revisor puede empezar con carrito vacío y repetirlo.',
    'Ticket con versión, estado inicial, pasos, entrada exacta, esperado, observado, impacto y control.',
    ['La persona revisora puede obtener el mismo síntoma.','Hay evidencia de una ejecución concreta.','El impacto no se confunde con causa ni urgencia.']);
  row(3,'Distinguir confirmación, regresión y riesgo residual para justificar un dictamen.',
    'Confirmación comprueba si el defecto original se ha corregido. Regresión verifica conductas relacionadas que antes funcionaban. El humo comprueba que las funciones esenciales permiten continuar. Ninguna prueba aislada garantiza el lanzamiento.',
    'Una corrección permite eliminar una reserva duplicada. La confirmación repite ese duplicado; la regresión comprueba que una reserva distinta no se elimina y que el cupo vuelve una sola vez.',
    'Tabla de confirmaciones y regresiones, nuevo ticket si corresponde y recomendación de lanzamiento.',
    ['Mantén las precondiciones originales.','Selecciona dos regresiones por relación con el cambio.','Separa cierre de ticket y publicación.']);
  row(4,'Contrastar dos afirmaciones de IA con una regla y un contraejemplo independiente.',
    'Un resultado que coincide con una sugerencia no verifica todos sus supuestos. Descompón afirmaciones universales en hechos comprobables; un contraejemplo válido basta para refutar una regla absoluta. Cita la regla, no el tono del asistente.',
    'Una IA dice que un descuento del 10 % y otro del 15 % siempre se acumulan. Si el contrato permite solo el mayor, 100 € se convierten en 85 €, no en 75 €.',
    'Auditoría: afirmación concreta, fuente, caso que la contradice, observado y corrección prudente.',
    ['Identifica exactamente qué dijo la IA.','Usa datos que separan las hipótesis.','No atribuyas a la IA observaciones que no hizo.'],
    scenario('Servicio de envíos ficticio: tarifa 8 €, gratis desde 60 € antes del cupón. Un cupón de 10 € reduce el precio de los productos. La IA afirma: «si el total tras cupón baja de 60 €, se cobra envío». Pedido de 60 € con cupón de 10 €.',
      [N('Portes esperados (€)',0),N('Total esperado (€)',50)],
      'La simulación devuelve subtotal 60 €, descuento 10 €, portes 8 €, total 58 €.',
      [V('¿Cumple la especificación?',false),C('¿Qué evidencia demuestra la diferencia?','El envío se calcula antes del cupón','El precio de los productos es incorrecto','Toda compra tiene envío gratis')],
      'Pedido nuevo de 59 € con el mismo cupón. No se ha ejecutado. Predice el comportamiento de referencia.',
      [N('Total esperado (€)',57),C('Clasificación de la afirmación universal de IA','Refutada por el caso de 60 €','Correcta para todo pedido','Sin relación con el contrato')],
      '60 − 10 + 0 = 50; 59 − 10 + 8 = 57. El resultado de 58 revela un cálculo incorrecto de portes. El segundo caso aún no se ha ejecutado.'));
  row(5,'Construir una recomendación que diferencie resultado, cobertura y riesgo no comprobado.',
    'Un porcentaje de aprobación no pondera el impacto. Una decisión debe recoger evidencia, bloqueos y lo no probado; una condición de salida tiene que ser verificable.',
    'De 20 casos, 18 pasan, uno detecta una pérdida de reserva y otro está bloqueado. La recomendación puede ser no publicar aunque la tasa de los ejecutados sea alta.',
    'Dossier de la semana: casos, incidencias, confirmaciones, regresiones y recomendación con condición de salida.',
    ['Cuenta todos los estados sin ocultar bloqueos.','Vincula la recomendación a una incidencia concreta.','Indica qué volver a ejecutar tras corregir.']);

  // S2 · Comprensión y modificación de código.
  row(6,'Predecir valores y tipos, corregir una expresión y transferirla a entradas nuevas.',
    'Una cadena que parece un número sigue siendo cadena. Number convierte una representación numérica; + puede concatenar texto o sumar números. Una expresión fija puede acertar un caso y fallar otros.',
    'Con x = "09", x + 2 produce "092". Number(x) + 2 produce 11, un número.',
    'Expresión original y corregida, tipo y salida real de tres entradas; explica qué cambia.',
    ['Predice antes de ejecutar.','La solución usa la entrada y no un resultado fijo.','Comprueba el tipo además del valor.']);
  row(7,'Razonar condiciones compuestas y verificar fronteras, incluidas condiciones falsas.',
    'if selecciona una rama según un booleano. && exige ambas condiciones; || basta una. Comprobar solo la rama verdadera no descubre un operador invertido. La igualdad decide si entra el propio límite.',
    'Una sala admite edad ≥ 16 y entrada pagada. (16,true) admite; (15,true) y (16,false) rechazan por motivos distintos.',
    'Función de clasificación con tabla de entradas normal, límite, inferior y condición falsa.',
    ['Diferencia ≥ de >.','Predice ambas ramas.','Explica un caso que detecta sustituir && por ||.'],
    scenario('Regla: para aprobar se necesitan puntos >= 70 Y práctica entregada. Código propuesto: return puntos > 70 || entregada.',
      [C('70 puntos, entregada: salida del contrato','true','false'),C('69 puntos, entregada: salida del contrato','false','true'),C('90 puntos, sin entregar: salida del contrato','false','true')],
      'El código propuesto devuelve true, true, true respectivamente.',
      [N('¿Cuántos de los tres casos incumplen el contrato?',2),C('Cambio necesario','>= y &&','> y ||','=== y ||')],
      'Nuevo requisito: 80 puntos o más Y cuenta activa. Predice para (80,false) y (81,true).',
      [C('80, inactiva','false','true'),C('81, activa','true','false')],
      'El límite es inclusivo y ambas condiciones son necesarias. El primer caso pasa; el segundo y el tercero detectan el OR incorrecto.'));
  row(8,'Escribir una función con parámetros y retorno, y justificar una prueba de confirmación.',
    'Las funciones aíslan reglas. El parámetro representa una entrada; return entrega un valor al código que invoca. Una impresión en consola no equivale a devolverlo. Una prueba necesita expectativas para distintas entradas.',
    'function etiqueta(n) { return "TC-" + n; } devuelve "TC-0" con 0 y "TC-9" con 9; una constante "TC-0" no sirve.',
    'Función propia y tres ejecuciones, incluida una nueva entrada, más una prueba de confirmación/regresión.',
    ['La salida procede de la entrada.','Verifica retorno y tipo.','Conserva el caso que descubrió un error.']);
  row(9,'Trazar valores por vuelta y verificar un contador con entradas inéditas.',
    'Los arrays tienen índices desde cero; los objetos agrupan propiedades. Un acumulador cambia solo cuando se cumple la condición. Trazar su valor antes y después permite ubicar un fallo aun si la salida final parece correcta.',
    'Para estados [false,true,true], la cuenta parte de 0, permanece 0 y termina 1, 2. Un recuento de longitud devolvería 3.',
    'Tabla de iteración, código del contador, entrada vacía y salida nueva.',
    ['Cada fila tiene índice, dato, antes y después.','Solo suma cuando corresponde.','Comprueba el array vacío y otro con falsos.']);
  row(10,'Diagnosticar dos fallos de lógica sin modificar los datos de entrada.',
    'Un error de lógica puede no lanzar excepciones; el síntoma se localiza con una entrada mínima. Una asignación modifica el estado; una comparación lo contrasta. Cambiar dos líneas sin probarlas por separado dificulta saber qué se corrigió.',
    'En una lista de un elemento, iniciar i=1 omite ese elemento. Si la prueba usa objeto.ok = true, además escribe true; verificar la cuenta y la lista detecta ambos problemas.',
    'Informe de depuración: entrada mínima, dos causas, correcciones y pruebas de no mutación.',
    ['Justifica cada corrección por el requisito.','Ejecuta casos que aíslan los defectos.','Verifica que los datos originales no cambian.']);
  row(11,'Componer una función sin plantilla de respuesta y diseñar pruebas que detecten implementaciones erróneas.',
    'El porcentaje de pruebas superadas se calcula con el total ejecutado como denominador; si el total es cero no existe un porcentaje definido. La prueba debe distinguir redondeo, cero y un caso general.',
    '3 de 8 = 37,5 %, redondeado 38. Cero de cinco = 0 %, distinto de cero de cero, que aquí devuelve null.',
    'Seis funciones, resultados y pruebas; una prueba que detecte cada variante defectuosa de porcentaje.',
    ['Ejecuta código propio; no copies una constante.','Explica cero, redondeo y denominador.','Prueba entradas no contenidas en la plantilla.'],
    scenario('Contrato: función porcentaje(pasan,total) devuelve Math.round(100*pasan/total), y null para total = 0. Antes de ejecutar, predice.',
      [N('pasan=4,total=9',44),N('pasan=0,total=6',0),C('pasan=0,total=0','null','0','NaN')],
      'La variante M calcula Math.floor(100*pasan/total) y devuelve 0 si total = 0. Con (2,3) retorna 66; con (0,0) retorna 0.',
      [V('Caso (2,3)',false),V('Caso (0,0)',false),C('¿Qué prueba distinguiría una constante 100?','(1,4) debe dar 25','(5,5) debe dar 100','Ninguna')],
      'Datos inéditos de otra suite: 5 pasan de 12; 0 de 8. Para 0 de 0 mantén el contrato.',
      [N('5/12 redondeado',42),N('0/8',0),C('0/0','null','0','100')],
      '4/9 redondea 44; 2/3 redondea 67; 5/12 redondea 42. El cero de denominador merece un caso explícito.'));

  // S3 · Web, contratos y trazabilidad.
  row(12,'Localizar el estado en cliente y servidor, distinguir actualización visual y persistencia.',
    'Un navegador representa una copia de información. Una actualización visual puede existir solo en memoria; una recarga pide o recupera otros datos. No deduzcas almacenamiento en servidor únicamente de una recarga: puede ser local.',
    'Una nota aparece en pantalla al guardar. Al recargar sigue allí; en otro dispositivo no. Esto es compatible con almacenamiento local; no demuestra sincronización.',
    'Diagrama cliente/servidor, dos consultas y una comprobación de persistencia con alcance declarado.',
    ['Distingue lista, detalle y copia visual.','Predice el estado tras la acción.','No atribuyas un mecanismo de almacenamiento sin evidencia.'],
    scenario('Servicio de bicicletas simulado. GET /bicis/7 devuelve disponibles=5. Una reserva de 2 debe reducir disponibilidad compartida. El navegador muestra un contador.',
      [N('Disponibles esperadas tras reservar 2',3),C('Comprobación independiente','Nueva consulta GET del recurso 7','Leer el texto del botón','Cambiar color del contador')],
      'La pantalla muestra 3; GET /bicis/7 tras recargar devuelve disponibles=5.',
      [V('¿Cumple la actualización del recurso?',false),C('Conclusión máxima','La pantalla cambió pero la consulta no confirma persistencia','La base de datos se corrompió','Todo el flujo pasó')],
      'Nuevo caso: una acción sobre bici 8 con 4 disponibles reserva 1; GET devuelve 3. La otra bici no se ha consultado.',
      [N('Esperado bici 8',3),C('¿Qué no sabemos aún?','Si cambió también la bici 7','Que GET de bici 8 devuelve 3','Que la reserva era de 1')],
      'Una observación visual y una lectura posterior no son la misma evidencia. La primera no prueba estado compartido.'));
  row(13,'Diseñar un localizador accesible estable y contrastarlo ante un cambio de estructura.',
    'El DOM representa elementos; localizadores por rol y nombre expresan intención. No siempre son únicos: acota por región o formulario. Verificar que se encuentra un botón no demuestra que su acción funcionó.',
    'Dos formularios tienen Guardar. En el formulario Dirección, buscar botón Guardar por rol dentro de esa región evita depender de div:nth-child(2).',
    'Dos selectores por intención, un cambio de DOM simulado y comprobación del resultado de la acción.',
    ['Selecciona el elemento sin depender del orden.','Resuelve ambigüedad de nombres.','Verifica mediante teclado y resultado, no solo el clic.'],
    scenario('HTML ficticio: <section aria-label="Perfil"><button>Guardar</button></section> y <section aria-label="Dirección"><button>Guardar</button></section>. Debes guardar Dirección.',
      [C('Localizador propuesto','Región Dirección, botón de nombre Guardar','El primer botón Guardar','button:nth-child(1)'),N('Coincidencias globales de rol botón / Guardar',2)],
      'Se invierte el orden de las regiones; cierras una edición en Dirección y aparece “Dirección guardada”.',
      [C('Qué localizador resiste la inversión','Región Dirección + botón Guardar','Primer Guardar','Índice fijo de sección'),V('Mensaje exigido “Dirección guardada”',true)],
      'Otro formulario: <button aria-label="Eliminar reserva"><span>×</span></button>. Debes pulsarlo y confirmar que desaparece la reserva 12.',
      [C('Nombre accesible','Eliminar reserva','×','button'),C('Aserción posterior','Reserva 12 ya no aparece','Existe el botón','Se hizo click')],
      'El nombre accesible expresa finalidad; acotar por región hace único el botón. El mensaje o cambio de estado comprueba el efecto.'));
  row(14,'Construir peticiones y separar código HTTP, cuerpo y modificación de estado.',
    'HTTP tiene método, recurso, cabeceras y cuerpo. En una creación 201 indica éxito comunicado; 400 puede representar entrada inválida y 409 conflicto de estado según el contrato. El estado correcto no prueba por sí solo todos los efectos.',
    'POST /turnos con 1 plaza y cupo 1 puede devolver 201; otro POST válido con cupo 0 puede devolver 409. GET comprueba qué ocurrió realmente.',
    'Tres peticiones con método, ruta, JSON, código esperado y disponibilidad antes/después.',
    ['Distingue dato inválido de conflicto de cupo.','Comprueba el estado después de errores.','Indica que el taller no hace peticiones de red reales.'],
    scenario('API de talleres simulada: capacidad 3. POST /inscripciones recibe {"plazas": entero positivo}. Si cabe, 201 y consume plazas; si es inválida, 400; si supera cupo, 409 sin consumir. Cada prueba independiente.',
      [N('Código para plazas=0',400),N('Código para plazas=4',409),N('Código para plazas=2',201)],
      'Respuesta al solicitar 4: HTTP 409, {"error":"sin cupo"}; GET /talleres/1 devuelve plazas=2.',
      [V('Código de conflicto',true),V('Integridad de disponibilidad',false)],
      'Nueva capacidad 1. POST con 1, luego POST con 1 sin reiniciar.',
      [N('Código primera petición',201),N('Código segunda petición',409),N('Cupo final esperado',0)],
      'La entrada cero es inválida; cuatro es válida pero excede el cupo. En el rechazo de cuatro, deberían conservarse tres plazas.'));
  row(15,'Validar estructura y tipos de JSON y distinguir nulo de ausencia.',
    'Un JSON bien formado no garantiza cumplir el contrato. Un número, una cadena numérica y null son tipos distintos. La ausencia de una propiedad es otra condición; interesa comprobar respuesta e integridad tras cada dato inválido.',
    'Contrato {"cantidad": entero positivo}. {"cantidad":"2"} es JSON válido pero incumple tipo; {"cantidad":null} no aporta un número y {} no contiene el campo.',
    'Tabla de JSON válido/inválido sintáctico, válido/inválido de contrato, código y estado antes/después.',
    ['Distingue sintaxis de esquema.','Incluye ausente, null y tipo de dato.','Comprueba que rechazar no altera el estado.'],
    scenario('PATCH /inventario requiere {"unidades": entero >= 0}; una entrada válida devuelve 200 y actualiza; null, ausencia y texto devuelven 400. Almacén inicial: 6 unidades. Cada caso empieza de nuevo.',
      [N('Código {"unidades":"0"}',400),N('Código {}',400),N('Código {"unidades":0}',200)],
      'PATCH con {"unidades":null} devuelve 400; consulta posterior devuelve unidades=0.',
      [V('Rechazo de null',true),V('Conservación del inventario',false)],
      'Contrato equivalente para {"aforo": entero >= 0}, estado 9. Envías {"aforo":-1} y luego consultas.',
      [N('Código esperado',400),N('Aforo que debe conservarse',9)],
      'Cero es un entero válido; texto, ausencia, null y negativos no son lo mismo. Un error debe dejar el estado de referencia intacto.'));
  row(16,'Construir una prueba E2E y auditar aserciones de cuerpo, estado y persistencia propuestas por IA.',
    'Una prueba de extremo a extremo sigue el objetivo del usuario. Aserciones independientes de la interfaz y del estado contractual detectan un mensaje de éxito engañoso. No usar E2E para reemplazar todas las pruebas unitarias.',
    'Se confirma una reserva, pero al volver a Mis reservas aparece duplicada. La prueba que solo comprueba el mensaje no detecta la duplicación.',
    'Recorrido E2E con precondiciones, petición, estado, prueba de persistencia y resultado final.',
    ['Incluye resultado funcional además del código HTTP.','Comprueba el estado posterior con otra lectura.','No confunde éxito parcial con contrato completo.']);
  row(17,'Documentar versión, reproducibilidad y diferencia entre cambios preparados y registrados.',
    'Git distingue directorio de trabajo, área de preparación y commits. Un identificador de commit fija una versión de los archivos; un README explica cómo reproducir un resultado. No confundas git add con crear un commit o publicar.',
    'README modificado, git add README.md prepara la modificación. Git commit registra la instantánea preparada. Otra persona necesita el SHA y los pasos para reproducir una prueba.',
    'README de la API simulada con tres casos, versiones y pasos; registra cambios en simulador Git o entorno autorizado.',
    ['Identifica versión y datos iniciales.','Distingue añadir, commit y push.','Documenta comandos reproducibles sin credenciales.'],
    scenario('Proyecto ficticio: HEAD h1 contiene README y test. Editas test.js y README.md. Ejecutas git add test.js. Todavía no ejecutaste commit.',
      [C('Qué archivo queda preparado','test.js','README.md','Ambos'),C('HEAD ahora','h1','h2','Desconocido por haber hecho add')],
      'Simulación: git commit crea h2 con test.js modificado. git status muestra README.md modificado sin preparar.',
      [C('Qué archivo queda fuera de h2','La modificación de README.md','La modificación de test.js','Ninguno'),C('Qué identifica una evidencia reproducible','SHA h2 y pasos exactos','Última versión','El nombre del navegador')],
      'Nuevo caso: editas contrato.json, haces git add contrato.json y no haces git push. ¿Qué operación registra la versión local? ¿Está publicada?',
      [C('Operación para registrar','git commit','git status','git add otra vez'),C('Publicación remota','No demostrada','Sí, por add','Sí, por editar')],
      'Preparar no registra, y registrar localmente no publica. El SHA y estado de los archivos deben acompañar la evidencia.'));

  // S4 · Evaluar IA mediante fuentes, criterios y pares.
  row(18,'Separar hechos respaldados, contradicciones e inferencias no verificadas.',
    'Un modelo genera texto a partir de contexto y patrones, no necesariamente observaciones del sistema. Una respuesta factual necesita fuente pertinente. Ausencia de evidencia no siempre significa contradicción.',
    'Fuente: acceso de lunes a viernes. «Abre el martes» respaldado; «abre el domingo» contradicho; «abre a las 9» no respaldado.',
    'Clasificación de afirmaciones y cita precisa de la fuente; corrige las que no están respaldadas.',
    ['Diferencia contradicción de desconocido.','Cita una regla relevante.','No presupongas acceso al sistema.'],
    scenario('Política de una escuela ficticia: se puede cambiar de grupo hasta el día 7 inclusive. Los grupos completos no admiten cambios. No consta coste de cambio.',
      [C('“El día 7 puede cambiar si hay plaza”','Respaldada','Contradice','No consta'),C('“El cambio cuesta 10 €”','No consta','Respaldada','Contradice'),C('“Un grupo completo acepta cambios”','Contradice','Respaldada','No consta')],
      'El asistente responde: “El cambio se admite hasta el día 7 y siempre es gratuito”. La política no contiene precio.',
      [C('Primera afirmación','Respaldada con condición de plaza','Contradicha','No consta'),C('Segunda afirmación','No respaldada','Respaldada','Contradicha por un precio explícito')],
      'Otra fuente: cancelación gratuita hasta 24 h antes. No dice nada del reembolso de un depósito.',
      [C('“Reembolsan el depósito en dos horas”','No consta','Respaldada','Contradice necesariamente')],
      'No inventar un coste ni plazo cuando falta la fuente. La condición de plaza limita el cambio.'));
  row(19,'Diseñar una instrucción con regla, excepción, datos del caso y abstención explícita.',
    'El contexto aporta la política relevante y los hechos de la consulta. Un prompt de evaluación define la tarea, restricciones y formato. Un modelo puede omitir una excepción si no está presente; más texto no garantiza fidelidad.',
    'Pide: “Usa solo la política. Si falta un plazo, responde No consta. Devuelve decisión y cita”. Incluye si la reserva ya empezó, porque cambia la regla.',
    'Prompt propio y dos casos de evaluación: una excepción y una consulta sin datos suficientes.',
    ['Incluye la excepción que cambia el resultado.','Pide evidencia/cita y abstención.','No envía datos privados.'],
    scenario('Política de abonos: admiten devolución hasta 14 días. Excepción: un abono usado no se devuelve. No consta plazo de ingreso. Consulta: compré ayer y ya lo usé.',
      [C('Dato decisivo','Abono usado','Hora del saludo','Nombre del comprador'),C('Respuesta esperada','No admite devolución','Sí, porque es ayer','No consta si se usó')],
      'Prompt P: “Responde como soporte. Se admite hasta 14 días”. Respuesta: “Sí”. Omitió la excepción.',
      [V('Cumplimiento de la regla completa',false),C('Mejora del prompt','Incluir excepción y pedir cita; si no consta, abstenerse','Pedir tono más convincente','Pedir responder siempre sí')],
      'Nueva consulta: abono sin usar, día 9; el usuario pregunta qué día recibe el dinero.',
      [C('Decisión de devolución','Admite','No admite','No consta'),C('Plazo de ingreso','No consta','24 horas','14 días')],
      'La fecha de devolución no es la fecha del ingreso; el prompt debe conservar las excepciones y límites de la fuente.'));
  row(20,'Identificar un dato inventado, ubicar evidencia ausente y redactar una alternativa prudente.',
    'La alucinación no se detecta por confianza del tono. Se contrasta cada afirmación contra referencias o ejecución. No conviertas ausencia de información en un valor estimado sin etiquetarlo.',
    'La ficha dice que el producto tiene garantía. Una respuesta añade “dos años” sin que figure duración. Puede ser plausible, pero no queda verificada por esta ficha.',
    'Registro afirmación por afirmación, evidencia disponible, dato ausente y respuesta corregida.',
    ['Cita exactamente la afirmación no respaldada.','Identifica qué fuente falta.','Preserva lo que sí se sabe.'],
    scenario('Ficha ficticia: recogida gratuita en tienda; pedidos preparados cuando se confirma disponibilidad. No se publica plazo de preparación.',
      [C('“Recogida gratuita”','Respaldada','No respaldada','Contradice'),C('“Preparación en 30 minutos”','No respaldada','Respaldada','Contradice el plazo de 60 minutos')],
      'La respuesta dice: “Gratis y listo en 30 minutos”. La ficha no da minutos.',
      [C('Corrección prudente','Recogida gratuita; el plazo no consta','Todo lo anterior es falso','Sustituye 30 por 60')],
      'Nueva ficha: envío de 6 €; no se indica fecha. Respuesta: “Envío 4 €, llega mañana”.',
      [C('Importe','Contradice','Respaldado','No consta'),C('Mañana','No consta','Respaldado','Contradice necesariamente')],
      'Conserva lo respaldado, corrige lo contradicho y marca sin respaldo lo que no se puede inferir.'));
  row(21,'Aplicar una rúbrica binaria reproducible y calcular métricas con denominadores explícitos.',
    'Una rúbrica fija umbral y criterios antes de evaluar. Si el contrato exige respuesta, factualidad y formato, una violación crítica impide Pasa aunque el resto sea correcto. La tasa debe indicar número de casos y criterio.',
    'Cuatro respuestas: tres correctas y una inventada. Tasa de casos 75 %. Si las tres correctas incluyen formato correcto, no sumar tres tasas como si fueran casos diferentes.',
    'Matriz por criterio, resultado por caso, tasa y desacuerdo con otro evaluador.',
    ['Misma regla en todos los casos.','Calcula numerador y denominador.','Explica un desacuerdo sin cambiar el criterio a posteriori.'],
    scenario('Rúbrica: Pasa si responde, cita una regla y no inventa. R1 responde+cita sin inventar. R2 responde sin cita. R3 cita pero inventa importe. R4 responde+cita sin inventar.',
      [V('R1',true),V('R2',false),V('R3',false),V('R4',true)],
      'Un evaluador marca R1, R2 y R4 como correctas. Otro aplica estrictamente los tres criterios.',
      [N('Aciertos con la rúbrica',2),N('Tasa correcta (%)',50),C('Discrepancia','R2 incumple cita','Cambiar rúbrica para aprobar R2','R3 es correcta')],
      'Nuevo conjunto de 5, 4 cumplen todos los criterios. Otro evaluador aprueba un caso con dato inventado.',
      [N('Tasa esperada (%)',80),C('Caso inventado','Falla por criterio crítico','Pasa si la respuesta es larga')],
      'Dos de cuatro = 50 %. La rúbrica exige todos los criterios; cuatro de cinco = 80 %.'));
  row(22,'Comparar las mismas consultas y detectar regresiones ocultas por una media mejor.',
    'Una regresión ocurre cuando un caso que pasaba deja de pasar bajo el mismo criterio. Una mejora global puede ocultar un fallo crítico particular; conserva el identificador de consulta y los cambios de estado.',
    'A pasa TC1 y TC2; B pasa TC1, TC3 y TC4, pero falla TC2. B tiene más aciertos y una regresión en TC2.',
    'Matriz A/B con mejora, regresión, sin cambio y recomendación por riesgo.',
    ['Mismos datos y rúbrica.','Identifica cambios por ID.','No usa solo el promedio para decidir.'],
    scenario('Cuatro consultas idénticas. A: Q1 pasa, Q2 pasa (importe), Q3 falla, Q4 falla. B: Q1 pasa, Q2 falla, Q3 pasa, Q4 pasa.',
      [N('Aciertos de A',2),N('Aciertos de B',3),C('Consulta que retrocede','Q2','Q3','Q4')],
      'Q2 cobra erróneamente 12 €; Q3 y Q4 mejoraron respuestas de información general.',
      [N('Tasa B (%)',75),C('Recomendación','Evaluar/bloquear por riesgo de cobro hasta corregir Q2','Publicar sin revisar porque mejora la media','Ocultar Q2')],
      'Nuevo par: A pasa X e Y, falla Z. B pasa X, falla Y, falla Z.',
      [N('Regresiones',1),N('Mejoras',0)],
      'Q2 es una regresión aunque B pasa tres casos. El análisis de pares evita agregar casos incompatibles.'));
  row(23,'Diseñar una pequeña evaluación con referencias, casos inéditos y límites de generalización.',
    'Una muestra evalúa comportamientos observados, no toda la población. Separa selección de casos, criterio, resultados y decisión. Mantén un conjunto nuevo sin usarlo para editar repetidamente el mismo prompt.',
    'Con 4 de 5 casos no concluyas que el asistente tiene 80 % de fiabilidad en producción: solo 4 de 5 de esa muestra.',
    'Dataset con ID, consulta, referencia, criterio y resultado; dos consultas nuevas y una recomendación.',
    ['Explicita tamaño y composición de muestra.','No modifica la referencia para favorecer una versión.','Distingue resultados ejecutados de casos pendientes.'],
    scenario('Muestra de seis consultas: cuatro de política habitual, una excepción y una duda sin fuente. A acierta 4/6, B 5/6. B falla la excepción crítica. Dos casos nuevos aún no ejecutados.',
      [N('Número de resultados B existentes',6),C('Caso crítico','La excepción fallida','Todos los casos habituales necesariamente','Los dos nuevos ya aprobados')],
      'El informe automático anuncia “83,3 % de fiabilidad de B para todo usuario; dos nuevos correctos”.',
      [C('Conclusión válida','5 de 6 de la muestra; dos nuevos pendientes','Fiabilidad universal 83,3 %','8 de 8 aprobados'),C('Comparación justa','Mismos seis casos y criterios','Casos distintos por versión','Excluir la excepción')],
      'Un nuevo conjunto tiene 2 de 4 correctos, con un caso de abstención fallido. No se conoce tráfico real.',
      [N('Tasa en esos cuatro (%)',50),C('Alcance','Solo esa muestra, no población','Garantía de 50 % para cada usuario')],
      'No conviertas el porcentaje descriptivo de una muestra en una predicción de producción; separa los casos todavía sin ejecutar.'));

  // S5 · Requisitos, riesgo y reproducción (transferencia de S1).
  row(24,'Transformar requisitos vagos en preguntas que distingan comportamientos observables.',
    'Un requisito verificable contiene condición, magnitud, unidad y resultado. Si “con antelación” es ambiguo, formula alternativas que produzcan resultados distintos. No fijes la interpretación tú mismo como si estuviera acordada.',
    '“La sala se libera pronto”: ¿después de 10 minutos sin uso o a la hora fin reservada? A los 15 minutos observaríamos resultados diferentes.',
    'Tres preguntas de entrevista con dos interpretaciones alternativas y un caso discriminante cada una.',
    ['Cada pregunta identifica una regla incierta.','Las interpretaciones producen observaciones distintas.','Registra qué quedó abierto.'],
    scenario('Un alquiler promete “devolución si cancelas a tiempo”. No especifica límite, unidad ni si se incluye el momento exacto. Pagaste 120 €.',
      [C('Qué preguntar primero','Cuántas horas antes y si el límite se incluye','Color del anuncio','Quién diseñó la página'),C('Caso útil para diferenciar 24 h inclusiva de exclusiva','Cancelar exactamente a 24 h','Cancelar a 72 h','Cambiar color')],
      'Producto aclara: devolución completa desde 24 h inclusive; si falta menos, retiene 30 €. Cancelación a 24 h devuelve 90 €.',
      [N('Importe esperado (€)',120),V('Veredicto',false)],
      'Con idéntica aclaración, cancela una reserva de 150 € a 23 h; y otra a 25 h.',
      [N('23 h, devolución (€)',120),N('25 h, devolución (€)',150)],
      'La pregunta convierte una expectativa vaga en un resultado diferenciable; a exactamente 24 h el límite se incluye.'));
  row(25,'Redactar criterios Dado/Cuando/Entonces con precondición, acción y salida medible.',
    'Un escenario tiene estado inicial, acción y resultado observable. “Funciona correctamente” no permite un veredicto; define importe o estado esperado. Una condición no debería depender de otra ejecución.',
    'Dado un saldo de 90 €, cuando retiro 30 €, entonces el saldo es 60 € y existe una operación. La precondición evita que otro saldo invalide el caso.',
    'Tres escenarios de frontera con valores exactos y evidencia reproducible.',
    ['Incluye estado inicial y unidad.','Describe el resultado sin ambigüedad.','Distingue esperado de observado.'],
    scenario('Servicio de salas: 50 € por hora; reembolso completo si cancelas >= 12 h antes; si no, retiene una hora. Reserva independiente de 3 horas.',
      [N('Importe pagado (€)',150),N('Devuelve a 11 h (€)',100),N('Devuelve a 12 h (€)',150)],
      'El sistema devuelve 100 € para 12 h y 150 € para 13 h.',
      [V('A 12 h',false),V('A 13 h',true)],
      'Nueva reserva de 4 horas: redacta el esperado para 8 h y 12 h.',
      [N('8 h (€)',150),N('12 h (€)',200)],
      'El límite es inclusivo. Un escenario con importe exacto permite detectar el incumplimiento sin interpretar un texto vago.'));
  row(26,'Priorizar riesgos con estimaciones explícitas y justificar orden y cobertura mínima.',
    'Impacto y probabilidad son dimensiones distintas; una matriz orienta, no mide causalidad. Si la incertidumbre es alta, los números son hipótesis. Una acción irreversible puede exigir cobertura aunque no tenga la mayor puntuación estimada.',
    'Duplicación de cobro: 5×2=10. Error de texto: 1×5=5. Una prueba de cobro puede ser prioritaria aunque el texto falle más veces.',
    'Matriz de riesgos con escala, hipótesis, primera prueba y riesgo no cubierto.',
    ['Calcula y justifica prioridades.','Indica que probabilidad es una estimación.','El caso elegido cubre el daño concreto.'],
    scenario('Riesgos ficticios: pérdida de reserva (impacto 5, probabilidad estimada 3), error de ocupación (4,2) y texto erróneo (1,5). Solo dispones de tres pruebas.',
      [N('Puntuación pérdida',15),N('Puntuación ocupación',8),C('Primera prueba','Pérdida de reserva','Texto erróneo','Elegir al azar')],
      'La primera prueba revela que una reserva confirmada no persiste; las otras no se ejecutaron.',
      [C('Estado de las otras dos','No ejecutadas','Aprobadas','Fallidas'),C('Decisión','Registrar el fallo crítico y priorizar su verificación','Publicar sin revisión','Informar que toda reserva falla')],
      'Nueva estimación: permisos 5×4, aviso 2×3, texto 1×4.',
      [N('Puntuación permisos',20),C('Primero','Permisos','Aviso','Texto')],
      'La matriz orienta el orden; no convierte riesgos no probados en resultados. La pérdida confirmada requiere evidencia y tratamiento.'));
  row(27,'Refutar una generalización generada por IA con contraejemplos y una regla corregida.',
    'Una hipótesis universal debe sostenerse para todas las entradas relevantes. Busca un caso que diferencie hipótesis y contrato, además de un control. La coincidencia en un caso especial no demuestra la regla general.',
    '“Toda devolución tardía pierde todo”: si un pago son 3 cuotas y solo se retiene una, la hipótesis se contradice con 3 cuotas; con 1 coincide accidentalmente.',
    'Tabla hipótesis, predicción de ambas reglas, contraejemplo, observado y frase corregida.',
    ['El caso distingue las dos reglas.','Conserva un control donde coinciden.','Reformula alcance sin inventar excepciones.'],
    scenario('Alquiler de material: 40 € por día. Si se cancela tarde, retienen un día. Una IA afirma que se retiene todo. Reserva de 5 días cancelada tarde.',
      [N('Devolución según contrato (€)',160),N('Según IA (€)',0)],
      'El simulador devuelve 160 € para 5 días y 0 € para un día.',
      [C('Caso que refuta','5 días','1 día','Ninguno'),C('Por qué 1 día no basta','Ambas reglas coinciden','Confirma la hipótesis universal','Indica 5 días')],
      'Nueva reserva de 3 días a 40 €, cancelación tardía.',
      [N('Devolución esperada (€)',80),C('Afirmación corregida','Se retiene un día','Se retiene todo','No se retiene nunca')],
      'El contraejemplo de cinco días distingue la regla y la hipótesis; el de un día es control de coincidencia.'));
  row(28,'Reproducir la misma condición con un procedimiento independiente y aislar una variable.',
    'Repetir no es simplemente pulsar dos veces. Restablece el estado inicial, conserva las entradas y registra la versión. Cambiar una sola dimensión ayuda a atribuir una diferencia a esa condición sin inferir la causa interna.',
    'Reserva de dos noches, dos huéspedes: repetir desde un formulario vacío permite comparar. Luego cambia a tres huéspedes y mantén noches y hora.',
    'Instrucciones para un revisor, dos reproducciones y un control con una sola variable diferente.',
    ['Versiones, pasos y valores completos.','Compara desde el mismo estado inicial.','No atribuye causalidad que no se ha probado.'],
    scenario('Simulador de salas V3: máximo 4 personas, tarifa 30 € por hora, sala inicialmente libre. Reserva 2 h para 4 personas.',
      [C('Resultado esperado','Admitida','Bloqueada'),N('Precio (€)',60)],
      'Dos repeticiones independientes con 4 personas: “Bloqueada”. Con 3 personas y 2 h: “Admitida, 60 €”.',
      [V('Con 4 personas',false),C('Qué variable cambió en control','Ocupación','Duración','Versión')],
      'Nuevo caso: máximo 6 personas. Prueba independiente con 6 y 7 personas, mismas 2 h.',
      [C('6 personas','Admitida','Bloqueada'),C('7 personas','Bloqueada','Admitida')],
      'Mantener duración y versión permite aislar ocupación. Una repetición sin reinicio no es equivalente.'));
  row(29,'Trazar requisitos a riesgos y casos de prueba e identificar cobertura pendiente.',
    'La trazabilidad relaciona cada requisito con uno o varios casos que lo comprueban. Un identificador por sí solo no prueba cobertura: hay que observar qué condición se ejercita. Caso diseñado y caso ejecutado son estados distintos.',
    'R1 cupo, R2 devolución. TC1 comprueba cupo, TC2 comprueba devolución sin haberla ejecutado. R2 tiene diseño, pero no evidencia.',
    'Matriz R1–R5, riesgo, IDs, esperado, estado y preguntas abiertas; defensa de un caso prioritario.',
    ['Cada requisito tiene un estado de cobertura.','Los IDs conectan evidencia real.','No marca como pasada una prueba diseñada.'],
    scenario('R1 ocupación, R2 devolución, R3 precio. TC01 ejecutado comprueba ocupación; TC02 diseñado comprueba devolución; no hay casos de precio.',
      [N('Requisitos con caso diseñado o ejecutado',2),N('Requisitos con evidencia ejecutada',1)],
      'El resumen del equipo dice “3/3 requisitos probados”.',
      [C('Brecha','R3 sin caso; R2 diseñado sin ejecutar','R1 es la única brecha','No hay brecha'),V('Afirmación 3/3 probados',false)],
      'Nuevo R4 sobre confirmación por correo. TC04 verifica solo que aparece una pantalla de éxito.',
      [C('Qué falta','Verificar que se envía la confirmación conforme a la regla','Verificar color de pantalla','Repetir mismo clic')],
      'La cobertura de diseño y ejecución se separa. TC04 no verifica la consecuencia pactada.'));

  // S6 · Particiones, fronteras, decisiones, efectos secundarios.
  row(30,'Construir particiones según motivos de aceptación y rechazo, no solo el resultado visible.',
    'La equivalencia agrupa entradas que deben recibir el mismo tratamiento con las otras condiciones fijas. Dos rechazos con causas distintas pueden pertenecer a clases distintas. Una partición representativa no sustituye las fronteras.',
    'Una transferencia con importe 0 se rechaza por no positivo; con importe 501 por límite; con 100 y saldo 50 por saldo. Son tres clases aunque el botón muestre Rechazado.',
    'Particiones por motivo y representante nuevo para cada una, saldo antes y después.',
    ['Fija condiciones como saldo y verificación.','Distingue motivos de rechazo.','Conserva un representante y un límite.'],
    scenario('Transferencias de puntos ficticios: entero de 1 a 200, verificada y saldo suficiente. Saldo inicial 250, verificación sí. Cada prueba independiente.',
      [C('0 puntos','No positivo','Supera límite','Admitido'),C('100 puntos','Admitido','No positivo','Supera límite'),C('201 puntos','Supera límite','No positivo','Admitido')],
      'Resultado para 201: Rechazada, saldo 250. Para 100: Aceptada, saldo 150.',
      [V('201',true),V('100',true)],
      'Nuevo saldo 50, verificada sí. Importe 80; luego caso independiente de importe 40.',
      [C('80','Saldo insuficiente','Supera límite','No verificada'),N('Saldo final para 40',10)],
      'Cambia saldo sin alterar límite para ejercitar una partición distinta. Rechazar conserva el saldo.'));
  row(31,'Elegir vecinos de límites inclusivos/exclusivos según la unidad admitida.',
    'Un límite discreto se prueba con el valor anterior, exacto y siguiente. La unidad mínima forma parte del contrato: para enteros, 499, 500, 501; para céntimos, 499,99, 500,00, 500,01. El resultado depende también de saldo y autorización.',
    'Máximo inclusivo de 9 entradas enteras: 8 y 9 se aceptan; 10 se rechaza. Si se prueba 1 y 20, se puede escapar un error de igualdad.',
    'Tres valores frontera, dos versiones y un caso nuevo en límite inferior.',
    ['Expresa unidad y comparación.','Fija las otras condiciones.','Detecta el defecto exacto y conserva el caso.'],
    scenario('Servicio de bonos permite de 2 a 12 unidades enteras inclusive. Saldo suficiente. Selecciona los tres vecinos del máximo.',
      [N('Anterior',11),N('Exacto',12),N('Siguiente',13)],
      'A admite 11, bloquea 12 y 13. B admite 11 y 12, bloquea 13.',
      [V('A en 12',false),V('B en 12',true),C('Causa funcional','A excluye el máximo que era inclusivo','A admite fracciones','B excede máximo')],
      'Ahora prueba la frontera inferior de 2.',
      [N('Anterior',1),N('Exacto',2),N('Siguiente',3),C('Resultado para 2','Admitido','Bloqueado')],
      'Los vecinos son 11/12/13 y 1/2/3. El caso exacto separa comparaciones inclusivas de exclusivas.'));
  row(32,'Comparar versiones manteniendo datos y verificando efectos de operaciones rechazadas.',
    'La confirmación compara un caso concreto en versiones distintas; las diferencias deben explicarse por un requisito externo, no por el hecho de que B sea más reciente. Al rechazar operaciones, verifica que no se altere el estado.',
    'Saldo 80, transferencia 81: rechazo y saldo final 80. Un rechazo con saldo final 0 es fallo de integridad aunque el mensaje diga “rechazado”.',
    'Tabla A/B con mismo saldo, importe, verificación, esperado, mensaje y saldo final.',
    ['Mismas precondiciones en las dos versiones.','Contrasta contra contrato, no entre sí solamente.','Comprueba saldo tras cada rechazo.'],
    scenario('Límite 250 inclusive, verificación requerida, saldo 300. Caso 250 y caso 251 independientes.',
      [N('Saldo final esperado para 250',50),N('Saldo final esperado para 251',300)],
      'A rechaza 250 y conserva 300; B acepta 250 y deja 50. Ambas rechazan 251, pero B deja saldo 49.',
      [V('A, 250',false),V('B, 250',true),V('B, 251',false)],
      'Nueva versión C: 200 con saldo 180, verificación sí. El contrato no cambió.',
      [C('Resultado','Rechazo por saldo','Aceptada','Rechazo por límite'),N('Saldo esperado',180)],
      'B confirma el límite pero introduce una pérdida en rechazo. La decisión debe separar estos resultados.'));
  row(33,'Auditar cobertura de IA por dimensiones independientes y añadir casos que cambien una condición.',
    'Muchos ejemplos de importe con verificación activa no cubren la dimensión autorización. Identifica qué variable permanece fija, prueba su inversa y comprueba el estado. El objetivo no es multiplicar casos sin aportar riesgo nuevo.',
    'Importes 1/10/20 con saldo suficiente no prueban saldo insuficiente, ni verificación negativa. Cambia una dimensión por vez para aislar el requisito.',
    'Matriz de cobertura con dos dimensiones ausentes, nuevos casos y estado posterior.',
    ['Identifica qué condición no varía.','Añade casos que de verdad contradicen la cobertura.','Incluye comprobación de integridad.'],
    scenario('IA propone 2, 50, 100 puntos; todos verificados, saldo 200. Contrato: 1 a 100 inclusive, verificación y saldo suficiente.',
      [C('Dimensión ausente 1','Verificación no activa','Importe medio','Máximo 100'),C('Dimensión ausente 2','Saldo insuficiente','Importe 50','Saldo 200')],
      'Con 50, no verificada, saldo 200: Aceptada y saldo 150. Con 50, verificada, saldo 30: Rechazada, saldo 30.',
      [V('No verificada',false),V('Saldo insuficiente',true)],
      'Nuevo control: 1 punto no verificado, saldo 1. Predice código de negocio y saldo final.',
      [C('Resultado','Rechazo','Aceptación'),N('Saldo final',1)],
      'Los casos nuevos detectan falta de autorización y verifican preservación de saldo, independientemente de importe.'));
  row(34,'Construir una tabla de decisiones exhaustiva para condiciones booleanas independientes.',
    'Una tabla de decisión combina condiciones con resultados; n condiciones binarias independientes tienen hasta 2^n combinaciones. Si una regla domina, marca las otras como indiferentes solo después de justificarlo.',
    'Para permitido = pago válido && hay cupo, cuatro combinaciones booleanas y solo una es permitida.',
    'Ocho combinaciones, predicción, observado y regla dominante; justifica cualquier reducción.',
    ['No omite combinaciones.','Distingue condición de resultado.','Indica por qué puede reducirse la tabla.'],
    scenario('Regla: pago válido Y usuario verificado Y saldo suficiente. Las tres condiciones son binarias independientes.',
      [N('Combinaciones posibles',8),N('Combinaciones admitidas',1),C('Pago falso, usuario y saldo verdaderos','Rechazo','Aceptación')],
      'Simulador acepta (verdadero,verdadero,verdadero) y (falso,verdadero,verdadero); rechaza las otras seis.',
      [N('Combinaciones aceptadas observadas',2),N('Combinaciones incorrectas',1)],
      'Nueva regla acceso: usuario verificado Y (tarjeta O código válido). Tres booleanos independientes.',
      [N('Combinaciones admitidas',3),C('No verificado con tarjeta y código','Rechazo','Aceptación')],
      'La primera tabla solo acepta T/T/T. La segunda admite las tres combinaciones con verificación y al menos una credencial.'));
  row(35,'Defender una suite de regresión con evidencia de límite, saldo y autorización.',
    'Una suite mínima se elige por riesgo y capacidad de detectar un fallo, no por cantidad de casos. Si un fallo puede mutar saldo además de mensaje, incluye ambas aserciones. El informe indica versión y evidencia de confirmación.',
    'Tres casos: máximo aceptado, transferencia por encima del saldo y sin verificación. Cambian condiciones independientes y los dos rechazos deben conservar saldo.',
    'Dossier bancario: matriz de decisiones, confirmación A/B y tres regresiones defendibles.',
    ['Cada caso tiene propósito y regla.','Incluye saldo antes/después.','Distingue riesgo abierto de corrección verificada.'],
    scenario('Límite máximo 300, saldo suficiente, verificada. A rechaza 300; B acepta. Hay dos riesgos: saldo negativizado y autorización ignorada.',
      [C('Confirmación original','300, verificada, saldo 400','301, saldo 400','1, sin verificar'),C('Regresión autorización','100, sin verificar, saldo 400','300, verificada, saldo 400','Color del mensaje')],
      'B: 300 con saldo 400 acepta y deja 100. Sin verificar 100 rechaza y conserva 400. 250 con saldo 200 acepta y deja -50.',
      [V('Confirmación 300',true),V('Regresión por saldo',false),C('Dictamen','Cerrar límite con evidencia y abrir defecto de saldo; bloquear B','Aprobar todo','Ignorar saldo')],
      'Nuevo caso C todavía no ejecutado: monto 201, saldo 200, verificada. ¿Qué salida esperas?',
      [C('Resultado','Rechazo','Aceptación'),N('Saldo posterior',200)],
      'Cerrar la incidencia original no valida la versión. La prueba futura C queda pendiente de ejecución.'));

  // S7 · Exploración, estados y reducción reproducible del defecto.
  row(36,'Ejecutar una misión exploratoria acotada con hipótesis, alternativas y bitácora.',
    'La exploración combina aprendizaje y prueba. Una misión fija riesgo, área, tiempo y evidencia; el tester adapta el recorrido al observar diferencias. Un hallazgo es una observación reproducible, no una lista de clics.',
    'Misión 10 min: buscar cancelación después de asignar transportista. Probar desde estado enviado y desde preparando; anotar cada estado y tiempos.',
    'Carta de misión, dos recorridos, bitácora y sugerencia de siguiente investigación.',
    ['Misión acotada a un riesgo.','Registra versiones, estados y acciones.','Comunica también qué no exploraste.'],
    scenario('Servicio de envíos: se puede cancelar antes de despachar; despachado no admite cancelar. Tu misión de 10 min es investigar cancelaciones indebidas.',
      [C('Ruta 1','Preparar, despachar, cancelar','Cambiar color','Consultar ayuda'),C('Ruta de control','Preparar, cancelar antes de despacho','Repetir exactamente ruta 1','Hacer una captura sin estado')],
      'Versión V2: ruta 1 acaba Cancelado; ruta de control también. La regla solo permite la segunda.',
      [V('Ruta 1',false),V('Ruta control',true)],
      'Nueva hipótesis: cancelar después de Entregado. El contrato tampoco lo permite.',
      [C('Resultado esperado','Permanece Entregado','Cancelado'),C('Prioridad de trabajo','Registrar y ejecutar este caso como extensión de misión','Afirmar que falló sin ejecutarlo')],
      'La misión identifica un área y control. Solo las rutas ejecutadas producen evidencia; otras hipótesis quedan pendientes.'));
  row(37,'Representar transiciones permitidas y comprobar que las inválidas conservan el estado.',
    'Una máquina de estados tiene estados y eventos; un mismo evento puede ser válido en un estado e inválido en otro. Los estados terminales no permiten avanzar salvo una regla explícita. Verifica estado posterior, no solo el mensaje.',
    'Nuevo → Preparado → Enviado. Enviar desde Nuevo no debe saltar a Enviado. Si Cancelado es terminal, Preparar después no lo reabre.',
    'Diagrama o tabla de transiciones, ruta válida, salto prohibido y prueba desde estado terminal.',
    ['Lista origen, evento, destino esperado.','Incluye transición inválida y terminal.','Comprueba conservación de estado ante rechazo.'],
    scenario('Préstamo: Solicitado → Aprobado → Entregado → Devuelto. Cancelación solo en Solicitado; Cancelado terminal.',
      [C('Solicitado + Entregar','Solicitado','Entregado','Aprobado'),C('Aprobado + Entregar','Entregado','Solicitado','Devuelto'),C('Cancelado + Aprobar','Cancelado','Aprobado','Solicitado')],
      'V1 permite entregar directamente desde Solicitado y devuelve estado Entregado. En control, Aprobado + Entregar funciona.',
      [V('Salto directo',false),V('Ruta de control',true)],
      'Nueva transición: desde Entregado, Devolver; luego Aprobar desde Devuelto (terminal).',
      [C('Después de devolver','Devuelto','Cancelado','Aprobado'),C('Después de aprobar','Devuelto','Aprobado','Solicitado')],
      'Los estados terminales y saltos prohibidos son condiciones independientes que merecen pruebas propias.'));
  row(38,'Aislar una diferencia entre versiones manteniendo el recorrido y comparar contra el contrato.',
    'Cambia una variable por vez al investigar una diferencia. Si cambian versión, datos y precondición simultáneamente, el resultado no aísla ninguna. Conserva el historial de transiciones.',
    'A y B parten de Nuevo; se prepara, envía y cancela. Si A acaba Cancelado y B En reparto, compara ambos con el requisito, no con la supuesta calidad de B.',
    'Historial A/B con misma entrada, estado inicial, pasos, esperado y conclusión limitada.',
    ['Mantiene estado inicial y secuencia.','Localiza primer punto de diferencia.','Relaciona ese punto con el requisito.'],
    scenario('Contrato: solicitado → procesando → enviado; cancelar es válido en solicitado/procesando, no en enviado. Ambas versiones parten de solicitado.',
      [C('Ruta que aísla cancelación tras envío','Procesar, enviar, cancelar','Cancelar, procesar','Enviar directamente'),C('Estado final previsto','Enviado','Cancelado','Solicitado')],
      'A: procesando, enviado, cancelado. B: procesando, enviado, enviado.',
      [V('A',false),V('B',true),C('Primera diferencia','Cancelar desde enviado','Procesar','Enviar')],
      'Nueva prueba independiente: solicitado, procesar, cancelar. ¿Qué pasa en la referencia?',
      [C('Estado esperado','Cancelado','Enviado','Procesando'),C('Propósito','Regresión de cancelación permitida','Confirmación del fallo tras envío','Prueba de color')],
      'Hay una diferencia al cancelar desde enviado; un caso relacionado verifica que B no bloquea la cancelación permitida.'));
  row(39,'Revisar un informe generado por IA y separar observación, diagnóstico y alcance.',
    'Un informe puede tener pasos correctos y conclusión injustificada. El síntoma no prueba qué componente interno lo causó. Una afirmación universal debe restringirse a los datos y versión realmente comprobados.',
    '“La API nunca guarda porque su base de datos está rota”. Evidencia: una reserva en V1 no aparece tras recargar. El motivo interno sigue desconocido.',
    'Informe IA marcado: hechos respaldados, inferencias, errores y ticket corregido.',
    ['Identifica afirmaciones que exceden la evidencia.','Incluye contraejemplo y versión.','Evita inventar causa interna.'],
    scenario('Regla: cancelar desde Nuevo y Preparando se permite; desde En reparto se bloquea. IA dice “V1 nunca permite cancelar y falla la base de datos”.',
      [C('Caso para refutar “nunca”','Nuevo + Cancelar','En reparto + Cancelar','Entregado + Entregar'),C('¿Está demostrada la causa interna?','No','Sí')],
      'V1: Nuevo + Cancelar → Cancelado; En reparto + Cancelar → Cancelado.',
      [V('Nuevo + Cancelar',true),V('En reparto + Cancelar',false),C('Informe corregido','V1 admite cancelar en En reparto indebidamente; causa desconocida','Nunca cancela','La base de datos está rota')],
      'Nuevo caso V2: Preparando + Cancelar acaba Cancelado. ¿Qué alcance puedes afirmar?',
      [C('Conclusión','En este caso la cancelación permitida funciona','Todas las cancelaciones funcionan','No hay defectos internos')],
      'El primer caso refuta “nunca”; el segundo demuestra un incumplimiento concreto, no su causa.'));
  row(40,'Minimizar una secuencia sin eliminar precondiciones necesarias para el síntoma.',
    'La reducción parte de un recorrido que reproduce. Elimina una acción a la vez, reinicia y verifica que el fallo aún sucede con los mismos datos. La mínima secuencia es relativa al estado inicial elegido.',
    'Desde Nuevo, abrir ayuda, preparar, enviar y cancelar reproduce. Si quitar abrir ayuda conserva el síntoma, elimina ese paso; no borres enviar si es necesario.',
    'Recorrido original, reducciones probadas, mínimo reproducible y control negativo.',
    ['Reinicia para cada intento.','Elimina un paso por vez y observa.','Mantén el estado inicial explícito.'],
    scenario('En V1, desde Nuevo, Ver ayuda → Preparar → Enviar → Cancelar produce Cancelado indebido. Preparar lleva a Preparando; Enviar solo es válida desde Preparando.',
      [C('Primer candidato a eliminar','Ver ayuda','Enviar','Cancelar'),C('Estado esperado tras intentar cancelar después de enviar','En reparto','Cancelado','Nuevo')],
      'Sin Ver ayuda, Preparar → Enviar → Cancelar reproduce. Sin Enviar, Preparar → Cancelar es una cancelación válida.',
      [N('Acciones mínimas comprobadas desde Nuevo',3),C('Acción necesaria','Enviar','Ver ayuda','Cambiar nombre')],
      'Si el estado inicial autorizado ya es En reparto, ¿cuántas acciones son necesarias para intentar reproducir el mismo síntoma?',
      [N('Acciones',1),C('Precondición que debe documentarse','En reparto al comenzar','Nuevo al comenzar')],
      'Reducir depende del estado inicial; la acción de cancelar basta desde En reparto, pero no desde Nuevo.'));
  row(41,'Redactar una incidencia defendible con gravedad, prioridad, confirmación y regresión.',
    'Gravedad describe el impacto técnico o comercial del síntoma; prioridad pondera urgencia y exposición. Una reproducción mínima y un control permiten comprobar un arreglo y decidir si queda riesgo.',
    'Un pedido ya enviado desaparece por cancelación indebida. Es grave si pierde trazabilidad; prioridad depende de frecuencia y alcance. Verificarlo en B no basta si el recorrido normal deja de funcionar.',
    'Ticket mínimo, evidencia A/B, riesgo, retest y una regresión de entrega válida.',
    ['Los pasos reproducen el síntoma.','Distingue impacto de causa y urgencia.','Incluye confirmación y regresión diferentes.'],
    scenario('Contrato: tras envío, cancelar conserva En reparto. V1: envío→cancelación termina Cancelado. V2 candidata: misma secuencia conserva En reparto.',
      [C('Estado esperado V1','En reparto','Cancelado'),C('Clase del retest V2','Confirmación','Humo','Exploración sin objetivo')],
      'V2 confirma el caso original; pero En reparto + Entregar también conserva En reparto en vez de Entregado.',
      [V('Confirmación original',true),V('Regresión de entrega',false),C('Recomendación','Cerrar original con evidencia y abrir incidencia de entrega','Aprobar toda V2','Reabrir cancelación sin evidencia')],
      'Futura V3: pedido en Preparando, cancelar debe acabar Cancelado. Aún no ejecutado.',
      [C('Esperado','Cancelado','En reparto'),C('Estado de prueba','Pendiente','Pasa','Falla')],
      'El arreglo original y una regresión nueva se documentan separadamente. No se puede aprobar V3 sin prueba.'));

  // S8 · Integración, cobertura y decisión defendida.
  row(42,'Seleccionar pruebas de humo que habiliten la investigación y cubran el flujo crítico.',
    'El humo es una batería corta que decide si la versión merece pruebas más profundas. No debe confundirse con cobertura completa. Incluye una operación crítica y un fallo controlado que compruebe integridad.',
    'Compra válida con cupo, pago rechazado sin consumir inventario, acceso al ticket emitido. Si no se puede comprar, el resto de la suite quizá está bloqueado.',
    'Tres pruebas de humo con finalidad, datos iniciales, resultado e incidencia bloqueante si procede.',
    ['Prioriza camino de negocio y pérdida de estado.','Usa casos independientes.','Explica cuándo detener o ampliar.'],
    scenario('Taquilla ficticia: máximo 4 entradas, aforo 6. Solo pago aprobado consume plazas y emite entradas. Cada caso independiente.',
      [N('Aforo tras compra de 2 pagadas',4),N('Aforo tras pago rechazado de 1',6),C('Caso imprescindible','Compra válida y emisión','Cambiar tipografía','Consultar título')],
      'T1 compra 2 pagadas → emite 2, aforo 4. T2 pago rechazado → no emite, aforo 5.',
      [V('T1',true),V('T2',false),C('Conclusión','Riesgo crítico de inventario, registrar antes de avanzar','Humo completamente aprobado','El pago rechazado pasó todo')],
      'Nuevo caso: aforo 3, compra de 3 pagadas. Contrato permite hasta 4.',
      [N('Aforo final',0),C('Compra','Confirmada','Rechazada')],
      'El humo cubre tanto venta válida como rechazo con estado intacto. Un pago fallido no consume cupo.'));
  row(43,'Diseñar una matriz combinatoria de casos sin redundancia y añadir clases frontera.',
    'Una cobertura combinatoria distingue dimensiones y cruces; su tamaño es producto de niveles si todas son independientes. No todas las combinaciones tienen igual riesgo, pero las excluidas deben justificarse.',
    'Tres cantidades, dos aforos y dos estados de pago dan 12 combinaciones. Casos 0 y máximo+1 fuera de la matriz prueban clases inválidas.',
    'Plan de 15 casos, resultado esperado por combinación y tres extras justificados.',
    ['Cuenta combinaciones y detecta duplicados.','Incluye fronteras excluidas y agotamiento.','Cada fila tiene propósito verificable.'],
    scenario('Venta: cantidades 1, 3, 5; aforo 2/6; pago sí/no. Contrato permite hasta 5 y consume solo con pago aceptado.',
      [N('Combinaciones base',12),C('Caso adicional útil','Cantidad 0','Repetir 1/2/no','Cambiar color del botón')],
      'Plan del equipo: 12 filas base, añade 0, 6 y repite exactamente 5/6/sí.',
      [N('Casos únicos en el plan',14),C('Sustitución del duplicado','Compra que agote exactamente un aforo 4 (4/4/sí)','Repetir 5/6/sí','Eliminar fronteras')],
      'Nueva matriz: 4 cantidades, 2 aforos, 2 estados de pago. Añade 2 casos distintos externos.',
      [N('Base',16),N('Total de casos únicos',18)],
      '3×2×2=12; el duplicado no aporta cobertura nueva. Los extras deben probar reglas que la matriz no alcanza.'));
  row(44,'Verificar la confirmación de una frontera y una regresión de estado en versiones distintas.',
    'Un caso que confirmaba un defecto se conserva como protección de futuro. La regresión revisa rutas relacionadas que antes eran correctas. Fijar precondiciones evita atribuir al cambio una diferencia debida al entorno.',
    'A bloquea el máximo permitido; B acepta. Se confirma. Si B resta inventario al rechazar pago, surge una nueva regresión que requiere otro ticket.',
    'Comparación A/B de confirmación y regresión con aforo inicial/final y recomendación.',
    ['Ejecuta exactamente el caso original.','Incluye ruta de pago rechazado.','No equipara confirmación con aprobación.'],
    scenario('Taquilla admite 1–5, aforo 8, solo pago aprobado consume. A rechaza 5; B debe corregir. Otra ruta: 2 entradas con pago rechazado.',
      [N('Saldo de plazas tras 5 pagadas',3),N('Tras 2 no pagadas',8)],
      'A: 5 pagadas rechazada, 8 plazas; B: confirmada, 3 plazas. A: 2 no pagadas rechazada, 8 plazas; B: rechazada, 6 plazas.',
      [V('B confirmación',true),V('B regresión',false),C('Decisión','Cierra límite con evidencia y abre incidencia de inventario','Todo aprobado','Ignora el pago')],
      'Nueva C todavía sin ejecutar: aforo 5, compra 5 pagadas y otro caso independiente 5 no pagadas.',
      [N('Esperado pagadas',0),N('Esperado no pagadas',5)],
      'El primer caso confirma máximo; el segundo expone efecto secundario. C permanece pendiente aunque predigas el esperado.'));
  row(45,'Auditar cobertura de IA y exigir aserciones sobre inventario, emisión y estado de pago.',
    'Una aserción visible puede ser verdadera mientras falla el contrato. Examina los efectos secundarios que debían permanecer o cambiar, no solo el mensaje. Añade controles independientes de lo que la IA supuso.',
    'El pago muestra Rechazado y no emite entrada, pero reduce cupo. La prueba que solo busca Rechazado pasa falsamente respecto al contrato completo.',
    'Propuesta IA original, tres aserciones explícitas, evidencia y decisión de cobertura.',
    ['Comprueba mensaje, entradas emitidas e inventario.','Conserva datos y versión.','Identifica qué dejó sin demostrar la IA.'],
    scenario('Taquilla: aforo 9, 3 entradas, pago rechazado. La IA propone comprobar solo que aparece “Pago rechazado”.',
      [N('Entradas emitidas esperadas',0),N('Aforo final esperado',9),C('Comprobación que falta','Consultar inventario y emisiones','Color del mensaje','Volver a buscar “Pago rechazado”')],
      'Observado: “Pago rechazado”, 0 emitidas, aforo 6.',
      [V('Mensaje',true),V('Emisión',true),V('Inventario',false)],
      'Nueva venta aprobada de 4 con 7 plazas, consulta el inventario y emisiones.',
      [N('Emisiones esperadas',4),N('Aforo final esperado',3)],
      'El mensaje y emisión correctos no compensan el fallo de estado. Una prueba generada por IA debe verificar todos los efectos relevantes.'));
  row(46,'Recomendar publicación o bloqueo según evidencia de riesgo crítico e incertidumbre.',
    'Un dictamen combina resultados, impacto, alcance y una condición de reconsideración. Los casos bloqueados y no ejecutados no cuentan como éxitos. La decisión final corresponde a la responsabilidad de lanzamiento.',
    '14 de 15 pasan, pero el restante consume inventario sin venta. El error afecta disponibilidad y requiere corrección, confirmación y regresiones antes de recomendar salida.',
    'Resumen ejecutivo con estados, dos riesgos, recomendación y criterios de salida comprobables.',
    ['Los totales cuadran y los pendientes se distinguen.','Prioriza impacto, no solo tasa.','Define una condición de salida verificable.'],
    scenario('Batería de 15 casos: 12 pasan, 1 falla por consumir cupo sin pago, 1 bloqueado por datos y 1 sin ejecutar.',
      [N('Casos con veredicto pasa o falla',13),N('Casos fallados',1),N('Sin resultado concluyente',2)],
      'Un asistente recomienda “14 de 15 correctos, publicar; el único fallo no muestra error”.',
      [V('Cómputo del asistente',false),C('Recomendación','Bloquear por pérdida de cupo; corregir y cubrir pendientes','Aprobar por mayoría','Tratar bloqueados como Pasa')],
      'C corrige el caso, pero falta comprobar una compra pagada y repetir los bloqueados.',
      [C('Siguiente paso','Confirmación + regresión y ejecución pendiente','Publicar sin pruebas','Reabrir todo sin comprobar'),C('Conclusión actual','Validación aún incompleta','Versión aprobada')],
      'Son 12 pases, un fallo y dos sin conclusión. La ausencia de mensaje no elimina la pérdida de inventario.'));
  row(47,'Defender una auditoría integral con caso nuevo, evidencia trazable y límites explícitos.',
    'Una auditoría reconstruye qué se prometió, cómo se probó, qué se observó en una versión concreta y qué riesgo queda. El portfolio no es un recuento: demuestra selección, ejecución, diagnóstico y decisión reproducibles.',
    'Un informe cita R1, TC07, versión B, datos y resultado. Una propuesta C todavía sin ejecutar se marca pendiente, no como mejora comprobada.',
    'Dossier final: 15 casos, dos informes, dictamen por versión, mínimo tres pruebas nuevas y defensa de limitaciones.',
    ['Rastrea cada conclusión a un caso y versión.','Separa observación, hipótesis y recomendación.','Un tercero puede repetir el caso crítico sin instrucciones adicionales.'],
    scenario('Nuevo servicio de taquilla (sin usar el taller anterior): capacidad 7, máximo 3 unidades, solo pago aprobado emite y reduce aforo. Cada caso independiente: 3 pagadas, 4 pagadas, 2 no pagadas.',
      [N('Aforo esperado 3 pagadas',4),N('Aforo esperado 4 pagadas',7),N('Aforo esperado 2 no pagadas',7)],
      'Versión Q: caso 1 confirma, emite 3, aforo 4; caso 2 rechaza, emite 0, aforo 7; caso 3 rechaza, emite 0, aforo 5.',
      [V('TC1',true),V('TC2',true),V('TC3',false),C('Riesgo crítico','Pérdida de cupo sin venta','Exceso de cantidad en TC2','El caso 1 pierde entradas')],
      'Para una versión R hipotética, conserva el contrato. Caso frontera de 3 pagadas con aforo 3; caso de 3 no pagadas con aforo 3; caso de 4 pagadas con aforo 7. No se han ejecutado.',
      [N('Aforo esperado caso frontera',0),N('Aforo esperado rechazo de pago',3),N('Aforo esperado máximo inválido',7),C('Estado de los tres','Pendientes de ejecutar','Aprobados','Fallados')],
      'El caso 3 prueba un incumplimiento de integridad; la recomendación sobre Q debe incluirlo. R solo tiene pruebas diseñadas, no evidencia.'));
  // La recuperación se hace antes de ver la explicación, sin convertir un autoinforme en nota.
  const recalls=[
    'Piensa en una situación en la que cumplir la especificación y satisfacer al usuario no sean lo mismo.',
    'Formula un resultado esperado independiente de lo que observaste ayer.',
    '¿Qué datos necesita alguien que no ha visto tu prueba de ayer para reproducirla?',
    'Recuerda un caso fallado y otro válido: ¿qué conservarías después de un arreglo?',
    '¿Por qué un test que rechaza una entrada inválida puede pasar?',
    'Sin apuntes, distingue confirmación y regresión con un ejemplo.',
    '¿Por qué un dato de formulario que parece un número podría comportarse como texto?',
    'Predice qué ocurre con "7" + 2 y con Number("7") + 2.',
    '¿Qué diferencia hay entre una condición que incluye el límite y otra que lo excluye?',
    '¿Qué diferencia hay entre mostrar un dato y devolverlo mediante return?',
    'Traza a mano el contador para [true,false,true].',
    'Explica por qué una salida correcta para un solo dato no demuestra una función.',
    'Explica la diferencia entre un dato de entrada y un resultado comprobado.',
    '¿Qué demuestra una recarga y qué no demuestra?',
    '¿Qué acción de un botón necesita una comprobación posterior?',
    'Recupera la diferencia entre número 0 y cadena "0".',
    '¿Basta un código HTTP 201 para aprobar una reserva? ¿Qué falta?',
    'Si cambia el código de una prueba, ¿cómo reproducirías el resultado de ayer?',
    'Recuerda qué significa distinguir observación de hipótesis.',
    '¿Qué haces cuando una fuente no dice la respuesta?',
    '¿Por qué una respuesta convincente puede ser incorrecta?',
    'Construye dos criterios binarios para una respuesta de soporte.',
    '¿Cuánto es 3 de 5? ¿Qué no permite concluir ese porcentaje?',
    'Distingue una mejora y una regresión entre dos versiones.',
    'Recupera una regla ambigua de la semana 1 y convierte sus interpretaciones en una prueba.',
    '¿Qué resultado exacto distingue un criterio de una opinión?',
    '¿Por qué una prueba que pasa puede no tener el mismo riesgo que otra?',
    'Recuerda una afirmación no respaldada de IA y la prueba que la refutaría.',
    '¿Qué condición inicial necesita una reproducción independiente?',
    '¿Cómo vincularías un ticket con el requisito que incumple?',
    'Recuerda la diferencia entre entrada inválida y prueba fallida.',
    'Formula tres valores fronterizos para un máximo de 12 enteros.',
    '¿Qué comprueba una confirmación tras un arreglo?',
    '¿Qué falta si todas las pruebas comparten la misma autorización?',
    '¿Cuántas combinaciones forman dos condiciones binarias independientes?',
    'Explica por qué un mensaje de rechazo correcto no basta.',
    'Define una misión de prueba acotada al riesgo de pérdida de datos.',
    '¿Qué debe pasar con el estado tras una acción rechazada?',
    '¿Por qué debes usar los mismos datos al comparar versiones?',
    'Distingue un hecho observado de una causa interna supuesta.',
    '¿Qué dato del ticket permite reiniciar un caso?',
    'Explica gravedad, prioridad y confirmación sin confundirlas.',
    '¿Qué casos esenciales elegirías antes de probar una versión nueva?',
    '¿Cómo se multiplica una matriz de 3 valores y 2 condiciones binarias?',
    'Recuerda una confirmación que no garantice que la versión esté lista.',
    '¿Qué aserción faltaría si solo compruebas el mensaje de éxito?',
    '¿Una tasa del 90 % permite publicar siempre? Justifica.',
    '¿Qué diferencia hay entre un caso diseñado, uno ejecutado y uno aprobado?'
  ];
  const ids=rows.map((r,id)=>r.caseData?id:null).filter(id=>id!==null);
  const fields=(list,id,stage)=>list.map((f,i)=>{
    if(!f.wrong)return f;
    const options=[...f.wrong],key=(id+stage*5+i*7)% (options.length+1);
    options.splice(key,0,f.correct);
    return {label:f.label,options,expected:String(key)};
  });
  const steps=id=>{
    const r=rows[id],c=r?.caseData;if(!c)return [];
    return [
      {title:'Predice a partir del contrato',body:c.contract+'\nRegistra tus expectativas antes de observar la ejecución.',fields:fields(c.predict,id,0),hint:'Vuelve a leer la regla y distingue datos, condiciones y resultado esperado.'},
      {title:'Contrasta la evidencia simulada',body:c.observed+'\nCompara contra la regla, incluso si tu predicción inicial era distinta.',fields:fields(c.judge,id,1),hint:'Comprueba cada consecuencia observable; no des por pasada una prueba solo por el mensaje.'},
      {title:'Transfiere a datos nuevos',body:c.transfer+'\nResponde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.',fields:[...fields(c.apply,id,2),{label:'Justifica tu decisión o indica el siguiente paso reproducible',kind:'textarea',max:1500}],hint:'Aplica la regla a estas entradas nuevas sin asumir que una versión ha sido probada.'}
    ];
  };
  function grade(id,a){
    const list=steps(id);if(list.length!==a.answers.length)return null;
    let score=0,max=0;const feedback=[];
    list.forEach((q,i)=>q.fields.forEach((f,j)=>{
      if(f.expected===undefined)return;max++;
      const actual=a.answers[i][j];
      const hit=f.kind==='integer'?Number(actual)===Number(f.expected):actual===f.expected;
      if(hit)score++;
      feedback.push(f.label+': esperado '+(f.options?f.options[+f.expected]:f.expected)+'; tu respuesta '+(f.options?f.options[+actual]:actual)+'.');
    }));
    return {score,max,critical:score===max,pass:score===max,assisted:a.hints.length>0,feedback:[rows[id].caseData.feedback,...feedback,'La justificación escrita no se puntúa automáticamente. Rúbrica del entregable: '+rows[id].rubric.join(' · ')]};
  }
  // Controles acumulativos: preguntas de aplicación sobre situaciones nuevas,
  // no respuestas copiadas de la ficha ni del caso independiente.
  const quizzes=[
    [
      ["Un requisito dice «descuento pronto». El producto aplica descuento hoy. ¿Hay un defecto demostrado?", "Falta precisar cuándo se activa el descuento.", "Hoy queda fuera del plazo previsto.", "Aplicarlo hoy confirma el requisito para cualquier fecha.", "Antes de determinar un defecto necesitamos aclarar el criterio."],
      ['Un máximo inclusivo de 8 rechaza 9. ¿Qué veredicto tiene esa prueba?', 'Pasa', 'Falla', 'Bloqueada', 'La entrada es inválida y el rechazo es el comportamiento esperado.'],
      ["Un ticket dice «a veces no carga». ¿Qué información permite reproducirlo?", "Versión, estado inicial, datos, pasos y contraste entre resultado esperado y observado.", "Versión, prioridad, equipo, fecha, entorno y número de incidencias.", "Versión, hora, pantalla final, frecuencia y responsable de guardia.", "El revisor necesita condiciones y evidencia concretas."],
      ["Se corrige el doble cobro; ahora no aparece el recibo. ¿Cómo clasificarlo?", "Cobro corregido y posible regresión del recibo.", "Cobro aún duplicado porque no se ha generado el recibo.", "Cobro y recibo confirmados al corregirlo.", "Se separan el síntoma corregido y el nuevo."],
      ["De diez pruebas, ocho pasan y dos están bloqueadas por datos. ¿Cuál es la conclusión?", "Ocho pasan y dos quedan pendientes de evaluar.", "Ocho pasan y dos demuestran un defecto en el producto.", "Las diez pasan porque no se observó ningún fallo.", "Bloqueado no es pasa ni falla."],
    ],[
      ["Con x = \"06\", ¿qué devuelven Number(x) + 2 y \"00\" + x, en ese orden?", "8 y \"0006\"", "\"062\" y \"006\"", "8 y \"006\"", "La cantidad suma dos. La etiqueta conserva el cero inicial y añade el prefijo."],
      ['Regla activo && puntos >= 40. ¿Qué caso distingue cambiar && por ||?', 'Activo=false, puntos=41', 'Activo=true, puntos=41', 'Activo=false, puntos=39', 'Solo OR admitiría al usuario inactivo con puntuación suficiente.'],
      ['function f(n) { console.log(n*2); } ¿Qué recibe quien llama f(2)?', 'undefined', '4', 'true', 'Imprimir no retorna un valor.'],
      ['Contador inicia 0 y suma solo en true. Para [false,true,true,false], ¿resultado?', '2', '4', '1', 'Hay dos valores true.'],
      ["Función devuelve 0 para total=0, pero contrato exige null. ¿Qué revela el caso?", "Fallo lógico al tratar el denominador cero.", "Error de sintaxis al interpretar la función de cálculo.", "Excepción en ejecución antes de devolver un resultado.", "Se incumple el retorno exigido por contrato."],
    ],[
      ["Una biblioteca presta un ejemplar. La interfaz muestra 4 disponibles y una consulta nueva devuelve 5. ¿Qué debe incluir el informe?", "Ambos valores, hora de cada lectura, ejemplar y repetición sin caché.", "El último valor y la hora, descartando la pantalla anterior.", "Fallo de escritura confirmado y captura de la primera pantalla.", "La discrepancia es observable. Antes de atribuir una causa, comprueba que ambas lecturas se refieren al mismo ejemplar y momento."],
      ["Dos sucursales tienen un botón Solicitar. El orden cambia al buscar. ¿Qué prueba identifica la solicitud correcta?", "Acotar por sucursal y comprobar la sucursal del recibo.", "Usar el primer botón y comprobar el recibo.", "Buscar el botón por texto y comprobar el total de ejemplares.", "Un recibo de otra sucursal también puede parecer válido. La aserción debe incluir la identidad de la sucursal elegida."],
      [  "El servicio exige un entero positivo y rechaza tipos incorrectos con 400 sin modificar las existencias. Envías {\"copies\":\"1\"}. Recibes 400 y el stock pasa de 3 a 2. ¿Cómo lo registras?",  "El rechazo cumple, pero falla la conservación del stock",  "El rechazo es incorrecto porque el JSON tiene sintaxis válida",  "El caso pasa porque el estado HTTP coincide con lo previsto",  "Las comillas indican texto. Comprueba por separado la respuesta y el efecto sobre los datos en un entorno aislado."],
      ["Un agente informa de una sola reserva tras observar 201 y un identificador. El contrato exige que no haya duplicados. ¿Qué prueba falta?", "Contar reservas nuevas del usuario para ese libro frente al estado previo.", "Leer dos veces el identificador de la respuesta y comparar los campos devueltos.", "Repetir la petición de reserva y comparar el identificador con el de la primera.", "Leer un identificador no descarta otro distinto. Repetir la escritura alteraría el estado que intentas medir."],
      [  "Registras el caso A con git add informe.md. Después añades B al archivo y ejecutas git commit sin opciones. ¿Cómo comprueba otra persona qué se registró?",  "Leer informe.md en ese commit y comprobar que contiene A y que B quedó fuera",  "Abrir el archivo de trabajo actual y dar por registrados A y B",  "Consultar el último cambio remoto porque git commit lo sincroniza",  "git add prepara una instantánea. El commit local conserva la versión preparada. git diff permite detectar el cambio pendiente."]
    ],[
      ['Fuente: «máximo 4 reservas». Respuesta: «el uso es gratis». ¿Qué calificación?', 'No respaldada por la fuente', 'Contradice un precio explícito', 'Es correcta porque suena razonable', 'No se indica precio.'],
      ["Un prompt ignora una excepción que cambia el resultado. ¿Qué corriges?", "Incluir la excepción y pedir que se abstenga si faltan datos.", "Mantener la regla general y exigir una respuesta breve.", "Añadir ejemplos normales y pedir siempre un sí o un no.", "La excepción debe entrar en el contexto."],
      ['Cinco respuestas, tres cumplen todos los criterios. ¿Tasa?', '60 %', '3 %', '80 %', '3/5×100=60.'],
      ["A pasa X y falla Y. B falla X y pasa Y. ¿Conclusión?", "Una mejora y una regresión con igual tasa.", "Sin cambios en ninguna consulta.", "Mejora global porque B resuelve el fallo anterior.", "Comparar por caso detecta cambios ocultos en la media."],
      ['B pasa 9 de 10 preguntas seleccionadas. ¿Qué puedes afirmar?', '9/10 en esta muestra y rúbrica', '90 % garantizado en usuarios reales', 'Ninguna respuesta futura fallará', 'La cobertura depende del conjunto seleccionado.']
    ],[
      ['“Cancelar con suficiente aviso”. ¿Qué pregunta produce un criterio comprobable?', '¿Cuántas horas y se incluye el límite?', '¿Qué color tiene la página?', '¿Quién escribió la regla?', 'Magnitud, unidad e inclusión hacen observable el resultado.'],
      ['Desde 36 h inclusive se devuelve todo; petición a 36 h. ¿Esperado?', 'Devolución completa', 'Ninguna', 'Datos insuficientes para la frontera', 'La igualdad está explícita.'],
      ['Riesgos A=5×2 y B=3×4. ¿Qué dice la matriz?', 'B tiene mayor puntuación estimada; documentar incertidumbre', 'A siempre es menor riesgo real', 'La matriz garantiza frecuencia', '12>10, pero son estimaciones.'],
      ['IA dice que siempre se retiene todo; contrato retiene una noche. ¿Mejor contraejemplo?', 'Estancia de tres noches', 'Estancia de una noche', 'No cancelar', 'En tres noches las hipótesis producen importes distintos.'],
      ['R1 tiene TC ejecutado; R2 tiene TC diseñado; R3 no tiene TC. ¿Cuántos requisitos tienen evidencia?', 'Uno', 'Dos', 'Tres', 'Diseño no es ejecución.']
    ],[
      ['Saldo suficiente, máximo 400. ¿Qué par prueba una frontera superior?', '400 y 401', '390 y 391', '100 y 200', 'Se incluye el propio máximo y el primer valor fuera.'],
      ['Solicitud inválida por autorización: el mensaje rechaza y el saldo baja. ¿Veredicto?', 'Falla por efecto secundario', 'Pasa', 'No evaluable', 'Una operación rechazada conserva el saldo.'],
      ['Casos solo verificados con saldo suficiente. ¿Qué dimensión queda sin probar?', 'Sin verificar y saldo insuficiente', 'El mismo importe otra vez', 'La hora del reloj', 'Cambiar esas condiciones amplía la cobertura.'],
      ['Tres condiciones binarias independientes, todas deben ser verdaderas. ¿Cuántas combinaciones pasan?', '1 de 8', '3 de 6', '8 de 8', 'Hay ocho combinaciones; solo T/T/T cumple.'],
      ['B corrige el máximo pero acepta con saldo insuficiente. ¿Dictamen?', 'Confirmación original y fallo de regresión; no aprobar B aún', 'Aprobar por corrección', 'Reabrir todo sin pruebas', 'Separa los dos defectos y sus evidencias.']
    ],[
      ['Una misión dice «explorar todo». ¿Cómo hacerla útil?', 'Acotar riesgo, tiempo, zona y registro', 'Añadir más páginas', 'Eliminar la documentación', 'Una misión concreta permite evaluar alcance.'],
      ['Estado terminal Cancelado + Enviar. ¿Resultado bajo un contrato terminal?', 'Permanece Cancelado', 'Enviado', 'Nuevo', 'La acción inválida no reabre el pedido.'],
      ['A y B tienen datos distintos. ¿Cómo aislar versión?', 'Restablecer mismo estado, entrada y secuencia', 'Comparar sólo capturas', 'Cambiar simultáneamente el caso', 'Mantener variables constantes aísla la versión.'],
      ['Un informe atribuye un síntoma a SQL sin inspección. ¿Qué corriges?', 'Documentar síntoma y marcar causa no verificada', 'Conservar SQL como hecho', 'Eliminar los pasos', 'Las observaciones no prueban una causa interna.'],
      ['Quitas un paso y el síntoma ya no aparece. ¿Qué haces?', 'Conservar el paso o revisar la precondición', 'Eliminarlo igualmente', 'Afirmar que V2 lo arregló', 'La reducción debe mantener la reproducción.']
    ],[
      ['Pago rechazado sin entradas emitidas, aforo baja de 7 a 6. ¿Qué falla?', 'Integridad de inventario', 'El código de color', 'Nada', 'No debe consumirse aforo sin venta válida.'],
      ['4 cantidades × 2 aforos × 2 pagos. ¿Cuántas combinaciones independientes?', '16', '8', '10', 'Producto cartesiano 4×2×2.'],
      ['Se corrige límite máximo; ¿qué regresión añade información?', 'Pago fallido mantiene aforo', 'Repetir exactamente el caso de confirmación', 'Abrir menú de ayuda', 'Comprueba un efecto secundario distinto del arreglo.'],
      ['Se verifica mensaje “rechazado”, pero no el estado. ¿Qué falta?', 'Aserción de aforo posterior y emisión', 'Otra aserción idéntica del mensaje', 'Mayor tiempo de espera fijo', 'Los efectos funcionales requieren evidencia.'],
      ['Versión futura C tiene tres pruebas diseñadas sin ejecutar. ¿Cómo reportarlas?', 'Pendientes de ejecución, no resultado', 'Aprobadas porque se diseñaron', 'Fallidas todas', 'No atribuir una ejecución inexistente.']
    ]
  ];
  const quizFor=w=>quizzes[w].map(([q,right,a,b,explain],i)=>{const options=[a,b],correct=(w*2+i*5+1)%3;options.splice(correct,0,right);return [q,options,correct,explain];});
  const firstWeek=[
    {goal:'Convertir requisitos ambiguos del gimnasio en criterios comprobables y distinguir falta de evidencia de defecto.',artifact:'Preguntas a Producto con dos interpretaciones, ocho predicciones, ocho juicios observados y tres riesgos justificados.',rubric:['Cada pregunta separa dos comportamientos y datos concretos.','Distingue incumplimiento, falta de regla y evidencia incompleta.','Prioriza riesgos por impacto sobre socios y aforo.'],task:'Resuelve la reunión del gimnasio: pregunta, predice antes de observar y prioriza riesgos.',recall:'Sin apuntes, ¿qué diferencia hay entre una expectativa, una regla acordada y un defecto?',minutes:45},
    {goal:'Diseñar una batería de fronteras y particiones que detecte las siete versiones defectuosas del aparcamiento.',artifact:'Batería de hasta diez casos, entradas, importes o rechazo esperados, resultados y reglas diagnosticadas.',rubric:['Incluye vecinos de fronteras, límites y entradas inválidas.','Calcula cada importe desde el contrato; comprueba el máximo antes del descuento.','Explica cada mutante detectado y conserva la primera batería.'],task:'Diseña y ejecuta tu batería de aparcamiento. Usa el feedback para aprender; para acreditar, resuelve una variante nueva sin corregir la primera batería después de observar.',recall:'Del gimnasio: ¿por qué cancelar justo en el límite es un buen caso?',minutes:45},
    {goal:'Reproducir dos defectos del restaurante con pasos mínimos y distinguir una queja que cumple la regla.',artifact:'Dos tickets independientes con versión/estado inicial, pasos mínimos, datos, esperado, observado, impacto y prioridad; respuesta a Soporte.',rubric:['Cada ticket reproduce desde cero sin pasos sobrantes.','Diferencia síntoma observado de causa supuesta.','Argumenta por qué el recorte de nombre no incumple el contrato.'],task:'Explora reservas del restaurante y reduce los pasos de reproducción para enviar dos incidencias; responde a la tercera queja.',recall:'¿Qué datos exactos necesita otra persona para reproducir tu prueba de ayer?',minutes:50},
    {goal:'Priorizar humo, confirmación y regresión dentro de 25 minutos y adaptar el plan al aviso de Producto.',artifact:'Plan inicial y revisado con tiempo y razones, predicciones, veredictos de C, ticket del nuevo fallo y recomendación de salida.',rubric:['Incluye humo, las dos confirmaciones y regresiones de cupón y stock.','Predice antes de ejecutar; documenta el cambio y el riesgo no cubierto.','Distingue cerrar tickets de aprobar la publicación.'],task:'Planifica C, revisa el plan tras el aviso de campaña y defiende el bloqueo si aparece un fallo nuevo.',recall:'¿Qué diferencia hay entre confirmar una corrección y probar una función relacionada?',minutes:50},
    {goal:'Auditar afirmaciones del agente IA con evidencia literal, explorar una pérdida de datos y corregir el encargo.',artifact:'Clasificación de seis afirmaciones, fronteras de envío, bitácora exploratoria y encargo con oráculo, evidencia y criterio de bloqueo.',rubric:['Distingue evidencia suficiente, parcial, ausente e inventada.','Registra acciones y observaciones reproducibles sin afirmar causas no vistas.','Pide comprobaciones posteriores específicas y cuándo marcar bloqueado.'],task:'Audita el registro de IA, explora el tablero de fichas y mejora el encargo con comprobaciones observables.',recall:'Envío gratis desde 30 €: ¿qué tres datos al céntimo permiten probar la frontera sin mirar apuntes?',minutes:45},
    {goal:'Auditar una taquilla desconocida sin pistas, reproducir dos fallos y defender una decisión con evidencia.',artifact:'Duda de requisito, hasta doce casos ejecutados, dos tickets con caso asociado y defensa de lanzamiento.',rubric:['Predice estado, importe y ocupación antes de cada ejecución.','Los dos defectos activos tienen evidencia ejecutada y caso reproducible.','La defensa cita los dos tickets y separa riesgo residual y presión comercial.'],task:'Audita la taquilla con un máximo de doce casos. Conserva los dos tickets y tu dictamen sin consultar soluciones.',recall:'Antes del examen, recuerda mentalmente: requisitos, fronteras, evidencia, ticket y riesgo.',minutes:75}
  ];
  function apply(){
    for(let id=0;id<rows.length;id++){
      const r=rows[id],w=Math.floor(id/6),d=id%6,unit=(BaseIA.enero[w]||BaseIA.guias[w].detail).lessons[d],
            old=BaseIA.lecturas[id];
      unit.academic={goal:r.goal,recall:recalls[id],artifact:r.artifact,rubric:r.rubric};
      unit.objectives=[r.goal,...unit.objectives.filter(s=>s!==r.goal && s!==unit.title+" en JavaScript" && s!==unit.title+" en Evaluación de IA")];
      if(w===1){unit.academic.artifact+=' En el taller libre ejecuta las cinco entradas visibles y explica una prueba nueva propia.';}
      // Se reemplaza la lectura principal por teoría y ejemplo alineados; conservamos
      // los fundamentos anteriores en Profundizar, sin duplicar la misma lectura.
      BaseIA.lecturas[id]=[old[0],r.concept,old[2],r.example];
      if(!unit.theory.includes(old[1])&&old[1]!==r.concept)unit.theory.push(old[1]);
      if(r.caseData){
        // El taller existente sigue siendo práctica principal. Sustituimos el cierre
        // genérico por entregable concreto + transferencia. No cambiamos las plantillas
        // de apuntes históricas ni damos crédito por longitud del texto.
        if(w===0)unit.tasks.push('En Revisa, aborda el caso nuevo sin consultar la solución; conserva la justificación en el expediente.');
        else unit.tasks=[unit.tasks[0],'Antes de ejecutar, predice los resultados y conserva las condiciones iniciales. Registra observado y evidencia del taller.','Prepara el entregable indicado y comprueba sus tres criterios.','En Revisa, resuelve el caso nuevo y contrasta tus decisiones con la explicación. Identifica qué aún no has comprobado.'];
        unit.review='Revisa el entregable contra los tres criterios; si falta evidencia, indica pendiente. La justificación abierta no se certifica automáticamente.';
        unit.timePlan=d===5?['10 min: recuperación sin apuntes.','15 min: concepto y ejemplo.','45 min: taller y dossier.','15 min: caso independiente.','25 min: control y corrección.','10 min: reflexión y entrega.']:['10 min: recuperación sin apuntes.','25 min: teoría.','15 min: ejemplo razonado.','45 min: taller y entregable.','15 min: caso independiente.','10 min: contraste y reflexión.'];
      }
      if(w===1){unit.tasks.push('En el taller JavaScript, predice también las dos entradas adicionales antes de ejecutar; incluye resultados y tipos en tu entrega.');unit.deliverable=unit.deliverable.replace('tres casos','cinco casos');}
      // Todas las clases publicadas tienen presupuesto de 120 min; mantener los
      // diez presupuestos ya validados de IT-011 sin sumar actividades.
      if(!unit.timePlan)unit.timePlan=['10 min: recuperación sin apuntes.','25 min: teoría.','15 min: ejemplo razonado.','45 min: taller y entregable.','15 min: práctica de transferencia.','10 min: contraste y reflexión.'];
    }
    BaseIA.enero[1].lessons[0].timePlan.splice(1,3,'50 min: 10 de diagnóstico de tipos y 40 de taller libre.','12 min: 4 de predicción, 5 de corrección y 3 de transferencia.','23 min: contraste, corrección y reto de envío opcional.');
    const jsExamples=[
    "Un campo entrega «08». Si sumas 2 directamente obtienes «082». Con Number(\"08\") + 2 obtienes 10. Comprueba también el tipo.",
    "Para una edad mínima de 18, prueba 17, 18 y 19. Solo 18 distingue edad > 18 de edad >= 18.",
    "function doble(n) { console.log(n * 2) } imprime 12 con n = 6. El código que la llama recibe undefined. Prueba a sustituir console.log por return.",
    "Cuenta los resultados true en [true, false, true]. El contador empieza en 0 y pasa por 1, 1 y 2. ¿Cuánto devuelve con una lista vacía?",
    "Un envío suma los portes dos veces. Con portes de 0 € el fallo se oculta. Con un pedido de 10 € y portes de 2 €, esperarías 12 € y observarías 14 €.",
    "Cero aciertos en cinco pruebas da 0 %. Cero pruebas ejecutadas da null. Para 2 de 3, redondea 66,67 a 67 solo al final."
];
    jsExamples.forEach((text,d)=>{BaseIA.enero[1].lessons[d].example=text;});
    const faroLessons=[
  [
    "Una tienda admite artículos sin abrir. «Se admite una caja precintada» aplica la regla. «Se reembolsa en efectivo» añade un medio de pago sin fuente.",
    "A contradice el plazo al ofrecer 30 días. B aplica los 14 días. El día 15 ya queda fuera."
  ],
  [
    "Conserva el día 10 y cambia solo el precinto. Si la instrucción produce dos respuestas afirmativas, revisa si incluiste la excepción.",
    "Un artículo abierto queda excluido incluso el primer día. Si se desconoce el estado del precinto, pregunta por él antes de aceptar."
  ],
  [
    "Se conoce el plazo para solicitar la devolución. Para estimar el ingreso haría falta una regla de pagos o una confirmación del proveedor.",
    "«En 24 horas» carece de respaldo. La política no fija la fecha de ingreso. Deriva la pregunta a quien gestiona el pago."
  ],
  [
    "En un lote de ocho consultas, cinco pasan, una falla y dos siguen pendientes. Informa de 5/6 entre las evaluadas y de una cobertura de 6/8.",
    "A acierta los casos 2 y 4. Son 2 de 5, un 40 %. Falla el plazo en 1 y 5 e inventa la fecha de ingreso en 3."
  ],
  [
    "Si una respuesta pasa de gratuita a 4 €, conserva la consulta y la política. Comprueba si la respuesta errónea alcanza a clientes antes de ampliar el piloto.",
    "B acierta 1, 2, 3 y 5. Mejora tres casos y mantiene el 2. El caso 4 empeora porque anuncia 4 € por una devolución gratuita."
  ],
  [
    "Antes de abrir un canal, registra qué consulta detendría el piloto. Si el filtro deja pasar una tarifa, detén la prueba y conserva la respuesta y la versión.",
    "A obtiene 2/5 y B obtiene 4/5. Mantén fuera de alcance los costes hasta verificar la derivación. Una tarifa visible obliga a parar. Los dos casos nuevos quedan pendientes hasta ejecutarlos."
  ]
];
    faroLessons.forEach(([example,answer],d)=>{
      const lesson=BaseIA.enero[3].lessons[d];
      lesson.example=example;
      lesson.answer=answer;
    });
    firstWeek.forEach((v,id)=>{
      const u=BaseIA.enero[0].lessons[id];
      u.academic={goal:v.goal,recall:v.recall,artifact:v.artifact,rubric:v.rubric};
      rows[id].goal=v.goal;rows[id].artifact=v.artifact;rows[id].rubric=v.rubric;
      u.objectives=[v.goal];u.tasks=[v.task,'Predice y registra sin consultar las soluciones.','Revisa y exporta la evidencia con los tres criterios del entregable.'];
      u.hint='Consulta únicamente la pista integrada del reto si estás bloqueado; el intento queda identificado como asistido. Para el día 6 no hay pistas.';
      u.example=rows[id].example;u.deliverable=v.artifact;u.answer='Contrasta tus decisiones y el resultado en el propio reto, después de finalizarlo.';u.review='Revisa el entregable con la rúbrica. La justificación abierta requiere revisión humana.';
      u.timePlan=id===5?['10 min: recuperación y teoría.','75 min: examen práctico de la taquilla.','25 min: control y corrección.','10 min: dossier y reflexión.']:[`10 min: recuperación.`,`25 min: teoría y ejemplo.`,`${v.minutes} min: reto práctico.`,`${75-v.minutes} min: revisión, justificación y entregable.`,`10 min: contraste y reflexión.`];
    });
    for(let w=0;w<8;w++)(BaseIA.enero[w]||BaseIA.guias[w].detail).quiz=quizFor(w);
    // IT-023. One portfolio across six sessions, with a reproducible README subset.
    const webTasks=[
  "Crea los casos 01–03. Consulta la lista, el detalle del viaje 7 y un viaje inexistente. Predice la forma de cada respuesta y contrasta identificador, ruta y plazas. Guarda una fila por caso con entrada, esperado, observado y conclusión.",
  "Crea los casos 04–06. Localiza Ver viaje por rol y nombre, comprueba el foco con Tab y activa el botón con Intro. Repite con Espacio. Si no tienes teclado, marca esas comprobaciones como pendientes y describe cómo las harías.",
  "Crea los casos 07–09. Reinicia antes de cada POST /reservas. Envía 1, 0 y 3 en plazas. Predice el código y comprueba la disponibilidad con GET /viajes/7 tras cada intento.",
  "Crea los casos 10–12. Desde dos plazas compara {\"plazas\":\"1\"}, {\"plazas\":null} y {\"plazas\":1}. Reinicia entre casos. Distingue sintaxis, tipo y efecto. Añade una predicción para {}.",
  "Crea los casos 13–15 en una sola sesión. Reserva la última pareja de plazas, solicita una más y vuelve a consultar el viaje. Anota el identificador y comprueba el cupo tras cada operación. Explica qué parte de la persistencia no puedes verificar aquí.",
  "Reúne los 15 casos en el dosier semanal. En README.md detalla tres casos representativos con versión, estado inicial, pasos, resultados y riesgo. Prepara el archivo, edítalo de nuevo, registra lo preparado y usa git diff. Explica qué falta para reproducir tu prueba."
];
    const foundations=[
  "El navegador es el cliente. Envía una petición y representa la respuesta. GET /viajes devuelve una lista, incluso si hay un solo viaje. GET /viajes/7 devuelve un objeto concreto. Busca el mismo id antes de comparar plazas. Aquí el servidor se simula en memoria y al reiniciar vuelve al estado inicial.",
  "HTML describe la estructura y CSS controla la presentación. El DOM es el árbol de elementos que usa el navegador. Un botón nativo recibe el rol de botón y normalmente toma su nombre del texto visible. Un localizador identifica el elemento. Una aserción comprueba el resultado de usarlo.",
  "En HTTP, el método indica la acción y la ruta identifica el recurso. GET consulta y aquí POST intenta crear una reserva. Este contrato distingue creación (201), entrada inválida (400), recurso ausente (404) y conflicto de cupo (409). Un rechazo debe conservar las plazas.",
  "JSON es texto estructurado. Primero comprueba si se puede interpretar. Después valida los campos y sus tipos. En {\"plazas\":null} la clave existe sin valor numérico. En {} falta la clave. En {\"plazas\":0} el tipo es correcto pero la cantidad no cumple la regla. Un error de consola por sí solo no identifica la respuesta HTTP.",
  "Una prueba de extremo a extremo sigue una tarea desde la acción inicial hasta un efecto comprobable. Define datos de partida, ejecuta la acción una vez y verifica el resultado con una lectura independiente. Aquí puedes verificar el cupo durante la sesión. Para probar persistencia real necesitarías reabrir el sistema sin borrar los datos.",
  "El archivo de trabajo contiene tus últimas ediciones. git add copia su contenido al área de preparación. git commit registra esa copia en el historial local. git diff compara tu archivo con lo preparado y git diff --cached compara lo preparado con el último commit. El simulador muestra el contenido modificado de un solo archivo y no publica nada."
];
    BaseIA.enero[2].lessons.forEach((unit,d)=>{
      unit.tasks[0]=webTasks[d];
      unit.example=rows[d+12].example;
      unit.theory=[foundations[d],...unit.theory.slice(1)];
      BaseIA.lecturas[d+12][2]=foundations[d];
      unit.deliverable=unit.academic.artifact;
    });
    BaseIA.enero[0].lessons[5].timePlan.splice(1,2,'75 min de proyecto, incluidos 15 para la defensa.','25 min de evaluación, incluidos 8 para un caso nuevo en Revisa.');
    BaseIA.enero[1].lessons[1].timePlan[0]='10 min de repaso, incluidos 3 para decidir sobre las salas en Revisa.';
    BaseIA.lecturas[5][3]='Un informe duplica importes. Ocultar el botón no basta si el enlace directo sigue entregando cifras erróneas. Antes de abrir un canal, comprueba cada acceso y decide qué resultado obligaría a detenerlo.';
    const aiReview=[
  "Una respuesta puede contener varias afirmaciones. Divídela en frases comprobables y marca para cada una la regla que la respalda, la que contradice o el dato ausente. Usa la versión de la política válida al ejecutar el caso.",
  "Redacta instrucciones con fuente, regla general, excepción y salida cuando falte información. Compara dos consultas que cambien una sola condición. Si modificas a la vez el día y el estado del artículo, no podrás identificar qué regla causó el cambio.",
  "Un dato sin respaldo no queda refutado por el silencio de la fuente. En cambio, citar una sección que has comprobado que no existe sí fabrica una referencia. Registra la frase exacta y la comprobación realizada.",
  "Define la rúbrica antes de ver los resultados. Para cada respuesta revisa exactitud, cobertura de la excepción y ausencia de promesas sin fuente. Distingue lo que mide la corrección automática de tu revisión manual. Si trabajas solo, deja pendiente el contraste con otra persona.",
  "Una regresión ocurre cuando un caso que pasaba deja de cumplir el criterio. Compara las mismas consultas con la misma referencia y separa mejoras, regresiones y casos estables. Una mejora neta puede ocultar un cobro indebido.",
  "Entrega una matriz con versión, consulta, fuente, resultado, gravedad y límite de la prueba. Registra la decisión inicial, incorpora la nueva evidencia y defiende el alcance final. Define una condición de parada y dos pruebas inéditas antes de ampliar el piloto."
];
    aiReview.forEach((text,d)=>{BaseIA.lecturas[18+d][2]=text;});
    BaseIA.enero[3].lessons[5].academic.artifact='Matriz de diez respuestas, dos casos inéditos, decisiones antes y después, controles verificados y riesgo residual.';
    // Casos de ejecución real adicionales para la semana de JavaScript. Son datos
    // visibles, no pruebas secretas ni certificación; se ejecutan en el sandbox existente.
    const extra=[
      [['24','003'],[29,8]],[[0,120],[false,true]],[[18,105],['QA-18','QA-105']],
      [[[{ok:false},{ok:true},{ok:false}], [{ok:true},{ok:true},{ok:true}]],[1,3]],
      [[{victorias:3,empates:2},{victorias:0,empates:0}],[11,0]],
      [[{pasan:1,total:8},{pasan:5,total:12}],[13,42]]
    ];
    extra.forEach(([values,expected],i)=>{BaseIA.Practicas.snippets[i][1].push(...values);BaseIA.Practicas.snippets[i][2].push(...expected);});
  }
  return {rows,ids,steps,grade,apply};
})();
