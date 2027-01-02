// Rebuild a trace from structured answers only. No raw notebook, reflection or free text.
window.BaseIA.CaseSource=(()=>{
  const ids=[0,6,14,22];
  const fmt=x=>JSON.stringify(x)+' · '+typeof x;
  function collect(w,profile,record,visible,en=false){
    const id=ids[w];
    if(id===undefined||!visible(id))return [];
    const t=(a,b)=>en?b:a;
    let runs;
    if(w===1){
      const data=BaseIA.Study.read(profile+':pilot-v1:br015-review');
      if(!BaseIA.TypeLab.valid(data))return [];
      runs=data;
    }else{
      const s=(id?BaseIA.Evidence:BaseIA.Semana1Retos).decode(id,record.evidence?.[id]);
      if(!s)return [];
      runs=[...s.history,s.current];
    }
    const result=[];
    runs.forEach((a,i)=>{
      let grade,answers,steps,title,rule,expected,observed,replay;
      if(w===1){
        if(a.answers.length!==3)return;
        const lab=BaseIA.TypeLab;
        const first=lab.sample('review',i,1);
        const stage=first.label?2:1,fixture=lab.sample('review',i,stage);
        const code=a.answers[stage].code;
        if(!BaseIA.Evidence.expression(code,fixture.inputs[0]).ok)return;
        const scores=lab.result('review',i,a).scores;
        grade={pass:scores.every(s=>s.pass),assisted:!!a.help};
        const inputs=fixture.inputs;
        title=t('Sumar pedidos recibidos como texto','Adding orders received as text');
        rule=t('Sumar ','Add ')+fixture.n+t(' a la cantidad y devolver un número.',' to the quantity and return a number.');
        steps=t('Ejecutar el borrador ','Run starter ')+fixture.starter+t(' con ',' with ')+inputs.map(x=>JSON.stringify(x)).join(', ')+'.';
        expected=inputs.map(x=>fmt(fixture.expected(x))).join(' / ');
        observed=inputs.map(x=>fmt(fixture.original(x))).join(' / ');
        answers=t('Mi expresión para cantidades · ','My quantity expression · ')+code+'\n'+t('Predicciones correctas con tipo · ','Correct typed predictions · ')+scores[stage].rows.filter(r=>r.prediction).length+'/2';
        replay=()=>inputs.flatMap(x=>{
          const want=fixture.expected(x),got=BaseIA.Evidence.expression(code,x).value;
          return [[t('Borrador','Starter')+' · '+JSON.stringify(x),fmt(want),fmt(fixture.original(x))],
            [t('Mi expresión','My expression')+' · '+JSON.stringify(x),fmt(want),fmt(got)]];
        });
      }else if(w===0){
        const gym=BaseIA.Semana1Retos;
        grade=gym.gradeAttempt(0,a);if(!grade)return;
        const v=gym.d1Variants.find(v=>v.key===a.variant),minutes=v.cancelH*60;
        const pi=gym.d1Scenarios(v).findIndex(x=>x.key===2);
        const oi=gym.d1Observations(v).findIndex(x=>x.text.startsWith('Cancelar a '+v.cancelH+' h exactas'));
        if(pi<0||oi<0||a.preds[pi]==null||a.obs[oi]==null)return;
        const cancel=t('Cancelada','Cancelled'),reject=t('Rechazada','Rejected');
        title=t('Se rechaza una cancelación dentro de plazo','Cancellation rejected within the allowed period');
        rule=v.key+' · '+t('Se puede cancelar con al menos ','Cancellation is allowed at least ')+minutes+t(' minutos de antelación.',' minutes in advance.');
        steps=t('Cancelar una reserva activa exactamente ','Cancel an active reservation exactly ')+minutes+t(' minutos antes. Repetir con un minuto menos.',' minutes before class. Repeat one minute later.');
        expected=cancel;observed=reject;
        const pred=[t('Confirmada','Confirmed'),t('En espera','Waitlisted'),cancel,reject];
        const verdict=[t('Cumple','Meets rule'),t('Defecto','Defect'),t('Sin evidencia sobre la lista','No waiting list evidence'),t('Falta una regla','Missing rule')];
        answers=t('Mi predicción · ','My prediction · ')+pred[a.preds[pi]]+'\n'+t('Mi valoración · ','My verdict · ')+verdict[a.obs[oi]];
        replay=()=>[minutes,minutes-1].map(n=>[n+' min',n>=minutes?cancel:reject,reject]);
      }else{
        grade=BaseIA.Evidence.grade(id,a,i);if(!grade)return;
        const [p,j]=a.answers,questions=BaseIA.Competencias.steps(id);
        const choice=(stage,idx)=>questions[stage].fields[idx].options[+a.answers[stage][idx]];
        if(w===2){
          title=t('El rechazo de una inscripción consume una plaza','Rejected registration consumes a seat');
          rule=t('API simulada · 3 plazas libres. Un conflicto devuelve 409 y no consume plazas.','Simulated API · 3 free seats. A conflict returns 409 and preserves availability.');
          steps=t('1. Partir de 3 plazas.','1. Start with 3 seats.')+'\n2. POST /inscripciones {"plazas":4}\n3. GET /talleres/1';
          expected='HTTP 409 · GET plazas=3';
          observed='HTTP 409 · GET plazas=2';
          const verdict=k=>choice(1,k)==='Pasa'?t('Pasa','Pass'):t('Falla','Fail');
          answers=t('Mi predicción para 4 plazas · HTTP ','My prediction for 4 seats · HTTP ')+p[1]+'\n'+t('Mi valoración del código · ','My status verdict · ')+verdict(0)+'\n'+t('Mi valoración de la integridad · ','My integrity verdict · ')+verdict(1);
          replay=()=>BaseIA.Showcase.execute(2,'A',en).filter(r=>r.input!=='POST × 3').reverse().map(r=>[r.input,r.expected,r.actual]);
        }else{
          title=t('Una mejora global oculta una regresión en Q2','An overall improvement hides a Q2 regression');
          rule=t('Misma rúbrica y cuatro consultas. Una respuesta correcta sobre el importe debe seguir siendo correcta.','Same rubric and four queries. A correct answer about the amount must stay correct.');
          steps=t('Comparar por identificador los resultados de A y B. Revisar el importe en Q2.','Compare A and B by query ID. Check the amount in Q2.');
          expected=t('Mantener los aciertos Q1 y Q2 de A.','Retain the correct Q1 and Q2 results from A.');
          observed=t('B acierta Q1, Q3 y Q4. En Q2 aplica un cargo erróneo de 12 €.','B passes Q1, Q3 and Q4. Q2 applies an incorrect €12 charge.');
          const recommendation=choice(1,1);
          const translations={'Evaluar/bloquear por riesgo de cobro hasta corregir Q2':'Assess or block until Q2 is fixed','Publicar sin revisar porque mejora la media':'Release without review because the average improved','Ocultar Q2':'Hide Q2'};
          answers=t('Mi comparación A/B · ','My A/B comparison · ')+p[0]+'/4 → '+p[1]+'/4 · '+t('Regresión elegida · ','Selected regression · ')+choice(0,2)+'\n'+t('Mi recomendación · ','My recommendation · ')+(en?translations[recommendation]:recommendation);
          replay=()=>[true,true,false,false].map((prior,k)=>{
            const now=[true,false,true,true][k];
            const outcome=v=>v?t('Acierto','Pass'):t('Error','Fail');
            return ['Q'+(k+1)+' · A '+outcome(prior),t('Acierto','Pass'),'B '+outcome(now),now];
          });
        }
      }
      const meta=(en?'W':'S')+(w+1)+'D'+(id%6+1)+' · '+t('Intento ','Attempt ')+(i+1)+' · '+(grade.pass?t('Reto superado','Challenge passed'):t('Para repasar','Needs review'))+' · '+(grade.assisted?t('Con ayuda','With help'):t('Sin pistas','Without hints'));
      result.push({meta,answers,index:i,values:[title,rule,steps,expected,observed],replay});
    });
    return result;
  }
  function report(item,en=false){
    const t=(a,b)=>en?b:a;
    return [t('Simulación local · ','Local simulation · ')+item.meta,item.answers,
      t('Pruebas independientes · Entrada | Esperado | Observado','Independent tests · Input | Expected | Actual'),
      ...item.replay().map(([input,want,got,pass=want===got])=>(pass?t('Pasa','Pass'):t('Falla','Fail'))+' · '+[input,want,got].join(' | '))];
  }
  function mount(el,{week,profile,record,visible,en,row,controls,persist}){
    const t=(a,b)=>en?b:a;
    const add=(parent,tag,text='')=>{const node=document.createElement(tag);node.textContent=text;parent.append(node);return node;};
    const btn=(p,label,fn)=>{const b=add(p,'button',label);b.type='button';b.className='secondary';b.onclick=fn;return b;};
    const id=ids[week];
    if(id===undefined||!visible(id))return;
    const items=collect(week,profile,record,visible,en);
    const panel=add(el,'details');panel.className='fold';panel.dataset.fromLesson='';
    add(panel,'summary',t('Usar mi práctica · ','Use my practice · ')+(en?'W':'S')+(week+1)+'D'+(id%6+1));
    if(!items.length){
      add(panel,'p',t('Completa el reto de esta clase para poder recuperar tus respuestas.','Finish this lesson challenge to recover your answers.'));
      btn(panel,t('Ir al reto','Open challenge'),null).dataset.action='reinforce:'+id;return;
    }
    const picker=add(add(panel,'label',t('Intento completo','Completed attempt')),'select');
    items.forEach(item=>add(picker,'option',item.meta).value=item.index);
    const body=add(panel,'div');
    const draw=()=>{
      const item=items.find(a=>a.index===row.sourceIndex)||items.at(-1);
      row.sourceIndex=item.index;picker.value=item.index;
      body.replaceChildren();
      add(body,'strong',t('Tus respuestas originales','Your original answers'));
      add(body,'p',item.answers);
      add(body,'p',t('Datos de la simulación. Elige qué copiar y revísalo en el editor. Solo se rellenan campos vacíos.','Simulation data. Choose what to copy and review it in the editor. Only empty fields are filled.'));
      const names=[t('Título sugerido','Suggested title'),t('Regla','Rule'),t('Procedimiento','Procedure'),t('Contrato','Contract'),t('Observación','Observation')];
      const checks=item.values.map((value,i)=>{
        const label=add(body,'label');label.className='qa-tick';
        const c=add(label,'input');c.type='checkbox';c.checked=!row.values[i];
        add(label,'span',names[i]+' · '+value);return c;
      });
      const msg=add(body,'p');msg.setAttribute('role','status');
      btn(body,t('Completar campos vacíos','Fill empty fields'),()=>{
        let n=0;
        checks.forEach((check,i)=>{
          if(check.checked&&!row.values[i].trim()){
            controls[i].value=row.values[i]=item.values[i];n++;
          }
        });
        if(n)persist();
        msg.textContent=t('Campos copiados · ','Fields copied · ')+n+t('. Revisa tu decisión y el criterio de cierre.','. Review your decision and closure criterion.');
      }).dataset.prefill='';
      const simulate=btn(body,t('Reproducir pruebas','Replay tests'),()=>{row.ran=true;display();});
      simulate.dataset.replay='';
      const output=add(body,'div');output.setAttribute('role','status');output.dataset.trace='';
      function display(){
        output.replaceChildren();
        const lines=report(item,en);
        add(output,'p',lines.slice(2).join('\n'));
        add(output,'p',t('Simulación local. Una prueba fallida describe el comportamiento observado. La valoración del reto está arriba.','Local simulation. A failed test describes observed behaviour. Your challenge result is shown above.'));
        btn(output,t('Copiar pruebas al campo de evidencia vacío','Copy tests to empty evidence field'),()=>{
          if(row.values[5].trim()){msg.textContent=t('Se conserva la evidencia existente.','Existing evidence kept.');return;}
          controls[5].value=row.values[5]=[lines[0],...lines.slice(2)].join('\n');persist();
        }).dataset.copyTests='';
        const label=add(output,'label');label.className='qa-tick';
        const check=add(label,'input');check.type='checkbox';check.checked=!!row.appendTrace;check.dataset.appendTrace='';
        check.onchange=()=>{row.appendTrace=check.checked;};
        add(label,'span',t('Adjuntar mis respuestas originales y esta ejecución al exportar','Attach my original answers and this run on export'));
      }
      if(row.ran)display();
    };
    picker.onchange=()=>{row.sourceIndex=+picker.value;row.appendTrace=false;row.ran=false;draw();};
    draw();
  }
  return {collect,report,mount};
})();
