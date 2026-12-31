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
 const log=line=>line.replace(/^(PASA|FALLA) · Caso (\d+) · /,(_,state,n)=>(state==='PASA'?'PASS':'FAIL')+' · Case '+n+' · ').replace(/^(PASS|FAIL)( · Case \d+ · )esperado (.*?) · obtenido /,'$1$2expected $3 · actual ');
 function find(key){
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
  if(map.has(key))return map.get(key);
  if(/^Caso #\d+/.test(key))return key.replace('Caso','Case').replace('edad','age').replace('pago','payment').replace('Predijiste','Predicted').replace('Observado','Actual').replaceAll('Confirmada','Confirmed').replaceAll('Rechazada','Rejected').replaceAll('ocup.','occupied');
  if(/^\d+\. (Crear|Editar|Cancelar)/.test(key))return key.replace('Crear','Create').replace('Editar','Edit').replace('Cancelar','Cancel');
  if(/^#\d+ · Ficha/.test(key))return key.replace('Ficha','Card').replace('Detalle','Details');
  if(/^[A-Z]\d+ ●$/.test(key))return key;
  if(key.includes('Criterio QA'))return key.replace('Criterio QA','QA judgement').replace('retos','challenges');
  if(/^(PASA|FALLA) · Caso/.test(key))return log(key);
 }
 find.log=log;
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
  "Calentamiento BVA: ⟦0⟧ · Auditoría IA: ⟦1⟧/6 (inventada: ⟦2⟧) · Fallo oculto reproducido: ⟦3⟧.",
  "Boundary value warm-up: ⟦0⟧ · AI audit: ⟦1⟧/6 (fabrication identified: ⟦2⟧) · Hidden failure reproduced: ⟦3⟧."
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
