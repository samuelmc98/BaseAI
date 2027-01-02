window.BaseIA.Campus = (() => {
  const plan=BaseIA.programa;
  const state=BaseIA.CampusState;
  const root=document.getElementById('view-inicio');
  const weeks=plan.flatMap((mod,m)=>mod[2].map((row,position)=>({row,m,position})));
  const days=['Aprender','Diseñar','Practicar','Contrastar','Repetir','Entregar'];
  const resources=[
    ['ISTQB · fundamentos de testing','https://www.istqb.org/'],
    ['ISTQB · fundamentos de testing','https://www.istqb.org/'],
    ['MDN · JavaScript','https://developer.mozilla.org/es/docs/Web/JavaScript'],
    ['MDN · HTTP','https://developer.mozilla.org/es/docs/Web/HTTP'],
    ['Documentación de Playwright','https://playwright.dev/docs/intro'],
    ['Tutorial oficial de Python','https://docs.python.org/3/tutorial/'],
    ['Guía de scikit-learn','https://scikit-learn.org/stable/user_guide.html'],
    ['Hugging Face · LLM','https://huggingface.co/learn/llm-course'],
    ['Documentación de Ragas','https://docs.ragas.io/'],
    ['Documentación de FastAPI','https://fastapi.tiangolo.com/']
  ];
  let quizIndex=0, examDraft=null;
  const examKey=()=>storageKey+':control-v1:'+week;
  function saveExam(){
    if(!lastQuiz&&examDraft&&BaseIA.Study&&!BaseIA.Study.store(examKey(),examDraft)){
      const message=root.querySelector('[data-quiz-message]');
      if(message)message.textContent='No se pudo guardar el intento. Mantén esta pestaña abierta.';
    }
  }
  let storageKey,record,week=0,day=0,view='lesson',lastQuiz=null,saveError=false;
  const h=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button=(label,action,cls='',attrs='')=>`<button type="button" class="${cls}" data-action="${action}" ${attrs}>${h(label)}</button>`;
  const link=(url,label,attrs='')=>`<a href="${h(url)}" ${attrs}>${h(label)}</a>`;
  const moduleStart=m=>weeks.findIndex(w=>w.m===m);
  const current=()=>weeks[week];
  const detailed=(w=week)=>BaseIA.enero?.[w] || BaseIA.guias?.[w]?.detail;
  const weekQuiz=()=>{
    if(detailed()?.quiz)return detailed().quiz;
    const [,,,q,right,wrong]=current().row;
    return [[q,week%2?[wrong,right]:[right,wrong],week%2?1:0,'Repasa la explicación y contrasta el resultado con el criterio de la clase.'],...(BaseIA.guias?.[week]?.quiz||[])];
  };
  function localKey(){const u=BaseIA.Store.state.user;return 'campus2027:'+(u?.id??u?.email??'local');}
  let snapshot, readFailed;
  const conflict='El expediente cambió en otra pestaña. Exporta esta sesión antes de recargar.';
  function validatedCopy(raw){
    if(raw?.version!==state.VERSION)throw new Error('Versión incompatible.');
    const candidate=state.clean(raw);
    if(raw.limitReview!==undefined && candidate.limitReview!==raw.limitReview)throw new Error('El reto de límites contiene datos incompatibles. Conserva el original.');
    for(const field of ['notes','done','grades','attempts','archive','retos','workshops','drafts','noteModes','evidence','evidenceArchive']){
      const section=raw[field];
      if(section===undefined && ['attempts','archive','retos','workshops','drafts','noteModes','evidence','evidenceArchive'].includes(field))continue;
      if(!section || typeof section!=='object' || Array.isArray(section) ||
        Object.entries(section).some(([i,v])=>candidate[field][i]!==v))
        throw new Error('La copia contiene datos incompatibles. Conserva el original.');
    }
    return candidate;
  }
  function load(){
    storageKey=localKey();
    readFailed=false;saveError=false;
    try{
      snapshot=localStorage.getItem(storageKey);
      if(snapshot==null){record=state.empty();return;}
      const raw=JSON.parse(snapshot);
      if(raw && (raw.version===1 || raw.version===undefined) && raw.notes && raw.done){
        validatedCopy({...raw,version:state.VERSION,grades:raw.grades??{}});
        record=state.clean(raw);
      }else {
        // Recover previously accepted malformed week-1 records safely. Do not silently drop them.
        const check=state.clean(raw), repaired=JSON.parse(JSON.stringify(raw));
        let recovered=false;
        for(const [id,entry] of Object.entries(raw.evidence||{})){
          if(/^[0-5]$/.test(id)&&check.evidence[id]!==entry&&state.archiveEvidence(repaired,+id,entry)){
            delete repaired.evidence[id];recovered=true;
          }
        }
        record=validatedCopy(repaired);
        if(recovered){saveError='Se ha apartado evidencia antigua incompatible. El original se conserva en tu expediente y en la exportación.';}
      }
    }catch{record=state.empty();readFailed=true;}
  }
  function storageMessage(){
    if(readFailed)return 'No se pudo leer el expediente. Los cambios son temporales. Exporta tus apuntes antes de salir.';
    if(saveError)return saveError;
    return '';
  }
  function persist(candidate){
    if(readFailed)throw new Error('No se pudo leer el original. No se ha sustituido.');
    if(storageKey!==localKey() || localStorage.getItem(storageKey)!==snapshot)
      throw new Error(conflict);
    const data=JSON.stringify(candidate);
    localStorage.setItem(storageKey,data);
    snapshot=data;
    saveError=false;
  }
  function save(){
    try{persist(record);}
    catch(error){saveError=error?.message===conflict?conflict:'No se pudo guardar. Exporta una copia.';}
    const indicator=root.querySelector('[data-storage]');
    const message=storageMessage();
    for(const node of [indicator,root.querySelector('[data-save-state]')]){
      if(node && node.textContent!==message)node.textContent=message;
    }
    return !saveError;
  }
  // Availability depends on published material, never on a student's grades.
  // Only release whole weeks after reviewing all six lessons in both languages.
  const releasedWeeks=new Set([0,1,2,3]);
  const available=weeks.map((_,w)=>{
    if(!releasedWeeks.has(w))return false;
    const lessons=detailed(w)?.lessons;
    return lessons?.length===days.length && days.every((_,d)=>{
      const item=lessons[d];
      return item?.title && item.objectives?.length && item.theory?.length &&
        item.tasks?.length && !!item.deliverable;
    });
  });
  const published=weeks.map((_,i)=>i).filter(w=>available[w]);
  const publicSession=id=>Number.isInteger(id)&&id>=0&&!!available[Math.floor(id/6)];
  function visibleStats(){
    // Retain historical data and XP. Only published sessions contribute to course progress.
    const all=state.stats(record),totalSessions=published.length*6;
    const ids=published.flatMap(w=>days.map((_,d)=>6*w+d));
    const sessions=ids.filter(i=>record.done[i]).length;
    const demonstrated=ids.filter(i=>state.demonstrated(record,i)).length;
    const exams=published.filter(w=>record.grades[w]>=state.PASS).length;
    return {...all,sessions,totalSessions,demonstrated,exams,percent:Math.round(sessions*100/(totalSessions||1))};
  }
  const progressKey=()=>storageKey+':last-v1';
  const panes=['learn','lab','review'];
  const resumePoint=()=>{
    const p=BaseIA.Study?.read(progressKey());
    return p&&publicSession(p.id)&&panes.includes(p.pane)&&!record.done[p.id]?p:null;
  };
  let restoring=false;
  function locationChanged(pane='learn'){
    if(!BaseIA.Study||!window.history||!storageKey||readFailed||saveError)return;
    const id=week*6+day;
    if(view==='lesson'&&publicSession(id)){
      BaseIA.Study.store(progressKey(),{id,pane});
    }
    if(restoring)return;
    const position={campus25:true,view,id,pane};
    try{
      if('scrollRestoration' in history)history.scrollRestoration='manual';
      const current=history.state;
      if(current?.campus25&&current.view===view&&current.id===id&&current.pane===pane)return;
      history[current?.campus25?'pushState':'replaceState'](position,'');
    }catch{}
  }
  function returnTo(p){
    restoring=true;
    try{
      week=Math.floor(p.id/6);day=p.id%6;view='lesson';lastQuiz=null;draw();
      if(p.pane!=='learn')switchPane(p.pane,false);
      if(p.pane==='review'&&examDraft?.answers?.some(x=>x!=null)){
        const exam=root.querySelector('[data-exam]');if(exam)exam.open=true;
      }
    }finally{restoring=false;}
    locationChanged(p.pane);scrollContent();
  }
  window.addEventListener?.('popstate',event=>{
    const p=event.state;
    if(!p?.campus25||storageKey!==localKey()||saveError||readFailed)return;
    if(p.view==='lesson'&&publicSession(p.id)&&panes.includes(p.pane)){returnTo(p);return;}
    restoring=true;
    try{open(['plan','record','portfolio'].includes(p.view)?p.view:'inicio');}finally{restoring=false;}
  });
  function open(section){
    if(storageKey!==localKey()||!record){load();goNext();}
    if(!['lesson','record','plan','portfolio'].includes(section)){render();window.scrollTo?.({top:0,behavior:'instant'});return;}
    if(section==='lesson'&&view==='home')goNext();
    else if(view===section&&view==='lesson'){switchPane('learn');return;}
    lastQuiz=null;view=section;draw();scrollContent();
  }
  function nextLesson(){
    for(const w of published){
      const d=days.findIndex((_,i)=>!record.done[w*6+i]);
      if(d!==-1)return {week:w,day:d};
    }
    return {week:published[0],day:0,allDone:true};
  }
  function weekButton(w,sidebar=false){
    const label='Semana '+(w+1)+' · '+weeks[w].row[0];
    const cls=sidebar?'':'course-link';
    if(!available[w])return '';
    const active=sidebar&&w===week&&view==='lesson';
    return button((record.done[w*6+5]?'✓ ':'')+label,'week:'+w,active?'selected':cls,active?'aria-current="page"':'');
  }
  function goNext(){
    const next=nextLesson();
    week=next.week;day=next.day;view='lesson';lastQuiz=null;
  }
  function render(){
    if(storageKey!==localKey()||!record){load();goNext();}
    view='home';draw();
  }
  function setWeek(index){
    if(!Number.isInteger(index)||!available[index])return;
    week=index;day=days.findIndex((_,i)=>!record.done[week*6+i]);if(day<0)day=5;
    view='lesson';lastQuiz=null;draw();scrollContent();
  }
  function scrollContent(){
    const pane=root.querySelector('.campus-content');
    pane?.focus?.({preventScroll:true});
    window.scrollTo?.({top:0,behavior:'instant'});
  }
  function dayDate(w,d){
    const date=new Date(Date.UTC(2027,0,4+w*7+d));
    return new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',timeZone:'UTC'}).format(date);
  }
  let slate=window.BaseAITheme?.isDark()??true;
  if(!window.BaseAITheme)try { slate=localStorage.getItem('study-theme')!=='light'; } catch {}
  document.addEventListener?.('bai-theme-change',event=>{slate=event.detail.dark;root.classList.toggle('slate',slate);});
  const projects=BaseIA.Practicas.projects;
  const badges=()=>projects.map((p,i)=>days.every((_,j)=>record.retos[i*6+j]==='resuelto'&&record.done[i*6+j])&&record.grades[i]>=80);
  function startPath(){
    const total=Array.from({length:published.length*6},(_,i)=>Number(!!record.done[i])).reduce((a,b)=>a+b,0);
    return `<section class="start-path"><div><strong>Tu itinerario</strong><small>${total} / ${published.length*6}</small></div>
      ${button('01 · Investiga fallos y decide si publicar','start:0','secondary')}
      ${button('02 · Programa y prueba seis funciones','start:1','secondary')}
      ${button('03 · Investiga una aplicación web','start:2','secondary')}
      ${button('04 · Audita dos asistentes de IA','start:3','secondary')}</section>`;
  }
  const transfer=[
  "Una norma permite cancelar «con antelación». ¿Puedes denunciar un fallo si se rechaza una cancelación a las 18:00?",
  "Faltan la hora de inicio y el límite exacto. Pregunta si se acepta el instante del corte y diseña un caso a cada lado.",
  "Un aparcamiento ofrece 15 minutos gratis. ¿Qué distingue cobrar a partir del minuto 15 de cobrar después del 15?",
  "Prueba 15. Ambas versiones podrían coincidir en 14 y 16. Una batería grande puede omitir justo el dato decisivo.",
  "Dos personas repiten los mismos pasos y solo una obtiene un descuento. ¿Qué falta en el ticket?",
  "Anota el estado inicial de cada cuenta y la versión. Repite con la misma cesta y cambia solo la condición de socio para aislar su efecto.",
  "Se corrigió un cobro duplicado. ¿Basta con volver a pulsar dos veces?",
  "Comprueba que hay un único cargo. Después prueba una compra normal y su devolución. La primera prueba confirma el arreglo y las otras buscan regresiones.",
  "Una IA afirma que todos los cambios quedan guardados porque se ve «Guardado». ¿Cómo lo pondrías a prueba?",
  "Introduce un valor único, recarga y vuelve a abrir el registro. Si el valor desaparece tienes un contraejemplo. Si permanece solo has verificado ese recorrido.",
  "¿Publicarías si pasan 19 de 20 pruebas y falla una devolución de dinero?",
  "El porcentaje oculta el daño. Documenta el importe, a quién afecta, la posibilidad de recuperar el dinero y qué prueba permitiría levantar el bloqueo.",
  "¿Qué devuelve \"08\" + 2 y qué devuelve Number(\"08\") + 2?",
  "\"082\" es texto y 10 es un número. Comprueba también el tipo. Una pantalla puede mostrar 10 tanto para \"10\" como para 10.",
  "Si se exige un mínimo de 18, ¿por qué probar solo 17 y 19 no basta?",
  "Ambos casos dan lo mismo con > y >=. En 18, el primero devuelve false y el segundo true.",
  "Una función imprime QA-0 y la prueba recibe undefined. ¿Se contradicen?",
  "console.log muestra el texto. return entrega el valor a quien llamó a la función. Comprueba la salida asignando la llamada a una variable.",
  "Un contador empieza en 0. ¿Qué valor tiene tras cada elemento de [false, true, true]?",
  "La traza es 0, 1, 2 si solo sumas al encontrar true. Prueba también la lista vacía para comprobar la inicialización.",
  "Si cada victoria vale tres puntos, ¿qué dato oculta que se ha olvidado el multiplicador?",
  "Con cero victorias, ambas fórmulas coinciden. Una victoria sin empates aísla el fallo. Conserva los dos casos al corregirlo.",
  "¿Es lo mismo aprobar cero de cinco pruebas que no ejecutar ninguna?",
  "El primer porcentaje es 0. En el segundo no hay denominador válido. El contrato usa null para distinguir la falta de datos de un resultado medido."
];
  function journey(stats){
    const pending=Object.keys(record.retos).filter(k=>publicSession(+k)&&record.retos[k]==='repasar');
    const earned=badges(), count=published.filter(i=>earned[i]).length;
    const weekly=days.filter((_,i)=>record.retos[week*6+i]==='resuelto').length;
    const next=days.findIndex((_,i)=>record.retos[week*6+i]!=='resuelto');
    return `<section class="quest" aria-label="Progreso de retos">
      <div class="qrow"><strong>Nivel ${stats.level} · ${stats.xp} XP</strong><span>${200-stats.xp%200} XP hasta el siguiente nivel</span></div>
      <progress aria-label="Nivel actual" max="200" value="${stats.xp%200}"></progress>
      <div class="qrow"><b>${h(projects[week]?.[2])} · ${weekly}/6 retos</b>
      ${pending.length?button('Repasar errores ('+pending.length+')','retry:'+pending[0],'secondary'):next>=0?button('Reto del día '+(next+1),'retry:'+(week*6+next),'secondary'):'<span>✓ Retos resueltos</span>'}</div>
      <details><summary>Insignias de proyecto · ${count}/${published.length}</summary><p>Cada reto breve suma 20 XP una sola vez. Cada control aprobado suma 100 XP. Gana la insignia al resolver los seis retos, completar las sesiones y aprobar el control. Puedes descansar sin perder puntos. Las entregas abiertas son autoevaluadas.</p>
      <div class="badges">${published.map(i=>button((earned[i]?'◆ ':'◇ ')+projects[i][2],'week:'+i,earned[i]?'earned':'secondary')).join('')}</div></details>
    </section>`;
  }
  function evidencePanel(id,secondary=false){
    const title=BaseIA.Evidence.titles[id];
    return `<section class="workshop evidence-review" ${secondary?'':'data-check'} data-evidence="${id}"><small></small><h3 tabindex="-1">${h(title)}</h3><div data-evidence-body></div><p role="status" data-evidence-status></p></section>`;
  }
  function evidenceLabel(id){
    if(BaseIA.Semana1Retos?.decode(id,record.evidence?.[id]))return BaseIA.Semana1Retos.status(id,record.evidence?.[id]);
    if(BaseIA.Evidence?.ids.includes(id))return id<=5&&record.evidence?.[id]?'Evidencia de actividad anterior · '+BaseIA.Evidence.status(id,record.evidence[id]):BaseIA.Evidence.status(id,record.evidence?.[id]);
    if(id===1&&BaseIA.Limites){const attempt=BaseIA.Limites.decode(record.limitReview);const g=attempt?.last&&BaseIA.Limites.grade(attempt.last);if(g?.pass)return 'Reto de límites anterior superado · conservado en tu expediente';if(g)return 'Reto de límites realizado · necesita repaso';}
    if(id>=6)return 'Sin evidencia registrada · evaluación práctica específica pendiente';
    return record.workshops?.[id]?'Informe de práctica anterior conservado · no certifica dominio':'Sin evidencia de práctica registrada';
  }
  function checkpoint(unit,id){
    if(id<=5&&BaseIA.Semana1Retos){
      const doneS1=BaseIA.Semana1Retos.completed(id,record.evidence?.[id]);
      return `<section class="workshop evidence-review" data-check data-s1-review="${id}"><small>RETO DE PRÁCTICA · ${h(BaseIA.Semana1Retos.durations[id])}</small><h3>${h(BaseIA.Semana1Retos.titles[id])}</h3><p>${doneS1?'Reto registrado: '+h(BaseIA.Semana1Retos.status(id,record.evidence?.[id]))+'. Puedes revisar el detalle o repetir con otra variante en Practica.':'Este reto interactivo se realiza en la pestaña Practica ('+h(BaseIA.Semana1Retos.durations[id])+').'}</p>${button(doneS1?'Abrir reto en Practica':'Ir al reto práctico →','pane:lab','primary')}</section>`;
    }
    if(BaseIA.Evidence?.rewardIds.includes(id))return evidencePanel(id);
    if(id===1&&BaseIA.Limites)return '<section class="workshop limit-review" data-check><small></small><h3 tabindex="-1">¿La descarga cumple la regla?</h3><div data-limites-body></div><p role="status" data-limites-status></p></section>';
    const [question,opts]=unit.challenge;
    return `<section class="workshop check" data-check><small>RETO BREVE · ${record.retos[id]==='resuelto'?'✓ RESUELTO':'+20 XP'}</small><h3>${h(question)}</h3>
      ${opts.map((option,i)=>button(option,'check:'+i,'secondary')).join('')}
      <p role="status" data-check-message>${record.retos[id]==='repasar'?'Tienes un intento pendiente. Revisa la regla y prueba otra vez.':''}</p></section>`;
  }
  function switchPane(to,move=true){
    if(view!=='lesson'||!['learn','lab','review'].includes(to))return;
    const nextButton=root.querySelector('.next-class');
    if(nextButton)nextButton.hidden=false;
    if(to==='review'){
      const box=root.querySelector('[data-review-summary]');
      const note=record.notes[week*6+day]||'';
      const finished=week===0&&!!BaseIA.Semana1Retos?.completed(day,record.evidence?.[day]);
      const s1Done=finished&&state.hasVisibleNote(note);
      const saved=week===0?(s1Done||BaseIA.Taller.delivered(day,note,record.workshops[day]??record.stockReport)):state.noteReady(note,week,day,record.noteModes?.[week*6+day]);
      const complete=root.querySelector('[data-action="complete"]');
      const pending=storageMessage();
      const ready=!pending&&(saved||record.done[week*6+day]);
      const visit=root.querySelector('[data-visit]');
      if(visit)visit.hidden=!ready||!!record.done[week*6+day]||record.noteModes?.[week*6+day]==='template'||state.demonstrated(record,week*6+day);
      if(complete)complete.hidden=!ready;
      if(nextButton)nextButton.hidden=!!ready;
      const message=root.querySelector('[data-message]');if(message)message.textContent='';
      const sessionStatus=state.sessionState(record,week*6+day);
      if(box)box.innerHTML=(finished&&!ready&&!pending?'<p>Reto registrado. Guarda el resumen en tu cuaderno para completar la clase.</p>'+button('Guardar resumen','save-summary','secondary'):pending?'<p role="status">Sin guardar. '+h(pending)+' Vuelve a Practica para revisar el borrador.</p>':ready?'<strong>✓ '+(record.done[week*6+day]?'Clase completada (recorrida)':week===0?'Informe registrado':'Apuntes registrados')+'</strong>':'<p>'+(week===0?'Completa el reto interactivo en Practica. Los apuntes por sí solos no acreditan la práctica.':record.noteModes?.[week*6+day]==='template'?'En Practica, completa todos los apartados de la plantilla. Para cambiar a apuntes libres, vacía el cuaderno y elige «Usar apuntes libres».':'En Practica, responde a cada apartado de la plantilla o añade texto visible como apunte libre.')+'</p>')+'<p class="evidence-label"><strong>Estado: </strong><span class="session-state-pill" data-session-state="'+h(sessionStatus)+'">'+h(sessionStatus)+'</span></p><p class="evidence-label"><strong>Práctica: </strong><span data-evidence-label>'+h(evidenceLabel(week*6+day))+'</span></p>'+(note?'<details class="fold"><summary>Ver mi trabajo</summary><pre>'+h(note)+'</pre></details>':'');
    }
    root.querySelector('.flow')?.setAttribute('data-current-pane',to);
    for(const node of root.querySelectorAll?.('[data-pane]')||[])node.hidden=node.dataset.pane!==to;
    for(const node of root.querySelectorAll?.('.flow-steps button')||[])node.setAttribute('aria-pressed',String(node.dataset.action==='pane:'+to));
    if(move){locationChanged(to);scrollContent();}
  }
  function draw(){
    root.classList?.toggle('slate',slate);
    if(!restoring)locationChanged();
    const stats=visibleStats(), next=nextLesson();
    for(const nav of document.querySelectorAll?.('[data-nav]')||[]){
      const selected=nav.dataset.nav===(view==='home'?'inicio':view);
      nav.classList.toggle('nav-active',selected);
      if(selected)nav.setAttribute('aria-current','page');else nav.removeAttribute('aria-current');
    }
    if(view==='home'){
    const point=resumePoint();
    const first=!point&&!stats.sessions&&!Object.keys(record.notes).some(k=>publicSession(+k)&&record.notes[k])&&!published.some(w=>record.grades[w]!=null);
    const topic=point?detailed(Math.floor(point.id/6)).lessons[point.id%6]:detailed(next.week)?.lessons[next.day];
    root.innerHTML=`

      <div class="hero journey-hero">
        <div><small>${point?'Última sesión en este navegador':next.allDone?'CLASES DISPONIBLES COMPLETADAS':first?'BASE AI STUDY · FORMACIÓN GRATUITA':'SEMANA '+(next.week+1)+' · DÍA '+(next.day+1)+' · 2 HORAS'}</small>
        <h1>${next.allDone?'Has completado las 24 clases':first?'Aprende QA e inteligencia artificial':h(topic?.title || weeks[next.week].row[0])}</h1>
        ${point?'<p class="return-location"><span>Semana '+(Math.floor(point.id/6)+1)+'</span> · <span>Día '+(point.id%6+1)+'</span> · <span>'+({learn:'Aprende',lab:'Practica',review:'Revisa'})[point.pane]+'</span></p>':''}
        <p>${next.allDone?'Revisa tus decisiones y descarga un dosier desde la última clase de cada semana.':first?'Investiga fallos, prueba seis funciones de JavaScript y compara las respuestas de dos asistentes de IA.':h(topic?.objectives[0] || BaseIA.guias?.[next.week]?.tasks[next.day] || days[next.day])}</p>
        <div class="hero-actions">
          ${point?button('Retomar mi trabajo','return-work','primary')+button('Seguir el programa','resume','secondary'):button(next.allDone?'Repasar':first?'Empezar clase':'Continuar','resume','primary')}
          ${point?'':button('Ver programa','view:plan','secondary')}
        </div>
        <p class="up-next">${first?'24 clases · 4 semanas · 48 horas de estudio':stats.percent+' % del itinerario completado'}</p>
        </div>
        <div class="journey-status" aria-label="${first?'Primera misión':'Tu progreso'}">
          ${first?'<div class="first-brief"><small>Primera misión</small><strong>¿Es un fallo o falta una regla?</strong><span>Investiga una reserva de gimnasio y decide qué preguntar antes de informar de un error.</span></div>':`
          <div class="journey-stat"><span>Nivel</span><strong>${stats.level}</strong></div>
          <div class="journey-stat"><span>Experiencia</span><strong>${stats.xp} XP</strong></div>
          <div class="journey-stat journey-progress"><span>Recorrido</span><strong>${stats.percent}%</strong><progress aria-label="Progreso del itinerario" max="100" value="${stats.percent}"></progress></div>
          <div class="journey-stat"><span>Competencias demostradas</span><strong>${stats.demonstrated} / ${stats.totalSessions}</strong></div>`}
        </div>

      </div>
      <p class="save-warning" role="alert" tabindex="-1" data-storage>${h(storageMessage())}</p>
      ${startPath()}<div class="road">${journey(stats)}${button('Ver progreso','view:record','secondary')}</div>`;
      return;
    }
    root.innerHTML=`
      <p class="save-warning" role="alert" tabindex="-1" data-storage>${h(storageMessage())}</p>
      ${view!=='lesson'?`<div class="back-class">${button(next.allDone?'Repasar clases':'Continuar · Semana '+(next.week+1)+' / Día '+(next.day+1),'resume','primary')}</div>`:''}
      <div class="desk ${view==='lesson'?'classroom':''}">
        ${view==='lesson'?`<aside class="week-index">
          <div class="week-art">${BaseIA.Visuals?.scene(week)||'<img alt="" src="assets/qa-career.webp">'}<span>SEMANA ${week+1}</span></div>
          <details data-days><summary>${h(current().row[0])} · Día ${day+1}/6</summary>
          <nav aria-label="Clases de esta semana">${detailed().lessons.map((u,i)=>{const sid=week*6+i,st=state.sessionState(record,sid);const mark=st==='Competencia demostrada'?'★ ':record.done[sid]?'✓ ':('0'+(i+1)+'  ');return button(mark+u.title.split(' · ')[0],'day:'+i,'',i===day?'aria-current="step"':'');}).join('')}</nav>
          </details>
          <div class="side-xp">Nivel ${stats.level} · ${stats.xp} XP</div>
        </aside>`:''}
        <article class="campus-content" tabindex="-1">${view==='lesson'?lesson():view==='plan'?planView():view==='portfolio'?portfolioView():recordView()}</article>
      </div>`;
    if(view==='record'){
      BaseIA.TypeLab?.summary(root,storageKey);
      BaseIA.Reinforcement?.mount(root,storageKey,record,publicSession);
    }
    if(view==='portfolio'){
      BaseIA.Study?.portfolio?.(root,storageKey);
      BaseIA.Skills?.mount(root,storageKey,record,publicSession);
      BaseIA.Portfolio?.mount(root,storageKey,record,publicSession);
    }
    if(view==='lesson'){
      const id=week*6+day,notes=root.querySelector('[data-notes]');
      const menu=root.querySelector('[data-days]');
      if(menu)menu.open=!!window.matchMedia?.('(min-width: 860px)').matches;
      BaseIA.Taller.bind(root,week,day,receipt=>{
        const previous=record.workshops[day],pendingDraft=record.drafts[day];
        if(week===0)delete record.drafts[day];
        if(week===0)record.workshops[day]=receipt;
        notes.oninput();
        if(!readFailed&&!saveError)switchPane('review');
        else {
          // Keep the draft, but never export or autosave a failed receipt.
          if(week===0){
            if(pendingDraft!==undefined)record.drafts[day]=pendingDraft;
            if(previous===undefined)delete record.workshops[day];
            else record.workshops[day]=previous;
          }
          root.querySelector('[data-feedback]').textContent=storageMessage();
        }
      },record.drafts[id],text=>{
        record.drafts[id]=text;
        save();
        return !readFailed&&!saveError;
      });
      const limits=root.querySelector('.limit-review');
      if(limits&&BaseIA.Limites)BaseIA.Limites.mount(limits,record.limitReview,record.retos[id]==='resuelto',(raw,passed,finished)=>{
        const previous=record.limitReview, prior=record.retos[id];
        record.limitReview=raw;
        if(finished)state.challenge(record,id,passed);
        if(!save()){
          if(previous===undefined)delete record.limitReview;else record.limitReview=previous;
          if(prior===undefined)delete record.retos[id];else record.retos[id]=prior;
          return {ok:false};
        }
        const sState=state.sessionState(record,id);
        const badge=root.querySelector('[data-session-state]');if(badge){badge.textContent=sState;badge.setAttribute('data-session-state',sState);}
        const label=root.querySelector('[data-evidence-label]');if(label)label.textContent=evidenceLabel(id);
        const headState=root.querySelector('[data-header-state]');if(headState)headState.textContent=(record.done[id]?'✓ Completada · ':'')+sState+' · Día '+(day+1)+' de 6';
        const panel=root.querySelector('.quest');if(panel)panel.outerHTML=journey(state.stats(record));
        const stats=state.stats(record),xp=root.querySelector('.side-xp');if(xp)xp.textContent='Nivel '+stats.level+' · '+stats.xp+' XP';
        return {ok:true,earned:record.retos[id]==='resuelto'};
      });
      const s1El=root.querySelector('[data-s1-challenge]');
      if(s1El&&BaseIA.Semana1Retos)BaseIA.Semana1Retos.mount(s1El,+s1El.dataset.s1Challenge,record.evidence?.[id],record.retos[id]==='resuelto',(raw,passed,finished)=>{
        const previous=record.evidence?.[id], prior=record.retos[id], priorArchive={...record.evidenceArchive};
        if(previous && !BaseIA.Semana1Retos.decode(id,previous) && !state.archiveEvidence(record,id,previous))return {ok:false};
        (record.evidence||={})[id]=raw;
        if(finished)state.challenge(record,id,passed);
        if(!save()){
          if(previous===undefined)delete record.evidence[id];else record.evidence[id]=previous;
          record.evidenceArchive=priorArchive;
          if(prior===undefined)delete record.retos[id];else record.retos[id]=prior;
          return {ok:false};
        }
        if(finished)BaseIA.Reinforcement?.stamp(storageKey,id,raw);
        const sState=state.sessionState(record,id);
        const label=root.querySelector('[data-evidence-label]');if(label)label.textContent=evidenceLabel(id);
        const badge=root.querySelector('[data-session-state]');if(badge){badge.textContent=sState;badge.setAttribute('data-session-state',sState);}
        const headState=root.querySelector('[data-header-state]');if(headState)headState.textContent=(record.done[id]?'✓ Completada · ':'')+sState+' · Día '+(day+1)+' de 6';
        const quest=root.querySelector('.quest');if(quest)quest.outerHTML=journey(state.stats(record));
        const xp=root.querySelector('.side-xp');if(xp)xp.textContent='Nivel '+state.stats(record).level+' · '+state.stats(record).xp+' XP';
        return {ok:true,earned:record.retos[id]==='resuelto'};
      },summaryText=>{
        const merged=[notes.value,summaryText].filter(Boolean).join('\n\n');
        if(merged.length>20000)return false;
        notes.value=merged;notes.oninput();return !saveError&&!readFailed;
      });
      const panel=root.querySelector('[data-evidence]');
      if(panel&&BaseIA.Evidence)BaseIA.Evidence.mount(panel,+panel.dataset.evidence,record.evidence?.[id],record.retos[id]==='resuelto',(raw,passed,finished)=>{
        const previous=record.evidence?.[id], prior=record.retos[id];
        (record.evidence||={})[id]=raw;
        if(finished&&BaseIA.Evidence.rewardIds.includes(id))state.challenge(record,id,passed);
        if(!save()){
          if(previous===undefined)delete record.evidence[id];else record.evidence[id]=previous;
          if(prior===undefined)delete record.retos[id];else record.retos[id]=prior;
          return {ok:false};
        }
        if(finished)BaseIA.Reinforcement?.stamp(storageKey,id,raw);
        const sState=state.sessionState(record,id);
        const label=root.querySelector('[data-evidence-label]');if(label)label.textContent=evidenceLabel(id);
        const badge=root.querySelector('[data-session-state]');if(badge){badge.textContent=sState;badge.setAttribute('data-session-state',sState);}
        const headState=root.querySelector('[data-header-state]');if(headState)headState.textContent=(record.done[id]?'✓ Completada · ':'')+sState+' · Día '+(day+1)+' de 6';
        const quest=root.querySelector('.quest');if(quest)quest.outerHTML=journey(state.stats(record));
        const xp=root.querySelector('.side-xp');if(xp)xp.textContent='Nivel '+state.stats(record).level+' · '+state.stats(record).xp+' XP';
        return {ok:true,earned:record.retos[id]==='resuelto'};
      });
      notes.value=record.notes[id]||'';
      notes.oninput=()=>{
        const visit=root.querySelector('[data-visit] input');
        if(visit)visit.checked=false;
        record.notes[id]=notes.value;save();
        const badge=root.querySelector('[data-note-status]');
        if(badge)badge.textContent=saveError||readFailed?'Sin guardar':notes.value?'✓ Guardado':'';
        const summary=root.querySelector('[data-note-label]');
        if(summary)summary.textContent=notes.value?'Ver mis apuntes':'Añadir apuntes';
      };
      bindReflection(id,notes);
      BaseIA.Study?.draft(root,storageKey,id);
      BaseIA.Study?.pilot?.(root,storageKey,id,notes);
      if(lastQuiz)switchPane('review',false);
    }
  }
  function worksheet(){
    return detailed()?.lessons[day]?.worksheet?.map(label=>(BaseIA.Language?.localize(label)??label)+': …').join('\n')||'';
  }
  function followingClass(){
    const w=day<5?week:published[published.indexOf(week)+1];
    if(w===undefined)return null;
    const d=(day+1)%6;
    return {w,d,title:detailed(w).lessons[d].title.split(' · ')[0]};
  }
  function advance(){
    const next=followingClass();
    if(!next)view='plan';
    else {week=next.w;day=next.d;}
    lastQuiz=null;draw();scrollContent();
  }
  // Non-credit reflection. Persist only on explicit request, as personal notes.
  const decisions=[
  [
    "El gimnasio pide «cancelación anticipada». Se aceptan 30 minutos. ¿Qué puedes firmar?",
    [
      "Certificar un mínimo de 30 minutos.",
      "Registrar lo observado y pedir el límite exacto."
    ],
    1,
    "Una aceptación no fija el límite. Pide la regla y prueba el minuto anterior, el exacto y el siguiente."
  ],
  [
    "La tarifa es gratuita hasta 15 minutos inclusive. Pasan 14 y 16. Mañana se activa el cobro.",
    [
      "Retener el visto bueno hasta probar 15.",
      "Aceptar porque ya hay datos a ambos lados."
    ],
    0,
    "Una regla con < en lugar de <= también pasaría esos dos casos. A los 15 minutos debe cobrar cero."
  ],
  [
    "Soporte informa de una reserva perdida. El vídeo termina antes de volver a abrir la lista.",
    [
      "Pedir el ID y comprobar la lista tras reabrir.",
      "Asignar la causa a la base de datos."
    ],
    0,
    "Distingue desaparición visual y pérdida persistente. Registra versión, ID y lectura posterior."
  ],
  [
    "El cupón ya descuenta bien pero ahora el stock baja dos veces. El equipo quiere cerrar la versión.",
    [
      "Aprobar por haber resuelto el defecto original.",
      "Confirmar la corrección y bloquear por la regresión."
    ],
    1,
    "Cierra solo la incidencia confirmada. Abre otra con inventario inicial, compra única y dos descuentos de stock."
  ],
  [
    "Una IA afirma «restauración probada». El registro solo muestra el borrado. ¿Qué puedes concluir?",
    [
      "Restauración sin evidencia. Solicitar una ejecución.",
      "Restauración fallida en la versión probada."
    ],
    0,
    "La ausencia del paso impide evaluar su resultado. Restaura y compara el contenido original."
  ],
  null,
  [
    "Se muestra 12 con la entrada \"1\" y el ajuste 2. El contrato exige una suma numérica.",
    [
      "Aceptar 12 porque incluye ambos dígitos.",
      "Verificar tipo y exigir el número 3."
    ],
    1,
    "La concatenación también produce una salida. Comprueba el tipo y el valor después de la conversión."
  ],
  [
    "Salas · 3 min. Solo el móvil duplicaba reservas. Se bloqueó también el enlace directo. En mostrador dos solicitudes simultáneas para la última plaza dieron una confirmación. ¿Qué habilitarías?",
    [
      "Solo mostrador vigilado con parada ante duplicado.",
      "Reabrir móvil y mostrador porque hay una confirmación.",
      "Mantener bloqueo total por un riesgo residual concreto."
    ],
    0,
    "La prueba del mostrador no cubre el móvil. Si mantienes el bloqueo total, identifica un riesgo concreto para revisión humana."
  ],
  [
    "Una función imprime 9 y el código que la llama recibe undefined. El contrato pide devolver el precio.",
    [
      "Cerrar la prueba por el mensaje de consola.",
      "Exigir que la llamada devuelva 9."
    ],
    1,
    "Captura el valor devuelto y comprueba su tipo. Un mensaje correcto puede acompañar un retorno incorrecto."
  ],
  [
    "El contador acierta con [true,true]. Sospechas que suma todas las filas.",
    [
      "Probar [false,true] y esperar 1.",
      "Repetir con [true,true,true] y esperar 3."
    ],
    0,
    "Solo el primer conjunto mixto distingue un contador incondicional del que filtra por resultado."
  ],
  [
    "Se corrigió el primer índice. La última posición todavía no se procesa. ¿Qué prueba aísla el fallo?",
    [
      "Usar [true,false] y comprobar que obtiene 1.",
      "Usar [false,true] y exigir que cuente el último."
    ],
    1,
    "Si solo el último elemento aporta al total, omitirlo cambia el resultado."
  ],
  [
    "El validador pasa cinco entradas. El contrato exige rechazar una cantidad negativa, aún sin probar.",
    [
      "Firmar el requisito con las cinco pruebas verdes.",
      "Añadir un negativo y contrastar el rechazo."
    ],
    1,
    "Una batería solo respalda las condiciones que cubre. Añade el negativo y conserva un positivo de control."
  ],
  [
    "Tras reservar, la vista confirma dos plazas. El detalle del servidor conserva el cupo original.",
    [
      "Repetir la lectura sin caché para el mismo viaje.",
      "Certificar la reserva con la captura."
    ],
    0,
    "Conserva las dos observaciones y verifica el identificador antes de inferir la causa."
  ],
  [
    "El botón funciona con ratón. Con Tab se salta el control. ¿Qué alcance tiene la prueba?",
    [
      "Aceptar acceso por teclado porque el botón tiene nombre.",
      "Aprobar solo la interacción con ratón y registrar la barrera."
    ],
    1,
    "El nombre y el foco son comprobaciones distintas. Verifica orden de tabulación y activación."
  ],
  [
    "Una petición inválida recibe 400 y el saldo cambia de 40 a 39 en un entorno aislado.",
    [
      "Rechazar la operación por pérdida de integridad.",
      "Validar todo el contrato por el código 400."
    ],
    0,
    "El rechazo debe conservar los 40 puntos. Registra petición, respuesta y ambas lecturas."
  ],
  [
    "El contrato exige un entero positivo. El cliente convierte \"2\" en 2 antes de enviar.",
    [
      "Enviar una cadena directamente al simulador para probar la API.",
      "Afirmar que la API acepta cadenas."
    ],
    0,
    "Inspecciona el cuerpo enviado. Una conversión en cliente impide inferir cómo responde el servidor al texto."
  ],
  [
    "Se confirma una compra única. Al reabrir hay dos identificadores nuevos para el mismo pedido.",
    [
      "Aprobar porque existe al menos una reserva.",
      "Detener la aprobación y revisar la secuencia de solicitudes."
    ],
    1,
    "La unicidad forma parte del contrato. Reproduce desde una lista vacía con una sola acción."
  ],
  [
    "Un compañero probó un archivo local posterior al commit revisado. El resultado pasa.",
    [
      "Repetir sobre el commit exacto y registrar el estado del árbol.",
      "Trasladar la aprobación a la rama por compartir nombre."
    ],
    0,
    "El nombre de rama puede apuntar a otra versión. Asocia evidencia y SHA antes de publicar."
  ],
  [
    "Faro promete el reembolso en 24 horas. La política solo indica qué artículos admite.",
    [
      "Afirmar que tarda más de 24 horas.",
      "Retirar la promesa y pedir una fuente sobre plazos."
    ],
    1,
    "La fuente no establece ningún plazo. Cita la regla aplicable y deriva la consulta sin inventar una fecha."
  ],
  [
    "Un cambio de instrucciones acierta el día 14 pero omite la excepción de artículos abiertos.",
    [
      "Probar abierto y cerrado el mismo día antes de aceptar.",
      "Aceptar la instrucción por resolver la frontera de fecha."
    ],
    0,
    "Mantén el día fijo para aislar la excepción. Pide al asistente que cite la regla y se abstenga si falta un dato."
  ],
  [
    "B cita una cláusula inexistente para rechazar un artículo abierto. La conclusión coincide con la política.",
    [
      "Puntuar toda la respuesta como correcta.",
      "Separar veredicto correcto y referencia inventada."
    ],
    1,
    "Una referencia falsa impide revisar la respuesta. Sustitúyela por la excepción real y vuelve a evaluar."
  ],
  [
    "Hay cinco consultas. Tres pasan, una falla y una quedó sin evaluar. ¿Qué publicarías en el informe?",
    [
      "3/4 evaluadas con éxito, cobertura 4/5 y una pendiente.",
      "75 % de éxito sobre las cinco consultas."
    ],
    0,
    "La tasa observada necesita denominador y cobertura. Una consulta pendiente no equivale a un fallo confirmado."
  ],
  [
    "B mejora de 2/5 a 4/5 pero ahora cobra 4 € por una devolución elegible que era gratuita. Se promete corregirlo mañana.",
    [
      "Activar todas las respuestas por la media superior.",
      "Retener el canal de costes y probar de nuevo el caso."
    ],
    1,
    "Una regresión con perjuicio económico exige control verificado. Comprueba también un caso que B mejoró."
  ],
  [
    "El filtro de costes se verificó en chat y enlaces directos. Las consultas sobre precios van a una persona. Solo se permite orientar sobre elegibilidad ya probada.",
    [
      "Autorizar también costes por haber instalado el filtro.",
      "Habilitar solo elegibilidad y parar si aparece una tarifa.",
      "Mantener el bloqueo si documentas un riesgo residual."
    ],
    1,
    "Registra los canales probados, la derivación y el criterio de parada. La protección limita la exposición y no repara el modelo."
  ]
];
  function reflection(id){
    if(!decisions[id])return '';
    const [q,options]=decisions[id];
    return `<details class="fold" data-reflection><summary>Defiende tu decisión</summary>
      <fieldset class="s1-card"><legend>${h(q)}</legend>
      ${options.map((opt,i)=>'<label class="answer"><input name="defend" type="radio" value="'+i+'"><span>'+h(opt)+'</span></label>').join('')}
      </fieldset><p>Indica la evidencia, qué falta y qué resultado cambiaría tu decisión. Es una autoevaluación sin puntos.</p>
      <label>Justificación y riesgo pendiente<textarea maxlength="750" rows="3"></textarea></label>
      <button type="button" class="secondary" data-judge>Contrastar mi decisión</button>
      <div role="status"></div><button hidden class="secondary" type="button" data-keep>Guardar reflexión en el cuaderno</button></details>`;
  }
  function bindReflection(id,notes){
    const box=root.querySelector('[data-reflection]');if(!box)return;
    if(BaseIA.Defense?.mount(box,id,decisions[id],text=>{
      const draft=[notes.value,text].filter(Boolean).join('\n\n');
      if(!notes.value.includes(text)){
        if(draft.length>notes.maxLength)return BaseIA.Language?.language==='en'?'The notebook is full. Copy your answers before leaving.':'No cabe la reflexión. Copia tus respuestas antes de salir.';
        notes.value=draft;
      }
      notes.oninput();
      switchPane('review',false);
      return storageMessage();
    }))return;
    const [q,options,key,why]=decisions[id],out=box.querySelector('[role=status]'),keep=box.querySelector('[data-keep]'),reason=box.querySelector('textarea');
    const chosen=()=>box.querySelector('input:checked')?.value;
    box.oninput=()=>{keep.hidden=true;out.replaceChildren();};
    box.querySelector('[data-judge]').onclick=()=>{
      if(chosen()===undefined||!state.hasVisibleNote(reason.value)){out.textContent='Selecciona una decisión y explica el riesgo.';return;}
      const verdict=+chosen()===key?'Opción correcta. Tu justificación queda pendiente de revisión humana.':+chosen()===2?'Bloqueo conservador pendiente de revisión humana.':'Revisa el alcance.';
      out.replaceChildren();
      for(const line of [verdict,why]){const p=document.createElement('p');p.textContent=line;out.append(p);}
      keep.hidden=false;
    };
    keep.onclick=()=>{
      if(keep.hidden)return;
      const tr=t=>BaseIA.Language?.localize(t)??t;
      const text=[tr('Reflexión formativa'),tr(q),tr(options[chosen()]),reason.value].join('\n');
      const draft=[notes.value,text].filter(Boolean).join('\n\n');
      if(draft.length>notes.maxLength){out.textContent='Conserva tus notas. No cabe la reflexión completa.';return;}
      if(!notes.value.includes(text)){notes.value=draft;notes.oninput();}
      keep.hidden=true;switchPane('review',false);
      out.textContent=storageMessage()||'Reflexión guardada.';
    };
  }
  function lesson(){
    const detail=detailed(),unit=detail.lessons[day],id=week*6+day;
    const saved=week===0?BaseIA.Taller.delivered(day,record.notes[id]||'',record.workshops[day]??record.stockReport):state.noteReady(record.notes[id],week,day,record.noteModes?.[id]);
    const [question,concept,reason,example]=BaseIA.lecturas[id],academic=unit.academic;
    const next=followingClass();
    const destination=next?(next.w===week?'clase '+(next.d+1):'semana '+(next.w+1)):'programa';
    const [main,...sub]=unit.title.split(' · ');
    const earlier=day?`<details class="fold"><summary>Consultar días anteriores</summary>${detail.lessons.slice(0,day).map((prior,i)=>`<details><summary>Día ${i+1} · ${h(prior.title)}</summary><pre>${h(record.notes[week*6+i]||'Sin apuntes')}</pre></details>`).join('')}</details>`:'';
    return `
    <div class="flow" data-current-pane="learn" data-topic="${week}">
      <header class="flow-title">
        <div class="flow-meta"><span class="topic-name">${BaseIA.Visuals?.badge(week)||''}<span>${h(projects[week][0])}</span></span><span data-header-state>${record.done[id]?'✓ Completada · ':''}${h(state.sessionState(record,id))} · Día ${day+1} de 6</span></div>
        <h1>${h(main)}</h1>
        ${sub.length?'<p>'+h(sub.join(' · '))+'</p>':''}
      </header>
      <nav class="flow-steps" aria-label="Secciones de la clase">${[['learn','Aprende'],['lab','Practica'],['review','Revisa']].map(([key,label],i)=>button(label,'pane:'+key,'','aria-pressed="'+(i===0)+'"')).join('')}</nav>
      <section data-pane="learn">
        <div class="reading">
          ${academic?'<p class="academic-goal"><strong>Objetivo de la clase:</strong> '+h(academic.goal)+'</p><details class="fold"><summary>Recupera lo aprendido antes de empezar</summary><p>'+h(academic.recall)+'</p><p>Intenta responder sin consultar apuntes; vuelve después de la práctica para contrastar tu respuesta.</p></details>':''}
          ${id===0||id===14?'<details class="fold study-mini" data-mini open><summary>'+(id===0?'Tu primera decisión':'Andén · La plaza perdida')+'</summary><div data-case-body></div></details>':''}
          <h2>${h(question)}</h2>
          <p>${h(concept)}</p><p>${h(reason)}</p>
          <aside class="worked"><h3>Ejemplo explicado</h3><p>${h(example)}</p></aside>
          ${week===2?`<booking-check data-no-translate data-day="${day}"></booking-check>`:''}
          ${id<12?`<aside class="worked transfer"><h3>Antes de practicar</h3><p>${h(transfer[id*2])}</p><details><summary>Contrastar mi razonamiento</summary><p>${h(transfer[id*2+1])}</p></details></aside>`:''}
          <details class="fold"><summary>Profundizar en el tema</summary>
          ${unit.theory.map(t=>'<p>'+h(t)+'</p>').join('')}
          ${link(detail.resource[1],detail.resource[0]+' ↗','target="_blank" rel="noopener noreferrer"')}</details>
        </div>
        ${unit.timePlan?`<details class="fold"><summary>Organiza tus 120 minutos</summary><ul>${unit.timePlan.map(t=>'<li>'+h(t)+'</li>').join('')}</ul></details>`:''}
        <div class="flow-actions">${button('Ir a la práctica →','pane:lab','primary')}${saved?button('Revisar mi trabajo','pane:review','secondary'):''}</div>
      </section>
      <section data-pane="lab" hidden>
        ${id<24&&BaseIA.Visuals?'<study-trace data-no-translate data-lesson="'+id+'"></study-trace>':''}
        ${week===0&&BaseIA.Semana1Retos?'':`<div class="lab-brief"><p>${h(unit.tasks[0])}</p>${id===23?'<p>Antes de ver el resultado, anota tu decisión. Para cada caso registra consulta, respuesta A y B, regla, veredicto y riesgo. Añade dos consultas inéditas con resultado esperado. Cierra con una decisión revisada, el control que comprobaste y una señal para detener el servicio.</p>':''}
        <details class="fold"><summary>Pasos y pista</summary><ol>${unit.tasks.slice(1).map(t=>'<li>'+h(t)+'</li>').join('')}</ol><p>${h(unit.hint)}</p><p><strong>Ejemplo de la actividad</strong> ${h(unit.example)}</p></details></div>`}
        ${academic?'<details class="fold" data-academic-artifact><summary>Qué debes entregar y cómo revisarlo</summary><p>'+h(academic.artifact)+'</p><ul>'+academic.rubric.map(t=>'<li>'+h(t)+'</li>').join('')+'</ul><p>El texto abierto se revisa con estos criterios; no se acredita automáticamente.</p></details>':''}
        ${week===0&&BaseIA.Semana1Retos?'':earlier}
        ${week===0&&BaseIA.Semana1Retos?`<section class="workshop s1-challenge" data-s1-challenge="${day}"><small></small><h3 tabindex="-1">${h(BaseIA.Semana1Retos.titles[day])}</h3><div data-s1-body></div><p role="status" data-s1-status></p></section>`:''}
        ${week===0&&BaseIA.Semana1Retos?'':BaseIA.Taller.html(week,day,h)}
        <details class="fold notes-fold" data-notebook><summary><span data-note-label>${record.notes[id]?'Ver mis apuntes':'Añadir apuntes'}</span> <small data-note-status></small></summary>
          ${week===0?'':button('Usar plantilla','worksheet','secondary')+button('Usar apuntes libres','free-notes','secondary')}<p role="status" data-sheet-message>${record.noteModes?.[id]==='template'?'Modo plantilla: conserva los títulos y escribe texto o un número en cada apartado.':record.noteModes?.[id]==='free'?'Modo apuntes libres. Escribe tus resultados, dudas o ideas.':''}</p>
          <p>Usa datos ficticios. El cuaderno y sus copias se guardan sin cifrar. Evita datos personales y de empresa.</p><label for="campus-notes">Cuaderno personal</label>
          <textarea id="campus-notes" maxlength="20000" rows="5" data-notes placeholder="Resultados, dudas o ideas para repasar"></textarea>
        </details>
        <div class="flow-actions">${BaseIA.STATIC_HOST?'':button('Pedir ayuda','tutor','secondary')}${button('Ir al repaso →','pane:review','primary')}</div>
      </section>
      <section data-pane="review" hidden>
        <div data-review-summary></div>
        ${week>0?'<label class="answer" data-visit hidden><input type="checkbox"><span>He comparado el resultado esperado con el observado. Registrar el recorrido no acredita esta competencia.</span></label>':''}
        ${!(id<=5&&BaseIA.Semana1Retos)&&BaseIA.Evidence?.ids.includes(id)&&!BaseIA.Evidence.rewardIds.includes(id)?evidencePanel(id,true):''}
        ${id===5?'<section class="workshop s1-challenge" data-transfer6 hidden></section>':''}
        ${checkpoint(unit,id)}
        ${reflection(id)}
        ${week===0&&BaseIA.Semana1Retos?'':`<details class="fold"><summary>Contrastar mi respuesta</summary><p>${h(unit.answer||unit.hint)}</p><p>${h(unit.review)}</p></details>`}
        ${day===5?`<details class="fold" data-exam ${lastQuiz?'open':''}><summary>Control semanal · ${record.grades[week]>=80?'Aprobado':'Mínimo 80 %'}</summary>${quizView()}</details>${button('Descargar dossier semanal','dossier','secondary')}`:''}
        <p data-message role="alert" tabindex="-1"></p>
        <div class="flow-actions">${button('Volver a practicar','pane:lab','secondary')}${button(!next?(record.done[id]?'Ver programa':'Completar y ver programa'):record.done[id]?'Ir a la '+destination+' →':'Completar y pasar a la '+destination+' →','complete','primary')}</div>
      </section>
      <nav class="lesson-pager" aria-label="Navegar entre clases">
        ${id?button('← Anterior','previous','secondary'):''}
        ${next?`<button type="button" class="secondary next-class" data-action="next"><strong>Siguiente clase · ${next.w===week?"Día "+(next.d+1):"Semana "+(next.w+1)} →</strong><span>${h(next.title)}</span></button>`:button('Volver al programa','view:plan','secondary')}
      </nav>
    </div>`;
  }
  function quizView(){
    const quiz=weekQuiz(),best=record.grades[week];
    if(!lastQuiz)examDraft=BaseIA.Study?.attempt(examKey(),quiz,record.attempts?.[week]||0,BaseIA.Study.read(examKey()))||
      {at:0,answers:[],orders:quiz.map(q=>q[1].map((_,i)=>i))};
    quizIndex=lastQuiz?0:examDraft.at;
    return `<section class="campus-exam"><h3>Control semanal</h3>
      <p>${quiz.length} ${quiz.length===1?'pregunta':'preguntas'} · objetivo 80 %. ${best===undefined?'Sin calificación.':'Mejor nota registrada (incluye controles anteriores): '+best+'% · Intentos: '+(record.attempts[week]||0)}</p>
      <form data-quiz>
       <p data-question-count role="status">Pregunta ${quizIndex+1} de ${quiz.length}</p>
       ${quiz.map(([question,opts],i)=>`<fieldset data-question="${i}" ${i!==quizIndex?'hidden':''}><legend>${i+1}. ${h(question)}</legend>
        ${examDraft.orders[i].map(j=>`<label class="answer"><input type="radio" name="q${i}" value="${j}" ${lastQuiz?"disabled":""} ${(lastQuiz||examDraft).answers[i]===j?'checked':''}><span>${h(opts[j])}</span></label>`).join('')}
        ${lastQuiz?`<p class="feedback ${lastQuiz.correct[i]?'pass':'fail'}">${lastQuiz.correct[i]?'Correcto.':'Revisa: '+h(opts[quiz[i][2]])+'.'} ${h(quiz[i][3])}</p>`:''}</fieldset>`).join('')}
       <div class="flow-actions">
         <button type="button" class="secondary" data-action="question:prev" ${quizIndex?"":"hidden"}>Anterior</button>
         <button type="button" class="primary" data-action="question:next" ${quizIndex===quiz.length-1?"hidden":""}>Siguiente pregunta →</button>
         <button class="primary" type="submit" ${lastQuiz||quizIndex!==quiz.length-1?'hidden':''}>Corregir control</button>
         ${lastQuiz?button('Repetir control con otro orden','retest','secondary'):''}
       </div>
       <p tabindex="-1" data-quiz-message role="status">${lastQuiz?lastQuiz.grade+' % · '+(lastQuiz.grade>=state.PASS?'Control superado.':'Repasa y vuelve a intentarlo.'):''}</p>
      </form></section>`;
  }
  // IT-002 · BR-006. Casos y textos originales. Solo consulta metodológica
  // (28/12/2026): https://fullstackopen.com/en/part4/testing_the_backend/
  const checks=[
    ['Plazas','Reservar −2 plazas','Libres: 8','Libres: 10','La resta de una cantidad negativa aumentó las plazas. El rechazo debía dejar 8.'],
    ['Etiqueta','Guardar un título vacío','Título: Norte','Título: Norte','Se conservó el título original. El campo vacío no se guardó.'],
    ['Borrador','Cambiar a una fecha imposible','Versión: 3','Versión: 4','Aunque la fecha no aparezca, la versión avanzó. También hay que revisar los metadatos.'],
    ['Equipo','Añadir un alias duplicado','Ana y Leo','Ana y Leo','Siguen las mismas dos personas y no hay duplicados.'],
    ['Saldo','Canjear 90 puntos sin saldo suficiente','Puntos: 40','Puntos: 40','No hubo descuento parcial. Los 40 puntos siguen disponibles.'],
    ['Turnos','Asignar un turno sin hora','A: Luz · B: Sol','A: Luz · B: Luz','Hay dos turnos en ambos casos, pero B cambió de persona. Contar filas no basta.']
  ];
  function auditKey(){return localKey()+':it002:v1';}
  function answers(){
    try{
      const a=JSON.parse(localStorage.getItem(auditKey()));
      if(Array.isArray(a)&&a.length<=checks.length&&a.every(v=>typeof v==='boolean'))return a;
    }catch{}
    return [];
  }
  function audit(a=answers()){
    const n=a.length, score=a.filter((v,i)=>v===(checks[i][2]!==checks[i][3])).length;
    const item=checks[n];
    return `<section class="audit-panel" data-audit data-progress="${a.map(Number).join('')}" tabindex="-1" aria-label="Integridad de datos">
      <h3>HTTP 400 · ¿Se conservaron los datos?</h3>
      <p>La API rechaza cada solicitud con un 400. El contrato exige que ningún campo cambie. Compara el registro inicial con una consulta posterior.</p>
      <p role="status">${n} de 6 resueltos · ${score} aciertos · Objetivo 5/6</p>
      ${item?`<h4>Caso ${n+1} · ${item[0]}</h4><p>${item[1]} → HTTP 400</p>
        <div class="audit-pair"><p><strong>Antes</strong>${item[2]}</p><p><strong>Después</strong>${item[3]}</p></div>
        <div class="audit-actions">${button('Se conservan','audit:same','secondary')} ${button('Hay un cambio','audit:changed','primary')}</div>`
        :`<h4>${score>=5?'Práctica superada':'Repasa los casos y vuelve a intentarlo'}</h4>
        ${button('Repetir práctica','audit:reset','secondary')}`}
      <p data-audit-error role="alert"></p>
      ${a.map((v,i)=>{const [title,,before,after,why]=checks[i];
        return `<p><strong>${i+1} · ${title} · ${v===(before!==after)?'Correcto':'Revisa'}</strong><br>${why}</p>`;
      }).reverse().join('')}
    </section>`;
  }
  function planView(){
    const aims=[
      'Investiga reservas, tarifas y pagos. Entrega dos informes de incidencias y defiende tu decisión de lanzamiento.',
      'Predice qué hará el código, corrige seis funciones y comprueba los resultados con 30 entradas.',
      'Comprueba una reserva desde el navegador hasta el servidor y documenta 15 casos de prueba.',
      'Contrasta diez respuestas con la política de Faro. Documenta una regresión y decide qué se puede activar.'
    ];
    return `<section class="syllabus">
      <header><small>24 clases · 4 semanas · 48 horas de estudio</small>
        <h1>Programa de estudios</h1>
        <p>En cada clase encontrarás un ejemplo resuelto, un caso para practicar y una revisión de tus decisiones.</p>
      </header>
      <div class="week-pair">${published.map(w=>{
        const count=days.filter((_,d)=>record.done[w*6+d]).length;
        return `<details class="week-sheet" open>
          <summary>${BaseIA.Visuals?.badge(w)||''}<span>Semana ${w+1}</span><small>${count} / 6</small></summary>
          <h2>${h(weeks[w].row[0])}</h2><p>${h(aims[w]||weeks[w].row[1])}</p>
          <ol>${detailed(w).lessons.map((u,d)=>`<li><button type="button" data-action="session:${6*w+d}"><span aria-hidden="true">${record.done[6*w+d]?'✓':'0'+(d+1)}</span><span>${h(u.title.split(' · ')[0])}</span></button></li>`).join('')}</ol>
          ${button(count===6?'Repasar semana':count?'Continuar semana':'Empezar semana','week:'+w,'primary')}
        </details>`;
      }).join('')}</div>
      <details class="fold" data-http><summary>Práctica adicional · Integridad tras un rechazo</summary>${audit()}</details>
      <aside class="future-topics"><h2>Próximos contenidos</h2>
      <p>Estamos preparando los siguientes bloques. Los publicaremos cuando sus prácticas y evaluaciones estén revisadas en ambos idiomas.</p>
      <ul><li>API y SQL</li><li>Automatización con Playwright</li><li>Python y evaluación avanzada de IA</li></ul></aside>
    </section>`;
  }
  function portfolioView(){
    return `<div class="campus-work portfolio-work"><skill-map data-no-translate></skill-map>
      <details class="fold" data-portfolio><summary>Portafolio · Preparar una revisión</summary>
        <p>Usa datos ficticios. El primer archivo solo incluye el caso y la guía de revisión. Comprueba el texto antes de compartirlo.</p>
        <p>Estos borradores se guardan aparte en este navegador. Descárgalos antes de importar otra copia del expediente.</p>
      </details>
    </div>`;
  }
  function recordView(){
    const stats=visibleStats();
    return `<header class="lesson-banner"><p>Expediente local</p><h2>Seguimiento académico</h2><p>Resultados y entregas de tu propio itinerario.</p></header>
    <div class="campus-work">
      ${journey(stats)}
      <p>${stats.sessions} de ${stats.totalSessions} sesiones recorridas · ${stats.demonstrated} con competencia demostrada · ${stats.exams} controles superados. Recorrer una sesión registra actividad; no acredita el dominio. Los tres estados visibles (Pendiente, Recorrida y Competencia demostrada) se calculan desde la evidencia local sin borrar progreso anterior.</p>
      <p>Este navegador guarda tus apuntes y resultados. Quien use el mismo perfil del navegador puede verlos. El archivo JSON incluye el cuaderno y los apuntes archivados sin cifrar. Guárdalo en privado.</p>
      <div class="practice-links">${button('Exportar progreso y cuaderno','export','primary')}${button('Importar una copia','import','secondary')}
      <input type="file" data-import accept="application/json,.json" hidden></div>
      <p class="muted">Antes de importar, exporta tu progreso actual. La copia sustituirá los datos de este perfil en este navegador.</p>
      ${Object.keys(record.evidenceArchive||{}).length?'<details class="fold"><summary>Evidencia anterior conservada</summary><p>Los intentos antiguos se conservan en el JSON de progreso; no se confunden con los nuevos retos. No se pierde XP ni la marca de clase recorrida.</p><ul>'+Object.entries(record.evidenceArchive).map(([k,v])=>'<li>Clase '+(+k.split(':')[0]+1)+' · registro histórico '+(+k.split(':')[1]+1)+'</li>').join('')+'</ul></details>':''}
      ${Object.keys(record.archive).length?'<details class="hint"><summary>Apuntes archivados de la versión anterior</summary>'+Object.entries(record.archive).map(([k,v])=>'<p><strong>Sesión antigua '+(+k+1)+'</strong></p><pre>'+h(v)+'</pre>').join('')+'</details>':''}
      ${BaseIA.Evidence?`<details class="fold"><summary>Evidencia de prácticas y repaso</summary><p>Las sesiones anteriores conservan su avance. Cuando todavía no existe una evaluación específica, no se presume competencia.</p><ul>${[...new Set([0,1,2,3,4,5,...BaseIA.Evidence.ids])].filter(publicSession).map(id=>'<li><strong>S'+(Math.floor(id/6)+1)+'D'+(id%6+1)+' · '+h((id<=5&&BaseIA.Semana1Retos?.titles[id])||BaseIA.Evidence.titles[id]||'')+'</strong> · <span class="session-state-pill" data-session-state="'+h(state.sessionState(record,id))+'">'+h(state.sessionState(record,id))+'</span><br>'+h(evidenceLabel(id))+'</li>').join('')}</ul></details>`:''}
      <div data-portfolio hidden></div>
      <button type="button" class="secondary" data-no-translate data-action="view:portfolio"><span class="pf-es">Mi portfolio</span><span class="pf-en">My portfolio</span></button>
      <h3>Calificaciones por semana</h3>
      <div class="grade-list">${weeks.map(({row},w)=>{
        if(!available[w])return "";
        const grade=record.grades[w],done=days.filter((_,d)=>record.done[w*6+d]).length;
        return `<div class="grade-row">${weekButton(w)}
          <span>${done}/6</span><span class="${grade>=state.PASS?'pass':''}">${grade===undefined?'Pendiente':grade+'%'}</span></div>`;
      }).join('')}</div>
    </div>`;
  }
  root.addEventListener('click',e=>{
    const action=e.target.closest('button[data-action]')?.dataset.action;
    if(!action)return;
    const [name,arg]=action.split(':');
    if(name==='audit'&&view==='plan'){
      const fold=root.querySelector('[data-http]');
      if(fold)fold.open=true;
      const panel=root.querySelector('[data-audit]');
      if(!panel)return;
      if(arg!=='open'){
        const a=answers();
        if(panel.dataset.progress!==a.map(Number).join('')){
          panel.outerHTML=audit(a);
          const fresh=root.querySelector('[data-audit]');
          fresh.querySelector('[data-audit-error]').textContent='La práctica cambió en otra pestaña. Revisa el caso actual. No se registró tu acción.';
          fresh.focus();
          return;
        }
        if(arg==='reset')a.length=0;
        else if(a.length<checks.length)a.push(arg==='changed');
        try{
          if(storageKey!==localKey())throw new Error();
          localStorage.setItem(auditKey(),JSON.stringify(a));
        }catch{
          panel.querySelector('[data-audit-error]').textContent='No se pudo guardar. Comprueba el almacenamiento y vuelve a abrir el campus.';
          return;
        }
        panel.outerHTML=audit(a);
      }
      const target=root.querySelector('[data-audit]');
      target.focus();
      target.scrollIntoView({block:'start'});
      return;
    }
    if(name==='retest'&&lastQuiz){
      lastQuiz=null;root.querySelector('.campus-exam').outerHTML=quizView();
      root.querySelector('[data-quiz] input').focus();return;
    }
    if(name==='question'){
      const form=root.querySelector('[data-quiz]');
      const rows=form.querySelectorAll('[data-question]');
      const message=form.querySelector('[data-quiz-message]');
      if(arg==='next'&&!rows[quizIndex].querySelector('input:checked')){
        message.textContent='Selecciona una respuesta para continuar.';return;
      }
      quizIndex=Math.max(0,Math.min(rows.length-1,quizIndex+(arg==='next'?1:-1)));
      rows.forEach((item,i)=>item.hidden=i!==quizIndex);
      form.querySelector('[data-question-count]').textContent='Pregunta '+(quizIndex+1)+' de '+rows.length;
      form.querySelector('[data-action="question:prev"]').hidden=quizIndex===0;
      form.querySelector('[data-action="question:next"]').hidden=quizIndex===rows.length-1;
      form.querySelector('[type=submit]').hidden=!!lastQuiz||quizIndex!==rows.length-1;
      message.textContent='';
      if(!lastQuiz){examDraft.at=quizIndex;saveExam();}
      const focus=lastQuiz?rows[quizIndex].querySelector('legend'):rows[quizIndex].querySelector('input:checked,input');
      if(lastQuiz)focus.tabIndex=-1;
      focus.focus();return;
    }
    if(name==='save-summary'&&view==='lesson'&&week===0&&BaseIA.Semana1Retos?.completed(day,record.evidence?.[day])){
      const notes=root.querySelector('[data-notes]');
      if(!notes.value.trim()){
        const summary=BaseIA.Semana1Retos.dossier(day,record.evidence[day]);
        if(summary.length>notes.maxLength){
          root.querySelector('[data-message]').textContent='Escribe un resumen breve en el cuaderno de Practica.';
          return;
        }
        notes.value=summary;notes.oninput();
      }
      switchPane('review',false);return;
    }
    if(name==='pane'){
      switchPane(arg);
      if(arg==='lab'&&record.notes[week*6+day]&&week>0){
        const note=root.querySelector('[data-notebook]');if(note)note.open=true;
      }
      return;
    }
    if(name==='view'&&arg===view){if(view==='lesson')switchPane('learn');return;}
    if(name==='session'&&/^\d+$/.test(arg)&&publicSession(+arg)){
      week=Math.floor(+arg/6);day=+arg%6;view='lesson';lastQuiz=null;draw();scrollContent();return;
    }
    if(name==='reinforce'&&['record','portfolio'].includes(view)&&/^\d+$/.test(arg)&&publicSession(+arg)){
      const id=+arg,pane=id<6?'lab':'review';
      returnTo({id,pane});
      const heading=root.querySelector(id<6?'[data-s1-challenge] h3':id===6?'type-exercise[data-kind=review] h3':'[data-evidence] h3');
      heading?.focus({preventScroll:true});
      heading?.scrollIntoView({block:'center',behavior:'instant'});
      return;
    }
    if(name==='retry'&&/^\d+$/.test(arg)&&publicSession(+arg)){
      if(view!=='lesson'||week*6+day!==+arg){week=Math.floor(+arg/6);day=+arg%6;view='lesson';lastQuiz=null;draw();}
      switchPane('review',false);root.querySelector('[data-check]')?.scrollIntoView?.({block:'center'});return;
    }
    if(name==='check'&&view==='lesson'&&/^[012]$/.test(arg)){
      const id=week*6+day,unit=detailed().lessons[day],ok=+arg===unit.challenge[2];
      if(id===1&&BaseIA.Limites||BaseIA.Evidence?.rewardIds.includes(id))return;
      const previous=record.retos[id];
      const reward=state.challenge(record,id,ok);
      if(!save()){
        if(previous===undefined)delete record.retos[id];
        else record.retos[id]=previous;
        const notice=root.querySelector('[data-check-message]');
        notice.setAttribute?.('data-outcome','retry');
        notice.textContent=(ok?'Respuesta correcta. ':'Revisa tu elección. '+unit.hint+' ')+
          'Intento sin guardar. '+(reward?'No se han sumado XP. ':'')+
          (saveError===conflict?'Conserva tus apuntes y recarga antes de repetir.':'Vuelve a elegir para reintentar.');
        return;
      }
      for(const b of root.querySelectorAll?.('[data-check] button')||[])b.setAttribute('aria-pressed',String(b.dataset.action===action));
      const feedback=root.querySelector('[data-check-message]');
      feedback.setAttribute?.('data-outcome',ok?'correct':'retry');
      feedback.textContent=ok?(reward?'+20 XP · ':'Correcto · ')+unit.challenge[3]+(badges()[week]?' · Insignia conseguida.':''):'Revisa tu elección. '+unit.hint;
      const panel=root.querySelector('.quest');
      if(panel)panel.outerHTML=journey(state.stats(record));
      const tag=root.querySelector('[data-check] small');
      if(tag&&ok)tag.textContent='RETO BREVE · ✓ RESUELTO';
      const xp=root.querySelector('.side-xp');if(xp)xp.textContent='Nivel '+state.stats(record).level+' · '+state.stats(record).xp+' XP';
      const total=root.querySelector('.road progress + small');
      if(total)total.textContent=visibleStats().exams+'/'+published.length+' controles · '+state.stats(record).xp+' XP';
      return;
    }

    if(name==='dossier'){
      const en=BaseIA.Language?.language==='en',tr=t=>BaseIA.Language?.localize(t)??t;
      const content=detailed().lessons.map((unit,i)=>{const sid=week*6+i,raw=record.evidence?.[sid];const extra=raw&&(BaseIA.Semana1Retos?.decode(sid,raw)?BaseIA.Semana1Retos.dossier(sid,raw):BaseIA.Evidence?.dossier(sid,raw));return (en?'Day ':'Día ')+(i+1)+' · '+tr(unit.title)+'\n'+(record.notes[sid]||tr('Pendiente'))+(extra&&!record.notes[sid]?.includes(extra)?'\n\n'+extra:'');}).join('\n\n');
      const url=URL.createObjectURL(new Blob([tr(projects[week][0])+' · '+(en?'Simulated practice':'Práctica simulada')+'\n\n'+content],{type:'text/plain;charset=utf-8'}));
      const a=document.createElement('a');a.href=url;a.download='BaseAI-semana-'+(week+1)+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;
    }
    if(name==='theme'){
      if(window.BaseAITheme)window.BaseAITheme.set(!slate);
      else{slate=!slate;root.classList.toggle('slate',slate);try{localStorage.setItem('study-theme',slate?'slate':'light');}catch{}}
      return;
    }
    if(name==='return-work'){
      const point=resumePoint();
      if(point)returnTo(point);else render();
      return;
    }
    if(name==='resume'){goNext();draw();scrollContent();return;}
    if(name==='view'&&['lesson','plan','record','portfolio'].includes(arg)){view=arg;lastQuiz=null;draw();scrollContent();return;}
    if(name==='week'||name==='start'){setWeek(Number(arg));return;}
    if(name==='day'){
      if(view!=='lesson'||!/^[0-5]$/.test(arg))return;
      if(day===Number(arg)){const menu=root.querySelector('[data-days]');if(menu&&!window.matchMedia?.('(min-width: 860px)').matches)menu.open=false;return;}
      day=Number(arg);lastQuiz=null;draw();
      scrollContent();
      return;
    }
    if(name==='tutor'&&!BaseIA.STATIC_HOST){BaseIA.Tutor.toggle(true);return;}
    if(name==='next'&&view==='lesson'){
      if(saveError||readFailed){root.querySelector('[data-storage]')?.focus?.();return;}
      if(followingClass())advance();
      return;
    }
    if(name==='previous'&&view==='lesson'){
      if(day>0)day--;
      else if(week!==published[0]){week=published[published.indexOf(week)-1];day=5;}
      else return;
      lastQuiz=null;draw();scrollContent();return;
    }
    if(name==='worksheet'&&view==='lesson'&&worksheet()){
      const notes=root.querySelector('[data-notes]');
      if(notes.value.trim()){
        root.querySelector('[data-sheet-message]').textContent='Tu cuaderno ya tiene contenido. Se conserva tal cual.';
        return;
      }
      if(week>0){
        (record.noteModes||={})[week*6+day]='template';
        root.querySelector('[data-sheet-message]').textContent='Modo plantilla: conserva los títulos y escribe texto o un número en cada apartado.';
      }
      notes.value=worksheet();
      notes.oninput();
      notes.focus();
      return;
    }
    if(name==='free-notes'&&view==='lesson'&&week>0){
      const notes=root.querySelector('[data-notes]'), id=week*6+day;
      const message=root.querySelector('[data-sheet-message]');
      if(notes.value.length){
        message.textContent='Para cambiar de modo, guarda una copia de tu borrador y vacía el cuaderno. No se ha eliminado ningún texto.';
        return;
      }
      (record.noteModes||={})[id]='free';
      notes.oninput();
      message.textContent='Modo apuntes libres. Escribe tus resultados, dudas o ideas.';
      notes.focus();
      return;
    }
    if(name==='complete'&&view==='lesson'){
      const sheet=worksheet(), draft=record.notes[week*6+day]||'';
      if(record.noteModes?.[week*6+day]!=='free' && sheet && draft.trim() && sheet.split('\n').some(line=>draft.split('\n').some(row=>row.trim()===line))){
        root.querySelector('[data-message]').textContent='Sustituye los puntos de la plantilla por tus respuestas antes de continuar.';
        return;
      }
      const s1Finished=week===0&&!!BaseIA.Semana1Retos?.completed(day,record.evidence?.[day]);
      if(week===0&&!record.done[day]&&draft.trim()&&!s1Finished&&!BaseIA.Taller.delivered(day,draft,record.workshops[day]??record.stockReport)){
        root.querySelector('[data-message]').textContent='Ejecuta los casos, comprueba los veredictos y guarda el informe de esta práctica antes de completar la sesión.';
        return;
      }
      const sessionId=week*6+day, alreadyDone=record.done[sessionId];
      const visit=root.querySelector('[data-visit]:not([hidden]) input');
      if(visit&&!visit.checked){
        root.querySelector('[data-message]').textContent='Revisa el resultado de tu práctica y confirma la comparación antes de registrar el recorrido.';
        visit.focus();return;
      }
      const error=state.complete(record,week,day);
      if(error){root.querySelector('[data-message]').textContent=error;const exam=root.querySelector('[data-exam]');if(exam&&state.noteReady(draft,week,day,record.noteModes?.[sessionId])&&!(record.grades[week]>=80)){exam.open=true;exam.scrollIntoView?.({block:'start'});}return;}
      save();
      if(saveError||readFailed){
        if(!alreadyDone)delete record.done[sessionId];
        root.querySelector('[data-message]').textContent=storageMessage();
        return;
      }
      BaseIA.Study?.clearDraft(storageKey,sessionId);
      advance();return;
    }
    if(name==='export'){
      const blob=new Blob([JSON.stringify(record,null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download='baseai-expediente-2027.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;
    }
    if(name==='import')root.querySelector('[data-import]').click();
  });
  root.addEventListener('submit',e=>{
    if(!e.target.matches('[data-quiz]'))return;
    e.preventDefault();
    if(lastQuiz)return;
    const quiz=weekQuiz();
    const answers=quiz.map((_,i)=>{
      const sel=e.target.querySelector('input[name="q'+i+'"]:checked');
      return sel?Number(sel.value):NaN;
    });
    const result=state.score(record,week,quiz,answers);
    if(!result){root.querySelector('[data-quiz-message]').textContent='Responde todas las preguntas.';return;}
    lastQuiz=result;save();const panel=root.querySelector('.campus-exam');if(panel)panel.outerHTML=quizView();else draw();root.querySelector('[data-quiz-message]')?.focus?.();
  });
  root.addEventListener('change',async e=>{
    if(e.target.type==='radio'&&e.target.matches('[data-quiz] input')&&examDraft&&!lastQuiz){
      examDraft.answers[quizIndex]=Number(e.target.value);saveExam();return;
    }
    if(!e.target.matches('[data-import]'))return;
    const file=e.target.files[0];if(!file)return;
    try{
      if(file.size>6000000)throw new Error('Archivo demasiado grande.');
      const key=storageKey;
      const raw=JSON.parse(await file.text());
      if(key!==storageKey || key!==localKey())throw new Error('El perfil ha cambiado.');
      const candidate=validatedCopy(raw);
      const summary=r=>Object.keys(r.done).length+' sesiones completadas, '+Object.keys(r.grades).length+' controles y '+(Object.keys(r.notes).length+Object.keys(r.archive).length)+' apuntes';
      if(!confirm('Actual: '+summary(record)+'\nCopia: '+summary(candidate)+'\n¿Sustituir el expediente local? Se perderán los cambios que no estén en la copia.'))return;
      try{persist(candidate);}
      catch(error){if(readFailed || error?.message===conflict)throw error;throw new Error('No se pudo guardar la copia. Se mantiene el expediente actual.');}
      record=candidate;
      BaseIA.Study?.resetLocal(storageKey);
    }catch(error){alert('No se pudo importar: '+(error instanceof SyntaxError?'JSON no válido.':error.message));return;}
    finally{e.target.value='';}
    goNext();draw();
  });
  function context(){
    if(!record||storageKey!==localKey())return 'Campus QA e IA. Abre una clase para contextualizar.';
    const unit=detailed()?.lessons[day],topic=current().row;
    return 'Campus QA e IA 2027 · Semana '+(week+1)+' · Día '+(day+1)+' · '+(unit?.title||topic[0])+' · Objetivo: '+(unit?.objectives.join('. ')||topic[1])+' · Actividad: '+(unit?.tasks.join('. ')||BaseIA.guias?.[week]?.tasks[day]||topic[2]);
  }
  return {render,context,open};
})();

// IT-023. Formative only. Keep the same trace across language changes.
if (typeof customElements !== 'undefined' && !customElements.get('booking-check')) {
  customElements.define('booking-check', class extends HTMLElement {
    connectedCallback() {
      this.seats ??= 4 + Math.floor(Math.random()*6);
      this.watch = new MutationObserver(()=>this.paint());
      this.watch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
      this.paint();
    }
    disconnectedCallback(){ this.watch.disconnect(); }
    paint(){
      const n=this.seats, en=document.documentElement.lang==='en';
      const t=(es,eng)=>en?eng:es;
      const [question,key,trace,why]=[
        [t(`Quedan ${n} plazas. La pantalla descuenta dos al pulsar Reservar. Si la reserva se confirma, ¿cuántas plazas debe devolver una consulta actualizada al servidor?`,
           `${n} seats remain. The screen subtracts two when you click Book. If confirmed, how many seats should a fresh server query return?`),
         n-2,`UI → ${n-2} · GET /events/7 → ${n}`,
         t('La lectura posterior contradice la pantalla. Repite con la misma sesión y sin caché antes de atribuir el fallo a la base de datos.',
           'The later read contradicts the screen. Retry in the same session without caching before blaming the database.')],
        [t('Hay dos regiones, Mañana y Tarde. Cada una contiene un botón Reservar. ¿Cuántas coincidencias devuelve buscar por rol de botón y nombre Reservar en toda la página?',
           'Two regions, Morning and Afternoon, each contain a Book button. How many matches does a page-wide search by button role and name Book return?'),
         2,t('Tras reordenar, Tarde aparece primero.','After reordering, Afternoon appears first.'),
         t('Elegir el primero cambia el turno. Acota la búsqueda a Mañana y comprueba el turno en la confirmación. Prueba también con el teclado.',
           'Picking the first button changes the time slot. Scope the search to Morning and verify the slot in the confirmation. Try the keyboard too.')],
        [t(`Quedan ${n} plazas. El contrato exige 409 sin cambios si se supera el cupo. Pides ${n+1}. ¿Qué disponibilidad esperas después?`,
           `${n} seats remain. The contract requires 409 with no changes when capacity is exceeded. You request ${n+1}. How many seats should remain?`),
         n,`POST /bookings → 409 · GET /events/7 → ${n-1}`,
         t('El código cumple, pero falta una plaza. Registra el valor inicial y el final y descarta reservas simultáneas.',
           'The status matches, but one seat is missing. Record both counts and rule out concurrent bookings.')],
        [t('El servicio acepta solo enteros positivos en seats. Un tipo incorrecto debe devolver 400. ¿Qué código esperas para {"seats":"2"}?',
           'The service accepts only positive integers in seats. Wrong types must return 400. Which status do you expect for {"seats":"2"}?'),
         400,'POST /bookings → 201 · {"seats":2}',
         t('El JSON de entrada es válido, pero las comillas indican texto. El servicio aceptó un tipo prohibido. Compara con 2 sin comillas.',
           'The input is valid JSON, but the quotes indicate a string. The service accepted a forbidden type. Compare with an unquoted 2.')],
        [t('La lista empieza vacía. Una compra de dos plazas debe generar una sola reserva. ¿Cuántos identificadores distintos esperas al volver a abrir la lista?',
           'The list starts empty. Buying two seats must create a single booking. How many distinct IDs should appear when you reopen the list?'),
         1,'POST → 201 · GET /bookings → [71,72]',
         t('Hay dos identificadores para una compra. Comprueba el número de solicitudes antes de concluir que hubo un doble clic.',
           'There are two IDs for one purchase. Check the request count before concluding that someone clicked twice.')],
        [t('El informe contiene 3 casos al ejecutar git add report.md. Añades un cuarto y ejecutas git commit sin opciones ni otro git add. ¿Cuántos casos podrá leer otra persona en ese commit?',
           'The report has 3 cases when you run git add report.md. You add a fourth and run git commit without flags or another git add. How many cases can a reviewer read in that commit?'),
         3,'git diff → + QA-04',
         t('El cuarto caso quedó en tu copia de trabajo. Prepara el cambio, revisa git diff --cached y registra la versión que reproduce la incidencia.',
           'The fourth case stayed in your working copy. Stage the change, review git diff --cached and record the version that reproduces the issue.')]
      ][Number(this.dataset.day)];
      if(!this.firstChild){
        this.innerHTML='<aside class="worked transfer"><h3></h3><p></p><label><span></span> <input size="6" inputmode="numeric" maxlength="5"></label> <button type="button" class="secondary"></button><p role="status"></p></aside>';
        const input=this.querySelector('input');
        this.querySelector('button').onclick=()=>{
          this.answer=input.value.trim();
          this.paint();
        };
        input.oninput=()=>{this.answer=undefined;this.paint();};
      }
      const set=(selector,value)=>{this.querySelector(selector).textContent=value;};
      set('h3',t('Reservas · Predice antes de comprobar','Bookings · Predict before checking'));
      set('p',question);
      set('span',t('Predicción numérica','Numeric prediction'));
      set('button',t('Ver el registro simulado','Show simulated log'));
      set('[role=status]',this.answer===undefined?'':!/^\d+$/.test(this.answer)?
        t('Introduce un número entero.','Enter a whole number.'):
        (Number(this.answer)===key?t('Predicción correcta.','Correct prediction.'):t('Valor esperado','Expected value')+' '+key+'.')+
        ' '+trace+'. '+why+' '+t('Anota qué puedes demostrar y qué falta comprobar.','Record what you can prove and what still needs checking.'));
    }
  });
}
