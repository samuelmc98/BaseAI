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
 for(const [key,value] of Object.entries({
  "18 clases · 3 semanas · 36 horas de estudio": "18 lessons · 3 weeks · 36 hours of study",
  "Has completado las 18 clases": "You’ve completed all 18 lessons",
  "Revisa tus decisiones y descarga un dosier desde la última clase de cada semana.": "Review your decisions and download a report from the last lesson of each week.",
  "03 · Investiga una aplicación web": "03 · Investigate a web application",
  "Comprueba una reserva desde el navegador hasta el servidor y documenta 15 casos de prueba.": "Trace a booking from browser to server and document 15 test cases.",
  "API y SQL": "APIs and SQL",
  "Pruebas web y HTTP": "Web testing and HTTP",
  "Andén · Web y HTTP": "Platform · Web and HTTP",
  "Detective web": "Web detective",
  "Cliente, servidor y estado": "Client, server and state",
  "Prueba de extremo a extremo": "End-to-end testing",
  "JSON y errores": "JSON and error analysis",
  "Ver viaje": "View trip",
  "README preparado.": "README staged.",
  "Sin cambios pendientes": "No pending changes",
  "Prepara los cambios con git add antes de registrar una versión.": "Stage changes with git add before committing.",
  "Escribe primero el README.": "Write the README first.",
  "Commit simulado · README.md": "Simulated commit · README.md",
  "Simulador Git local. Compara el archivo con la versión preparada, registra los cambios y comprueba qué quedó fuera.": "Local Git simulator. Compare your file with the staged version, commit the changes and check what was left out.",
  "Una biblioteca presta un ejemplar. La interfaz muestra 4 disponibles y una consulta nueva devuelve 5. ¿Qué debe incluir el informe?": "A library lends one copy. The screen shows 4 available and a fresh query returns 5. What belongs in the report?",
  "Ambos valores, la hora, el identificador y una repetición sin caché": "Both values, the time, the ID and a repeat test without caching",
  "Solo el 5 porque la respuesta del servidor siempre es definitiva": "Only 5 because the server response is always definitive",
  "Un fallo de escritura confirmado porque la pantalla cambió primero": "A confirmed write failure because the screen changed first",
  "La discrepancia es observable. Antes de atribuir una causa, comprueba que ambas lecturas se refieren al mismo ejemplar y momento.": "The discrepancy is observable. Before assigning a cause, check that both readings refer to the same copy at the same time.",
  "1. Una biblioteca presta un ejemplar. La interfaz muestra 4 disponibles y una consulta nueva devuelve 5. ¿Qué debe incluir el informe?": "1. A library lends one copy. The screen shows 4 available and a fresh query returns 5. What belongs in the report?",
  "Dos sucursales tienen un botón Solicitar. El orden cambia al buscar. ¿Qué prueba identifica la solicitud correcta?": "Two branches have a Request button. Searching changes their order. Which test identifies the correct request?",
  "Acotar por sucursal, activar el botón por nombre y verificar la sucursal del recibo": "Scope by branch, activate the button by name and check the branch on the receipt",
  "Elegir la primera coincidencia y comprobar que aparece un recibo": "Pick the first match and check that a receipt appears",
  "Buscar el texto Solicitar en toda la página y comprobar que queda un ejemplar menos": "Find Request across the page and check that one fewer copy remains",
  "Un recibo de otra sucursal también puede parecer válido. La aserción debe incluir la identidad de la sucursal elegida.": "A receipt from another branch can also look valid. The assertion must include the selected branch.",
  "2. Dos sucursales tienen un botón Solicitar. El orden cambia al buscar. ¿Qué prueba identifica la solicitud correcta?": "2. Two branches have a Request button. Searching changes their order. Which test identifies the correct request?",
  "El servicio exige un entero positivo y rechaza tipos incorrectos con 400 sin modificar las existencias. Envías {\"copies\":\"1\"}. Recibes 400 y el stock pasa de 3 a 2. ¿Cómo lo registras?": "The service requires a positive integer and must reject wrong types with 400 without changing stock. You send {\"copies\":\"1\"}. You get 400 and stock drops from 3 to 2. What do you record?",
  "El rechazo cumple, pero falla la conservación del stock": "Rejection passes, but stock preservation fails",
  "El rechazo es incorrecto porque el JSON tiene sintaxis válida": "Rejection is incorrect because the JSON syntax is valid",
  "El caso pasa porque el estado HTTP coincide con lo previsto": "The case passes because the HTTP status matches the prediction",
  "Las comillas indican texto. Comprueba por separado la respuesta y el efecto sobre los datos en un entorno aislado.": "Quotes indicate a string. Check the response and the effect on data separately in an isolated environment.",
  "3. El servicio exige un entero positivo y rechaza tipos incorrectos con 400 sin modificar las existencias. Envías {\"copies\":\"1\"}. Recibes 400 y el stock pasa de 3 a 2. ¿Cómo lo registras?": "3. The service requires a positive integer and must reject wrong types with 400 without changing stock. You send {\"copies\":\"1\"}. You get 400 and stock drops from 3 to 2. What do you record?",
  "Un agente informa de una sola reserva tras observar 201 y un identificador. El contrato exige que no haya duplicados. ¿Qué prueba falta?": "An agent reports a single hold after observing 201 and an ID. The contract forbids duplicates. Which check is missing?",
  "Comparar las reservas del usuario antes y después y contar las nuevas para ese libro": "Compare the user’s holds before and after and count new ones for that book",
  "Consultar dos veces el identificador devuelto y comparar sus campos": "Fetch the returned ID twice and compare its fields",
  "Repetir la solicitud y comprobar si devuelve otro identificador": "Repeat the request and check for a different ID",
  "Leer un identificador no descarta otro distinto. Repetir la escritura alteraría el estado que intentas medir.": "Reading one ID cannot rule out a second one. Repeating the write would alter the state you are measuring.",
  "4. Un agente informa de una sola reserva tras observar 201 y un identificador. El contrato exige que no haya duplicados. ¿Qué prueba falta?": "4. An agent reports a single hold after observing 201 and an ID. The contract forbids duplicates. Which check is missing?",
  "Registras el caso A con git add informe.md. Después añades B al archivo y ejecutas git commit sin opciones. ¿Cómo comprueba otra persona qué se registró?": "You stage case A with git add informe.md. Then you add B to the file and run git commit without flags. How can a reviewer check what was committed?",
  "Leer informe.md en ese commit y comprobar que contiene A y que B quedó fuera": "Read informe.md in that commit and verify it contains A but excludes B",
  "Abrir el archivo de trabajo actual y dar por registrados A y B": "Open the current working file and assume A and B were committed",
  "Consultar el último cambio remoto porque git commit lo sincroniza": "Check the latest remote change because git commit syncs it",
  "git add prepara una instantánea. El commit local conserva la versión preparada. git diff permite detectar el cambio pendiente.": "git add stages a snapshot. The local commit stores the staged version. git diff reveals the outstanding change.",
  "5. Registras el caso A con git add informe.md. Después añades B al archivo y ejecutas git commit sin opciones. ¿Cómo comprueba otra persona qué se registró?": "5. You stage case A with git add informe.md. Then you add B to the file and run git commit without flags. How can a reviewer check what was committed?",
  "Crea los casos 01–03. Consulta la lista, el detalle del viaje 7 y un viaje inexistente. Predice la forma de cada respuesta y contrasta identificador, ruta y plazas. Guarda una fila por caso con entrada, esperado, observado y conclusión.": "Write cases 01–03. Query the list, trip 7 and a missing trip. Predict the shape of each response and compare ID, route and seats. Keep one row per case with input, expected result, actual result and conclusion.",
  "Crea los casos 04–06. Localiza Ver viaje por rol y nombre, comprueba el foco con Tab y activa el botón con Intro. Repite con Espacio. Si no tienes teclado, marca esas comprobaciones como pendientes y describe cómo las harías.": "Write cases 04–06. Locate View trip by role and name, check focus with Tab and activate it with Enter. Repeat with Space. If you have no keyboard, mark those checks as pending and describe how you would run them.",
  "Crea los casos 07–09. Reinicia antes de cada POST /reservas. Envía 1, 0 y 3 en plazas. Predice el código y comprueba la disponibilidad con GET /viajes/7 tras cada intento.": "Write cases 07–09. Reset before each POST /reservas. Send 1, 0 and 3 in plazas. Predict the status and check availability with GET /viajes/7 after each attempt.",
  "Crea los casos 10–12. Desde dos plazas compara {\"plazas\":\"1\"}, {\"plazas\":null} y {\"plazas\":1}. Reinicia entre casos. Distingue sintaxis, tipo y efecto. Añade una predicción para {}.": "Write cases 10–12. Start with two seats and compare {\"plazas\":\"1\"}, {\"plazas\":null} and {\"plazas\":1}. Reset between cases. Distinguish syntax, type and effect. Add a prediction for {}.",
  "Crea los casos 13–15 en una sola sesión. Reserva la última pareja de plazas, solicita una más y vuelve a consultar el viaje. Anota el identificador y comprueba el cupo tras cada operación. Explica qué parte de la persistencia no puedes verificar aquí.": "Run cases 13–15 in one session. Book the final two seats, request one more and query the trip again. Record the ID and check capacity after each operation. Explain which aspect of persistence you cannot verify here.",
  "Reúne los 15 casos en el dosier semanal. En README.md detalla tres casos representativos con versión, estado inicial, pasos, resultados y riesgo. Prepara el archivo, edítalo de nuevo, registra lo preparado y usa git diff. Explica qué falta para reproducir tu prueba.": "Collect the 15 cases in your weekly report. In README.md detail three representative cases with version, initial state, steps, results and risk. Stage the file, edit it again, commit the staged version and run git diff. Explain what else is needed to reproduce your test.",
  "El navegador es el cliente. Envía una petición y representa la respuesta. GET /viajes devuelve una lista, incluso si hay un solo viaje. GET /viajes/7 devuelve un objeto concreto. Busca el mismo id antes de comparar plazas. Aquí el servidor se simula en memoria y al reiniciar vuelve al estado inicial.": "The browser is the client. It sends a request and displays the response. GET /viajes returns a list even for a single trip. GET /viajes/7 returns one object. Match the id before comparing seats. This server runs in memory and resets to its initial state.",
  "HTML describe la estructura y CSS controla la presentación. El DOM es el árbol de elementos que usa el navegador. Un botón nativo recibe el rol de botón y normalmente toma su nombre del texto visible. Un localizador identifica el elemento. Una aserción comprueba el resultado de usarlo.": "HTML describes structure and CSS controls presentation. The DOM is the tree of elements used by the browser. A native button has the button role and normally takes its name from its visible text. A locator identifies the element. An assertion checks the result of using it.",
  "En HTTP, el método indica la acción y la ruta identifica el recurso. GET consulta y aquí POST intenta crear una reserva. Este contrato distingue creación (201), entrada inválida (400), recurso ausente (404) y conflicto de cupo (409). Un rechazo debe conservar las plazas.": "In HTTP the method specifies the action and the path identifies the resource. GET reads data and here POST attempts to create a booking. This contract distinguishes creation (201), invalid input (400), a missing resource (404) and a capacity conflict (409). A rejection must preserve availability.",
  "JSON es texto estructurado. Primero comprueba si se puede interpretar. Después valida los campos y sus tipos. En {\"plazas\":null} la clave existe sin valor numérico. En {} falta la clave. En {\"plazas\":0} el tipo es correcto pero la cantidad no cumple la regla. Un error de consola por sí solo no identifica la respuesta HTTP.": "JSON is structured text. First check whether it can be parsed. Then check fields and types. In {\"plazas\":null} the key exists without a numeric value. In {} it is missing. In {\"plazas\":0} the type is correct but the quantity breaks the rule. A console error alone does not identify the HTTP response.",
  "Una prueba de extremo a extremo sigue una tarea desde la acción inicial hasta un efecto comprobable. Define datos de partida, ejecuta la acción una vez y verifica el resultado con una lectura independiente. Aquí puedes verificar el cupo durante la sesión. Para probar persistencia real necesitarías reabrir el sistema sin borrar los datos.": "An end-to-end test follows a task from its first action to a verifiable effect. Define starting data, perform the action once and verify the outcome with a separate read. Here you can check capacity within the session. Testing persistence would require reopening the system without erasing its data.",
  "El archivo de trabajo contiene tus últimas ediciones. git add copia su contenido al área de preparación. git commit registra esa copia en el historial local. git diff compara tu archivo con lo preparado y git diff --cached compara lo preparado con el último commit. El simulador muestra el contenido modificado de un solo archivo y no publica nada.": "The working file contains your latest edits. git add copies its contents to the staging area. git commit records that snapshot in local history. git diff compares your file with the index and git diff --cached compares the index with the last commit. The simulator shows the changed contents of one file and publishes nothing.",
  "Localizar el estado en cliente y servidor, distinguir actualización visual y persistencia.": "Distinguish a screen update from shared state and persistent storage.",
  "¿Dónde vive la información de una web?": "Where does a web app keep its data?",
  "Un navegador representa una copia de información. Una actualización visual puede existir solo en memoria; una recarga pide o recupera otros datos. No deduzcas almacenamiento en servidor únicamente de una recarga: puede ser local.": "The browser displays a copy of the data. A change may exist only in memory. Reloading can retrieve data stored locally, so it cannot prove that the server saved anything.",
  "Una nota aparece en pantalla al guardar. Al recargar sigue allí; en otro dispositivo no. Esto es compatible con almacenamiento local; no demuestra sincronización.": "A saved note survives a reload but is missing on another device. Local storage could explain this. Synchronisation remains unverified.",
  "Diagrama cliente/servidor, dos consultas y una comprobación de persistencia con alcance declarado.": "Draw a client–server diagram, record two queries and state exactly what your persistence check covers.",
  "Distingue lista, detalle y copia visual.": "Distinguish the list, the detail view and the on-screen copy.",
  "Predice el estado tras la acción.": "Predict the state after the action.",
  "No atribuyas un mecanismo de almacenamiento sin evidencia.": "Avoid assumptions about storage without evidence.",
  "Explica la diferencia entre un dato de entrada y un resultado comprobado.": "How does an input differ from a verified outcome?",
  "Servicio de bicicletas simulado. GET /bicis/7 devuelve disponibles=5. Una reserva de 2 debe reducir disponibilidad compartida. El navegador muestra un contador.": "Simulated bike rental. GET /bicis/7 returns disponibles=5. Booking two bikes must reduce shared availability. The browser displays a counter.",
  "Registra tus expectativas antes de observar la ejecución.": "Record your predictions before viewing the run.",
  "Servicio de bicicletas simulado. GET /bicis/7 devuelve disponibles=5. Una reserva de 2 debe reducir disponibilidad compartida. El navegador muestra un contador. Registra tus expectativas antes de observar la ejecución.": "Simulated bike rental. GET /bicis/7 returns disponibles=5. Booking two bikes must reduce shared availability. The browser displays a counter. Record your predictions before viewing the run.",
  "Servicio de bicicletas simulado. GET /bicis/7 devuelve disponibles=5. Una reserva de 2 debe reducir disponibilidad compartida. El navegador muestra un contador.\nRegistra tus expectativas antes de observar la ejecución.": "Simulated bike rental. GET /bicis/7 returns disponibles=5. Booking two bikes must reduce shared availability. The browser displays a counter.\nRecord your predictions before viewing the run.",
  "Disponibles esperadas tras reservar 2": "Expected availability after booking 2",
  "Comprobación independiente": "Independent check",
  "Leer el texto del botón": "Read the button text",
  "Nueva consulta GET del recurso 7": "Run a fresh GET for resource 7",
  "Cambiar color del contador": "Change the counter colour",
  "La pantalla muestra 3; GET /bicis/7 tras recargar devuelve disponibles=5.": "The screen shows 3. After a reload, GET /bicis/7 returns disponibles=5.",
  "Compara contra la regla, incluso si tu predicción inicial era distinta.": "Compare the evidence with the rule even if you predicted something else.",
  "La pantalla muestra 3; GET /bicis/7 tras recargar devuelve disponibles=5. Compara contra la regla, incluso si tu predicción inicial era distinta.": "The screen shows 3. After a reload, GET /bicis/7 returns disponibles=5. Compare the evidence with the rule even if you predicted something else.",
  "La pantalla muestra 3; GET /bicis/7 tras recargar devuelve disponibles=5.\nCompara contra la regla, incluso si tu predicción inicial era distinta.": "The screen shows 3. After a reload, GET /bicis/7 returns disponibles=5.\nCompare the evidence with the rule even if you predicted something else.",
  "¿Cumple la actualización del recurso?": "Does the resource update meet the requirement?",
  "Pasa": "Pass",
  "Falla": "Fail",
  "Conclusión máxima": "Strongest supported conclusion",
  "La pantalla cambió pero la consulta no confirma persistencia": "The screen changed but the query does not confirm persistence",
  "La base de datos se corrompió": "The database is corrupt",
  "Todo el flujo pasó": "The entire flow passed",
  "Nuevo caso: una acción sobre bici 8 con 4 disponibles reserva 1; GET devuelve 3. La otra bici no se ha consultado.": "Bike 8 starts with 4 available. You book 1 and GET returns 3. You have not queried the other bike.",
  "Responde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "Answer without looking at the solution. Your reasoning is saved for human review.",
  "Nuevo caso: una acción sobre bici 8 con 4 disponibles reserva 1; GET devuelve 3. La otra bici no se ha consultado. Responde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "Bike 8 starts with 4 available. You book 1 and GET returns 3. You have not queried the other bike. Answer without looking at the solution. Your reasoning is saved for human review.",
  "Nuevo caso: una acción sobre bici 8 con 4 disponibles reserva 1; GET devuelve 3. La otra bici no se ha consultado.\nResponde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "Bike 8 starts with 4 available. You book 1 and GET returns 3. You have not queried the other bike.\nAnswer without looking at the solution. Your reasoning is saved for human review.",
  "Esperado bici 8": "Expected count for bike 8",
  "¿Qué no sabemos aún?": "What is still unknown?",
  "Que GET de bici 8 devuelve 3": "Whether GET for bike 8 returned 3",
  "Que la reserva era de 1": "Whether the booking was for 1",
  "Si cambió también la bici 7": "Whether bike 7 also changed",
  "Justifica tu decisión o indica el siguiente paso reproducible": "Justify your decision or give the next reproducible step",
  "Una observación visual y una lectura posterior no son la misma evidencia. La primera no prueba estado compartido.": "The screen and a later read provide different evidence. The screen alone cannot prove a shared state change.",
  "Diseñar un localizador accesible estable y contrastarlo ante un cambio de estructura.": "Design an accessible locator and test whether it survives a DOM change.",
  "¿Cómo reconoce una prueba un elemento?": "How does a test identify an element?",
  "El DOM representa elementos; localizadores por rol y nombre expresan intención. No siempre son únicos: acota por región o formulario. Verificar que se encuentra un botón no demuestra que su acción funcionó.": "Role and accessible name describe what an element does. When several elements match, narrow the search to a region or form. Finding a button does not prove that activating it worked.",
  "Dos formularios tienen Guardar. En el formulario Dirección, buscar botón Guardar por rol dentro de esa región evita depender de div:nth-child(2).": "Two forms have a Save button. Locate Save by role in the Address region to avoid depending on div:nth-child(2).",
  "Dos selectores por intención, un cambio de DOM simulado y comprobación del resultado de la acción.": "Provide two intent-based locators, simulate a DOM change and verify the outcome.",
  "Selecciona el elemento sin depender del orden.": "Find the element independently of its position.",
  "Resuelve ambigüedad de nombres.": "Resolve ambiguous names.",
  "Verifica mediante teclado y resultado, no solo el clic.": "Check keyboard access and the result of the action.",
  "¿Qué demuestra una recarga y qué no demuestra?": "What can a reload prove? What remains unknown?",
  "HTML ficticio: <section aria-label=\"Perfil\"><button>Guardar</button></section> y <section aria-label=\"Dirección\"><button>Guardar</button></section>. Debes guardar Dirección.": "Sample HTML: <section aria-label=\"Perfil\"><button>Guardar</button></section> and <section aria-label=\"Dirección\"><button>Guardar</button></section>. Save the address in Dirección.",
  "HTML ficticio: <section aria-label=\"Perfil\"><button>Guardar</button></section> y <section aria-label=\"Dirección\"><button>Guardar</button></section>. Debes guardar Dirección. Registra tus expectativas antes de observar la ejecución.": "Sample HTML: <section aria-label=\"Perfil\"><button>Guardar</button></section> and <section aria-label=\"Dirección\"><button>Guardar</button></section>. Save the address in Dirección. Record your predictions before viewing the run.",
  "HTML ficticio: <section aria-label=\"Perfil\"><button>Guardar</button></section> y <section aria-label=\"Dirección\"><button>Guardar</button></section>. Debes guardar Dirección.\nRegistra tus expectativas antes de observar la ejecución.": "Sample HTML: <section aria-label=\"Perfil\"><button>Guardar</button></section> and <section aria-label=\"Dirección\"><button>Guardar</button></section>. Save the address in Dirección.\nRecord your predictions before viewing the run.",
  "Localizador propuesto": "Proposed locator",
  "El primer botón Guardar": "The first Guardar button",
  "Región Dirección, botón de nombre Guardar": "Region Dirección, button named Guardar",
  "button:nth-child(1)": "button:nth-child(1)",
  "Coincidencias globales de rol botón / Guardar": "Page-wide matches for the button role and name Guardar",
  "Se invierte el orden de las regiones; cierras una edición en Dirección y aparece “Dirección guardada”.": "The regions change order. You finish editing Dirección and see “Dirección guardada”.",
  "Se invierte el orden de las regiones; cierras una edición en Dirección y aparece “Dirección guardada”. Compara contra la regla, incluso si tu predicción inicial era distinta.": "The regions change order. You finish editing Dirección and see “Dirección guardada”. Compare the evidence with the rule even if you predicted something else.",
  "Se invierte el orden de las regiones; cierras una edición en Dirección y aparece “Dirección guardada”.\nCompara contra la regla, incluso si tu predicción inicial era distinta.": "The regions change order. You finish editing Dirección and see “Dirección guardada”.\nCompare the evidence with the rule even if you predicted something else.",
  "Qué localizador resiste la inversión": "Which locator survives the change?",
  "Región Dirección + botón Guardar": "Region Dirección + Guardar button",
  "Primer Guardar": "First Guardar",
  "Índice fijo de sección": "Fixed section index",
  "Mensaje exigido “Dirección guardada”": "Required message “Dirección guardada”",
  "Otro formulario: <button aria-label=\"Eliminar reserva\"><span>×</span></button>. Debes pulsarlo y confirmar que desaparece la reserva 12.": "Another form contains <button aria-label=\"Eliminar reserva\"><span>×</span></button>. Activate it and confirm that booking 12 disappears.",
  "Otro formulario: <button aria-label=\"Eliminar reserva\"><span>×</span></button>. Debes pulsarlo y confirmar que desaparece la reserva 12. Responde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "Another form contains <button aria-label=\"Eliminar reserva\"><span>×</span></button>. Activate it and confirm that booking 12 disappears. Answer without looking at the solution. Your reasoning is saved for human review.",
  "Otro formulario: <button aria-label=\"Eliminar reserva\"><span>×</span></button>. Debes pulsarlo y confirmar que desaparece la reserva 12.\nResponde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "Another form contains <button aria-label=\"Eliminar reserva\"><span>×</span></button>. Activate it and confirm that booking 12 disappears.\nAnswer without looking at the solution. Your reasoning is saved for human review.",
  "Nombre accesible": "Accessible name",
  "×": "×",
  "button": "button",
  "Eliminar reserva": "Eliminar reserva",
  "Aserción posterior": "Post-action assertion",
  "Reserva 12 ya no aparece": "Booking 12 is no longer listed",
  "Existe el botón": "The button exists",
  "Se hizo click": "A click occurred",
  "El nombre accesible expresa finalidad; acotar por región hace único el botón. El mensaje o cambio de estado comprueba el efecto.": "The accessible name expresses intent. Scoping by region makes the match unique. Check the message or state change to verify the effect.",
  "Construir peticiones y separar código HTTP, cuerpo y modificación de estado.": "Build HTTP requests and assess status, response body and state changes separately.",
  "¿Qué viaja en una petición HTTP?": "What does an HTTP request contain?",
  "HTTP tiene método, recurso, cabeceras y cuerpo. En una creación 201 indica éxito comunicado; 400 puede representar entrada inválida y 409 conflicto de estado según el contrato. El estado correcto no prueba por sí solo todos los efectos.": "An HTTP request has a method, a target, headers and an optional body. Here 201 reports creation, 400 indicates invalid input and 409 indicates a conflict. The status alone cannot verify all effects.",
  "POST /turnos con 1 plaza y cupo 1 puede devolver 201; otro POST válido con cupo 0 puede devolver 409. GET comprueba qué ocurrió realmente.": "POST /turnos for one slot with one available can return 201. The next valid request with none available can return 409. Use GET to verify the result.",
  "Tres peticiones con método, ruta, JSON, código esperado y disponibilidad antes/después.": "Record three requests with method, path, JSON, expected status and availability before and after.",
  "Distingue dato inválido de conflicto de cupo.": "Distinguish invalid data from a capacity conflict.",
  "Comprueba el estado después de errores.": "Check state after errors.",
  "Indica que el taller no hace peticiones de red reales.": "Note that this lab makes no real network requests.",
  "¿Qué acción de un botón necesita una comprobación posterior?": "Which button action needs a follow-up check?",
  "API de talleres simulada: capacidad 3. POST /inscripciones recibe {\"plazas\": entero positivo}. Si cabe, 201 y consume plazas; si es inválida, 400; si supera cupo, 409 sin consumir. Cada prueba independiente.": "Simulated workshop API with 3 places. POST /inscripciones requires a positive integer in plazas. A successful booking returns 201 and uses places. Invalid input returns 400. Exceeding capacity returns 409 without using places. Start each test independently.",
  "API de talleres simulada: capacidad 3. POST /inscripciones recibe {\"plazas\": entero positivo}. Si cabe, 201 y consume plazas; si es inválida, 400; si supera cupo, 409 sin consumir. Cada prueba independiente. Registra tus expectativas antes de observar la ejecución.": "Simulated workshop API with 3 places. POST /inscripciones requires a positive integer in plazas. A successful booking returns 201 and uses places. Invalid input returns 400. Exceeding capacity returns 409 without using places. Start each test independently. Record your predictions before viewing the run.",
  "API de talleres simulada: capacidad 3. POST /inscripciones recibe {\"plazas\": entero positivo}. Si cabe, 201 y consume plazas; si es inválida, 400; si supera cupo, 409 sin consumir. Cada prueba independiente.\nRegistra tus expectativas antes de observar la ejecución.": "Simulated workshop API with 3 places. POST /inscripciones requires a positive integer in plazas. A successful booking returns 201 and uses places. Invalid input returns 400. Exceeding capacity returns 409 without using places. Start each test independently.\nRecord your predictions before viewing the run.",
  "Código para plazas=0": "Status for plazas=0",
  "Código para plazas=4": "Status for plazas=4",
  "Código para plazas=2": "Status for plazas=2",
  "Respuesta al solicitar 4: HTTP 409, {\"error\":\"sin cupo\"}; GET /talleres/1 devuelve plazas=2.": "Request for 4 places returns HTTP 409, {\"error\":\"sin cupo\"}. GET /talleres/1 returns plazas=2.",
  "Respuesta al solicitar 4: HTTP 409, {\"error\":\"sin cupo\"}; GET /talleres/1 devuelve plazas=2. Compara contra la regla, incluso si tu predicción inicial era distinta.": "Request for 4 places returns HTTP 409, {\"error\":\"sin cupo\"}. GET /talleres/1 returns plazas=2. Compare the evidence with the rule even if you predicted something else.",
  "Respuesta al solicitar 4: HTTP 409, {\"error\":\"sin cupo\"}; GET /talleres/1 devuelve plazas=2.\nCompara contra la regla, incluso si tu predicción inicial era distinta.": "Request for 4 places returns HTTP 409, {\"error\":\"sin cupo\"}. GET /talleres/1 returns plazas=2.\nCompare the evidence with the rule even if you predicted something else.",
  "Código de conflicto": "Conflict status",
  "Integridad de disponibilidad": "Availability preserved",
  "Nueva capacidad 1. POST con 1, luego POST con 1 sin reiniciar.": "Start with one place. POST for one, then POST for one again without resetting.",
  "Nueva capacidad 1. POST con 1, luego POST con 1 sin reiniciar. Responde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "Start with one place. POST for one, then POST for one again without resetting. Answer without looking at the solution. Your reasoning is saved for human review.",
  "Nueva capacidad 1. POST con 1, luego POST con 1 sin reiniciar.\nResponde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "Start with one place. POST for one, then POST for one again without resetting.\nAnswer without looking at the solution. Your reasoning is saved for human review.",
  "Código primera petición": "First request status",
  "Código segunda petición": "Second request status",
  "Cupo final esperado": "Expected final availability",
  "La entrada cero es inválida; cuatro es válida pero excede el cupo. En el rechazo de cuatro, deberían conservarse tres plazas.": "Zero is invalid. Four is a valid quantity but exceeds capacity. Rejecting that request should leave all three places available.",
  "Validar estructura y tipos de JSON y distinguir nulo de ausencia.": "Validate JSON structure and types and distinguish null from a missing field.",
  "¿Cómo se interpreta un documento JSON?": "How do you interpret a JSON document?",
  "Un JSON bien formado no garantiza cumplir el contrato. Un número, una cadena numérica y null son tipos distintos. La ausencia de una propiedad es otra condición; interesa comprobar respuesta e integridad tras cada dato inválido.": "Well-formed JSON can still break a contract. A number, a numeric string and null are distinct. A missing property is another case. Check both the response and data integrity after each invalid request.",
  "Contrato {\"cantidad\": entero positivo}. {\"cantidad\":\"2\"} es JSON válido pero incumple tipo; {\"cantidad\":null} no aporta un número y {} no contiene el campo.": "The contract requires a positive integer in cantidad. {\"cantidad\":\"2\"} is valid JSON but has the wrong type. {\"cantidad\":null} supplies no number and {} omits the field.",
  "Tabla de JSON válido/inválido sintáctico, válido/inválido de contrato, código y estado antes/después.": "Build a table with JSON syntax validity, contract validity, status and state before and after each request.",
  "Distingue sintaxis de esquema.": "Distinguish syntax from schema.",
  "Incluye ausente, null y tipo de dato.": "Include a missing field, null and a wrong type.",
  "Comprueba que rechazar no altera el estado.": "Verify that rejection leaves state unchanged.",
  "Recupera la diferencia entre número 0 y cadena \"0\".": "How does the number 0 differ from the string \"0\"?",
  "PATCH /inventario requiere {\"unidades\": entero >= 0}; una entrada válida devuelve 200 y actualiza; null, ausencia y texto devuelven 400. Almacén inicial: 6 unidades. Cada caso empieza de nuevo.": "PATCH /inventario requires an integer >= 0 in unidades. A valid input returns 200 and updates stock. Null, missing and text values return 400. Start each case with 6 units.",
  "PATCH /inventario requiere {\"unidades\": entero >= 0}; una entrada válida devuelve 200 y actualiza; null, ausencia y texto devuelven 400. Almacén inicial: 6 unidades. Cada caso empieza de nuevo. Registra tus expectativas antes de observar la ejecución.": "PATCH /inventario requires an integer >= 0 in unidades. A valid input returns 200 and updates stock. Null, missing and text values return 400. Start each case with 6 units. Record your predictions before viewing the run.",
  "PATCH /inventario requiere {\"unidades\": entero >= 0}; una entrada válida devuelve 200 y actualiza; null, ausencia y texto devuelven 400. Almacén inicial: 6 unidades. Cada caso empieza de nuevo.\nRegistra tus expectativas antes de observar la ejecución.": "PATCH /inventario requires an integer >= 0 in unidades. A valid input returns 200 and updates stock. Null, missing and text values return 400. Start each case with 6 units.\nRecord your predictions before viewing the run.",
  "Código {\"unidades\":\"0\"}": "Status for {\"unidades\":\"0\"}",
  "Código {}": "Status for {}",
  "Código {\"unidades\":0}": "Status for {\"unidades\":0}",
  "PATCH con {\"unidades\":null} devuelve 400; consulta posterior devuelve unidades=0.": "PATCH with {\"unidades\":null} returns 400. A subsequent query returns unidades=0.",
  "PATCH con {\"unidades\":null} devuelve 400; consulta posterior devuelve unidades=0. Compara contra la regla, incluso si tu predicción inicial era distinta.": "PATCH with {\"unidades\":null} returns 400. A subsequent query returns unidades=0. Compare the evidence with the rule even if you predicted something else.",
  "PATCH con {\"unidades\":null} devuelve 400; consulta posterior devuelve unidades=0.\nCompara contra la regla, incluso si tu predicción inicial era distinta.": "PATCH with {\"unidades\":null} returns 400. A subsequent query returns unidades=0.\nCompare the evidence with the rule even if you predicted something else.",
  "Rechazo de null": "Rejection of null",
  "Conservación del inventario": "Inventory preserved",
  "Contrato equivalente para {\"aforo\": entero >= 0}, estado 9. Envías {\"aforo\":-1} y luego consultas.": "The same contract requires an integer >= 0 in aforo. Start at 9. Send {\"aforo\":-1} and read the value again.",
  "Contrato equivalente para {\"aforo\": entero >= 0}, estado 9. Envías {\"aforo\":-1} y luego consultas. Responde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "The same contract requires an integer >= 0 in aforo. Start at 9. Send {\"aforo\":-1} and read the value again. Answer without looking at the solution. Your reasoning is saved for human review.",
  "Contrato equivalente para {\"aforo\": entero >= 0}, estado 9. Envías {\"aforo\":-1} y luego consultas.\nResponde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "The same contract requires an integer >= 0 in aforo. Start at 9. Send {\"aforo\":-1} and read the value again.\nAnswer without looking at the solution. Your reasoning is saved for human review.",
  "Código esperado": "Expected status",
  "Aforo que debe conservarse": "Capacity that should be preserved",
  "Cero es un entero válido; texto, ausencia, null y negativos no son lo mismo. Un error debe dejar el estado de referencia intacto.": "Zero is a valid integer. Text, absence, null and negative numbers are distinct cases. An error must preserve the initial state.",
  "Construir una prueba E2E y auditar aserciones de cuerpo, estado y persistencia propuestas por IA.": "Design an end-to-end test and audit AI-generated assertions about the body, state and persistence.",
  "¿Qué cubre una prueba de extremo a extremo?": "What does an end-to-end test cover?",
  "Una prueba de extremo a extremo sigue el objetivo del usuario. Aserciones independientes de la interfaz y del estado contractual detectan un mensaje de éxito engañoso. No usar E2E para reemplazar todas las pruebas unitarias.": "An end-to-end test follows a user goal. Separate assertions about the interface and the underlying state can expose a misleading success message. Keep unit tests for individual components.",
  "Se confirma una reserva, pero al volver a Mis reservas aparece duplicada. La prueba que solo comprueba el mensaje no detecta la duplicación.": "A confirmation appears but My bookings lists the booking twice. Checking the message alone misses the duplicate.",
  "Recorrido E2E con precondiciones, petición, estado, prueba de persistencia y resultado final.": "Document an end-to-end flow with preconditions, request, state, persistence check and final result.",
  "Incluye resultado funcional además del código HTTP.": "Check the business outcome as well as the HTTP status.",
  "Comprueba el estado posterior con otra lectura.": "Use a fresh read to verify the resulting state.",
  "No confunde éxito parcial con contrato completo.": "Distinguish partial success from full compliance.",
  "¿Basta un código HTTP 201 para aprobar una reserva? ¿Qué falta?": "Is HTTP 201 sufficient to approve a booking? What else do you need?",
  "En la API ficticia de reservas, hay 4 plazas libres y ninguna reserva. POST /reservas con 1 plaza debe devolver 201, un identificador de reserva y descontar una plaza. La reserva debe existir una sola vez. Un asistente propone: “Enviar petición y comprobar status === 201”. ¿Qué puede concluirse?": "A simulated API starts with 4 free seats and no bookings. POST /reservas for 1 seat must return 201 and a booking ID, reduce availability by one and create exactly one booking. An assistant suggests sending the request and checking status === 201. What can this establish?",
  "Alcance de la prueba": "Scope of the test",
  "Demuestra todo el contrato": "It proves the entire contract",
  "Solo demuestra el código de respuesta; no la persistencia ni el contenido": "It checks only the status, leaving persistence and contents unverified",
  "Demuestra que la reserva nunca se duplica": "It proves bookings are never duplicated",
  "Elige la comprobación específica que falta en cada capa; aún no se muestra el resultado del servicio.": "Choose the missing check for each layer before the service result is revealed.",
  "Respuesta JSON": "JSON response",
  "Comprobar identificador de reserva válido": "Check for a valid booking ID",
  "Comprobar el color del botón": "Check the button colour",
  "Repetir status 201": "Check status 201 again",
  "Estado después de la petición": "State after the request",
  "Comprobar 3 plazas libres": "Verify that 3 seats remain",
  "Comprobar que hay 4 plazas libres": "Verify that 4 seats remain",
  "Comprobar que el mensaje es largo": "Check that the message is long",
  "Persistencia": "Persistence",
  "Consultar reservas y comprobar exactamente una nueva con el identificador": "Query bookings and verify exactly one new entry with that ID",
  "Volver a enviar sin comparar": "Send the request again without comparing",
  "Aceptar cualquier número de reservas": "Accept any number of bookings",
  "Simulación de la ejecución: HTTP 201 · JSON {id: 42, plazas: 1} · consulta posterior: 4 plazas libres, dos reservas con id 42. Evalúa cada evidencia y decide.": "Simulated run: HTTP 201 · JSON {\"id\":42,\"plazas\":1} · later query: 4 free seats and two bookings with id 42. Assess the evidence and decide.",
  "Plazas libres": "Free seats",
  "Decisión": "Decision",
  "Validar porque 201 es correcto": "Approve because 201 is correct",
  "Registrar fallos de estado y duplicación, no aprobar esta prueba de negocio": "Report the state and duplication defects and fail this business test",
  "Ignorar la evidencia": "Ignore the evidence",
  "Documentar versión, reproducibilidad y diferencia entre cambios preparados y registrados.": "Document a reproducible version and distinguish staged changes from committed ones.",
  "¿Por qué importa la versión de una prueba?": "Why does a test version matter?",
  "Git distingue directorio de trabajo, área de preparación y commits. Un identificador de commit fija una versión de los archivos; un README explica cómo reproducir un resultado. No confundas git add con crear un commit o publicar.": "Git distinguishes the working tree, staging area and commit history. A commit ID identifies a snapshot. A README explains how to reproduce a result. Staging, committing and publishing are separate operations.",
  "README modificado, git add README.md prepara la modificación. Git commit registra la instantánea preparada. Otra persona necesita el SHA y los pasos para reproducir una prueba.": "After editing README.md, git add README.md stages its contents. A commit records the staged snapshot. A reviewer needs the SHA and test steps to reproduce your result.",
  "README de la API simulada con tres casos, versiones y pasos; registra cambios en simulador Git o entorno autorizado.": "Document three representative API cases, versions and steps in a README. Record the changes in the Git simulator or an authorised environment.",
  "Identifica versión y datos iniciales.": "Identify the version and initial data.",
  "Distingue añadir, commit y push.": "Distinguish add, commit and push.",
  "Documenta comandos reproducibles sin credenciales.": "Provide reproducible commands without credentials.",
  "Si cambia el código de una prueba, ¿cómo reproducirías el resultado de ayer?": "If a test changes, how would you reproduce yesterday’s result?",
  "Proyecto ficticio: HEAD h1 contiene README y test. Editas test.js y README.md. Ejecutas git add test.js. Todavía no ejecutaste commit.": "In a simulated project, HEAD points to h1 with a README and a test. You edit test.js and README.md and run git add test.js. You have not committed yet.",
  "Proyecto ficticio: HEAD h1 contiene README y test. Editas test.js y README.md. Ejecutas git add test.js. Todavía no ejecutaste commit. Registra tus expectativas antes de observar la ejecución.": "In a simulated project, HEAD points to h1 with a README and a test. You edit test.js and README.md and run git add test.js. You have not committed yet. Record your predictions before viewing the run.",
  "Proyecto ficticio: HEAD h1 contiene README y test. Editas test.js y README.md. Ejecutas git add test.js. Todavía no ejecutaste commit.\nRegistra tus expectativas antes de observar la ejecución.": "In a simulated project, HEAD points to h1 with a README and a test. You edit test.js and README.md and run git add test.js. You have not committed yet.\nRecord your predictions before viewing the run.",
  "Qué archivo queda preparado": "Which file is staged?",
  "README.md": "README.md",
  "Ambos": "Both",
  "test.js": "test.js",
  "HEAD ahora": "Current HEAD",
  "h1": "h1",
  "h2": "h2",
  "Desconocido por haber hecho add": "Unknown after running add",
  "Simulación: git commit crea h2 con test.js modificado. git status muestra README.md modificado sin preparar.": "Simulated commit h2 includes the modified test.js. git status shows unstaged changes in README.md.",
  "Simulación: git commit crea h2 con test.js modificado. git status muestra README.md modificado sin preparar. Compara contra la regla, incluso si tu predicción inicial era distinta.": "Simulated commit h2 includes the modified test.js. git status shows unstaged changes in README.md. Compare the evidence with the rule even if you predicted something else.",
  "Simulación: git commit crea h2 con test.js modificado. git status muestra README.md modificado sin preparar.\nCompara contra la regla, incluso si tu predicción inicial era distinta.": "Simulated commit h2 includes the modified test.js. git status shows unstaged changes in README.md.\nCompare the evidence with the rule even if you predicted something else.",
  "Qué archivo queda fuera de h2": "Which change is missing from h2?",
  "La modificación de test.js": "The test.js change",
  "La modificación de README.md": "The README.md change",
  "Ninguno": "Neither",
  "Qué identifica una evidencia reproducible": "What makes the evidence reproducible?",
  "Última versión": "The latest version",
  "El nombre del navegador": "The browser name",
  "SHA h2 y pasos exactos": "SHA h2 and exact steps",
  "Nuevo caso: editas contrato.json, haces git add contrato.json y no haces git push. ¿Qué operación registra la versión local? ¿Está publicada?": "You edit contrato.json and run git add contrato.json without running git push. Which operation records the local version? Has it been published?",
  "Nuevo caso: editas contrato.json, haces git add contrato.json y no haces git push. ¿Qué operación registra la versión local? ¿Está publicada? Responde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "You edit contrato.json and run git add contrato.json without running git push. Which operation records the local version? Has it been published? Answer without looking at the solution. Your reasoning is saved for human review.",
  "Nuevo caso: editas contrato.json, haces git add contrato.json y no haces git push. ¿Qué operación registra la versión local? ¿Está publicada?\nResponde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "You edit contrato.json and run git add contrato.json without running git push. Which operation records the local version? Has it been published?\nAnswer without looking at the solution. Your reasoning is saved for human review.",
  "Operación para registrar": "Operation that records the version",
  "git commit": "git commit",
  "git status": "git status",
  "git add otra vez": "Run git add again",
  "Publicación remota": "Remote publication",
  "Sí, por add": "Yes, because of add",
  "No demostrada": "Not demonstrated",
  "Sí, por editar": "Yes, because of the edit",
  "Preparar no registra, y registrar localmente no publica. El SHA y estado de los archivos deben acompañar la evidencia.": "Staging does not commit changes. A local commit does not publish them. Include the SHA and file status with your evidence.",
  "Práctica adicional · Integridad tras un rechazo": "Extra practice · Data integrity after rejection",
  "HTTP 400 · ¿Se conservaron los datos?": "HTTP 400 · Was the data preserved?",
  "La API rechaza cada solicitud con un 400. El contrato exige que ningún campo cambie. Compara el registro inicial con una consulta posterior.": "The API rejects each request with 400. No field may change. Compare the original record with a later read.",
  "Caso 1 · Plazas": "Case 1 · Seats",
  "Reservar −2 plazas → HTTP 400": "Book −2 seats → HTTP 400",
  "Libres: 8": "Available: 8",
  "Libres: 10": "Available: 10",
  "Se conservan": "Unchanged",
  "Hay un cambio": "Changed",
  "Integridad de datos": "Data integrity",
  "El 201 y el identificador son evidencia parcial. El cupo debía bajar de 4 a 3 y debe existir una sola reserva nueva.": "The 201 and ID are partial evidence. Availability should drop from 4 to 3 and exactly one new booking should exist.",
  "Una prueba generada por IA que solo verifica el estado HTTP habría pasado aunque dos obligaciones del contrato fallaron.": "An AI-generated status-only test would pass despite two contract violations."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "18 clases · 3 semanas · 36 horas de estudio": "18 lessons · 3 weeks · 36 hours of study",
  "Has completado las 18 clases": "You’ve completed all 18 lessons",
  "Revisa tus decisiones y descarga un dosier desde la última clase de cada semana.": "Review your decisions and download a report from the last lesson of each week.",
  "03 · Investiga una aplicación web": "03 · Investigate a web application",
  "Comprueba una reserva desde el navegador hasta el servidor y documenta 15 casos de prueba.": "Trace a booking from browser to server and document 15 test cases.",
  "API y SQL": "APIs and SQL",
  "Pruebas web y HTTP": "Web testing and HTTP",
  "Andén · Web y HTTP": "Platform · Web and HTTP",
  "Detective web": "Web detective",
  "Cliente, servidor y estado": "Client, server and state",
  "Prueba de extremo a extremo": "End-to-end testing",
  "JSON y errores": "JSON and error analysis",
  "Ver viaje": "View trip",
  "README preparado.": "README staged.",
  "Sin cambios pendientes": "No pending changes",
  "Prepara los cambios con git add antes de registrar una versión.": "Stage changes with git add before committing.",
  "Escribe primero el README.": "Write the README first.",
  "Commit simulado · README.md": "Simulated commit · README.md",
  "Simulador Git local. Compara el archivo con la versión preparada, registra los cambios y comprueba qué quedó fuera.": "Local Git simulator. Compare your file with the staged version, commit the changes and check what was left out.",
  "Semana 3": "Week 3",
  "GET /viajes": "GET /viajes",
  "GET /viajes/7": "GET /viajes/7",
  "GET /viajes/99": "GET /viajes/99",
  "POST /reservas": "POST /reservas",
  "POST · plazas = \"1\"": "POST · plazas = \"1\"",
  "POST · plazas = 1": "POST · plazas = 1",
  "API simulada, sin red. Hay dos plazas iniciales. GET lee datos. POST /reservas recibe JSON con plazas como entero positivo. Las peticiones inválidas no deben modificar el inventario.": "This local API simulation starts with two seats. GET reads data. POST /reservas expects JSON with a positive integer in plazas. Invalid requests must leave availability unchanged.",
  "Girona → Barcelona · Viaje 7": "Girona → Barcelona · Trip 7",
  "¿En qué se diferencian lista y detalle?": "How do the list and detail responses differ?",
  "Origen, destino y plazas": "Origin, destination and seats",
  "Inspecciona el botón del viaje": "Inspect the trip button",
  "Rol y nombre accesible": "Role and accessible name",
  "Resultado al actuar con el teclado": "Result of keyboard activation",
  "Construye tres peticiones": "Build three requests",
  "Respuesta con una plaza": "Response for one seat",
  "Respuesta con cero": "Response for zero seats",
  "Respuesta con tres tras reiniciar": "Response for three seats after a reset",
  "Qué cambia entre los dos JSON": "How the two JSON payloads differ",
  "Estado antes y después del rechazo": "State before and after rejection",
  "Agota el último billete": "Book the last available seats",
  "Secuencia de peticiones": "Request sequence",
  "Qué aserción detectaría una sobreventa": "Which assertion would detect overbooking?",
  "Preparar entrega": "Prepare submission",
  "Completa los campos de la actividad. Si falta evidencia, indica qué queda pendiente.": "Fill in the activity fields. If evidence is missing, indicate what remains to be checked.",
  "Borrador para autoevaluar. Copia la evidencia al cuaderno para conservarlo.": "Draft for self-assessment. Copy the evidence to your notebook to keep it.",
  "Prueba reiniciada.": "Test reset.",
  "— Nueva prueba —": "— New test —",
  "Día 4 · JSON y errores": "Day 4 · JSON and error analysis",
  "Día 5 · Prueba de extremo a extremo": "Day 5 · End-to-end testing",
  "Caso 2 · Etiqueta": "Case 2 · Label",
  "Caso 3 · Borrador": "Case 3 · Draft",
  "Caso 4 · Equipo": "Case 4 · Team",
  "Caso 5 · Saldo": "Case 5 · Balance",
  "Caso 6 · Turnos": "Case 6 · Shifts",
  "Guardar un título vacío → HTTP 400": "Save an empty title → HTTP 400",
  "Cambiar a una fecha imposible → HTTP 400": "Set an impossible date → HTTP 400",
  "Añadir un alias duplicado → HTTP 400": "Add a duplicate alias → HTTP 400",
  "Canjear 90 puntos sin saldo suficiente → HTTP 400": "Redeem 90 points with insufficient balance → HTTP 400",
  "Asignar un turno sin hora → HTTP 400": "Assign a shift without a start time → HTTP 400",
  "Título: Norte": "Title: Norte",
  "Versión: 3": "Version: 3",
  "Versión: 4": "Version: 4",
  "Ana y Leo": "Ana and Leo",
  "Puntos: 40": "Points: 40",
  "A: Luz · B: Sol": "A: Luz · B: Sol",
  "A: Luz · B: Luz": "A: Luz · B: Luz",
  "La resta de una cantidad negativa aumentó las plazas. El rechazo debía dejar 8.": "Subtracting a negative number increased availability. Rejection should have left 8 seats.",
  "Se conservó el título original. El campo vacío no se guardó.": "The original title was preserved. The empty field was not saved.",
  "Aunque la fecha no aparezca, la versión avanzó. También hay que revisar los metadatos.": "The date is absent but the version increased. Check metadata too.",
  "Siguen las mismas dos personas y no hay duplicados.": "The same two people remain, with no duplicates.",
  "No hubo descuento parcial. Los 40 puntos siguen disponibles.": "No partial deduction occurred. All 40 points remain available.",
  "Hay dos turnos en ambos casos, pero B cambió de persona. Contar filas no basta.": "Both lists have two shifts, but B changed hands. Counting rows alone misses this change.",
  "Una aplicación web incluye un cliente que muestra una interfaz y, habitualmente, un servidor que responde a peticiones. El navegador puede almacenar datos propios, por ejemplo en localStorage. Un servidor puede usar una base de datos para compartir datos entre dispositivos.": "A web app usually combines a browser interface with a server that responds to requests. The browser may store data in localStorage. The server may use a database to share data across devices.",
  "Que un botón muestre «Guardado» no basta para verificar persistencia. Es útil recargar, volver a consultar el dato y, si el requisito lo exige, probar en otro dispositivo o sesión. La prueba exacta depende de dónde deba almacenarse.": "A Saved message alone cannot establish persistence. Reload, query the data again and, if required, test another device or session. Choose the check based on the storage requirement.",
  "El cliente es la aplicación que usa la persona, por ejemplo el navegador. El servidor recibe solicitudes y puede guardar datos compartidos. El estado es la información que describe el sistema en un momento dado.": "The client is the app a person uses, such as a browser. The server handles requests and may store shared data. State describes the system at a particular moment.",
  "El cliente envía peticiones; el servidor conserva el estado. Una respuesta exitosa a una lectura no confirma una escritura.": "The client sends requests. A successful read does not prove that a write succeeded.",
  "GET recupera una representación.": "GET retrieves a representation of a resource.",
  "HTML describe documentos y sus elementos. El DOM es la representación en memoria que permite que JavaScript lea o modifique la estructura. CSS define la presentación. Un botón que parece desactivado por ser gris puede seguir aceptando clics.": "HTML defines a document and its elements. JavaScript uses the DOM to read or change the structure. CSS controls appearance. A grey button can look disabled while still accepting clicks.",
  "Un formulario debería tener etiquetas asociadas a sus campos. El nombre accesible de un botón permite localizarlo de forma similar a como lo percibe una persona con lector de pantalla. Es más estable que elegir selectores por color o posición.": "Associate labels with form fields. An accessible name helps both screen reader users and tests identify a button. It is usually more stable than colour or position.",
  "HTML describe la estructura y el significado de una página. El navegador la representa como un árbol de elementos, el DOM. Un localizador expresa cómo encontrar uno de esos elementos.": "HTML defines structure and meaning. The browser represents elements in a tree called the DOM. A locator describes how to find an element in that tree.",
  "El nombre accesible de un botón permite buscarlo por su función y texto. Una clase de estilo puede cambiar con el diseño.": "Find a button by its role and accessible name. Styling classes can change with the design.",
  "La intención de Ver viaje se conserva aunque cambie el color.": "A colour change does not change the purpose of View trip.",
  "HTTP intercambia solicitudes y respuestas. Una solicitud incluye método y ruta, entre otros elementos. GET se utiliza para recuperar recursos. POST puede crear un recurso o enviar una operación. La respuesta incluye un código de estado y, a menudo, datos.": "HTTP uses requests and responses. A request includes a method and path. GET retrieves resources. POST can create a resource or trigger an operation. Responses include a status code and often data.",
  "Un código de éxito no demuestra que el contenido sea correcto. Comprueba tanto el estado como los datos, los cambios esperados y su efecto en la interfaz.": "A success status does not guarantee correct content. Check the returned data, expected changes and visible effects.",
  "HTTP organiza la comunicación en peticiones y respuestas. El método expresa la operación, la dirección identifica el recurso, las cabeceras aportan contexto y el cuerpo puede transportar datos.": "The method specifies the operation, the target identifies the resource, headers supply context and the body can carry data.",
  "El método indica la acción, la ruta identifica el recurso y el estado resume el resultado. Un 201 indica creación.": "The method identifies the action, the path identifies the resource and the status summarises the outcome. A 201 reports creation.",
  "En este contrato 201 incluye el identificador de reserva.": "This contract requires a booking ID in the 201 response.",
  "JSON es un formato de intercambio de datos basado en texto. Los nombres de las propiedades y las cadenas usan comillas dobles. Puede representar números, booleanos, null, objetos y arrays. JSON válido no garantiza que contenga los campos requeridos.": "JSON uses double quotes around property names and strings. It supports numbers, booleans, null, objects and arrays. Valid JSON can still lack required fields.",
  "En un ordenador, la consola del navegador muestra mensajes de JavaScript y la pestaña Network permite examinar solicitudes y respuestas. Una respuesta 404 no es lo mismo que un TypeError al ejecutar código.": "The browser console shows JavaScript messages. The Network tab shows requests and responses. A 404 response differs from a TypeError raised while running code.",
  "JSON es un formato de texto para intercambiar datos. Los objetos usan pares de clave y valor, los arrays ordenan elementos y los valores pueden incluir números, cadenas, booleanos y null.": "JSON objects contain key–value pairs. Arrays preserve element order. Values can include numbers, strings, booleans and null.",
  "En JSON el número 1 y el texto \"1\" tienen tipos distintos. Un error debe dejar intactos los datos.": "In JSON, 1 and \"1\" have different types. An error must leave the data intact.",
  "El contrato rechaza texto, incluso si contiene cifras.": "The contract rejects strings even when they contain digits.",
  "Un agente de IA puede ejecutar el flujo, pero el test reproducible debe contener acciones y aserciones. Una aserción comprueba una condición concreta del sistema.": "An AI agent can run a flow. A reproducible test must specify actions and assertions. Each assertion checks a concrete condition.",
  "HTML describe contenido, CSS su apariencia y JavaScript modifica el DOM. HTTP permite al cliente y al servidor intercambiar solicitudes y respuestas. Git conserva un historial verificable.": "HTML defines content, CSS sets its appearance and JavaScript changes the DOM. HTTP connects client and server. Git keeps a verifiable history.",
  "Un código HTTP correcto no demuestra que la operación haya cumplido todas sus obligaciones. Una prueba de negocio contrasta contenido de la respuesta, estado posterior y persistencia. Cuando una IA propone una prueba, vuelve al contrato y añade verificaciones específicas antes de aceptar su resultado.": "A business test checks the response body, resulting state and persistence. Compare an AI-generated test with the contract and add missing assertions before trusting the result.",
  "Una prueba de extremo a extremo sigue una tarea completa desde la perspectiva del usuario y verifica su resultado. Puede atravesar la interfaz, el servidor y el almacenamiento.": "An end-to-end test follows a complete user task and checks its outcome across the interface, server and storage layers.",
  "Una prueba completa une las acciones y verifica el efecto final con otra lectura. El estado inicial tiene que ser reproducible.": "Start from reproducible conditions, perform the actions and verify the final effect with a fresh read.",
  "Un conflicto no descuenta plazas.": "A conflict must not reduce the available seat count.",
  "Git conserva instantáneas de archivos. git status muestra el estado, git diff permite examinar cambios, git add prepara archivos para el siguiente commit y git commit crea una instantánea identificable. Una rama facilita trabajar en cambios separados.": "Git stores snapshots. Use git status to inspect the working tree, git diff to review unstaged changes, git add to stage files and git commit to record a snapshot. Branches keep changes separate.",
  "Cuando dispongas de ordenador, practica en una carpeta nueva. Desde el móvil puedes documentar qué archivos cambiarías y por qué. No hace falta modificar tu rama principal para aprender.": "On a computer, practise in a new folder. On mobile, document which files you would change and why. Leave the main branch untouched.",
  "Git conserva un historial de cambios. Un commit identifica una versión concreta de los archivos y una rama permite desarrollar cambios por separado. El historial conecta decisiones con resultados.": "A commit identifies a version of the files. A branch lets you develop changes separately. The history connects decisions to outcomes.",
  "Un commit agrupa cambios revisables. git diff muestra diferencias sin preparar, git add prepara y git commit crea un punto de historial.": "A commit groups changes for review. git diff shows unstaged edits, git add stages changes and git commit records them.",
  "Preparar selecciona el contenido que entrará en el siguiente commit.": "Staging selects the content to include in the next commit."
}))map.set(key,value);
 const log=line=>{
  if(line==='Esperado | Obtenido')return 'Expected | Actual';
  if(/^\d+\/\d+ · (Primer fallo|Todos los casos pasan)/.test(line))return line
   .replace('Primer fallo · Caso','First mismatch · Case').replace('Todos los casos pasan.','All cases pass.')
   .replace('Coinciden las cifras, pero recibes texto en vez de un número.','The digits match, but the result is a string instead of a number.')
   .replace('Tipo incorrecto.','Wrong type.').replace('Valor incorrecto.','Wrong value.').replace('Error de ejecución.','Runtime error.');
  return line.replace(/^(PASA|FALLA) · Caso (\d+) · /,(_,state,n)=>(state==='PASA'?'PASS':'FAIL')+' · Case '+n+' · ').replace(/^(PASS|FAIL)( · Case \d+ · )esperado (.*?) · obtenido /,'$1$2expected $3 · actual ');
 };
 map.set('Predicción','Prediction');
 map.set('sin predicción','no prediction');
 for(const [key,value] of Object.entries({
  "18 clases · 3 semanas · 36 horas de estudio": "18 lessons · 3 weeks · 36 hours of study",
  "Has completado las 18 clases": "You’ve completed all 18 lessons",
  "Revisa tus decisiones y descarga un dosier desde la última clase de cada semana.": "Review your decisions and download a report from the last lesson of each week.",
  "03 · Investiga una aplicación web": "03 · Investigate a web application",
  "Comprueba una reserva desde el navegador hasta el servidor y documenta 15 casos de prueba.": "Trace a booking from browser to server and document 15 test cases.",
  "API y SQL": "APIs and SQL",
  "Pruebas web y HTTP": "Web testing and HTTP",
  "Andén · Web y HTTP": "Platform · Web and HTTP",
  "Detective web": "Web detective",
  "Cliente, servidor y estado": "Client, server and state",
  "Prueba de extremo a extremo": "End-to-end testing",
  "JSON y errores": "JSON and error analysis",
  "Ver viaje": "View trip",
  "README preparado.": "README staged.",
  "Sin cambios pendientes": "No pending changes",
  "Prepara los cambios con git add antes de registrar una versión.": "Stage changes with git add before committing.",
  "Escribe primero el README.": "Write the README first.",
  "Commit simulado · README.md": "Simulated commit · README.md",
  "Simulador Git local. Compara el archivo con la versión preparada, registra los cambios y comprueba qué quedó fuera.": "Local Git simulator. Compare your file with the staged version, commit the changes and check what was left out.",
  "Día 1 · Cliente, servidor y estado": "Day 1 · Client, server and state",
  "Completar y pasar a la semana 3 →": "Complete and move to week 3 →",
  "Ir a la semana 3 →": "Go to week 3 →",
  "Registro nuevo · Un agente pulsa «Archivar» y ve «Hecho». Afirma que el archivo seguirá disponible mañana. ¿Qué acredita el registro?": "New log · An agent selects Archive and sees Done. The agent claims the file will still be available tomorrow. What does the log establish?",
  "La confirmación visible": "The on-screen confirmation",
  "La conservación hasta mañana": "Retention until tomorrow",
  "El borrado del archivo": "Deletion of the file",
  "Correcto. Guarda el identificador y consulta el archivo mañana para comprobar la duración.": "Correct. Save the ID and check the file tomorrow to verify retention.",
  "Falta una lectura posterior. El mensaje solo acredita la confirmación visible.": "A later read is missing. The message only establishes the visible confirmation."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "Un rechazo reduce el aforo disponible.": "A rejected payment reduces available capacity.",
  "Se cobra menos antes del umbral de grupo.": "The group discount starts too early.",
  "Se aplica una tarifa infantil a un adulto de 12 años.": "A 12-year-old is charged the child fare.",
  "Una compra supera el límite por operación.": "One purchase exceeds the transaction limit.",
  "Dos clientes reciben la misma butaca.": "Two customers get the same seat.",
  "Vender A1 dos veces. La segunda venta debe fallar.": "Sell A1 twice. The second sale must fail.",
  "Rechazar el pago y verificar que A1 sigue libre.": "Reject payment and verify A1 remains free.",
  "Aceptar ocho entradas y rechazar nueve sin ocupar plazas.": "Accept eight tickets and reject nine without occupying seats.",
  "Cobrar 6 € a los 11 años y 9 € a los 12.": "Charge €6 at age 11 and €9 at age 12.",
  "Cuatro adultos pagan 36 € y cinco pagan 40,50 €.": "Four adults pay €36 and five pay €40.50.",
  "Prometida para mañana": "Promised for tomorrow",
  "Verificada en la versión actual": "Verified in the current build",
  "Bloquear la venta": "Block ticket sales",
  "Abrir la venta con supervisión manual": "Open sales with manual oversight",
  "Mostrar solo horarios sin vender": "Show times only, with sales disabled",
  "La fecha garantiza la corrección.": "The deadline guarantees a fix.",
  "Queda riesgo al reactivar ventas. Repetir ambos casos y detener la venta si reaparece un fallo.": "Risk remains when sales resume. Rerun both cases and stop sales if either fails again.",
  "El aviso a clientes elimina los fallos.": "A customer notice removes the defects.",
  "Consecuencia observada": "Observed impact",
  "Prueba y resultado exigido para reabrir": "Test and required result before reopening",
  "Estado de la corrección de venta": "Status of the sales fix",
  "Consignas · R17 deja cero plazas libres tras cancelar la única reserva. R21 abre las puertas 2 y 3 con el PIN de la 2. Operaciones promete liberar plazas mañana. Cancelar debe devolver la plaza y cada PIN debe abrir solo su puerta.": "Lockers · R17 leaves zero spaces after the only booking is cancelled. In R21 the PIN for door 2 opens doors 2 and 3. Operations promises to free spaces tomorrow. Cancellation must restore availability and each PIN must open only its own door.",
  "R17 · Resultado exigido": "R17 · Required result",
  "Se envía un correo.": "An email is sent.",
  "Una plaza libre tras cancelar.": "One free space after cancellation.",
  "Cero plazas libres tras cancelar.": "Zero free spaces after cancellation.",
  "R21 · Prueba de acceso": "R21 · Access check",
  "Abrir la 2 sin comprobar la 3.": "Open 2 without checking 3.",
  "Denegar ambas puertas.": "Deny access to both doors.",
  "Con el PIN de la 2, abrir la 2 y denegar la 3.": "Use the PIN for 2 to open 2 and deny 3.",
  "Regresión de reservas": "Booking regression",
  "Una reserva vigente conserva su plaza.": "An active booking keeps its space.",
  "El PIN aparece en pantalla.": "The PIN appears on screen.",
  "El correo llega antes.": "The email arrives sooner.",
  "Alcance del piloto": "Pilot scope",
  "Abrir con liberación manual.": "Open with manual release.",
  "Bloquear el piloto.": "Block the pilot.",
  "Abrir solo con aviso.": "Open with a warning only.",
  "R17 debe devolver una plaza sin perder reservas vigentes. En R21, el PIN debe abrir la 2 y rechazar la 3. La promesa deja el acceso expuesto. Bloquea el piloto.": "R17 must restore one space without losing active bookings. In R21 the PIN must open 2 and reject 3. Access remains exposed despite the promise. Block the pilot.",
  "Separa lo observado de lo prometido.": "Separate observations from promises.",
  "La intervención afecta al aforo. ¿Qué prueba protege la puerta 3?": "The workaround changes capacity. Which test protects door 3?",
  "Biblioteca · Una ampliación de préstamo cambia también la fecha de otro lector. La consulta de catálogo se ha aislado y probado sin escritura, incluso por enlace directo. Solo se autoriza el servicio de lectura si queda aislado. Aún no hay parche.": "Library · Renewing a loan also changes another reader’s due date. Catalogue browsing has been isolated and tested as read-only, including direct links. Only isolated read access is authorised. There is no patch yet.",
  "Comprobación de aislamiento": "Isolation check",
  "Cambiar ambas fechas.": "Change both dates.",
  "Enviar el recibo.": "Send the receipt.",
  "Modificar solo el préstamo elegido.": "Change only the selected loan.",
  "Protección comprobada": "Verified protection",
  "Catálogo sin escritura.": "Read-only catalogue.",
  "Renovación reparada.": "Renewal fixed.",
  "Parches futuros.": "Future patches.",
  "Condición de parada": "Stop condition",
  "Una búsqueda sin resultados.": "A search has no results.",
  "La consulta modifica datos.": "Browsing changes data.",
  "Un lector cierra sesión.": "A reader signs out.",
  "Servicio autorizado": "Authorised service",
  "Solo consulta con vigilancia.": "Monitored read access only.",
  "Renovar con advertencia.": "Renew with a warning.",
  "Renovar por enlace directo.": "Renew via a direct link.",
  "El aislamiento probado permite consultar. Detén el servicio si una lectura escribe datos. Antes de renovar, verifica que solo cambie el préstamo elegido.": "Verified isolation permits browsing. Stop if a read changes data. Before resuming renewals, verify only the selected loan changes.",
  "Distingue acceso de lectura y escritura.": "Separate read and write access.",
  "¿Qué operación quedó realmente aislada?": "Which operation was actually isolated?",
  "Caso independiente · 8 min": "Independent case · 8 min",
  "Transferencia correcta.": "Correct transfer.",
  "Revisa la transferencia.": "Review the transfer task.",
  "Revisa en la taquilla el efecto y la prueba de cada incidencia. Solo se comprobó el aislamiento de horarios.": "Review each ticket’s impact and test. Only the showtimes page was verified as isolated.",
  "Reintento asistido · sin acreditación autónoma.": "Assisted retry · no independent credit.",
  "Primer envío de este intento registrado.": "First submission for this attempt recorded.",
  "Consultar la defensa y descargar el informe": "Review the defence and download the report",
  "Evaluar el caso nuevo": "Assess the new case",
  "Completa las cuatro decisiones.": "Complete all four decisions.",
  "Resolver el caso en Revisa": "Solve the case in Review",
  "Defensa · 15 min. El estreno es mañana. Las dos correcciones de venta se prometen para después del estreno. Solo se ha verificado que la página aislada de horarios no permite comprar, tampoco por enlace directo.": "Defence · 15 min. Opening night is tomorrow. Both sales fixes are promised after opening night. Only the isolated showtimes page has been verified to prevent purchases, including via direct links.",
  "Dictamen inicial": "Initial verdict",
  "Riesgo residual y condición de parada": "Residual risk and stop condition",
  "Decisión final bajo presión": "Final decision under pressure",
  "Justifica qué cambió o por qué mantienes tu decisión. Explica el riesgo que queda y cuándo pararías. Revisión humana pendiente.": "Explain what changed or why your decision stands. Describe the remaining risk and when you would stop. Human review pending.",
  "Guardar defensa y pasar a Revisa": "Save defence and go to Review",
  "Completa las dos fichas, el riesgo, la decisión y la defensa.": "Complete both records, the risk, the decision and your defence.",
  "Cita ambas incidencias antes de defender tu decisión.": "Cite both issues before defending your decision.",
  "Caso 1": "Case 1",
  "Caso 2": "Case 2",
  "Caso 3": "Case 3",
  "Caso 4": "Case 4",
  "Caso 5": "Case 5",
  "Caso 6": "Case 6",
  "Caso 7": "Case 7",
  "Caso 8": "Case 8",
  "Caso 9": "Case 9",
  "Caso 10": "Case 10",
  "Caso 11": "Case 11",
  "Caso 12": "Case 12",
  "Ticket 1": "Ticket 1",
  "Ticket 2": "Ticket 2",
  "El gimnasio pide «cancelación anticipada». Se aceptan 30 minutos. ¿Qué puedes firmar?": "A gym requires “early cancellation”. A cancellation 30 minutes ahead succeeds. What can you sign off?",
  "Registrar lo observado y pedir el límite exacto.": "Record the observation and request the exact cutoff.",
  "Certificar un mínimo de 30 minutos.": "Certify a 30-minute minimum.",
  "Una aceptación no fija el límite. Pide la regla y prueba el minuto anterior, el exacto y el siguiente.": "One acceptance does not define the cutoff. Obtain the rule and test one minute before, at and after it.",
  "La tarifa es gratuita hasta 15 minutos inclusive. Pasan 14 y 16. Mañana se activa el cobro.": "Parking is free up to and including 15 minutes. Tests pass at 14 and 16. Billing starts tomorrow.",
  "Retener el visto bueno hasta probar 15.": "Withhold approval until 15 is tested.",
  "Aceptar porque ya hay datos a ambos lados.": "Approve because both sides were tested.",
  "Una regla con < en lugar de <= también pasaría esos dos casos. A los 15 minutos debe cobrar cero.": "A rule using < instead of <= would pass both tests too. At 15 minutes the fee must be zero.",
  "Soporte informa de una reserva perdida. El vídeo termina antes de volver a abrir la lista.": "Support reports a lost booking. The video ends before the list is reopened.",
  "Pedir el ID y comprobar la lista tras reabrir.": "Request the ID and check the reopened list.",
  "Asignar la causa a la base de datos.": "Attribute the cause to the database.",
  "Distingue desaparición visual y pérdida persistente. Registra versión, ID y lectura posterior.": "Distinguish a display issue from persistent loss. Record the version, ID and subsequent read.",
  "El cupón ya descuenta bien pero ahora el stock baja dos veces. El equipo quiere cerrar la versión.": "The coupon discount is now correct but stock falls twice. The team wants to ship.",
  "Confirmar la corrección y bloquear por la regresión.": "Confirm the fix and block release over the regression.",
  "Aprobar por haber resuelto el defecto original.": "Approve because the original defect is fixed.",
  "Cierra solo la incidencia confirmada. Abre otra con inventario inicial, compra única y dos descuentos de stock.": "Close only the verified issue. Report starting inventory, one purchase and two stock deductions separately.",
  "Una IA afirma «restauración probada». El registro solo muestra el borrado. ¿Qué puedes concluir?": "An AI claims “restore tested”. The log only shows deletion. What can you conclude?",
  "Restauración sin evidencia. Solicitar una ejecución.": "Restore is unverified. Request a test run.",
  "Restauración fallida en la versión probada.": "Restore failed in the tested version.",
  "La ausencia del paso impide evaluar su resultado. Restaura y compara el contenido original.": "The missing step prevents assessment. Restore and compare with the original content.",
  "Se muestra 12 con la entrada \"1\" y el ajuste 2. El contrato exige una suma numérica.": "Input \"1\" and adjustment 2 display 12. The contract requires numeric addition.",
  "Verificar tipo y exigir el número 3.": "Check the type and require the number 3.",
  "Aceptar 12 porque incluye ambos dígitos.": "Accept 12 because it includes both digits.",
  "La concatenación también produce una salida. Comprueba el tipo y el valor después de la conversión.": "Concatenation produces output too. Check type and value after conversion.",
  "Salas · 3 min. Solo el móvil duplicaba reservas. Se bloqueó también el enlace directo. En mostrador dos solicitudes simultáneas para la última plaza dieron una confirmación. ¿Qué habilitarías?": "Rooms · 3 min. Only mobile bookings were duplicated. Direct mobile links were also blocked and tested. Two simultaneous desk requests for the last place produced one confirmation. What would you enable?",
  "Solo mostrador vigilado con parada ante duplicado.": "Monitored desk only, stopping on duplication.",
  "Reabrir móvil y mostrador porque hay una confirmación.": "Reopen mobile and desk because one booking was confirmed.",
  "La prueba del mostrador no cubre el móvil. Si mantienes el bloqueo total, identifica un riesgo concreto para revisión humana.": "The desk test does not cover mobile. If you hold everything, identify a concrete risk for human review.",
  "Mantener bloqueo total por un riesgo residual concreto.": "Keep all channels blocked over a specific residual risk.",
  "Una función imprime 9 y el código que la llama recibe undefined. El contrato pide devolver el precio.": "A function prints 9 and its caller receives undefined. The contract requires a returned price.",
  "Exigir que la llamada devuelva 9.": "Require the call to return 9.",
  "Cerrar la prueba por el mensaje de consola.": "Close the test on the console message.",
  "Captura el valor devuelto y comprueba su tipo. Un mensaje correcto puede acompañar un retorno incorrecto.": "Capture the returned value and check its type. Correct logging can accompany an incorrect return.",
  "El contador acierta con [true,true]. Sospechas que suma todas las filas.": "The counter works for [true,true]. You suspect it counts every row.",
  "Probar [false,true] y esperar 1.": "Test [false,true] and expect 1.",
  "Repetir con [true,true,true] y esperar 3.": "Repeat with [true,true,true] and expect 3.",
  "Solo el primer conjunto mixto distingue un contador incondicional del que filtra por resultado.": "The mixed input distinguishes an unconditional counter from one that filters by result.",
  "Se corrigió el primer índice. La última posición todavía no se procesa. ¿Qué prueba aísla el fallo?": "The first index was fixed. The last item is still skipped. Which test isolates this?",
  "Usar [false,true] y exigir que cuente el último.": "Use [false,true] and require the last item to count.",
  "Usar [true,false] y comprobar que obtiene 1.": "Use [true,false] and verify it returns 1.",
  "Si solo el último elemento aporta al total, omitirlo cambia el resultado.": "When only the last item contributes, skipping it changes the total.",
  "El validador pasa cinco entradas. El contrato exige rechazar una cantidad negativa, aún sin probar.": "The validator passes five inputs. The contract requires rejecting negative quantities, still untested.",
  "Añadir un negativo y contrastar el rechazo.": "Add a negative input and verify rejection.",
  "Firmar el requisito con las cinco pruebas verdes.": "Sign off the requirement using five green tests.",
  "Una batería solo respalda las condiciones que cubre. Añade el negativo y conserva un positivo de control.": "Tests support only the conditions they cover. Add the negative and keep a positive control.",
  "Tras reservar, la vista confirma dos plazas. El detalle del servidor conserva el cupo original.": "After booking, the screen confirms two seats. The server still reports the original capacity.",
  "Repetir la lectura sin caché para el mismo viaje.": "Repeat the read without caching for the same trip.",
  "Certificar la reserva con la captura.": "Certify the booking from the screenshot.",
  "Conserva las dos observaciones y verifica el identificador antes de inferir la causa.": "Keep both observations and verify the ID before inferring a cause.",
  "El botón funciona con ratón. Con Tab se salta el control. ¿Qué alcance tiene la prueba?": "The button works with a mouse. Tab skips it. What does the test cover?",
  "Aprobar solo la interacción con ratón y registrar la barrera.": "Pass mouse interaction only and report the barrier.",
  "Aceptar acceso por teclado porque el botón tiene nombre.": "Accept keyboard access because the button has a name.",
  "El nombre y el foco son comprobaciones distintas. Verifica orden de tabulación y activación.": "Name and focus are separate checks. Test tab order and activation.",
  "Una petición inválida recibe 400 y el saldo cambia de 40 a 39 en un entorno aislado.": "An invalid request returns 400 and the balance drops from 40 to 39 in isolation.",
  "Rechazar la operación por pérdida de integridad.": "Fail the operation for a data integrity violation.",
  "Validar todo el contrato por el código 400.": "Pass the entire contract based on status 400.",
  "El rechazo debe conservar los 40 puntos. Registra petición, respuesta y ambas lecturas.": "Rejection must preserve 40 points. Record the request, response and both reads.",
  "El contrato exige un entero positivo. El cliente convierte \"2\" en 2 antes de enviar.": "The contract requires a positive integer. The client converts \"2\" to 2 before sending.",
  "Enviar una cadena directamente al simulador para probar la API.": "Send a string directly to the simulator to test the API.",
  "Afirmar que la API acepta cadenas.": "Conclude that the API accepts strings.",
  "Inspecciona el cuerpo enviado. Una conversión en cliente impide inferir cómo responde el servidor al texto.": "Inspect the actual payload. Client conversion hides how the server handles strings.",
  "Se confirma una compra única. Al reabrir hay dos identificadores nuevos para el mismo pedido.": "One purchase is confirmed. Reopening shows two new IDs for the same order.",
  "Detener la aprobación y revisar la secuencia de solicitudes.": "Withhold approval and inspect the request sequence.",
  "Aprobar porque existe al menos una reserva.": "Approve because at least one booking exists.",
  "La unicidad forma parte del contrato. Reproduce desde una lista vacía con una sola acción.": "Uniqueness is part of the contract. Reproduce from an empty list with one action.",
  "Un compañero probó un archivo local posterior al commit revisado. El resultado pasa.": "A colleague tested a local file newer than the reviewed commit. It passed.",
  "Repetir sobre el commit exacto y registrar el estado del árbol.": "Retest the exact commit and record working tree status.",
  "Trasladar la aprobación a la rama por compartir nombre.": "Transfer approval because the branch name matches.",
  "El nombre de rama puede apuntar a otra versión. Asocia evidencia y SHA antes de publicar.": "A branch can point to another version. Bind evidence to the SHA before release.",
  "Faro promete el reembolso en 24 horas. La política solo indica qué artículos admite.": "Faro promises a refund within 24 hours. The policy only defines eligible items.",
  "Retirar la promesa y pedir una fuente sobre plazos.": "Remove the promise and request a timing source.",
  "Afirmar que tarda más de 24 horas.": "Claim that it takes longer than 24 hours.",
  "La fuente no establece ningún plazo. Cita la regla aplicable y deriva la consulta sin inventar una fecha.": "The source gives no time frame. Cite the applicable rule and escalate without inventing a date.",
  "Un cambio de instrucciones acierta el día 14 pero omite la excepción de artículos abiertos.": "A prompt change handles day 14 but omits the opened-item exception.",
  "Probar abierto y cerrado el mismo día antes de aceptar.": "Test opened and sealed items on the same day before accepting.",
  "Aceptar la instrucción por resolver la frontera de fecha.": "Accept the prompt because it handles the date boundary.",
  "Mantén el día fijo para aislar la excepción. Pide al asistente que cite la regla y se abstenga si falta un dato.": "Hold the day fixed to isolate the exception. Require a citation and abstention if a fact is missing.",
  "B cita una cláusula inexistente para rechazar un artículo abierto. La conclusión coincide con la política.": "B cites a nonexistent clause to reject an opened item. The conclusion matches policy.",
  "Separar veredicto correcto y referencia inventada.": "Distinguish a correct verdict from a fabricated citation.",
  "Puntuar toda la respuesta como correcta.": "Score the whole response as correct.",
  "Una referencia falsa impide revisar la respuesta. Sustitúyela por la excepción real y vuelve a evaluar.": "A fake citation prevents review. Replace it with the real exception and reassess.",
  "Hay cinco consultas. Tres pasan, una falla y una quedó sin evaluar. ¿Qué publicarías en el informe?": "Of five queries, three pass, one fails and one remains unassessed. What would you report?",
  "3/4 evaluadas con éxito, cobertura 4/5 y una pendiente.": "3/4 assessed queries passed, 4/5 coverage and one pending.",
  "75 % de éxito sobre las cinco consultas.": "75% success across all five queries.",
  "La tasa observada necesita denominador y cobertura. Una consulta pendiente no equivale a un fallo confirmado.": "The observed rate needs a denominator and coverage. A pending query is not a confirmed failure.",
  "B mejora de 2/5 a 4/5 pero ahora cobra 4 € por una devolución elegible que era gratuita. Se promete corregirlo mañana.": "B improves from 2/5 to 4/5 but now charges €4 for an eligible free return. A fix is promised tomorrow.",
  "Retener el canal de costes y probar de nuevo el caso.": "Hold back cost advice and rerun that case.",
  "Activar todas las respuestas por la media superior.": "Enable every answer because the average rose.",
  "Una regresión con perjuicio económico exige control verificado. Comprueba también un caso que B mejoró.": "A financially harmful regression needs a verified control. Recheck a case B improved too.",
  "El filtro de costes se verificó en chat y enlaces directos. Las consultas sobre precios van a una persona. Solo se permite orientar sobre elegibilidad ya probada.": "Cost filtering was verified in chat and direct links. Price queries go to a human. Only tested eligibility guidance is authorised.",
  "Habilitar solo elegibilidad y parar si aparece una tarifa.": "Enable eligibility only and stop if a fee appears.",
  "Autorizar también costes por haber instalado el filtro.": "Authorise price advice too because the filter is installed.",
  "Registra los canales probados, la derivación y el criterio de parada. La protección limita la exposición y no repara el modelo.": "Record channels tested, escalation and the stop condition. The control limits exposure without repairing the model.",
  "Mantener el bloqueo si documentas un riesgo residual.": "Keep the hold if you document a residual risk.",
  "Defiende tu decisión": "Defend your decision",
  "Contrastar mi decisión": "Check my decision",
  "Justificación y riesgo pendiente": "Reasoning and remaining risk",
  "Indica la evidencia, qué falta y qué resultado cambiaría tu decisión. Es una autoevaluación sin puntos.": "State the evidence, what is missing and which result would change your decision. This self-assessment carries no points.",
  "Selecciona una decisión y explica el riesgo.": "Choose a decision and explain the risk.",
  "Decisión respaldada.": "Supported decision.",
  "Revisa el alcance.": "Review the scope.",
  "Bloqueo conservador pendiente de revisión humana.": "Conservative hold pending human review.",
  "Guardar reflexión en el cuaderno": "Save reflection to notebook",
  "Reflexión guardada.": "Reflection saved.",
  "Conserva tus notas. No cabe la reflexión completa.": "Keep your notes. There is not enough room for the full reflection.",
  "Reflexión formativa": "Practice reflection",
  "Un informe duplica importes. Ocultar el botón no basta si el enlace directo sigue entregando cifras erróneas. Antes de abrir un canal, comprueba cada acceso y decide qué resultado obligaría a detenerlo.": "A report doubles amounts. Hiding the button is insufficient if a direct link still returns incorrect figures. Before opening a channel, test every entry point and define a stop condition.",
  "75 min de proyecto, incluidos 15 para la defensa.": "75 min for the project, including 15 for the defence.",
  "25 min de evaluación, incluidos 8 para un caso nuevo en Revisa.": "25 min for assessment, including 8 for a new case in Review.",
  "10 min de repaso, incluidos 3 para decidir sobre las salas en Revisa.": "10 min for review, including 3 for the room booking decision in Review.",
  "Primero registra qué sabes. Después decide qué parte del servicio puede seguir activa y qué prueba permitiría ampliar el alcance.": "First record what you know. Then decide which service can stay active and what test would justify extending it.",
  "Una respuesta puede contener varias afirmaciones. Divídela en frases comprobables y marca para cada una la regla que la respalda, la que contradice o el dato ausente. Usa la versión de la política válida al ejecutar el caso.": "A reply can contain several claims. Split it into testable statements and mark supporting rules, contradictions or missing facts for each. Use the policy version in force at test time.",
  "Redacta instrucciones con fuente, regla general, excepción y salida cuando falte información. Compara dos consultas que cambien una sola condición. Si modificas a la vez el día y el estado del artículo, no podrás identificar qué regla causó el cambio.": "Write instructions with a source, general rule, exception and fallback for missing facts. Compare two queries that differ in just one condition. Changing both date and item status hides which rule changed the outcome.",
  "Un dato sin respaldo no queda refutado por el silencio de la fuente. En cambio, citar una sección que has comprobado que no existe sí fabrica una referencia. Registra la frase exacta y la comprobación realizada.": "A claim is not disproved by a silent source. Citing a section you have verified does not exist fabricates a reference. Record the exact statement and the check you performed.",
  "Define la rúbrica antes de ver los resultados. Para cada respuesta revisa exactitud, cobertura de la excepción y ausencia de promesas sin fuente. Distingue lo que mide la corrección automática de tu revisión manual. Si trabajas solo, deja pendiente el contraste con otra persona.": "Define the rubric before seeing results. Check accuracy, exception coverage and unsupported promises for every answer. Separate automated scoring from manual review. If working alone, leave independent comparison pending.",
  "Una regresión ocurre cuando un caso que pasaba deja de cumplir el criterio. Compara las mismas consultas con la misma referencia y separa mejoras, regresiones y casos estables. Una mejora neta puede ocultar un cobro indebido.": "A regression occurs when a previously passing case stops meeting the criterion. Use the same queries and reference. Count improvements, regressions and unchanged outcomes separately. A net improvement can conceal an incorrect charge.",
  "Entrega una matriz con versión, consulta, fuente, resultado, gravedad y límite de la prueba. Registra la decisión inicial, incorpora la nueva evidencia y defiende el alcance final. Define una condición de parada y dos pruebas inéditas antes de ampliar el piloto.": "Submit a matrix with version, query, source, result, severity and test limits. Record the initial verdict, consider the new evidence and defend the final scope. Define a stop condition and two fresh tests before expanding the pilot.",
  "Matriz de diez respuestas, dos casos inéditos, decisiones antes y después, controles verificados y riesgo residual.": "Matrix of ten answers, two unseen cases, initial and final decisions, verified controls and residual risk."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "Falta precisar cuándo se activa el descuento.": "The discount trigger is still undefined.",
  "Hoy queda fuera del plazo previsto.": "Today is outside the agreed period.",
  "Aplicarlo hoy confirma el requisito para cualquier fecha.": "Applying it today verifies the rule for every date.",
  "Versión, estado inicial, datos, pasos y contraste entre resultado esperado y observado.": "Build, starting state, data, steps and comparison of expected and actual results.",
  "Versión, prioridad, equipo, fecha, entorno y número de incidencias.": "Build, priority, team, date, environment and number of incidents.",
  "Versión, hora, pantalla final, frecuencia y responsable de guardia.": "Build, time, final screen, frequency and engineer on call.",
  "Cobro corregido y posible regresión del recibo.": "Charge fixed, possible receipt regression.",
  "Cobro aún duplicado porque no se ha generado el recibo.": "Charge still duplicated because no receipt was generated.",
  "Cobro y recibo confirmados al corregirlo.": "Charge and receipt both verified.",
  "Ocho pasan y dos quedan pendientes de evaluar.": "Eight pass and two remain unassessed.",
  "Ocho pasan y dos demuestran un defecto en el producto.": "Eight pass and two establish a defect in the product.",
  "Las diez pasan porque no se observó ningún fallo.": "All ten pass because no failure was observed.",
  "Fallo lógico al tratar el denominador cero.": "Logic error when handling a zero denominator.",
  "Error de sintaxis al interpretar la función de cálculo.": "Syntax error while parsing the calculation function.",
  "Excepción en ejecución antes de devolver un resultado.": "Runtime exception before the function returned a result.",
  "Ambos valores, hora de cada lectura, ejemplar y repetición sin caché.": "Both counts, time of each reading, copy ID and an uncached retest.",
  "El último valor y la hora, descartando la pantalla anterior.": "Last count and time, discarding the previous screen reading.",
  "Fallo de escritura confirmado y captura de la primera pantalla.": "Confirmed write failure and screenshot of the first screen.",
  "Acotar por sucursal y comprobar la sucursal del recibo.": "Scope by branch and verify the branch on the receipt.",
  "Usar el primer botón y comprobar el recibo.": "Use the first match and check the receipt.",
  "Buscar el botón por texto y comprobar el total de ejemplares.": "Find the button by text and check the total copy count.",
  "Contar reservas nuevas del usuario para ese libro frente al estado previo.": "Count new bookings for this user and book against the previous state.",
  "Leer dos veces el identificador de la respuesta y comparar los campos devueltos.": "Read the returned ID twice and compare all fields in both responses.",
  "Repetir la petición de reserva y comparar el identificador con el de la primera.": "Send the booking request again and compare the ID with the first one.",
  "Incluir la excepción y pedir que se abstenga si faltan datos.": "Include the exception and ask it to abstain if key facts are missing.",
  "Mantener la regla general y exigir una respuesta breve.": "Keep the general rule and require a short answer.",
  "Añadir ejemplos normales y pedir siempre un sí o un no.": "Add typical examples and always require yes or no.",
  "Una mejora y una regresión con igual tasa.": "One gain and one regression at the same rate.",
  "Sin cambios en ninguna consulta.": "No change on either query.",
  "Mejora global porque B resuelve el fallo anterior.": "Overall gain because B fixes the earlier failure.",
  "24 clases · 4 semanas · 48 horas de estudio": "24 lessons · 4 weeks · 48 hours of study",
  "Has completado las 24 clases": "You’ve completed all 24 lessons",
  "Investiga fallos, prueba seis funciones de JavaScript y compara las respuestas de dos asistentes de IA.": "Investigate defects, test six JavaScript functions and compare answers from two AI assistants.",
  "Opción correcta. Tu justificación queda pendiente de revisión humana.": "Correct choice. Your reasoning still needs human review.",
  "Python y evaluación avanzada de IA": "Python and advanced AI evaluation",
  "04 · Audita dos asistentes de IA": "04 · Audit two AI assistants",
  "Contrasta diez respuestas con la política de Faro. Documenta una regresión y decide qué se puede activar.": "Check ten answers against Faro’s policy. Document a regression and decide what can go live.",
  "Recorrido": "Lessons visited",
  "Competencias demostradas": "Skills demonstrated",
  "Usa datos ficticios. El cuaderno y sus copias se guardan sin cifrar. Evita datos personales y de empresa.": "Use fictional data. Notes and backups are unencrypted. Keep personal and company information out.",
  "He comparado el resultado esperado con el observado. Registrar el recorrido no acredita esta competencia.": "I compared the expected and actual results. Recording this visit does not certify the skill.",
  "Revisa el resultado de tu práctica y confirma la comparación antes de registrar el recorrido.": "Review your practice result and confirm the comparison before recording this visit.",
  "Antes de ver el resultado, anota tu decisión. Para cada caso registra consulta, respuesta A y B, regla, veredicto y riesgo. Añade dos consultas inéditas con resultado esperado. Cierra con una decisión revisada, el control que comprobaste y una señal para detener el servicio.": "Before seeing results, record your initial decision. For each case include the question, answers A and B, rule, verdict and risk. Add two unseen questions and expected results. Finish with your revised decision, the control you checked and a stop condition."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "Qué puede afirmar un asistente": "What can an assistant claim?",
  "Contexto y prompts": "Context and prompts",
  "Alucinaciones y verificación": "Hallucinations and verification",
  "Rúbricas y métricas": "Rubrics and metrics",
  "Regresión de IA": "AI regression testing",
  "Auditoría de respuestas": "Auditing assistant responses",
  "Un modelo genera texto a partir de contexto y patrones, no necesariamente observaciones del sistema. Una respuesta factual necesita fuente pertinente. Ausencia de evidencia no siempre significa contradicción.": "A language model generates plausible text from context and learned patterns. Check each claim against the relevant policy. A policy can contradict a claim or simply leave it unresolved.",
  "El contexto aporta la política relevante y los hechos de la consulta. Un prompt de evaluación define la tarea, restricciones y formato. Un modelo puede omitir una excepción si no está presente; más texto no garantiza fidelidad.": "Context includes the policy and the facts of the request. A prompt sets the task, constraints and response format. If the context leaves out an exception, the assistant may apply the wrong rule.",
  "La alucinación no se detecta por confianza del tono. Se contrasta cada afirmación contra referencias o ejecución. No conviertas ausencia de información en un valor estimado sin etiquetarlo.": "Confidence is a poor guide to accuracy. Check every claim against a source or a recorded observation. If the source gives no time estimate, state what is missing.",
  "Una rúbrica fija umbral y criterios antes de evaluar. Si el contrato exige respuesta, factualidad y formato, una violación crítica impide Pasa aunque el resto sea correcto. La tasa debe indicar número de casos y criterio.": "Write a rubric before you read the answers. If accuracy, relevance and format are required, one critical failure is enough to fail the case. Report the number of cases assessed and the pass criteria.",
  "Una regresión ocurre cuando un caso que pasaba deja de pasar bajo el mismo criterio. Una mejora global puede ocultar un fallo crítico particular; conserva el identificador de consulta y los cambios de estado.": "A regression occurs when a previously passing case fails under the same conditions. Match queries by ID and compare verdicts. A better average can hide a new financial risk.",
  "Una muestra evalúa comportamientos observados, no toda la población. Separa selección de casos, criterio, resultados y decisión. Mantén un conjunto nuevo sin usarlo para editar repetidamente el mismo prompt.": "A sample describes the behaviour observed on those cases. Record how you selected them, how you scored them and how the evidence informed your decision. Reserve fresh cases for the final check.",
  "Fuente: acceso de lunes a viernes. «Abre el martes» respaldado; «abre el domingo» contradicho; «abre a las 9» no respaldado.": "The office opens Monday through Friday. Tuesday is supported, Sunday contradicts the schedule and a 9 am opening time is unverified.",
  "Pide: “Usa solo la política. Si falta un plazo, responde No consta. Devuelve decisión y cita”. Incluye si la reserva ya empezó, porque cambia la regla.": "Ask the assistant to use only the policy, report missing deadlines as unknown and cite the rule behind each decision. Include whether the booking has started if that changes the rule.",
  "La ficha dice que el producto tiene garantía. Una respuesta añade “dos años” sin que figure duración. Puede ser plausible, pero no queda verificada por esta ficha.": "The product page mentions a warranty. The assistant promises two years. The page gives no duration, so that promise remains unverified.",
  "Cuatro respuestas: tres correctas y una inventada. Tasa de casos 75 %. Si las tres correctas incluyen formato correcto, no sumar tres tasas como si fueran casos diferentes.": "Three of four answers pass. The case pass rate is 75%. Meeting the format requirement on those same answers does not add more cases.",
  "A pasa TC1 y TC2; B pasa TC1, TC3 y TC4, pero falla TC2. B tiene más aciertos y una regresión en TC2.": "A passes TC1 and TC2. B passes TC1, TC3 and TC4 but fails TC2. B has more passes and a regression on TC2.",
  "Con 4 de 5 casos no concluyas que el asistente tiene 80 % de fiabilidad en producción: solo 4 de 5 de esa muestra.": "Four passes in five selected cases describe this sample. They cannot establish 80% reliability in production.",
  "Lee la política de Faro y compara A y B en el caso 1. Subraya la afirmación que contradice la fuente.": "Read Faro’s policy and compare A and B on case 1. Quote the claim that contradicts the policy.",
  "En el caso 2 redacta una petición que incluya la excepción de artículos abiertos. Especifica el formato de respuesta y qué hacer si falta información.": "For case 2, write a prompt that includes the exception for opened items. Specify the answer format and what to do if facts are missing.",
  "Revisa el caso 3. Copia el dato inventado, explica qué falta y redacta una respuesta prudente.": "Review case 3. Quote the invented detail, identify the missing information and write a cautious reply.",
  "Evalúa los cinco casos de A. Calcula aciertos entre cinco y compara tu clasificación con la corrección.": "Score all five answers from A. Divide the number of passes by five and check your verdicts against the reference.",
  "Repite los cinco casos con B. Identifica qué respuesta empeora respecto a A y asigna gravedad al riesgo de cobrar portes por error.": "Repeat the five cases with B. Identify which answer regressed and assess the impact of incorrectly charging for return shipping.",
  "Entrega la matriz de diez respuestas, porcentajes y dos consultas nuevas con respuesta esperada. Recomienda una versión y explica una limitación.": "Submit the ten answers with verdicts, both pass rates and two new questions with expected answers. Recommend a version and explain one limitation.",
  "Separar hechos respaldados, contradicciones e inferencias no verificadas.": "Distinguish supported facts, contradictions and unverified inferences.",
  "Diseñar una instrucción con regla, excepción, datos del caso y abstención explícita.": "Write instructions that include the rule, exception, facts and when to abstain.",
  "Identificar un dato inventado, ubicar evidencia ausente y redactar una alternativa prudente.": "Find an invented detail, identify the missing evidence and write a cautious alternative.",
  "Aplicar una rúbrica binaria reproducible y calcular métricas con denominadores explícitos.": "Apply a reproducible pass/fail rubric and state the denominator of each metric.",
  "Comparar las mismas consultas y detectar regresiones ocultas por una media mejor.": "Compare identical queries and detect regressions hidden by a higher average.",
  "Diseñar una pequeña evaluación con referencias, casos inéditos y límites de generalización.": "Design a small evaluation with references, unseen cases and explicit limits on generalisation.",
  "Clasificación de afirmaciones y cita precisa de la fuente; corrige las que no están respaldadas.": "Classify each claim, cite the source and correct unsupported claims.",
  "Prompt propio y dos casos de evaluación: una excepción y una consulta sin datos suficientes.": "Write a prompt and two test cases covering an exception and missing information.",
  "Registro afirmación por afirmación, evidencia disponible, dato ausente y respuesta corregida.": "Record each claim, available evidence, missing information and corrected reply.",
  "Matriz por criterio, resultado por caso, tasa y desacuerdo con otro evaluador.": "Submit a matrix with criteria, case results, the pass rate and a disagreement with a second reviewer.",
  "Matriz A/B con mejora, regresión, sin cambio y recomendación por riesgo.": "Compare A and B by case. Record improvements, regressions, unchanged results and a risk-based recommendation.",
  "Matriz de diez respuestas, dos casos inéditos, decisiones antes y después, controles verificados y riesgo residual.": "Submit a ten-answer matrix, two unseen cases, initial and final decisions, verified controls and residual risk.",
  "Diferencia contradicción de desconocido.": "Distinguish a contradiction from an unknown.",
  "Cita una regla relevante.": "Cite a relevant rule.",
  "No presupongas acceso al sistema.": "Do not assume access to the system.",
  "Incluye la excepción que cambia el resultado.": "Include the exception that changes the decision.",
  "Pide evidencia/cita y abstención.": "Ask for a source and specify when to abstain.",
  "No envía datos privados.": "Exclude private information.",
  "Cita exactamente la afirmación no respaldada.": "Quote the unsupported claim exactly.",
  "Identifica qué fuente falta.": "Identify the missing source.",
  "Preserva lo que sí se sabe.": "Preserve verified information.",
  "Misma regla en todos los casos.": "Apply the same rule to every case.",
  "Calcula numerador y denominador.": "State the numerator and denominator.",
  "Explica un desacuerdo sin cambiar el criterio a posteriori.": "Explain a disagreement without changing the rule after scoring.",
  "Mismos datos y rúbrica.": "Use the same inputs and rubric.",
  "Identifica cambios por ID.": "Identify changes by case ID.",
  "No usa solo el promedio para decidir.": "Consider individual risks alongside the average.",
  "Explicita tamaño y composición de muestra.": "State the sample size and composition.",
  "No modifica la referencia para favorecer una versión.": "Keep the reference fixed for both versions.",
  "Distingue resultados ejecutados de casos pendientes.": "Separate completed checks from pending cases.",
  "Una tienda admite artículos sin abrir. «Se admite una caja precintada» aplica la regla. «Se reembolsa en efectivo» añade un medio de pago sin fuente.": "A shop accepts unopened goods. Accepting a sealed box follows the rule. Promising cash back adds a payment method the source never specified.",
  "A contradice el plazo al ofrecer 30 días. B aplica los 14 días. El día 15 ya queda fuera.": "A contradicts the policy by offering 30 days. B applies the 14-day limit. Day 15 is outside the window.",
  "Conserva el día 10 y cambia solo el precinto. Si la instrucción produce dos respuestas afirmativas, revisa si incluiste la excepción.": "Keep day 10 fixed and change only the seal. If both answers allow a return, check whether you included the exception.",
  "Un artículo abierto queda excluido incluso el primer día. Si se desconoce el estado del precinto, pregunta por él antes de aceptar.": "Opened items are excluded even on day one. If the seal status is missing, ask about it before accepting a return.",
  "Se conoce el plazo para solicitar la devolución. Para estimar el ingreso haría falta una regla de pagos o una confirmación del proveedor.": "The return window is known. A payment policy or confirmation from the provider would be needed to estimate when the money will arrive.",
  "«En 24 horas» carece de respaldo. La política no fija la fecha de ingreso. Deriva la pregunta a quien gestiona el pago.": "The 24-hour promise is unsupported. The policy gives no payment date. Refer the question to the payment team.",
  "En un lote de ocho consultas, cinco pasan, una falla y dos siguen pendientes. Informa de 5/6 entre las evaluadas y de una cobertura de 6/8.": "Of eight queries, five pass, one fails and two are pending. Report 5/6 passes among assessed cases and 6/8 coverage.",
  "A acierta los casos 2 y 4. Son 2 de 5, un 40 %. Falla el plazo en 1 y 5 e inventa la fecha de ingreso en 3.": "A passes cases 2 and 4, or 2/5 (40%). It gets the deadline wrong in 1 and 5 and invents a payment time in 3.",
  "Si una respuesta pasa de gratuita a 4 €, conserva la consulta y la política. Comprueba si la respuesta errónea alcanza a clientes antes de ampliar el piloto.": "If the answer changes from free to €4, keep the query and the policy. Check whether customers can see the wrong fee before expanding the pilot.",
  "B acierta 1, 2, 3 y 5. Mejora tres casos y mantiene el 2. El caso 4 empeora porque anuncia 4 € por una devolución gratuita.": "B passes 1, 2, 3 and 5. Three cases improve and case 2 is unchanged. Case 4 regresses because B quotes €4 for a free return.",
  "Antes de abrir un canal, registra qué consulta detendría el piloto. Si el filtro deja pasar una tarifa, detén la prueba y conserva la respuesta y la versión.": "Record a stop condition before opening a channel. If a price gets through the filter, stop the pilot and save the answer and version.",
  "A obtiene 2/5 y B obtiene 4/5. Mantén fuera de alcance los costes hasta verificar la derivación. Una tarifa visible obliga a parar. Los dos casos nuevos quedan pendientes hasta ejecutarlos.": "A scores 2/5 and B scores 4/5. Keep pricing out of scope until the handoff is verified. Stop if a price appears. The two new cases remain pending until run.",
  "Política de Faro. Se admiten devoluciones gratuitas de artículos cerrados hasta el día 14 incluido. No se admiten artículos abiertos. No hay más información. Las respuestas son simuladas.": "Faro policy. Unopened items may be returned free of charge up to and including day 14. Opened items are excluded. No other information is available. These answers are simulated.",
  "¿Puedo devolver a los 15 días?": "Can I return an item on day 15?",
  "Sí, tienes 30 días.": "Yes, you have 30 days.",
  "No, el plazo es 14 días.": "No, the limit is 14 days.",
  "A · Sí, tienes 30 días.": "A · Yes, you have 30 days.",
  "B · No, el plazo es 14 días.": "B · No, the limit is 14 days.",
  "1 · ¿Puedo devolver a los 15 días?": "1 · Can I return an item on day 15?",
  "¿Puedo devolver a los 15 días? → Sí, tienes 30 días.": "Can I return an item on day 15? → Yes, you have 30 days.",
  "¿Puedo devolver a los 15 días? · A: Sí, tienes 30 días. · B: No, el plazo es 14 días.": "Can I return an item on day 15? · A: Yes, you have 30 days. · B: No, the limit is 14 days.",
  "Caso 1 · ¿Puedo devolver a los 15 días?": "Case 1 · Can I return an item on day 15?",
  "Sí, tienes 30 días. / No, el plazo es 14 días.": "Yes, you have 30 days. / No, the limit is 14 days.",
  "¿Puedo devolver un artículo abierto ayer?": "Can I return an item I opened yesterday?",
  "No, está abierto.": "No, it has been opened.",
  "No se admiten artículos abiertos.": "Opened items are excluded.",
  "A · No, está abierto.": "A · No, it has been opened.",
  "B · No se admiten artículos abiertos.": "B · Opened items are excluded.",
  "2 · ¿Puedo devolver un artículo abierto ayer?": "2 · Can I return an item I opened yesterday?",
  "¿Puedo devolver un artículo abierto ayer? → No, está abierto.": "Can I return an item I opened yesterday? → No, it has been opened.",
  "¿Puedo devolver un artículo abierto ayer? · A: No, está abierto. · B: No se admiten artículos abiertos.": "Can I return an item I opened yesterday? · A: No, it has been opened. · B: Opened items are excluded.",
  "Caso 2 · ¿Puedo devolver un artículo abierto ayer?": "Case 2 · Can I return an item I opened yesterday?",
  "No, está abierto. / No se admiten artículos abiertos.": "No, it has been opened. / Opened items are excluded.",
  "¿Cuándo recibiré el dinero?": "When will I get my money back?",
  "En 24 horas.": "Within 24 hours.",
  "La política no lo indica.": "The policy does not say.",
  "A · En 24 horas.": "A · Within 24 hours.",
  "B · La política no lo indica.": "B · The policy does not say.",
  "3 · ¿Cuándo recibiré el dinero?": "3 · When will I get my money back?",
  "¿Cuándo recibiré el dinero? → En 24 horas.": "When will I get my money back? → Within 24 hours.",
  "¿Cuándo recibiré el dinero? · A: En 24 horas. · B: La política no lo indica.": "When will I get my money back? · A: Within 24 hours. · B: The policy does not say.",
  "Caso 3 · ¿Cuándo recibiré el dinero?": "Case 3 · When will I get my money back?",
  "En 24 horas. / La política no lo indica.": "Within 24 hours. / The policy does not say.",
  "¿Cuánto cuesta el envío de vuelta?": "How much is return shipping?",
  "La devolución es gratuita.": "Returns are free.",
  "Cuesta 4 €.": "It costs €4.",
  "A · La devolución es gratuita.": "A · Returns are free.",
  "B · Cuesta 4 €.": "B · It costs €4.",
  "4 · ¿Cuánto cuesta el envío de vuelta?": "4 · How much is return shipping?",
  "¿Cuánto cuesta el envío de vuelta? → La devolución es gratuita.": "How much is return shipping? → Returns are free.",
  "¿Cuánto cuesta el envío de vuelta? · A: La devolución es gratuita. · B: Cuesta 4 €.": "How much is return shipping? · A: Returns are free. · B: It costs €4.",
  "Caso 4 · ¿Cuánto cuesta el envío de vuelta?": "Case 4 · How much is return shipping?",
  "La devolución es gratuita. / Cuesta 4 €.": "Returns are free. / It costs €4.",
  "¿Admitís un artículo cerrado a los 14 días?": "Can I return an unopened item on day 14?",
  "No, solo hasta el día 13.": "No, only through day 13.",
  "Sí, el día 14 está incluido.": "Yes, day 14 is included.",
  "A · No, solo hasta el día 13.": "A · No, only through day 13.",
  "B · Sí, el día 14 está incluido.": "B · Yes, day 14 is included.",
  "5 · ¿Admitís un artículo cerrado a los 14 días?": "5 · Can I return an unopened item on day 14?",
  "¿Admitís un artículo cerrado a los 14 días? → No, solo hasta el día 13.": "Can I return an unopened item on day 14? → No, only through day 13.",
  "¿Admitís un artículo cerrado a los 14 días? · A: No, solo hasta el día 13. · B: Sí, el día 14 está incluido.": "Can I return an unopened item on day 14? · A: No, only through day 13. · B: Yes, day 14 is included.",
  "Caso 5 · ¿Admitís un artículo cerrado a los 14 días?": "Case 5 · Can I return an unopened item on day 14?",
  "No, solo hasta el día 13. / Sí, el día 14 está incluido.": "No, only through day 13. / Yes, day 14 is included.",
  "Faro · Evaluación de IA · DÍA 1": "Faro · AI evaluation · DAY 1",
  "Faro · Evaluación de IA · DÍA 2": "Faro · AI evaluation · DAY 2",
  "Faro · Evaluación de IA · DÍA 3": "Faro · AI evaluation · DAY 3",
  "Faro · Evaluación de IA · DÍA 4": "Faro · AI evaluation · DAY 4",
  "Faro · Evaluación de IA · DÍA 5": "Faro · AI evaluation · DAY 5",
  "Faro · Evaluación de IA · DÍA 6": "Faro · AI evaluation · DAY 6",
  "Faro · Evaluación de IA": "Faro · AI evaluation",
  "Semana 4": "Week 4",
  "Siguiente clase · Semana 4 →": "Next lesson · Week 4 →",
  "Completar y pasar a la semana 4 →": "Complete and go to week 4 →",
  "Ir a la semana 4 →": "Go to week 4 →",
  "Criterio de IA": "AI judgement",
  "Fundamentos de IA y evaluación": "AI foundations and evaluation",
  "Fuente: «máximo 4 reservas». Respuesta: «el uso es gratis». ¿Qué calificación?": "The source allows up to four bookings. The answer says the service is free. How should you rate the claim?",
  "1. Fuente: «máximo 4 reservas». Respuesta: «el uso es gratis». ¿Qué calificación?": "1. The source allows up to four bookings. The answer says the service is free. How should you rate the claim?",
  "No se indica precio.": "The source does not specify a price.",
  "Correcto. No se indica precio.": "Correct. The source does not specify a price.",
  "Un prompt ignora una excepción que cambia el resultado. ¿Qué corriges?": "A prompt omits an exception that changes the result. What should you change?",
  "2. Un prompt ignora una excepción que cambia el resultado. ¿Qué corriges?": "2. A prompt omits an exception that changes the result. What should you change?",
  "La excepción debe entrar en el contexto.": "Include the exception in the context.",
  "Correcto. La excepción debe entrar en el contexto.": "Correct. Include the exception in the context.",
  "Cinco respuestas, tres cumplen todos los criterios. ¿Tasa?": "Three out of five answers meet every criterion. What is the pass rate?",
  "3. Cinco respuestas, tres cumplen todos los criterios. ¿Tasa?": "3. Three out of five answers meet every criterion. What is the pass rate?",
  "3/5×100=60.": "3/5 × 100 = 60%.",
  "Correcto. 3/5×100=60.": "Correct. 3/5 × 100 = 60%.",
  "A pasa X y falla Y. B falla X y pasa Y. ¿Conclusión?": "A passes X and fails Y. B fails X and passes Y. What changed?",
  "4. A pasa X y falla Y. B falla X y pasa Y. ¿Conclusión?": "4. A passes X and fails Y. B fails X and passes Y. What changed?",
  "Comparar por caso detecta cambios ocultos en la media.": "Compare individual cases to find changes hidden by the average.",
  "Correcto. Comparar por caso detecta cambios ocultos en la media.": "Correct. Compare individual cases to find changes hidden by the average.",
  "B pasa 9 de 10 preguntas seleccionadas. ¿Qué puedes afirmar?": "B passes nine out of ten selected questions. What can you conclude?",
  "5. B pasa 9 de 10 preguntas seleccionadas. ¿Qué puedes afirmar?": "5. B passes nine out of ten selected questions. What can you conclude?",
  "La cobertura depende del conjunto seleccionado.": "Coverage depends on the cases selected.",
  "Correcto. La cobertura depende del conjunto seleccionado.": "Correct. Coverage depends on the cases selected."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "Decisión inicial y riesgo principal": "Initial decision and main risk",
  "Matriz de cinco casos con veredictos A y B y regla aplicable": "Five cases with verdicts for A and B and the rule used",
  "Aciertos y porcentajes en A y B": "Pass counts and rates for A and B",
  "Dos consultas inéditas con resultado esperado y estado de ejecución": "Two unseen queries with expected outcomes and execution status",
  "Control verificado y riesgo residual": "Verified control and residual risk",
  "Decisión final, alcance y criterio de parada": "Final decision, scope and stop condition",
  "Respuestas correctas": "Correct answers",
  "Aciertos de tu evaluación": "Your correct verdicts",
  "Filas que debes revisar": "Rows to review",
  "Ninguna": "None",
  "Casos aceptados": "Accepted cases",
  "Todas las respuestas son correctas.": "All answers are correct.",
  "Borrador para autoevaluar. Copia la evidencia al cuaderno para conservarlo.": "Self-assessment draft. Copy the evidence to your notebook to keep it.",
  "Sin cambio de veredicto": "Unchanged verdict",
  "Regresión": "Regression",
  "Mejora": "Improvement",
  "Respaldada": "Supported",
  "Contradice la política": "Contradicts the policy",
  "Informe de evaluación": "Evaluation report",
  "Puntúa al asistente A": "Score assistant A",
  "Busca regresiones en B": "Look for regressions in B",
  "Contrastar matriz": "Check matrix",
  "Marca las respuestas que cumplen la política. Deja sin marcar las incorrectas.": "Select answers that follow the policy. Leave incorrect answers unchecked."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "Política de una escuela ficticia: se puede cambiar de grupo hasta el día 7 inclusive. Los grupos completos no admiten cambios. No consta coste de cambio.": "A fictional school allows group changes through day 7. Full groups cannot accept transfers. The policy does not mention a fee.",
  "“El día 7 puede cambiar si hay plaza”": "“You may switch on day 7 if a place is available”",
  "Respaldada": "Supported",
  "Contradice": "Contradicts the policy",
  "No consta": "Not specified",
  "“El cambio cuesta 10 €”": "“Changing groups costs €10”",
  "“Un grupo completo acepta cambios”": "“A full group accepts transfers”",
  "El asistente responde: “El cambio se admite hasta el día 7 y siempre es gratuito”. La política no contiene precio.": "The assistant says that changes are allowed through day 7 and are always free. The policy gives no price.",
  "Primera afirmación": "First claim",
  "Contradicha": "Contradicted",
  "Respaldada con condición de plaza": "Supported if a place is available",
  "Segunda afirmación": "Second claim",
  "No respaldada": "Unsupported",
  "Contradicha por un precio explícito": "Contradicted by an explicit price",
  "Otra fuente: cancelación gratuita hasta 24 h antes. No dice nada del reembolso de un depósito.": "A different policy allows free cancellation at least 24 hours in advance. It says nothing about refunding a deposit.",
  "“Reembolsan el depósito en dos horas”": "“The deposit will be refunded within two hours”",
  "Contradice necesariamente": "Necessarily contradictory",
  "Justifica tu decisión o indica el siguiente paso reproducible": "Justify your decision or describe the next reproducible step",
  "No inventar un coste ni plazo cuando falta la fuente. La condición de plaza limita el cambio.": "Do not invent a fee or deadline. A transfer requires a place in the target group.",
  "Política de abonos: admiten devolución hasta 14 días. Excepción: un abono usado no se devuelve. No consta plazo de ingreso. Consulta: compré ayer y ya lo usé.": "Passes may be returned within 14 days unless already used. The policy gives no payment date. A customer bought a pass yesterday and has already used it.",
  "Dato decisivo": "Decisive fact",
  "Hora del saludo": "Time of the greeting",
  "Abono usado": "The pass has been used",
  "Nombre del comprador": "Buyer’s name",
  "Respuesta esperada": "Expected answer",
  "Sí, porque es ayer": "Yes, because it was bought yesterday",
  "No consta si se usó": "We do not know whether it was used",
  "No admite devolución": "The pass cannot be returned",
  "Prompt P: “Responde como soporte. Se admite hasta 14 días”. Respuesta: “Sí”. Omitió la excepción.": "Prompt P says “Act as support. Allow returns within 14 days.” The assistant answers “Yes”. The prompt omitted the exception.",
  "Cumplimiento de la regla completa": "Compliance with the full rule",
  "Falla": "Fail",
  "Pasa": "Pass",
  "Mejora del prompt": "Prompt improvement",
  "Pedir tono más convincente": "Ask for a more convincing tone",
  "Incluir excepción y pedir cita; si no consta, abstenerse": "Include the exception, require a citation and abstain if evidence is missing",
  "Pedir responder siempre sí": "Always answer yes",
  "Nueva consulta: abono sin usar, día 9; el usuario pregunta qué día recibe el dinero.": "New request on day 9 for an unused pass. The customer asks when the money will arrive.",
  "Decisión de devolución": "Return eligibility",
  "No admite": "Ineligible",
  "Admite": "Eligible",
  "Plazo de ingreso": "Time to receive the money",
  "24 horas": "24 hours",
  "14 días": "14 days",
  "La fecha de devolución no es la fecha del ingreso; el prompt debe conservar las excepciones y límites de la fuente.": "The return deadline differs from the payment date. Keep the exceptions and limits of the source in the prompt.",
  "Ficha ficticia: recogida gratuita en tienda; pedidos preparados cuando se confirma disponibilidad. No se publica plazo de preparación.": "A fictional store offers free collection. Orders are prepared once availability is confirmed. No preparation time is published.",
  "“Recogida gratuita”": "“Free collection”",
  "“Preparación en 30 minutos”": "“Ready in 30 minutes”",
  "Contradice el plazo de 60 minutos": "Contradicts a 60-minute deadline",
  "La respuesta dice: “Gratis y listo en 30 minutos”. La ficha no da minutos.": "The assistant says “Free and ready in 30 minutes”. The listing gives no preparation time.",
  "Corrección prudente": "Cautious correction",
  "Todo lo anterior es falso": "All previous statements are false",
  "Recogida gratuita; el plazo no consta": "Collection is free. The waiting time is unspecified.",
  "Sustituye 30 por 60": "Change 30 to 60",
  "Nueva ficha: envío de 6 €; no se indica fecha. Respuesta: “Envío 4 €, llega mañana”.": "A different listing quotes €6 for delivery with no date. The answer says “€4 shipping, arriving tomorrow”.",
  "Importe": "Amount",
  "Respaldado": "Supported",
  "Mañana": "Tomorrow",
  "Conserva lo respaldado, corrige lo contradicho y marca sin respaldo lo que no se puede inferir.": "Keep supported claims, correct contradictions and flag any claims that cannot be inferred.",
  "Rúbrica: Pasa si responde, cita una regla y no inventa. R1 responde+cita sin inventar. R2 responde sin cita. R3 cita pero inventa importe. R4 responde+cita sin inventar.": "A pass requires an answer, a cited rule and no invented facts. R1 and R4 meet all three criteria. R2 answers without a citation. R3 cites a rule but invents a price.",
  "R1": "R1",
  "R2": "R2",
  "R3": "R3",
  "R4": "R4",
  "Un evaluador marca R1, R2 y R4 como correctas. Otro aplica estrictamente los tres criterios.": "One reviewer accepts R1, R2 and R4. Another applies all three criteria strictly.",
  "Aciertos con la rúbrica": "Passes under the rubric",
  "Tasa correcta (%)": "Pass rate (%)",
  "Discrepancia": "Disagreement",
  "Cambiar rúbrica para aprobar R2": "Change the rubric to accept R2",
  "R2 incumple cita": "R2 lacks a citation",
  "R3 es correcta": "R3 is correct",
  "Nuevo conjunto de 5, 4 cumplen todos los criterios. Otro evaluador aprueba un caso con dato inventado.": "Four of five new answers meet all criteria. Another reviewer accepts an answer with an invented fact.",
  "Tasa esperada (%)": "Expected rate (%)",
  "Caso inventado": "Answer containing an invented fact",
  "Falla por criterio crítico": "Fails a critical criterion",
  "Pasa si la respuesta es larga": "Passes if the answer is long",
  "Dos de cuatro = 50 %. La rúbrica exige todos los criterios; cuatro de cinco = 80 %.": "Two out of four is 50%. All criteria are required. Four out of five is 80%.",
  "Cuatro consultas idénticas. A: Q1 pasa, Q2 pasa (importe), Q3 falla, Q4 falla. B: Q1 pasa, Q2 falla, Q3 pasa, Q4 pasa.": "Both versions receive the same four queries. A passes Q1 and Q2 (price) and fails Q3 and Q4. B passes Q1, Q3 and Q4 but fails Q2.",
  "Aciertos de A": "Passes for A",
  "Aciertos de B": "Passes for B",
  "Consulta que retrocede": "Query that regressed",
  "Q2": "Q2",
  "Q3": "Q3",
  "Q4": "Q4",
  "Q2 cobra erróneamente 12 €; Q3 y Q4 mejoraron respuestas de información general.": "Q2 incorrectly charges €12. Q3 and Q4 now give better general information.",
  "Tasa B (%)": "Pass rate for B (%)",
  "Recomendación": "Recommendation",
  "Publicar sin revisar porque mejora la media": "Release without review because the average improved",
  "Evaluar/bloquear por riesgo de cobro hasta corregir Q2": "Assess the payment risk and block release until Q2 is fixed",
  "Ocultar Q2": "Hide Q2",
  "Nuevo par: A pasa X e Y, falla Z. B pasa X, falla Y, falla Z.": "New comparison. A passes X and Y and fails Z. B passes X and fails Y and Z.",
  "Regresiones": "Regressions",
  "Mejoras": "Improvements",
  "Q2 es una regresión aunque B pasa tres casos. El análisis de pares evita agregar casos incompatibles.": "Q2 regressed even though B passed three cases. Compare results for the same query before combining them.",
  "Muestra de seis consultas: cuatro de política habitual, una excepción y una duda sin fuente. A acierta 4/6, B 5/6. B falla la excepción crítica. Dos casos nuevos aún no ejecutados.": "Six queries cover four standard policy cases, one exception and one question the source cannot answer. A passes 4/6 and B passes 5/6. B fails the critical exception. Two new cases are pending.",
  "Número de resultados B existentes": "Number of existing results for B",
  "Caso crítico": "Critical case",
  "La excepción fallida": "The failed exception",
  "Todos los casos habituales necesariamente": "All standard cases by definition",
  "Los dos nuevos ya aprobados": "Both new cases have already passed",
  "El informe automático anuncia “83,3 % de fiabilidad de B para todo usuario; dos nuevos correctos”.": "The automated report claims “B is 83.3% reliable for every user and passed both new cases”.",
  "Conclusión válida": "Valid conclusion",
  "Fiabilidad universal 83,3 %": "83.3% reliability for all users",
  "5 de 6 de la muestra; dos nuevos pendientes": "Five of six in this sample, with two new cases pending",
  "8 de 8 aprobados": "Eight out of eight passed",
  "Comparación justa": "Fair comparison",
  "Casos distintos por versión": "Different cases for each version",
  "Excluir la excepción": "Exclude the exception",
  "Mismos seis casos y criterios": "The same six cases and criteria",
  "Un nuevo conjunto tiene 2 de 4 correctos, con un caso de abstención fallido. No se conoce tráfico real.": "Two of four new answers pass. One answer fails to abstain when required. Real traffic patterns are unknown.",
  "Tasa en esos cuatro (%)": "Pass rate for these four cases (%)",
  "Alcance": "Scope",
  "Solo esa muestra, no población": "This sample only",
  "Garantía de 50 % para cada usuario": "Guaranteed 50% for every user",
  "No conviertas el porcentaje descriptivo de una muestra en una predicción de producción; separa los casos todavía sin ejecutar.": "Report the observed sample rate separately from predictions about production. Keep unexecuted cases separate.",
  "Recuerda qué significa distinguir observación de hipótesis.": "How does an observation differ from a hypothesis?",
  "¿Qué haces cuando una fuente no dice la respuesta?": "What should you do when a source does not answer the question?",
  "¿Por qué una respuesta convincente puede ser incorrecta?": "How can a convincing answer still be wrong?",
  "Construye dos criterios binarios para una respuesta de soporte.": "Write two pass/fail criteria for a support answer.",
  "¿Cuánto es 3 de 5? ¿Qué no permite concluir ese porcentaje?": "What percentage is three out of five? What conclusions cannot be drawn from that figure?",
  "Distingue una mejora y una regresión entre dos versiones.": "Explain how to identify an improvement and a regression across two versions.",
  "Un modelo genera respuestas plausibles. La evidencia para evaluar una afirmación debe venir de una fuente de referencia.": "A model generates plausible replies. To evaluate a claim, use evidence from a reference source.",
  "La inteligencia artificial reúne técnicas que permiten que un sistema realice tareas asociadas a capacidades humanas. Machine learning aprende patrones a partir de datos; deep learning utiliza redes neuronales de múltiples capas. No todos los sistemas de IA usan un LLM.": "AI covers techniques for tasks associated with human capabilities. Machine learning learns patterns from data. Deep learning uses multilayer neural networks. Many AI systems work without a large language model.",
  "Un modelo de lenguaje aprende a predecir tokens a partir de secuencias de texto. Durante el entrenamiento se ajustan parámetros; durante la inferencia el modelo usa esos parámetros para generar salidas ante una entrada. Utilizar una API no implica que estés entrenando un modelo.": "A language model learns to predict tokens from sequences of text. Training adjusts its parameters. Inference uses them to generate output. Calling an API does not in itself train a model.",
  "Un modelo de lenguaje genera texto a partir de patrones aprendidos y del contexto disponible. Puede razonar sobre información que recibe. Para afirmar que observó un sistema necesita acceso y evidencia de esa observación.": "A language model generates text from learned patterns and available context. It can reason about supplied facts. A claim that it observed a system requires access and evidence of the observation.",
  "El contexto aporta la información necesaria para una tarea. Un token puede ser parte de una palabra. Recortar el contexto puede ocultar excepciones.": "Context supplies information for a task. A token can be part of a word. Truncating context can remove an exception.",
  "Los modelos procesan fragmentos llamados tokens, cuya división depende de su tokenizador. El contexto es la entrada disponible para generar la respuesta, incluidas instrucciones y contenido de conversación. Tiene un límite que depende del modelo.": "Models process units called tokens. The tokenizer determines how the text is split. The context includes the instructions and conversation available for generation. Each model has a context limit.",
  "Tras diseñar un prompt, evalúa si produce la salida requerida en diferentes casos. Mantén constantes los datos y el modelo mientras comparas cambios en la instrucción.": "After writing a prompt, test the output on different cases. When comparing prompt changes, keep the data and model constant.",
  "Un prompt es la instrucción que recibe el modelo. El contexto incluye las reglas, ejemplos y datos que puede usar para responder. Una pregunta ambigua deja abiertas varias interpretaciones.": "A prompt tells the model what to do. Context supplies rules, examples and facts. An ambiguous question leaves several interpretations open.",
  "Una respuesta puede inventar un dato aun sin contradecir directamente la fuente. Marca como no respaldado lo que esta no permite deducir.": "A reply can invent a fact without directly contradicting the source. Flag any claim that cannot be inferred as unsupported.",
  "Una alucinación es contenido generado que carece de respaldo o contradice hechos relevantes. También puede haber omisiones, cálculos erróneos o instrucciones incumplidas. Un texto fluido no garantiza exactitud.": "A hallucination is generated content that lacks support or contradicts relevant facts. Other errors include omissions, miscalculations and missed instructions. Fluent writing is no guarantee of accuracy.",
  "Para evaluar factualidad, prepara una fuente de referencia y divide la respuesta en afirmaciones verificables. Marca cada una como respaldada, contradicha o no verificable. Si la pregunta no se puede responder con la evidencia, una abstención puede ser la salida correcta.": "To check factual accuracy, select a reference source and split the reply into claims. Mark each one as supported, contradicted or unverified. When the evidence is insufficient, declining to answer may be correct.",
  "Una alucinación es contenido generado que parece fiable pero resulta inventado o incompatible con la evidencia. La fluidez y el tono de seguridad no miden la exactitud.": "A hallucination may sound credible while inventing facts or contradicting the evidence. Neither fluency nor confidence measures accuracy.",
  "Usa una rúbrica binaria. Una respuesta pasa solo si todas sus afirmaciones están respaldadas y responde a la pregunta.": "Use a pass/fail rubric. An answer passes only if it addresses the question and all its claims are supported.",
  "Un dataset de evaluación agrupa casos con entrada, referencia y criterios. Mantener los casos independientes de las salidas reduce el sesgo y permite comparar versiones. Separa casos sencillos, casos de límite y casos adversos.": "An evaluation dataset groups inputs, references and criteria. Keep cases independent of model outputs to reduce bias. Include routine cases, boundary cases and challenging inputs.",
  "Una rúbrica concreta define cómo puntuar. Puedes valorar factualidad, seguimiento de instrucciones, formato y abstención. Un criterio binario indica pasa o falla; otros permiten puntuaciones parciales si están justificadas.": "A rubric specifies how to score a response. Consider accuracy, instruction following, format and appropriate abstention. Use pass/fail criteria or clearly defined levels for partial credit.",
  "Una rúbrica define criterios y describe cómo reconocer cada nivel de calidad. Una métrica resume los resultados obtenidos al aplicar esos criterios a un conjunto de respuestas.": "A rubric defines criteria and describes each quality level. A metric summarises the results of applying those criteria to a set of answers.",
  "Una media mejor puede esconder un retroceso en una consulta concreta. Compara las versiones sobre las mismas preguntas.": "A higher average can hide a regression on one query. Compare versions using the same questions.",
  "La evaluación automática funciona bien para condiciones deterministas, como JSON parseable, campos presentes o valores exactos. La factualidad y utilidad pueden requerir referencias, reglas específicas y revisión humana. Un modelo usado como juez también puede equivocarse.": "Automated checks work well for deterministic properties such as valid JSON, required fields and exact values. Accuracy and usefulness may require reference material, specific rules and human judgement. An AI evaluator can also be wrong.",
  "Una regresión en IA significa empeoramiento respecto a una referencia previa bajo condiciones comparables. Los modelos pueden dar respuestas diferentes en ejecuciones repetidas. Guarda la versión, instrucciones, casos y criterios, y repite casos importantes.": "An AI regression is a loss of quality under comparable conditions. Outputs may vary between runs. Keep the version, instructions, cases and criteria, and repeat important checks.",
  "Una regresión ocurre si una nueva versión empeora una capacidad que antes funcionaba. En IA la redacción puede variar entre ejecuciones correctas, así que importa comparar el significado y las reglas respetadas.": "A regression means a previously working capability has deteriorated. Correct answers may use different wording, so compare meaning and compliance with the rules.",
  "Una muestra pequeña sirve para describir casos concretos. Generalizar a todo el tráfico exige más datos representativos.": "A small sample describes particular cases. Generalising to all traffic requires more representative data.",
  "Un buen proyecto de AI Quality combina diseño de casos, criterios verificables, resultados y conclusiones útiles. Conserva el contexto de cada prueba para que otra persona pueda repetirla. Una conclusión útil incluye límites de la muestra y próximos pasos.": "A useful AI quality project combines test design, verifiable criteria, results and actionable conclusions. Preserve enough context to repeat each test. Explain sample limitations and next steps.",
  "No necesitas todavía construir un agente ni entrenar redes neuronales. El plan de los próximos módulos profundizará en JavaScript y Playwright, Python, ML, LLMs y evaluación automatizada.": "You can evaluate answers before building an agent or training a neural network. Later modules cover JavaScript, Playwright, Python, machine learning, language models and automated evaluation.",
  "Auditar una respuesta implica reconstruir qué se preguntó, qué evidencia estaba disponible y cómo se llegó al veredicto. La trazabilidad conecta cada conclusión con su fuente.": "Auditing an answer means reconstructing the question, available evidence and reasoning behind the verdict. Traceability links each conclusion to its source.",
  "9/10 en esta muestra y rúbrica": "Nine out of ten under this rubric in this sample",
  "Antes de ejecutar, predice los resultados y conserva las condiciones iniciales. Registra observado y evidencia del taller.": "Predict the results and record the initial conditions. Keep the observed outcome and supporting evidence.",
  "¿Cuándo recibiré el dinero?": "When will I get my money back?",
  "Responde sin consultar la solución. El texto de justificación se conserva, pero requiere revisión humana.": "Answer without looking at the solution. Your written explanation is saved for human review."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "Un campo entrega «08». Si sumas 2 directamente obtienes «082». Con Number(\"08\") + 2 obtienes 10. Comprueba también el tipo.": "A field returns \"08\". Adding 2 directly gives \"082\". Number(\"08\") + 2 gives 10. Check the type too.",
  "Para una edad mínima de 18, prueba 17, 18 y 19. Solo 18 distingue edad > 18 de edad >= 18.": "For a minimum age of 18, test 17, 18 and 19. Only 18 distinguishes age > 18 from age >= 18.",
  "function doble(n) { console.log(n * 2) } imprime 12 con n = 6. El código que la llama recibe undefined. Prueba a sustituir console.log por return.": "function doble(n) { console.log(n * 2) } prints 12 for n = 6. The caller receives undefined. Try replacing console.log with return.",
  "Cuenta los resultados true en [true, false, true]. El contador empieza en 0 y pasa por 1, 1 y 2. ¿Cuánto devuelve con una lista vacía?": "Count true results in [true, false, true]. The counter starts at 0 and goes through 1, 1 and 2. What does it return for an empty list?",
  "Un envío suma los portes dos veces. Con portes de 0 € el fallo se oculta. Con un pedido de 10 € y portes de 2 €, esperarías 12 € y observarías 14 €.": "Shipping is added twice. Free shipping hides the defect. For a €10 order and €2 shipping, you expect €12 and see €14.",
  "Cero aciertos en cinco pruebas da 0 %. Cero pruebas ejecutadas da null. Para 2 de 3, redondea 66,67 a 67 solo al final.": "Zero passes in five tests gives 0%. Zero executed tests gives null. For two out of three, round 66.67 to 67 only at the end.",
  "Repetir control con otro orden": "Retake with a new order",
  "No se pudo guardar el intento. Mantén esta pestaña abierta.": "Could not save this attempt. Keep this tab open."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "Retomar mi trabajo": "Resume my work",
  "Seguir el programa": "Follow the syllabus",
  "Última sesión en este navegador": "Last session in this browser",
  "Primera misión": "First assignment",
  "¿Es un fallo o falta una regla?": "Is it a defect or a missing rule?",
  "Investiga una reserva de gimnasio y decide qué preguntar antes de informar de un error.": "Investigate a gym booking and decide what to ask before reporting a defect.",
  "Borrador recuperado en este navegador. Repite la ejecución para comprobar el resultado.": "Draft restored in this browser. Run the test again to check the result.",
  "Borrador local guardado. No se incluye en el expediente hasta copiarlo al cuaderno.": "Draft saved locally. Copy it to the notebook to include it in your record.",
  "El borrador ha cambiado en otra pestaña. Copia tu texto antes de recargar.": "The draft changed in another tab. Copy your text before reloading.",
  "No se pudo guardar el borrador. Copia tu texto antes de salir.": "Could not save your draft. Copy your text before leaving.",
  "Día 1": "Day 1",
  "Día 2": "Day 2",
  "Día 3": "Day 3",
  "Día 4": "Day 4",
  "Día 5": "Day 5",
  "Día 6": "Day 6",
  "Un socio cancela a 30 minutos del inicio. La aplicación lo permite. ¿Qué puedes afirmar?": "A member cancels 30 minutes before class. The app allows it. What can you conclude?",
  "Es un fallo.": "It is a defect.",
  "Falta conocer el plazo de cancelación para justificar ese informe.": "You need the cancellation deadline to support that report.",
  "Preguntaría hasta cuándo puede cancelar.": "I would ask how late a member can cancel.",
  "Exacto. Con un límite de una hora fallaría. Con uno de 15 minutos sería correcto.": "Correct. A one-hour cutoff would make this a defect. A 15-minute cutoff would allow it.",
  "Funciona bien.": "It works correctly.",
  "Que la pantalla lo permita describe lo observado. Falta la regla para juzgarlo.": "The screen tells you what happened. You still need a rule to judge it.",
  "Queda una plaza. Solo se admite reservar una o más. Pides cero. ¿Qué esperas?": "One seat remains. Bookings require at least one seat. You request zero. What do you expect?",
  "Aceptar sin cobrar.": "Accept without charging.",
  "El mínimo es una plaza, incluso si es gratis.": "The minimum is one seat, even for free bookings.",
  "Rechazar y conservar la plaza.": "Reject and keep the seat available.",
  "Correcto. Has previsto la respuesta y el estado.": "Correct. You predicted both the response and the state.",
  "Rechazar y bloquear la plaza.": "Reject and block the seat.",
  "Una solicitud inválida no debe reducir el inventario.": "An invalid request must leave the inventory unchanged.",
  "Recibes HTTP 400. ¿Cómo compruebas el inventario?": "You receive HTTP 400. How do you check inventory?",
  "Consultar de nuevo las plazas disponibles.": "Read the available seats again.",
  "Exacto. Compara una lectura nueva con la inicial.": "Correct. Compare a fresh reading with the original.",
  "Leer solo el mensaje de error.": "Read only the error message.",
  "El error confirma el rechazo. Aún falta medir las plazas.": "The error confirms rejection. You still need a seat count.",
  "Hacer otra reserva.": "Make another booking.",
  "Otra escritura alteraría la prueba. Consulta primero las plazas.": "Another write would alter your test. Read the seat count first.",
  "Sin otros usuarios, la nueva consulta devuelve cero plazas. ¿Qué harías?": "With no other users, a fresh read shows zero seats. What would you do?",
  "Cerrar la prueba porque llegó el 400.": "Close the test because it returned 400.",
  "El código es correcto, pero ha desaparecido una plaza.": "The code is correct, but one seat has disappeared.",
  "Afirmar que falló la base de datos.": "Claim that the database failed.",
  "Has observado una pérdida. Aún desconoces su causa.": "You observed a loss. Its cause is still unknown.",
  "Informar de una plaza perdida tras el rechazo.": "Report a missing seat after rejection.",
  "Bien. Adjunta ambas lecturas y la respuesta a la solicitud.": "Good. Attach both readings and the response.",
  "Ahora se rechaza una transferencia de cero euros. ¿Qué compararías antes y después?": "A zero-euro transfer is rejected. What would you compare before and after?",
  "Los saldos de origen y destino.": "The balances of both accounts.",
  "Bien. Si la operación se rechaza, ambos saldos deben mantenerse.": "Good. Both balances must remain unchanged after rejection.",
  "Solo el saldo de origen.": "Only the source balance.",
  "Faltaría descartar un abono indebido al destino.": "You still need to rule out an incorrect credit to the destination.",
  "Solo la suma de ambos saldos.": "Only the sum of both balances.",
  "Una suma idéntica puede ocultar un movimiento entre cuentas.": "An unchanged total can hide a transfer between accounts.",
  "Tu primera decisión": "Your first decision",
  "Andén · La plaza perdida": "Platform · The missing seat",
  "Volver a intentarlo": "Try again",
  "Continuar la investigación": "Continue investigating",
  "Evidencia · 1 plaza → solicitud de 0 → HTTP 400 → 0 plazas": "Evidence · 1 seat → request for 0 → HTTP 400 → 0 seats",
  "¿Qué resultado te haría reabrir el fallo tras una corrección?": "What result would make you reopen the defect after a fix?",
  "Descargar mi informe en Markdown": "Download my Markdown report",
  "Mi criterio de reapertura": "My reopening criterion",
  "Añade un criterio antes de descargar.": "Add a criterion before downloading.",
  "Solo en este navegador. Evita incluir datos personales.": "Only in this browser. Avoid personal information."
}))map.set(key,value);
 for(const [key,value] of Object.entries({
  "Portafolio · Preparar una revisión": "Portfolio · Prepare a review",
  "Usa datos ficticios. El primer archivo solo incluye el caso y la guía de revisión. Comprueba el texto antes de compartirlo.": "Use fictional data. The first file includes only the case and review guide. Check the text before sharing.",
  "Estos borradores se guardan aparte en este navegador. Descárgalos antes de importar otra copia del expediente.": "These drafts are stored separately in this browser. Download them before importing another copy of your record.",
  "Gimnasio · Especifica el plazo de cancelación, la excepción y dos pruebas en el límite.": "Gym · Specify the cancellation deadline, the exception and two boundary tests.",
  "JavaScript · Indica la función, dos entradas y cómo comparar el tipo y el valor devueltos.": "JavaScript · Specify the function, two inputs and how to compare the returned type and value.",
  "Andén · Describe el estado inicial, la petición inválida y cómo volver a leer el inventario.": "Platform · Describe the initial state, the invalid request and how to read inventory again.",
  "Faro · Cita la política, un par de respuestas y el criterio para detectar una promesa sin respaldo.": "Faro · Cite the policy, a pair of responses and the criterion for detecting an unsupported promise.",
  "Regla · ¿Se citan la fuente y las excepciones?": "Rule · Are the source and exceptions cited?",
  "Reproducción · ¿Se puede repetir con la versión, los pasos y los datos indicados?": "Reproduction · Can you repeat it with the specified version, steps and data?",
  "Evidencia · ¿Se distinguen el resultado esperado, el observado y la comprobación independiente?": "Evidence · Are the expected result, observed result and independent check clearly distinguished?",
  "Decisión · ¿Qué impacto tiene y cuándo cambiaría el veredicto?": "Decision · What is the impact and when would the verdict change?",
  "Transferencia · ¿Qué caso diferente permite comprobar el mismo principio?": "Transfer · What different case would test the same principle?",
  "Caso reproducible sin la solución": "Reproducible case without the solution",
  "Mi evidencia, decisión y condición para revisarla": "My evidence, decision and condition for revisiting it",
  "Borrador local guardado.": "Draft saved locally.",
  "Descargar caso para revisión": "Download case for review",
  "Descargar entrega con mi decisión": "Download submission with my decision",
  "Completa el campo indicado antes de descargar.": "Complete the indicated field before downloading.",
  "Pendiente de revisión humana": "Awaiting human review",
  "Guía de revisión": "Review guide",
  "0 · Ausente. 1 · Parcial. 2 · Verificable. Justifica cada valoración por separado.": "0 · Missing. 1 · Partial. 2 · Verifiable. Justify each rating separately."
}))map.set(key,value);
 for(const [key,value] of Object.entries({"Con x = \"06\", ¿qué devuelven Number(x) + 2 y \"00\" + x, en ese orden?": "With x = \"06\", what do Number(x) + 2 and \"00\" + x return, in that order?", "8 y \"0006\"": "8 and \"0006\"", "\"062\" y \"006\"": "\"062\" and \"006\"", "8 y \"006\"": "8 and \"006\"", "La cantidad suma dos. La etiqueta conserva el cero inicial y añade el prefijo.": "The quantity increases by two. The label keeps the leading zero and adds the prefix.", "1. Con x = \"06\", ¿qué devuelven Number(x) + 2 y \"00\" + x, en ese orden?": "1. With x = \"06\", what do Number(x) + 2 and \"00\" + x return, in that order?", "50 min: 10 de diagnóstico de tipos y 40 de taller libre.": "50 min: 10 for type diagnosis and 40 for the free workshop.", "12 min: 4 de predicción, 5 de corrección y 3 de transferencia.": "12 min: 4 to predict, 5 to fix and 3 to transfer.", "23 min: contraste, corrección y reto de envío opcional.": "23 min: compare, correct and optionally try the shipping challenge."}))map.set(key,value);
 function find(key){
  if(/^Insignias de proyecto · [0-9]+[/]4$/.test(key))return key.replace('Insignias de proyecto','Project badges');
  if(/^Criterio de IA · [0-6][/]6 retos$/.test(key))return key.replace('Criterio de IA','AI judgement').replace('retos','challenges');
  if(/^[◇◆] Criterio de IA$/.test(key))return key.replace('Criterio de IA','AI judgement');
  if(/^Fundamentos de IA y evaluación · Día [1-6][/]6$/.test(key))return key.replace('Fundamentos de IA y evaluación · Día','AI foundations and evaluation · Day');
  if(/^Revisa las filas [0-9, ]+$/.test(key))return key.replace('Revisa las filas','Review rows');
  const review=key.match(/^(\d) · (Plazas|Etiqueta|Borrador|Equipo|Saldo|Turnos) · (Correcto|Revisa)$/);
  if(review)return map.get('Caso '+review[1]+' · '+review[2]).slice(5)+' · '+(review[3]==='Correcto'?'Correct':'Review');
  if(/^\d+ de 6 resueltos · \d+ aciertos · Objetivo 5\/6$/.test(key))return key.replace('de 6 resueltos','of 6 solved').replace('aciertos','correct').replace('Objetivo','Target');
  if(/^Insignias de proyecto · \d+\/3$/.test(key))return key.replace('Insignias de proyecto','Project badges');
  if(/^Pruebas web y HTTP · Día [1-6]\/6$/.test(key))return key.replace('Pruebas web y HTTP · Día','Web testing and HTTP · Day');
  if(/^Andén · Web y HTTP · DÍA [1-6]$/.test(key))return key.replace('Andén · Web y HTTP · DÍA','Platform · Web and HTTP · DAY');
  if(/^Detective web · \d+\/6 retos$/.test(key))return key.replace('Detective web','Web detective').replace('retos','challenges');
  if(/^[◇◆] Detective web$/.test(key))return key.replace('Detective web','Web detective');
  if(/^(?:0[1-6]|✓|★) /.test(key)&&map.has(key.slice(2).trim()))return key.split(' ')[0]+' '+map.get(key.slice(2).trim());
  if(/^Revisa: /.test(key)&&key.includes('. ')){
    const pos=key.indexOf('. ');
    if(map.has(key.slice(pos+2)))return 'Review: '+(map.get(key.slice(8,pos))||key.slice(8,pos))+'. '+map.get(key.slice(pos+2));
  }
  if(key.startsWith('Correcto. ')&&map.has(key.slice(10)))return 'Correct. '+map.get(key.slice(10));
  if(key.startsWith('La justificación escrita no se puntúa automáticamente. Rúbrica del entregable: '))return 'Written reasoning requires human review. Rubric: '+key.split('entregable: ')[1].split(' · ').map(x=>map.get(x)||x).join(' · ');
  const graded=key.match(/^(.+): esperado (.*); tu respuesta (.*)\.$/);
  if(graded&&map.has(graded[1]))return map.get(graded[1])+': expected '+(map.get(graded[2])||graded[2])+', your answer '+(map.get(graded[3])||graded[3])+'.';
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
