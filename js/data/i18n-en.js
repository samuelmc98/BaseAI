/* Reviewed translations for common UI and the first six published lesson readings.
   Spanish remains the canonical academic and assessment data. */
window.BaseIA = window.BaseIA || {};
BaseIA.English = (() => {
 const entries = [
 ['Campus','Campus'],['Biblioteca IA','AI Library'],['Progreso IA','AI Progress'],['Proyectos','Projects'],['Aula','Classroom'],['Programa','Programme'],['Progreso','Progress'],['Aprende','Learn'],['Practica','Practise'],['Revisa','Review'],['Claro','Light'],['Oscuro','Dark'],['☀ Claro','☀ Light'],['☾ Oscuro','☾ Dark'],['Tema oscuro','Dark theme'],['Saltar al contenido','Skip to content'],['Cronómetro de estudio','Study timer'],['Acceder','Sign in'],['Tu campus de aprendizaje','Your learning campus'],['BASE AI STUDY · FORMACIÓN GRATUITA','BASE AI STUDY · FREE EDUCATION'],['CLASES DISPONIBLES COMPLETADAS','AVAILABLE CLASSES COMPLETED'],['Aprende QA e inteligencia artificial','Learn QA and artificial intelligence'],['Empieza desde cero. Prueba una aplicación, aprende a programar y evalúa respuestas de IA.','Start from scratch. Test an application, learn to code and evaluate AI responses.'],['Empezar clase','Start class'],['Continuar','Continue'],['Repasar','Review'],['Ver programa','View programme'],['Primera clase · Qué hace un QA · 2 horas','First class · What a QA does · 2 hours'],['Ver progreso','View progress'],['Progreso de retos','Challenge progress'],['Nivel actual','Current level'],['Compras fiables','Reliable purchases'],['QA desde cero','QA from scratch'],['Mercado · Comercio electrónico','Marketplace · E-commerce'],['Qué hace un QA','What a QA does'],['Del requisito a una prueba','From a requirement to a test'],['Casos positivos, negativos y límites','Positive, negative and boundary cases'],['Informes de bugs','Bug reports'],['Confirmación y regresión','Confirmation and regression'],['Revisión de IA','AI review'],['Decisión de lanzamiento','Release decision'],['Clases de esta semana','This week’s classes'],['Secciones de la clase','Class sections'],['Pendiente','Pending'],['Recorrida','Completed'],['Competencia demostrada','Competency demonstrated'],['Competencia demostrada en decisiones objetivas','Competency demonstrated in objective decisions'],['Objetivo de la clase:','Class objective:'],['Recupera lo aprendido antes de empezar','Recall what you learned before starting'],['Intenta responder sin consultar apuntes; vuelve después de la práctica para contrastar tu respuesta.','Try to answer without consulting your notes; return after the practical exercise to compare your answer.'],['Ejemplo explicado','Worked example'],['Profundizar en el tema','Explore the topic in depth'],['Organiza tus 120 minutos','Plan your 120 minutes'],['Ir a la práctica →','Go to practice →'],['Revisar mi trabajo','Review my work'],['Qué debes entregar y cómo revisarlo','What to submit and how to review it'],['El texto abierto se revisa con estos criterios; no se acredita automáticamente.','Open-ended responses are reviewed against these criteria; they are not automatically certified.'],['Añadir apuntes','Add notes'],['Ver mis apuntes','View my notes'],['Cuaderno personal','Personal notebook'],['Resultados, dudas o ideas para repasar','Results, questions or ideas to review'],['Ir al repaso →','Go to review →'],['Volver a practicar','Back to practice'],['Navegar entre clases','Navigate between classes'],['← Anterior','← Previous'],['La reunión antes de programar','The meeting before coding'],['Cazar siete versiones defectuosas','Catch seven faulty versions'],['Tres quejas y ningún dato','Three complaints and no data'],['Versión C con el reloj en contra','Version C against the clock'],['Auditar a un agente de IA','Audit an AI agent'],['Auditoría completa de un producto nuevo','Complete audit of a new product'],['Interrogar','Ask questions'],['Predecir (8)','Predict (8)'],['Juzgar (8)','Assess (8)'],['Priorizar','Prioritise'],['En curso','In progress'],['Consultar','Review'],['Fases del reto','Challenge stages'],['Progreso del reto','Challenge progress'],['Respuestas anteriores','Previous responses'],['Redacta al menos 3 preguntas bloqueantes que impiden probar. En cada una indica dos interpretaciones distintas posibles.','Write at least 3 blocking questions that prevent testing. For each, provide two different possible interpretations.'],['Pregunta concreta a Producto','Specific question for Product'],['Interpretación A','Interpretation A'],['Interpretación B','Interpretation B'],['+ Añadir otra pregunta','+ Add another question'],['Cerrar preguntas y recibir respuestas de Producto →','Lock questions and receive Product’s answers →'],['Completa al menos 3 preguntas con sus dos interpretaciones posibles.','Complete at least 3 questions with two possible interpretations each.'],['Pedir pista (cuenta como intento asistido)','Request a hint (counts as an assisted attempt)'],['Busca palabras sin número o sin regla operativa: «antelación», «lista de espera», «impagada» y duplicados.','Look for terms with no number or operational rule: notice period, waiting list, unpaid fees and duplicate bookings.'],['Autoevaluación de tus preguntas (5 ambigüedades clave · redacción pendiente de revisión)','Self-assessment of your questions (5 key ambiguities · writing pending review)'],['Plazo exacto de cancelación («con antelación» no define horas ni si el límite entra).','Exact cancellation deadline (“in advance” does not specify hours or whether the boundary is included).'],['Funcionamiento de la lista de espera (¿el primero entra solo o requiere confirmar?).','Waiting list behaviour (is the first person admitted automatically or must they confirm?).'],['Definición de cuota impagada (¿desde el día 1 o tras un margen de días vencidos?).','Definition of unpaid fees (from day 1 or after a grace period?).'],['Reservas repetidas (¿un socio puede reservar varias plazas en la misma clase?).','Duplicate bookings (can one member book multiple places in the same class?).'],['Límite de la lista de espera (¿cuántas personas caben en espera?).','Waiting list limit (how many people can wait?).'],['Predice el resultado esperado de los 8 casos antes de ver la app. Al continuar quedarán bloqueados.','Predict the expected result of the 8 cases before viewing the app. Your predictions will be locked when you continue.'],['Confirmada','Confirmed'],['En espera','Waitlisted'],['Cancelada','Cancelled'],['Rechazada','Rejected'],['Bloquear predicciones y observar la app →','Lock predictions and observe the app →'],['Selecciona el resultado esperado en los 8 casos.','Select the expected result for all 8 cases.'],['Clasifica las 8 observaciones de la app. Distingue defecto real, ausencia de evidencia y regla no definida.','Classify the 8 app observations. Distinguish an actual defect, missing evidence and an undefined rule.'],['Cumple','Complies'],['Defecto','Defect'],['Sin evidencia sobre la lista','No evidence about the list'],['Falta una regla','A rule is missing'],['Guardar clasificaciones y priorizar riesgos →','Save classifications and prioritise risks →'],['Consulta de solo lectura. Tu fase actual y tus predicciones quedan intactas.','Read-only view. Your current stage and predictions remain unchanged.'],['Sin registrar','Not recorded'],['No hay anotaciones registradas para esta fase.','No notes have been recorded for this stage.'],['Completa el reto interactivo en Practica. Los apuntes por sí solos no acreditan la práctica.','Complete the interactive challenge in Practise. Notes alone do not demonstrate practical competency.'],['Estado:','Status:'],['Práctica:','Practice:'],['Sin evidencia de práctica registrada','No practical evidence recorded'],['Ir al reto práctico →','Go to the practical challenge →'],['Abrir reto en Practica','Open challenge in Practise'],['Control semanal','Weekly assessment'],['Descargar dossier semanal','Download weekly dossier'],['Plan académico · 2027','Academic plan · 2027'],['Programa de estudios','Study programme'],['Dos especialidades conectadas: QA Automation e ingeniería de IA.','Two connected specialisations: QA Automation and AI Engineering.'],['Laboratorios adicionales','Additional labs'],['Explora cuatro entornos de práctica','Explore four practice environments'],['Práctica · HTTP 400 e integridad de datos','Practice · HTTP 400 and data integrity'],['Expediente local','Local academic record'],['Seguimiento académico','Academic progress'],['Resultados y entregas de tu propio itinerario.','Results and submissions from your own learning path.'],['Exportar progreso y cuaderno','Export progress and notebook'],['Importar una copia','Import a backup'],['Calificaciones por semana','Weekly grades'],['En preparación','In preparation'],['Aviso Legal','Legal notice'],['Privacidad','Privacy'],['Cookies','Cookies'],['Términos de Uso y Venta','Terms of use and sale'],['Configurar Cookies','Cookie settings'],['© Base AI Study · QA e inteligencia artificial','© Base AI Study · QA and artificial intelligence'],['Itinerario Profesional · 10 Niveles','Professional programme · 10 levels'],['Material adicional del programa anterior. El itinerario personalizado y sus evaluaciones están en Campus.','Additional material from the previous programme. The personalised learning path and its assessments are in Campus.'],['Repaso recomendado:','Recommended review:'],['Espacio Privado de Estudio','Private study space'],['Progreso de la biblioteca IA','AI Library progress'],['Apuntes Personales','Personal notes'],['Laboratorio de Proyectos','Project lab'],['Selecciona un proyecto','Select a project'],['Arquitectura y decisiones técnicas','Architecture and technical decisions'],['Código principal / Pseudocódigo (Python)','Main code / pseudocode (Python)'],['Base','Base'],['AI','AI'],['Study','Study'],['Base AI Study','Base AI Study'],['QA','QA'],['JavaScript','JavaScript'],['Web','Web'],['IA','AI'],['Python','Python'],['SQL','SQL'],['HTTP','HTTP']
 ];
 const dict=new Map(entries);
 // Source keys use the actual published reading strings, not duplicated mutable course data.
 // Exact source-key matches prevent stale translations when a lesson is revised.
 [
  [
    "¿Qué aporta un QA al equipo?",
    "What does a QA contribute to the team?"
  ],
  [
    "QA significa aseguramiento de la calidad. Un QA ayuda al equipo a prevenir errores, descubrir problemas y entender qué riesgos quedan antes de publicar. La calidad es responsabilidad de todo el equipo. Probar el producto es solo una parte del trabajo.",
    "QA stands for quality assurance. A QA helps the team prevent errors, discover problems and understand remaining risks before releasing. Quality is the responsibility of the whole team. Testing the product is only part of the work."
  ],
  [
    "Antes de programar, el QA aclara con producto qué necesita el usuario. Durante el desarrollo diseña pruebas y contrasta lo esperado con lo observado. Si encuentra una diferencia, aporta pruebas para reproducirla. Tras la corrección vuelve a comprobarla y comunica qué queda sin probar.",
    "Before coding, QA clarifies with Product what the user needs. During development, QA designs tests and compares expected and observed behaviour. If there is a difference, QA provides evidence to reproduce it. After the fix, QA checks again and communicates what remains untested."
  ],
  [
    "Una tienda promete «envío gratis desde 30 €». El QA pregunta si se calcula antes o después de los descuentos. Producto confirma que cuenta el total final. Un pedido de 32 € con un cupón de 5 € queda en 27 €. Cobrar el envío es correcto. Aclarar esa regla evitó informar de un error inexistente.",
    "A shop promises “free shipping from €30”. QA asks whether this is calculated before or after discounts. Product confirms that the final total counts. A €32 order with a €5 coupon comes to €27. Charging shipping is correct. Clarifying the rule prevented reporting a non-existent defect."
  ],
  [
    "¿Por qué una prueba negativa puede pasar?",
    "Why can a negative test pass?"
  ],
  [
    "Primero clasifica la entrada: válida si cumple el requisito, inválida si lo incumple. Después predice la respuesta. Una prueba positiva usa una entrada válida; una negativa comprueba el rechazo previsto de una inválida. El veredicto compara la regla con lo observado: un rechazo correcto es PASA.",
    "First classify the input: valid if it meets the requirement, invalid if it does not. Then predict the response. A positive test uses valid input; a negative test checks the expected rejection of invalid input. The verdict compares the rule with observed behaviour: a correct rejection is a PASS."
  ],
  [
    "Divide los datos en grupos que deberían recibir el mismo tratamiento. Busca el punto donde cambia cada regla y prueba el valor anterior, el exacto y el siguiente. Una entrada válida sin descuento sigue siendo válida.",
    "Divide the data into groups that should receive the same treatment. Find where each rule changes and test the previous, exact and next values. Valid input without a discount is still valid."
  ],
  [
    "Una taquilla admite de 1 a 5 entradas. A partir de 3 aplica un descuento. Con 2 entradas la compra es válida sin descuento. Con 3 es válida con descuento. Con 6 es inválida y debe rechazarse. Si la taquilla rechaza 6, la prueba PASA. Si acepta 6, FALLA aunque no aparezca ningún error en pantalla.",
    "A ticket office allows 1 to 5 tickets. Starting at 3 it applies a discount. With 2 tickets the purchase is valid without a discount. With 3 it is valid with a discount. With 6 it is invalid and must be rejected. If the ticket office rejects 6, the test PASSES. If it accepts 6, it FAILS even if no error appears on screen."
  ],
  [
    "¿Qué convierte una anomalía en un informe útil?",
    "What makes an anomaly a useful report?"
  ],
  [
    "Un defecto es un problema del producto. El fallo es lo que observamos cuando ese problema se manifiesta. Un informe útil separa la observación de cualquier hipótesis sobre su causa.",
    "A defect is a problem in the product. A failure is what we observe when that problem manifests itself. A useful report separates the observation from any hypothesis about its cause."
  ],
  [
    "El entorno y el estado inicial explican cuándo sucede. Los pasos y los datos exactos permiten repetirlo. La regla, el resultado real y la evidencia explican por qué importa. Pide a otro tester que lo reproduzca leyendo solo el ticket; si necesita aclaraciones, mejora el informe.",
    "The environment and initial state explain when it happens. Exact steps and test data make it reproducible. The rule, actual outcome and evidence explain why it matters. Ask another tester to reproduce it using only the ticket; if they need clarification, improve the report."
  ],
  [
    "En una agenda V4 vacía, crea una cita llamada Ruta, cambia el nombre a Río, guarda y vuelve a abrirla. Se esperaba Río, pero vuelve Ruta. Un revisor puede repetir estos pasos; el impacto es perder la edición. No sabemos si el origen está en la base de datos.",
    "In an empty V4 calendar, create an appointment called Ruta, rename it Río, save it and reopen it. Río was expected, but Ruta reappears. A reviewer can repeat these steps; the impact is loss of the edit. We do not know whether the underlying cause is in the database."
  ],
  [
    "¿Qué demuestra una corrección?",
    "What does a fix demonstrate?"
  ],
  [
    "La prueba de confirmación repite las condiciones del fallo original en la versión corregida. La regresión busca daños en funciones que ya funcionaban y que el cambio podría afectar.",
    "Confirmation testing repeats the conditions of the original failure in the corrected version. Regression testing looks for damage to previously working features that the change could affect."
  ],
  [
    "Una confirmación satisfactoria solo responde a la primera pregunta. El alcance de la regresión depende de qué otros recorridos usan la misma lógica. Un caso confirmado hoy puede proteger una versión futura. Cerrar una incidencia no significa aprobar una versión completa.",
    "Successful confirmation only answers the first question. The scope of regression depends on which other workflows use the same logic. A case confirmed today can protect a future release. Closing a defect does not mean approving an entire release."
  ],
  [
    "Si se corrige la hora de una cita, repetir la reserva fallida confirma el arreglo. Si al mover la cita desaparece el aviso que antes funcionaba, el ticket de horario puede cerrarse y el nuevo fallo requiere otro ticket. No se debe aprobar toda la versión sin revisar el riesgo.",
    "If an appointment time is fixed, repeating the failed booking confirms the fix. If moving the appointment causes a previously working notification to disappear, the scheduling ticket can be closed and the new failure requires another ticket. The entire release should not be approved without reviewing that risk."
  ],
  [
    "¿Cómo se evalúa una respuesta de IA?",
    "How do you evaluate an AI response?"
  ],
  [
    "Un asistente puede producir una explicación convincente sin haber visto el producto. Una afirmación verificable describe algo que se puede contrastar con una fuente o una observación.",
    "An assistant can produce a convincing explanation without having seen the product. A verifiable claim describes something that can be checked against a source or observation."
  ],
  [
    "La especificación indica lo que debería pasar. Una ejecución muestra lo que pasó en unas condiciones concretas. Cuando faltan datos, la conclusión queda pendiente.",
    "The specification states what should happen. An execution shows what happened under particular conditions. If evidence is missing, the conclusion remains pending."
  ],
  [
    "«Nunca se permiten duplicados» es más amplio que «se rechazó este correo repetido». La segunda frase se sostiene con una prueba. La primera deja abiertas variantes como mayúsculas o espacios.",
    "“Duplicates are never allowed” is broader than “this repeated email address was rejected”. The latter is supported by a test. The former leaves open variants such as capitalisation or spaces."
  ],
  [
    "¿Quién decide si se puede publicar?",
    "Who decides whether a release can go ahead?"
  ],
  [
    "El QA aporta una recomendación basada en pruebas. La persona responsable del lanzamiento pondera el riesgo para los usuarios, las alternativas y el coste de esperar.",
    "QA provides an evidence-based recommendation. The person responsible for the release weighs the risk to users, the alternatives and the cost of waiting."
  ],
  [
    "La gravedad describe el daño posible. La probabilidad estima con qué frecuencia podría ocurrir. El riesgo residual es el que permanece tras las medidas tomadas.",
    "Severity describes the possible harm. Likelihood estimates how often it could occur. Residual risk is what remains after mitigation measures."
  ],
  [
    "Con 99 pruebas correctas de 100 podría convenir frenar la publicación si la restante revela un cobro doble. El porcentaje por sí solo oculta el impacto.",
    "With 99 out of 100 successful tests, it could still be best to stop the release if the remaining test reveals double charging. The percentage alone hides the impact."
  ]
].forEach(([es,en])=>dict.set(es,en));
 [
  [
    "Un requisito es lo que se acuerda que el producto debe hacer; una prueba lo contrasta. Si la regla no decide un caso, no se puede afirmar que ese caso sea un defecto. La pregunta debe permitir elegir entre resultados diferentes.",
    "A requirement is what the product is agreed to do; a test checks it. If the rule does not determine a case, you cannot claim that the case is a defect. The question must distinguish between different outcomes."
  ],
  [
    "Un almacén avisa «cuando queda poco stock». ¿Al llegar a 2 unidades o al quedar menos de 2? Con 2 unidades, las dos interpretaciones predicen avisos distintos.",
    "A warehouse raises an alert “when stock is low”. Does this mean when stock reaches 2 units, or when it falls below 2? At 2 units, the two interpretations predict different alerts."
  ],
  [
    "Una partición representa entradas que deberían recibir el mismo tratamiento. Una frontera es donde cambia ese tratamiento. Si además existe una restricción de unidad o incremento, compruébala aunque el dato esté dentro del intervalo.",
    "A partition represents inputs that should receive the same treatment. A boundary is where that treatment changes. If there is also a unit or increment constraint, check it even when the data is within the range."
  ],
  [
    "Carga de archivos entre 2 y 8 MB (ambos incluidos), solo MB enteros: 1 y 9 se rechazan por rango, 2 y 8 se admiten, 4,5 se rechaza por unidad.",
    "File uploads from 2 to 8 MB (both inclusive), whole MB only: 1 and 9 are rejected for being out of range; 2 and 8 are accepted; 4.5 is rejected because of the unit constraint."
  ],
  [
    "El síntoma observado no prueba su causa interna. Un ticket es una hipótesis reproducible sobre incumplimiento del contrato. Una captura sin acciones ni datos no es una reproducción.",
    "An observed symptom does not prove its internal cause. A ticket is a reproducible hypothesis that the contract has been violated. A screenshot without actions or data is not a reproduction."
  ],
  [
    "V2, carrito vacío: añade 1 unidad de 12 €, confirma y recarga. Debía aparecer 1; aparecen 2. Un revisor puede empezar con carrito vacío y repetirlo.",
    "V2, empty cart: add one €12 item, confirm and reload. One item was expected; two appear. A reviewer can start with an empty cart and reproduce this."
  ],
  [
    "Confirmación comprueba si el defecto original se ha corregido. Regresión verifica conductas relacionadas que antes funcionaban. El humo comprueba que las funciones esenciales permiten continuar. Ninguna prueba aislada garantiza el lanzamiento.",
    "Confirmation checks whether the original defect has been fixed. Regression verifies related behaviours that previously worked. Smoke testing checks whether essential functions allow testing to continue. No individual test guarantees a release."
  ],
  [
    "Una corrección permite eliminar una reserva duplicada. La confirmación repite ese duplicado; la regresión comprueba que una reserva distinta no se elimina y que el cupo vuelve una sola vez.",
    "A fix allows a duplicate reservation to be removed. Confirmation repeats the duplicate scenario; regression checks that a different reservation is not removed and that capacity is restored only once."
  ],
  [
    "Un resultado que coincide con una sugerencia no verifica todos sus supuestos. Descompón afirmaciones universales en hechos comprobables; un contraejemplo válido basta para refutar una regla absoluta. Cita la regla, no el tono del asistente.",
    "An outcome that matches a suggestion does not verify all its assumptions. Break universal claims into verifiable facts; one valid counterexample is enough to refute an absolute rule. Cite the rule, not the assistant’s tone."
  ],
  [
    "Una IA dice que un descuento del 10 % y otro del 15 % siempre se acumulan. Si el contrato permite solo el mayor, 100 € se convierten en 85 €, no en 75 €.",
    "An AI claims that a 10% discount and a 15% discount always stack. If the contract allows only the larger discount, €100 becomes €85, not €75."
  ],
  [
    "Un porcentaje de aprobación no pondera el impacto. Una decisión debe recoger evidencia, bloqueos y lo no probado; una condición de salida tiene que ser verificable.",
    "A pass rate does not weight impact. A decision must include evidence, blockers and what was not tested; an exit condition must be verifiable."
  ],
  [
    "De 20 casos, 18 pasan, uno detecta una pérdida de reserva y otro está bloqueado. La recomendación puede ser no publicar aunque la tasa de los ejecutados sea alta.",
    "Of 20 cases, 18 pass, one reveals a lost reservation and another is blocked. The recommendation may be not to release even if the pass rate for executed cases is high."
  ],
  [
    "Convertir requisitos ambiguos del gimnasio en criterios comprobables y distinguir falta de evidencia de defecto.",
    "Turn ambiguous gym requirements into testable criteria and distinguish missing evidence from a defect."
  ],
  [
    "Sin apuntes, ¿qué diferencia hay entre una expectativa, una regla acordada y un defecto?",
    "Without notes, what is the difference between an expectation, an agreed rule and a defect?"
  ],
  [
    "Preguntas a Producto con dos interpretaciones, ocho predicciones, ocho juicios observados y tres riesgos justificados.",
    "Questions for Product with two interpretations, eight predictions, eight assessments of observations and three justified risks."
  ],
  [
    "Cada pregunta separa dos comportamientos y datos concretos.",
    "Each question distinguishes two behaviours and uses concrete data."
  ],
  [
    "Distingue incumplimiento, falta de regla y evidencia incompleta.",
    "Distinguish non-compliance, missing rules and incomplete evidence."
  ],
  [
    "Prioriza riesgos por impacto sobre socios y aforo.",
    "Prioritise risks by their impact on members and capacity."
  ],
  [
    "Principal",
    "Main"
  ],
  [
    "Plan: Free",
    "Plan: Free"
  ],
  [
    "Plan: Pro",
    "Plan: Pro"
  ],
  [
    "Diseñar una batería de fronteras y particiones que detecte las siete versiones defectuosas del aparcamiento.",
    "Design a suite of boundary and partition tests that detects the seven faulty versions of the car park."
  ],
  [
    "Reproducir dos defectos del restaurante con pasos mínimos y distinguir una queja que cumple la regla.",
    "Reproduce two restaurant defects with minimal steps and distinguish a complaint that complies with the rule."
  ],
  [
    "Priorizar humo, confirmación y regresión dentro de 25 minutos y adaptar el plan al aviso de Producto.",
    "Prioritise smoke, confirmation and regression tests within 25 minutes and adapt the plan to Product’s announcement."
  ],
  [
    "Auditar afirmaciones del agente IA con evidencia literal, explorar una pérdida de datos y corregir el encargo.",
    "Audit the AI agent’s claims using direct evidence, explore data loss and correct the task instructions."
  ],
  [
    "Auditar una taquilla desconocida sin pistas, reproducir dos fallos y defender una decisión con evidencia.",
    "Audit an unfamiliar ticket office without hints, reproduce two failures and defend a decision with evidence."
  ],
  [
    "Del gimnasio: ¿por qué cancelar justo en el límite es un buen caso?",
    "From the gym example: why is cancelling exactly at the boundary a good test case?"
  ],
  [
    "¿Qué datos exactos necesita otra persona para reproducir tu prueba de ayer?",
    "What exact data does someone else need to reproduce yesterday’s test?"
  ],
  [
    "¿Qué diferencia hay entre confirmar una corrección y probar una función relacionada?",
    "What is the difference between confirming a fix and testing a related feature?"
  ],
  [
    "Envío gratis desde 30 €: ¿qué tres datos al céntimo permiten probar la frontera sin mirar apuntes?",
    "Free shipping from €30: which three values, to the nearest cent, test the boundary without consulting notes?"
  ],
  [
    "Antes del examen, recuerda mentalmente: requisitos, fronteras, evidencia, ticket y riesgo.",
    "Before the exam, recall requirements, boundaries, evidence, tickets and risk."
  ]
].forEach(([es,en])=>dict.set(es,en));
 [["Cada reto breve suma 20 XP una sola vez. Cada control aprobado suma 100 XP. Gana la insignia al resolver los seis retos, completar las sesiones y aprobar el control. Puedes descansar sin perder puntos. Las entregas abiertas son autoevaluadas.", "Each short challenge awards 20 XP once. Each passed assessment awards 100 XP. Earn the badge by solving all six challenges, completing sessions and passing the assessment. Rest without losing points. Open-ended submissions are self-assessed."], ["◇ Compras fiables", "◇ Reliable purchases"], ["◇ Código comprobado", "◇ Verified code"], ["◇ Detective web", "◇ Web detective"], ["◇ Criterio de IA", "◇ AI judgement"], ["◇ Requisitos claros", "◇ Clear requirements"], ["◇ Límites bajo control", "◇ Boundaries under control"], ["◇ Exploración", "◇ Exploration"], ["◇ Decisión de entrega", "◇ Delivery decision"]].forEach(([es,en])=>dict.set(es,en));
 const patterns=[
 [/^SEMANA (\d+) · DÍA (\d+) · 2 HORAS$/u,'WEEK $1 · DAY $2 · 2 HOURS'],
 [/^SEMANA (\d+)$/u,'WEEK $1'],[/^Nivel (\d+) · (\d+) XP$/u,'Level $1 · $2 XP'],[/^(\d+) XP hasta el siguiente nivel$/u,'$1 XP until the next level'],[/^(\d+)\/6 retos$/u,'$1/6 challenges'],[/^Insignias de proyecto · (\d+)\/8$/u,'Project badges · $1/8'],[/^Reto del día (\d+)$/u,'Day $1 challenge'],[/^(\d+) % del itinerario completado$/u,'$1% of the learning path completed'],
 [/^QA desde cero · Día (\d+)\/6$/u,'QA from scratch · Day $1/6'],[/^Pendiente · Día (\d+) de 6$/u,'Pending · Day $1 of 6'],[/^Recorrida · Día (\d+) de 6$/u,'Completed · Day $1 of 6'],[/^Competencia demostrada · Día (\d+) de 6$/u,'Competency demonstrated · Day $1 of 6'],[/^Siguiente clase · Día (\d+) →$/u,'Next class · Day $1 →'],[/^Siguiente clase · Semana (\d+) →$/u,'Next class · Week $1 →'],[/^Paso (\d+) de (\d+)$/u,'Step $1 of $2'],[/^Pregunta bloqueante #(\d+)$/u,'Blocking question #$1'],[/^Caso (\d+) de (\d+)$/u,'Case $1 of $2'],[/^Observación (\d+) de (\d+)$/u,'Observation $1 of $2'],[/^RETO PRÁCTICO · 20 XP AL SUPERARLO · (\d+) min$/u,'PRACTICAL CHALLENGE · 20 XP ON PASSING · $1 min'],[/^RETO PRÁCTICO · XP YA REGISTRADOS · (\d+) min$/u,'PRACTICAL CHALLENGE · XP ALREADY RECORDED · $1 min'],[/^RETO DE PRÁCTICA · (\d+) min$/u,'PRACTICAL CHALLENGE · $1 min'],[/^Este reto interactivo se realiza en la pestaña Practica \((\d+) min\)\.$/u,'Complete this interactive challenge in the Practise tab ($1 min).'],
 [/^Encargo de Producto: «Los socios del gimnasio reservan clases\. Hay (\d+) plazas\. Se puede cancelar con antelación\. Si la clase se llena, hay lista de espera\. Con la cuota impagada no se puede reservar\.»$/u,'Product brief: “Gym members book classes. There are $1 places. Bookings can be cancelled in advance. If the class fills up, there is a waiting list. Members with unpaid fees cannot book.”'],
 [/^Producto responde: se cancela hasta (\d+) horas antes incluidas; el primero en espera entra solo; es impago un recibo vencido hace más de (\d+) días; una plaza por socio y clase; máximo (\d+) en espera\.$/u,'Product replies: cancellation is allowed up to $1 hours before the class (inclusive); the first waitlisted member is admitted automatically; a fee is unpaid if it is more than $2 days overdue; one place per member per class; a maximum of $3 people on the waiting list.'],
 [/^Hay (\d+) reservas de (\d+)\. Un socio al día reserva\.$/u,'There are $1 bookings out of $2. A member whose fees are up to date books.'],
 [/^La clase está llena \((\d+)\/(\d+)\) y la lista de espera vacía\. Un socio al día reserva\.$/u,'The class is full ($1/$2) and the waiting list is empty. A member whose fees are up to date books.'],
 [/^Clase llena \((\d+)\/(\d+)\) y ya hay (\d+) en espera\. Otro socio intenta reservar\.$/u,'The class is full ($1/$2) and $3 people are already waiting. Another member tries to book.'],
 [/^Un socio cancela exactamente (\d+) h 00 min antes de la clase\.$/u,'A member cancels exactly $1 h 00 min before the class.'],
 [/^Un socio cancela (\d+) h 59 min antes de la clase\.$/u,'A member cancels $1 h 59 min before the class.'],
 [/^Hay plaza\. Un socio tiene un recibo vencido hace exactamente (\d+) días e intenta reservar\.$/u,'A place is available. A member has a fee exactly $1 days overdue and tries to book.'],
 [/^Hay plaza\. Un socio tiene un recibo vencido hace (\d+) días e intenta reservar\.$/u,'A place is available. A member has a fee $1 days overdue and tries to book.'],
 [/^Hay plaza\. Un socio ya inscrito en esta clase intenta reservar otra plaza en la misma clase\.$/u,'A place is available. A member already registered for this class tries to book another place in the same class.'],
 [/^Con (\d+) reservas, un socio al día reserva y el contador marca (\d+)\.$/u,'With $1 bookings, a member whose fees are up to date books, and the counter shows $2.'],
 [/^Con (\d+) de (\d+), otro socio recibe «Confirmada»\.$/u,'With $1 of $2 places booked, another member receives “Confirmed”.'],
 [/^Cancelar a (\d+) h exactas se rechaza\.$/u,'Cancellation exactly $1 hours before the class is rejected.'],
 [/^Cancelar a (\d+) h 59 min se rechaza\.$/u,'Cancellation $1 h 59 min before the class is rejected.'],
 [/^Con un recibo vencido hace (\d+) días, se puede reservar\.$/u,'A booking is possible with a fee $1 days overdue.'],
 [/^Con (\d+) en espera, el siguiente es rechazado\.$/u,'With $1 people waiting, the next person is rejected.']
 ];
 dict.set('Tras cancelar aparece «Cancelada»; no se ha mirado la lista de espera.','After cancellation, “Cancelled” appears; the waiting list has not been checked.');
 dict.set('La confirmación llega en inglés.','The confirmation arrives in English.');
 function find(text) {
  if(dict.has(text))return dict.get(text);
  for(const [re,repl] of patterns)if(re.test(text))return text.replace(re,repl);
  const numbered=text.match(/^(\d{2}|[✓★])\s+(.+)$/u);
  if(numbered&&dict.has(numbered[2]))return numbered[1]+' '+dict.get(numbered[2]);
  const compound=text.match(/^(.+) · (\d+)\/6 retos$/u);
  if(compound&&dict.has(compound[1]))return dict.get(compound[1])+' · '+compound[2]+'/6 challenges';
  const review=text.match(/^Consultar (.+) \(fase completada\)$/u);
  if(review&&dict.has(review[1]))return 'Review '+dict.get(review[1])+' (completed stage)';
  const back=text.match(/^Volver a (.+)$/u);
  if(back&&dict.has(back[1]))return 'Back to '+dict.get(back[1]);
  return null;
 }
 return {find};
})();
