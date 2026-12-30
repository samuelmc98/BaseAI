// IT-011 · BR-011/012 · actividades originales, datos simulados y expediente local.
// La evidencia mide casos concretos, no certifica competencia profesional ni autoría.
window.BaseIA = window.BaseIA || {};
BaseIA.Evidence = (() => {
  'use strict';
  const ids=[2,3,5,6,8,9,10,16], rewardIds=[2,3,6,9,10,16], version=1, maxAttempts=30;
  const titles={2:'¿Puede otra persona reproducir tu incidencia?',3:'¿Cerrarías los tickets y publicarías C?',5:'Recuperación sin apuntes',6:'¿Suma números tu expresión?',8:'Recuperación · confirmación y regresión',9:'Traza el contador de casos',10:'Depura dos errores de un contador',16:'Audita una prueba sugerida por IA'};
  const time={2:'15–20 min',3:'18 min',5:'3 min',6:'12 min',8:'2 min',9:'12 min',10:'15 min',16:'15 min'};
  const initial=()=>({v:version,history:[],current:{answers:[],hints:[]}});
  const clone=x=>JSON.parse(JSON.stringify(x));
  const choice=(label,options)=>({label,options});
  const input=(label,kind='text',max=80)=>({label,kind,max});
  const question=(title,body,fields,hint='')=>({title,body,fields,hint});
  const visible=s=>typeof s==='string'&&/[\p{L}\p{N}]/u.test(s);
  const outcomes=['Rechazo','Reserva directa','Pide confirmación'];
  const classification=['Inválida','Válida'];
  const verdict=['Falla','Pasa'];
  const durations=[10,25,30,35,60,65,32];
  const reservationExpected=n=>Number.isInteger(n)&&n>=15&&n<=60&&n%5===0?(n>30?2:1):0;
  // B tiene dos defectos intencionados. Aislado del carrito y del resto del campus.
  const reservationObserved=n=>n===30?2:n===32?1:reservationExpected(n);
  const exp=durations.map(reservationExpected),obs=durations.map(reservationObserved);
  const reserveRule='Sala disponible · versión B. Se permiten 15 a 60 minutos, ambos incluidos, en incrementos de cinco. Solo por encima de 30 minutos, si la duración es válida, se solicita confirmación.';
  const reserveCauses=[['30 es válido y no supera 30; no debe pedir confirmación.','30 no es múltiplo de cinco.','Toda reserva válida pide confirmación.'],['32 es válido por estar entre 15 y 60.','32 no es múltiplo de cinco; debe rechazarse antes del umbral.','32 debe pedir confirmación por superar 30.']];
  const money=n=>(n/100).toFixed(2).replace('.',',')+' €';
  const cart=(subtotal,coupon,broken)=>{
    const discount=Math.round(subtotal*(subtotal>5000?15:coupon?10:0)/100);
    const shipping=subtotal>=(broken?7499:7500)?0:500;
    return subtotal-discount+shipping;
  };
  const candidates=[{title:'40 € con cupón (R4)',subtotal:4000,coupon:true},{title:'74,99 € sin cupón (R3)',subtotal:7499,coupon:false},{title:'Cambiar color del botón',color:true},{title:'Repetir 75 € sin cupón (ya se confirma INC-02)',subtotal:7500,coupon:false}];
  const confirmations=[{title:'INC-01 · 50 € sin cupón',subtotal:5000,coupon:false},{title:'INC-02 · 75 € sin cupón',subtotal:7500,coupon:false}];
  const selected=a=>a[0]?a[0].map(x=>candidates[+x]):[];
  const cartCases=a=>[...confirmations,...selected(a)];
  const parseMoney=s=>/^\d{1,5}(?:[.,]\d{1,2})?$/.test(s)?Math.round(Number(s.replace(',','.'))*100):NaN;
  const pairs=[['07','21'],['09','24'],['04','36'],['11','28'],['03','42'],['06','31'],['08','29'],['02','47'],['05','34'],['12','43'],['13','27'],['14','32'],['15','38'],['16','48'],['17','49'],['19','44'],['20','53'],['22','46'],['23','51'],['25','52'],['26','59'],['33','61'],['35','62'],['37','64'],['39','65'],['41','66'],['45','67'],['50','68'],['54','69'],['55','71']];
  // Intérprete deliberadamente acotado: evalúa operadores JS reales (+ y Number)
  // sin eval/new Function en el contexto del campus. El taller libre sigue disponible.
  function expression(source,x){
    const m=source.trim().replace(/;\s*$/,'').match(/^(Number\(\s*x\s*\)|x|\d{1,4}|"\d{1,4}"|'\d{1,4}')\s*(?:\+\s*(Number\(\s*x\s*\)|x|\d{1,4}|"\d{1,4}"|'\d{1,4}'))?$/);
    if(!m)return {ok:false};
    const read=t=>t==='x'?x:t.startsWith('Number')?Number(x):/^['"]/.test(t)?t.slice(1,-1):Number(t);
    const actual=m[2]?read(m[1])+read(m[2]):read(m[1]);
    return {ok:true,value:actual,type:typeof actual};
  }
  const showValue=r=>!r.ok?'Expresión no admitida. Usa x, Number(x), un número y +.':(r.type==='string'?JSON.stringify(r.value):String(r.value))+' · '+r.type;
  function debugCount(flags,start,compare){const cases=flags.map(ok=>({ok}));let count=0;for(let i=start;i<cases.length;i++){if(compare==='correct'?cases[i].ok===true:compare==='false'?cases[i].ok===false:(cases[i].ok=true))count++;}return {count,flags:cases.map(x=>x.ok)};}
  function steps(id,a,index){
    if(id===2){
      const p=durations.map((n,i)=>question('Predicción '+(i+1)+' de 7',reserveRule+'\nDuración: '+n+' minutos. No se muestran resultados de B hasta cerrar las siete predicciones.',[choice('Clasificación',classification),choice('¿Qué exige la regla?',outcomes)],'Comprueba el rango y el incremento antes de aplicar el umbral.'));
      const v=durations.map((n,i)=>question('Ejecución '+(i+1)+' de 7','Versión B · sala libre · '+n+' min.\nPredijiste: '+(outcomes[+a[i]?.[1]]??'—')+'.\nResultado observado: '+outcomes[obs[i]]+'.',[choice('Contrasta la regla con lo observado',verdict)],'Un rechazo esperado es una prueba que pasa.'));
      return [...p,...v,...[2,6].map((j,i)=>question('Diagnóstico '+(i+1)+' de 2','B · '+durations[j]+' min · observado: '+outcomes[obs[j]]+'.',[choice('Explicación funcional (sin inventar causas internas)',reserveCauses[i])],'Separa validez de la duración y umbral de confirmación.')),
        question('Redacta un ticket reproducible','Escribe tu propio ticket sobre el caso de 32 minutos. No se adjuntará la tabla ni la solución. Incluye versión y estado inicial, pasos y datos, esperado frente a observado, impacto y prioridad justificada. Añade solo las repeticiones observadas. El control de 35 min ya se ejecutó en la serie.',[input('Ticket para otra persona','textarea',2500),choice('Control de 35 minutos: ¿qué exige la regla?',outcomes)],'Imagina qué dato necesitaría un revisor que nunca ha visto la práctica.')];
    }
    if(id===3){
      const cases=cartCases(a);
      const rule='Versión ficticia C. R2: 15 % solo por encima de 50 €. R3: portes de 5 €, gratis desde 75 € de subtotal antes del descuento. R4: cupón del 10 %, solo el mayor descuento. Una unidad por caso.';
      const pick=question('Selecciona dos regresiones por riesgo',rule+'\nLos casos originales de 50 y 75 € se repetirán. Elige dos comprobaciones adicionales, antes de ver resultados, que cubran conductas antes correctas.',[choice('Primera regresión',candidates.map(q=>q.title)),choice('Segunda regresión',candidates.map(q=>q.title))],'Busca dos reglas funcionales que compartan cálculo, no una repetición ni un cambio cosmético.');
      const predict=question('Predice antes de ejecutar',rule+'\nEscribe el total esperado en euros para cada caso, con céntimos si procede. La elección queda cerrada.',cases.map(q=>q.color?choice(q.title,['Visible','Oculto']):input(q.title+' · total esperado (€)','money',8)),'Calcula descuento y portes desde el subtotal original.');
      const observed=cases.map(q=>q.color?q.title+' → visible':q.title+' → '+money(cart(q.subtotal,q.coupon,true))).join('\n');
      const judge=question('Compara la versión C con el contrato','Resultados observados:\n'+observed+'\nDecide Pasa/Falla según la regla, no según tu predicción si fue incorrecta.',cases.map(q=>choice(q.title,verdict)),'La confirmación responde por el fallo original; una regresión examina otro comportamiento.');
      const decision=question('Decisión de lanzamiento','Separa los tickets originales y el riesgo restante. Si la evidencia no alcanza, no afirmes que todo está comprobado.',[choice('INC-01 e INC-02, según las confirmaciones ejecutadas',['Mantener ambos abiertos','Cerrar ambos; los casos originales pasan','Cerrar uno sin evidencia']),choice('¿Qué hallazgo respalda la batería?',['No hay evidencia de un daño nuevo','Faltan 5 € de portes justo por debajo del umbral','El cupón ya no aplica']),choice('¿Qué recomiendas?',['Publicar porque se corrigieron los dos originales','Bloquear C, registrar la incidencia nueva y volver a probar','Reabrir sin distinguir los fallos originales']),input('Justifica tu recomendación y redacta el síntoma del nuevo ticket (o qué evidencia falta)','textarea',1500)],'Un ticket corregido no equivale a una versión lista para publicar.');
      return [pick,predict,judge,decision];
    }
    if(id===6){
      const pair=pairs[index]??pairs[0],source=a[1]?.[0]??'',runs=['18',...pair].map(value=>value+' → '+showValue(expression(source,value))).join('\n');
      return [question('Predice el valor y el tipo','En una calculadora de envío, un campo de formulario produce x = "18". El envío cuesta 5. Examina x + 5. ¿Qué devuelve JavaScript antes de corregirlo?',[input('Valor resultante (sin comillas)'),choice('Tipo',['string (texto)','number (número)','boolean'])],'Las cifras escritas en un campo de texto pueden seguir siendo texto.'),
        question('Modifica la expresión y ejecuta tres entradas','x + 5 con x = "18" produce "185" (string). La regla exige sumar 5 como número. Modifica la expresión, predice los resultados de dos entradas nuevas y ejecuta la expresión con las tres. Este evaluador acepta x, Number(x), números y +; utiliza el taller libre de Practica para código más amplio.',[input('Expresión JavaScript','expression',100),...pair.map(x=>input('Con x = '+JSON.stringify(x)+' · valor esperado','integer',8)),choice('Tipo esperado en los tres casos',['string (texto)','number (número)','boolean'])],'Convierte el dato antes de utilizar +. No escribas un resultado fijo.'),
        question('Explica qué has cambiado','Ejecución de tu expresión:\n'+runs,[choice('¿Por qué funciona la solución general?',['Se suman caracteres y después se borra uno','Number(x) convierte la entrada antes de la suma; para datos numéricos el resultado es number','Una constante funciona con cualquier entrada'])],'Comprueba si cambia el resultado cuando cambia x.')];
    }
    if(id===9){
      const flags=[true,false,true];let count=0;const expected=flags.map(ok=>(count+=Number(ok))),labels=['TC-01','TC-02','TC-03'];
      const pred=question('Traza la ejecución, sin ejecutar','const casos = [{ok: true}, {ok: false}, {ok: true}];\nlet pasan = 0;\nfor (const caso of casos) { if (caso.ok === true) pasan++; }\nAntes de ejecutar, indica por cada vuelta qué valor lee el bucle, qué contador había al entrar y cuál queda al salir.',flags.flatMap((_,i)=>[choice(labels[i]+' · caso.ok',['true','false']),input(labels[i]+' · contador antes','integer',3),input(labels[i]+' · contador después','integer',3)]),'El contador comienza en cero y solo aumenta cuando ok es true.');
      const trace=flags.map((f,i)=>labels[i]+' · '+f+' · '+(expected[i]-Number(f))+' → '+expected[i]).join('\n');
      return [pred,question('Contrasta la traza','Ejecución registrada:\n'+trace+'\nPara transferir la regla, predice la salida de una batería nueva: [{ok:false},{ok:true},{ok:false},{ok:true}].',[input('Cuántas pruebas pasan','integer',3)],'No cuentes todas las entradas: cuenta solo las que tienen ok igual a true.')];
    }
    if(id===10){
      const flags=[true,false,true,false],broken=debugCount(flags,1,'assignment'),chosen=a[1],fixed=chosen?debugCount(flags,[1,0,flags.length][+chosen[0]],['assignment','correct','false'][+chosen[1]]):null;
      return [question('Predice el síntoma','El requisito es contar solo pruebas pasadas sin modificar ningún resultado. Entrada: [{ok:true},{ok:false},{ok:true},{ok:false}].\nCódigo defectuoso:\nlet pasan = 0;\nfor (let i = 1; i < casos.length; i++) { if (casos[i].ok = true) pasan++; }\nIdentifica qué hace este código antes de ejecutar.',[input('Valor que devuelve el contador defectuoso','integer',3),choice('¿Cambia algún resultado de la batería?',['No','Sí'])],'La primera posición de un array es 0. Distingue asignación (=) de comparación (===).'),
        question('Localiza y corrige los dos errores','Observado con la entrada original: contador '+broken.count+', datos '+JSON.stringify(broken.flags)+'. Esperado: contador 2 y batería intacta. Corrige el inicio del bucle y la condición, por separado.',[choice('Inicialización',['let i = 1','let i = 0','let i = casos.length']),choice('Condición',['casos[i].ok = true','casos[i].ok === true','casos[i].ok === false']),choice('Por qué importa',['Evita saltarse el primer caso y evita asignar true a los datos','Cambia el aspecto del código pero no el resultado','Hace que se cuenten todas las pruebas'])],'Usa el índice inicial válido y una comparación que no modifique el objeto.'),
        question('Comprueba dos entradas nuevas','Ejecución de tu corrección en el caso original: '+(fixed?'contador '+fixed.count+', datos '+JSON.stringify(fixed.flags):'pendiente')+'. Predice qué debe devolver la función correcta para [{ok:true}] y [{ok:false},{ok:false}] y qué debe pasar con los datos.',[input('Primer conjunto · contador','integer',2),input('Segundo conjunto · contador','integer',2),choice('Estado original',['Se conserva','Se cambia a true'])],'Un conjunto pequeño permite aislar exactamente cada defecto.')];
    }
    if(id===16){
      return [question('Examina la prueba de IA','En la API ficticia de reservas, hay 4 plazas libres y ninguna reserva. POST /reservas con 1 plaza debe devolver 201, un identificador de reserva y descontar una plaza. La reserva debe existir una sola vez. Un asistente propone: “Enviar petición y comprobar status === 201”. ¿Qué puede concluirse?', [choice('Alcance de la prueba',['Demuestra todo el contrato','Solo demuestra el código de respuesta; no la persistencia ni el contenido','Demuestra que la reserva nunca se duplica'])],'El estado HTTP no expresa necesariamente el comportamiento de los datos.'),
        question('Diseña tres verificaciones ausentes','Elige la comprobación específica que falta en cada capa; aún no se muestra el resultado del servicio.',[choice('Respuesta JSON',['Comprobar identificador de reserva válido','Comprobar el color del botón','Repetir status 201']),choice('Estado después de la petición',['Comprobar 3 plazas libres','Comprobar que hay 4 plazas libres','Comprobar que el mensaje es largo']),choice('Persistencia',['Consultar reservas y comprobar exactamente una nueva con el identificador','Volver a enviar sin comparar','Aceptar cualquier número de reservas'])],'Piensa en respuesta, estado y datos persistidos.'),
        question('Contrasta con el servicio','Simulación de la ejecución: HTTP 201 · JSON {id: 42, plazas: 1} · consulta posterior: 4 plazas libres, dos reservas con id 42. Evalúa cada evidencia y decide.',[choice('Respuesta JSON',['Falla','Pasa']),choice('Plazas libres',['Falla','Pasa']),choice('Persistencia',['Falla','Pasa']),choice('Decisión',['Validar porque 201 es correcto','Registrar fallos de estado y duplicación, no aprobar esta prueba de negocio','Ignorar la evidencia'])],'Distingue validación del protocolo de comprobación del contrato funcional.')];
    }
    if(id===5)return [question('Caso nuevo · agenda','Una versión permite de nuevo reservar la última plaza, pero ahora envía dos avisos cuando antes enviaba uno. Sin consultar apuntes, ¿qué harías?',[choice('Decisión',['Cerrar el fallo de aforo confirmado, abrir otro ticket por duplicación y no recomendar publicar sin evaluar el riesgo','Cerrar todo y publicar','Reabrir automáticamente el fallo de aforo'])],'Distingue corrección del síntoma original de daño nuevo.'),question('Caso nuevo · exportación','V2 admite de 2 a 12 columnas, en pares. Con 7 exporta un archivo. Con 8 exporta correctamente. ¿Qué evidencia permitiría a otra persona reproducirlo?',[choice('Ticket',['Indicar que la exportación falla sin datos','V2, iniciar exportación de 7 columnas, debería rechazar por impar y genera archivo; comprobar 8 como control','Afirmar que la base de datos está rota'])],'Incluye versión, entrada exacta, acción, esperado y observado.')];
    return [question('Caso nuevo · funciones','Una función que antes rechazaba edades válidas de 18 ahora las admite, pero una función relacionada acepta 17. ¿Qué pruebas conservarías?',[choice('Propósito',['Solo el caso de 18','Repetir 18 para confirmar y probar 17 como regresión; registrar la diferencia','Cambiar los requisitos para admitir 17'])],'Conserva las condiciones de la confirmación y cubre los riesgos compartidos.')];
  }
  function validAnswer(q,a){
    if(!Array.isArray(a)||a.length!==q.fields.length||!a.every(x=>typeof x==='string'))return false;
    return q.fields.every((f,i)=>f.options?/^(0|[1-9]\d*)$/.test(a[i])&&+a[i]<f.options.length:a[i].length<=f.max&&
      (f.kind==='money'?Number.isFinite(parseMoney(a[i])):f.kind==='integer'?/^\d{1,7}$/.test(a[i]):f.kind==='expression'?expression(a[i],'18').ok:visible(a[i])));
  }
  function validateAttempt(id,a,index,complete=false){
    if(!a||Object.keys(a).sort().join(',')!=='answers,hints'||!Array.isArray(a.answers)||!Array.isArray(a.hints))return false;
    const list=steps(id,a.answers,index);if(a.answers.length>list.length||complete&&a.answers.length!==list.length)return false;
    if(!a.answers.every((v,i)=>validAnswer(list[i],v)))return false;
    if(id===3&&a.answers[0]&&a.answers[0][0]===a.answers[0][1])return false;
    return a.hints.every((n,i)=>Number.isInteger(n)&&n>=0&&n<list.length&&n<=a.answers.length&&a.hints.indexOf(n)===i);
  }
  function decode(id,raw){
    if(!ids.includes(id)||typeof raw!=='string'||raw.length>200000)return null;
    try{const x=JSON.parse(raw);if(!x||Object.keys(x).sort().join(',')!=='current,history,v'||x.v!==version||!Array.isArray(x.history)||x.history.length>=maxAttempts||!x.history.every((a,i)=>validateAttempt(id,a,i,true))||!validateAttempt(id,x.current,x.history.length))return null;return x;}catch{return null;}
  }
  function grade(id,a,index=0){
    if(!validateAttempt(id,a,index,true))return null;
    const b=a.answers;let score=0,max=0,critical=true,feedback=[];
    if(id===2){
      const classHits=exp.filter((x,i)=>+b[i][0]===Number(x!==0)).length,predHits=exp.filter((x,i)=>+b[i][1]===x).length,verdictHits=exp.filter((x,i)=>+b[7+i][0]===Number(x===obs[i])).length,causeHits=Number(b[14][0]==='0')+Number(b[15][0]==='1');
      score=3*classHits+3*predHits+2*verdictHits+7*causeHits;max=70;
      critical=[0,1,5,6].every(i=>+b[i][0]===Number(exp[i]!==0))&&[2,6].every(i=>b[7+i][0]==='0')&&causeHits===2&&b[16][1]==='2';
      feedback=durations.map((n,i)=>n+' min · esperado '+outcomes[exp[i]]+' · observado '+outcomes[obs[i]]+' · '+verdict[Number(exp[i]===obs[i])]);
    }else if(id===3){
      const cases=cartCases(b),risks=b[0].includes('0')&&b[0].includes('1');
      const checks=[risks,...cases.map((q,i)=>q.color?b[1][i]==='0':parseMoney(b[1][i])===cart(q.subtotal,q.coupon,false)),...cases.map((q,i)=>+b[2][i]===Number(q.color||cart(q.subtotal,q.coupon,false)===cart(q.subtotal,q.coupon,true))),b[3][0]==='1',b[3][1]==='1',b[3][2]==='1'];
      score=checks.filter(Boolean).length;max=checks.length;critical=score===max;
      feedback=['50 € → 55 € e INC-01 confirmado; 75 € → 63,75 € e INC-02 confirmado.','Cupón de 40 € → 41 €: pasa. 74,99 € → 63,74 € en C, pero el contrato exige 68,74 € (faltan 5 € de portes).','Cierra los dos originales con evidencia, registra una incidencia distinta y bloquea C hasta corregir y confirmar.'];
    }else if(id===6){
      const pair=pairs[index],runs=['18',...pair].map(v=>expression(b[1][0],v));
      const checks=[b[0][0]==='185',b[0][1]==='0',...pair.map((v,i)=>Number(b[1][i+1])===Number(v)+5),b[1][3]==='1',...runs.map((r,i)=>r.ok&&r.type==='number'&&r.value===Number(['18',...pair][i])+5),b[2][0]==='1'];
      score=checks.filter(Boolean).length;max=checks.length;critical=score===max;
      feedback=['Valor inicial: "185" de tipo string.','Una expresión general posible: Number(x) + 5.',...['18',...pair].map(v=>v+' → '+(Number(v)+5)+' · number')];
    }else if(id===9){
      const expected=['0','0','1','1','1','1','0','1','2'];const checks=expected.map((v,i)=>Number(b[0][i])===Number(v)).concat(Number(b[1][0])===2);score=checks.filter(Boolean).length;max=10;critical=score>=8&&checks[8]&&checks[9];feedback=['Traza correcta: true · 0 → 1; false · 1 → 1; true · 1 → 2.','En el conjunto nuevo también pasan 2. El contador mide casos pasados, no entradas.'];
    }else if(id===10){
      const checks=[Number(b[0][0])===3,b[0][1]==='1',b[1][0]==='1',b[1][1]==='1',b[1][2]==='0',Number(b[2][0])===1,Number(b[2][1])===0,b[2][2]==='0'];score=checks.filter(Boolean).length;max=checks.length;critical=score===max;feedback=['i debe comenzar en 0. La primera entrada también se tiene que comprobar.','=== true compara; = true asigna y altera el resultado.','Con ambas correcciones, [true] devuelve '+debugCount([true],0,'correct').count+' y [false,false] devuelve '+debugCount([false,false],0,'correct').count+' sin modificar las entradas.'];
    }else if(id===16){
      const checks=[b[0][0]==='1',...b[1].map((x,i)=>x==='0'),b[2][0]==='1',b[2][1]==='0',b[2][2]==='0',b[2][3]==='1'];score=checks.filter(Boolean).length;max=checks.length;critical=score===max;feedback=['El 201 y el identificador son evidencia parcial. El cupo debía bajar de 4 a 3 y debe existir una sola reserva nueva.','Una prueba generada por IA que solo verifica el estado HTTP habría pasado aunque dos obligaciones del contrato fallaron.'];
    }else{
      const correct=id===5?['0','1']:['1'];score=correct.filter((v,i)=>b[i][0]===v).length;max=correct.length;critical=score===max;
      feedback=id===5?['Confirma y cierra el fallo de aforo, registra por separado el aviso duplicado.','El ticket de V2 debe incluir 7 columnas y el control válido de 8.']:['18 confirma el arreglo; 17 revela una nueva regresión.'];
    }
    return {score,max,critical,pass:critical&&(id===2?score>=56:id===9?score>=8:score===max),assisted:a.hints.length>0,feedback};
  }
  function submit(id,s,values){const i=s.history.length,n=clone(s),q=steps(id,n.current.answers,i)[n.current.answers.length];if(!q||!validAnswer(q,values))return null;n.current.answers.push(values);return decode(id,JSON.stringify(n));}
  function hint(id,s){const n=clone(s),i=n.current.answers.length,q=steps(id,n.current.answers,n.history.length)[i];if(!q?.hint)return null;if(!n.current.hints.includes(i))n.current.hints.push(i);return decode(id,JSON.stringify(n));}
  function restart(id,s){if(!grade(id,s.current,s.history.length)||s.history.length>=maxAttempts-1)return null;return decode(id,JSON.stringify({v:version,history:[...s.history,s.current],current:{answers:[],hints:[]}}));}
  function results(id,s){return [...s.history,s.current].map((a,i)=>grade(id,a,i)).filter(Boolean);}
  function status(id,raw){const s=decode(id,raw);if(!s)return 'Sin evidencia registrada';const g=results(id,s);if(!g.length)return 'Práctica iniciada';if(g.some((x,i)=>x.pass&&!x.assisted&&(i===0||id===6)))return id===2?'Decisiones demostradas · redacción pendiente':id===6?'Práctica demostrada · caso sin pistas':[5,8].includes(id)?'Repaso superado · sin pistas':'Práctica demostrada · primer intento sin pistas';if(g.some(x=>x.pass))return 'Práctica superada con ayuda o repetición';return 'Práctica realizada · necesita repaso';}
  const ticket=(id,a)=>id===2?a.answers[16]?.[0]:id===3?a.answers[3]?.[3]:null;
  function dossier(id,raw){const s=decode(id,raw);if(!s)return '';const g=results(id,s);const lines=[titles[id]+' · '+status(id,raw),...g.map((r,i)=>'Intento '+(i+1)+': '+r.score+'/'+r.max+(r.assisted?' · con ayuda':' · sin pistas')+(r.pass?' · superado':' · repasar'))];const latest=grade(id,s.current,s.history.length)?s.current:s.history.at(-1);if(latest){const t=ticket(id,latest);if(t)lines.push('Texto del alumno (pendiente de revisión humana):\n'+t);lines.push('Respuestas registradas (datos simulados):\n'+steps(id,latest.answers,grade(id,s.current,s.history.length)?s.history.length:s.history.length-1).map((q,i)=>q.title+'\n'+q.body+'\n'+q.fields.map((f,j)=>f.label+': '+(f.options?f.options[+latest.answers[i][j]]:latest.answers[i][j])).join('\n')).join('\n'));}return lines.join('\n');}
  function mount(el,id,raw,already,save){
    let s=decode(id,raw)||initial();const body=el.querySelector('[data-evidence-body]'),msg=el.querySelector('[data-evidence-status]'),head=el.querySelector('h3'),tag=el.querySelector('small');
    const node=(name,text='',parent=body)=>{const e=document.createElement(name);e.textContent=text;parent.append(e);return e;};
    const action=(label,fn,parent=body)=>{const b=node('button',label,parent);b.type='button';b.onclick=fn;return b;};
    const addLines=text=>text.split('\n').forEach(t=>node('p',t));
    function commit(next){if(!next){msg.textContent='Revisa las respuestas o elige dos comprobaciones distintas.';return false;}const g=grade(id,next.current,next.history.length);const saved=save(JSON.stringify(next),g?.pass??false,!!g);if(!saved.ok){msg.textContent='Sin guardar. No se registró la acción ni se sumaron XP. Conserva esta pestaña y revisa el almacenamiento.';return false;}s=next;already=saved.earned;render();head.focus();return true;}
    function render(){
      body.replaceChildren();msg.textContent='';tag.textContent=(rewardIds.includes(id)?(already?'RETO · XP YA REGISTRADOS':'RETO · 20 XP AL SUPERARLO'):'REPASO · SIN XP EXTRA')+' · '+time[id];
      const i=s.history.length,a=s.current,n=a.answers.length,list=steps(id,a.answers,i),g=grade(id,a,i);
      if(g){
        node('h4',g.pass?'Práctica superada':'Necesitas repasar');const first=results(id,s)[0];
        node('p','Resultado: '+g.score+'/'+g.max+' · '+(g.assisted?'Con ayuda':'Sin pistas')+' · Primer intento: '+first.score+'/'+first.max+' ('+(first.assisted?'con ayuda':'sin pistas')+') · Intentos: '+(i+1)+'.');
        node('p',status(id,JSON.stringify(s))+'. '+(id===2?'Objetivo 56/70 y criterios críticos. La nota mide decisiones; la redacción requiere otra persona.':id===6?'La prueba verifica tres entradas, el tipo y el razonamiento en este ejercicio; no certifica dominio completo de JavaScript.':'El resultado se limita al caso simulado.'));
        if(!g.critical)node('p','Faltan criterios obligatorios. Revisa las evidencias antes de repetir.');
        const details=node('details');details.className='fold';node('summary','Contrastar respuestas y solución',details);g.feedback.forEach(t=>node('p',t,details));
        const review=node('details');review.className='fold';node('summary','Ver mis decisiones y entrega',review);list.forEach((q,k)=>{node('h4',q.title,review);q.fields.forEach((f,j)=>node('p',f.label+': '+(f.options?f.options[+a.answers[k][j]]:a.answers[k][j]),review));});
        if(id===2){const t=ticket(id,a);node('p','Redacción pendiente de revisión independiente. Comparte únicamente tu texto con otra persona. Pídele que use el reproductor sin ver el ejercicio ni esta solución. La revisión de 5 criterios no se verifica automáticamente.');action('Descargar mi ticket sin solución',()=>{const url=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='ticket-reservas.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});const link=node('a','Abrir reproductor para el revisor');link.href='labs/reservas-review.html';link.target='_blank';link.rel='noopener noreferrer';}
        if(restart(id,s))action(id===6?'Practicar con dos entradas nuevas':'Repetir práctica',()=>commit(restart(id,s)));return;
      }
      if(i)node('p','Intento '+(i+1)+' · El primer resultado se conserva.');
      const q=list[n];node('h4',q.title);node('p','Paso '+(n+1)+' de '+list.length);addLines(q.body);
      const form=node('form');form.noValidate=true;
      const controls=q.fields.map(f=>{const label=node('label',f.label,form);let control;
        if(f.options){control=node('select','',label);const opt=node('option','Elige…',control);opt.value='';f.options.forEach((t,j)=>{const o=node('option',t,control);o.value=String(j);});}
        else{control=node(f.kind==='textarea'?'textarea':'input','',label);control.maxLength=f.max;if(f.kind==='textarea')control.rows=5;else{control.type='text';if(['integer','money'].includes(f.kind))control.inputMode=f.kind==='money'?'decimal':'numeric';if(f.kind==='expression'){control.spellcheck=false;control.autocapitalize='off';control.className='evidence-code';}}}
        control.required=true;control.oninput=()=>control.removeAttribute('aria-invalid');return control;});
      const go=node('button',id===6&&n===1?'Ejecutar expresión':id===3&&n===1?'Ejecutar casos':'Guardar y continuar',form);go.type='submit';
      form.onsubmit=e=>{e.preventDefault();const values=controls.map(c=>c.value.trim());if(!validAnswer(q,values)){const first=controls.find((c,j)=>!validAnswer({fields:[q.fields[j]]},[values[j]]));first?.setAttribute('aria-invalid','true');first?.focus();msg.textContent='Completa los campos con datos válidos. En importes usa euros; en código, la sintaxis indicada.';return;}commit(submit(id,s,values));};
      if(q.hint){if(a.hints.includes(n))node('p','Pista: '+q.hint);else action('Ver pista (intento asistido)',()=>{
        const drafts=controls.map(c=>c.value);const next=hint(id,s);if(commit(next)){const fresh=body.querySelectorAll('form select, form textarea, form input');fresh.forEach((c,j)=>{c.value=drafts[j]??'';});}
      });}
    }
    render();
  }
  return {ids,rewardIds,titles,time,initial,decode,steps,grade,submit,hint,restart,status,dossier,mount,reservationExpected,reservationObserved,cart,expression,debugCount};
})();
