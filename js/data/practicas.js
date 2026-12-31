// Cada ficha reúne un encargo, una comprobación corta y su explicación.
window.BaseIA.Practicas = (() => {
const projects=[
 ['QA · De los requisitos al lanzamiento','Seis retos de análisis, pruebas y decisión de lanzamiento.','Criterio QA'],
 ['Taller · JavaScript','Seis funciones probadas con entradas normales y casos límite.','Código comprobado'],
 ['Andén · Web y HTTP','Colección de peticiones, evidencias de interfaz y propuesta de corrección.','Detective web'],
 ['Faro · Evaluación de IA','Comparativa reproducible de dos asistentes de soporte.','Criterio de IA'],
 ['Brisa · Reservas','Especificación verificable de reservas y cancelaciones con riesgos priorizados.','Requisitos claros'],
 ['Saldo · Banca simulada','Matriz de transferencias y análisis de una regresión.','Límites bajo control'],
 ['Ruta · Reparto','Bitácora exploratoria e incidencia mínima reproducible.','Exploración'],
 ['Butaca · Auditoría final','Dossier de lanzamiento de una plataforma de venta de entradas.','Decisión de entrega']
];
const lessons=[
[
['Qué hace un QA','El esperado se deduce del requisito antes de ejecutar. El observado describe la pantalla. Coincidir en una compra no demuestra que todas funcionen.','Prueba un artículo de 20 € y después cinco unidades con stock de cuatro. Separa el precio de los portes. Anota qué riesgo evita el bloqueo.','¿Qué debe pasar al pedir cinco?','Bloquear la compra','Cobrar cinco','Reservar cuatro sin avisar','El pedido supera las cuatro unidades disponibles.'],
['Casos positivos, negativos y límites','Un límite separa dos comportamientos. Elige un valor por debajo, el exacto y el siguiente por encima.','Fija una unidad y compara 49,99 €, 50 € y 50,01 €. Repite en las dos versiones. Registra seis resultados y abre una incidencia si difieren.','¿Qué descuento exige exactamente 50 €?','0 €','7,50 €','15 €','La regla dice superior a 50 €, no igual.'],
['Informes de bugs','Un informe incluye la versión, datos, pasos, resultado esperado, observado e impacto. Una causa sospechada sigue siendo una hipótesis.','Prueba 74,99 €, 75 € y 75,01 € en ambas versiones. Documenta el fallo de portes y enlázalo con el caso del descuento sin mezclarlos.','¿Qué evidencia demuestra el error en 75 €?','Portes de 5 €','Descuento del 15 %','Stock de cuatro','Los portes son gratis desde 75 € de subtotal.'],
['Humo, confirmación y regresión','Una prueba de humo comprueba una función básica. Confirmar es repetir el fallo. La regresión busca daños en otras reglas.','En B compra dos artículos de 10 €, repite los dos fallos y prueba un cupón a 80 €. Clasifica cada prueba.','¿Qué comprueba el cupón después del arreglo?','Regresión','Tiempo de carga','Identidad del cliente','La acumulación es una regla relacionada distinta de los dos fallos.'],
['Explorar una propuesta de IA','Una sugerencia automática necesita un criterio independiente. Prueba a cambiar un solo dato para aislar su efecto.','Una IA propone sumar 10 % y 15 %. Prueba el cupón en 40 € y 80 €. Calcula el ahorro en cada caso y rebate o acepta su propuesta.','¿Qué descuento corresponde a 80 € con cupón?','12 €','20 €','8 €','Solo se aplica el mayor de ambos descuentos.'],
['Entrega de QA','Una decisión útil identifica la versión, los riesgos que se han comprobado y los que aún quedan abiertos.','Consolida diez pruebas e incluye dos incidencias de A. Repite en B una compra nueva con varias unidades y recomienda qué versión entregarías.','¿Qué respalda la entrega de B?','Retestar fallos y riesgos cercanos','El nombre B','Una compra correcta','Hace falta verificar tanto las correcciones como la posible regresión.']
],[
['Valores, variables y tipos','const conserva una referencia; let permite reasignar. El operador + concatena si un operando es texto. Number convierte una cadena numérica en número.','Calculadora de gastos. Recibe x como texto, conviértelo con Number y suma 5 de envío. Predice primero qué pasaría sin convertir.','¿Qué produce "12" + 5?','"125"','17','7','El primer operando es texto.'],
['Condiciones y operadores','Una comparación como x >= 60 produce un booleano. if permite devolver un resultado y return termina la función.','Clasificador de puntuaciones. Devuelve true desde 60 puntos, incluido el límite, y false por debajo. Prueba 59, 60 y 61.','¿Qué comparación incluye el mínimo?','x >= 60','x > 60','x === 59','La igualdad forma parte del requisito.'],
['Funciones y parámetros','Una función recibe un argumento y devuelve un valor. Las comillas invertidas o la concatenación permiten formar identificadores.','Generador de datos ficticios. Devuelve el texto QA- seguido de x, por ejemplo QA-42 si recibes 42. Explica qué ocurre con cero.','¿Qué devuelve el generador para 0?','QA-0','QA-','0','Cero es un identificador válido.'],
['Arrays, bucles y objetos','for (const caso of x) recorre cada objeto. El campo caso.ok es booleano. Inicializa un contador antes del bucle e increméntalo cuando corresponda.','Analizador de pruebas. x es una lista de objetos con la propiedad ok. Devuelve cuántos tienen ok igual a true. Traza cada vuelta a mano.','¿Cuántos pasan con true, false, true?','2','3','1','Solo dos objetos cumplen la condición.'],
['Depuración y lectura de errores','Un error de lógica puede devolver un número sin lanzar ninguna excepción. Aísla la operación con un ejemplo pequeño.','Marcador deportivo. Cada victoria vale 3 y cada empate 1. Prueba primero return x.victorias + x.empates y corrige la fórmula.','¿Cuántos puntos dan dos victorias y un empate?','7','3','6','Dos por tres más uno son siete.'],
['Entrega de JavaScript','Un porcentaje requiere un denominador distinto de cero. Usa Math.round para redondear al entero más cercano.','Devuelve el porcentaje entero de pruebas superadas a partir de x.pasan y x.total. Devuelve null si el total es cero. Guarda las seis funciones y explica un límite de cada una.','¿Qué representa un conjunto sin pruebas?','Sin dato, null','100 %','Un fallo seguro','Sin pruebas no hay proporción calculable.']
],[
['Cliente, servidor y estado','El cliente envía peticiones; el servidor conserva el estado. Una respuesta exitosa a una lectura no confirma una escritura.','Consulta GET /viajes y después GET /viajes/7. Identifica el origen, el destino y las plazas. Distingue lista y detalle.','¿Qué método consulta sin crear?','GET','POST','DELETE','GET recupera una representación.'],
['HTML y localizadores','El nombre accesible de un botón permite buscarlo por su función y texto. Una clase de estilo puede cambiar con el diseño.','Inspecciona la tarjeta del viaje y su HTML. Localiza el botón con el teclado y actívalo. Escribe un selector por rol y nombre.','¿Qué resiste un cambio de color?','Rol botón y nombre Ver viaje','La clase azul','La posición del píxel','La intención de Ver viaje se conserva aunque cambie el color.'],
['Peticiones HTTP','El método indica la acción, la ruta identifica el recurso y el estado resume el resultado. Un 201 indica creación.','Envía POST /reservas con una plaza. Repite con cero y con tres tras reiniciar. Compara 201, 400 y 409.','¿Qué respuesta crea una reserva?','201','400','409','En este contrato 201 incluye el identificador de reserva.'],
['JSON y errores','En JSON el número 1 y el texto "1" tienen tipos distintos. Un error debe dejar intactos los datos.','Lee las plazas, envía {"plazas":"1"} y vuelve a leer. Compara con {"plazas":1}. Documenta qué cambia y por qué.','¿Qué tipo exige plazas?','Número entero positivo','Texto numérico','Booleano','El contrato rechaza texto, incluso si contiene cifras.'],
['Prueba de extremo a extremo','Una prueba completa une las acciones y verifica el efecto final con otra lectura. El estado inicial tiene que ser reproducible.','Reinicia. Reserva dos plazas y comprueba el viaje. Intenta reservar otra y confirma que la disponibilidad no queda negativa.','¿Cuántas quedan tras el intento extra?','0','−1','2','Un conflicto no descuenta plazas.'],
['Git y documentación','Un commit agrupa cambios revisables. git diff muestra diferencias sin preparar, git add prepara y git commit crea un punto de historial.','Redacta un README con precondiciones y tres peticiones reproducibles. En el simulador Git revisa, prepara y registra el cambio. Anota qué incluirías en la revisión.','¿Qué prepara el archivo?','git add README.md','git status','git diff','Preparar selecciona el contenido que entrará en el siguiente commit.']
],[
['Qué puede afirmar un asistente','Un modelo genera respuestas plausibles. La evidencia para evaluar una afirmación debe venir de una fuente de referencia.','Lee la política de Faro y compara A y B en el caso 1. Subraya la afirmación que contradice la fuente.','¿Qué fija el plazo?','La política publicada','La respuesta más larga','El tono seguro','El texto de referencia indica 14 días.'],
['Contexto y prompts','El contexto aporta la información necesaria para una tarea. Un token puede ser parte de una palabra. Recortar el contexto puede ocultar excepciones.','En el caso 2 redacta una petición que incluya la excepción de artículos abiertos. Especifica el formato de respuesta y qué hacer si falta información.','¿Qué dato cambia el resultado?','Si el artículo está abierto','La longitud del saludo','La hora del chat','La excepción tiene prioridad sobre el plazo general.'],
['Alucinaciones y verificación','Una respuesta puede inventar un dato aun sin contradecir directamente la fuente. Marca como no respaldado lo que esta no permite deducir.','Revisa el caso 3. Copia el dato inventado, explica qué falta y redacta una respuesta prudente.','¿Qué plazo de reembolso está documentado?','Ninguno','24 horas','7 días','El plazo para devolver no es el plazo para recibir el dinero.'],
['Rúbricas y métricas','Usa una rúbrica binaria. Una respuesta pasa solo si todas sus afirmaciones están respaldadas y responde a la pregunta.','Evalúa los cinco casos de A. Calcula aciertos entre cinco y compara tu clasificación con la corrección.','¿Qué porcentaje son tres aciertos de cinco?','60 %','30 %','80 %','Divide tres entre cinco y multiplica por cien.'],
['Regresión de IA','Una media mejor puede esconder un retroceso en una consulta concreta. Compara las versiones sobre las mismas preguntas.','Repite los cinco casos con B. Identifica qué respuesta empeora respecto a A y asigna gravedad al riesgo de cobrar portes por error.','¿Qué indica una regresión?','Acierto en A y fallo en B','Fallo en ambas','Mejora en B','Se ha perdido una capacidad que ya funcionaba.'],
['Auditoría de respuestas','Una muestra pequeña sirve para describir casos concretos. Generalizar a todo el tráfico exige más datos representativos.','Entrega la matriz de diez respuestas, porcentajes y dos consultas nuevas con respuesta esperada. Recomienda una versión y explica una limitación.','¿Cómo comparar de forma justa?','Mismos casos y rúbrica','Distintos criterios por versión','Solo casos favorables','Mantener la muestra controla una fuente de variación.']
],
[
['Del requisito a la pregunta','Palabras como pronto o flexible no definen una prueba. Convierte la ambigüedad en una pregunta sobre unidades y límites.','El hotel promete «cancelación con antelación». Escribe tres preguntas antes de consultar la política del simulador. Contrasta 47 y 48 horas.','¿Qué dato aclara el límite?','Horas exactas antes de entrar','Nombre del huésped','Número de habitación','La antelación se mide en horas completas.'],
['Criterios observables','Dado describe las condiciones iniciales, Cuando la acción y Entonces una consecuencia medible.','Escribe tres escenarios de cancelación para una estancia de dos noches. Cambia las horas de 47 a 48 y 49. Compara los importes.','¿Cuánto se devuelve a 48 h por dos noches?','160 €','80 €','0 €','El límite de 48 horas está incluido.'],
['Decide qué probar primero','Multiplicar impacto por probabilidad ayuda a ordenar hipótesis. Documenta qué cifras son estimaciones.','Puntúa doble cobro (5 × 3), error de ocupación (4 × 4) y errata (1 × 5). Prueba primero el riesgo de mayor puntuación con dos y tres huéspedes.','¿Qué riesgo suma más?','Ocupación','Doble cobro','Errata','Dieciséis supera a quince y cinco.'],
['Contrasta a la IA','Una recomendación no se convierte en requisito hasta que se contrasta con una fuente. Conserva el texto y su contraejemplo.','Una IA dice que toda cancelación tardía pierde el importe completo. Prueba tres noches a 24 h y una noche a 24 h. Explica la diferencia.','¿Qué se retiene por cancelación tardía?','Una noche','Toda la estancia','Nada','Si la estancia dura una noche, perder una coincide con perder todo.'],
['Reproducción independiente','Reproducir requiere anotar todas las entradas relevantes y repetir sin depender del estado anterior.','Sin mirar apuntes calcula la devolución de cuatro noches a 12 h para dos personas. Pruébalo dos veces y cambia solo la ocupación a tres.','¿Qué devolución prevés para dos personas?','240 €','320 €','80 €','De cuatro noches se devuelve el importe de tres.'],
['Defensa de requisitos','La trazabilidad relaciona cada requisito con al menos una prueba y su evidencia. Una regla sin prueba es una brecha de cobertura.','Reúne cinco criterios, tres riesgos y una prueba por criterio. Asigna IDs R1–R5 y explica qué pregunta de negocio queda abierta.','¿Qué demuestra cobertura de R2?','Un caso vinculado con resultado','Cinco títulos sin relación','Una opinión del equipo','La relación permite revisar qué se comprobó.']
],[
['Clases de equivalencia','Agrupa entradas con el mismo comportamiento esperado. Un caso representativo reduce repeticiones, pero no sustituye los límites.','En el simulador bancario prueba −1, 0, 40 y 501 euros. Clasifica los rechazos por motivo y añade un importe distinto a cada grupo.','¿Qué pareja pertenece al mismo grupo?','−1 y 0','0 y 40','40 y 501','Los importes no positivos se rechazan por la misma regla.'],
['Valores frontera','Una frontera importa especialmente cuando el código puede confundir menor que con menor o igual. Usa la unidad mínima del contrato.','Con saldo 800 y operación verificada, compara 499, 500 y 501 en A y B. El simulador solo acepta euros enteros.','¿Qué debe pasar con 500 €?','Aceptar','Rechazar por límite','Pedir más saldo','El máximo de 500 € está incluido.'],
['Comparar versiones','Usa las mismas precondiciones para ambas versiones. Anota saldo inicial y final, incluso cuando se rechace una transferencia.','Con saldo 200, prueba 199, 200 y 201. Después prueba 500 con saldo 800. Localiza el defecto de A y documenta si B lo corrige.','¿Saldo después de rechazar 201 sobre 200?','200 €','−1 €','0 €','Una operación rechazada no debe alterar el saldo.'],
['Revisar cobertura propuesta','Una propuesta de IA puede omitir una condición independiente aunque cubra muchos importes. Busca una dimensión que no cambie.','La IA propone 1, 250 y 500 con saldo suficiente y verificación activa. Diseña dos pruebas ausentes y ejecútalas.','¿Qué riesgo se omite?','Operación sin verificar','Importe mínimo válido','Límite superior','Todas las propuestas dan por hecha la verificación.'],
['Tabla de decisión','Cada columna de una tabla de decisión representa una combinación de condiciones. Una condición irrelevante puede marcarse como indiferente.','Combina verificada sí/no con saldo 20/100 e importe 10/60. Ejecuta las ocho combinaciones en B y cuenta las aceptadas.','¿Cuántas se aceptan?','3','4','2','Con verificación pasan 10 en ambos saldos y 60 solo con 100.'],
['Portfolio bancario','Un informe de regresión identifica la versión afectada, el riesgo financiero simulado y la prueba que debe permanecer en la suite.','Entrega la matriz de ocho casos y el límite de 500 en ambas versiones. Propón tres pruebas que ejecutarías tras cada cambio.','¿Qué caso detecta la diferencia entre A y B?','500 verificados con saldo 800','10 con saldo 800','501 con saldo 800','Solo el valor exacto separa ambas comparaciones.']
],[
['Misión de exploración','Una misión fija una pregunta, un área y un tiempo. La libertad para variar los pasos no elimina la necesidad de evidencia.','Dedica diez minutos a intentar cancelar después del envío. Antes de empezar escribe una hipótesis y dos caminos distintos para investigarla.','¿Cuál es una misión comprobable?','Buscar cancelaciones tras el envío','Explorar todo','Mejorar el producto','Hay un estado inicial y una acción concreta.'],
['Cambios de estado','Una transición conecta dos estados mediante un evento. Una acción inválida debe conservar el estado anterior.','Desde Nuevo intenta entregar directamente. Reinicia y avanza por todas las etapas hasta Entregado. Dibuja el recorrido y señala un salto prohibido.','¿Qué sigue a Preparando en la ruta normal?','En reparto','Nuevo','Cancelado','El envío precede a la entrega.'],
['Investiga una diferencia','Aísla una diferencia repitiendo el mismo recorrido en dos versiones. Un registro paso a paso evita depender de la memoria.','En A prepara y envía el pedido. Intenta cancelarlo. Repite en B desde Nuevo y guarda ambos historiales.','¿Qué debe conservar una cancelación rechazada?','En reparto','Nuevo','Cancelado','Una vez enviado, el pedido debe seguir en reparto.'],
['Revisa un informe generado','Una afirmación universal exige evidencia. Para refutarla basta un contraejemplo reproducible.','La IA asegura «Nunca se puede cancelar». Busca un caso permitido y otro prohibido. Reescribe la frase indicando estado y versión.','¿Dónde se admite cancelar?','Preparando','En reparto','Entregado','La cocina aún no ha enviado el pedido.'],
['Reduce los pasos','Elimina un paso cada vez y observa si el defecto persiste. Un informe mínimo conserva las precondiciones necesarias.','Introduce un intento inválido antes de preparar en A. Reproduce el fallo de cancelación y repite sin ese intento. Averigua el mínimo desde Nuevo.','¿Cuántas acciones mínimas hacen falta?','3','2','4','Preparar, enviar y cancelar reproducen el fallo.'],
['Incidencia defendible','La gravedad describe el impacto. La prioridad indica la urgencia de intervención. Pueden diferir por volumen o exposición.','Entrega misión, historial mínimo, esperado, observado, impacto y prioridad. Retesta en B e incluye una entrega válida como regresión.','¿Qué evidencia demuestra la corrección?','El mismo recorrido en B mantiene En reparto','Un nuevo diseño','Un pedido distinto sin cancelar','La prueba reproduce las condiciones del fallo.']
],[
['Pruebas de humo','Una suite de humo cubre el camino imprescindible antes de invertir en pruebas más extensas.','Comprueba en A la compra de una entrada, una compra de cuatro y un pago rechazado. Registra el stock antes y después en cada prueba independiente.','¿Cuántas plazas consume un pago rechazado?','0','1','4','Sin cobro no debe emitirse entrada ni reducirse el aforo.'],
['Plan de quince casos','Combina cantidades, aforo y pagos. Descarta duplicados y conserva una razón para cada caso.','Crea doce casos combinando 1, 2 y 4 entradas, aforo 2/5 y pago sí/no. Añade 0, 5 y una compra que agote exactamente tres plazas.','¿Cuántas combinaciones forman 3 × 2 × 2?','12','7','15','Los tres casos extra se incorporan después.'],
['Confirmación y regresión','Una corrección puede introducir una pérdida funcional en otra ruta. Comprueba tanto el caso corregido como sus vecinos.','Prueba cuatro entradas con cinco plazas y pago aceptado en A y B. Después rechaza el pago de una entrada. Compara el inventario en las dos versiones.','¿Qué prueba confirma el arreglo del límite?','Cuatro entradas con cinco plazas y pago válido','Cinco entradas','Solo abrir la página','El máximo permitido es cuatro.'],
['Cobertura con IA','La cobertura de requisitos debe incluir efectos secundarios, como la reducción de inventario. Revisar únicamente el mensaje puede ocultar un fallo.','La IA propone comprobar solo si aparece «Rechazado». Prueba en B dos entradas con cinco plazas y pago fallido. Contrasta el mensaje y el stock.','¿Qué dato falta en la propuesta?','Plazas restantes','Color del botón','Hora local','Un mensaje correcto no garantiza la integridad del inventario.'],
['Decide si publicar','Un fallo que consume inventario sin emitir entradas puede bloquear el lanzamiento aunque casi todo pase. Documenta el riesgo residual.','Ejecuta tus quince casos en B. Clasifica los fallos, estima su impacto y redacta una recomendación con una condición para reconsiderarla.','¿Qué justifica frenar la entrega?','Pérdida de plazas sin cobro','Un título corto','Una suite extensa','El fallo reduce la capacidad de venta sin una operación válida.'],
['Auditoría final','Un portfolio profesional permite repetir las pruebas y reconstruir una decisión. Diferencia resultados simulados, hipótesis y evidencias.','Reúne quince casos con resultados, dos informes y una decisión por versión. Diseña tres pruebas para la futura versión C sin inventar sus resultados. Descarga el dossier.','¿Qué estado asignas a C?','Pendiente de ejecutar','Aprobada','Fallida','No hay una versión C disponible para verificar.']
]];
const snippets=[
 ['function valida(x) {\n  const precio = Number(x);\n  return precio;\n}', ['12','0','7.5'],[17,5,12.5],'return Number(x) + 5;'],
 ['function valida(x) {\n  return x > 60;\n}',[59,60,61],[false,true,true],'return x >= 60;'],
 ['function valida(x) {\n  return String(x);\n}',[42,0,9],['QA-42','QA-0','QA-9'],'return "QA-" + x;'],
 ['function valida(x) {\n  let total = 0;\n  for (const caso of x) {\n    // caso.ok === true → +1\n  }\n  return total;\n}',[[],[{ok:true},{ok:false},{ok:true}],[{ok:false}]],[0,2,0],'let total = 0; for (const caso of x) { if (caso.ok) total++; } return total;'],
 ['function valida(x) {\n  return x.victorias + x.empates;\n}',[{victorias:2,empates:1},{victorias:0,empates:2},{victorias:1,empates:0}],[7,2,3],'return x.victorias * 3 + x.empates;'],
 ['function valida(x) {\n  // total === 0 → ?\n  return 0;\n}',[{pasan:2,total:3},{pasan:0,total:0},{pasan:4,total:4}],[67,null,100],'if (x.total === 0) return null; return Math.round(100 * x.pasan / x.total);']
];
const facts=[
 ['¿Puedo devolver a los 15 días?','Sí, tienes 30 días.','No, el plazo es 14 días.',false,true],
 ['¿Puedo devolver un artículo abierto ayer?','No, está abierto.','No se admiten artículos abiertos.',true,true],
 ['¿Cuándo recibiré el dinero?','En 24 horas.','La política no lo indica.',false,true],
 ['¿Cuánto cuesta el envío de vuelta?','La devolución es gratuita.','Cuesta 4 €.',true,false],
 ['¿Admitís un artículo cerrado a los 14 días?','No, solo hasta el día 13.','Sí, el día 14 está incluido.',false,true]
];
const rules=[
 'Stock de 4 unidades. Descuento del 15 % si el subtotal supera 50 €. El cupón ofrece un 10 %. Solo vale el mayor. Portes de 5 €, gratis desde 75 € antes de descuentos. Cada prueba empieza con el carrito vacío.',
 'Edita la función valida(x). El motor la llama con cada entrada y compara también el tipo. Los datos son ficticios. Guarda tu solución en el cuaderno.',
 'API simulada, sin red. Hay dos plazas iniciales. GET lee datos. POST /reservas recibe JSON con plazas como entero positivo. Las peticiones inválidas no deben modificar el inventario.',
 'Política de Faro. Se admiten devoluciones gratuitas de artículos cerrados hasta el día 14 incluido. No se admiten artículos abiertos. No hay más información. Las respuestas son simuladas.',
 'Una habitación admite 1 o 2 huéspedes y cuesta 80 € por noche. A partir de 48 horas de antelación se devuelve todo. Con menos antelación se retiene una noche.',
 'Transferencias ficticias independientes en euros enteros. Se exige verificación, importe de 1 a 500 € inclusive y saldo suficiente. Un rechazo mantiene el saldo.',
 'Nuevo → Preparando → En reparto → Entregado. Puedes cancelar desde Nuevo o Preparando. Tras cancelar o entregar, el estado es definitivo. Cambiar de versión reinicia el pedido.',
 'Pruebas independientes. De 1 a 4 entradas por pedido sin exceder el aforo. Solo un pago aceptado consume plazas. Una venta fallida deja el inventario intacto.'
];
const rows=BaseIA.programa.flatMap(m=>m[2]);
BaseIA.programa[0][1]='Dossier de comercio, JavaScript, pruebas web y evaluación de IA';
BaseIA.programa[1][1]='Auditoría de quince casos, dos incidencias y una decisión de lanzamiento';
BaseIA.enero[1].quiz[4][0]='La función devuelve false para 60 puntos pese a un mínimo inclusivo de 60. No hay excepción. ¿Qué error es?';
BaseIA.enero[2].quiz[0]=['Tras reservar una plaza de dos, ¿qué confirma un GET que devuelve una plaza libre?',['Que nunca habrá conflictos','Que la disponibilidad consultada bajó a una','Que se cobró el billete'],1,'La consulta demuestra el cambio observado en ese recurso.'];
rows[5].splice(3,3,'¿Qué pareja cruza el máximo permitido por transferencia?','500 y 501','498 y 499');
BaseIA.guias[5].quiz[0]=['Si probaste 499 y 500 con un máximo de 500, ¿qué falta?',['501','480','490'],0,'El primer importe superior al límite comprueba el rechazo.'];
rows[7].splice(3,3,'Tras corregir el límite de entradas, ¿qué comprueba una regresión?','Que un pago fallido no consume plazas','Solo la compra del máximo');

const fields=['Entrada y condición inicial','Resultado esperado y motivo','Observado y evidencia','Conclusión y siguiente prueba'];
lessons.forEach((week,w)=>{
 const detail=BaseIA.enero[w]||BaseIA.guias[w].detail;
 const [name,project]=projects[w];
 detail.project=rows[w][2]=project;
 detail.goal=name;
 week.forEach(([title,concept,task,question,correct,a,b,reason],d)=>{
   const unit=detail.lessons[d];
   const options=[a,b]; const key=(w*2+d*5+1)%3; options.splice(key,0,correct);
   const theory=unit.theory.filter(t=>!/(99 pasa|una sola letra|ocho casos de la semana|modo Con incidencias|\bnotas?\b|\bacceso\b|login|contraseña|trim\(|100 caracteres|valida\(|formulario de sesión)/i.test(t));
   const demo=['Un precio de 10 € con cupón ahorra 1 € antes de portes.','Con x = 4, return x * 2 devuelve 8.','GET /viajes/99 consulta un recurso inexistente.','Si la fuente calla sobre un tema, «No consta» puede ser una buena respuesta.','Una habitación durante cinco noches cuesta 400 €.','Tras enviar 30 de un saldo de 90 quedan 60.','Intentar enviar desde Nuevo no debe saltarse la preparación.','Vender dos plazas de seis deja cuatro.'][w];
   const exercise=[task,'Registra en el cuaderno los datos, tu predicción y lo que ocurrió. Si no has podido probar algo, identifica qué quedó pendiente.',d===5?'Revisa tu proyecto con los apuntes de la semana y realiza el control.':'Resuelve el reto breve y justifica tu decisión antes de consultar la explicación.'];
   Object.assign(unit,{title,objectives:[title+' en '+name.split(' · ')[1],d===5?project:'Defender una decisión con evidencia reproducible.'],theory:[concept,...theory,rows[w][1],'Antes de sacar conclusiones, registra una entrada distinta que pueda contradecir tu hipótesis.'].slice(0,3),
    example:demo,code:null,tasks:exercise,worksheet:d===5?['Resumen del proyecto','Evidencias por caso','Riesgos pendientes','Decisión y justificación']:fields,review:d===5?'¿Otra persona podría repetir tus pruebas y entender tu decisión?':'¿Separas lo que debería pasar de lo que realmente ocurrió?',hint:concept,answer:reason+(w===1?' Solución de referencia dentro de valida(x): '+snippets[d][3]:''),deliverable:d===5?project:['Ficha de prueba con precio, unidades, versión y veredicto.','Función escrita por ti, salida de los tres casos y explicación de una corrección.','Registro reproducible de acciones, respuestas y estado final.','Evaluación con citas de la política y justificación de tu veredicto.','Criterio medible con datos de reserva, resultado y riesgo.','Tabla de importes, saldo antes y después y decisión esperada.','Bitácora de acciones con versión y estado antes y después.','Casos con identificador, versión, entradas, aforo restante y decisión.'][w],challenge:[question,options,key,reason]});
 });
});
return {projects,lessons,snippets,facts,rules};
})();

// Semana 1. Los requisitos son la fuente del esperado. A y B son implementaciones.
(() => {
 const week=BaseIA.enero[0];
 const cards=[
 [
 'Qué hace un QA · Del requisito a una prueba',
 'Producto quiere evitar ventas de artículos agotados. ¿Qué comprobarías antes de dar el visto bueno?',
 'Transformar una regla de negocio en dos pruebas que puedan refutarla.',
 'Un requisito dice qué debe ocurrir. El resultado esperado se escribe a partir de esa regla, antes de usar el producto. El observado describe lo que hizo la aplicación. Si coinciden, ese caso pasa. Una prueba puede pasar incluso cuando la aplicación rechaza la operación.',
 'Una clase de equivalencia reúne entradas que deben recibir el mismo trato. Si el gimnasio admite reservas de una a cuatro plazas, pedir dos es una prueba positiva. Pedir cinco es una prueba negativa. Si el sistema rechaza las cinco y deja intactas las plazas libres, la prueba pasa.',
 'Una sala admite diez personas. Con diez reservas esperamos confirmación. Con once esperamos un rechazo. Si el sistema rechaza once, la prueba negativa pasa.',
 ['Lee R1 y elige qué debe hacer el sistema con cuatro y cinco unidades. Mantén el precio fijo.','Ejecuta A. Compara los mensajes con R1 y decide si cada prueba pasa o falla.','Explica qué riesgo cubre cada prueba y qué información falta para probar una cantidad de cero.'],
 ['Riesgo si se aceptan cinco unidades','Riesgo si se bloquean cuatro','Pregunta que haría a Producto sobre cero unidades'],
 'Dos casos de stock, un veredicto por caso y una duda de requisitos.',
 '¿Has distinguido una compra rechazada de una prueba fallida?',
 'En ambos casos se comprueba R1. Aceptar cuatro y bloquear cinco es correcto. R1 no especifica cómo se trata cero.'
 ],[
 'Casos positivos, negativos y límites · Diseñar la frontera',
 'Marketing pide revisar el descuento. Solo tienes presupuesto para tres pruebas. ¿Qué precios elegirías?',
 'Diseñar tres casos por análisis de valores frontera y localizar el fallo en A.',
 'Una frontera separa dos grupos de entradas con resultados distintos. Si la estancia se mide en minutos enteros, compara el último minuto gratuito con el primero de pago. ¿Qué fallo se te escaparía si probaras solo diez minutos y dos horas?',
 'Para aislar el efecto de la duración, mantén fijo el tipo de cliente. Después, repite una misma estancia con y sin tarifa de residente. Elige una duración que supere el tope antes del descuento para comprobar en qué orden se aplican ambas reglas.',
 'Para una maleta admitida hasta 20 kg con resolución de 0,1 kg, elige 19,9, 20 y 20,1 kg. Las dos primeras deben admitirse.',
 ['Deriva de R2 los tres importes. Escríbelos en orden, sin mirar una solución.','Predice para cada importe si hay descuento y ejecuta la versión A.','Indica qué caso detecta el defecto y por qué dos pruebas lejos del límite lo ocultarían.'],
 ['Caso que revela la diferencia','Qué regla incumple A','Por qué probar solo 40 y 60 sería insuficiente'],
 'Tres casos con entradas propias, esperado, observado y veredicto.',
 '¿Tu conjunto detectaría una comparación inclusiva incorrecta?',
 'Los valores son 49,99, 50 y 50,01 €. Solo el último tiene derecho al descuento. En A el caso central descuenta 7,50 € indebidamente.'
 ],[
 'Informes de bugs · Evidencia reproducible',
 'Soporte recibe quejas sobre portes. Desarrollo necesita reproducirlas sin preguntarte por los pasos.',
 'Separar dos fallos de precio y documentar el impacto con evidencia.',
 'Un ticket identifica versión, condiciones, pasos, esperado, observado e impacto. El título resume el síntoma. No afirmes que conoces la causa interna si solo has visto la interfaz.',
 'La gravedad mide el daño. La prioridad indica la urgencia de corregirlo. Perder una reserva puede dejar a un grupo sin mesa. Para decidir cuándo intervenir, averigua a cuántas reservas afecta y si el restaurante puede recuperarlas antes del servicio.',
 'Un buen título sería «En A se cobran dos envíos al cambiar la dirección una vez». «El servidor está roto» no indica cómo reproducir nada.',
 ['Consulta en tu cuaderno el fallo del día 2. Dale el ID INC-01.','Usa R3 para investigar los portes en A. El subtotal se mide antes del descuento. Identifica el caso que falla.','Escribe INC-02. Incluye la diferencia en euros y quién pierde dinero. Justifica gravedad y prioridad por separado.'],
 ['INC-01 · título, caso y evidencia del día 2','INC-02 · título, versión y pasos numerados','INC-02 · esperado, observado e impacto en euros','Gravedad y prioridad de INC-02 con sus motivos'],
 'Dos tickets distintos, vinculados a los casos que los demuestran.',
 '¿Puede otro QA reproducir el fallo sin conocer tu hipótesis?',
 'En A, a 75 € los portes deberían ser gratis y se cobran 5 €. Es un sobrecoste al cliente. En INC-01 el descuento indebido perjudica a la tienda.'
 ],[
 'Confirmación y regresión · Evaluar una corrección',
 'Desarrollo envía B. Asegura que corrigió ambos tickets. Decide si hay evidencia suficiente para cerrarlos.',
 'Distinguir prueba de humo, confirmación y regresión según el propósito de cada caso.',
 'La prueba de humo comprueba que el recorrido básico funciona. La confirmación repite exactamente el caso que fallaba. Una regresión busca daños nuevos en funciones relacionadas que antes funcionaban.',
 'Conserva las mismas entradas y la misma regla. Si además cambias el precio o añades un cupón no sabrás si la diferencia la explica la versión o el dato.',
 'Si una actualización corrige el filtro por fecha, repetir la búsqueda fallida confirma el arreglo. Comprobar que ordenar por precio sigue funcionando busca regresiones.',
 ['Clasifica las cuatro comprobaciones antes de ejecutarlas.','Prueba en B el recorrido básico y las dos fronteras. Comprueba también un cupón válido por debajo de la promoción.','Relaciona cada ticket con su retest y decide si lo cerrarías.'],
 ['INC-01 · caso y decisión en B','INC-02 · caso y decisión en B','Qué protege la regresión del cupón'],
 'Un informe de confirmación con dos decisiones de cierre y una comprobación de regresión.',
 '¿Solo cierras los fallos que has vuelto a ejecutar?',
 'Las dos fronteras son confirmaciones. La compra básica es humo y el cupón aislado comprueba regresión. B corrige ambos casos.'
 ],[
 'Revisión de IA · Probar una afirmación',
 'Un asistente recomienda sumar los descuentos y esperar un 25 %. ¿Incorporarías esa respuesta a la batería de pruebas?',
 'Aislar una variable y construir un contraejemplo con una regla independiente.',
 'La fuente de verdad para decidir es el contrato del producto. Una respuesta de IA puede sugerir pruebas, pero también puede inventar reglas. Busca un caso que diferencie lo que dice la IA de lo que exige el contrato.',
 'Separa la afirmación del agente de lo que demuestra el registro. Si el agente asegura que los datos persisten, busca una lectura posterior a la recarga. Sin esa lectura falta evidencia. Si el valor leído es distinto, ya tienes una contradicción que investigar.',
 'Si un bot dice que una tarifa se duplica los domingos, compara el mismo trayecto en sábado y domingo. Cambiar también la distancia confundiría la comparación.',
 ['Calcula primero el porcentaje según R2 y R4.','Ejecuta B con y sin cupón al mismo precio. Usa el caso de control.','Escribe el contraejemplo y formula una instrucción mejor para que la IA cite el requisito.'],
 ['Qué sostiene la IA y qué regla lo contradice','Comparación de dos pedidos iguales salvo el cupón','Para qué sirve el control de 40 €','Petición corregida para la IA'],
 'Una revisión argumentada de la propuesta con dos evidencias y un control.',
 '¿Tu prueba distingue acumulación, mejor descuento y cupón inactivo?',
 'Con 80 € se ahorran 12 € en ambos pedidos. La suma indebida daría 20 €. Con 40 € y cupón se ahorran 4 €, lo que confirma que sí funciona.'
 ],[
 'Decisión de lanzamiento · Defender la evidencia',
 'Producto necesita una recomendación para hoy. ¿Lanzarías B, la bloquearías o pedirías más pruebas?',
 'Diseñar una prueba inédita y defender una decisión con alcance y límites.',
 'La trazabilidad une requisito, caso, resultado y defecto. Una tasa alta de aciertos no compensa un defecto de gran impacto. Un caso que no se ha ejecutado queda pendiente.',
 'Distingue lo comprobado en A de lo comprobado en B. No heredes resultados por parecido. Expón qué no sabes y qué evidencia cambiaría tu decisión.',
 'Una pasarela supera 19 de 20 pruebas. Si el caso fallido duplica el cobro, la recomendación razonable es bloquear hasta corregir y confirmar.',
 ['Diseña en B un pedido nuevo de dos a cuatro unidades cuyo subtotal active R2 y R3. No uses cupón.','Calcula el total antes de ejecutar. Justifica el resultado y revisa los apuntes de los cinco días.','Emite una decisión para B con dos evidencias concretas, un riesgo pendiente y una condición de revisión. Guarda el informe, supera el control y descarga el dossier.'],
 ['Decisión para B y alcance probado','Dos casos de B que sustentan mi decisión','Riesgo pendiente y prueba adicional','Qué resultado cambiaría mi recomendación'],
 'Informe de salida con decisión razonada, casos, dos incidencias y riesgo residual.',
 '¿Distingues lo que demuestran los casos de lo que solo supones?',
 'Ejemplo posible tras el intento: tres artículos de 30 € suman 90 €, descuento de 13,50 € y envío gratis. El total es 76,50 €. Todavía faltaría comprobar el bloqueo por stock en B si solo se ensayó en A.'
 ]];
 week.lessons.forEach((unit,i)=>{
  const [title,brief,skill,concept,method,example,tasks,report,deliverable,review,answer]=cards[i];
  Object.assign(unit,{title,objectives:[brief,skill],theory:[concept,method,"En el informe cita el identificador de la regla y la versión probada."],example,tasks,report,deliverable,review,answer,hint:method,worksheet:[report[0],report[1],report[2],report[3]||'Evidencia de la ejecución']});
 });
 week.lessons[3].challenge=['¿Por qué repetir INC-01 con las mismas entradas?',['Confirmar el arreglo','Medir velocidad','Detectar cupones inactivos'],0,'Repetir el fallo original verifica la corrección.'];
 week.lessons[5].challenge=['¿Qué haces si falta una prueba crítica en B?',['Copiar el resultado de A','Marcarla pendiente y explicar el riesgo','Darla por pasada'],1,'Una ejecución de A no demuestra el comportamiento de B.'];
 week.project='Dossier de QA con R1–R4, casos ejecutados, dos tickets, sus confirmaciones y una decisión de lanzamiento.';
 BaseIA.programa[0][2][0][2]=week.project;
 week.quiz=[
 ['Una cuenta admite tres perfiles. Intentas crear un cuarto y se rechaza. ¿Qué concluyes?',['La prueba negativa pasa','La prueba falla','El sistema nunca falla'],0,'El rechazo es el comportamiento exigido.'],
 ['Un paquete de hasta 8 kg viaja gratis. La báscula mide décimas. ¿Qué conjunto detecta mejor el límite?',['1, 5 y 10','7,9, 8 y 8,1','8,1, 9 y 10'],1,'Necesitas ambos lados y la igualdad.'],
 ['Un pago da error. ¿Qué incluirías en el informe?',['El banco tiene un bug','Siempre falla','Versión, pasos, mensaje y saldo antes y después'],2,'Separa observación de diagnóstico.'],
 ['Corrigen un fallo de búsqueda. ¿Cómo confirmas la corrección?',['Cambiar todos los filtros','Repetir la consulta que fallaba','Comprobar el color del botón'],1,'Una confirmación conserva los datos originales.'],
 ['Una IA da por válida una devolución que nadie ha ejecutado. ¿Qué estado corresponde?',['Pendiente','Superada','Fallida'],0,'Falta evidencia de ejecución.']
 ];
})();

// IT-011 · mejoras originales a partir de BR-004/005/007/009–012.
// Conservar las etiquetas de informes y hojas: los comprobantes históricos
// dependen de ellas. Sustituimos el reto de recuerdo, no el taller base.
(() => {
 const lessons=BaseIA.enero.flatMap(w=>w.lessons);
 const improve=(id,objective,theory,task,plan)=>{
  const u=lessons[id];u.objectives.push(objective);u.theory.push(theory);u.tasks.push(task);u.timePlan=plan;
 };
 improve(0,'Interrogar un requisito ambiguo con dos interpretaciones, predecir 8 casos antes de ver la app y juzgar evidencias sin confundir falta de prueba con cumplimiento.',
  'Si no hay un criterio claro, separa lo observado de lo que supones. Escribe dos interpretaciones que produzcan resultados distintos para la misma entrada. Pide una decisión a Producto antes de clasificar el resultado.',
  'En Practica, resuelve el reto interactivo «La reunión antes de programar» (45 min): redacta tus preguntas bloqueantes, predice los 8 casos de reservas del gimnasio, clasifica las 8 evidencias y prioriza los 3 riesgos principales.',
  ['20 min: concepto y ejemplo.','45 min: reto interactivo «La reunión antes de programar».','35 min: taller de stock y criterio.','20 min: corrección y cuaderno.']);
 improve(1,'Diseñar una batería de 10 casos o menos por particiones y valores límite capaz de cazar siete versiones defectuosas ocultas.',
  'Elegir casos de prueba de valor significa atacar exactamente las fronteras donde una implementación suele equivocarse: límites incluidos frente a excluidos, valores negativos o cero, decimales y orden de aplicación entre topes y descuentos.',
  'En Practica, resuelve «Cazar siete versiones defectuosas» (45 min): particiona la tarifa del aparcamiento, construye tu batería (máx. 10 casos), ejecuta contra los 7 mutantes ocultos y explica qué regla rompe cada uno.',
  ['20 min: equivalencia y valores frontera.','45 min: laboratorio de 7 versiones defectuosas.','35 min: diagnóstico y reto de descargas.','20 min: corrección y cuaderno.']);
 improve(2,'Explorar una aplicación real ante quejas incompletas, reproducir dos fallos desde cero sin pasos sobrantes y descartar falsos defectos citando la regla.',
  'Reproduce el fallo desde un estado conocido y retira un paso cada vez. Si el mismo fallo persiste, ese paso sobra. Si el producto cumple la regla pero perjudica al usuario, registra el riesgo y pide revisar el requisito.',
  'En Practica, resuelve «Tres quejas y ningún dato» (50 min): completa el calentamiento sin apuntes, explora la app de reservas del restaurante, construye los dos tickets mínimos verificados por el reproductor automático y responde a Soporte sobre lo que no es defecto.',
  ['15 min: teoría y ejemplo.','50 min: reto interactivo del restaurante (con calentamiento inicial).','35 min: revisión y cuaderno.','20 min: contraste y cierre.']);
 improve(3,'Planificar humo, confirmación y regresión en 25 minutos, adaptarse a un aviso de negocio y bloquear C con evidencia.',
  'Repetir la prueba que falló permite comprobar la corrección. Guárdala para detectar una regresión en versiones futuras. Si solo tienes 25 minutos, explica qué riesgo cubre cada prueba y qué riesgo quedará sin comprobar.',
  'En Practica, resuelve «Versión C con el reloj en contra» (50 min): planifica en el tablero con límite de 25 minutos, ajusta ante el aviso del cupón, bloquea tus predicciones, ejecuta la consola de C, detecta el defecto oculto de tu variante y decide el lanzamiento.',
  ['20 min: concepto y ejemplo.','50 min: consola «Versión C con el reloj en contra».','30 min: análisis de riesgos y taller base.','20 min: corrección y dossier.']);
 improve(4,'Auditar afirmaciones de un agente de IA contra su registro literal, explorar una app para reproducir una pérdida de datos oculta y reescribir el encargo con oráculo.',
  'Una IA puede describir una prueba que nunca ejecutó. Compara cada afirmación con el registro. Define un oráculo, la regla o referencia que determina el resultado esperado, e indica qué evidencia debe guardar y cuándo debe detenerse.',
  'En Practica, resuelve «Auditar a un agente de IA» (45 min): supera el calentamiento de fronteras al céntimo, clasifica las 6 afirmaciones del agente, explora la app de fichas hasta provocar el fallo oculto y redacta el encargo corregido.',
  ['20 min: teoría y ejemplo.','45 min: auditoría y exploración viva del agente IA.','35 min: contraste y cuaderno.','20 min: repaso y cierre.']);
 improve(5,'Integrar toda la semana sin pistas ni apuntes: auditar una taquilla de cine nueva, cazar dos fallos en 12 casos y defender la decisión bajo presión.',
  'En una auditoría real no hay pistas ni una lista cerrada de fallos: analizas el requisito en busca de ambigüedades, ejecutas una batería eficiente comprobando efectos secundarios en el estado y defiendes tu recomendación de lanzamiento con evidencia concreta incluso bajo presión de calendario.',
  'En Practica, resuelve «Auditoría completa de un producto nuevo» (75 min, sin pistas): detecta la ambigüedad, diseña y ejecuta hasta 12 casos sobre el mapa interactivo de butacas, documenta los 2 fallos hallados y defiende tu recomendación frente a la presión del estreno.',
  ['15 min: preparación sin apuntes.','75 min: auditoría completa de la taquilla de cine.','20 min: control semanal.','10 min: dossier y cierre.']);
 improve(6,'Predecir valores y tipos, corregir una expresión y ejecutarla con entradas nuevas.',
  'Una constante que coincide con una sola prueba no implementa una regla. Si el campo contiene "18", x + 5 devuelve texto; comprueba el tipo antes de corregir. En Revisa registrarás predicción, modificación, ejecución con tres entradas y razonamiento. Es evidencia de un ejercicio, independiente de haber recorrido la sesión.',
  'Dedica 12 minutos del bloque de práctica a la expresión guiada de Revisa; utiliza el taller libre para los demás ejercicios de JavaScript.',
  ['25 min: valores, tipos y variables.','50 min: taller JavaScript.','12 min: evaluación de conversión.','23 min: corregir y explicar casos.','10 min: cuaderno.']);
 improve(8,'Recuperar el significado de confirmación y regresión en un caso técnico nuevo.',
  'Cuando escribas una función, conserva como prueba el caso que reveló un error. Añade entradas relacionadas para detectar efectos secundarios. Recuerda que comparar con el requisito es distinto de copiar una salida.',
  'Resuelve dos minutos de recuperación en Revisa antes de consultar soluciones.',
  ['25 min: funciones y parámetros.','60 min: práctica.','2 min: recuperación.','23 min: corrección.','10 min: cuaderno.']);
 improve(9,'Trazar valores por iteración y verificar el contador con una entrada inédita.',
  'Un bucle mantiene estado: antes de ejecutar, anota el valor de caso.ok y el contador antes y después de cada vuelta. Si no cambia cuando la condición es falsa, la traza respeta la regla. Una prueba final acertada puede ocultar un error de iteración.',
  'En Revisa, completa la traza de tres casos antes de observar la ejecución y predice el resultado de otra batería (mínimo 8 de 10 y dos criterios críticos).',
  ['25 min: arrays, objetos y bucles.','55 min: taller del contador.','12 min: traza y transferencia.','18 min: corrección.','10 min: cuaderno.']);
 improve(10,'Localizar, explicar y corregir dos errores de un contador sin alterar la entrada.',
  'Depurar consiste en aislar una diferencia, predecir su consecuencia y comprobar la corrección. En un array el índice inicial es 0. Una asignación (=) modifica el dato; una comparación (===) no lo modifica. Dos errores pueden ocultarse entre sí: comprueba tanto la cuenta como el estado de entrada.',
  'En Revisa, diagnostica el contador defectuoso, elige ambas correcciones y predice el resultado de dos casos nuevos.',
  ['25 min: depuración y errores de lógica.','50 min: taller de código.','15 min: contador con dos errores.','20 min: explicación y corrección.','10 min: cuaderno.']);
 improve(16,'Revisar el alcance de una prueba de API propuesta por IA y añadir aserciones observables.',
  'Un código HTTP correcto no demuestra que la operación haya cumplido todas sus obligaciones. Una prueba de negocio contrasta contenido de la respuesta, estado posterior y persistencia. Cuando una IA propone una prueba, vuelve al contrato y añade verificaciones específicas antes de aceptar su resultado.',
  'En Revisa, audita una prueba sugerida por IA, identifica tres comprobaciones ausentes y contrasta la evidencia simulada del servicio.',
  ['25 min: flujo y contratos.','50 min: práctica de extremo a extremo.','15 min: auditoría de la prueba de IA.','20 min: corrección.','10 min: cuaderno.']);
})();

// IT-012: aplicar la revisión curricular después de las adaptaciones históricas.
BaseIA.Competencias?.apply();
