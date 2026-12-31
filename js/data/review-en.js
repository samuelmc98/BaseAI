// Display only. Never change submitted values, identifiers or stored answers.
BaseIA.ReviewEN=(()=>{
 const map=new Map([
 [
  "Una norma permite cancelar «con antelación». ¿Puedes denunciar un fallo si se rechaza una cancelación a las 18:00?",
  "A policy allows cancellation “in advance”. Is rejection at 18:00 enough to report a bug?"
 ],
 [
  "Faltan la hora de inicio y el límite exacto. Pregunta si se acepta el instante del corte y diseña un caso a cada lado.",
  "You need the start time and the exact cutoff. Ask whether the cutoff itself counts, then test on both sides."
 ],
 [
  "Un aparcamiento ofrece 15 minutos gratis. ¿Qué distingue cobrar a partir del minuto 15 de cobrar después del 15?",
  "A car park offers 15 free minutes. Which input distinguishes charging from minute 15 from charging after it?"
 ],
 [
  "Prueba 15. Ambas versiones podrían coincidir en 14 y 16. Una batería grande puede omitir justo el dato decisivo.",
  "Test 15. Both versions may agree at 14 and 16. Even a large test suite can miss the one value that matters."
 ],
 [
  "Dos personas repiten los mismos pasos y solo una obtiene un descuento. ¿Qué falta en el ticket?",
  "Two people follow the same steps. Only one gets a discount. What might be missing from the bug report?"
 ],
 [
  "Anota el estado inicial de cada cuenta y la versión. Repite con la misma cesta y cambia solo la condición de socio para aislar su efecto.",
  "Record each account’s initial state and the build. Keep the basket fixed and change only membership status to isolate its effect."
 ],
 [
  "Se corrigió un cobro duplicado. ¿Basta con volver a pulsar dos veces?",
  "A duplicate charge was fixed. Is repeating the double click enough?"
 ],
 [
  "Comprueba que hay un único cargo. Después prueba una compra normal y su devolución. La primera prueba confirma el arreglo y las otras buscan regresiones.",
  "Check for a single charge. Then make a normal purchase and refund it. The first test confirms the fix. The others look for regressions."
 ],
 [
  "Una IA afirma que todos los cambios quedan guardados porque se ve «Guardado». ¿Cómo lo pondrías a prueba?",
  "An AI claims that every change persists because the screen says “Saved”. How would you test that claim?"
 ],
 [
  "Introduce un valor único, recarga y vuelve a abrir el registro. Si el valor desaparece tienes un contraejemplo. Si permanece solo has verificado ese recorrido.",
  "Enter a unique value, reload and reopen the record. A missing value disproves the claim. A retained value verifies only this path."
 ],
 [
  "¿Publicarías si pasan 19 de 20 pruebas y falla una devolución de dinero?",
  "Would you release if 19 of 20 tests passed but a refund failed?"
 ],
 [
  "El porcentaje oculta el daño. Documenta el importe, a quién afecta, la posibilidad de recuperar el dinero y qué prueba permitiría levantar el bloqueo.",
  "The pass rate hides the harm. Document the amount, who is affected, whether funds can be recovered and what test would justify lifting the block."
 ],
 [
  "¿Qué devuelve \"08\" + 2 y qué devuelve Number(\"08\") + 2?",
  "What do \"08\" + 2 and Number(\"08\") + 2 return?"
 ],
 [
  "\"082\" es texto y 10 es un número. Comprueba también el tipo. Una pantalla puede mostrar 10 tanto para \"10\" como para 10.",
  "\"082\" is a string and 10 is a number. Check the type too. A screen can display 10 for both \"10\" and 10."
 ],
 [
  "Si se exige un mínimo de 18, ¿por qué probar solo 17 y 19 no basta?",
  "If the minimum is 18, why is testing only 17 and 19 insufficient?"
 ],
 [
  "Ambos casos dan lo mismo con > y >=. En 18, el primero devuelve false y el segundo true.",
  "Both cases give the same result with > and >=. At 18, the former returns false and the latter returns true."
 ],
 [
  "Una función imprime QA-0 y la prueba recibe undefined. ¿Se contradicen?",
  "A function prints QA-0 but the test receives undefined. Is that a contradiction?"
 ],
 [
  "console.log muestra el texto. return entrega el valor a quien llamó a la función. Comprueba la salida asignando la llamada a una variable.",
  "console.log displays text. return passes a value back to the caller. Check the result by assigning the call to a variable."
 ],
 [
  "Un contador empieza en 0. ¿Qué valor tiene tras cada elemento de [false, true, true]?",
  "A counter starts at 0. What is its value after each entry in [false, true, true]?"
 ],
 [
  "La traza es 0, 1, 2 si solo sumas al encontrar true. Prueba también la lista vacía para comprobar la inicialización.",
  "The trace is 0, 1, 2 if you increment only on true. Test an empty list too to check initialisation."
 ],
 [
  "Si cada victoria vale tres puntos, ¿qué dato oculta que se ha olvidado el multiplicador?",
  "If a win is worth three points, which input hides a missing multiplier?"
 ],
 [
  "Con cero victorias, ambas fórmulas coinciden. Una victoria sin empates aísla el fallo. Conserva los dos casos al corregirlo.",
  "With zero wins the formulas agree. One win and no draws isolates the fault. Keep both cases when testing the fix."
 ],
 [
  "¿Es lo mismo aprobar cero de cinco pruebas que no ejecutar ninguna?",
  "Is passing zero out of five tests the same as running none?"
 ],
 [
  "El primer porcentaje es 0. En el segundo no hay denominador válido. El contrato usa null para distinguir la falta de datos de un resultado medido.",
  "The first rate is 0. The second has no valid denominator. The contract uses null to distinguish missing data from a measured result."
 ],
 [
  "Primeras dos semanas",
  "First two weeks"
 ],
 [
  "01 · Investiga fallos y decide si publicar",
  "01 · Investigate bugs and make a release decision"
 ],
 [
  "02 · Programa y prueba seis funciones",
  "02 · Write and test six functions"
 ],
 [
  "QA · De los requisitos al lanzamiento",
  "QA · From requirements to release"
 ],
 [
  "Criterio QA",
  "QA judgement"
 ],
 [
  "Antes de practicar",
  "Before you practise"
 ],
 [
  "Contrastar mi razonamiento",
  "Check my reasoning"
 ],
 [
  "El progreso se guarda en este navegador.",
  "Progress is saved in this browser."
 ],
 [
  "Experiencia",
  "Experience"
 ],
 [
  "Itinerario",
  "Learning path"
 ],
 [
  "Modo oscuro activo; cambiar a claro",
  "Dark mode on. Switch to light mode"
 ],
 [
  "Modo claro activo; cambiar a oscuro",
  "Light mode on. Switch to dark mode"
 ],
 [
  "Progreso del itinerario",
  "Learning path progress"
 ],
 [
  "Tu progreso",
  "Your progress"
 ],
 [
  "Entrada y condición inicial",
  "Input and initial state"
 ],
 [
  "Resultado esperado y motivo",
  "Expected result and rationale"
 ],
 [
  "Observado y evidencia",
  "Actual result and evidence"
 ],
 [
  "Conclusión y siguiente prueba",
  "Conclusion and next test"
 ],
 [
  "Resumen del proyecto",
  "Project summary"
 ],
 [
  "Evidencias por caso",
  "Evidence for each case"
 ],
 [
  "Riesgos pendientes",
  "Outstanding risks"
 ],
 [
  "Decisión y justificación",
  "Decision and rationale"
 ],
 [
  "Los resultados aparecerán aquí.",
  "Results will appear here."
 ],
 [
  "Probando…",
  "Running tests…"
 ],
 [
  "Error: Define una función llamada valida.",
  "Error: Define a function called valida."
 ],
 [
  "Ejecución aislada no disponible. Usa los ejercicios de lectura de código.",
  "The sandbox is unavailable. Try the code reading exercises."
 ],
 [
  "Tiempo agotado. Comprueba bucles infinitos.",
  "Time limit exceeded. Check for infinite loops."
 ],
 [
  "El navegador no pudo ejecutar el código aislado.",
  "The browser could not run the sandboxed code."
 ],
 [
  "Evidencia añadida. Explica qué demuestra en el cuaderno.",
  "Evidence added. Explain what it shows in your notebook."
 ],
 [
  "Usar plantilla",
  "Use template"
 ],
 [
  "Usar apuntes libres",
  "Use free-form notes"
 ],
 [
  "Pasos y pista",
  "Steps and hint"
 ],
 [
  "Ver pista",
  "Show hint"
 ],
 [
  "Ver pista (intento asistido)",
  "Show hint (assisted attempt)"
 ],
 [
  "Antes de ejecutar, predice los resultados y conserva las condiciones iniciales. Registra observado y evidencia del taller.",
  "Predict the results before running the code. Record the initial state, actual results and evidence."
 ],
 [
  "En el taller JavaScript, predice también las dos entradas adicionales antes de ejecutar; incluye resultados y tipos en tu entrega.",
  "Predict the two additional JavaScript cases before you run the code. Include values and types in your submission."
 ],
 [
  "Dedica 12 minutos del bloque de práctica a la expresión guiada de Revisa; utiliza el taller libre para los demás ejercicios de JavaScript.",
  "Spend 12 minutes on the guided expression in Review. Use the coding workshop for the other JavaScript exercises."
 ],
 [
  "Edita la función valida(x). El motor la llama con cada entrada y compara también el tipo. Los datos son ficticios. Guarda tu solución en el cuaderno.",
  "Edit valida(x). The test runner checks both value and type for each sample input. Save your solution in your notebook."
 ],
 [
  "El primer operando es texto. Solución de referencia dentro de valida(x): return Number(x) + 5;",
  "The first operand is text. Reference solution inside valida(x): return Number(x) + 5;"
 ],
 [
  "En Revisa, completa la traza de tres casos antes de observar la ejecución y predice el resultado de otra batería (mínimo 8 de 10 y dos criterios críticos).",
  "In Review, trace three cases before running them. Predict the result of a new test suite. You need 8/10 and both critical criteria."
 ],
 [
  "Venta de entradas de cine (sin pistas ni apuntes): de 1 a 8 por compra; adulto 9 €, menor de 12 años 6 €; 10 % de descuento desde 5 entradas; butaca ocupada no se vende; pago rechazado no ocupa butacas; «se puede devolver antes de la sesión».",
  "Sale of cinema tickets (no hints or notes): 1 to 8 per purchase; adult € 9, under 12 years 6 €; 10% discount from 5 tickets; occupied seat is not sold; rejected payment does not occupy seats; \"can be returned before the session\"."
 ],
 [
  "Sin pruebas no hay proporción calculable. Solución de referencia dentro de valida(x): if (x.total === 0) return null; return Math.round(100 * x.pasan / x.total);",
  "With no tests, the pass rate is undefined. Reference solution inside valida(x): if (x.total === 0) return null; return Math.round(100 * x.pasan / x.total);"
 ],
 [
  "Solo dos objetos cumplen la condición. Solución de referencia dentro de valida(x): let total = 0; for (const caso of x) { if (caso.ok) total++; } return total;",
  "Only two objects meet the condition. Reference solution inside valida(x): let total = 0; for (const caso of x) { if (caso.ok) total++; } return total;"
 ],
 [
  "Solución de referencia dentro de valida(x): ⟦0⟧",
  "Reference solution inside valida(x): ⟦0⟧"
 ],
 [
  "La igualdad forma parte del requisito. Solución de referencia dentro de valida(x): return x >= 60;",
  "Equality is part of the requirement. Reference solution inside valida(x): return x >= 60;"
 ],
 [
  "Marcador deportivo. Cada victoria vale 3 y cada empate 1. Prueba primero return x.victorias + x.empates y corrige la fórmula.",
  "Score a match record. Each win earns 3 points and each draw earns 1. Try return x.victorias + x.empates first, then correct the formula."
 ],
 [
  "Generador de datos ficticios. Devuelve el texto QA- seguido de x, por ejemplo QA-42 si recibes 42. Explica qué ocurre con cero.",
  "Generate a test ID by prefixing x with \"QA-\". For example, 42 becomes \"QA-42\". Explain what happens with zero."
 ],
 [
  "Prepara el entregable indicado y comprueba sus tres criterios.",
  "Prepare your submission and check it against the three criteria."
 ],
 [
  "Devuelve el porcentaje entero de pruebas superadas a partir de x.pasan y x.total. Devuelve null si el total es cero. Guarda las seis funciones y explica un límite de cada una.",
  "Use x.pasan and x.total to return the percentage of tests that passed, rounded to the nearest integer. Return null if the total is zero. Save all six functions and explain one boundary case for each."
 ],
 [
  "Dos por tres más uno son siete. Solución de referencia dentro de valida(x): return x.victorias * 3 + x.empates;",
  "Two times three plus one is seven. Reference solution inside valida(x): return x.victorias * 3 + x.empates;"
 ],
 [
  "const conserva una referencia; let permite reasignar. El operador + concatena si un operando es texto. Number convierte una cadena numérica en número.",
  "const prevents reassignment. let allows it. The + operator concatenates strings if either operand is a string. Number converts numeric text to a number."
 ],
 [
  "Analizador de pruebas. x es una lista de objetos con la propiedad ok. Devuelve cuántos tienen ok igual a true. Traza cada vuelta a mano.",
  "Test analyser. Count the objects in x whose ok property is true. Trace the counter by hand after each iteration."
 ],
 [
  "Calculadora de gastos. Recibe x como texto, conviértelo con Number y suma 5 de envío. Predice primero qué pasaría sin convertir.",
  "Shipping calculator. Convert the string x to a number and add 5 for shipping. First predict what would happen without conversion."
 ],
 [
  "Cero es un identificador válido. Solución de referencia dentro de valida(x): return \"QA-\" + x;",
  "Zero is a valid identifier. Reference solution inside valida(x): return \"QA-\" + x;"
 ],
 [
  "Clasificador de puntuaciones. Devuelve true desde 60 puntos, incluido el límite, y false por debajo. Prueba 59, 60 y 61.",
  "Return true for scores of 60 or more and false otherwise. Test 59, 60 and 61."
 ]
]);
 for(const [k,v] of [
 [
  "Empieza desde cero con dos semanas de QA y JavaScript. Después, sigue con web, automatización e IA.",
  "Start with two weeks of QA and JavaScript for beginners. Then explore the web, automation and AI."
 ],
 [
  "✓ Apuntes registrados",
  "✓ Notes saved"
 ],
 [
  "✓ Informe registrado",
  "✓ Report saved"
 ],
 [
  "✓ Clase completada (recorrida)",
  "✓ Lesson completed"
 ],
 [
  "Competencia demostrada · caso sin pistas. La prueba verifica tres entradas, el tipo y el razonamiento en este ejercicio; no certifica dominio completo de JavaScript.",
  "Skill demonstrated without hints. This exercise checks three inputs, the result type and your reasoning. It does not certify overall JavaScript proficiency."
 ],
 [
  "Competencia demostrada · primer intento sin pistas. El resultado se limita al caso simulado.",
  "Skill demonstrated on the first attempt without hints. This result applies only to the simulated case."
 ],
 [
  "Decisiones demostradas · justificación pendiente de revisión. Se evalúan las decisiones objetivas; el entregable y el texto abierto requieren revisión humana.",
  "Decisions verified. Your reasoning and submitted work still need human review."
 ],
 [
  "Repaso superado · sin pistas. El resultado se limita al caso simulado.",
  "Review passed without hints. This result applies only to the simulated case."
 ],
 [
  "Esperado (€ o \"Bloqueado\")",
  "Expected (€ or \"Blocked\")"
 ],
 [
  "Ej. Bloqueado",
  "e.g. Blocked"
 ],
 [
  "Bloqueado",
  "Blocked"
 ],
 [
  "Sin calificación.",
  "Not graded yet."
 ],
 [
  "Control semanal",
  "Weekly assessment"
 ],
 [
  "Un requisito dice «descuento pronto». El producto aplica descuento hoy. ¿Hay un defecto demostrado?",
  "A requirement says “discount soon”. The product applies a discount today. Does that prove a defect?"
 ],
 [
  "No, falta una regla observable de cuándo aplica",
  "No. There is no testable rule for when it applies"
 ],
 [
  "Sí, siempre que se aplique hoy",
  "Yes, whenever it applies today"
 ],
 [
  "Sí, todo descuento debe ser inmediato",
  "Yes, every discount must be immediate"
 ],
 [
  "Antes de determinar un defecto necesitamos aclarar el criterio.",
  "Clarify the acceptance criterion before reporting a defect."
 ],
 [
  "1. Un requisito dice «descuento pronto». El producto aplica descuento hoy. ¿Hay un defecto demostrado?",
  "1. A requirement says “discount soon”. The product applies a discount today. Does that prove a defect?"
 ],
 [
  "Correcto. Antes de determinar un defecto necesitamos aclarar el criterio.",
  "Correct. Clarify the acceptance criterion before reporting a defect."
 ],
 [
  "Revisa: No, falta una regla observable de cuándo aplica. Antes de determinar un defecto necesitamos aclarar el criterio.",
  "Review the correct answer: No. There is no testable rule for when it applies. Clarify the acceptance criterion before reporting a defect."
 ],
 [
  "Un máximo inclusivo de 8 rechaza 9. ¿Qué veredicto tiene esa prueba?",
  "An inclusive maximum of 8 rejects 9. What is the test verdict?"
 ],
 [
  "Pasa",
  "Pass"
 ],
 [
  "Falla",
  "Fail"
 ],
 [
  "Bloqueada",
  "Blocked"
 ],
 [
  "La entrada es inválida y el rechazo es el comportamiento esperado.",
  "The input is invalid. Rejection is the expected behaviour."
 ],
 [
  "2. Un máximo inclusivo de 8 rechaza 9. ¿Qué veredicto tiene esa prueba?",
  "2. An inclusive maximum of 8 rejects 9. What is the test verdict?"
 ],
 [
  "Correcto. La entrada es inválida y el rechazo es el comportamiento esperado.",
  "Correct. The input is invalid. Rejection is the expected behaviour."
 ],
 [
  "Revisa: Pasa. La entrada es inválida y el rechazo es el comportamiento esperado.",
  "Review the correct answer: Pass. The input is invalid. Rejection is the expected behaviour."
 ],
 [
  "Un ticket dice «a veces no carga». ¿Qué información permite reproducirlo?",
  "A ticket says “sometimes it fails to load”. What would help someone reproduce the problem?"
 ],
 [
  "Versión, estado inicial, datos, pasos, esperado y observado",
  "Build, initial state, data, steps, expected and actual results"
 ],
 [
  "Solo la prioridad",
  "Priority alone"
 ],
 [
  "El nombre del desarrollador",
  "The developer’s name"
 ],
 [
  "El revisor necesita condiciones y evidencia concretas.",
  "The reviewer needs specific conditions and evidence."
 ],
 [
  "3. Un ticket dice «a veces no carga». ¿Qué información permite reproducirlo?",
  "3. A ticket says “sometimes it fails to load”. What would help someone reproduce the problem?"
 ],
 [
  "Correcto. El revisor necesita condiciones y evidencia concretas.",
  "Correct. The reviewer needs specific conditions and evidence."
 ],
 [
  "Revisa: Versión, estado inicial, datos, pasos, esperado y observado. El revisor necesita condiciones y evidencia concretas.",
  "Review the correct answer: Build, initial state, data, steps, expected and actual results. The reviewer needs specific conditions and evidence."
 ],
 [
  "Se corrige el doble cobro; ahora no aparece el recibo. ¿Cómo clasificarlo?",
  "A duplicate charge is fixed but the receipt no longer appears. How should you classify this?"
 ],
 [
  "Confirmación del arreglo y nueva regresión del recibo",
  "Confirmed fix plus a new regression affecting receipts"
 ],
 [
  "Todo aprobado",
  "Everything passed"
 ],
 [
  "La incidencia original necesariamente sigue abierta",
  "The original issue must still be open"
 ],
 [
  "Se separan el síntoma corregido y el nuevo.",
  "Track the fixed symptom and the new one separately."
 ],
 [
  "4. Se corrige el doble cobro; ahora no aparece el recibo. ¿Cómo clasificarlo?",
  "4. A duplicate charge is fixed but the receipt no longer appears. How should you classify this?"
 ],
 [
  "Correcto. Se separan el síntoma corregido y el nuevo.",
  "Correct. Track the fixed symptom and the new one separately."
 ],
 [
  "Revisa: Confirmación del arreglo y nueva regresión del recibo. Se separan el síntoma corregido y el nuevo.",
  "Review the correct answer: Confirmed fix plus a new regression affecting receipts. Track the fixed symptom and the new one separately."
 ],
 [
  "De diez pruebas, ocho pasan y dos están bloqueadas por datos. ¿Cuál es la conclusión?",
  "Eight of ten tests pass. Two are blocked by missing data. What can you conclude?"
 ],
 [
  "Ocho pases y dos sin resultado; evaluar riesgo pendiente",
  "Eight passes and two unknown outcomes. Assess the remaining risk"
 ],
 [
  "Diez aprobadas",
  "Ten passes"
 ],
 [
  "Dos fallos demostrados",
  "Two confirmed failures"
 ],
 [
  "Bloqueado no es pasa ni falla.",
  "Blocked means neither pass nor fail."
 ],
 [
  "5. De diez pruebas, ocho pasan y dos están bloqueadas por datos. ¿Cuál es la conclusión?",
  "5. Eight of ten tests pass. Two are blocked by missing data. What can you conclude?"
 ],
 [
  "Correcto. Bloqueado no es pasa ni falla.",
  "Correct. Blocked means neither pass nor fail."
 ],
 [
  "Revisa: Ocho pases y dos sin resultado; evaluar riesgo pendiente. Bloqueado no es pasa ni falla.",
  "Review the correct answer: Eight passes and two unknown outcomes. Assess the remaining risk. Blocked means neither pass nor fail."
 ],
 [
  "Una entrada de formulario tiene \"04\". ¿Qué devuelve Number(x)+3?",
  "A form supplies \"04\" as x. What does Number(x)+3 return?"
 ],
 [
  "7 (number)",
  "7 (number)"
 ],
 [
  "043 (string)",
  "043 (string)"
 ],
 [
  "43 (number)",
  "43 (number)"
 ],
 [
  "La conversión numérica precede a la suma.",
  "Conversion to a number happens before addition."
 ],
 [
  "1. Una entrada de formulario tiene \"04\". ¿Qué devuelve Number(x)+3?",
  "1. A form supplies \"04\" as x. What does Number(x)+3 return?"
 ],
 [
  "Correcto. La conversión numérica precede a la suma.",
  "Correct. Conversion to a number happens before addition."
 ],
 [
  "Revisa: 7 (number). La conversión numérica precede a la suma.",
  "Review the correct answer: 7 (number). Conversion to a number happens before addition."
 ],
 [
  "Regla activo && puntos >= 40. ¿Qué caso distingue cambiar && por ||?",
  "The rule is activo && puntos >= 40. Which case exposes a switch from && to ||?"
 ],
 [
  "Activo=false, puntos=41",
  "activo=false, puntos=41"
 ],
 [
  "Activo=true, puntos=41",
  "activo=true, puntos=41"
 ],
 [
  "Activo=false, puntos=39",
  "activo=false, puntos=39"
 ],
 [
  "Solo OR admitiría al usuario inactivo con puntuación suficiente.",
  "Only OR would admit the inactive user with enough points."
 ],
 [
  "2. Regla activo && puntos >= 40. ¿Qué caso distingue cambiar && por ||?",
  "2. The rule is activo && puntos >= 40. Which case exposes a switch from && to ||?"
 ],
 [
  "Correcto. Solo OR admitiría al usuario inactivo con puntuación suficiente.",
  "Correct. Only OR would admit the inactive user with enough points."
 ],
 [
  "Revisa: Activo=false, puntos=41. Solo OR admitiría al usuario inactivo con puntuación suficiente.",
  "Review the correct answer: activo=false, puntos=41. Only OR would admit the inactive user with enough points."
 ],
 [
  "function f(n) { console.log(n*2); } ¿Qué recibe quien llama f(2)?",
  "function f(n) { console.log(n*2); } What value does f(2) return?"
 ],
 [
  "undefined",
  "undefined"
 ],
 [
  "4",
  "4"
 ],
 [
  "true",
  "true"
 ],
 [
  "Imprimir no retorna un valor.",
  "Logging a value does not return it."
 ],
 [
  "3. function f(n) { console.log(n*2); } ¿Qué recibe quien llama f(2)?",
  "3. function f(n) { console.log(n*2); } What value does f(2) return?"
 ],
 [
  "Correcto. Imprimir no retorna un valor.",
  "Correct. Logging a value does not return it."
 ],
 [
  "Revisa: undefined. Imprimir no retorna un valor.",
  "Review the correct answer: undefined. Logging a value does not return it."
 ],
 [
  "Contador inicia 0 y suma solo en true. Para [false,true,true,false], ¿resultado?",
  "A counter starts at 0 and increases only for true. What is the result for [false,true,true,false]?"
 ],
 [
  "2",
  "2"
 ],
 [
  "1",
  "1"
 ],
 [
  "Hay dos valores true.",
  "There are two true values."
 ],
 [
  "4. Contador inicia 0 y suma solo en true. Para [false,true,true,false], ¿resultado?",
  "4. A counter starts at 0 and increases only for true. What is the result for [false,true,true,false]?"
 ],
 [
  "Correcto. Hay dos valores true.",
  "Correct. There are two true values."
 ],
 [
  "Revisa: 2. Hay dos valores true.",
  "Review the correct answer: 2. There are two true values."
 ],
 [
  "Función devuelve 0 para total=0, pero contrato exige null. ¿Qué revela el caso?",
  "A function returns 0 when total=0 but the contract requires null. What does this reveal?"
 ],
 [
  "Defecto lógico, aunque el código ejecute sin excepción",
  "A logic defect even though no exception is thrown"
 ],
 [
  "Error de sintaxis",
  "A syntax error"
 ],
 [
  "Fallo de red",
  "A network failure"
 ],
 [
  "Se incumple el retorno exigido por contrato.",
  "The return value violates the contract."
 ],
 [
  "5. Función devuelve 0 para total=0, pero contrato exige null. ¿Qué revela el caso?",
  "5. A function returns 0 when total=0 but the contract requires null. What does this reveal?"
 ],
 [
  "Correcto. Se incumple el retorno exigido por contrato.",
  "Correct. The return value violates the contract."
 ],
 [
  "Revisa: Defecto lógico, aunque el código ejecute sin excepción. Se incumple el retorno exigido por contrato.",
  "Review the correct answer: A logic defect even though no exception is thrown. The return value violates the contract."
 ]
])map.set(k,v);
 for(const [k,v] of [
 [
  "Reto registrado. Guarda el resumen en tu cuaderno para completar la clase.",
  "Challenge recorded. Save the summary in your notebook to complete the lesson."
 ],
 [
  "Guardar resumen",
  "Save summary"
 ],
 [
  "Escribe un resumen breve en el cuaderno de Practica.",
  "Write a short summary in the notebook under Practise."
 ],
 [
  "No se pudo guardar el resumen. Revisa el espacio del cuaderno.",
  "Could not save the summary. Check the available space in your notebook."
 ],
 [
  "Resumen añadido al cuaderno de la clase.",
  "Summary added to your notebook."
 ],
 [
  "Probar una variante nueva",
  "Try a new variant"
 ],
 [
  "Preguntas e interpretaciones",
  "Questions and interpretations"
 ],
 [
  "Predicciones",
  "Predictions"
 ],
 [
  "Observaciones juzgadas",
  "Assessed observations"
 ],
 [
  "Riesgos priorizados",
  "Prioritised risks"
 ],
 [
  "Particiones",
  "Partitions"
 ],
 [
  "Batería diseñada",
  "Test suite"
 ],
 [
  "Primera batería ejecutada",
  "Initial test suite"
 ],
 [
  "Ejecuciones",
  "Runs"
 ],
 [
  "Reglas diagnosticadas",
  "Rules identified"
 ],
 [
  "Ejecución simulada final",
  "Final simulated run"
 ],
 [
  "Bitácora",
  "Log"
 ],
 [
  "Respuesta a Soporte",
  "Response to Support"
 ],
 [
  "Plan inicial",
  "Initial plan"
 ],
 [
  "Plan final",
  "Final plan"
 ],
 [
  "Justificación",
  "Rationale"
 ],
 [
  "Predicción y veredicto",
  "Prediction and verdict"
 ],
 [
  "Ticket y decisión",
  "Ticket and decision"
 ],
 [
  "Fronteras",
  "Boundary values"
 ],
 [
  "Auditoría de afirmaciones",
  "Claim audit"
 ],
 [
  "Bitácora y evidencia",
  "Log and evidence"
 ],
 [
  "Acciones reproducibles",
  "Reproducible actions"
 ],
 [
  "Nuevo encargo IA",
  "Revised AI task"
 ],
 [
  "Pregunta y riesgos",
  "Question and risks"
 ],
 [
  "Casos ejecutados",
  "Executed cases"
 ],
 [
  "Decisión y defensa",
  "Decision and supporting argument"
 ],
 [
  "Competencia demostrada en decisiones objetivas · redacción pendiente de revisión",
  "Objective decisions verified · writing pending review"
 ],
 [
  "¿Suma números tu expresión?",
  "Does your expression add numbers?"
 ],
 [
  "Traza el contador de casos",
  "Trace the test case counter"
 ],
 [
  "Depura dos errores de un contador",
  "Debug two counter errors"
 ]
])map.set(k,v);
 map.set('Aún sin ejecutar.','Not run yet.');
 map.set('Ejecutando…','Running…');
 map.set('Máximo 10 000 caracteres.','Maximum 10,000 characters.');
 map.set('No se pudo ejecutar en este navegador o se agotó el tiempo.','This browser could not run the code or the time limit was exceeded.');
 // Reviewed simulator instructions and assessment feedback. Keep code identifiers literal.
 for(const [key,value] of [
 [
  "(nombre ajustado a 30 caracteres)",
  "(name shortened to 30 characters)"
 ],
 [
  "1. Oráculo (qué resultado exacto debe comprobar)",
  "1. Test oracle (the exact result to expect)"
 ],
 [
  "1. Señala qué regla del requisito es ambigua porque no fija un límite comprobable:",
  "1. Identify the ambiguous rule that lacks a testable cutoff."
 ],
 [
  "2 Tickets mínimos",
  "Two minimal bug reports"
 ],
 [
  "2. Evidencia exigida (qué pasos y comprobaciones posteriores debe registrar)",
  "2. Required evidence (steps and follow-up checks to record)"
 ],
 [
  "3. Cuándo marcar «bloqueado» en vez de inventar",
  "3. When to mark a case as blocked instead of guessing"
 ],
 [
  "Abre una ficha antes de guardar.",
  "Open a card before saving."
 ],
 [
  "Abrir Taquilla de Cine (máx. 12 casos) →",
  "Open the cinema box office (up to 12 cases) →"
 ],
 [
  "Adulto 9 € y menor de 12 años 6 €",
  "€9 for adults and €6 for children under 12"
 ],
 [
  "Afirmación 5. El registro no muestra que se probara Deshacer. «Sin evidencia» es la conclusión prudente. También se admite «Inventada» si se refiere a la prueba que el agente da por hecha.",
  "Claim 5. The log shows no test of Undo. The cautious conclusion is that evidence is missing. We also accept fabrication when it refers to the test the agent implied it ran."
 ],
 [
  "Ambigüedad del requisito: «Se puede devolver antes de la sesión» no define un plazo límite.",
  "Ambiguous requirement. “Refunds are available before the screening” gives no exact cutoff."
 ],
 [
  "Auditar informe IA",
  "Audit the AI report"
 ],
 [
  "Aviso de Producto",
  "Product update"
 ],
 [
  "Aviso de última hora de Producto: «El cupón del 10 % se anuncia esta tarde en campaña». Ajusta tu plan dentro de los 25 minutos.",
  "Last-minute update from Product. “We are advertising the 10% coupon this afternoon.” Adjust your plan without exceeding 25 minutes."
 ],
 [
  "Bitácora exploratoria (acción, observación y duda · redacción pendiente de revisión):",
  "Exploration log (action, observation and open question, subject to review)"
 ],
 [
  "Bloquear C y abrir incidencia nueva",
  "Block release C and file a new bug"
 ],
 [
  "Bloquear publicación",
  "Block the release"
 ],
 [
  "Butaca ya ocupada",
  "Occupied seat"
 ],
 [
  "Calentamiento sin apuntes (3 min): Regla: «solo se edita un comentario propio». La app impide editar uno ajeno. ¿Cuál es el veredicto?",
  "Warm-up without notes (3 min). The rule allows users to edit only their own comments. The app prevents a user from editing someone else’s comment. What is your verdict?"
 ],
 [
  "Calentamiento sin apuntes: Regla «envío gratis desde 30 €». Escribe los tres valores frontera al céntimo en cualquier orden.",
  "Warm-up without notes. Shipping is free on orders of €30 or more. Enter the three boundary values to the nearest cent, in any order."
 ],
 [
  "Cambiar a lanzamiento con mitigación y riesgo explícito",
  "Release with mitigation and explicitly accept the remaining risk"
 ],
 [
  "Caso ejecutado que lo reproduce",
  "Test case that reproduces the defect"
 ],
 [
  "Caso ficticio. La redacción, calidad del ticket y autoría quedan pendientes de revisión humana.",
  "Simulated case. Writing, ticket quality and authorship await human review."
 ],
 [
  "Cazado por caso #",
  "Detected by case #"
 ],
 [
  "Cerrar auditoría y pasar a explorar la app →",
  "Finish the audit and explore the app →"
 ],
 [
  "Cerrar batería y redactar informe de lanzamiento →",
  "Finish testing and write the release report →"
 ],
 [
  "Cerrar plan y predecir resultados →",
  "Lock the plan and predict the results →"
 ],
 [
  "Clasifica las 6 afirmaciones del agente.",
  "Classify all six claims made by the agent."
 ],
 [
  "Clasifica las 8 observaciones antes de continuar.",
  "Classify all eight observations before continuing."
 ],
 [
  "Compara cada frase palabra por palabra contra el registro literal: lo que el agente no ejecutó nunca puede ser «Respaldada».",
  "Compare each claim with the actual log. An action the agent never performed cannot count as verified."
 ],
 [
  "Completa esperado y observado en ambos tickets.",
  "Complete the expected and actual results in both reports."
 ],
 [
  "Completa los 2 tickets, sus casos vinculados y la recomendación.",
  "Complete both tickets, link the cases that reproduce the bugs and make a recommendation."
 ],
 [
  "Completa los tres apartados del encargo corregido.",
  "Complete all three parts of the revised task."
 ],
 [
  "Con 3 min por caso de cupón y 3 min por 5 unidades, puedes cubrir humo + confirmaciones + cupones + stock en 20 min.",
  "Allow 3 minutes per coupon case and 3 minutes for the five-unit case. You can cover smoke tests, confirmation, coupons and stock in 20 minutes."
 ],
 [
  "Consola de ejecución de la versión C. Marca Pasa o Falla según el contrato (no según tu predicción si erraste) y emite tu dictamen.",
  "Version C test console. Mark each case as Pass or Fail against the contract, even if your prediction was wrong."
 ],
 [
  "Construye paso a paso los 2 tickets reproducibles. Al comprobar cada ticket, el motor lo ejecuta desde cero y rechaza cualquier paso sobrante (el contador de aforo visible basta tras cancelar).",
  "Build two reproducible bug reports step by step. The checker replays each report from scratch and rejects unnecessary steps. After cancellation, the visible capacity counter is sufficient evidence."
 ],
 [
  "Contrastar solución y criterios",
  "Compare your solution with the criteria"
 ],
 [
  "Corregir encargo",
  "Revise the task"
 ],
 [
  "Cortar el apellido a 30 caracteres cumple la especificación (no es defecto).",
  "Truncating the surname at 30 characters meets the specification. It is not a defect."
 ],
 [
  "Crear reserva",
  "Create booking"
 ],
 [
  "Cumple (prueba negativa pasa)",
  "Pass (the negative test succeeds)"
 ],
 [
  "Cálculo de horas empezadas en horas exactas",
  "Billing at exact hour boundaries"
 ],
 [
  "Datos de edición inválidos.",
  "Invalid booking changes."
 ],
 [
  "Datos inválidos (nombre visible y 1–20 comensales).",
  "Enter a visible name and a party size of 1–20."
 ],
 [
  "Defecto (bloquea una edición)",
  "Defect (an edit is blocked)"
 ],
 [
  "Defensa, alternativas y riesgo asumido (redacción pendiente de revisión):",
  "Defend your decision, alternatives and accepted risk (subject to review)"
 ],
 [
  "Descuento del 15 % solo > 50 €. Portes 5 € salvo subtotal ≥ 75 € (antes de descuento). Más de 4 unidades → Bloqueado.",
  "Apply 15% off only for subtotals > €50. Shipping costs €5 unless the subtotal before discounts is ≥ €75. More than 4 units → Blocked."
 ],
 [
  "Descuento residente aplicado después del máximo",
  "Resident discount applied after the price cap"
 ],
 [
  "Deshacer tras borrar recupera una versión antigua y pierde la última edición",
  "Undo restores an outdated version and loses the latest edit"
 ],
 [
  "Deshacer último borrado",
  "Undo last deletion"
 ],
 [
  "Doble reserva del mismo socio ocupando dos plazas.",
  "The same member books twice"
 ],
 [
  "Documenta los 2 defectos encontrados vinculando el caso ejecutado que los demuestra y emite tu recomendación.",
  "Document both defects. Link each to a case you ran, then give your release recommendation."
 ],
 [
  "Edad espectador",
  "Viewer’s age"
 ],
 [
  "Editar el detalle de una ficha borra su título al guardar",
  "Editing a card’s details clears its title when saved"
 ],
 [
  "Editar reserva",
  "Edit booking"
 ],
 [
  "Ej. Comprobar logs",
  "E.g. Check logs"
 ],
 [
  "Ej. Revisión servidor",
  "E.g. Check the server"
 ],
 [
  "Ejecuta al menos 2 casos antes de pasar al informe.",
  "Run at least two cases before writing the report."
 ],
 [
  "Ejecutar batería contra las 7 versiones",
  "Run the test suite against all 7 versions"
 ],
 [
  "Ejecutar caso en Taquilla",
  "Run case at the box office"
 ],
 [
  "El Ticket 1 requiere solo 2 pasos (Crear + Editar cambiando dos campos a la vez). El Ticket 2 requiere 3 pasos (Crear + Editar + Cancelar).",
  "Ticket 1 needs only two steps. Create a booking, then edit two fields together. Ticket 2 needs three steps. Create, edit and cancel."
 ],
 [
  "El plan final debe incluir humo de compra/apertura, confirmar solo los dos INC y cubrir los riesgos de regresión de ambos cupones y stock. Publicar C con un defecto nuevo no aprueba.",
  "Smoke-test opening the store and making a purchase. Confirm only INC-01 and INC-02. Check both coupon cases and stock for regressions. Releasing C with a new defect fails this exercise."
 ],
 [
  "Elige los 3 riesgos mayores y escribe a quién daña cada uno (redacción pendiente de revisión).",
  "Choose the three biggest risks and explain who would be affected by each (subject to review)."
 ],
 [
  "Escribe tus particiones y fronteras antes de diseñar la batería.",
  "Describe your partitions and boundary values before continuing."
 ],
 [
  "Explica qué regla rompe cada versión cazada antes de cerrar.",
  "Explain which rule each faulty version breaks."
 ],
 [
  "Explorar app viva",
  "Explore the live app"
 ],
 [
  "Fallos ocultos de esta variante: la hora vuelve atrás solo al editar hora y comensales a la vez; cancelar una reserva previamente editada deja plazas fantasma.",
  "Hidden defects in this variant. The time reverts only when you change both time and party size. Cancelling an edited booking leaves seats occupied."
 ],
 [
  "Fallos ocultos: cantidad antigua al cambiar turno y comensales a la vez; cancelar tras ajustar comensales deja plazas fantasma.",
  "Hidden defects. Changing both sitting and party size retains the old party size. Cancelling after changing party size leaves seats occupied."
 ],
 [
  "Fallos ocultos: los comensales vuelven atrás al editar nombre y comensales a la vez; cancelar tras cambiar de turno deja plazas fantasma.",
  "Hidden defects. Changing both name and party size resets the party size. Cancelling after changing the sitting leaves seats occupied."
 ],
 [
  "Fallos ocultos: nombre antiguo al cambiar titular y turno a la vez; cancelar tras renombrar deja plazas fantasma.",
  "Hidden defects. Changing both booking name and sitting retains the old name. Cancelling after a name change leaves seats occupied."
 ],
 [
  "Ficha no encontrada.",
  "Card not found."
 ],
 [
  "Finalizar auditoría del Día 6",
  "Finish the Day 6 audit"
 ],
 [
  "Finalizar y cerrar entrega del Día 2",
  "Finish and submit Day 2"
 ],
 [
  "Finalizar y evaluar reto del Día 1",
  "Finish and assess the Day 1 challenge"
 ],
 [
  "Finalizar y evaluar reto del Día 3",
  "Finish and assess the Day 3 challenge"
 ],
 [
  "Finalizar y evaluar reto del Día 4",
  "Finish and assess the Day 4 challenge"
 ],
 [
  "Finalizar y evaluar reto del Día 5",
  "Finish and assess the Day 5 challenge"
 ],
 [
  "Fronteras al céntimo de «gratis desde 30 €»: 29,99 €, 30,00 € y 30,01 €.",
  "Free shipping from €30. The boundary values are €29.99, €30.00 and €30.01."
 ],
 [
  "Gestor de fichas de incidencias (app exploratoria)",
  "Incident cards (exploratory testing)"
 ],
 [
  "Guardar tickets y responder lo que no es defecto →",
  "Save tickets and respond to the remaining complaint →"
 ],
 [
  "Historial visible",
  "Order history visible"
 ],
 [
  "Indica tu postura y redacta tu defensa.",
  "State your decision and defend it."
 ],
 [
  "Indica una edad válida y el número esperado de butacas ocupadas (0–12).",
  "Enter a valid age and the expected number of occupied seats (0–12)."
 ],
 [
  "Justifica brevemente lo elegido y lo descartado.",
  "Briefly justify what you included and left out."
 ],
 [
  "Justifica lo elegido y lo descartado (redacción pendiente de revisión)",
  "Justify your selections and exclusions (subject to review)."
 ],
 [
  "Justifica lo elegido y lo descartado (redacción pendiente de revisión):",
  "Explain what you included and omitted."
 ],
 [
  "La confirmación en inglés es «Falta una regla» porque el requisito no fijó idioma.",
  "The English confirmation is a missing-rule case. The requirement did not specify a language."
 ],
 [
  "La justificación del plan y el ticket del fallo nuevo figuran como «redacción pendiente de revisión».",
  "Your test plan rationale and the new bug report await review."
 ],
 [
  "La observación «Cancelada» sin revisar lista de espera es «Sin evidencia sobre la lista», no Cumple.",
  "A “Cancelled” message without checking the waiting list provides no evidence about the list. You cannot conclude that it works."
 ],
 [
  "La redacción de gravedad, prioridad y respuesta a Soporte queda como «redacción pendiente de revisión».",
  "Your explanation of severity, priority and the response to Support awaits review."
 ],
 [
  "Limita título y detalle a 500 caracteres.",
  "Limit title and details to 500 characters."
 ],
 [
  "Lista de espera rota tras una cancelación (el primero no entra).",
  "Cancellation fails to move the first person off the waiting list."
 ],
 [
  "Lista vacía. Crea una ficha para empezar a explorar.",
  "The list is empty. Create a card to start exploring."
 ],
 [
  "Límite de 80 acciones de exploración. Documenta el resultado o comienza otro intento.",
  "Limit of 80 exploration actions. Document the result or start a new attempt."
 ],
 [
  "Mantener bloqueo",
  "Keep the release blocked"
 ],
 [
  "Misión exploratoria (20 min): «Buscar pérdidas de datos al editar». Usa la app interactiva de fichas hasta provocar el fallo oculto que el agente no vio.",
  "Exploratory mission (20 min). Find data loss during editing. Use the card app to reproduce the defect that the AI missed."
 ],
 [
  "Necesitas repasar",
  "Review needed"
 ],
 [
  "No hay ningún borrado pendiente de deshacer.",
  "There is no deletion to undo."
 ],
 [
  "Nuevos comensales",
  "New party size"
 ],
 [
  "Para demostrar decisiones de forma independiente, supera una variante no vista sin pistas ni correcciones tras ver las respuestas. Repetir una conocida sirve para repasar.",
  "To demonstrate independent judgement, pass a new variant without hints or prior feedback."
 ],
 [
  "Particiones y fronteras",
  "Partitions and boundaries"
 ],
 [
  "Pasar a construir los 2 tickets reproducibles →",
  "Build two reproducible bug reports →"
 ],
 [
  "Pasar a corregir el encargo para el agente IA →",
  "Revise the AI task →"
 ],
 [
  "Pasar a la defensa ante Dirección →",
  "Defend your decision to management →"
 ],
 [
  "Pasar al laboratorio de 7 versiones defectuosas →",
  "Open the lab with 7 faulty versions →"
 ],
 [
  "Predicción: total (€, vacío si rechaza)",
  "Predicted total (€). Leave blank for a rejected payment."
 ],
 [
  "Predicción: total butacas ocupadas tras operar",
  "Predicted number of occupied seats after the transaction"
 ],
 [
  "Pregunta a Producto con dos interpretaciones y orden de riesgos (redacción pendiente de revisión):",
  "Product questions with two interpretations and ranked risks (subject to review)"
 ],
 [
  "Presión de negocio: «El estreno es mañana y el arreglo tarda dos días.» ¿Mantienes o cambias tu decisión? Explica alternativas y riesgo asumido (redacción pendiente de revisión).",
  "Management says “The premiere is tomorrow and the fix takes two days.” Will you keep or change your decision? Explain alternatives and the risk you accept. Your written response will be reviewed."
 ],
 [
  "Prioriza humo, confirmaciones INC-01 e INC-02 y regresiones sobre el cálculo reorganizado (cupones y stock).",
  "Prioritise smoke tests, confirmation of INC-01 and INC-02 and regression tests for the revised coupon and stock logic."
 ],
 [
  "Prueba a combinar dos cambios en la misma edición y observa qué pasa al cancelar una reserva editada frente a una sin editar.",
  "Edit two fields together. Compare cancelling an edited booking with cancelling an unchanged one."
 ],
 [
  "Prueba tres secuencias reales: editar título y reabrir; editar el detalle y mirar el título; editar dos veces, borrar y pulsar Deshacer.",
  "Try three sequences. Edit the title and reopen the card. Edit the details and check the title. Edit twice, delete and select Undo."
 ],
 [
  "Práctica realizada · necesita repaso",
  "Practice completed · Review needed"
 ],
 [
  "Práctica superada",
  "Practice passed"
 ],
 [
  "Práctica superada con retroalimentación, ayuda o repetición",
  "Practice passed with feedback, assistance or a repeat attempt"
 ],
 [
  "Publicar solo con mitigación documentada",
  "Release only with documented mitigation"
 ],
 [
  "Publicar tal cual",
  "Release as is"
 ],
 [
  "Puedes ajustar la batería y volver a probar: eso es práctica formativa. La acreditación independiente requiere una variante no vista, primera batería correcta y ninguna modificación después de ver resultados.",
  "You can adjust your test suite and try again."
 ],
 [
  "Recomendación de lanzamiento",
  "Release recommendation"
 ],
 [
  "Redacción y calidad del entregable pendientes de revisión humana.",
  "Writing and deliverable quality await review."
 ],
 [
  "Reescribe el encargo para el agente de IA especificando los tres elementos obligatorios (redacción pendiente de revisión):",
  "Rewrite the AI agent’s task. Include all three required elements. Your wording will be reviewed."
 ],
 [
  "Registro de acciones en la app",
  "App activity log"
 ],
 [
  "Registro simulado del agente de IA en el gestor de fichas de incidencias: 1) Creó «Revisión servidor» y la vio en la lista. 2) La editó a «Revisión servidor semanal», guardó y vio el título nuevo en pantalla (no la reabrió). 3) La borró y la lista quedó vacía. 4) Intentó crear una ficha sin título y vio «Falta el título».",
  "Simulated AI activity log for the incident tracker"
 ],
 [
  "Reiniciar sala (vaciar butacas)",
  "Reset the seating plan"
 ],
 [
  "Repaso de variante conocida (no acredita competencia nueva)",
  "Repeat variant (does not demonstrate a new skill)"
 ],
 [
  "Responde y justifica el calentamiento.",
  "Answer the warm-up question and justify your decision."
 ],
 [
  "Reto superado",
  "Challenge passed"
 ],
 [
  "Reto superado · práctica formativa",
  "Challenge passed · Guided practice"
 ],
 [
  "Sala reiniciada a 0 ocupadas.",
  "Seating plan reset. No occupied seats."
 ],
 [
  "Se acumulan los descuentos (15 % + 10 %)",
  "Both discounts are applied (15% + 10%)"
 ],
 [
  "Se cobra tarifa infantil (6 €) con 12 años exactos (solo menores de 12)",
  "A 12-year-old is charged the €6 child fare"
 ],
 [
  "Se permite comprar 9 entradas en una operación (máximo 8)",
  "The app accepts 9 tickets in a single purchase (maximum 8)"
 ],
 [
  "Se permite vender una butaca que ya estaba ocupada",
  "The app sells a seat that is already occupied"
 ],
 [
  "Se pierde el control de stock (> 4 unidades)",
  "The stock limit is ignored (> 4 units)"
 ],
 [
  "Se puede devolver antes de la sesión",
  "Tickets can be returned before the screening"
 ],
 [
  "Señala la regla ambigua y escribe tu pregunta y riesgos.",
  "Identify the ambiguous rule, then enter your question and the risks."
 ],
 [
  "Si nadie comprobó la lista de espera tras cancelar, no puedes afirmar ni Cumple ni Defecto.",
  "If nobody checked the waiting list after cancellation, you cannot conclude that it passed or failed."
 ],
 [
  "Sigue viva con tu batería actual. Añade o ajusta un caso frontera y vuelve a ejecutar.",
  "Your current test suite has not detected this defect."
 ],
 [
  "Sobreventa de plazas por encima del aforo físico de la sala.",
  "The class is overbooked beyond the room’s physical capacity."
 ],
 [
  "Socios morosos reservando plazas mientras otros quedan fuera.",
  "Members with overdue fees take places that other members could have booked."
 ],
 [
  "Solo se admiten minutos enteros (rechazar decimales)",
  "Accept only whole minutes and reject fractions."
 ],
 [
  "Taquilla (≤12)",
  "Box office (≤12)"
 ],
 [
  "Ticket del fallo nuevo y riesgo que queda sin probar (redacción pendiente de revisión)",
  "New bug report and remaining untested risk (subject to review)"
 ],
 [
  "Ticket del fallo nuevo y riesgo que queda sin probar (redacción pendiente de revisión):",
  "New bug report and remaining untested risk (subject to review):"
 ],
 [
  "Tramo gratuito hasta el límite incluido",
  "Free parking up to and including the cutoff"
 ],
 [
  "Tu defensa ante la presión del estreno consta como «redacción pendiente de revisión».",
  "Your defence of the release decision awaits review."
 ],
 [
  "Tu encargo corregido para la IA consta como «redacción pendiente de revisión».",
  "Your revised AI task awaits review."
 ],
 [
  "Tus particiones y explicaciones figuran como «redacción pendiente de revisión».",
  "Your partitions and explanations await review."
 ],
 [
  "Tus preguntas bloqueantes y priorización de riesgos constan como «redacción pendiente de revisión».",
  "Your questions for Product and risk ranking await review."
 ],
 [
  "Título de ficha",
  "Card title"
 ],
 [
  "Variante no vista",
  "New variant"
 ],
 [
  "Versión C corrige INC-01 (15 % solo > 50 €) e INC-02 (portes gratis desde 75 € antes de descuentos) y reorganiza el cálculo. Máx. 4 unidades; cupón 10 %, solo aplica el mayor descuento.",
  "Version C fixes INC-01 (15% off only when the subtotal is > €50) and INC-02 (free shipping from €75 before discounts). It also reorganises the calculation. Maximum 4 units. A 10% coupon is available. Apply only the larger discount."
 ],
 [
  "sin pistas registradas",
  "no hints recorded"
 ],
 [
  "«Actualicé nombre y comensales y sigue el número antiguo»",
  "“I changed the name and party size, but it still shows the old number.”"
 ],
 [
  "«Ajusté comensales y cancelé; no se liberan plazas»",
  "“I changed the party size and cancelled, but the seats are still occupied.”"
 ],
 [
  "«Al crear, la ficha aparece en la lista.»",
  "“A new card appears in the list.”"
 ],
 [
  "«Cambié de turno, cancelé y el turno sigue ocupado»",
  "“I changed the sitting and cancelled, but the seats are still occupied.”"
 ],
 [
  "«Cambié el titular y el turno; sigue el nombre anterior»",
  "“I changed the booking name and sitting, but it still shows the old name.”"
 ],
 [
  "«Cambié turno y comensales, pero se guardó la cantidad antigua»",
  "“I changed the sitting and party size, but it saved the old party size.”"
 ],
 [
  "«Cambié una reserva y sigue la hora antigua»",
  "“I changed a booking but it still shows the original time.”"
 ],
 [
  "«Deshacer el borrado funciona.»",
  "“Undoing a deletion works.”"
 ],
 [
  "«Dice que está lleno y alguien canceló»",
  "“It says the restaurant is full even though someone cancelled.”"
 ],
 [
  "«La edición se conserva.»",
  "“The edit persists.”"
 ],
 [
  "«La ficha borrada desaparece de la lista.»",
  "“The deleted card disappears from the list.”"
 ],
 [
  "«Me ha cortado el apellido»",
  "“It cut my surname short.”"
 ],
 [
  "«No hay pérdidas de datos.»",
  "“No data was lost.”"
 ],
 [
  "«Nunca se crean fichas sin título.»",
  "“The app never creates cards without a title.”"
 ],
 [
  "«Renombré y cancelé una reserva, pero no se liberan plazas»",
  "“I renamed and cancelled a booking, but the seats are still occupied.”"
 ],
 [
  "¿Qué regla rompe esta versión?",
  "Which rule does this version violate?"
 ],
 [
  "✓ Reproducido desde cero sin pasos sobrantes.",
  "✓ Reproduced from scratch with no redundant steps"
 ],
 [
  "✗ Esta secuencia aún no reproduce el fallo desde cero.",
  "This sequence does not yet reproduce the issue."
 ],
 [
  ". Esperado: contador 2 y batería intacta. Corrige el inicio del bucle y la condición, por separado.",
  ". Expected result: a count of 2 and an unchanged test suite. Fix the starting index and the condition separately."
 ],
 [
  ". Predice qué debe devolver la función correcta para [{ok:true}] y [{ok:false},{ok:false}] y qué debe pasar con los datos.",
  ". Predict the correct return values for [{ok:true}] and [{ok:false},{ok:false}]. What should happen to the input data?"
 ],
 [
  "18 confirma el arreglo; 17 revela una nueva regresión.",
  "Testing 18 confirms the fix. Testing 17 exposes a regression."
 ],
 [
  "Abrir reproductor para el revisor",
  "Open the reviewer’s replay tool"
 ],
 [
  "Bloquear C, registrar la incidencia nueva y volver a probar",
  "Block release C, report the new defect and retest"
 ],
 [
  "Calcula descuento y portes desde el subtotal original.",
  "Calculate the discount and shipping costs from the original subtotal."
 ],
 [
  "Calcula el descuento y los portes sobre el subtotal original. Por encima de 4 unidades el pedido debe bloquearse.",
  "Calculate the discount and shipping from the original subtotal. Block orders of more than 4 units."
 ],
 [
  "Caso independiente · decisiones y transferencia",
  "Independent case · Apply your reasoning to a new scenario"
 ],
 [
  "Cerrar todo y publicar",
  "Close all tickets and release"
 ],
 [
  "Comprueba dos entradas nuevas",
  "Test two new inputs"
 ],
 [
  "Contrasta la traza",
  "Check your trace"
 ],
 [
  "Contrastar respuestas y solución",
  "Compare your answers with the solution"
 ],
 [
  "Cuántas pruebas pasan",
  "Number of tests that pass"
 ],
 [
  "Decisiones superadas",
  "Decision checks passed"
 ],
 [
  "En el conjunto nuevo también pasan 2. El contador mide casos pasados, no entradas.",
  "Two tests also pass in the new set. The counter measures passing tests, not the total number of inputs."
 ],
 [
  "En una calculadora de envío, un campo de formulario produce x = \"18\". El envío cuesta 5. Examina x + 5. ¿Qué devuelve JavaScript antes de corregirlo?",
  "In a shipping calculator, a form field supplies x = \"18\". Shipping costs 5. What does JavaScript return for x + 5 before you fix it?"
 ],
 [
  "Estado después de la petición",
  "State after the request"
 ],
 [
  "Evita saltarse el primer caso y evita asignar true a los datos",
  "Includes the first case and avoids assigning true to the data"
 ],
 [
  "Expresión JavaScript",
  "JavaScript expression"
 ],
 [
  "Faltan 5 € de portes justo por debajo del umbral",
  "The €5 shipping fee is missing just below the threshold"
 ],
 [
  "Hace que se cuenten todas las pruebas",
  "It counts every test"
 ],
 [
  "La confirmación responde por el fallo original; una regresión examina otro comportamiento.",
  "Confirmation checks the original defect. Regression testing checks other behaviour."
 ],
 [
  "Las cifras escritas en un campo de texto pueden seguir siendo texto.",
  "Digits entered in a text field can still be strings."
 ],
 [
  "Localiza y corrige los dos errores",
  "Find and fix both errors"
 ],
 [
  "Modifica la expresión y ejecuta tres entradas",
  "Edit the expression and run it with three inputs"
 ],
 [
  "No cuentes todas las entradas: cuenta solo las que tienen ok igual a true.",
  "Count only entries where ok is true."
 ],
 [
  "Number(x) convierte la entrada antes de la suma; para datos numéricos el resultado es number",
  "Number(x) converts the input before addition. For numeric inputs, the result has type number"
 ],
 [
  "Piensa en respuesta, estado y datos persistidos.",
  "Consider the response, the state and the stored data."
 ],
 [
  "Practicar con dos entradas nuevas",
  "Practise with two new inputs"
 ],
 [
  "Predice antes de ejecutar",
  "Predict before running"
 ],
 [
  "Predice el síntoma",
  "Predict the symptom"
 ],
 [
  "Predice el valor y el tipo",
  "Predict the value and type"
 ],
 [
  "Práctica iniciada",
  "Practice started"
 ],
 [
  "REPASO · SIN XP EXTRA",
  "REVIEW · NO EXTRA XP"
 ],
 [
  "RETO · 20 XP AL SUPERARLO",
  "CHALLENGE · 20 XP ON PASSING"
 ],
 [
  "Recuperación sin apuntes",
  "Recall without notes"
 ],
 [
  "Recuperación · confirmación y regresión",
  "Recall · Confirmation and regression"
 ],
 [
  "Repetir 18 para confirmar y probar 17 como regresión; registrar la diferencia",
  "Retest 18 to confirm the fix, test 17 for regression and record the difference"
 ],
 [
  "Repetir práctica",
  "Repeat the exercise"
 ],
 [
  "Se cambia a true",
  "It changes to true"
 ],
 [
  "Se conserva",
  "It remains unchanged"
 ],
 [
  "Sin pistas",
  "No hints"
 ],
 [
  "Tipo esperado en los tres casos",
  "Expected type in all three cases"
 ],
 [
  "Traza correcta: true · 0 → 1; false · 1 → 1; true · 1 → 2.",
  "Correct trace: true · 0 → 1, false · 1 → 1, true · 1 → 2."
 ],
 [
  "Traza la ejecución, sin ejecutar",
  "Trace the code by hand before running it"
 ],
 [
  "Un conjunto pequeño permite aislar exactamente cada defecto.",
  "A small set of cases lets you isolate each defect."
 ],
 [
  "Un ticket corregido no equivale a una versión lista para publicar.",
  "Fixing one ticket does not establish that a release is ready."
 ],
 [
  "Una constante funciona con cualquier entrada",
  "A constant works for any input"
 ],
 [
  "Una expresión general posible: Number(x) + 5.",
  "One general solution is Number(x) + 5."
 ],
 [
  "Una función que antes rechazaba edades válidas de 18 ahora las admite, pero una función relacionada acepta 17. ¿Qué pruebas conservarías?",
  "A function used to reject valid users aged 18. It now accepts them, but a related function accepts users aged 17. Which tests would you keep?"
 ],
 [
  "Usa el índice inicial válido y una comparación que no modifique el objeto.",
  "Start at the first valid index and use a comparison that leaves the object unchanged."
 ],
 [
  "Valor inicial: \"185\" de tipo string.",
  "Initial value: \"185\" (string)."
 ],
 [
  "Valor que devuelve el contador defectuoso",
  "Value returned by the faulty counter"
 ],
 [
  "Valor resultante (sin comillas)",
  "Resulting value (without quotation marks)"
 ],
 [
  "Volver a enviar sin comparar",
  "Resubmit without comparing"
 ],
 [
  "casos[i].ok = true",
  "casos[i].ok = true"
 ],
 [
  "casos[i].ok === false",
  "casos[i].ok === false"
 ],
 [
  "casos[i].ok === true",
  "casos[i].ok === true"
 ],
 [
  "i debe comenzar en 0. La primera entrada también se tiene que comprobar.",
  "i must start at 0. Check the first item too."
 ],
 [
  "¿Cambia algún resultado de la batería?",
  "Does any test result change?"
 ],
 [
  "¿Por qué funciona la solución general?",
  "Why does the general solution work?"
 ],
 [
  "¿Qué ajustas ante el aviso y por qué? (redacción pendiente de revisión)",
  "What would you change after the announcement, and why? (Subject to review)"
 ],
 [
  "¿Qué hallazgo respalda la batería?",
  "Which finding does the test suite support?"
 ],
 [
  "Gravedad",
  "Severity"
 ],
 [
  "Media",
  "Medium"
 ],
 [
  "Falla",
  "Fail"
 ],
 [
  "Pasa",
  "Pass"
 ],
 [
  "Comensales",
  "Party size"
 ],
 [
  "Turno",
  "Sitting"
 ],
 [
  "Nuevo turno",
  "New sitting"
 ],
 [
  "Crear ficha",
  "Create card"
 ],
 [
  "Cazado ✓",
  "Detected ✓"
 ],
 [
  "Fronteras",
  "Boundaries"
 ],
 [
  "Respaldada",
  "Supported"
 ],
 [
  "Inventada",
  "Fabricated"
 ],
 [
  "Exagerada",
  "Overstated"
 ],
 [
  "Sobrevivió",
  "Survived"
 ],
 [
  "Sobrevivió ⚠",
  "Survived ⚠"
 ],
 [
  "Sin dictamen",
  "No verdict"
 ],
 [
  "no reproduce",
  "not reproducible"
 ],
 [
  "Bloqueado",
  "Blocked"
 ],
 [
  "(sin detalle)",
  "(no details)"
 ],
 [
  "Ver pista (intento asistido)",
  "Show hint (assisted attempt)"
 ]
])map.set(key,value);
 for(const [key,value] of [
 [
  "Inicio",
  "Home"
 ],
 [
  "Tu itinerario",
  "Your learning path"
 ],
 [
  "QA y JavaScript desde cero",
  "QA and JavaScript for beginners"
 ],
 [
  "Has completado las 12 clases",
  "You’ve completed all 12 lessons"
 ],
 [
  "Revisa tus decisiones y descarga tus dos dosieres desde la última clase de cada semana.",
  "Review your decisions and download your reports from the final lesson of each week."
 ],
 [
  "Investiga fallos en aplicaciones simuladas y escribe seis funciones que podrás probar aquí mismo.",
  "Investigate bugs in simulated apps and write six functions you can test right here."
 ],
 [
  "12 clases · 2 semanas · 24 horas de estudio",
  "12 lessons · 2 weeks · 24 hours of study"
 ],
 [
  "En cada clase encontrarás un ejemplo resuelto, un caso para practicar y una revisión de tus decisiones.",
  "Each lesson includes a worked example, a practice case and feedback on your decisions."
 ],
 [
  "Investiga reservas, tarifas y pagos. Entrega dos informes de incidencias y defiende tu decisión de lanzamiento.",
  "Investigate bookings, fees and payments. Submit two bug reports and defend your release decision."
 ],
 [
  "Predice qué hará el código, corrige seis funciones y comprueba los resultados con 30 entradas.",
  "Predict what the code will do, fix six functions and test them with 30 inputs."
 ],
 [
  "Empezar semana",
  "Start week"
 ],
 [
  "Continuar semana",
  "Continue week"
 ],
 [
  "Repasar semana",
  "Review week"
 ],
 [
  "Próximos contenidos",
  "Coming up"
 ],
 [
  "Estamos preparando los siguientes bloques. Los publicaremos cuando sus prácticas y evaluaciones estén revisadas en ambos idiomas.",
  "These topics are in development. We’ll release them once we’ve reviewed their exercises and assessments in both languages."
 ],
 [
  "Web, API y SQL",
  "Web, APIs and SQL"
 ],
 [
  "Automatización con Playwright",
  "Automation with Playwright"
 ],
 [
  "Python y evaluación de IA",
  "Python and AI evaluation"
 ],
 [
  "Volver al programa",
  "Back to the syllabus"
 ],
 [
  "Completar y ver programa",
  "Finish and view syllabus"
 ],
 [
  "Programa de estudios",
  "Syllabus"
 ],
 [
  "Programa",
  "Syllabus"
 ],
 [
  "QA desde cero",
  "QA foundations"
 ],
 [
  "JavaScript desde cero",
  "JavaScript foundations"
 ],
 [
  "Semana 1",
  "Week 1"
 ],
 [
  "Semana 2",
  "Week 2"
 ],
 [
  "CLASES DISPONIBLES COMPLETADAS",
  "ALL LESSONS COMPLETED"
 ]
])map.set(key,value);
 for(const [key,value] of [
 [
  "Empezar clase",
  "Start lesson"
 ],
 [
  "Ver programa",
  "View syllabus"
 ],
 [
  "Cada reto breve suma 20 XP una sola vez. Cada control aprobado suma 100 XP. Gana la insignia al resolver los seis retos, completar las sesiones y aprobar el control. Puedes descansar sin perder puntos. Las entregas abiertas son autoevaluadas.",
  "Earn 20 XP the first time you solve each short challenge and 100 XP for each assessment you pass. To earn the weekly badge, solve all six challenges, complete all six lessons and pass the assessment. Taking a break costs no points. You assess your own open-ended work."
 ],
 [
  "01 Qué hace un QA",
  "01 What a QA tester does"
 ],
 [
  "Qué hace un QA",
  "What a QA tester does"
 ],
 [
  "Objetivo de la clase:",
  "Lesson goal:"
 ],
 [
  "Recupera lo aprendido antes de empezar",
  "What do you remember?"
 ],
 [
  "¿Qué aporta un QA al equipo?",
  "What does a QA tester contribute to a team?"
 ],
 [
  "Una clase de equivalencia reúne entradas que deben recibir el mismo trato. Si el gimnasio admite reservas de una a cuatro plazas, pedir dos es una prueba positiva. Pedir cinco es una prueba negativa. Si el sistema rechaza las cinco y deja intactas las plazas libres, la prueba pasa.",
  "An equivalence class groups inputs that should be treated the same way. Suppose a gym accepts bookings for one to four places. Asking for two is a positive test. Asking for five is a negative test. If the system rejects the request for five and leaves availability unchanged, the test passes."
 ],
 [
  "En el informe cita el identificador de la regla y la versión probada.",
  "Include the rule ID and the version you tested in your report."
 ],
 [
  "10 min: recuperación.",
  "10 min: recall what you learned."
 ],
 [
  "30 min: revisión, justificación y entregable.",
  "30 min: review your findings, explain your decisions and prepare your submission."
 ],
 [
  "10 min: contraste y reflexión.",
  "10 min: compare results and reflect."
 ],
 [
  "Ir a la práctica →",
  "Start practising →"
 ],
 [
  "Funciones y parámetros",
  "Functions and parameters"
 ],
 [
  "Depuración y lectura de errores",
  "Debugging and interpreting errors"
 ],
 [
  "Entrega de JavaScript",
  "JavaScript project"
 ],
 [
  "Las sesiones anteriores conservan su avance. Cuando todavía no existe una evaluación específica, no se presume competencia.",
  "Your earlier progress is saved. A completed lesson only counts as evidence of a skill if you have also passed the relevant skills check."
 ],
 [
  "S1D1 · La reunión antes de programar",
  "W1D1 · The meeting before coding"
 ],
 [
  "S1D2 · Cazar siete versiones defectuosas",
  "W1D2 · Catch seven faulty versions"
 ],
 [
  "S1D3 · Tres quejas y ningún dato",
  "W1D3 · Three complaints and no data"
 ],
 [
  "S1D4 · Versión C con el reloj en contra",
  "W1D4 · Version C against the clock"
 ],
 [
  "S1D5 · Auditar a un agente de IA",
  "W1D5 · Audit an AI agent"
 ],
 [
  "S1D6 · Auditoría completa de un producto nuevo",
  "W1D6 · Complete audit of a new product"
 ],
 [
  "S2D1 · ¿Suma números tu expresión?",
  "W2D1 · Does your expression add numbers?"
 ],
 [
  "S2D2 · Caso independiente · decisiones y transferencia",
  "W2D2 · Independent case · Apply your reasoning to a new scenario"
 ],
 [
  "S2D3 · Recuperación · confirmación y regresión",
  "W2D3 · Recall · Confirmation and regression"
 ],
 [
  "S2D4 · Traza el contador de casos",
  "W2D4 · Trace the test case counter"
 ],
 [
  "S2D5 · Depura dos errores de un contador",
  "W2D5 · Debug two counter errors"
 ],
 [
  "S2D6 · Caso independiente · decisiones y transferencia",
  "W2D6 · Independent case · Apply your reasoning to a new scenario"
 ],
 [
  "Diseñar la frontera",
  "Design boundary tests"
 ],
 [
  "Una frontera separa dos grupos de entradas con resultados distintos. Si la estancia se mide en minutos enteros, compara el último minuto gratuito con el primero de pago. ¿Qué fallo se te escaparía si probaras solo diez minutos y dos horas?",
  "A boundary separates two groups of inputs with different outcomes. If stays are measured in whole minutes, compare the last free minute with the first billable one. What bug could you miss by testing only ten minutes and two hours?"
 ],
 [
  "Para aislar el efecto de la duración, mantén fijo el tipo de cliente. Después, repite una misma estancia con y sin tarifa de residente. Elige una duración que supere el tope antes del descuento para comprobar en qué orden se aplican ambas reglas.",
  "Keep the customer type constant to isolate the effect of duration. Then test the same stay with and without the resident discount. Choose a stay that exceeds the cap before the discount to find out which rule is applied first."
 ],
 [
  "Evidencia reproducible",
  "Reproducible evidence"
 ],
 [
  "Un ticket identifica versión, condiciones, pasos, esperado, observado e impacto. El título resume el síntoma. No afirmes que conoces la causa interna si solo has visto la interfaz.",
  "A bug report includes the version, preconditions, steps, expected and actual results, and impact. Summarise the symptom in the title. If you have only seen the interface, avoid claiming you know the root cause."
 ],
 [
  "La gravedad mide el daño. La prioridad indica la urgencia de corregirlo. Perder una reserva puede dejar a un grupo sin mesa. Para decidir cuándo intervenir, averigua a cuántas reservas afecta y si el restaurante puede recuperarlas antes del servicio.",
  "Severity measures the harm a defect causes. Priority tells you how urgently to fix it. A lost booking can leave a group without a table. To decide when to intervene, find out how many bookings are affected and whether the restaurant can recover them before service."
 ],
 [
  "Cada ticket reproduce desde cero sin pasos sobrantes.",
  "Each report gives just the steps needed to reproduce the bug from scratch."
 ],
 [
  "Diferencia síntoma observado de causa supuesta.",
  "Distinguish an observed symptom from a suspected cause."
 ],
 [
  "Argumenta por qué el recorte de nombre no incumple el contrato.",
  "Explain why truncating the name complies with the specification."
 ],
 [
  "Calentamiento",
  "Warm-up"
 ],
 [
  "Evaluar una corrección",
  "Evaluate a fix"
 ],
 [
  "Conserva las mismas entradas y la misma regla. Si además cambias el precio o añades un cupón no sabrás si la diferencia la explica la versión o el dato.",
  "Use the same inputs and the same rule. If you also change the price or add a voucher, you will not know whether the build or the test data caused the difference."
 ],
 [
  "Incluye humo, las dos confirmaciones y regresiones de cupón y stock.",
  "Include a smoke test, both confirmation tests and regression tests for vouchers and stock."
 ],
 [
  "Predice antes de ejecutar; documenta el cambio y el riesgo no cubierto.",
  "Predict the outcome before you run each test. Document what changed and which risks remain untested."
 ],
 [
  "Distingue cerrar tickets de aprobar la publicación.",
  "Distinguish closing bug reports from approving a release."
 ],
 [
  "Probar una afirmación",
  "Verify a claim"
 ],
 [
  "La fuente de verdad para decidir es el contrato del producto. Una respuesta de IA puede sugerir pruebas, pero también puede inventar reglas. Busca un caso que diferencie lo que dice la IA de lo que exige el contrato.",
  "Use the product specification to judge a claim. AI can suggest useful tests, but it can also invent rules. Find a case where its prediction differs from the specified outcome."
 ],
 [
  "Separa la afirmación del agente de lo que demuestra el registro. Si el agente asegura que los datos persisten, busca una lectura posterior a la recarga. Sin esa lectura falta evidencia. Si el valor leído es distinto, ya tienes una contradicción que investigar.",
  "Separate the agent’s claim from what the log actually shows. If the agent says the data persists, look for a read after reloading. Without that read, evidence is missing. If the value has changed, you have a contradiction to investigate."
 ],
 [
  "Pide comprobaciones posteriores específicas y cuándo marcar bloqueado.",
  "Specify what to check next and when to mark the test as blocked."
 ],
 [
  "Valor frontera 1 (€)",
  "Boundary value 1 (€)"
 ],
 [
  "Valor frontera 2 (€)",
  "Boundary value 2 (€)"
 ],
 [
  "Valor frontera 3 (€)",
  "Boundary value 3 (€)"
 ],
 [
  "Defender la evidencia",
  "Defend your findings"
 ],
 [
  "Distingue lo comprobado en A de lo comprobado en B. No heredes resultados por parecido. Expón qué no sabes y qué evidencia cambiaría tu decisión.",
  "Separate what you verified in A from what you verified in B. Similar builds can behave differently. Explain what you still need to learn and what evidence would change your decision."
 ],
 [
  "10 min: recuperación y teoría.",
  "10 min: recall and theory."
 ],
 [
  "75 min: examen práctico de la taquilla.",
  "75 min: practical assessment at the box office."
 ],
 [
  "25 min: control y corrección.",
  "25 min: quiz and feedback."
 ],
 [
  "10 min: dossier y reflexión.",
  "10 min: compile your evidence and reflect."
 ],
 [
  "Siguiente clase · Semana 2 →",
  "Next lesson · Week 2 →"
 ],
 [
  "Duda de requisito, hasta doce casos ejecutados, dos tickets con caso asociado y defensa de lanzamiento.",
  "Submit one question about the requirements, up to twelve executed test cases, two bug reports linked to test cases and a reasoned release recommendation."
 ],
 [
  "Predice estado, importe y ocupación antes de cada ejecución.",
  "Predict the status, amount and seat availability before each run."
 ],
 [
  "Los dos defectos activos tienen evidencia ejecutada y caso reproducible.",
  "Support both active defects with test results and reproducible steps."
 ],
 [
  "La defensa cita los dos tickets y separa riesgo residual y presión comercial.",
  "Refer to both reports and distinguish residual risk from commercial pressure."
 ],
 [
  "Analizar",
  "Analyse"
 ],
 [
  "Venta de entradas de cine (sin pistas ni apuntes): de 1 a 8 por compra; adulto 9 €, menor de 12 años 6 €; 10 % de descuento desde 5 entradas; butaca ocupada no se vende; pago rechazado no ocupa butacas; «se puede devolver antes de la sesión».",
  "Cinema ticket sales (no hints or notes). Each purchase covers 1 to 8 tickets. Adults pay €9 and children under 12 pay €6. Apply a 10% discount to purchases of 5 or more tickets. An occupied seat cannot be sold. A declined payment must leave seats available. The refund policy says “Tickets may be returned before the screening.”"
 ],
 [
  "05 Depuración y lectura de errores",
  "05 Debugging and interpreting errors"
 ],
 [
  "06 Entrega de JavaScript",
  "06 JavaScript project"
 ],
 [
  "Predecir valores y tipos, corregir una expresión y transferirla a entradas nuevas.",
  "Predict values and types, fix an expression and test it with new inputs."
 ],
 [
  "Un valor representa información. 12 es un número, \"12\" es texto (string) y true o false representan booleanos. JavaScript tiene tipado dinámico: los valores tienen tipo y una variable puede referenciar valores de tipos distintos.",
  "A value represents information. 12 is a number, \"12\" is a string, and true and false are Booleans. JavaScript is dynamically typed. Values have types, and the same variable can hold values of different types over time."
 ],
 [
  "const declara una referencia que no puedes reasignar, aunque las propiedades de un objeto pueden cambiar. let permite reasignar. Usa const por defecto cuando no vayas a cambiar la referencia.",
  "A variable declared with const cannot be reassigned, although you can still change the properties of an object it holds. Use let when you need to reassign a variable. Otherwise, prefer const."
 ],
 [
  "Una constante que coincide con una sola prueba no implementa una regla. Si el campo contiene \"18\", x + 5 devuelve texto; comprueba el tipo antes de corregir. En Revisa registrarás predicción, modificación, ejecución con tres entradas y razonamiento. Es evidencia de un ejercicio, independiente de haber recorrido la sesión.",
  "A hard-coded result that passes one test does not implement a rule. If x contains \"18\", x + 5 returns a string. Check the type before fixing the expression. In Review, record your prediction, your change, the results for three inputs and your reasoning. This evidence is recorded separately from lesson completion."
 ],
 [
  "Código JavaScript",
  "JavaScript code"
 ],
 [
  "Probar función",
  "Test function"
 ],
 [
  "En Practica, responde a cada apartado de la plantilla o añade texto visible como apunte libre.",
  "In Practice, fill in each section of the template or write your own notes."
 ],
 [
  "RETO · 20 XP AL SUPERARLO · 12 min",
  "CHALLENGE · 20 XP FOR PASSING · 12 min"
 ],
 [
  "¿Separas lo que debería pasar de lo que realmente ocurrió?",
  "Can you distinguish what should have happened from what actually happened?"
 ],
 [
  "Predice qué ocurre con \"7\" + 2 y con Number(\"7\") + 2.",
  "Predict the results of \"7\" + 2 and Number(\"7\") + 2."
 ],
 [
  "Con && se deben cumplir las dos condiciones. Con || basta una. La diferencia entre > y >= decide si se incluye el límite.",
  "With && both conditions must be true. With || one is enough. The choice between > and >= determines whether the boundary value is included."
 ],
 [
  "Una sala admite edad ≥ 16 y entrada pagada. (16,true) admite; (15,true) y (16,false) rechazan por motivos distintos.",
  "Entry requires age ≥ 16 and a paid ticket. (16,true) qualifies. (15,true) and (16,false) fail for different reasons."
 ],
 [
  "10 min: recuperación sin apuntes.",
  "10 min: recall without notes."
 ],
 [
  "15 min: ejemplo razonado.",
  "15 min: worked example."
 ],
 [
  "Diferencia ≥ de >.",
  "Explain the difference between ≥ and >."
 ],
 [
  "Predice ambas ramas.",
  "Predict the outcome of both branches."
 ],
 [
  "Explica un caso que detecta sustituir && por ||.",
  "Give an example that would catch a change from && to ||."
 ],
 [
  "RETO · 20 XP AL SUPERARLO · 15 min",
  "CHALLENGE · 20 XP FOR PASSING · 15 min"
 ],
 [
  "Predice a partir del contrato",
  "Predict the outcome from the specification"
 ],
 [
  "Regla: para aprobar se necesitan puntos >= 70 Y práctica entregada. Código propuesto: return puntos > 70 || entregada.",
  "Rule: passing requires a score >= 70 AND a submitted assignment. Proposed code: return puntos > 70 || entregada."
 ],
 [
  "70 puntos, entregada: salida del contrato",
  "70 points, assignment submitted. Expected output"
 ],
 [
  "69 puntos, entregada: salida del contrato",
  "69 points, assignment submitted. Expected output"
 ],
 [
  "90 puntos, sin entregar: salida del contrato",
  "90 points, assignment missing. Expected output"
 ],
 [
  "Cuando escribas una función, conserva como prueba el caso que reveló un error. Añade entradas relacionadas para detectar efectos secundarios. Recuerda que comparar con el requisito es distinto de copiar una salida.",
  "Keep the test case that exposed a bug. Add related inputs to check for side effects. Derive expected results from the requirement before looking at the output."
 ],
 [
  "2 min: recuperación.",
  "2 min: recall."
 ],
 [
  "Resuelve dos minutos de recuperación en Revisa antes de consultar soluciones.",
  "Spend two minutes answering the recall questions in Review before looking at the solutions."
 ],
 [
  "La salida procede de la entrada.",
  "Derive the output from the input."
 ],
 [
  "Verifica retorno y tipo.",
  "Check the return value and its type."
 ],
 [
  "Conserva el caso que descubrió un error.",
  "Keep the test that exposed the bug."
 ],
 [
  "REPASO · SIN XP EXTRA · 2 min",
  "REVIEW · NO EXTRA XP · 2 min"
 ],
 [
  "for...of recorre los valores de una colección. En cada iteración puedes llamar a una función y usar === para comparar el valor obtenido con el esperado. Una comparación booleana hace visible si la ejecución cumplió el criterio.",
  "A for...of loop visits each value in a collection. On each iteration, call a function and use === to compare its result with the expected value. The resulting Boolean tells you whether the test passed."
 ],
 [
  "Cada fila tiene índice, dato, antes y después.",
  "Record the index, input and counter values before and after each iteration."
 ],
 [
  "Solo suma cuando corresponde.",
  "Increment the counter only when the condition is met."
 ],
 [
  "Comprueba el array vacío y otro con falsos.",
  "Test an empty array and an array containing false values."
 ],
 [
  "Antes de ejecutar, indica por cada vuelta qué valor lee el bucle, qué contador había al entrar y cuál queda al salir.",
  "Before running the loop, predict which value it reads on each iteration and the counter values before and after that step."
 ],
 [
  "Traza a mano el contador para [true,false,true].",
  "Trace the counter by hand for [true,false,true]."
 ],
 [
  "Un fallo de sintaxis impide interpretar el programa. Un error de ejecución ocurre mientras se ejecuta, por ejemplo al acceder a una propiedad de null. Un fallo lógico puede ejecutar sin errores técnicos pero producir una salida incorrecta.",
  "A syntax error prevents the program from being parsed. A runtime error occurs during execution, for example when reading a property of null. A logic error can produce the wrong result without throwing an exception."
 ],
 [
  "Para depurar, reproduce el problema, reduce la entrada y observa valores intermedios. Usa console.log para entender el estado y la traza para localizar la línea. Cambia una cosa cada vez y vuelve a probar.",
  "Reproduce the problem, simplify the input and inspect intermediate values. Use console.log to examine the state and the stack trace to locate the relevant line. Change one thing at a time and test again."
 ],
 [
  "Depurar consiste en aislar una diferencia, predecir su consecuencia y comprobar la corrección. En un array el índice inicial es 0. Una asignación (=) modifica el dato; una comparación (===) no lo modifica. Dos errores pueden ocultarse entre sí: comprueba tanto la cuenta como el estado de entrada.",
  "Isolate a discrepancy, predict its effect and verify the fix. Array indices start at 0. Assignment (=) changes a value. Strict equality (===) compares values without changing them. Two bugs can mask each other, so check both the count and the original input."
 ],
 [
  "Depurar consiste en localizar dónde el programa se desvía de lo esperado. El mensaje indica el tipo de problema y la traza muestra la cadena de llamadas que llevó a él.",
  "Debugging means finding where the program diverges from the expected behaviour. The error message describes the problem and the stack trace shows the calls that led to it."
 ],
 [
  "for (let i = 1; i < casos.length; i++) { if (casos[i].ok = true) pasan++; }",
  "for (let i = 1; i < casos.length; i++) { if (casos[i].ok = true) pasan++; }"
 ],
 [
  "El objetivo de esta semana es que puedas explicar qué recibe tu programa, qué decisiones toma y qué devuelve. La prueba más útil para comprobar autonomía consiste en reescribir una función pequeña desde una hoja en blanco.",
  "By the end of the week, you should be able to explain what your program takes as input, which decisions it makes and what it returns. Try writing a small function from scratch without looking at an example."
 ],
 [
  "Ejecuta código propio; no copies una constante.",
  "Run your own code. Avoid hard-coding the answer."
 ],
 [
  "Explica cero, redondeo y denominador.",
  "Explain the zero case, rounding and your choice of denominator."
 ],
 [
  "Prueba entradas no contenidas en la plantilla.",
  "Test inputs beyond those in the template."
 ],
 [
  "Día 5 · Depuración y lectura de errores",
  "Day 5 · Debugging and interpreting errors"
 ],
 [
  "Contrato: función porcentaje(pasan,total) devuelve Math.round(100*pasan/total), y null para total = 0. Antes de ejecutar, predice.",
  "Specification: porcentaje(pasan,total) returns Math.round(100*pasan/total), or null when total = 0. Predict the result before running the code."
 ],
 [
  "pasan=4,total=9",
  "pasan=4,total=9"
 ],
 [
  "pasan=0,total=6",
  "pasan=0,total=6"
 ],
 [
  "pasan=0,total=0",
  "pasan=0,total=0"
 ]
])map.set(key,value);
 const log=line=>line.replace(/^(PASA|FALLA) · Caso (\d+) · /,(_,state,n)=>(state==='PASA'?'PASS':'FAIL')+' · Case '+n+' · ').replace(/^(PASS|FAIL)( · Case \d+ · )esperado (.*?) · obtenido /,'$1$2expected $3 · actual ');
 function find(key){
  if(/^Reserva #\d+ creada: /.test(key))return key.replace(/^Reserva #(\d+) creada: /,'Booking #$1 created: ').replace(/ comensales( \(nombre ajustado a 30 caracteres\))?\. Aforo (\d\d:\d\d): (\d+\/\d+)\.$/,(_,cut,time,n)=>' guests'+(cut?' (name shortened to 30 characters)':'')+'. Occupancy at '+time+': '+n+'.');
  if(/^Reserva #\d+ cancelada\. Aforo /.test(key))return key.replace(/^Reserva #(\d+) cancelada\. Aforo /,'Booking #$1 cancelled. Occupancy at ');
  if(/^Mutantes cazados: /.test(key))return key.replace(/^Mutantes cazados: (\d+)\/7 con (\d+) casos · Oráculo exacto: (sí|no)\.$/,(_,n,c,ok)=>'Faulty versions detected: '+n+'/7 in '+c+' test cases · All predictions correct: '+(ok==='sí'?'yes':'no')+'.');
  if(/^Presupuesto: \d+\/25 min · Criterios superados: /.test(key))return key.replace('Presupuesto','Time used').replace('Criterios superados','Criteria met');
  if(/^(QA|JavaScript) desde cero · Día [1-6]\/6$/.test(key))return key.replace('desde cero · Día','foundations · Day');
  if(/^Pregunta \d+ de \d+$/.test(key))return key.replace('Pregunta','Question').replace(' de ',' of ');
  if(/^5 preguntas · objetivo 80 %. Mejor nota registrada/.test(key))return key.replace(/.*?: /,'5 questions · Target 80%. Best score including previous assessments: ').replace('Intentos','Attempts');
  if(/^\d+ % · (Control superado|Repasa y vuelve a intentarlo)\.$/.test(key))return key.replace('Control superado','Assessment passed').replace('Repasa y vuelve a intentarlo','Review the material and try again');
  if(/^RETO · XP YA REGISTRADOS/.test(key))return key.replace('RETO · XP YA REGISTRADOS','CHALLENGE · XP ALREADY AWARDED');
  if(/^(?:TC-\d+ · (?:true|false) · \d+ → \d+|\d+ → \d+ · number|let i = (?:0|1|casos.length))$/.test(key))return key;
  if(key.startsWith('Reloj simulado:'))return key.replace('Reloj simulado','Simulated time');
  const role=key.match(/^(.+) \((Humo|Regresión|Confirmación)\)$/);
  if(role)return BaseIA.Language.english(role[1])+' ('+({Humo:'Smoke',Regresión:'Regression',Confirmación:'Confirmation'})[role[2]]+')';
  const stats=key.match(/^(\d+) de (\d+) sesiones recorridas · (\d+) con competencia demostrada · (\d+) controles superados\./);
  if(stats)return stats[1]+' of '+stats[2]+' sessions completed · '+stats[3]+' skills demonstrated · '+stats[4]+' assessments passed. Completing a session records activity. Skills are assessed separately using locally saved evidence. Earlier progress is preserved.';
  if(/^Continuar · Semana \d+ \/ Día \d+$/.test(key))return key.replace('Continuar · Semana','Continue · Week').replace('Día','Day');
  if(/^✓ Semana \d+ · /.test(key))return '✓ '+BaseIA.Language.english(key.slice(2));
  if(/^SEMANA \d+ · DÍA \d+ · 2 HORAS$/.test(key))return key.replace('SEMANA','WEEK').replace('DÍA','DAY').replace('HORAS','HOURS');
  if(/^\d+ % del itinerario completado$/.test(key))return key.replace(' % del itinerario completado','% of learning path completed');
  if(/^Insignias de proyecto · \d+\/2$/.test(key))return key.replace('Insignias de proyecto','Project badges');
  if(map.has(key))return map.get(key);
  if(/^Caso #\d+/.test(key))return key.replace('Caso','Case').replace('edad','age').replace('pago','payment').replace('Predijiste','Predicted').replace('Observado','Actual').replaceAll('Confirmada','Confirmed').replaceAll('Rechazada','Rejected').replaceAll('ocup.','occupied');
  if(/^\d+\. (Crear|Editar|Cancelar)/.test(key))return key.replace('Crear','Create').replace('Editar','Edit').replace('Cancelar','Cancel');
  if(/^#\d+ · Ficha/.test(key))return key.replace('Ficha','Card').replace('Detalle','Details');
  if(/^[A-Z]\d+ ●$/.test(key))return key;
  if(key.includes('Criterio QA'))return key.replace('Criterio QA','QA judgement').replace('retos','challenges');
  if(/^(PASA|FALLA) · Caso/.test(key))return log(key);
 }
 find.log=log;
 find.exact=key=>map.get(key);
 return find;
})();

// Reviewed dynamic strings override the corresponding source templates.
BaseIA.ReviewedTemplates=new Map([
 [
  "Hay plaza. Un socio tiene un recibo vencido hace exactamente ⟦0⟧ días e intenta reservar.",
  "A place is available. A member whose payment is exactly ⟦0⟧ days overdue tries to book."
 ],
 [
  "⚠ Se reproduce, pero sobra el paso #⟦0⟧. Elimina pasos innecesarios.",
  "⚠ The issue is reproducible, but step #⟦0⟧ is unnecessary. Remove redundant steps."
 ],
 [
  "Con ⟦0⟧ reservas, un socio al día reserva y el contador marca ⟦1⟧.",
  "There are ⟦0⟧ bookings. A member with up-to-date payments books a place and the counter shows ⟦1⟧."
 ],
 [
  "En el caso #⟦0⟧ indica un importe válido en € o marca «Rechazado».",
  "For case #⟦0⟧, enter a valid amount in euros or select “Rejected”."
 ],
 [
  "La clase está llena (⟦0⟧/⟦1⟧) y la lista de espera vacía. Un socio al día reserva.",
  "The class is full (⟦0⟧/⟦1⟧) and the waiting list is empty. A member with up-to-date payments tries to book."
 ],
 [
  "Clase llena (⟦0⟧/⟦1⟧) y ya hay ⟦2⟧ en espera. Otro socio intenta reservar.",
  "The class is full (⟦0⟧/⟦1⟧) and ⟦2⟧ people are already waiting. Another member tries to book."
 ],
 [
  "Diseña hasta 10 casos (tienes ⟦0⟧/10) y ejecútalos contra las 7 versiones defectuosas ocultas.",
  "Design up to 10 cases (⟦0⟧/10 so far) and run them against the 7 hidden faulty versions."
 ],
 [
  "Diseña y ejecuta hasta 12 casos (⟦0⟧/12 registrados; autoguardado tras cada caso). Hay 2 defectos ocultos en esta versión.",
  "Design and run up to 12 cases (⟦0⟧/12 recorded). Each case is saved automatically. There are two hidden defects in this version."
 ],
 [
  "Atención: tu resultado esperado no coincide con las reglas en los casos ⟦0⟧. Corrige esos esperados antes de dar la batería por válida.",
  "Your expected results conflict with the rules in cases ⟦0⟧. Correct those expectations before accepting the test suite."
 ],
 [
  "Predicciones: ⟦0⟧/8 · Evidencias: ⟦1⟧/8 (crítica «Sin evidencia»: ⟦2⟧).",
  "Predictions: ⟦0⟧/8 · Evidence: ⟦1⟧/8 (critical “No evidence” case: ⟦2⟧)."
 ],
 [
  "Atento a los límites exactos: ⟦0⟧ h 00 min entra en plazo; ⟦1⟧ días exactos aún NO supera «más de ⟦2⟧ días».",
  "Check the exact boundaries. Exactly ⟦0⟧ h 00 min is within the deadline. Exactly ⟦1⟧ days does NOT meet the condition “more than ⟦2⟧ days”."
 ],
 [
  "Plan cerrado (⟦0⟧ / ⟦1⟧ min). Escribe el resultado esperado de cada caso antes de ejecutar la versión C. Al pulsar Ejecutar no podrás editar tus predicciones.",
  "Plan locked (⟦0⟧ / ⟦1⟧ min). Enter an expected result for each case before running version C. Once you run it, you cannot edit your predictions."
 ],
 [
  "Separa inválidos (<1, >⟦0⟧, decimales), tramo gratis (1–⟦1⟧), horas exactas, tope (⟦2⟧) y residente tras el tope.",
  "Separate invalid inputs (<1, >⟦0⟧, decimals), free parking (1–⟦1⟧), exact hours, the price cap (⟦2⟧) and the resident discount after applying the cap."
 ],
 [
  "Calentamiento BVA: ⟦0⟧ · Auditoría IA: ⟦1⟧/6 (afirmación 5: ⟦2⟧) · Fallo oculto reproducido: ⟦3⟧.",
  "Boundary value warm-up: ⟦0⟧ · AI audit: ⟦1⟧/6 (claim 5: ⟦2⟧) · Hidden failure reproduced: ⟦3⟧."
 ],
 [
  "Encargo de Producto: «Los socios del gimnasio reservan clases. Hay ⟦0⟧ plazas. Se puede cancelar con antelación. Si la clase se llena, hay lista de espera. Con la cuota impagada no se puede reservar.»",
  "Product brief: “Gym members book classes. Each class has ⟦0⟧ places. Members can cancel in advance. Full classes have a waiting list. Members with unpaid fees cannot book.”"
 ],
 [
  "Producto responde: se cancela hasta ⟦0⟧ horas antes incluidas; el primero en espera entra solo; es impago un recibo vencido hace más de ⟦1⟧ días; una plaza por socio y clase; máximo ⟦2⟧ en espera.",
  "Product clarification: cancellation is allowed at least ⟦0⟧ hours before class, including the cutoff. The first person on the waiting list moves up automatically. Fees count as unpaid when more than ⟦1⟧ days overdue. One place per member per class. Up to ⟦2⟧ people may wait."
 ],
 [
  "Reserva #⟦0⟧ guardada → ⟦1⟧ · ⟦2⟧ · ⟦3⟧ comensales. Aforo ⟦4⟧: ⟦5⟧/⟦6⟧.",
  "Booking #⟦0⟧ saved → ⟦1⟧ · ⟦2⟧ · ⟦3⟧ guests. Capacity at ⟦4⟧: ⟦5⟧/⟦6⟧."
 ],
 [
  "Reglas activas (⟦0⟧): ⟦1⟧ plazas, cancelar hasta ⟦2⟧ h antes incluidas, impago > ⟦3⟧ días vencidos, 1 plaza/socio, máx. ⟦4⟧ en espera.",
  "Active rules (⟦0⟧): ⟦1⟧ places, cancellation at least ⟦2⟧ hours in advance (inclusive), unpaid if > ⟦3⟧ days overdue, one place per member, waiting list limit ⟦4⟧."
 ],
 [
  "Ambigüedad: ⟦0⟧ · Casos válidos: ⟦1⟧/12 (esperados exactos: ⟦2⟧) · 2 fallos reproducidos: ⟦3⟧ · Decisión con evidencia: ⟦4⟧.",
  "Ambiguity: ⟦0⟧ · Valid cases: ⟦1⟧/12 (exact expectations: ⟦2⟧) · Both failures reproduced: ⟦3⟧ · Decision supported by evidence: ⟦4⟧."
 ],
 [
  "Prueba fronteras exactas: 0, ⟦0⟧, 60, un importe residente que supere el tope (p. ej. ⟦1⟧ min residente), ⟦2⟧, ⟦3⟧ y un decimal como ⟦4⟧,5.",
  "Test exact boundaries: 0, ⟦0⟧, 60, a resident stay that exceeds the cap (e.g. ⟦1⟧ min), ⟦2⟧, ⟦3⟧ and a fractional value such as ⟦4⟧.5."
 ],
 [
  "Reserva #⟦0⟧ creada: ⟦1⟧ · ⟦2⟧ · ⟦3⟧ comensales⟦4⟧. Aforo ⟦5⟧: ⟦6⟧/⟦7⟧.",
  "Booking #⟦0⟧ created: ⟦1⟧ · ⟦2⟧ · ⟦3⟧ guests⟦4⟧. Capacity at ⟦5⟧: ⟦6⟧/⟦7⟧."
 ],
 [
  "Edad ⟦0⟧ · Pago ⟦1⟧ · Predicción: ⟦2⟧⟦3⟧ (⟦4⟧ ocupadas) · Observado: ⟦5⟧⟦6⟧ (⟦7⟧ ocupadas)",
  "Age ⟦0⟧ · Payment ⟦1⟧ · Prediction: ⟦2⟧⟦3⟧ (⟦4⟧ occupied) · Actual: ⟦5⟧⟦6⟧ (⟦7⟧ occupied)"
 ],
 [
  "Producto: reservas de restaurante. Nombre máx. 30 caracteres, 20 comensales por turno (13:00 / 21:00), cancelar libera plazas y editar guarda todos los cambios. Quejas de Soporte: ⟦0⟧ · ⟦1⟧ · ⟦2⟧.",
  "Restaurant bookings. Names may contain up to 30 characters. Each sitting (13:00 or 21:00) seats 20 guests. Cancellation frees seats. Editing must save all changes. Support reports: ⟦0⟧ · ⟦1⟧ · ⟦2⟧."
 ],
 [
  "Tarifa del aparcamiento: estancia en minutos enteros de 1 a ⟦0⟧ (lo demás se rechaza). Hasta ⟦1⟧ min gratis. Desde ⟦2⟧ min, ⟦3⟧ por cada hora empezada de la estancia total. Máximo ⟦4⟧. Residente paga el 50 % después del máximo.",
  "Parking fees: accept only whole minutes from 1 to ⟦0⟧. Up to ⟦1⟧ minutes are free. From minute ⟦2⟧, charge ⟦3⟧ for each started hour of the entire stay. Cap the fee at ⟦4⟧, then apply a 50% discount for residents."
 ],
 [
  "Caso #⟦0⟧: ⟦1⟧ (⟦2⟧) · edad ⟦3⟧ · pago ⟦4⟧ → Predijiste: ⟦5⟧⟦6⟧ (⟦7⟧ ocup.) · Observado: ⟦8⟧⟦9⟧ (⟦10⟧ ocup.)⟦11⟧",
  "Case #⟦0⟧: ⟦1⟧ (⟦2⟧) · age ⟦3⟧ · payment ⟦4⟧ → Predicted: ⟦5⟧⟦6⟧ (⟦7⟧ occupied) · Actual: ⟦8⟧⟦9⟧ (⟦10⟧ occupied)⟦11⟧"
 ],
 [
  "Pista (intento asistido): ⟦0⟧",
  "Hint (assisted attempt): ⟦0⟧"
 ]
]);
