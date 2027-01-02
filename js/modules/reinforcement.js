// Local recommendations only. Grades remain the responsibility of the original rubrics.
window.BaseIA.Reinforcement=(()=>{
  const prompts=[
    ['¿Qué dato falta para decidir si la cancelación cumple la regla?','Which fact is missing to judge whether cancellation meets the rule?'],
    ['Elige un valor justo antes del límite y otro justo después. ¿Dónde cambia el resultado?','Pick a value just below the boundary and one just above. Where does the result change?'],
    ['¿Qué estado inicial necesitaría otra persona para reproducir tu incidencia?','What starting state would someone else need to reproduce your issue?'],
    ['Si solo te quedan siete minutos, ¿qué riesgo dejas sin comprobar y por qué?','With seven minutes left, which risk would you leave untested and why?'],
    ['Busca una entrada que contradiga la afirmación de la IA. ¿Qué observarías?','Find an input that contradicts the AI claim. What would you observe?'],
    ['¿Qué prueba te haría cambiar la decisión de publicar?','Which test would change your release decision?'],
    ['Si vuelves a sumar una unidad, ¿cómo sabrás si recibiste texto o un número?','If you add one more unit, how can you tell text from a number?'],
    ['Cambia una sola condición. ¿Qué ocurre justo en el límite?','Change a single condition. What happens at the boundary?'],
    ['¿Qué entrada confirma la corrección y cuál comprueba que otra función sigue intacta?','Which input confirms the fix and which checks that another feature still works?'],
    ['Anota el contador antes y después de cada vuelta. ¿En cuál se desvía?','Trace the count before and after each iteration. Where does it diverge?'],
    ['Aísla un fallo cada vez. ¿Qué dato revela el segundo aunque corrijas el primero?','Isolate one fault at a time. Which input reveals the second after fixing the first?'],
    ['¿Qué caso haría fallar una función que siempre devuelve el primer resultado correcto?','Which case would catch a function that always returns the first correct result?'],
    ['Tras recargar, ¿qué dato confirmaría que el servidor guardó el cambio?','After a reload, what would confirm that the server saved the change?'],
    ['Si cambia el orden de los botones, ¿qué nombre accesible sigue identificando la acción?','If buttons move, which accessible name still identifies the action?'],
    ['Tras una petición rechazada, ¿qué consultarías para descartar una pérdida de plazas?','After a rejected request, what would you read to rule out lost seats?'],
    ['Compara un campo ausente con uno que vale null. ¿Qué exige el contrato?','Compare a missing field with a null field. What does the contract require?'],
    ['Si el mensaje fuera correcto pero el saldo cambiara, ¿qué aserción lo detectaría?','If the message were correct but the balance changed, which assertion would catch it?'],
    ['¿Cómo demostrarías qué cambios están realmente en la revisión probada?','How would you show which changes are actually in the tested revision?'],
    ['¿La fuente contradice la frase o simplemente no la menciona?','Does the source contradict the statement or simply omit it?'],
    ['¿Qué debería responder el sistema si falta el dato que activa la excepción?','How should the system respond if the fact that triggers the exception is missing?'],
    ['Reescribe la promesa sin añadir información que la fuente no confirme.','Rewrite the promise using only information confirmed by the source.'],
    ['Antes de calcular el porcentaje, ¿qué casos entran en el denominador?','Before calculating the percentage, which cases belong in the denominator?'],
    ['Aunque mejore la media, ¿qué consulta concreta empeoró?','Even if the average improved, which individual query got worse?'],
    ['¿Qué caso nuevo limitaría tu conclusión sobre la calidad del modelo?','Which new case would limit your conclusion about model quality?']
  ];
  const key=(profile,id)=>profile+':pilot-v1:review-date-'+id;
  function scores(id,raw){
    const engine=id<6?BaseIA.Semana1Retos:BaseIA.Evidence;
    const s=engine?.decode(id,raw);
    if(!s)return [];
    return [...s.history,s.current].map((a,i)=>{
      const grade=id<6?engine.gradeAttempt(id,a):engine.grade(id,a,i);
      if(!grade)return null;
      let phase=-1;
      if(!grade.pass&&id>=6&&BaseIA.Competencias?.ids.includes(id)){
        phase=BaseIA.Competencias.steps(id).findIndex((q,j)=>q.fields.some((f,k)=>{
          if(f.expected===undefined)return false;
          const v=a.answers[j][k];
          return f.kind==='integer'?Number(v)!==Number(f.expected):v!==f.expected;
        }));
      }
      return {pass:grade.pass,help:grade.assisted,phase};
    }).filter(Boolean);
  }
  function stamp(profile,id,raw){
    const count=scores(id,raw).length;
    if(count)BaseIA.Study.store(key(profile,id),{count,at:Date.now()});
  }
  function plan(id,list,date,now){
    const last=list.at(-1);
    if(!last)return null;
    const clean=g=>g?.pass&&!g.help;
    const repeat=!last.pass&&list.slice(-3,-1).some(g=>!g.pass&&g.phase===last.phase);
    const days=!clean(last)?1:clean(list.at(-2))?7:3;
    const due=date?.count===list.length&&Number.isSafeInteger(date.at)&&date.at>0&&date.at<=now?date.at+days*86400000:null;
    const level=repeat?0:!last.pass?1:last.help?2:3;
    return {id,due,level,phase:last.phase,ready:due===null||due<=now};
  }
  function collect(profile,record,isPublic,now=Date.now()){
    const items=[];
    for(let id=0;id<prompts.length;id++){
      if(!isPublic(id)||!record.evidence?.[id])continue;
      const item=plan(id,scores(id,record.evidence[id]),BaseIA.Study.read(key(profile,id)),now);
      if(item)items.push(item);
    }
    return items.sort((a,b)=>Number(b.ready)-Number(a.ready)||(a.ready?0:a.due-b.due)||a.level-b.level||a.due-b.due||a.id-b.id);
  }
  if(typeof customElements!=='undefined')customElements.define('study-reviews',class extends HTMLElement{
    connectedCallback(){
      this.observer=new MutationObserver(()=>this.render());
      this.observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    }
    disconnectedCallback(){this.observer.disconnect();}
  });
  function mount(root,profile,record,isPublic){
    const panel=root.querySelector('[data-portfolio]');
    if(!panel)return;
    const items=collect(profile,record,isPublic).filter(i=>i.id!==6||!root.querySelector('type-reminder'));
    if(!items.length)return;
    const box=document.createElement('study-reviews');
    box.className='type-feedback';box.style.display='block';box.dataset.noTranslate='';
    const add=(parent,tag,text)=>{
      const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
    };
    box.render=()=>{
      const open=box.querySelector('details')?.open;
      box.replaceChildren();
      const en=document.documentElement.lang==='en',t=(es,eng)=>en?eng:es;
      add(box,'h3',t('Tu plan de repaso','Your review plan'));
      const row=(parent,{id,due,level,phase,ready})=>{
        const area=add(parent,'section','');
        const name=t('Semana ','Week ')+(1+Math.floor(id/6))+t(' · Día ',' · Day ')+(1+id%6);
        add(area,'strong',name+' · '+(!due?t('Sin fecha registrada','No date recorded'):ready?t('Para hoy','Due today'):new Date(due).toLocaleDateString(en?'en-GB':'es-ES')));
        const why=[t('Dificultad repetida','Repeated difficulty'),t('Último intento incorrecto','Last attempt incorrect'),t('Resuelto con ayuda','Solved with help'),t('Acierto sin pistas','Correct without hints')][level];
        const focus=[t('predicción','prediction'),t('contraste de evidencias','checking evidence'),t('aplicación a datos nuevos','applying the rule to new data')][phase];
        add(area,'p',why+(focus?' · '+focus:''));
        add(area,'p',prompts[id][Number(en)]);
        const label=t('Volver al ejercicio','Return to exercise');
        const button=add(area,'button',label);
        button.type='button';button.className='secondary';button.dataset.action='reinforce:'+id;button.setAttribute('aria-label',label+' · '+name);
      };
      row(box,items[0]);
      if(items.length>1){
        const more=add(box,'details','');more.className='fold';more.open=!!open;
        add(more,'summary',t('Otros repasos','Other reviews')+' ('+(items.length-1)+')');
        items.slice(1).forEach(item=>row(more,item));
      }
    };
    panel.before(box);box.render();
  }
  return {mount,stamp,collect,plan,scores};
})();
