window.BaseIA.Taller = (() => {
 const {projects,rules,snippets,facts}=BaseIA.Practicas;
 const states=['Nuevo','Preparando','En reparto','Entregado','Cancelado'];
 const money=c=>(c/100).toFixed(2).replace('.',',')+' €';
 function simulate(w,v){
   const {n,version}=v;
   switch(w){
    case 0:{
      if(n>4)return 'Pedido bloqueado · Stock insuficiente';
      const total=Math.round(v.price*100)*n;
      const rate=(version==='A'?total>=5000:total>5000)?15:v.flag?10:0;
      const discount=Math.round(total*rate/100);
      const shipping=(version==='A'?total>7500:total>=7500)?0:500;
      return 'Subtotal '+money(total)+' · Descuento '+money(discount)+' · Portes '+money(shipping)+' · Total '+money(total-discount+shipping);
    }
    case 4:return n>2?'Reserva bloqueada por ocupación':'Estancia '+money(v.nights*8000)+' · Devolución '+money((v.nights-(v.hours<48?1:0))*8000);
    case 5:{
      const error=!v.flag?'Sin verificar':n<=0?'Importe no positivo':(version==='A'?n>=500:n>500)?'Excede el límite':n>v.balance?'Saldo insuficiente':'';
      return (error||'Aceptada')+' · Saldo final '+money((v.balance-(error?0:n))*100);
    }
    case 7:{
      const valid=n>=1&&n<=(version==='A'?3:4)&&n<=v.balance;
      return (valid&&v.flag?'Venta confirmada':'Rechazado')+' · Plazas restantes '+(v.balance-(valid&&(v.flag||version==='B')?n:0));
    }
   }
 }
 function advance(current,event,version){
   if(event==='Cancelar'&&(current<2||(version==='A'&&current===2)))return 4;
   if(current<3&&['Preparar','Enviar','Entregar'][current]===event)return current+1;
   return current;
 }
 function api(route,body,left){
   const trip={id:7,origen:'Girona',destino:'Barcelona',plazas:left};
   if(route==='GET /viajes')return [200,[trip],left];
   if(route==='GET /viajes/7')return [200,trip,left];
   if(route!=='POST /reservas')return [404,'Viaje ausente',left];
   let n;
   try{n=JSON.parse(body)?.plazas;}catch{}
   if(!Number.isInteger(n)||n<=0)return [400,'Se exige un entero positivo',left];
   return n>left?[409,'Sin plazas',left]:[201,{id:3-left,plazas:n},left-n];
 }
 // Las actividades usan los mismos motores que el simulador libre.
 function activity(w,d){
   const test=(label,data)=>[label,simulate(w,{version:'B',n:1,...data})];
   const pair=(list,fn)=>list.flatMap(x=>['A','B'].map(v=>fn(x,v)));
   const bank=(n,version='B',balance=800,flag=true)=>test(version+' · '+n+' € de '+balance+(flag?' verificados':' sin verificar'),{n,balance,flag,version});
   const booking=(nights,hours,n=2)=>test(nights+' noches · '+hours+' h · '+n+' huéspedes',{n,nights,hours});
   const ticket=(n,balance,flag,version='B')=>test(version+' · '+n+' entradas / '+balance+' plazas · pago '+(flag?'aceptado':'rechazado'),{n,balance,flag,version});
   const grid=[1,2,4].flatMap(n=>[2,5].flatMap(b=>[true,false].map(f=>ticket(n,b,f)))).concat([ticket(0,5,true),ticket(5,5,true),ticket(3,3,true)]);
   const file=(title,labels,rows=[])=>({title,labels,rows});
   const classify=(title,options,questions)=>({title,options,questions});
   const verdict=['Recomendar','Bloquear','Pedir más evidencia'];
   const matrix=(title,rows,labels)=>file(title,labels,rows);
   const report=['Versión y pasos mínimos','Esperado frente a observado','Impacto y prioridad'];
   const decide=['Decisión y versión','Evidencias que la respaldan','Qué queda por comprobar'];
   const k=w*6+d;
   switch(k){
    case 12:return file('Explora el catálogo',['¿En qué se diferencian lista y detalle?','Origen, destino y plazas']);
    case 13:return file('Inspecciona el botón del viaje',['Rol y nombre accesible','Selector propuesto','Resultado al actuar con el teclado']);
    case 14:return file('Construye tres peticiones',['Respuesta con una plaza','Respuesta con cero','Respuesta con tres tras reiniciar']);
    case 15:return file('Encuentra el error de tipo',['Qué cambia entre los dos JSON','Estado antes y después del rechazo'],['"1"','1'].map(x=>{const [status,obj,left]=api('POST /reservas','{"plazas":'+x+'}',2);return ['POST · plazas = '+x,status+' · '+JSON.stringify(obj)+' · 2 → '+left+' plazas'];}));
    case 16:return file('Agota el último billete',['Secuencia de peticiones','Qué aserción detectaría una sobreventa']);
    case 18:return classify('Contrasta las dos respuestas',['Respaldada','Contradice la política'],[['A · '+facts[0][1],1],['B · '+facts[0][2],0]]);
    case 19:return file('Redacta el contexto del asistente',['Regla y excepción','Petición con formato de salida','Cómo tratar información ausente'],[['Caso 2 · '+facts[1][0],facts[1].slice(1,3).join(' / ')]]);
    case 20:return file('Localiza una afirmación inventada',['Cita sin respaldo','Dato que falta','Tu respuesta prudente'],[['Caso 3 · '+facts[2][0],facts[2].slice(1,3).join(' / ')]]);
    case 21:return classify('Puntúa al asistente A',['Pasa','Falla'],facts.map(r=>[r[0]+' → '+r[1],r[3]?0:1]));
    case 22:return classify('Busca regresiones en B',['Mejora','Regresión','Sin cambio de veredicto'],facts.map(r=>[r[0]+' · A: '+r[1]+' · B: '+r[2],r[3]===r[4]?2:r[4]?0:1]));
    case 23:return file('Informe de evaluación',["Decisión inicial y riesgo principal", "Matriz de cinco casos con veredictos A y B y regla aplicable", "Aciertos y porcentajes en A y B", "Dos consultas inéditas con resultado esperado y estado de ejecución", "Control verificado y riesgo residual", "Decisión final, alcance y criterio de parada"]);
    case 24:return file('Entrevista al hotel',['Pregunta sobre plazo','Pregunta sobre importe','Pregunta sobre excepciones'],[booking(2,47),booking(2,48)]);
    case 25:return matrix('Escribe criterios de aceptación',[47,48,49].map(h=>booking(2,h)),['Dado…','Cuando…','Entonces…']);
    case 26:return {title:'Prioriza por riesgo',risks:['Doble cobro · 5 × 3','Ocupación · 4 × 4','Errata · 1 × 5'],rows:[booking(2,48,2),booking(2,48,3)]};
    case 27:return file('Desmonta una generalización',['Hipótesis de la IA','Contraejemplo','Regla corregida'],[booking(3,24),booking(1,24)]);
    case 28:return file('Reproducción sin apuntes',['Predicción','Resultado de los dos intentos','Efecto de añadir un huésped']);
    case 29:return file('Mapa de trazabilidad',[1,2,3,4,5].map(i=>'R'+i+' · criterio, prueba y riesgo').concat('Pregunta de negocio pendiente'));
    case 30:return classify('Agrupa importes',['No positivo','Admitido','Excede el límite'],[[-1,0],[0,0],[40,1],[501,2]].map(([n,v])=>[n+' € con saldo 800 y verificación',v]));
    case 31:return matrix('Localiza la frontera de 500 €',pair([499,500,501],bank),['Predicción para 500','Versión que falla','Prueba que conservarías']);
    case 32:return file('Informe de regresión bancaria',report,pair([199,200,201],(n,v)=>bank(n,v,200)).concat(pair([500],bank)));
    case 33:return file('Amplía la cobertura de la IA',['Riesgo ausente','Primer caso nuevo y resultado','Segundo caso nuevo y resultado']);
    case 34:return matrix('Resuelve ocho combinaciones',[true,false].flatMap(f=>[20,100].flatMap(b=>[10,60].map(n=>bank(n,'B',b,f)))),['Predicción de aceptadas','Recuento real','Condición que domina la decisión']);
    case 35:return file('Suite bancaria mínima',['Caso de límite','Caso de saldo','Caso de verificación','Evidencia comparada A y B']);
    case 36:return file('Planifica una exploración',['Hipótesis','Ruta 1','Ruta 2','Qué descubriste']);
    case 37:return classify('Reconstruye el recorrido',['Permitido','Bloqueado'],[['Nuevo → Entregado',1],['Nuevo → Preparando',0],['Preparando → En reparto',0],['En reparto → Entregado',0]]);
    case 38:return file('Reproduce la diferencia A/B',report,['A','B'].map(v=>{let s=0;return ['Versión '+v,['Preparar','Enviar','Cancelar'].map(op=>op+' → '+states[s=advance(s,op,v)]).join(' · ')];}));
    case 39:return classify('Audita el informe de IA',['Puede cancelar','Debe bloquear'],states.map((s,i)=>[s,i<2?0:1]));
    case 40:return {title:'Minimiza el recorrido',steps:['Entregar','Preparar','Enviar','Cancelar']};
    case 41:return file('Ficha de incidencia final',[...report,'Retest y recorrido de entrega válido']);
    case 42:return matrix('Pruebas rápidas de taquilla',[ticket(1,5,true,'A'),ticket(4,5,true,'A'),ticket(1,5,false,'A')],['Resultados críticos','¿Continuarías probando?']);
    case 43:return file('Diseña tu plan de quince casos',['Qué riesgo cubre cada grupo','Por qué añadiste tres casos extra'],grid.map(([name])=>[name,'Sin ejecutar · define el esperado.']));
    case 44:return matrix('Contrasta el arreglo y la regresión',['A','B'].flatMap(v=>[ticket(4,5,true,v),ticket(1,5,false,v)]),['Arreglo confirmado','Nueva regresión','Consecuencia']);
    case 45:return file('Comprueba el inventario',['Mensaje esperado','Aforo posterior esperado y real','Qué omitió la IA'],[ticket(2,5,false)]);
    case 46:return matrix('Audita la versión B',grid,decide);
    case 47:return file('Dictamen de la auditoría',['Incidencia A','Incidencia B','Decisión por versión','Tres pruebas pendientes para C']);
   }
 }
 const qaDays=[
  ['Control de stock','R1 · Hay cuatro unidades. Acepta de una a cuatro y bloquea pedidos superiores.','Estado del pedido',['Aceptado','Bloqueado'],[[20,4],[20,5]]],
  ['Diseño de casos','R2 · Solo los subtotales superiores a 50 € reciben un 15 %. Usa una unidad sin cupón.','Promoción',['Sin descuento','Con descuento'],[[null],[null],[null]]],
  ['Informe de incidencia','R3 · Portes de 5 €, gratis desde 75 € de subtotal antes de descuentos.','Portes',['5 €','Gratis'],[[74.99],[75],[75.01]]],
  ['Revisión de la versión B','R1 · Hasta cuatro unidades. R2 · 15 % solo por encima de 50 €. R3 · Portes gratis desde 75 €, si no 5 €. R4 · Cupón del 10 %, solo el mayor descuento.','Propósito de la prueba',['Humo','Confirmación','Regresión'],[[10,2],[50],[75],[40,1,true]]],
  ['Auditoría de una sugerencia','R2 · 15 % por encima de 50 €. R4 · Cupón del 10 %. Solo se aplica el mayor descuento.','Porcentaje de descuento',['0 %','10 %','15 %','25 %'],[[80,1,false],[80,1,true],[40,1,true]]],
  ['Informe de salida','R1 · Máximo cuatro unidades. R2 · 15 % si supera 50 €. R3 · Portes gratis desde 75 €. Usa un subtotal de 75 € o más y redondea el descuento al céntimo.','Total final (€)',[],[[null,null]]]
 ];
 function qaCase(d,i,price,n){
  const [p,count=1,flag=false]=qaDays[d][4][i];
  const version=d<3?'A':'B',unit=p??price,qty=count??n;
  const subtotal=Math.round(unit*100)*qty;
  const expected=[i,Number(subtotal>5000),Number(subtotal>=7500),[0,1,1,2][i],i===2?1:2,subtotal-Math.round(subtotal*15/100)][d];
  const observed=simulate(0,{version,n:qty,price:unit,flag});
  const pass=[!i?!observed.includes('bloqueado'):observed.includes('bloqueado'),observed.includes('Descuento '+money(subtotal>5000?Math.round(subtotal*.15):0)),observed.includes('Portes '+money(subtotal>=7500?0:500)),observed.includes('Total '+money([2500,5500,6375,4100][i])),observed.includes('Descuento '+money(i===2?400:1200)),observed.includes('Total '+money(expected))][d];
  return {expected,observed,pass,label:'TC-'+(d+1)+'.'+(i+1)+' · '+version+' · '+qty+' × '+money(Math.round(unit*100))+(flag?' con cupón':' sin cupón')};
 }
 function qaHtml(d,h){
  const [title,rule,label,opts,items]=qaDays[d];
  const choose=(key,caption,list)=>'<label>'+caption+'<select name="'+key+'"><option value="">Elige…</option>'+list.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></label>';
  const amount=(key,caption)=>'<label>'+caption+'<input type="number" step="0.01" min="0.01" max="'+(key==='e0'?340000:100000)+'" name="'+key+'"></label>';
  const transfer=d===5?'<fieldset><legend>Cambio de requisito · solo diseño</legend><p>Para una campaña futura se proponen portes gratuitos solo por encima de 90 €. Elige tres subtotales consecutivos al céntimo que distingan esta regla de «desde 90 €». Escríbelos en cualquier orden. Esta campaña todavía no se ejecuta en B.</p>'+[0,1,2].map(i=>amount('new'+i,'Subtotal '+(i+1)+' (€)')+choose('free'+i,'Portes previstos',['5 €','Gratis'])).join('')+'</fieldset>':'';
  const cards=items.map(([p,n=1,flag],i)=>'<fieldset><legend>TC-'+(d+1)+'.'+(i+1)+' · '+(d<3?'A':'B')+'</legend>'+
   (p===null?amount('p'+i,d===1?['Justo por debajo (€)','En el límite (€)','Justo por encima (€)'][i]:'Precio unitario (€)'):'<p>'+n+' × '+money(Math.round(p*100))+(flag?' con cupón':' sin cupón')+'</p>')+
   (d===5?'<label>Unidades<input type="number" min="2" max="4" name="qty"></label>':'')+
   (opts.length?choose('e'+i,label,opts):amount('e0',label))+
   (d===3?amount('total'+i,'Total esperado (€)'):'')+
   '<div hidden data-observed="'+i+'"><p></p>'+choose('v'+i,'Tu veredicto',['Pasa','Falla'])+'</div></fieldset>').join('');
  return '<section class="workshop"><small>'+h(projects[0][0])+' · VERSIÓN '+(d<3?'A':'B')+'</small><h3>'+title+'</h3><p>'+rule+'</p><form data-lab><div class="daily"><strong>1 · ¿Qué debería pasar?</strong>'+transfer+cards+
   '<button type="button" data-stage="run">Ejecutar pruebas</button><button type="button" data-stage="reset">Cambiar datos</button><p role="status" data-result-msg></p>'+
   '<div hidden data-verdict><strong>2 · Compara cada resultado con la regla</strong><p>Marca Pasa o Falla en cada caso. Un rechazo previsto cuenta como prueba superada.</p><button type="button" data-stage="judge">Comprobar veredictos</button></div>'+
   '<div hidden data-report><details class="fold"><summary>Consultar resultados</summary><pre data-recap></pre></details><strong>3 · Escribe tu informe</strong>'+BaseIA.enero[0].lessons[d].report.map((q,i)=>'<label>'+h(q)+'<textarea rows="3" maxlength="1200" name="r'+i+'"></textarea></label>').join('')+
   '<p>Los casos ya están corregidos. Explica tu decisión con tus propias palabras.</p><button type="button" data-stage="save">Guardar y revisar →</button></div><p role="status" data-feedback></p><small data-draft-status></small></div></form></section>';
 }
 function qaBind(root,form,d,onSaved,draft,onDraft){
  const [,rule,,options,items]=qaDays[d],field=k=>form.elements.namedItem(k),q=s=>form.querySelector(s);
  const msg=q('[data-result-msg]'),feedback=q('[data-feedback]'),show=(s,b)=>q(s).hidden=!b;
  let results=[],judged=false;
  form.onsubmit=e=>e.preventDefault();
  const controls=()=>form.querySelectorAll('input[name],select[name],textarea[name]');
  function storeDraft(){
    if(!onDraft)return;
    const values=Object.fromEntries(Array.from(controls(),el=>[el.name,el.value]));
    const ok=onDraft(JSON.stringify({phase:judged?2:results.length?1:0,values}));
    const status=q('[data-draft-status]');
    if(status)status.textContent=ok?'Borrador guardado':'Sin guardar. Conserva una copia antes de salir.';
  }
  let reportErrors=false;
  function validateReport(){
    const missing=[];
    feedback.id='report-errors-'+d;
    BaseIA.enero[0].lessons[d].report.forEach((label,i)=>{
      const input=field('r'+i);
      // Check presence only. Preserve joiners and marks inside actual answers.
      if(/[^\s\p{C}\p{M}\p{Default_Ignorable_Code_Point}\u2800]/u.test(input.value)){
        input.removeAttribute?.('aria-invalid');
        input.removeAttribute?.('aria-describedby');
      }else{
        missing.push({input,label});
        input.setAttribute?.('aria-invalid','true');
        input.setAttribute?.('aria-describedby',feedback.id);
      }
    });
    feedback.textContent=missing.length?'Completa estos apartados del informe: '+missing.map(x=>x.label).join(' · '):'';
    reportErrors=missing.length>0;
    return missing[0]?.input;
  }
  form.oninput=()=>{
    if(judged && reportErrors)validateReport();
    storeDraft();
  };
  form.onclick=e=>{
   const action=e.target.closest('[data-stage]')?.dataset.stage;
   processStage(action);
   if(['run','reset','judge'].includes(action))storeDraft();
  };
  function processStage(action,restoring=false){
   if(!action)return;
   feedback.textContent='';
   if(action==='reset'||action==='run'){results=[];judged=false;}
   if(action==='reset'){
    results=[];msg.textContent='';
    for(const node of form.querySelectorAll('input,select'))node.disabled=false;
    for(const node of form.querySelectorAll('[data-observed]'))node.hidden=true;
    items.forEach((_,i)=>field('v'+i).value='');
    show('[data-verdict]',false);show('[data-report]',false);show('[data-stage="run"]',true);return;
   }
   if(action==='run'){
    for(const input of form.querySelectorAll('input'))if(!input.value||!input.checkValidity()){input.focus();msg.textContent='Completa los importes con céntimos y usa cantidades válidas.';return;}
    if(d===1&&items.some((_,i)=>Math.round(field('p'+i).valueAsNumber*100)!==4999+i)){msg.textContent='Revisa la frontera. Resta y suma un solo céntimo al umbral de R2.';return;}
    if(d===5){
      const picks=[0,1,2].map(i=>[Math.round(field('new'+i).valueAsNumber*100),field('free'+i).value]).sort((a,b)=>a[0]-b[0]);
      if(picks.some(([price,fee],i)=>price!==8999+i||fee!==(i===2?'1':'0'))){msg.textContent='Revisa el nuevo umbral y si la igualdad está incluida. Distingue la regla propuesta de la que usa B.';return;}
    }
    if(d===5&&Math.round(field('p0').valueAsNumber*100)*field('qty').valueAsNumber<7500){msg.textContent='Elige un pedido que active los portes gratuitos actuales.';return;}
    const rows=items.map((_,i)=>qaCase(d,i,field('p'+i)?.valueAsNumber,field('qty')?.valueAsNumber));
    const wrong=rows.findIndex((r,i)=>field('e'+i).value===''||(d===5?Math.round(field('e0').valueAsNumber*100):Number(field('e'+i).value))!==r.expected||d===3&&Math.round(field('total'+i).valueAsNumber*100)!==[2500,5500,6375,4100][i]);
    if(wrong!==-1){msg.textContent='Revisa TC-'+(d+1)+'.'+(wrong+1)+'. '+['El máximo se incluye.','Superior excluye la igualdad.','Desde incluye la igualdad.','Relaciona propósito y caso. Calcula el descuento antes de sumar los portes.','Compara ambos descuentos sin sumarlos.','Aplica el 15 % al subtotal y redondea el descuento.'][d];return;}
    results=rows;
    for(const node of form.querySelectorAll('input,select'))node.disabled=!node.name.startsWith('v');
    rows.forEach((r,i)=>{const box=q('[data-observed="'+i+'"]');box.hidden=false;box.querySelector('p').textContent='Observado · '+r.observed;});
    show('[data-stage="run"]',false);show('[data-verdict]',true);msg.textContent='Esperados correctos. Revisa los resultados en cada ficha.';if(!restoring)field('v0').focus();return;
   }
   if(action==='judge'){
    judged=false;
    if(results.length!==items.length)return;
    const bad=results.findIndex((r,i)=>field('v'+i).value!==(r.pass?'0':'1'));
    if(bad!==-1){feedback.textContent='Revisa TC-'+(d+1)+'.'+(bad+1)+'. ¿Coinciden el esperado y lo observado?';field('v'+bad).focus();return;}
    judged=true;
    const recap=q('[data-recap]');
    if(recap)recap.textContent=results.map(r=>r.label+' · '+r.observed+' · '+(r.pass?'PASA':'FALLA')).join('\n');
    show('[data-report]',true);show('[data-verdict]',false);results.forEach((_,i)=>field('v'+i).disabled=true);msg.textContent='Veredictos correctos. Completa el informe.';if(!restoring)field('r0').focus();return;
   }
   if(action==='save'){
    if(!judged||results.length!==items.length)return;
    const labels=BaseIA.enero[0].lessons[d].report;
    const invalid=validateReport();
    if(invalid){invalid.focus();return;}
    const report=[rule,...(d===5?["Campaña futura · Diseño sin ejecutar · 89,99 € y 90 € con portes de 5 €, 90,01 € gratis."]:[]),...results.map((r,i)=>r.label+' · Esperado: '+(options[r.expected]??money(r.expected))+(d===3?' · '+money([2500,5500,6375,4100][i]):'')+' · '+r.observed+' · '+(r.pass?'PASA':'FALLA')),...labels.map((x,i)=>x+' · '+field('r'+i).value.trim())].join('\n');
    const notes=root.querySelector('[data-notes]');
    const duplicate=notes.value.includes(report);
    if(!duplicate){
      if(notes.value.length+report.length+2>20000){feedback.textContent='Falta espacio en el cuaderno. Exporta una copia antes de editar.';return;}
      notes.value=[notes.value,report].filter(Boolean).join('\n\n');
    }
    // Only the validated workshop can issue a receipt, including on retry.
    feedback.textContent=duplicate?'El informe ya está en el cuaderno.':'Informe añadido al cuaderno.';
    const status=q('[data-draft-status]');
    if(status)status.textContent='';
    onSaved?.(report);
   }
  }
  if(draft){
    const {values,phase}=JSON.parse(draft);
    for(const el of controls())if(Object.hasOwn(values,el.name))el.value=values[el.name];
    // Recompute observed results and verify answers. Never replay a submission.
    if(phase>=1)processStage('run',true);
    if(phase===2&&results.length)processStage('judge',true);
    const status=q('[data-draft-status]');
    if(status)status.textContent='Borrador recuperado. Falta entregar el informe.';
  }
 }
 function html(w,d,h){
  if(w===0)return qaHtml(d,h);
  const input=(key,label,value,min=0,step=1)=>'<label>'+label+'<input type="number" name="'+key+'" min="'+min+'" max="100000" required step="'+step+'" value="'+value+'"></label>';
  const flag=(name,on=true)=>'<label><input name="flag" type="checkbox" '+(on?'checked':'')+'> '+name+'</label>';
  const pick=(key,label,opts)=>'<label>'+label+'<select name="'+key+'">'+opts.map(x=>'<option>'+h(x)+'</option>').join('')+'</select></label>';
  const version=pick('version','Versión',['A','B']);
  const act=x=>'<button type="button" class="secondary" data-op="'+h(x)+'">'+h(x)+'</button>';
  let body='';
  switch(w){
   case 1:{
    const [code,values]=snippets[d];
    body='<label>Código JavaScript<textarea name="source" rows="7" maxlength="10000" spellcheck="false">'+h(code)+'</textarea></label><p>Entradas · '+h(JSON.stringify(values))+'</p>'+act('Probar función')+'<iframe sandbox="allow-scripts" title="Ejecución aislada" hidden src="labs/runner.html?v=br015"></iframe>';break;
   }
   case 2:body=d===5?'<label>README.md<textarea name="readme" rows="5"></textarea></label>'+['git diff','git add README.md','git commit'].map(act).join(''):'<p>Girona → Barcelona · Viaje 7</p>'+act('Ver viaje')+'<code>&lt;button&gt;Ver viaje&lt;/button&gt;</code>'+pick('route','Petición',['GET /viajes','GET /viajes/7','GET /viajes/99','POST /reservas'])+'<label>Cuerpo JSON de POST<input name="body" value="{&quot;plazas&quot;:1}"></label>'+act('Enviar petición')+act('Reiniciar');break;
   case 3:body='<p>Marca las respuestas que cumplen la política. Deja sin marcar las incorrectas.</p>'+facts.map(([q,a,b],i)=>'<fieldset><legend>'+(i+1)+' · '+h(q)+'</legend>'+['A','B'].map((k,j)=>'<label><input type="checkbox" name="'+k+i+'"> '+k+' · '+h(j?b:a)+'</label>').join('')+'</fieldset>').join('')+act('Contrastar matriz');break;
   case 4:body=input('n','Huéspedes',2,1)+input('nights','Noches',2,1)+input('hours','Horas de antelación',48)+act('Simular cancelación');break;
   case 5:body=version+input('balance','Saldo inicial (€)',800)+input('n','Importe (€)',500,-100000)+flag('Verificada')+act('Simular transferencia');break;
   case 6:body=version+'<strong data-order>Nuevo</strong>'+['Preparar','Enviar','Entregar','Cancelar','Reiniciar'].map(act).join('');break;
   case 7:body=version+input('balance','Plazas libres',5)+input('n','Entradas',1)+flag('Pago aceptado')+act('Simular compra');break;
  }
  const task=activity(w,d);
  const title=task?.title||BaseIA.Practicas.lessons[w][d][0];
  const field=(label,i)=>'<label>'+h(label)+'<textarea rows="2" name="entry'+i+'" maxlength="1000"></textarea></label>';
  const items=task?.rows||[];
  const batch=items.length?'<p>Escribe tu predicción en cada fila. '+(w===7&&d===1?'Guarda el plan sin ejecutarlo.':'Después ejecuta la serie para comparar.')+'</p>'+items.map(([name],i)=>'<label>'+h(name)+'<input type="text" name="case'+i+'" maxlength="160" placeholder="Resultado esperado"><span data-result="'+i+'"></span></label>').join('')+(w===7&&d===1?'':act('Ejecutar serie')):'';
  const questions=task?.questions?.map(([q],i)=>pick('question'+i,q,['Elige…',...task.options])).join('')||'';
  const risk=task?.risks?.map((q,i)=>input('risk'+i,q,'').replace(' required','')).join('')||'';
  const steps=task?.steps?.map((op,i)=>'<label><input type="checkbox" name="step'+i+'"> '+op+'</label>').join('')||'';
  const doc=task?'<div class="daily">'+batch+questions+risk+steps+(task.labels||[]).map(field).join('')+act(questions||risk||steps?'Comprobar actividad':'Preparar entrega')+'</div>':'';
  const free=[0,12,13,14,15,16,28,33,36].includes(w*6+d);
  const lab=task&&!free?'<details class="extra"><summary>Probar otros datos en el simulador</summary>'+body+'</details>':body;
  const intro=w===3&&d===0?'<p>'+h(facts[0][0])+'</p>':w===6&&d===4?'<p>Marca las acciones imprescindibles para reproducir el fallo en A desde Nuevo. Se ejecutarán en el orden mostrado.</p>':'';
  const ref=w===2&&d===5?'<p>Simulador Git local. Compara el archivo con la versión preparada, registra los cambios y comprueba qué quedó fuera.</p>':w===4&&d===0?'<details><summary>Consultar la política tras formular tus preguntas</summary>'+h(rules[w])+'</details>':'<p>'+h(rules[w])+'</p>';
  return '<section class="workshop"><small>'+h(projects[w][0])+' · DÍA '+(d+1)+'</small><h3>'+h(title)+'</h3>'+intro+ref+'<form data-lab>'+(free?lab+doc:doc+lab)+'</form><pre role="status" data-log>Los resultados aparecerán aquí.</pre>'+act('Copiar evidencia al cuaderno')+'</section>';
 }
 function bind(root,w,d,onSaved,draft,onDraft){
   const form=root.querySelector('[data-lab]');
   if(!form)return;
   if(w===0)return qaBind(root,form,d,onSaved,draft,onDraft);
   const log=root.querySelector('[data-log]'),box=form.closest('section'),history=[];
   let current=0,left=2,committed="",staged=null,run=0;
   // Keep API payloads and learner text separate from translatable labels.
   const literal=text=>({text:String(text)});
   const webText=parts=>parts.map(part=>typeof part==='string'?(BaseIA.Language?.localize(part)??part):part.text).join('');
   const add=line=>{
    if(history.length>=80)history.shift();
    if(w!==2&&w!==3){history.push(line);log.textContent=history.slice(-6).join('\n');return;}
    history.push(Array.isArray(line)?line:[line]);
    log.replaceChildren();
    history.slice(-6).forEach((parts,i)=>{
     if(i)log.append('\n');
     for(const part of parts){
      const span=document.createElement('span');
      if(typeof part==='string')span.textContent=part;
      else{span.setAttribute('data-user-text','');span.textContent=part.text;}
      log.append(span);
     }
    });
   };
   const reset=()=>{current=0;left=2;if(history.length)add('— Nueva prueba —');else log.textContent='Prueba reiniciada.';if(w===6)form.querySelector('[data-order]').textContent=states[0];};
   form.onsubmit=e=>e.preventDefault();
   if(w===6)form.elements.version.onchange=reset;
   box.onclick=e=>{
    const op=e.target.closest('[data-op]')?.dataset.op;
    if(!op)return;
    if(op==='Reiniciar')return reset();
    if(op==='Copiar evidencia al cuaderno'){
      const note=root.querySelector('[data-notes]');
      if(!history.length){log.textContent='Ejecuta una prueba antes de copiar.';return;}
      const output=(w===2||w===3?history.map(webText):history).join('\n');
      const text=(note.value+'\n'+(w===1&&BaseIA.Language?.language==='en'?output.split('\n').map(BaseIA.ReviewEN.log).join('\n'):output)).trim();
      if(text.length>20000){log.textContent='No hay espacio. Conserva tus apuntes y resume los resultados.';return;}
      note.value=text;note.oninput();history.length=0;log.textContent='Evidencia añadida. Explica qué demuestra en el cuaderno.';return;
    }
    const task=activity(w,d);
    if(op==='Ejecutar serie'){
      task.rows.forEach(([label,result],i)=>{
        const predicted=form.elements['case'+i].value.trim();
        const output=form.querySelector('[data-result="'+i+'"]');
        if(w===2)output.setAttribute('data-no-translate','');
        output.textContent=result;
        if(w===3)return add([label,literal(' · '),'Predicción',literal(': '),predicted?literal(predicted):'sin predicción',literal(' · '),result]);
        if(w===2)return add([literal(label+' · '),'Predicción',literal(': '),predicted?literal(predicted):'sin predicción',literal(' · '+result)]);
        add(label+' · Previsto: '+(predicted||'sin predicción')+' · '+result);
      });
      return;
    }
    if(op==='Preparar entrega'){
      const lines=task.labels.map((q,i)=>[q,form.elements['entry'+i].value.trim()]);
      if(w===7&&d===1)task.rows.forEach(([label],i)=>lines.push([label,form.elements['case'+i].value.trim()]));
      if(lines.some(([,v])=>!v)){log.textContent='Completa los campos de la actividad. Si falta evidencia, indica qué queda pendiente.';return;}
      if(w===2||w===3)return add([...lines.flatMap(([k,v])=>[k,literal(' · '+v+'\n')]),'Borrador para autoevaluar. Copia la evidencia al cuaderno para conservarlo.']);
      add(lines.map(([k,v])=>k+' · '+v).join('\n')+'\nBorrador para autoevaluar. Copia la evidencia al cuaderno para conservarlo.');return;
    }
    if(op==='Comprobar actividad'){
      if(task.questions){
        const picks=task.questions.map((_,i)=>form.elements['question'+i].selectedIndex-1);
        if(picks.includes(-1)){log.textContent='Escoge una respuesta en cada fila.';return;}
        const errors=task.questions.flatMap(([,correct],i)=>correct===picks[i]?[]:[i+1]);
        if(w===3)return add([...task.questions.flatMap(([label],i)=>[label,literal(' → '),task.options[picks[i]],literal('\n')]),errors.length?'Revisa las filas '+errors.join(', '):'Todas las respuestas son correctas.']);
        add(task.questions.map(([label],i)=>label+' → '+task.options[picks[i]]).join('\n')+'\n'+(errors.length?'Revisa las filas '+errors.join(', '):'Todas las respuestas son correctas.'));return;
      }
      if(task.risks){
        const scores=task.risks.map((_,i)=>form.elements['risk'+i].valueAsNumber);
        add(scores.every((x,i)=>x===[15,16,5][i])?'Correcto · 15, 16 y 5. Prioriza ocupación.':'Multiplica impacto por probabilidad en cada fila.');return;
      }
      const path=task.steps.filter((_,i)=>form.elements['step'+i].checked);
      let state=0;
      const trace=path.map(op=>op+' → '+states[state=advance(state,op,'A')]);
      add(trace.join(' · ')+' · '+(path.join(',')==='Preparar,Enviar,Cancelar'?'Recorrido mínimo encontrado.':'Busca el fallo desde En reparto sin acciones sobrantes.'));return;
    }
    if(!form.reportValidity())return;
    const v=Object.fromEntries(new FormData(form));
    for(const input of form.querySelectorAll('input[type=number]'))v[input.name]=input.valueAsNumber;
    if(w===1){
      const frame=form.querySelector('iframe'),[_,values,expected]=snippets[d],id=++run;
      const finish=msg=>{clearTimeout(timer);window.removeEventListener('message',receive);if(id===run&&form.isConnected){
        add(v.source+'\n'+msg);
        if(d===0){
          log.classList.add('typed-results');
          log.textContent=msg;
          log.scrollTop=0;
        }
      }};
      const receive=event=>{if(event.source===frame.contentWindow&&event.data?.type==='validation-result'&&event.data.id===id)finish(String(event.data.output).slice(0,3000));};
      const timer=setTimeout(()=>finish('Sin ejecutar. Revisa si tu navegador permite el entorno aislado.'),4000);
      window.addEventListener('message',receive);
      log.textContent='Probando…';
      frame.contentWindow.postMessage({type:'validate',id,typed:d===0,source:v.source,cases:values.map((value,i)=>({value,expected:expected[i]}))},'*');return;
    }
    if(w===2&&d===5){
      if(op==='git diff')return add((staged??committed)===v.readme?'Sin cambios pendientes':[literal('+ '+v.readme)]);
      if(op==='git add README.md'&&!v.readme.trim())return add('Escribe primero el README.');
      if(op==='git add README.md'){staged=v.readme;return add('README preparado.');}
      if(staged===null||staged===committed)return add('Prepara los cambios con git add antes de registrar una versión.');
      committed=staged;staged=null;return add(['Commit simulado · README.md',literal('\n'+committed)]);
    }
    if(w===2){
      const route=op==='Ver viaje'?'GET /viajes/7':v.route;
      const [status,data,n]=api(route,v.body,left);left=n;
      return add([literal(route+(route.startsWith('POST')?' '+v.body:'')+' → '+status+' '+JSON.stringify(data))]);
    }
    if(w===3){
      for(const [j,key] of ['A','B'].entries()){
       const valid=facts.map((r,i)=>r[3+j]===Boolean(v[key+i]));
       const accepted=facts.flatMap((r,i)=>v[key+i]?[i+1]:[]),wrong=valid.flatMap((ok,i)=>ok?[]:[i+1]);
       add([literal(key+' · '),'Casos aceptados',literal(' · '),accepted.length?literal(accepted.join(', ')):'Ninguna',
            literal(' · '),'Respuestas correctas',literal(' '+facts.filter(r=>r[3+j]).length+'/5 · '),
            'Aciertos de tu evaluación',literal(' '+valid.filter(Boolean).length+'/5 · '),'Filas que debes revisar',literal(' · '),wrong.length?literal(wrong.join(', ')):'Ninguna']);
      }return;
    }
    if(w===6){
      const prev=current;current=advance(current,op,v.version);
      form.querySelector('[data-order]').textContent=states[current];
      return add(v.version+' · '+states[prev]+' → '+op+' → '+states[current]+(prev===current?' (bloqueado)':''));
    }
    const inputs=[...form.querySelectorAll('input,select')].filter(el=>!el.closest('.daily')).map(el=>(BaseIA.Language?.sourceText(el.parentElement.childNodes[el.type==='checkbox'?1:0])??el.parentElement.childNodes[el.type==='checkbox'?1:0].textContent).trim()+' '+(el.type==='checkbox'?(el.checked?'Sí':'No'):el.value));
    add(inputs.join(' · ')+' → '+simulate(w,v));
   };
 }
 function delivered(d,note,receipt){
   // Preserve the receipt issued by the first stock workshop release.
   if(d===0 && typeof receipt==='string' && /^[PF]{2}$/.test(receipt))return !!note.trim() && receipt===qaDays[0][4].map((_,i)=>qaCase(0,i).pass?'P':'F').join('');
   if(typeof receipt!=='string'||!receipt.startsWith(qaDays[d][1]+'\n')||!note.includes(receipt))return false;
   return qaDays[d][4].every((_,i)=>receipt.includes('TC-'+(d+1)+'.'+(i+1)+' · '))&&
     BaseIA.enero[0].lessons[d].report.every(label=>receipt.includes(label+' · '));
 }
 return {html,bind,simulate,advance,api,activity,qaCase,delivered};
})();
