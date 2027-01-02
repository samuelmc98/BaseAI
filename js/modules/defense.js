// Formative only. Keep the two judgements in memory until the learner saves a copy.
window.BaseIA.Defense=(()=>{
  // Each pair contrasts a supported claim with a plausible but unsupported inference.
  // Position is shuffled once per run and is independent of the stored identity.
  const cases={
    3:[
      ['Un pedido resta dos unidades en vez de una.','One order deducts two units instead of one.','El cupón vuelve a calcular mal el descuento.','The coupon miscalculates the discount again.'],
      ['Podríamos dejar de vender unidades disponibles.','We could stop selling units that are still available.','El error probado es un cobro duplicado.','The demonstrated fault is a duplicate charge.'],
      ['Con 5 unidades, comprar 1 con cupón y verificar precio y stock final de 4.','Start with 5, buy 1 with a coupon and verify the price and final stock of 4.','Comparar importes con y sin cupón, sin volver a leer existencias.','Compare prices with and without a coupon without reading stock again.'],
      ['Cierra la incidencia del cupón por separado. El inventario debe reflejar una sola salida.','Close the coupon issue separately. Inventory must reflect a single deduction.'],
      ['Alquiler de bicis. El abono ya se aplica bien. Hay 6 bicis, alquilas una y quedan 5. Al devolverla vuelven a quedar 6. Solo se pide evaluar este recorrido.','Bike rentals. The pass discount now works. There are 6 bikes, you rent one and 5 remain. Returning it restores 6. Assess this flow only.'],
      ['Aceptar este recorrido.','Accept this flow.','Bloquear por pérdida de inventario.','Block due to inventory loss.'],
      ['El ciclo 6 → 5 → 6 conserva las unidades.','The 6 → 5 → 6 cycle preserves inventory.','El saldo final debe ser 5 tras la devolución.','The final count must be 5 after return.']
    ],
    7:[
      ['El mostrador confirmó una de dos solicitudes simultáneas.','The desk confirmed one of two simultaneous requests.','Se reparó la duplicación en la aplicación móvil.','Duplicate bookings were fixed in the mobile app.'],
      ['El doble registro podría reaparecer al reactivar el móvil.','Duplicates could recur when mobile booking resumes.','Las dos solicitudes de mostrador ya se confirmaron.','Both desk requests have already been confirmed.'],
      ['Antes de abrir el móvil, competir por una plaza y comprobar una sola reserva persistida.','Before reopening mobile, race for one spot and verify one saved booking.','Repetir en mostrador y usar ese resultado para autorizar el móvil.','Repeat at the desk and use that result to approve mobile.'],
      ['La prueba cubre el mostrador. No hay evidencia de la reparación del móvil.','The test covers the desk. There is no evidence of a mobile fix.'],
      ['Entradas de museo. La web está cerrada, pero un enlace antiguo permite comprar otra vez la última entrada ya vendida. Se exige impedir todas las ventas duplicadas antes de abrir.','Museum tickets. The website is closed but an old link can resell the last ticket. All duplicate sales must be prevented before opening.'],
      ['Aplazar la apertura.','Postpone opening.','Abrir con la web cerrada.','Open with the website closed.'],
      ['El enlace aún permite una segunda venta.','The link still allows a second sale.','Cerrar la web desactiva todas las vías de compra.','Closing the site disables every purchase route.']
    ],
    14:[
      ['El saldo bajó un punto pese al rechazo.','The balance fell by one despite rejection.','El código 400 confirma que no hubo escritura.','Status 400 confirms there was no write.'],
      ['Cada rechazo podría consumir saldo del cliente.','Each rejection could consume customer credit.','El registro prueba que hubo dos solicitudes.','The log proves two requests were made.'],
      ['Repetir desde 40 y exigir 400 y saldo final de 40 en otra lectura.','Start at 40 and require 400 and a balance of 40 on a fresh read.','Comprobar el 400 y su mensaje sin releer el saldo.','Check 400 and its message without rereading the balance.'],
      ['El código acredita el rechazo. La diferencia entre ambas lecturas contradice la conservación del saldo.','The status confirms rejection. The two readings contradict balance preservation.'],
      ['Almacén. Pedir 8 cuando quedan 3 debe devolver 409 y conservar 3. Se obtiene 409 y otra consulta confirma 3. Evalúa solo ese rechazo.','Warehouse. Ordering 8 when 3 remain must return 409 and leave 3. The response is 409 and a fresh read shows 3. Assess this rejection only.'],
      ['Aceptar el caso comprobado.','Accept the tested case.','Abrir una incidencia por el 409.','Report the 409 as a defect.'],
      ['Coinciden el conflicto y el stock exigido.','Both conflict and remaining stock match the rule.','Todo rechazo debe devolver 400.','Every rejection must return 400.']
    ],
    16:[
      ['Aparecen dos identificadores para una compra.','Two IDs appear for one purchase.','Se ha demostrado que el usuario pulsó dos veces.','The user is proven to have clicked twice.'],
      ['Podrían tramitarse dos entregas para el mismo pedido.','Two deliveries could be processed for the same order.','El cliente ya recibió dos cargos confirmados.','The customer already has two confirmed charges.'],
      ['Desde una lista vacía, comprar una vez y verificar un pedido al reabrir.','Start with an empty list, buy once and verify one order after reopening.','Comprobar que aparece la confirmación y existe algún identificador.','Check for confirmation and at least one ID.'],
      ['La duplicación se observa al releer. Su origen y un posible doble cobro siguen sin demostrarse.','The duplicate is visible on rereading. Neither its cause nor a double charge has been proven.'],
      ['Facturación. Tras un único pago se muestran dos avisos. El libro registra una factura y el banco un cargo. La regla evaluada solo exige un cargo y una factura.','Billing. After one payment, two notices appear. The ledger shows one invoice and the bank one charge. The rule only requires one charge and one invoice.'],
      ['Aceptar la regla y revisar los avisos aparte.','Accept the rule and investigate notices separately.','Bloquear por doble cobro confirmado.','Block due to a confirmed double charge.'],
      ['El banco y el libro muestran una operación cada uno.','Bank and ledger each show one transaction.','Dos avisos equivalen a dos cargos.','Two notices mean two charges.']
    ],
    22:[
      ['El caso gratuito pasa a cobrar 4 € aunque suba la media.','The free case now costs €4 despite the higher average.','La corrección prometida ya pasó una prueba.','The promised fix already passed a test.'],
      ['Un cliente elegible podría pagar de más.','An eligible customer could overpay.','Todas las devoluciones cuestan ahora 4 €.','All returns now cost €4.'],
      ['Repetir el caso gratuito y otro que mejoró con la misma rúbrica.','Repeat the free case and one improved case under the same rubric.','Exigir 4/5 sin revisar qué consulta sigue fallando.','Require 4/5 without checking which query still fails.'],
      ['Una media esconde qué caso retrocede. La fecha prometida no protege al cliente.','An average hides which case regressed. A promised date does not protect customers.'],
      ['Envíos. B mantiene el precio correcto en los cinco casos críticos. Pierde un saludo opcional. Se permite el piloto si pasan los cinco precios y se vigilan los cobros.','Shipping. B retains correct prices on all five critical cases. It drops an optional greeting. A pilot is allowed if all five prices pass and charges are monitored.'],
      ['Autorizar el piloto con vigilancia.','Allow a monitored pilot.','Bloquear por una regresión de precio.','Block because of a price regression.'],
      ['Pasaron los cinco precios y el saludo era opcional.','All five prices passed and the greeting was optional.','La falta de saludo demuestra un cobro indebido.','A missing greeting proves an incorrect charge.']
    ],
    23:[
      ['Se comprobó la derivación de precios en chat y enlaces.','Price escalation was tested in chat and links.','El modelo ya calcula correctamente los costes.','The model now calculates costs correctly.'],
      ['Una ruta no probada podría exponer una tarifa errónea.','An untested route could expose an incorrect fee.','Una tarifa errónea ya apareció en ambos canales.','An incorrect fee already appeared in both channels.'],
      ['Detener el piloto si aparece una tarifa y comprobar de nuevo la derivación.','Stop the pilot if a fee appears and retest escalation.','Mantener el piloto mientras el promedio de aciertos sea alto.','Keep the pilot while average accuracy is high.'],
      ['La derivación limita la exposición. El cálculo de precios sigue fuera del alcance autorizado.','Escalation limits exposure. Price calculation remains outside the approved scope.'],
      ['Becas. Solo se permite orientar si toda consulta de importes va a una persona. El chat deriva, pero una notificación abre una respuesta con un importe inventado.','Scholarships. Guidance is allowed only if every question about amounts reaches a person. Chat escalates, but a notification opens an invented amount.'],
      ['Parar el piloto hasta cerrar esa vía.','Stop the pilot until that route is closed.','Continuar porque el chat deriva.','Continue because chat escalates.'],
      ['La notificación incumple la condición del piloto.','The notification breaks the pilot condition.','El chat garantiza la cobertura de las notificaciones.','Chat guarantees coverage of notifications.']
    ]
  };
  function assess(id,key,values){
    if(!Object.hasOwn(cases,id)||!Array.isArray(values)||values.length!==6)return null;
    const manual=[7,23].includes(id)&&values[0]===2;
    if(!Array.from(values).every((n,i)=>Number.isInteger(n)&&n>=0&&n<=(i===0&&manual?2:1)))return null;
    const checks=values.map((v,i)=>v===(i?0:key));
    const supported=checks.slice(1,4).every(Boolean);
    const transfer=checks[4]&&checks[5];
    return {checks,manual,supported,transfer,coherent:checks[0]&&supported&&transfer};
  }
  const add=(parent,tag,text='')=>{
    const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
  };
  if(typeof customElements!=='undefined')customElements.define('case-defense',class extends HTMLElement{
    connectedCallback(){
      this.observer=new MutationObserver(()=>this.paint());
      this.observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    }
    disconnectedCallback(){this.observer.disconnect();}
  });
  function mount(box,id,decision,save){
    if(!Object.hasOwn(cases,id))return false;
    const [question,options,key]=decision,c=cases[id];
    const el=document.createElement('case-defense');
    el.dataset.noTranslate='';
    const summary=box.querySelector('summary');
    const attempts=[];
    let values=[],reason='',stage=0,orders,saved=false;
    const reset=()=>{
      values=[];reason='';stage=0;saved=false;
      orders=[options.length,2,2,2,2,2].map(n=>BaseIA.Study.order(n));
    };
    reset();
    el.paint=(move=false)=>{
      const en=document.documentElement.lang==='en',lang=Number(en),t=(es,eng)=>en?eng:es;
      const tr=s=>en?BaseIA.Language.english(s):s;
      const labels=[t('Decisión','Decision'),t('Evidencia observada','Observed evidence'),t('Riesgo pendiente','Remaining risk'),t('Prueba decisiva','Decisive test'),t('Nueva decisión','New decision'),t('Dato que la justifica','Supporting fact')];
      const choices=[options.map(tr),...[0,1,2,5,6].map(i=>[c[i][lang],c[i][2+lang]])];
      const describe=(a,i)=>labels[i]+' · '+choices[i][a.values[i]];
      const report=a=>[tr(question),...[0,1,2,3].map(i=>describe(a,i)),t('Mi explicación','My explanation')+' · '+a.reason,c[4][lang],describe(a,4),describe(a,5)];
      const result=a=>{
        const g=assess(id,key,a.values);
        const first=g.manual?t('Bloqueo conservador pendiente de revisión humana.','Conservative hold pending human review.'):
          !g.checks[0]?t('Revisa el alcance de tu decisión.','Reconsider the scope of your decision.'):
          !g.supported?t('La decisión coincide, pero la justificación es incoherente.','The decision matches, but the reasoning is inconsistent.'):
          t('La decisión concuerda con la evidencia, el riesgo y la prueba.','The decision fits the evidence, risk and test.');
        return [first,...[1,2,3].filter(i=>!g.checks[i]).map(i=>labels[i]+' · '+choices[i][0]),
          c[3][lang],g.transfer?t('Caso nuevo bien justificado.','New case supported correctly.'):
          t('Revisa el caso nuevo. ','Revisit the new case. ')+choices[4][0]+' '+choices[5][0],
          t('Tu redacción queda pendiente de revisión humana.','Your writing awaits human review.')];
      };
      el.replaceChildren();
      const head=add(el,'h4',[t('1 de 2 · Justifica tu decisión','1 of 2 · Defend your decision'),t('2 de 2 · Aplica el criterio sin pistas','2 of 2 · Apply the rule without hints'),t('Contraste de decisiones','Decision review')][stage]);
      head.tabIndex=-1;
      const action=(text,fn)=>{
        const b=add(el,'button',text);b.type='button';b.className='secondary';b.onclick=fn;return b;
      };
      if(stage<2){
        add(el,'p',stage?c[4][lang]:tr(question));
        add(el,'small',stage?t('La primera decisión ya está cerrada.','Your first decision is locked.'):t('Sin nota. Guarda las dos decisiones al final antes de salir.','Ungraded. Save both decisions at the end before leaving.'));
        const groups=[];
        for(const i of stage?[4,5]:[0,1,2,3]){
          const field=add(el,'fieldset');field.dataset.field=i;
          add(field,'legend',labels[i]);
          for(const j of orders[i]){
            const label=add(field,'label');label.className='answer';
            const input=add(label,'input');input.type='radio';input.name='defense-'+id+'-'+i;input.checked=values[i]===j;
            input.onchange=()=>{values[i]=j;};
            add(label,'span',choices[i][j]);
          }
          groups.push([i,field]);
        }
        let area;
        if(!stage){
          const label=add(el,'label',t('¿Qué resultado cambiaría tu decisión y por qué?','What result would change your decision and why?'));
          area=add(label,'textarea');area.rows=3;area.maxLength=750;area.value=reason;area.oninput=()=>{reason=area.value;};
        }
        const msg=add(el,'p');msg.setAttribute('role','alert');
        action(stage?t('Contrastar las dos decisiones','Compare both decisions'):t('Confirmar y abrir el caso nuevo','Confirm and open the new case'),()=>{
          const missing=groups.find(([i])=>values[i]===undefined);
          if(missing){msg.textContent=t('Falta una respuesta. ','Missing answer. ')+labels[missing[0]];missing[1].querySelector('input').focus();return;}
          if(!stage&&!BaseIA.CampusState.hasVisibleNote(reason)){
            msg.textContent=t('Explica qué cambiaría tu decisión.','Explain what would change your decision.');area.focus();return;
          }
          if(stage)attempts.push({values:values.slice(),reason});
          stage++;el.paint(true);
        }).dataset.judge='';
      }else{
        const a=attempts.at(-1),g=assess(id,key,a.values);
        const output=add(el,'div');output.className='type-feedback';output.setAttribute('role','status');
        if(attempts.length>1)add(output,'strong',t('Repaso de casos ya vistos','Review of previously seen cases'));
        else if(g.coherent)add(output,'strong',t('Dos decisiones coherentes en el primer intento','Two consistent decisions on the first attempt'));
        for(const line of result(a))add(output,'p',line);
        const details=add(el,'details');details.className='fold';
        add(details,'summary',t('Ver mis respuestas','View my answers'));
        for(const [i,item] of attempts.entries()){
          add(details,'strong',t('Intento ','Attempt ')+(i+1));
          for(const line of report(item))add(details,'p',line);
        }
        const msg=add(el,'p');msg.setAttribute('role','status');
        const keep=action(t('Guardar en el cuaderno y el dossier','Save to notebook and dossier'),()=>{
          const text=[t('Defensa de decisiones · simulación','Decision review · simulation'),...attempts.flatMap((item,i)=>[t('Intento ','Attempt ')+(i+1),...report(item),...result(item)])].join('\n');
          const error=save(text);
          if(error){msg.textContent=error;return;}
          saved=true;keep.disabled=true;msg.textContent=t('Guardado en el cuaderno.','Saved to notebook.');
        });
        keep.dataset.keep='';keep.disabled=saved;
        if(attempts.length===1)action(t('Revisar ambos casos','Retry both cases'),()=>{reset();el.paint(true);}).dataset.retry='';
      }
      if(move){head.focus({preventScroll:true});head.scrollIntoView({block:'start',behavior:'instant'});}
    };
    box.replaceChildren(summary,el);el.paint();return true;
  }
  return {mount,assess};
})();
