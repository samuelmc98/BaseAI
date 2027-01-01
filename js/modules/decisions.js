// Short, ungraded practice. Only answer indices are persisted, never a score.
window.BaseIA.Decisions=(()=>{
  const cases={
    1: {
      title: ["El minuto que separa dos tarifas", "The minute that separates two rates"],
      steps: [
        {"hint": ["Busca el punto donde cambia la gratuidad.", "Find where free parking ends."], "prompt": ["Otro parking ofrece 15 minutos gratis, inclusive. A y B cobran 0 € a los 14 y 2 € a los 16. Solo queda una prueba.", "Another car park offers 15 free minutes, inclusive. A and B charge €0 at 14 and €2 at 16. One test remains."], "choices": [["Probar 13", "Test 13"], ["Probar 15", "Test 15"], ["Probar 17", "Test 17"]], "answer": 1, "reason": ["Solo en 15 se distinguen «menos de 15» y «hasta 15 inclusive».", "Only 15 distinguishes “under 15” from “up to and including 15”."]},
        {"hint": ["¿El límite está incluido en la tarifa gratuita?", "Is the boundary included in the free period?"], "prompt": ["A cobra 2 € a los 15 minutos y B cobra 0 €. ¿Qué registras?", "At 15 minutes A charges €2 and B charges €0. What do you record?"], "choices": [["Ambas cumplen", "Both comply"], ["B cobra de menos", "B undercharges"], ["A cobra 2 € de más", "A overcharges by €2"]], "answer": 2, "reason": ["El minuto 15 sigue siendo gratuito. Adjunta la regla y ambos recibos.", "Minute 15 is still free. Attach the rule and both receipts."]}
      ]
    },
    2: {
      title: ["Reproduce el ticket", "Reproduce the ticket"],
      steps: [
        {"hint": ["¿Podrías empezar con la misma reserva?", "Could you start from the same booking?"], "prompt": ["«Al editar, la hora falla». ¿Qué necesitas para repetir el caso sin hablar con quien lo escribió?", "“The time breaks after editing.” What do you need to repeat it without asking the author?"], "choices": [["Hora inicial, cambio y pasos", "Starting time, change and steps"], ["Solo la prioridad", "Only the priority"], ["El nombre del autor", "The author’s name"]], "answer": 0, "reason": ["Un buen ticket permite reconstruir el estado inicial y ejecutar las mismas acciones.", "A good ticket lets you recreate the initial state and repeat the same actions."]},
        {"hint": ["Separa lo que leíste de la causa que sospechas.", "Separate what you read from the cause you suspect."], "prompt": ["Crea una reserva a las 13 h. Cámbiala a las 21 h, guarda y vuelve a abrirla. Ves las 13 h. ¿Qué adjuntas?", "Create a 13:00 booking. Change it to 21:00, save and reopen. It shows 13:00. What do you attach?"], "choices": [["La base de datos falla", "The database is broken"], ["Esperaba 21 h y leí 13 h al reabrir", "Expected 21:00, read 13:00 after reopening"], ["La web va mal", "The site is broken"]], "answer": 1, "reason": ["La segunda lectura muestra la discrepancia. La causa aún está por investigar.", "The second read shows the discrepancy. The cause still needs investigation."]}
      ]
    },
    3: {
      title: ["Quedan siete minutos", "Seven minutes left"],
      steps: [
        {"hint": ["¿Qué secuencia causaba el perjuicio económico?", "Which sequence caused financial harm?"], "prompt": ["Se ha corregido un doble cobro al reintentar. Tienes siete minutos. ¿Qué haces primero?", "A fix targets duplicate charges on retry. You have seven minutes. What do you do first?"], "choices": [["Revisar el pie de página", "Review the footer"], ["Cambiar el tema", "Change the theme"], ["Repetir el reintento original en 4 min", "Repeat the original retry in 4 min"]], "answer": 2, "reason": ["Confirmar exige repetir la secuencia que antes fallaba y contar los cobros.", "Confirmation requires repeating the failing sequence and counting the charges."]},
        {"hint": ["¿Qué recorrido distinto usa la misma lógica?", "Which different path uses the same logic?"], "prompt": ["Quedan tres minutos y solo hubo un cargo. ¿Qué regresión eliges y qué pospones?", "Three minutes remain and there was one charge. Which regression do you run and what do you defer?"], "choices": [["Pago normal ahora, colores después", "Normal payment now, colours later"], ["Otro reintento idéntico", "Another identical retry"], ["Una batería de 20 min", "A 20-minute suite"]], "answer": 0, "reason": ["El pago normal comparte la lógica de cobro. Documenta el riesgo visual que aceptas aplazar.", "Normal payment shares the charging logic. Document the visual risk you defer."]}
      ]
    },
    4: {
      title: ["Comprueba la afirmación de la IA", "Check the AI claim"],
      steps: [
        {"hint": ["¿Cómo leerías el valor sin escribirlo otra vez?", "How would you read the value without writing again?"], "prompt": ["Un asistente vio «Guardado» al cambiar el idioma a inglés. Afirma que el cambio persiste. ¿Qué pides?", "An assistant saw “Saved” after switching to English. It claims the change persists. What do you request?"], "choices": [["Otra captura del aviso", "Another image of the message"], ["Abrir de nuevo el mismo perfil", "Reopen the same profile"], ["Pulsar Guardar tres veces", "Press Save three times"]], "answer": 1, "reason": ["Una lectura nueva permite contrastar lo guardado sin repetir la escritura.", "A fresh read checks what was saved without repeating the write."]},
        {"hint": ["Pide dos observaciones comparables.", "Ask for two comparable observations."], "prompt": ["Al volver aparece español. ¿Cómo corriges el encargo al asistente?", "Spanish appears on return. How do you revise the task for the assistant?"], "choices": [["Dar el cambio por válido", "Pass the change"], ["Borrar el perfil", "Delete the profile"], ["Comparar el idioma antes y tras reabrir y adjuntar ambas lecturas", "Compare the language before and after reopening and attach both readings"]], "answer": 2, "reason": ["Exige el mismo perfil, la misma versión y las dos observaciones. Evita atribuir una causa sin pruebas.", "Require the same profile, version and both observations. Avoid unsupported causes."]}
      ]
    },
    5: {
      title: ["Defiende la decisión de estreno", "Defend the launch decision"],
      steps: [
        {"hint": ["¿Se ha probado la versión corregida?", "Has the fixed version been tested?"], "prompt": ["T1 bloquea butacas en pagos rechazados. T2 cobra mal a grupos. Se promete una corrección mañana. ¿Qué autorizas hoy?", "T1 locks seats after rejected payments. T2 mischarges groups. A fix is promised tomorrow. What do you allow today?"], "choices": [["Venta completa", "Full sales"], ["Mantener bloqueada la venta", "Keep sales blocked"], ["Venta con un aviso", "Sales with a warning"]], "answer": 1, "reason": ["Los dos tickets afectan a la venta y siguen sin una corrección verificada.", "Both tickets affect sales and still lack a verified fix."]},
        {"hint": ["Separa consultar horarios de comprar.", "Separate reading times from buying."], "prompt": ["Se verifica que la página aislada de horarios impide comprar incluso por enlace directo. ¿Qué cambia?", "The isolated timetable page blocks purchases even via direct links. What changes?"], "choices": [["Solo horarios, T1 y T2 siguen abiertos", "Timetable only, T1 and T2 remain open"], ["Venta completa", "Full sales"], ["Cerrar T1 sin repetirlo", "Close T1 without retesting"]], "answer": 0, "reason": ["Antes y después, la venta queda bloqueada. Solo cambia el alcance verificado de la página informativa.", "Sales remain blocked before and after. Only the verified scope of the information page changes."]}
      ]
    },
    6: {
      title: ["Sigue el tipo del dato", "Trace the data type"],
      steps: [
        {"hint": ["Fíjate en las comillas del primer operando.", "Notice the quotes around the first operand."], "prompt": ["El formulario entrega el texto \"08\". ¿Qué produce \"08\" + 2 en JavaScript?", "The form supplies the string \"08\". What does \"08\" + 2 produce in JavaScript?"], "choices": [["10 · number", "10 · number"], ["82 · number", "82 · number"], ["\"082\" · string", "\"082\" · string"]], "answer": 2, "reason": ["Con texto a la izquierda, + concatena. El cero inicial permanece.", "With a string on the left, + concatenates. The leading zero remains."]},
        {"hint": ["¿En qué momento se convierte el texto?", "When is the string converted?"], "prompt": ["Quieres sumar dos unidades y devolver un número. ¿Qué expresión cumple ambas condiciones?", "You need to add two units and return a number. Which expression meets both conditions?"], "choices": [["Number(\"08\" + 2)", "Number(\"08\" + 2)"], ["Number(\"08\") + 2", "Number(\"08\") + 2"], ["String(8 + 2)", "String(8 + 2)"]], "answer": 1, "reason": ["Convierte antes de sumar. Obtienes 10 de tipo number. Convertir después daría 82.", "Convert before adding. You get 10 of type number. Converting afterwards gives 82."]}
      ]
    },
    7: {
      title: ["Reconstruye el operador", "Reconstruct the operator"],
      steps: [
        {"hint": ["Busca el valor que coincide con el límite.", "Look for the value equal to the threshold."], "prompt": ["Edad mínima de 18 años. Dos filtros rechazan 17 y admiten 19. ¿Qué edad distingue los filtros > y >=?", "Minimum age 18. Two filters reject 17 and accept 19. Which age distinguishes > and >=?"], "choices": [["18", "18"], ["20", "20"], ["16", "16"]], "answer": 0, "reason": ["En la igualdad, solo uno de los dos operadores devuelve true.", "At equality, only one of the operators returns true."]},
        {"hint": ["Comprueba que también admite 19.", "Check that it also admits 19."], "prompt": ["El contrato admite a quien cumple 18 hoy. Completa la condición.", "The contract admits someone turning 18 today. Complete the condition."], "choices": [["edad > 18", "age > 18"], ["edad === 18", "age === 18"], ["edad >= 18", "age >= 18"]], "answer": 2, "reason": ["La secuencia para 17, 18 y 19 debe ser false, true, true. La igualdad sola excluiría a quienes tienen 19.", "For 17, 18 and 19 the sequence must be false, true, true. Equality alone would exclude 19-year-olds."]}
      ]
    },
    8: {
      title: ["La consola y el retorno", "Console and return value"],
      steps: [
        {"hint": ["Busca una instrucción que entregue el resultado.", "Look for a statement that returns the result."], "prompt": ["function doble(n) { console.log(n * 2) } imprime 12. ¿Qué contiene const x = doble(6)?", "function doble(n) { console.log(n * 2) } prints 12. What does const x = doble(6) contain?"], "choices": [["12", "12"], ["undefined", "undefined"], ["null", "null"]], "answer": 1, "reason": ["Mostrar 12 no lo entrega a la función que llama. Sin return se recibe undefined.", "Printing 12 does not pass it to the caller. Without return the caller receives undefined."]},
        {"hint": ["El siguiente cálculo necesita un número.", "The next calculation needs a number."], "prompt": ["Otra función necesita sumar 1 al resultado para obtener 13. ¿Qué cuerpo usas en doble?", "Another function needs to add 1 to the result to get 13. Which body do you use in doble?"], "choices": [["return n * 2", "return n * 2"], ["return console.log(n * 2)", "return console.log(n * 2)"], ["return String(n * 2)", "return String(n * 2)"]], "answer": 0, "reason": ["Ahora doble(6) + 1 produce 13. Devolver texto produciría \"121\".", "Now doble(6) + 1 produces 13. Returning a string would produce \"121\"."]}
      ]
    },
    9: {
      title: ["Reconstruye la traza", "Reconstruct the trace"],
      steps: [
        {"hint": ["¿Qué pasa con el acumulado al leer false?", "What happens to the running count on false?"], "prompt": ["El contador empieza en 0. Solo aumenta al leer true. Recorre [true, false, true].", "The counter starts at 0. It only increases on true. Trace [true, false, true]."], "choices": [["0 → 1 → 2 → 3", "0 → 1 → 2 → 3"], ["0 → 1 → 0 → 1", "0 → 1 → 0 → 1"], ["0 → 1 → 1 → 2", "0 → 1 → 1 → 2"]], "answer": 2, "reason": ["En la segunda vuelta, false conserva el 1 acumulado. El último true suma otra unidad.", "In the second iteration, false preserves the accumulated 1. The last true adds one."]},
        {"hint": ["¿Cuántas vueltas se ejecutan sin elementos?", "How many iterations run with no elements?"], "prompt": ["Con el mismo código y una lista vacía, ¿qué devuelve el contador al terminar el bucle?", "With the same code and an empty list, what does the counter return after the loop?"], "choices": [["0", "0"], ["1", "1"], ["undefined", "undefined"]], "answer": 0, "reason": ["No hay vueltas. Se devuelve el valor inicial, definido antes del bucle.", "There are no iterations. The initial value, defined before the loop, is returned."]}
      ]
    },
    10: {
      title: ["Aísla el coste duplicado", "Isolate the duplicated charge"],
      steps: [
        {"hint": ["¿Para qué valor coinciden x y 2 × x?", "For which value do x and 2 × x coincide?"], "prompt": ["Un pedido cuesta 10 €. Sospechas que se suman los portes dos veces. ¿Qué prueba revela el fallo?", "An order costs €10. You suspect shipping is added twice. Which test reveals the defect?"], "choices": [["Portes de 0 €", "€0 shipping"], ["Portes de 2 €", "€2 shipping"], ["Cambiar el color con envío gratuito", "Change colour with free shipping"]], "answer": 1, "reason": ["Con 2 € de portes esperas 12 €. El cálculo defectuoso da 14 €. Sumar cero dos veces oculta el problema.", "With €2 shipping you expect €12. The faulty calculation gives €14. Adding zero twice hides the issue."]},
        {"hint": ["Incluye el caso que funcionaba antes del cambio.", "Include the case that worked before the change."], "prompt": ["Tras corregirlo, ¿qué conjunto protege también el envío gratuito?", "After the fix, which set also protects free shipping?"], "choices": [["Solo 2 € → 12 €", "Only €2 → €12"], ["Solo 0 € → 10 €", "Only €0 → €10"], ["0 € → 10 € y 2 € → 12 €", "€0 → €10 and €2 → €12"]], "answer": 2, "reason": ["Una prueba confirma la reparación y la otra protege un comportamiento que ya funcionaba.", "One test confirms the fix and the other protects previously correct behaviour."]}
      ]
    },
    11: {
      title: ["Una tasa sin datos", "A rate without data"],
      steps: [
        {"hint": ["¿En cuál de los dos casos hubo ejecuciones?", "In which case were there actual runs?"], "prompt": ["La función devuelve null si no se ejecutó ninguna prueba. ¿Qué devuelve para 0 de 5 y 0 de 0, en ese orden?", "The function returns null if no tests ran. What does it return for 0 of 5 and 0 of 0, in that order?"], "choices": [["0 % y null", "0% and null"], ["0 % y 0 %", "0% and 0%"], ["null y 0 %", "null and 0%"]], "answer": 0, "reason": ["Cinco ejecuciones sin aciertos son evidencia. Sin ejecuciones falta el denominador.", "Five runs with no passes are evidence. With no runs the denominator is missing."]},
        {"hint": ["Multiplica por cien antes de redondear.", "Multiply by one hundred before rounding."], "prompt": ["Ahora pasan 5 de 6. Redondea al entero más cercano solo al final. ¿Qué publicas?", "Now 5 of 6 pass. Round to the nearest integer only at the end. What do you report?"], "choices": [["80 %", "80%"], ["83 %", "83%"], ["100 %", "100%"]], "answer": 1, "reason": ["5 ÷ 6 × 100 = 83,33… El redondeo prematuro cambia el resultado.", "5 ÷ 6 × 100 = 83.33… Rounding early changes the result."]}
      ]
    },
    12: {
      title: ["Dos lecturas del mismo viaje", "Two readings of the same trip"],
      steps: [
        {"hint": ["¿Qué dos valores puedes demostrar?", "Which two values can you demonstrate?"], "prompt": ["Viaje 7. La pantalla indica dos plazas tras reservar. Una consulta nueva de ese viaje devuelve tres. ¿Qué sabes?", "Trip 7. The screen shows two seats after booking. A fresh query for that trip returns three. What do you know?"], "choices": [["Falló la base de datos", "The database failed"], ["Las dos lecturas difieren", "The two readings differ"], ["La pantalla siempre acierta", "The screen is always right"]], "answer": 1, "reason": ["La diferencia es observable. Con estas dos lecturas todavía no puedes localizar la causa.", "The difference is observable. These readings alone cannot locate the cause."]},
        {"hint": ["Compara el identificador de ambas consultas.", "Compare both query IDs."], "prompt": ["Un compañero obtuvo tres plazas en el viaje 8. ¿Qué le pides para contrastar tu caso?", "A colleague got three seats on trip 8. What do you ask for to check your case?"], "choices": [["Una foto de otro viaje", "A screenshot of another trip"], ["Solo el código HTTP", "Only the HTTP status"], ["Repetir en el viaje 7 y registrar sesión y hora", "Repeat on trip 7 and record session and time"]], "answer": 2, "reason": ["Alinea identificador, sesión y momento de lectura. Una cifra igual de otro viaje no confirma el resultado.", "Match the ID, session and read time. An identical count on another trip does not confirm the result."]}
      ]
    },
    13: {
      title: ["Cambió el orden de los turnos", "The shifts changed order"],
      steps: [
        {"hint": ["¿Qué identifica al turno aunque cambie de sitio?", "What identifies the shift even if it moves?"], "prompt": ["Mañana (M7) y Tarde (T8) tienen un botón Reservar. Quieres M7. ¿Qué localizador resiste un cambio de orden?", "Morning (M7) and Afternoon (T8) both have a Book button. You want M7. Which locator survives reordering?"], "choices": [["Reservar dentro de Mañana", "Book within Morning"], ["El primer botón", "The first button"], ["El último botón", "The last button"]], "answer": 0, "reason": ["El nombre del panel delimita la búsqueda. La posición cambia al reordenar.", "The panel name scopes the search. Position changes after reordering."]},
        {"hint": ["Comprueba el identificador de la confirmación.", "Check the confirmation ID."], "prompt": ["Ahora aparece primero Tarde. Tras pulsar, ves «Confirmada · T8». ¿Pasa la prueba?", "Afternoon now comes first. After clicking, you see “Confirmed · T8”. Does the test pass?"], "choices": [["Sí, está confirmada", "Yes, it is confirmed"], ["Falla, esperaba M7", "Fail, expected M7"], ["Sí, existe T8", "Yes, T8 exists"]], "answer": 1, "reason": ["Verifica el destino, además del mensaje. Un clic válido puede reservar el turno equivocado.", "Verify the destination as well as the message. A valid click can book the wrong shift."]}
      ]
    },
    15: {
      title: ["Tres rechazos HTTP 400", "Three HTTP 400 responses"],
      steps: [
        {"hint": ["Busca una clave sin valor.", "Look for a key without a value."], "prompt": ["seats exige un entero positivo. ¿Qué cuerpo falla antes de validar el tipo porque ni siquiera es JSON válido?", "seats requires a positive integer. Which body fails before type validation because it is invalid JSON?"], "choices": [["{\"seats\":\"2\"}", "{\"seats\":\"2\"}"], ["{\"seats\":0}", "{\"seats\":0}"], ["{\"seats\":}", "{\"seats\":}"]], "answer": 2, "reason": ["Tras los dos puntos falta un valor. Las otras dos entradas sí se pueden interpretar como JSON.", "A value is missing after the colon. The other two inputs can be parsed as JSON."]},
        {"hint": ["Primero mira las comillas y después el mínimo.", "Check the quotes first and the minimum next."], "prompt": ["Clasifica \"2\" y 0 en los otros cuerpos, respectivamente.", "Classify \"2\" and 0 in the other bodies, respectively."], "choices": [["Tipo y rango", "Type and range"], ["Rango y sintaxis", "Range and syntax"], ["Dos errores de sintaxis", "Two syntax errors"]], "answer": 0, "reason": ["\"2\" es texto. El número 0 tiene el tipo correcto pero queda fuera del rango positivo.", "\"2\" is text. The number 0 has the right type but lies outside the positive range."]}
      ]
    },
    16: {
      title: ["Dos clientes y una plaza", "Two customers, one seat"],
      steps: [
        {"hint": ["¿Qué dos datos deben cuadrar tras una venta?", "Which two facts must agree after a sale?"], "prompt": ["Simulación con orden fijo. A y B leen una plaza libre. A obtiene 201 y B obtiene 409. ¿Qué falta comprobar?", "Fixed-order simulation. A and B see one free seat. A gets 201 and B gets 409. What else must you check?"], "choices": [["Solo el color del aviso", "Only the alert colour"], ["Confirmaciones y cupo final", "Confirmations and remaining capacity"], ["Solo el tiempo de respuesta", "Only response time"]], "answer": 1, "reason": ["Se espera una confirmación persistente y cero plazas disponibles.", "Expect one persisted confirmation and zero available seats."]},
        {"hint": ["¿Puede variar el orden en esta simulación?", "Can the order vary in this simulation?"], "prompt": ["La consulta devuelve una confirmación y cero plazas. ¿Qué puedes concluir?", "The query returns one confirmation and zero seats. What can you conclude?"], "choices": [["Nunca habrá sobreventa", "Overselling is impossible"], ["No hacen falta más pruebas", "No further testing is needed"], ["Este orden funciona, falta probar la concurrencia real", "This order works, real concurrency remains untested"]], "answer": 2, "reason": ["Un orden fijo comprueba un recorrido. Las solicitudes simultáneas pueden intercalarse de otro modo.", "A fixed order checks one path. Concurrent requests can interleave differently."]}
      ]
    },
    17: {
      title: ["Tres versiones del informe", "Three versions of the report"],
      steps: [
        {"hint": ["Reconstruye el archivo al ejecutar git add.", "Reconstruct the file at the time of git add."], "prompt": ["El último commit contiene A. Añades B, ejecutas git add y luego escribes C. ¿Qué está preparado?", "The last commit contains A. You append B, run git add and then write C. What is staged?"], "choices": [["A y B", "A and B"], ["Solo A", "Only A"], ["A, B y C", "A, B and C"]], "answer": 0, "reason": ["El área de preparación conserva la versión que tenía el archivo al ejecutar git add.", "The staging area retains the version captured by git add."]},
        {"hint": ["¿Se preparó C antes de registrar los cambios?", "Was C staged before committing?"], "prompt": ["Ejecutas git commit sin opciones y un compañero recibe ese commit. ¿Dónde queda C?", "You run git commit without options and a colleague receives that commit. Where is C?"], "choices": [["En el commit", "In the commit"], ["Solo en tu copia de trabajo", "Only in your working copy"], ["En la copia de ambos", "In both copies"]], "answer": 1, "reason": ["git diff muestra C pendiente. El compañero puede reproducir A y B con el commit recibido.", "git diff shows C pending. Your colleague can reproduce A and B from the commit."]}
      ]
    },
    18: {
      title: ["¿Hay una fuente para esa frase?", "Is there a source for that claim?"],
      steps: [
        {"hint": ["Busca un plazo de ingreso en la fuente.", "Look for a payment deadline in the source."], "prompt": ["Faro acepta artículos cerrados hasta el día 14 incluido. No consta cuándo llega el dinero. «Se ingresa mañana»…", "Faro accepts sealed items through day 14. Payment timing is unspecified. “It will arrive tomorrow” is…"], "choices": [["Está respaldado", "Supported"], ["Contradice un plazo de 48 horas", "Contradicted by a 48-hour deadline"], ["Carece de fuente", "Unsupported"]], "answer": 2, "reason": ["No consta un plazo. Inventar otro para refutarlo también sería un error.", "There is no stated deadline. Inventing another one to refute it would also be an error."]},
        {"hint": ["Comprueba cuál es el último día permitido.", "Check the last eligible day."], "prompt": ["«Se admite un artículo cerrado el día 15». ¿Cómo cambia la clasificación?", "“A sealed item is accepted on day 15.” How does the classification change?"], "choices": [["Sigue sin fuente", "Still unspecified"], ["Contradice el límite explícito", "Contradicts the explicit limit"], ["Está respaldado", "Supported"]], "answer": 1, "reason": ["El día 14 es el último permitido. Aquí sí existe una regla que contradice la frase.", "Day 14 is the last eligible day. Here a rule explicitly contradicts the claim."]}
      ]
    },
    19: {
      title: ["Cambia una sola condición", "Change just one condition"],
      steps: [
        {"hint": ["Evalúa por separado la fecha y el estado.", "Evaluate the date and condition separately."], "prompt": ["Faro permite devolver hasta el día 14 incluido y excluye artículos abiertos. Día 14, caja cerrada. ¿Qué responde?", "Faro accepts returns through day 14 and excludes opened items. Day 14, sealed box. What is the answer?"], "choices": [["Se admite", "Eligible"], ["Fuera de plazo", "Too late"], ["Falta la fecha", "Date missing"]], "answer": 0, "reason": ["La fecha está incluida y la excepción no se aplica.", "The date is included and the exception does not apply."]},
        {"hint": ["¿Qué dato cambió entre las dos consultas?", "Which fact changed between queries?"], "prompt": ["Mismo día, misma compra. La caja está abierta. ¿Qué instrucción evita repetir el primer veredicto?", "Same day, same purchase. The box is open. Which instruction prevents repeating the first verdict?"], "choices": [["Usa solo el día", "Use only the day"], ["Copia la última respuesta", "Copy the last answer"], ["Comprueba también el estado y cita la exclusión", "Check the condition too and cite the exclusion"]], "answer": 2, "reason": ["La apertura cambia el veredicto aunque el plazo siga vigente. Solo ha variado una condición.", "Opening the box changes the decision even within the deadline. Only one condition changed."]}
      ]
    },
    20: {
      title: ["Una conclusión correcta con una cita falsa", "A correct conclusion with a false citation"],
      steps: [
        {"hint": ["Intenta localizar la cláusula citada.", "Try to locate the quoted clause."], "prompt": ["La ficha dice «hasta el día 14 incluido, sin abrir». El asistente admite una caja cerrada el día 10 y cita una cláusula 9 inexistente. ¿Qué falla?", "The policy says “unopened through day 14”. The assistant accepts a sealed box on day 10 and cites a nonexistent clause 9. What fails?"], "choices": [["La fecha", "The date"], ["La cita", "The citation"], ["El estado de la caja", "The box condition"]], "answer": 1, "reason": ["Comprueba el veredicto y la fuente por separado. Una decisión acertada puede estar mal justificada.", "Check verdict and source separately. A correct decision can be poorly justified."]},
        {"hint": ["¿Sigue cumpliendo el artículo las condiciones?", "Does the item still meet the conditions?"], "prompt": ["¿Qué corrección conserva solo lo verificable?", "Which correction preserves only verifiable facts?"], "choices": [["Admitir por plazo y estado, citando la ficha", "Accept based on date and condition, citing the policy"], ["Rechazar por la cita falsa", "Reject due to the false citation"], ["Inventar la cláusula 8", "Invent clause 8"]], "answer": 0, "reason": ["Elimina la referencia inventada, mantén los hechos comprobados y señala la fuente real.", "Remove the invented reference, keep the verified facts and identify the actual source."]}
      ]
    },
    21: {
      title: ["Elige el denominador", "Choose the denominator"],
      steps: [
        {"hint": ["Excluye del denominador los casos pendientes.", "Exclude pending cases from the denominator."], "prompt": ["Cinco casos previstos. Pasan A, C y D. Falla B. E está pendiente. ¿Qué porcentaje de las pruebas ejecutadas pasa?", "Five planned cases. A, C and D pass. B fails. E is pending. What percentage of executed tests pass?"], "choices": [["60 %", "60%"], ["80 %", "80%"], ["75 %", "75%"]], "answer": 2, "reason": ["Hay tres éxitos entre cuatro ejecuciones. E todavía no tiene resultado.", "Three of four runs passed. E has no result yet."]},
        {"hint": ["Una ejecución fallida también cuenta.", "A failed run also counts."], "prompt": ["¿Cuánto del plan se ha ejecutado y qué falta?", "How much of the plan has run and what remains?"], "choices": [["75 %, falta B", "75%, B remains"], ["80 %, falta E", "80%, E remains"], ["100 %, nada", "100%, nothing"]], "answer": 1, "reason": ["Cobertura de ejecución = 4/5. El fallo B cuenta como ejecución y exige seguimiento.", "Execution coverage = 4/5. Failure B counts as executed and needs follow-up."]}
      ]
    },
    22: {
      title: ["La media puede ocultar un daño", "The average can hide harm"],
      steps: [
        {"hint": ["Busca un acierto de A que B perdió.", "Look for a pass in A that B lost."], "prompt": ["A pasa los casos 2 y 4. B pasa 1, 2, 3 y 5. ¿Qué cambio merece una revisión antes de ampliar el piloto?", "A passes cases 2 and 4. B passes 1, 2, 3 and 5. Which change needs review before expanding the pilot?"], "choices": [["El 4 pasa a fallar", "Case 4 now fails"], ["El 2 sigue pasando", "Case 2 still passes"], ["El 1 mejora", "Case 1 improves"]], "answer": 0, "reason": ["La tasa sube de 2/5 a 4/5, pero el caso 4 pierde una garantía previa.", "The rate rises from 2/5 to 4/5, but case 4 loses a previous guarantee."]},
        {"hint": ["Distingue el precio anunciado del cobro real.", "Distinguish a quoted price from an actual charge."], "prompt": ["Caso 4. B anuncia 4 € por una devolución gratuita. ¿Qué decisión defiendes?", "Case 4. B quotes €4 for a free return. Which decision do you defend?"], "choices": [["Ampliar por la media", "Expand based on the average"], ["Afirmar que ya hubo un cargo", "Claim a charge already occurred"], ["Frenar la ampliación y repetir el caso tras corregirlo", "Pause expansion and retest after the fix"]], "answer": 2, "reason": ["Se ha observado información económica falsa. Un cobro real requeriría otra evidencia.", "Incorrect pricing information was observed. An actual charge would require separate evidence."]}
      ]
    },
    23: {
      title: ["Cierra la auditoría con límites", "Close the audit with limits"],
      steps: [
        {"hint": ["¿Cuántas respuestas has observado?", "How many responses did you observe?"], "prompt": ["Dos consultas nuevas. A pregunta por una caja cerrada el día 13 y recibe una aceptación correcta. B pregunta por el coste y sigue pendiente. ¿Qué informas?", "Two new queries. A asks about a sealed box on day 13 and is correctly accepted. B asks about cost and is pending. What do you report?"], "choices": [["Dos aciertos", "Two passes"], ["Un acierto de una ejecución y 1/2 de cobertura", "One pass from one run and 1/2 coverage"], ["Un acierto y un fallo", "One pass and one failure"]], "answer": 1, "reason": ["Indica qué se ejecutó y qué se desconoce. Un pendiente no tiene veredicto.", "State what ran and what is unknown. A pending case has no verdict."]},
        {"hint": ["¿Qué consulta pone a prueba el riesgo económico?", "Which query tests the financial risk?"], "prompt": ["El criterio de parada es cualquier coste inventado. ¿Qué condición exiges antes de ampliar?", "Any invented fee is a stop condition. What do you require before expanding?"], "choices": [["Ejecutar B y contrastar el coste con la política", "Run B and compare the fee with the policy"], ["Contar B como aprobado", "Count B as passed"], ["Repetir solo A", "Repeat only A"]], "answer": 0, "reason": ["Deja la ampliación pendiente. Si aparece un coste inventado, detén el piloto y exige una nueva verificación tras la corrección.", "Keep expansion pending. If an invented fee appears, stop the pilot and require verification after the fix."]}
      ]
    }
  };
  class DecisionPair extends HTMLElement {
    connectedCallback(){
      this.watch=new MutationObserver(()=>this.paint());
      this.watch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
      this.paint();
    }
    disconnectedCallback(){this.watch?.disconnect();}
    prepare(profile,id){
      this.item=cases[id];
      this.key=profile+':pilot-v1:pair-'+id;
      const saved=BaseIA.Study.read(this.key);
      this.answers=Array.isArray(saved)&&saved.length<=2&&saved.every(x=>Number.isInteger(x)&&x>=0&&x<3)?saved:[];
      this.orders=this.item.steps.map(()=>BaseIA.Study.order(3));
      this.dataset.noTranslate='';
      this.style.display='block';
      this.card=document.createElement('details');
      this.card.className='fold study-mini';
      this.card.open=true;
      this.append(this.card);
    }
    choose(answers){
      this.retry=false;
      this.answers=answers;
      this.failed=!BaseIA.Study.store(this.key,answers);
      this.paint(true);
    }
    paint(move=false){
      const lang=document.documentElement.lang==='en'?1:0;
      const t=pair=>pair[lang];
      const add=(parent,tag,text)=>{
        const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
      };
      this.card.replaceChildren();
      add(this.card,'summary',t(this.item.title));
      const body=add(this.card,'div','');body.dataset.caseBody='';
      const button=(label,fn)=>{
        const b=add(body,'button',label);b.type='button';b.onclick=fn;return b;
      };
      const count=this.answers.length;
      let focus;
      if(count&&!this.retry){
        const index=count-1, previous=this.item.steps[index], pick=this.answers[index];
        const good=pick===previous.answer;
        const feedback=add(body,'div','');feedback.className='decision-result';
        add(feedback,'strong',t(good?['Bien razonado','Correct']:['Revisa tu elección','Review your choice']));
        add(feedback,'p',t(previous.choices[pick]));
        if(!good)add(feedback,'p',t(['Respuesta esperada · ','Expected answer · '])+t(previous.choices[previous.answer]));
        add(feedback,'p',t(previous.reason));
        focus=feedback;
      }
      if(count<2){
        const step=this.item.steps[count];
        add(body,'small',t(count?['2 / 2 · Aplica el criterio','2 / 2 · Apply the rule']:['1 / 2 · Haz tu predicción','1 / 2 · Make a prediction']));
        const heading=add(body,'h3',t(step.prompt));
        focus??=heading;
        if(this.retry){
          focus=add(body,'p',t(['Pista · ','Hint · '])+t(step.hint));
          focus.className='decision-result';
        }
        for(const i of this.orders[count]){
          button(t(step.choices[i]),()=>{
            if(i!==step.answer&&!this.retry){
              this.retry=true;
              this.paint(true);
            }else this.choose([...this.answers,i]);
          });
        }
      }else{
        const review=add(body,'details','');
        add(review,'summary',t(['Revisar la primera decisión','Review your first decision']));
        const first=this.item.steps[0];
        add(review,'p',t(first.prompt));
        add(review,'p',t(['Tu respuesta · ','Your answer · '])+t(first.choices[this.answers[0]]));
        add(review,'p',t(first.reason));
        add(body,'small',t(['Práctica sin nota. Contrasta tu razonamiento con el ejemplo de abajo.','Ungraded practice. Compare your reasoning with the example below.']));
      }
      if(count)button(t(['Volver a intentarlo','Try again']),()=>{
        this.orders=this.item.steps.map(()=>BaseIA.Study.order(3));
        this.choose([]);
      }).dataset.restart='';
      if(this.failed)add(body,'p',t(['No se guardó este intento. Puedes continuar aquí.','Attempt not saved. You can continue here.'])).setAttribute('role','alert');
      if(move){focus.tabIndex=-1;focus.focus();}
    }
  }
  customElements.define('decision-pair',DecisionPair);
  function mount(root,profile,id){
    if(!Object.hasOwn(cases,id))return;
    const example=root.querySelector('[data-pane="learn"] .reading > aside.worked');
    if(!example||root.querySelector('decision-pair'))return;
    const pair=document.createElement('decision-pair');
    pair.prepare(profile,id);
    const solution=document.createElement('details');
    solution.className='fold';
    const title=document.createElement('summary');
    const heading=example.querySelector('h3');
    title.textContent=heading?.textContent||'Ejemplo explicado';
    heading?.remove();
    solution.append(title);
    example.before(pair,solution);
    solution.append(example);
  }
  return {mount};
})();
