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
  let storageKey,record,week=0,day=0,view='lesson',lastQuiz=null,saveError=false;
  const h=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button=(label,action,cls='',attrs='')=>`<button type="button" class="${cls}" data-action="${action}" ${attrs}>${h(label)}</button>`;
  const link=(url,label,attrs='')=>`<a href="${h(url)}" ${attrs}>${h(label)}</a>`;
  const moduleStart=m=>weeks.findIndex(w=>w.m===m);
  const current=()=>weeks[week];
  const detailed=()=>BaseIA.enero?.[week];
  const weekQuiz=()=>{
    if(detailed())return detailed().quiz;
    const [,,,q,right,wrong]=current().row;
    return [[q,week%2?[wrong,right]:[right,wrong],week%2?1:0,'Repasa la explicación y contrasta el resultado con el criterio de la clase.'],...(BaseIA.guias?.[week]?.quiz||[])];
  };
  function localKey(){const u=BaseIA.Store.state.user;return 'campus2027:'+(u?.id??u?.email??'local');}
  function load(){
    storageKey=localKey();
    try{
      const data=localStorage.getItem(storageKey);
      record=state.clean(data?JSON.parse(data):null);
    }catch{record=state.empty();}
  }
  function save(){
    try{localStorage.setItem(storageKey,JSON.stringify(record));saveError=false;}
    catch{saveError=true;}
    const indicator=root.querySelector('[data-storage]');
    if(indicator)indicator.textContent=saveError?'No se pudo guardar. Exporta una copia.':'Guardado en este navegador';
  }
  function goNext(){
    const next=state.next(record);
    week=next.week;day=next.day;view='lesson';lastQuiz=null;
  }
  function render(){
    if(storageKey!==localKey()||!record){load();goNext();}
    draw();
  }
  function setWeek(index){
    if(!Number.isInteger(index)||index<0||index>=weeks.length)return;
    week=index;day=days.findIndex((_,i)=>!record.done[week*6+i]);if(day<0)day=5;
    view='lesson';lastQuiz=null;draw();scrollContent();
  }
  function scrollContent(){
    root.querySelector('.campus-content')?.scrollIntoView({block:'start',behavior:'smooth'});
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
  function draw(){
    const stats=state.stats(record), next=state.next(record);
    root.innerHTML=`
      <div class="campus-heading">
        <div><p class="campus-kicker">BASEAI UNIVERSITY · QA &amp; AI 2027</p>
        <h1>Tu campus personal</h1><p class="campus-subtitle">Ingeniería de calidad de software e inteligencia artificial</p></div>
        <div class="campus-resume">${button(next.allDone?'Revisar última clase':'Continuar estudiando','resume','primary')}
        <span>${next.allDone?'Itinerario completado':'Semana '+(next.week+1)+' · Día '+(next.day+1)}</span></div>
      </div>
      <div class="campus-stats">
        <div><span>Progreso del programa</span><strong>${stats.percent}%</strong><progress value="${stats.sessions}" max="${stats.totalSessions}" aria-label="Progreso del programa"></progress></div>
        <div><span>Sesiones completadas</span><strong>${stats.sessions}<em> / ${stats.totalSessions}</em></strong><span>6 sesiones semanales</span></div>
        <div><span>Controles superados</span><strong>${stats.exams}<em> / ${stats.totalExams}</em></strong><span>Mínimo 80 %</span></div>
        <div><span>Horas planificadas completadas</span><strong>${stats.hours}<em> / ${stats.totalSessions*2} h</em></strong><span>Estimación por sesiones</span></div>
      </div>
      <nav class="campus-tabs" aria-label="Secciones del campus">
        ${[['lesson','Aula virtual'],['plan','Plan de estudios'],['record','Mi expediente']].map(([key,title])=>button(title,'view:'+key,view===key?'selected':'',view===key?'aria-current="page"':'')).join('')}
        ${link('labs/index.html','Laboratorios de enero','class="campus-lab-link"')}
      </nav>
      <div class="campus-layout">
        <aside class="campus-sidebar" aria-label="Asignaturas">
          <h2>Asignaturas</h2>
          ${plan.map(([title,,rows],m)=>`<details ${m===current().m?'open':''}><summary><span>${h(title)}</span><small>${coursePercent(m)}%</small></summary>
            ${rows.map(([t],i)=>{const w=moduleStart(m)+i;return button((record.done[w*6+5]?'✓ ':'')+t,'week:'+w,w===week&&view==='lesson'?'selected':'',w===week&&view==='lesson'?'aria-current="page"':'')}).join('')}</details>`).join('')}
          <p class="campus-storage" data-storage>${saveError?'No se pudo guardar. Exporta una copia.':'Guardado en este navegador'}</p>
          <p class="muted">40 semanas de estudio, con margen para repaso y búsqueda de empleo. Calendario orientativo desde el 4 de enero.</p>
        </aside>
        <article class="campus-content">${view==='lesson'?lesson():view==='plan'?planView():recordView()}</article>
      </div>`;
    if(view==='lesson'){
      const id=week*6+day,notes=root.querySelector('[data-notes]');
      notes.value=record.notes[id]||'';
      notes.oninput=()=>{record.notes[id]=notes.value;save();};
    }
    save();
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
      <header class="lesson-banner">
        <p>Semana ${week+1} de ${weeks.length} · Día ${day+1} de 6 · ${dayDate(week,day)} (orientativo)</p>
        <h2>${h(title)}</h2><p>${h(module[0])} · ${h(topic)}</p>
      </header>
      <div class="campus-work">
        <nav class="session-tabs" aria-label="Días de la semana">${days.map((d,i)=>button((record.done[week*6+i]?'✓ ':'')+d,'day:'+i,i===day?'selected':'',i===day?'aria-current="page"':'')).join('')}</nav>
        <div class="session-time">30 min teoría · 60 min práctica · 20 min revisión · 10 min apuntes</div>
        ${unit?`
          <h3>Objetivos de la clase</h3><ul>${unit.objectives.map(t=>'<li>'+h(t)+'</li>').join('')}</ul>
          <h3>Teoría</h3>${unit.theory.map(t=>'<p>'+h(t)+'</p>').join('')}
          <div class="example"><strong>Ejemplo</strong><p>${h(unit.example)}</p>${unit.code?'<pre><code>'+h(unit.code)+'</code></pre>':''}</div>
          <h3>Práctica de hoy</h3><ol>${unit.tasks.map(t=>'<li>'+h(t)+'</li>').join('')}</ol>
          <details class="hint"><summary>Pista para cuando te atasques</summary><p>${h(unit.hint)}</p></details>
          <h3>Entregable</h3><p>${h(unit.deliverable)}</p>
          <div class="practice-links">${link('labs/index.html?area='+detail.lab,'Abrir laboratorio','class="primary"')}${link(detail.resource[1],detail.resource[0],'target="_blank" rel="noopener noreferrer"')}</div>
          <p class="muted">Proyecto semanal: ${h(detail.project)}</p>
        `:`
          <p class="session-status">Guía semanal · teoría, actividad diaria y control</p>
          <h3>Conceptos</h3><p>${h(theory)}</p>${guide?'<p>'+h(guide.theory)+'</p>':''}
          <h3>Práctica semanal</h3><p>${h(practice)}</p>
          <h3>Actividad de hoy</h3><p>${h(guide?.tasks[day]||themed[day])}</p>
          <h3>Proyecto del bloque</h3><p>${h(module[1])}</p>
          <p>${link(resources[m][1],resources[m][0],'target="_blank" rel="noopener noreferrer"')}</p>
        `}
        <label class="notes-label" for="campus-notes">Cuaderno de la sesión</label>
        <textarea id="campus-notes" maxlength="20000" rows="6" data-notes placeholder="Qué he aprendido, código, resultados, evidencias y dudas…"></textarea>
        <p class="muted">Guarda tus resultados en el cuaderno. La nota de práctica es autoevaluada; el control corrige conocimientos.</p>
        ${button('Consultar al tutor IA','tutor','secondary')}
        ${day===5?quizView():''}
        <p data-message role="alert"></p>
        <div class="session-footer">
         ${id>0?button('← Sesión anterior','previous','secondary'):''}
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
      <div class="course-heading"><h3>${h(name)}</h3><span>${coursePercent(m)}%</span></div>
      <p><strong>Proyecto:</strong> ${h(project)}</p>
      <p class="muted">${m===0?'24 clases completas · 20 preguntas de control':'4 guías semanales · 24 prácticas · 20 preguntas de control'}</p>
      <progress value="${coursePercent(m)}" max="100" aria-label="Progreso de ${h(name)}"></progress>
      <ul>${rows.map(([name],i)=>`<li>${button('Semana '+(moduleStart(m)+i+1)+' · '+name,'week:'+(moduleStart(m)+i),'course-link')}</li>`).join('')}</ul>
    </section>`).join('')}</div>`;
  }
  function recordView(){
    const stats=state.stats(record);
    return `<header class="lesson-banner"><p>Expediente local</p><h2>Seguimiento académico</h2><p>Resultados y entregas de tu propio itinerario.</p></header>
    <div class="campus-work">
      <p>${stats.sessions} sesiones completadas · ${stats.exams} controles superados. Las calificaciones pertenecen a los controles de conocimientos, no certifican el desempeño de los proyectos.</p>
      <div class="practice-links">${button('Exportar progreso y cuaderno','export','primary')}${button('Importar una copia','import','secondary')}
      <input type="file" data-import accept="application/json,.json" hidden></div>
      <p class="muted">Tu expediente se guarda por cuenta o en este navegador si no has iniciado sesión. Exporta una copia para moverlo a otro dispositivo. Importar reemplaza el progreso de este perfil.</p>
      ${Object.keys(record.archive).length?'<details class="hint"><summary>Apuntes archivados de la versión anterior</summary>'+Object.entries(record.archive).map(([k,v])=>'<p><strong>Sesión antigua '+(+k+1)+'</strong></p><pre>'+h(v)+'</pre>').join('')+'</details>':''}
      <h3>Calificaciones por semana</h3>
      <div class="grade-list">${weeks.map(({row},w)=>{
        const grade=record.grades[w],done=days.filter((_,d)=>record.done[w*6+d]).length;
        return `<div class="grade-row">${button('Semana '+(w+1)+' · '+row[0],'week:'+w,'course-link')}
          <span>${done}/6</span><span class="${grade>=state.PASS?'pass':''}">${grade===undefined?'Pendiente':grade+'%'}</span></div>`;
      }).join('')}</div>
    </div>`;
  }
  root.addEventListener('click',e=>{
    const action=e.target.closest('button[data-action]')?.dataset.action;
    if(!action)return;
    const [name,arg]=action.split(':');
    if(name==='resume'){goNext();draw();scrollContent();return;}
    if(name==='view'&&['lesson','plan','record'].includes(arg)){view=arg;lastQuiz=null;draw();return;}
    if(name==='week'){setWeek(Number(arg));return;}
    if(name==='day'){
      const n=Number(arg);if(n>=0&&n<6){day=n;lastQuiz=null;draw();}return;
    }
    if(name==='tutor'){BaseIA.Tutor.toggle(true);return;}
    if(name==='previous'){const id=week*6+day-1;if(id>=0){week=Math.floor(id/6);day=id%6;lastQuiz=null;draw();scrollContent();}return;}
    if(name==='complete'){
      const error=state.complete(record,week,day);
      if(error){root.querySelector('[data-message]').textContent=error;return;}
      save();const id=week*6+day+1;
      if(id<weeks.length*6){week=Math.floor(id/6);day=id%6;lastQuiz=null;}
      else goNext();
      draw();scrollContent();return;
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
      const raw=JSON.parse(await file.text());
      if(raw?.version!==state.VERSION || typeof raw.notes!=='object'||!raw.notes||!raw.done||!raw.grades)throw new Error('Archivo de progreso incompatible.');
      if(!confirm('¿Reemplazar el expediente local con esta copia?')){e.target.value='';return;}
      record=state.clean(raw);save();goNext();draw();
    }catch(error){alert('No se pudo importar: '+error.message);e.target.value='';}
  });
  function context(){
    if(!record||storageKey!==localKey())return 'Campus QA e IA. Abre una clase para contextualizar.';
    const unit=detailed()?.lessons[day],topic=current().row;
    return 'Campus QA e IA 2027 · Semana '+(week+1)+' · Día '+(day+1)+' · '+(unit?.title||topic[0])+' · Objetivo: '+(unit?.objectives.join('. ')||topic[1])+' · Actividad: '+(unit?.tasks.join('. ')||BaseIA.guias?.[week]?.tasks[day]||topic[2]);
  }
  return {render,context};
})();
