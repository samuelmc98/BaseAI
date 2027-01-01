// Ungraded examples, loaded only when opened.
window.BaseIA.StepData=[
  {
    "title": [
      "¿Cuándo llega tarde?",
      "When is it too late?"
    ],
    "values": [
      [
        "Regla · ¿Pronto?",
        "Rule · Early?"
      ],
      [
        "Caso · 45 min",
        "Case · 45 min"
      ],
      [
        "Límite · 60 min",
        "Cutoff · 60 min"
      ]
    ],
    "notes": [
      [
        "«Cancela con tiempo» admite varias interpretaciones.",
        "“Cancel early” has several possible meanings."
      ],
      [
        "Una persona cancela 45 minutos antes. ¿Qué necesitas preguntar?",
        "Someone cancels 45 minutes early. What do you need to ask?"
      ],
      [
        "Producto exige una hora. Ahora sabes que la cancelación debería rechazarse.",
        "The team requires an hour. Now you know the cancellation should be rejected."
      ]
    ]
  },
  {
    "title": [
      "La primera unidad de pago",
      "The first paid minute"
    ],
    "values": [
      [
        "9 min · 0 €",
        "9 min · €0"
      ],
      [
        "10 min · 0 €",
        "10 min · €0"
      ],
      [
        "11 min · 1 €",
        "11 min · €1"
      ]
    ],
    "notes": [
      [
        "Un parking de ejemplo regala los primeros diez minutos. Después cobra un euro por hora iniciada.",
        "A sample car park offers ten free minutes, then charges one euro per started hour."
      ],
      [
        "El límite está incluido. Comprueba el último minuto gratis.",
        "The cutoff is inclusive. Check the last free minute."
      ],
      [
        "La pareja 10 y 11 detecta un cobro adelantado o tardío.",
        "The pair 10 and 11 detects an early or late charge."
      ]
    ]
  },
  {
    "title": [
      "Un ticket que se puede repetir",
      "A reproducible ticket"
    ],
    "values": [
      [
        "Inicio · 2",
        "Start · 2"
      ],
      [
        "Editar · 5",
        "Edit · 5"
      ],
      [
        "Reabrir · 2",
        "Reopen · 2"
      ]
    ],
    "notes": [
      [
        "Crea una mesa para dos y anota su identificador.",
        "Book a table for two and record its ID."
      ],
      [
        "Guarda cinco comensales. La aplicación confirma el cambio.",
        "Save five guests. The app confirms the change."
      ],
      [
        "La misma reserva vuelve a mostrar dos. Adjunta ambas lecturas al ticket.",
        "The same booking shows two again. Attach both readings to the ticket."
      ]
    ]
  },
  {
    "title": [
      "Qué repetir tras un arreglo",
      "What to rerun after a fix"
    ],
    "values": [
      [
        "Error · ×2",
        "Defect · ×2"
      ],
      [
        "Reintento · ×1",
        "Retry · ×1"
      ],
      [
        "Normal · ×1",
        "Normal · ×1"
      ]
    ],
    "notes": [
      [
        "Al reenviar un formulario se creaban dos pedidos.",
        "Resubmitting a form used to create two orders."
      ],
      [
        "Con la corrección, el reenvío crea uno. Has confirmado el arreglo.",
        "After the fix, resubmitting creates one. You confirmed the fix."
      ],
      [
        "Un envío normal también crea uno. Esa comprobación protege el flujo habitual.",
        "A normal submission also creates one. That check protects the usual flow."
      ]
    ]
  },
  {
    "title": [
      "Lo que vio el agente",
      "What the agent saw"
    ],
    "values": [
      [
        "Aviso · OK",
        "Alert · OK"
      ],
      [
        "Lectura · ES",
        "Read · ES"
      ],
      [
        "Esperado · EN",
        "Expected · EN"
      ]
    ],
    "notes": [
      [
        "El agente cambia el idioma a inglés y ve una confirmación.",
        "The agent switches to English and sees a confirmation."
      ],
      [
        "Al reabrir el perfil, la interfaz vuelve al español.",
        "On reopening the profile, the interface returns to Spanish."
      ],
      [
        "La confirmación no basta para afirmar que el cambio persiste.",
        "The confirmation alone cannot establish that the change persists."
      ]
    ]
  },
  {
    "title": [
      "Separar el riesgo",
      "Separate the risk"
    ],
    "values": [
      [
        "Compra · Fallo",
        "Order · Fail"
      ],
      [
        "Catálogo · OK",
        "Catalogue · OK"
      ],
      [
        "Venta · Pausa",
        "Sales · Hold"
      ]
    ],
    "notes": [
      [
        "En una tienda de prueba, el total del carrito duplica los impuestos.",
        "In a test shop the basket total doubles the tax."
      ],
      [
        "El catálogo aislado muestra precios correctos y no permite comprar.",
        "The isolated catalogue shows correct prices and prevents checkout."
      ],
      [
        "Se puede mostrar el catálogo. Mantén la venta en pausa hasta verificar el total.",
        "The catalogue can be shown. Keep sales on hold until the total is verified."
      ]
    ]
  },
  {
    "title": [
      "Del formulario al cálculo",
      "From form to calculation"
    ],
    "values": [
      [
        "Entrada · \"04\"",
        "Input · \"04\""
      ],
      [
        "Number · 4",
        "Number · 4"
      ],
      [
        "+ 3 · 7",
        "+ 3 · 7"
      ]
    ],
    "notes": [
      [
        "Las comillas indican que el campo entrega texto.",
        "Quotes indicate that the field supplies a string."
      ],
      [
        "Number(\"04\") convierte el texto en el número 4.",
        "Number(\"04\") converts the string to the number 4."
      ],
      [
        "Sumar 3 ahora da 7. Sin conversión, el resultado habría sido \"043\".",
        "Adding 3 now gives 7. Without conversion the result would have been \"043\"."
      ]
    ]
  },
  {
    "title": [
      "Dos condiciones",
      "Two conditions"
    ],
    "values": [
      [
        "edad · 19",
        "age · 19"
      ],
      [
        "pago · false",
        "paid · false"
      ],
      [
        "&& · false",
        "&& · false"
      ]
    ],
    "notes": [
      [
        "El acceso exige tener 18 años o más y haber pagado. La edad cumple.",
        "Entry requires age 18 or above and payment. Age passes."
      ],
      [
        "El pago todavía no está confirmado.",
        "Payment is still unconfirmed."
      ],
      [
        "Con && deben cumplirse ambas condiciones. El acceso se rechaza.",
        "With && both conditions must hold. Entry is denied."
      ]
    ]
  },
  {
    "title": [
      "El viaje de un argumento",
      "An argument’s journey"
    ],
    "values": [
      [
        "triple(4)",
        "triple(4)"
      ],
      [
        "n × 3",
        "n × 3"
      ],
      [
        "return 12",
        "return 12"
      ]
    ],
    "notes": [
      [
        "La llamada entrega 4 al parámetro n.",
        "The call passes 4 to parameter n."
      ],
      [
        "El cuerpo calcula n * 3. Imprimir el cálculo solo escribe en consola.",
        "The body calculates n * 3. Logging the result only writes to the console."
      ],
      [
        "Con return n * 3, otra función recibe el número 12.",
        "With return n * 3, another function receives the number 12."
      ]
    ]
  },
  {
    "title": [
      "Contador por vuelta",
      "Counter by iteration"
    ],
    "values": [
      [
        "true · 0 → 1",
        "true · 0 → 1"
      ],
      [
        "false · 1 → 1",
        "false · 1 → 1"
      ],
      [
        "true · 1 → 2",
        "true · 1 → 2"
      ]
    ],
    "notes": [
      [
        "El contador empieza en cero. El primer true suma uno.",
        "The counter starts at zero. The first true adds one."
      ],
      [
        "La segunda entrada no suma ni reinicia el contador.",
        "The second entry neither increments nor resets the counter."
      ],
      [
        "La tercera suma uno. Hay dos aciertos en tres iteraciones.",
        "The third adds one. There are two passes in three iterations."
      ]
    ]
  },
  {
    "title": [
      "Localiza el primer desvío",
      "Find the first divergence"
    ],
    "values": [
      [
        "Base · 20 €",
        "Base · €20"
      ],
      [
        "+ 3 € · 23 €",
        "+ €3 · €23"
      ],
      [
        "+ 3 € · 26 €",
        "+ €3 · €26"
      ]
    ],
    "notes": [
      [
        "El pedido cuesta 20 € y el envío cuesta 3 € una sola vez.",
        "The order costs €20 with a one-time €3 shipping fee."
      ],
      [
        "El primer cálculo coincide con lo esperado. El total ya incluye el envío.",
        "The first calculation matches the expectation. Shipping is already included."
      ],
      [
        "La segunda suma eleva el total a 26 €. Revisa dónde se vuelven a aplicar los portes.",
        "The second addition brings the total to €26. Check where shipping is applied again."
      ]
    ]
  },
  {
    "title": [
      "De fracción a porcentaje",
      "From fraction to percentage"
    ],
    "values": [
      [
        "Pasan · 2/3",
        "Pass · 2/3"
      ],
      [
        "× 100 · 66,67…",
        "× 100 · 66.67…"
      ],
      [
        "Final · 67 %",
        "Final · 67%"
      ]
    ],
    "notes": [
      [
        "Dos pruebas pasan de tres ejecutadas. Si no se ejecutó ninguna, devuelve null.",
        "Two of three runs pass. If none ran, return null."
      ],
      [
        "Multiplica la fracción por cien sin redondear el cociente antes.",
        "Multiply the fraction by one hundred without rounding the quotient first."
      ],
      [
        "Redondea al final. El resultado entero es 67 %.",
        "Round at the end. The whole percentage is 67%."
      ]
    ]
  },
  {
    "title": [
      "Dos vistas del viaje 9",
      "Two views of trip 9"
    ],
    "values": [
      [
        "Inicio · 6",
        "Start · 6"
      ],
      [
        "Pantalla · 5",
        "Screen · 5"
      ],
      [
        "GET · 6",
        "GET · 6"
      ]
    ],
    "notes": [
      [
        "Antes de reservar quedan seis plazas.",
        "Six seats remain before booking."
      ],
      [
        "La pantalla descuenta una al pulsar Reservar.",
        "The screen subtracts one when Book is pressed."
      ],
      [
        "La nueva consulta devuelve seis. Registra la diferencia sin atribuir una causa.",
        "The fresh read returns six. Report the difference without assuming a cause."
      ]
    ]
  },
  {
    "title": [
      "Del botón al destino",
      "From button to destination"
    ],
    "values": [
      [
        "Reservar · 2",
        "Book · 2"
      ],
      [
        "Norte · 1",
        "North · 1"
      ],
      [
        "ID · N3",
        "ID · N3"
      ]
    ],
    "notes": [
      [
        "Hay dos botones Reservar, uno por ruta.",
        "There are two Book buttons, one per route."
      ],
      [
        "Limita la búsqueda a la sección Norte. Queda una coincidencia.",
        "Scope the search to North. One match remains."
      ],
      [
        "Comprueba N3 en la confirmación incluso si se reordenan las rutas.",
        "Check N3 in the confirmation even if the routes change order."
      ]
    ]
  },
  {
    "title": [
      "Cupo tras el rechazo",
      "Capacity after rejection"
    ],
    "values": [
      [
        "Antes · 1",
        "Before · 1"
      ],
      [
        "POST · 400",
        "POST · 400"
      ],
      [
        "Después · 0",
        "After · 0"
      ]
    ],
    "notes": [
      [
        "Queda una plaza y el contrato admite solo cantidades positivas.",
        "One seat remains and the contract accepts only positive quantities."
      ],
      [
        "Pides cero plazas. Se rechaza la petición. ¿Qué debe quedar disponible?",
        "You request zero seats. The request is rejected. What should remain available?"
      ],
      [
        "Sin otras operaciones, la consulta devuelve cero. Se ha perdido una plaza pese al rechazo.",
        "With no other operations, the read returns zero. One seat was lost despite rejection."
      ]
    ]
  },
  {
    "title": [
      "Tres filtros para un dato",
      "Three checks for a value"
    ],
    "values": [
      [
        "JSON · {\"n\":}",
        "JSON · {\"n\":}"
      ],
      [
        "Tipo · \"2\"",
        "Type · \"2\""
      ],
      [
        "Rango · −1",
        "Range · −1"
      ]
    ],
    "notes": [
      [
        "El cuerpo carece de valor después de los dos puntos. El análisis del JSON falla.",
        "The body lacks a value after the colon. JSON parsing fails."
      ],
      [
        "En un cuerpo válido, \"2\" es texto. El contrato exige un entero positivo.",
        "In a valid body, \"2\" is a string. The contract requires a positive integer."
      ],
      [
        "El número −1 es entero, pero incumple el rango. El mismo 400 puede tener distintas causas.",
        "The number −1 is an integer but out of range. The same 400 can have different causes."
      ]
    ]
  },
  {
    "title": [
      "La última plaza",
      "The last seat"
    ],
    "values": [
      [
        "A y B · 1",
        "A and B · 1"
      ],
      [
        "A · 201",
        "A · 201"
      ],
      [
        "B · 409",
        "B · 409"
      ]
    ],
    "notes": [
      [
        "Simulación ordenada. Dos clientes consultan la misma plaza.",
        "Ordered simulation. Two customers read the same available seat."
      ],
      [
        "A confirma primero. El cupo baja a cero.",
        "A confirms first. Availability falls to zero."
      ],
      [
        "B recibe un conflicto. Verifica una reserva y cero plazas. Aún falta probar solicitudes simultáneas.",
        "B gets a conflict. Check for one booking and zero seats. Simultaneous requests remain untested."
      ]
    ]
  },
  {
    "title": [
      "Qué recibe tu compañero",
      "What your colleague gets"
    ],
    "values": [
      [
        "git add · A",
        "git add · A"
      ],
      [
        "Editor · A+B",
        "Editor · A+B"
      ],
      [
        "commit · A",
        "commit · A"
      ]
    ],
    "notes": [
      [
        "Preparas un archivo que contiene el caso A.",
        "You stage a file containing case A."
      ],
      [
        "Escribes B sin volver a preparar el archivo.",
        "You write B without staging the file again."
      ],
      [
        "Un commit sin opciones registra A. B sigue en tu copia de trabajo.",
        "A plain commit records A. B remains in your working copy."
      ]
    ]
  },
  {
    "title": [
      "Qué respalda la política",
      "What the policy supports"
    ],
    "values": [
      [
        "Plazo · 14 d",
        "Limit · 14 d"
      ],
      [
        "Cerrado · Sí",
        "Sealed · Yes"
      ],
      [
        "Ingreso · ?",
        "Refund · ?"
      ]
    ],
    "notes": [
      [
        "La política admite devoluciones hasta el día 14 incluido.",
        "The policy allows returns through day 14."
      ],
      [
        "La caja sigue cerrada. Se cumple esa condición.",
        "The box is sealed. That condition is satisfied."
      ],
      [
        "El plazo de ingreso no figura en la política. Evita prometer una fecha.",
        "Refund timing is absent from the policy. Avoid promising a date."
      ]
    ]
  },
  {
    "title": [
      "Una excepción cambia el resultado",
      "An exception changes the outcome"
    ],
    "values": [
      [
        "Día · 14",
        "Day · 14"
      ],
      [
        "Cerrado · Sí",
        "Sealed · Yes"
      ],
      [
        "Abierto · No",
        "Open · No"
      ]
    ],
    "notes": [
      [
        "Usa el mismo día para comparar las dos consultas.",
        "Keep the day fixed when comparing both queries."
      ],
      [
        "Se admite el artículo cerrado en la fecha límite.",
        "The sealed item is eligible on the deadline."
      ],
      [
        "Al abrirlo se activa la exclusión. Pide al asistente que cite la excepción.",
        "Opening it triggers the exclusion. Ask the assistant to cite the exception."
      ]
    ]
  },
  {
    "title": [
      "Rastrear una cita",
      "Trace a citation"
    ],
    "values": [
      [
        "Veredicto · Sí",
        "Verdict · Yes"
      ],
      [
        "Cita · §9",
        "Source · §9"
      ],
      [
        "§9 · ?",
        "§9 · ?"
      ]
    ],
    "notes": [
      [
        "Una caja cerrada en el día 8 cumple la política.",
        "A sealed box on day 8 meets the policy."
      ],
      [
        "El asistente justifica la aceptación con una cláusula 9.",
        "The assistant cites clause 9 to justify acceptance."
      ],
      [
        "La cláusula no existe en la fuente. Corrige la cita y conserva el veredicto respaldado.",
        "The clause is absent from the source. Fix the citation and keep the supported verdict."
      ]
    ]
  },
  {
    "title": [
      "Éxito y cobertura",
      "Pass rate and coverage"
    ],
    "values": [
      [
        "Plan · 5",
        "Plan · 5"
      ],
      [
        "Ejecutados · 4",
        "Runs · 4"
      ],
      [
        "Pasan · 3",
        "Passes · 3"
      ]
    ],
    "notes": [
      [
        "Hay cinco casos previstos.",
        "Five cases are planned."
      ],
      [
        "Se ejecutan cuatro. La cobertura de ejecución es 4/5, un 80 %.",
        "Four ran. Execution coverage is 4/5, or 80%."
      ],
      [
        "Tres pasan. El éxito entre ejecutados es 3/4, un 75 %. El pendiente sigue sin veredicto.",
        "Three pass. The pass rate is 3/4, or 75%. The pending case still has no verdict."
      ]
    ]
  },
  {
    "title": [
      "El coste que oculta la media",
      "The cost hidden by the average"
    ],
    "values": [
      [
        "A · 2/5",
        "A · 2/5"
      ],
      [
        "B · 4/5",
        "B · 4/5"
      ],
      [
        "Caso 4 · 4 €",
        "Case 4 · €4"
      ]
    ],
    "notes": [
      [
        "A acierta los casos 2 y 4.",
        "A passes cases 2 and 4."
      ],
      [
        "B acierta 1, 2, 3 y 5. La media mejora. ¿Qué ha dejado de cumplir?",
        "B passes 1, 2, 3 and 5. The average improves. What stopped working?"
      ],
      [
        "El caso 4 promete una tarifa de 4 € para una devolución gratuita. Revisa ese daño antes de ampliar.",
        "Case 4 quotes €4 for a free return. Review that harm before expanding."
      ]
    ]
  },
  {
    "title": [
      "Alcance de la auditoría",
      "Audit scope"
    ],
    "values": [
      [
        "Consultas · 2",
        "Queries · 2"
      ],
      [
        "Probadas · 1",
        "Tested · 1"
      ],
      [
        "Pendientes · 1",
        "Pending · 1"
      ]
    ],
    "notes": [
      [
        "Antes de abrir el piloto, comprueba el plazo y el coste.",
        "Before opening the pilot, verify the deadline and cost."
      ],
      [
        "La consulta de plazo pasa. La respuesta sobre el coste sigue sin comprobarse.",
        "The deadline query passes. The fee response remains unchecked."
      ],
      [
        "Deja la ampliación pendiente. Un coste inventado requiere detener el piloto.",
        "Keep expansion pending. An invented charge requires stopping the pilot."
      ]
    ]
  }
];
