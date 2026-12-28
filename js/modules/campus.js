window.BaseIA.Campus = (() => {
  const plan=BaseIA.programa;
  const state=BaseIA.CampusState;
  const root=document.getElementById('view-inicio');
  const weeks=plan.flatMap((mod,m)=>mod[2].map((row,position)=>({row,m,position})));
  const labIcons=[
    '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V2h6v2M8 12l3 3 5-6"/>',
    '<rect x="2" y="2" width="20" height="20" rx="4"/><text x="5" y="17" fill="currentColor" stroke="none" font-size="12" font-weight="700">JS</text>',
    '<path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10zM20 2v5M17.5 4.5h5"/>'
  ];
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
    for(const field of ['notes','done','grades','attempts','archive']){
      const section=raw[field];
      if(section===undefined && ['attempts','archive'].includes(field))continue;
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
      }else record=validatedCopy(raw);
    }catch{record=state.empty();readFailed=true;}
  }
  function storageMessage(){
    if(readFailed)return 'No se pudo leer el expediente. Los cambios son temporales. Exporta tus apuntes antes de salir.';
    if(saveError)return saveError;
    return snapshot==null?'El progreso se guardará en este navegador':'Guardado en este navegador';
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
  }
  // Availability depends on published material, never on a student's grades.
  const available=weeks.map((_,w)=>{
    const lessons=detailed(w)?.lessons;
    return lessons?.length===days.length && days.every((_,d)=>{
      const item=lessons[d];
      return item?.title && item.objectives?.length && item.theory?.length &&
        item.tasks?.length && !!item.deliverable;
    });
  });
  const published=weeks.map((_,i)=>i).filter(w=>available[w]);
  const readyCount=plan.map((mod,m)=>mod[2].filter((_,i)=>available[moduleStart(m)+i]).length);
  function moduleLabel(m,title){
    return readyCount[m]?h(title):'<span aria-hidden="true">🔒</span> '+h(title)+' <small>En preparación</small>';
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
    if(!available[w])return '<button type="button" disabled class="'+cls+' pending-week"><span aria-hidden="true">🔒</span> '+h(label)+' <small>En preparación</small></button>';
    const active=sidebar&&w===week&&view==='lesson';
    return button((record.done[w*6+5]?'✓ ':'')+label,'week:'+w,active?'selected':cls,active?'aria-current="page"':'');
  }
  function goNext(){
    const next=nextLesson();
    week=next.week;day=next.day;view='lesson';lastQuiz=null;
  }
  function render(){
    if(storageKey!==localKey()||!record){load();goNext();}
    draw();
  }
  function setWeek(index){
    if(!Number.isInteger(index)||!available[index])return;
    week=index;day=days.findIndex((_,i)=>!record.done[week*6+i]);if(day<0)day=5;
    view='lesson';lastQuiz=null;draw();scrollContent();
  }
  function scrollContent(){
    const pane=root.querySelector('.campus-content');
    pane?.focus?.({preventScroll:true});
    pane?.scrollIntoView({block:'start',behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  function dayDate(w,d){
    const date=new Date(Date.UTC(2027,0,4+w*7+d));
    return new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',timeZone:'UTC'}).format(date);
  }
  function coursePercent(m){
    const start=moduleStart(m)*6, length=plan[m][2].length*6;
    let n=0;for(let i=start;i<start+length;i++)if(record.done[i])n++;
    return Math.round(n/length*100);
  }
  let slate=false;
  try { slate=localStorage.getItem('study-theme')==='slate'; } catch {}
  function draw(){
    root.classList?.toggle('slate',slate);
    const stats=state.stats(record), next=nextLesson();
    const first=!stats.sessions&&!Object.values(record.notes).some(Boolean)&&!Object.keys(record.grades).length;
    const topic=detailed(next.week)?.lessons[next.day];
    root.innerHTML=`
      <div class="study-intro"><span>Aprende. Practica. Evoluciona.</span>
        ${button('Tema: '+(slate?'Pizarra':'Claro'),'theme','theme-switch','aria-pressed="'+slate+'"')}
      </div>
      <div class="hero">
        <div><small>${next.allDone?'CLASES DISPONIBLES COMPLETADAS':first?'BASE AI STUDY · FORMACIÓN GRATUITA':'SEMANA '+(next.week+1)+' · DÍA '+(next.day+1)+' · 2 HORAS'}</small>
        <h1>${first?'Aprende QA e inteligencia artificial':h(topic?.title || weeks[next.week].row[0])}</h1>
        <p>${first?'Empieza desde cero. Prueba una aplicación, aprende a programar y evalúa respuestas de IA.':h(topic?.objectives[0] || BaseIA.guias?.[next.week]?.tasks[next.day] || days[next.day])}</p>
        <div class="hero-actions">
          ${button(next.allDone?'Repasar':first?'Empezar clase':'Continuar','resume','primary')}
          ${button('Ver programa','view:plan','secondary')}
        </div>
        <p class="up-next">${first?'Primera clase · Qué hace un QA · 2 horas':stats.percent+' % del itinerario completado'}</p>
        </div>
        <img class="summit" src="assets/ruta.webp" width="960" height="640" fetchpriority="high" alt="">

      </div>
      <section class="road" aria-label="Sesiones de la semana">
        <div class="spread"><strong>Semana ${week+1} · Día ${day+1} de 6 — ${h(current().row[0])}</strong><small>${stats.sessions}/${stats.totalSessions} sesiones · ${stats.hours} h estimadas</small></div>
        <p class="muted">${published.length} de ${weeks.length} semanas disponibles · 🔒 ${weeks.length-published.length} en preparación</p>
        <div class="spread"><progress value="${stats.sessions}" max="${stats.totalSessions}" aria-label="Progreso general"></progress><small>${stats.exams}/40 controles · ${stats.exams*100} XP</small></div>
      </section>
      <h2 class="labTitle">Laboratorios</h2>
      <nav class="lablinks" aria-label="Prácticas en línea">${['qa','js','web','ai'].map((key,i)=>
        `<a href="labs/index.html?area=${key}" target="_blank" rel="noopener"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${labIcons[i]}</svg>${['QA manual','JavaScript','Web y API','Evaluación IA'][i]}<span aria-hidden="true"></span></a>`).join('')}</nav>
      <details class="awards"><summary>Cómo estudiar y guardar tu progreso</summary>
        <h3>¿Por dónde empiezo?</h3><p>Abre la primera clase o elige una de las 40 semanas del plan. Cada semana tiene seis sesiones y un control. Puedes probar los laboratorios por separado.</p>
        <h3>¿Puedo cambiar de dispositivo?</h3><p>Tu expediente se guarda en este navegador. Exporta una copia desde Mi expediente e impórtala en el otro dispositivo. Importar sustituye los datos locales.</p>
        ${button('Ir a mi expediente','view:record','secondary')}
        <h3>¿Qué acreditan las insignias?</h3><p>Reflejan tus controles aprobados en esta formación independiente. No son una titulación oficial.</p>
      </details>
      <details class="awards"><summary>◆ Mis insignias · ${stats.exams} de 40</summary>Obtienes 100 XP y una insignia por cada control superado al 80 % o más. Repetirlo no suma puntos.
      ${weeks.map((w,k)=>record.grades[k]>=80?'<p>◆ '+h(w.row[0])+'</p>':'').join('')}</details>
      <nav class="campus-tabs" aria-label="Secciones del campus">
        ${[['lesson','Aula virtual'],['plan','Plan de estudios'],['record','Mi expediente']].map(([key,title])=>button(title,'view:'+key,view===key?'selected':'',view===key?'aria-current="page"':'')).join('')}
        ${link('labs/index.html','Todos los laboratorios','class="campus-lab-link"')}
      </nav>
      <div class="campus-layout">
        <aside class="campus-sidebar" aria-label="Asignaturas">
          <h2>Asignaturas</h2>
          ${plan.map(([title,,rows],m)=>`<details ${m===current().m?'open':''}><summary><span>${moduleLabel(m,title)}</span>${readyCount[m]?'<small>'+coursePercent(m)+'%</small>':''}</summary>
            ${rows.map((_,i)=>weekButton(moduleStart(m)+i,true)).join('')}</details>`).join('')}
          <p class="campus-storage" role="status" data-storage>${h(storageMessage())}</p>
          <p class="muted">40 semanas de estudio, con margen para repaso y búsqueda de empleo. Calendario orientativo desde el 4 de enero.</p>
        </aside>
        <article tabindex="-1" class="campus-content">${view==='lesson'?lesson():view==='plan'?planView():recordView()}</article>
      </div>`;
    if(view==='lesson'){
      const id=week*6+day,notes=root.querySelector('[data-notes]');
      notes.value=record.notes[id]||'';
      notes.oninput=()=>{record.notes[id]=notes.value;save();};
    }
  }
  function worksheet(){
    return detailed()?.lessons[day]?.worksheet?.map(label=>label+': …').join('\n')||'';
  }
  function lesson(){
    const [topic,theory,practice]=current().row;
    const m=current().m, module=plan[m], detail=detailed(), unit=detail?.lessons[day], guide=BaseIA.guias?.[week];
    const id=week*6+day, title=unit?.title||topic;
    const themed=[
      'Define los conceptos con tus palabras y apunta qué necesitas saber antes de practicar.',
      'Diseña al menos dos casos con entrada, resultado esperado y criterio de éxito.',
      practice,
      'Pide a la IA una pista sobre el ejercicio y un caso límite. Comprueba la sugerencia y documenta la evidencia. No uses datos confidenciales.',
      'Repite el ejercicio sin ayuda cambiando una entrada; registra el resultado y explica cualquier diferencia.',
      'Resume el trabajo, incluye los resultados y una limitación. '+(current().position===module[2].length-1?'Cierra el proyecto del bloque.':'Añade los avances al proyecto del bloque.')
    ];
    return `
      <div class="lesson-position" role="status"><strong>Semana ${week+1} de ${weeks.length}</strong><strong>Día ${day+1} de 6</strong><span>${days[day]}</span></div>
      <header class="lesson-banner">
        <p>${dayDate(week,day)} (orientativo)</p>
        <h2>${h(title)}</h2><p>${h(module[0])} · ${h(topic)}</p>
      </header>
      <div class="campus-work">
        <nav class="session-tabs" aria-label="Días de la semana">${days.map((d,i)=>`<button type="button" data-action="day:${i}" ${i===day?'class="selected" aria-current="step"':''}><b>Día ${i+1}${record.done[week*6+i]?' ✓':''}</b><span>${d}</span></button>`).join('')}</nav>
        <div class="session-time">30 min teoría · 60 min práctica · 20 min revisión · 10 min apuntes</div>
        ${unit?`
          <section class="lesson-block goals"><h3>Objetivos de la clase</h3><ul>${unit.objectives.map(t=>'<li>'+h(t)+'</li>').join('')}</ul></section>
          <section class="lesson-block theory"><h3>Teoría</h3>${unit.theory.map(t=>'<p>'+h(t)+'</p>').join('')}</section>
          <div class="example"><strong>Ejemplo</strong><p>${h(unit.example)}</p>${unit.code?'<pre><code>'+h(unit.code)+'</code></pre>':''}</div>
          ${week===1&&day===3?'<section class="trace"><strong>Reto · Sigue el bucle a mano</strong><p>El validador acepta notas de 1 a 100 caracteres tras quitar espacios exteriores. Para este ejercicio imagina que acepta por error la cadena vacía. Para los dos casos de arriba, anota en tu cuaderno el valor de obtenido y de fallos después de cada vuelta.</p><details><summary>Comprobar mi razonamiento</summary>Primera vuelta: true frente a false, fallos sube a 1. Segunda: true frente a true, fallos sigue en 1. El contador no vuelve a cero porque se inicia antes del bucle. ¿Cómo cambiaría si movieras la inicialización dentro?</details></section>':''}
          <section class="lesson-block exercise"><h3>Práctica de hoy</h3><ol>${unit.tasks.map(t=>'<li>'+h(t)+'</li>').join('')}</ol></section>
          <details class="hint"><summary>Pista para cuando te atasques</summary><p>${h(unit.hint)}</p></details>
          ${unit.answer?`<details class="hint"><summary>Contrastar mi respuesta</summary><p>${h(unit.answer)}</p></details>`:''}
          ${((week>=4&&week<=7)||(week===0&&[1,2,3,5].includes(day)))?`<details class="hint"><summary>Muestras para el laboratorio</summary><p>Mantén pulsado el texto y selecciona todo para copiar. Usa solo las letras, sin saltos de línea.</p>
            ${(week===0?[100,101]:[99,100,101,102]).map(n=>`<label>${n} letras<input type="text" readonly style="display:block;width:100%;min-width:0;font:inherit;color:inherit;background:transparent" value="${'x'.repeat(n)}"></label>`).join('')}</details>`:''}
          <section class="lesson-block delivery"><h3>Entregable</h3><p>${h(unit.deliverable)}</p></section>
          <div class="practice-links">${link('labs/index.html?area='+detail.lab,'Abrir laboratorio ↗','class="primary" target="_blank" rel="noopener noreferrer"')}${link(detail.resource[1],detail.resource[0],'target="_blank" rel="noopener noreferrer"')}</div>
          <p class="muted">Proyecto semanal: ${h(detail.project)}</p>
        `:`
          <p class="session-status">Guía semanal · teoría, actividad diaria y control</p>
          <section class="lesson-block theory"><h3>Conceptos</h3><p>${h(theory)}</p>${guide?'<p>'+h(guide.theory)+'</p>':''}</section>
          <section class="lesson-block exercise"><h3>Práctica semanal</h3><p>${h(practice)}</p>
          <h3>Actividad de hoy</h3><p>${h(guide?.tasks[day]||themed[day])}</p></section>
          <section class="lesson-block delivery"><h3>Proyecto del bloque</h3><p>${h(module[1])}</p></section>
          <p>${link(resources[m][1],resources[m][0],'target="_blank" rel="noopener noreferrer"')}</p>
        `}
        <section class="lesson-block journal"><p role="status" data-save-state>${storageMessage()}</p>
        ${unit?.worksheet?`
          <h3>Prepara tu entrega</h3>
          ${day?`<details class="hint"><summary>Consultar mis apuntes anteriores</summary>
            ${detail.lessons.slice(0,day).map((prior,i)=>`<details><summary>Día ${i+1} · ${h(prior.title)}</summary><pre style="white-space:pre-wrap">${h(record.notes[week*6+i]||'Sin apuntes')}</pre></details>`).join('')}
          </details>`:''}
          <p>Escribe aquí al volver del laboratorio. Puedes usar la plantilla o tu propio formato. Sustituye los puntos por tus respuestas.</p>
          ${button('Insertar plantilla','worksheet','secondary')}
          <p role="status" data-sheet-message></p>
          <p><strong>Antes de completar</strong> · ${h(unit.review)}</p>`:''}
        <label class="notes-label" for="campus-notes">Cuaderno de la sesión</label>
        <textarea id="campus-notes" maxlength="20000" rows="6" data-notes placeholder="Qué he aprendido, código, resultados, evidencias y dudas…"></textarea>
        <p class="muted">Guarda tus resultados en el cuaderno. La nota de práctica es autoevaluada; el control corrige conocimientos.</p>
        ${button('Consultar al tutor IA','tutor','secondary')}</section>
          ${day===5?quizView():''}
        <p data-message role="alert"></p>
        ${day===5&&!available[week+1]?`<p class="muted">${published[published.indexOf(week)+1]===undefined?'Fin de las clases disponibles. Al continuar verás el plan de estudios.':'La siguiente semana disponible es la '+(published[published.indexOf(week)+1]+1)+'. Las intermedias están en preparación.'}</p>`:''}
        <div class="session-footer">
         ${day>0||week!==published[0]?button('← Sesión anterior','previous','secondary'):''}
         ${button(record.done[id]?'Continuar →':'Completar sesión →','complete','primary')}
        </div>
        ${record.done[id]?'<p class="completed-label">✓ Sesión completada</p>':''}
      </div>`;
  }
  function quizView(){
    const quiz=weekQuiz(),best=record.grades[week];
    return `<section class="campus-exam"><h3>Control semanal</h3>
      <p>${quiz.length} ${quiz.length===1?'pregunta':'preguntas'} · objetivo 80 %. ${best===undefined?'Sin calificación.':'Mejor nota: '+best+'% · Intentos: '+(record.attempts[week]||0)}</p>
      <form data-quiz>
       ${quiz.map(([question,opts],i)=>`<fieldset><legend>${i+1}. ${h(question)}</legend>
        ${opts.map((text,j)=>`<label class="answer"><input type="radio" name="q${i}" value="${j}" ${lastQuiz?.answers[i]===j?'checked':''}><span>${h(text)}</span></label>`).join('')}
        ${lastQuiz?`<p class="feedback ${lastQuiz.correct[i]?'pass':'fail'}">${lastQuiz.correct[i]?'Correcto.':'Revisa: '+h(opts[quiz[i][2]])+'.'} ${h(quiz[i][3])}</p>`:''}</fieldset>`).join('')}
       <button class="primary" type="submit">Corregir control</button>
       <p data-quiz-message role="status">${lastQuiz?lastQuiz.grade+' % · '+(lastQuiz.grade>=state.PASS?'Control superado.':'Repasa y vuelve a intentarlo.'):''}</p>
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
    return `<section class="course-card" data-audit data-progress="${a.map(Number).join('')}" tabindex="-1" aria-label="Integridad de datos">
      <h3>HTTP 400 · ¿Se conservaron los datos?</h3>
      <p>La API rechaza cada solicitud con un 400. El contrato exige que ningún campo cambie. Compara el registro inicial con una consulta posterior.</p>
      <p role="status">${n} de 6 resueltos · ${score} aciertos · Objetivo 5/6</p>
      ${item?`<h4>Caso ${n+1} · ${item[0]}</h4><p>${item[1]} → HTTP 400</p>
        <p><strong>Antes</strong> · ${item[2]}<br><strong>Después</strong> · ${item[3]}</p>
        ${button('Se conservan','audit:same','secondary')} ${button('Hay un cambio','audit:changed','primary')}`
        :`<h4>${score>=5?'Práctica superada':'Repasa los casos y vuelve a intentarlo'}</h4>
        ${button('Repetir práctica','audit:reset','secondary')}`}
      <p data-audit-error role="alert"></p>
      ${a.map((v,i)=>{const [title,,before,after,why]=checks[i];
        return `<p><strong>${i+1} · ${title} · ${v===(before!==after)?'Correcto':'Revisa'}</strong><br>${why}</p>`;
      }).reverse().join('')}
    </section>`;
  }
  function planView(){
    return `<header class="lesson-banner"><p>Plan académico · 2027</p><h2>Programa de estudios</h2><p>Dos especialidades conectadas: QA Automation e ingeniería de IA.</p></header>
    <div class="campus-work schedule-list">${audit()}${plan.map(([name,project,rows],m)=>`<section class="course-card">
      <div class="course-heading"><h3>${moduleLabel(m,name)}</h3>${readyCount[m]?'<span>'+coursePercent(m)+'%</span>':''}</div>
      <p><strong>Proyecto:</strong> ${h(project)}</p>
      <p class="muted">${readyCount[m]?readyCount[m]*6+' clases completas · '+readyCount[m]*5+' preguntas de control':'Las clases de este bloque todavía no están disponibles.'}</p>
      <progress value="${coursePercent(m)}" max="100" aria-label="Progreso de ${h(name)}"></progress>
      <ul>${rows.map((_,i)=>`<li>${weekButton(moduleStart(m)+i)}${[11,12].includes(moduleStart(m)+i)?button('Practicar HTTP 400','audit:open','secondary'):''}</li>`).join('')}</ul>
    </section>`).join('')}</div>`;
  }
  function recordView(){
    const stats=state.stats(record);
    return `<header class="lesson-banner"><p>Expediente local</p><h2>Seguimiento académico</h2><p>Resultados y entregas de tu propio itinerario.</p></header>
    <div class="campus-work">
      <p>${stats.sessions} sesiones completadas · ${stats.exams} controles superados. Las calificaciones pertenecen a los controles de conocimientos, no certifican el desempeño de los proyectos.</p>
      <p>Este navegador guarda tus apuntes y resultados. Quien use el mismo perfil del navegador puede verlos. El archivo JSON incluye el cuaderno y los apuntes archivados sin cifrar. Guárdalo en privado.</p>
      <div class="practice-links">${button('Exportar progreso y cuaderno','export','primary')}${button('Importar una copia','import','secondary')}
      <input type="file" data-import accept="application/json,.json" hidden></div>
      <p class="muted">Antes de importar, exporta tu progreso actual. La copia sustituirá los datos de este perfil en este navegador.</p>
      ${Object.keys(record.archive).length?'<details class="hint"><summary>Apuntes archivados de la versión anterior</summary>'+Object.entries(record.archive).map(([k,v])=>'<p><strong>Sesión antigua '+(+k+1)+'</strong></p><pre>'+h(v)+'</pre>').join('')+'</details>':''}
      <h3>Calificaciones por semana</h3>
      <div class="grade-list">${weeks.map(({row},w)=>{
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
      const panel=root.querySelector('[data-audit]');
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
    if(name==='theme'){
      slate=!slate;
      root.classList.toggle('slate',slate);
      const toggle=root.querySelector('.theme-switch');
      toggle.textContent=slate?'Tema: Pizarra':'Tema: Claro';
      toggle.setAttribute('aria-pressed',String(slate));
      try { localStorage.setItem('study-theme',slate?'slate':'light'); } catch {}
      return;
    }
    if(name==='resume'){goNext();draw();scrollContent();return;}
    if(name==='view'&&['lesson','plan','record'].includes(arg)){view=arg;lastQuiz=null;draw();scrollContent();return;}
    if(name==='week'){setWeek(Number(arg));return;}
    if(name==='day'){
      if(view!=='lesson'||!/^[0-5]$/.test(arg)||day===Number(arg))return;
      day=Number(arg);lastQuiz=null;draw();
      root.querySelector('.session-tabs [aria-current]')?.focus?.({preventScroll:true});
      return;
    }
    if(name==='tutor'){BaseIA.Tutor.toggle(true);return;}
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
      notes.value=worksheet();
      notes.oninput();
      notes.focus();
      return;
    }
    if(name==='complete'&&view==='lesson'){
      const sheet=worksheet(), draft=record.notes[week*6+day]||'';
      if(sheet && draft.trim() && sheet.split('\n').some(line=>draft.split('\n').some(row=>row.trim()===line))){
        root.querySelector('[data-message]').textContent='Sustituye los puntos de la plantilla por tus respuestas antes de continuar.';
        return;
      }
      const error=state.complete(record,week,day);
      if(error){root.querySelector('[data-message]').textContent=error;return;}
      save();
      if(day<5)day++;
      else{
        const following=published[published.indexOf(week)+1];
        if(following===undefined)view='plan';
        else week=following;
        day=0;
      }
      lastQuiz=null;draw();scrollContent();return;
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
    const quiz=weekQuiz();
    const answers=quiz.map((_,i)=>{
      const sel=e.target.querySelector('input[name="q'+i+'"]:checked');
      return sel?Number(sel.value):NaN;
    });
    const result=state.score(record,week,quiz,answers);
    if(!result){root.querySelector('[data-quiz-message]').textContent='Responde todas las preguntas.';return;}
    lastQuiz=result;save();draw();root.querySelector('[data-quiz-message]')?.focus(); 
  });
  root.addEventListener('change',async e=>{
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
    }catch(error){alert('No se pudo importar: '+(error instanceof SyntaxError?'JSON no válido.':error.message));return;}
    finally{e.target.value='';}
    goNext();draw();
  });
  function context(){
    if(!record||storageKey!==localKey())return 'Campus QA e IA. Abre una clase para contextualizar.';
    const unit=detailed()?.lessons[day],topic=current().row;
    return 'Campus QA e IA 2027 · Semana '+(week+1)+' · Día '+(day+1)+' · '+(unit?.title||topic[0])+' · Objetivo: '+(unit?.objectives.join('. ')||topic[1])+' · Actividad: '+(unit?.tasks.join('. ')||BaseIA.guias?.[week]?.tasks[day]||topic[2]);
  }
  return {render,context};
})();
