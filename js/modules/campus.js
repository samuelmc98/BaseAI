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
    for(const field of ['notes','done','grades','attempts','archive','retos']){
      const section=raw[field];
      if(section===undefined && ['attempts','archive','retos'].includes(field))continue;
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
  const projects=BaseIA.Practicas.projects;
  const badges=()=>projects.map((p,i)=>days.every((_,j)=>record.retos[i*6+j]==='resuelto'&&record.done[i*6+j])&&record.grades[i]>=80);
  function journey(stats){
    const pending=Object.keys(record.retos).filter(k=>record.retos[k]==='repasar');
    const earned=badges(), count=earned.filter(Boolean).length;
    const weekly=days.filter((_,i)=>record.retos[week*6+i]==='resuelto').length;
    const next=days.findIndex((_,i)=>record.retos[week*6+i]!=='resuelto');
    return `<section class="quest" aria-label="Progreso de retos">
      <div class="qrow"><strong>Nivel ${stats.level} · ${stats.xp} XP</strong><span>${200-stats.xp%200} XP hasta el siguiente nivel</span></div>
      <progress aria-label="Nivel actual" max="200" value="${stats.xp%200}"></progress>
      <div class="qrow"><b>${h(projects[week]?.[2])} · ${weekly}/6 retos</b>
      ${pending.length?button('Repasar errores ('+pending.length+')','retry:'+pending[0],'secondary'):next>=0?button('Reto del día '+(next+1),'retry:'+(week*6+next),'secondary'):'<span>✓ Retos resueltos</span>'}</div>
      <details><summary>Insignias de proyecto · ${count}/8</summary><p>Cada reto breve suma 20 XP una sola vez. Cada control aprobado suma 100 XP. Gana la insignia al resolver los seis retos, completar las sesiones y aprobar el control. Puedes descansar sin perder puntos. Las entregas abiertas son autoevaluadas.</p>
      <div class="badges">${projects.map((p,i)=>button((earned[i]?'◆ ':'◇ ')+p[2],'week:'+i,earned[i]?'earned':'secondary')).join('')}</div></details>
    </section>`;
  }
  function checkpoint(unit,id){
    const [question,opts]=unit.challenge;
    return `<section class="workshop check" data-check><small>RETO BREVE · ${record.retos[id]==='resuelto'?'✓ RESUELTO':'+20 XP'}</small><h3>${h(question)}</h3>
      ${opts.map((option,i)=>button(option,'check:'+i,'secondary')).join('')}
      <p role="status" data-check-message>${record.retos[id]==='repasar'?'Tienes un intento pendiente. Revisa la regla y prueba otra vez.':''}</p></section>`;
  }
  function draw(){
    root.classList?.toggle('slate',slate);
    const stats=state.stats(record), next=nextLesson();
    const first=!Object.keys(record.retos).length&&!stats.sessions&&!Object.values(record.notes).some(Boolean)&&!Object.keys(record.grades).length;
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
        <div class="spread"><progress value="${stats.sessions}" max="${stats.totalSessions}" aria-label="Progreso general"></progress><small>${stats.exams}/40 controles · ${stats.xp} XP</small></div>
      </section>
      ${journey(stats)}
      <h2 class="labTitle">Laboratorios adicionales</h2>
      <nav class="lablinks" aria-label="Prácticas en línea">${['qa','js','web','ai'].map((key,i)=>
        `<a href="labs/index.html?area=${key}" target="_blank" rel="noopener"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${labIcons[i]}</svg>${['QA manual','JavaScript','Web y API','Evaluación IA'][i]}<span aria-hidden="true"></span></a>`).join('')}</nav>
      <details class="awards"><summary>Cómo estudiar y guardar tu progreso</summary>
        <h3>¿Por dónde empiezo?</h3><p>Abre la primera clase o elige una de las 40 semanas del plan. Cada semana tiene seis sesiones y un control. Puedes probar los laboratorios por separado.</p>
        <h3>¿Puedo cambiar de dispositivo?</h3><p>Tu expediente se guarda en este navegador. Exporta una copia desde Mi expediente e impórtala en el otro dispositivo. Importar sustituye los datos locales.</p>
        ${button('Ir a mi expediente','view:record','secondary')}
        <h3>¿Qué acreditan las insignias?</h3><p>Reflejan tus controles aprobados en esta formación independiente. No son una titulación oficial.</p>
      </details>
      <details class="awards"><summary>◆ Controles aprobados · ${stats.exams} de 40</summary>Obtienes 100 XP por cada control superado al 80 % o más. Repetirlo no suma puntos.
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
      BaseIA.Taller.bind(root,week,day);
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
          ${record.notes[id]&&!record.done[id]?'<p class="muted">Tienes un borrador de esta sesión. '+button('Volver a mi cuaderno','draft','secondary')+'</p>':''}
          <section class="lesson-block goals"><h3>Objetivos de la clase</h3><ul>${unit.objectives.map(t=>'<li>'+h(t)+'</li>').join('')}</ul></section>
          <section class="lesson-block theory"><h3>Teoría</h3>${unit.theory.map(t=>'<p>'+h(t)+'</p>').join('')}</section>
          <div class="example"><strong>Ejemplo</strong><p>${h(unit.example)}</p>${unit.code?'<pre><code>'+h(unit.code)+'</code></pre>':''}</div>
          <section class="lesson-block exercise"><h3>Práctica de hoy</h3><ol>${unit.tasks.map(t=>'<li>'+h(t)+'</li>').join('')}</ol></section>
          ${BaseIA.Taller.html(week,day,h)}
          ${checkpoint(unit,id)}
          <details class="hint"><summary>Pista para cuando te atasques</summary><p>${h(unit.hint)}</p></details>
          ${unit.answer?`<details class="hint"><summary>Contrastar mi respuesta</summary><p>${h(unit.answer)}</p></details>`:''}
          <section class="lesson-block delivery"><h3>Entregable</h3><p>${h(unit.deliverable)}</p></section>
          <div class="practice-links">${link(detail.resource[1],detail.resource[0],'target="_blank" rel="noopener noreferrer"')}</div>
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
          <p>${week===0?"Si guardaste el informe en el ejercicio, ya está aquí. Para completar la sesión necesitas el informe del laboratorio.":"Inserta la plantilla antes de copiar evidencias o escribe libremente. Sustituye los puntos por tus respuestas."}</p>
          ${week===0?'':button('Insertar plantilla','worksheet','secondary')}
          <p role="status" data-sheet-message></p>
          <p><strong>Antes de completar</strong> · ${h(unit.review)}</p>`:''}
        <label class="notes-label" for="campus-notes">Cuaderno de la sesión</label>
        <textarea id="campus-notes" maxlength="20000" rows="6" data-notes placeholder="Qué he aprendido, código, resultados, evidencias y dudas…"></textarea>
        <p class="muted">Guarda tus resultados en el cuaderno. La nota de práctica es autoevaluada; el control corrige conocimientos.</p>
        ${button('Consultar al tutor IA','tutor','secondary')}</section>
          ${day===5?button('Descargar dossier semanal','dossier','secondary')+quizView():''}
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
  function planView(){
    return `<header class="lesson-banner"><p>Plan académico · 2027</p><h2>Programa de estudios</h2><p>Dos especialidades conectadas: QA Automation e ingeniería de IA.</p></header>
    <div class="campus-work schedule-list">${plan.map(([name,project,rows],m)=>`<section class="course-card">
      <div class="course-heading"><h3>${moduleLabel(m,name)}</h3>${readyCount[m]?'<span>'+coursePercent(m)+'%</span>':''}</div>
      <p><strong>Proyecto:</strong> ${h(project)}</p>
      <p class="muted">${readyCount[m]?readyCount[m]*6+' clases completas · '+readyCount[m]*5+' preguntas de control':'Las clases de este bloque todavía no están disponibles.'}</p>
      <progress value="${coursePercent(m)}" max="100" aria-label="Progreso de ${h(name)}"></progress>
      <ul>${rows.map((_,i)=>`<li>${weekButton(moduleStart(m)+i)}</li>`).join('')}</ul>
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
    if(name==='retry'&&/^\d+$/.test(arg)&&+arg<48){
      if(view!=='lesson'||week*6+day!==+arg){week=Math.floor(+arg/6);day=+arg%6;view='lesson';lastQuiz=null;draw();}
      root.querySelector('[data-check]')?.scrollIntoView?.({block:'center'});return;
    }
    if(name==='check'&&view==='lesson'&&/^[012]$/.test(arg)){
      const id=week*6+day,unit=detailed().lessons[day],ok=+arg===unit.challenge[2];
      const reward=state.challenge(record,id,ok);
      save();
      const feedback=root.querySelector('[data-check-message]');
      feedback.textContent=ok?(reward?'+20 XP · ':'Correcto · ')+unit.challenge[3]+(badges()[week]?' · Insignia conseguida.':''):'Revisa tu elección. '+unit.hint;
      const panel=root.querySelector('.quest');
      if(panel)panel.outerHTML=journey(state.stats(record));
      const tag=root.querySelector('[data-check] small');
      if(tag&&ok)tag.textContent='RETO BREVE · ✓ RESUELTO';
      const total=root.querySelector('.road progress + small');
      if(total)total.textContent=state.stats(record).exams+'/40 controles · '+state.stats(record).xp+' XP';
      return;
    }
    if(name==='draft'){root.querySelector('[data-notes]')?.focus();return;}
    if(name==='dossier'){
      const content=detailed().lessons.map((unit,i)=>'Día '+(i+1)+' · '+unit.title+'\n'+(record.notes[week*6+i]||'Pendiente')).join('\n\n');
      const url=URL.createObjectURL(new Blob([projects[week][0]+' · Práctica simulada\n\n'+content],{type:'text/plain;charset=utf-8'}));
      const a=document.createElement('a');a.href=url;a.download='BaseAI-semana-'+(week+1)+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;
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
      if(week===0&&!record.done[day]&&draft.trim()&&!BaseIA.Taller.delivered(day,draft)){
        root.querySelector('[data-message]').textContent='Ejecuta los casos, comprueba los veredictos y guarda el informe de esta práctica antes de completar la sesión.';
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
