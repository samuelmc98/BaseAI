window.BaseIA.Campus = (() => {
  const plan = BaseIA.programa;
  const weeks = plan.flatMap(m => m[2]);
  const root = document.getElementById('view-inicio');
  const days = ['Comprender','Diseñar','Practicar','Contrastar con IA','Repetir sin ayuda','Entregar'];
  let key, record, week, day;
  const button = (label, action, cls='') => '<button class="'+cls+'" data-do="'+action+'">'+label+'</button>';
  function save() {
    try { localStorage.setItem(key, JSON.stringify(record)); }
    catch { root.querySelector('small').textContent = 'No se pudo guardar. Copia tus apuntes antes de salir.'; }
  }
  function render() {
    const user = BaseIA.Store.state.user;
    const nextKey = 'campus2027:'+(user?.id ?? user?.email ?? 'local');
    if (key !== nextKey) {
      key = nextKey;
      try { record = JSON.parse(localStorage.getItem(key)); } catch { record = null; }
      record ||= {done:{}, notes:{}, grades:{}};
    }
    const next = weeks.findIndex((_,i)=>!record.done[i*6+5]);
    week = next < 0 ? 39 : next;
    day = days.findIndex((_,i)=>!record.done[week*6+i]);
    if(day < 0) day = 5;
    draw();
  }
  function draw() {
    const [title, theory, task, question, right, wrong] = weeks[week];
    const m = Math.floor(week/4), id = week*6+day;
    const tasks = [
      'Explica con tus palabras la idea de la clase. Escribe una duda y un ejemplo del campus.',
      'Prepara dos casos para la práctica. Anota condiciones iniciales, acción y resultado esperado antes de probar.',
      task,
      'Pide a la IA una pista sobre la práctica y un caso que hayas omitido. Comprueba su propuesta y registra la evidencia. Usa datos ficticios.',
      'Repite la práctica desde cero cambiando un dato. Explica qué cambió y por qué.',
      'Entrega un resumen con resultado esperado, observado, evidencia y una limitación. '+(week%4===3?'Cierra el proyecto del bloque y guarda su enlace o conclusiones.':'Añade tu trabajo al proyecto del bloque.')
    ];
    const count = Object.keys(record.done).length;
    const grade = record.grades[week];
    const options = Math.random()<.5 ? [right,wrong] : [wrong,right];
    root.innerHTML = `
      <small>BASEAI UNIVERSITY / QA + IA · Progreso local en este navegador</small>
      <div class="summary"><h1>Mi campus</h1><span>${count} / 240 sesiones · ${Math.round(count/2.4)} %</span></div>
      <progress value="${count}" max="240"></progress>
      <div class="layout"><aside><h2>Plan de estudios</h2>
      ${plan.map(([name,,units],i)=>`<details ${i===m?'open':''}><summary>${i+1}. ${name}</summary>
        ${units.map(([t],j)=>{const w=i*4+j;return button((record.done[w*6+5]?'✓ ':'')+t,'week'+w,w===week?'selected':'')}).join('')}</details>`).join('')}
      <details><summary>Expediente del campus</summary>${weeks.map(([name],i)=>record.grades[i]===undefined?'':button(name+' · '+record.grades[i]+' %','week'+i)).join('')||'Aún sin controles.'}</details>
      </aside><article>
      <header><small>SEMANA ${week+1} DE 40 · DÍA ${day+1} / 6</small><h2>${title}</h2>
      Proyecto · ${plan[m][1]}</header>
      <div class="work">
      ${button('Retomar primera sesión pendiente','resume')}
      <nav>${days.map((d,i)=>button((record.done[week*6+i]?'✓ ':'')+d,'day'+i,i===day?'selected':'')).join('')}</nav>
      <h3>Clase</h3><p>${theory}</p>
      <h3>Práctica semanal</h3><p>${task}</p>
      <h3>Hoy · 2 horas</h3><p>${tasks[day]}</p>
      <p>30 min de estudio · 60 de práctica · 20 de revisión · 10 de apuntes</p>
      <label>Cuaderno del día<textarea rows="5" placeholder="Escribe aquí tus resultados o el enlace a tu trabajo"></textarea></label>
      ${button('Consultar al tutor','tutor')}
      ${day===5?`<fieldset><legend>Control · ${question}</legend>${options.map((o,i)=>button(o,'answer'+i)).join('')}
      <p role="status">${grade===0?'0 % · Repasa la clase y vuelve a intentarlo.':grade===100?'100 % · Correcto. '+theory:''}</p></fieldset>`:''}
      <p role="alert"></p>
      ${button(record.done[id]?'Continuar →':'Completar sesión →','finish','primary')}
      </div></article></div>`;
    const notes = root.querySelector('textarea');
    notes.value = record.notes[id] || '';
    notes.oninput = () => {record.notes[id]=notes.value;save()};
    root.onclick = e => {
      const action = e.target.dataset.do;
      if(!action) return;
      if(action==='resume') return render();
      if(action==='tutor') { BaseIA.Tutor.toggle(true); return; }
      if(action.startsWith('week')) {
        week = Number(action.slice(4));
        day = days.findIndex((_,i)=>!record.done[week*6+i]);
        if(day<0) day=5;
      }
      if(action.startsWith('day')) day = Number(action.slice(3));
      if(action.startsWith('answer')) {
        if(!record.done[id]) record.grades[week]=options[Number(action.slice(6))]===right?100:0;
        save(); draw(); return;
      }
      if(action==='finish') {
        const error = root.querySelector('[role=alert]');
        if(!notes.value.trim()) {error.textContent='Anota tu trabajo antes de completar la sesión.';return;}
        if(day && !record.done[id-1]) {error.textContent='Completa los días anteriores de esta semana.';return;}
        if(day===5 && grade!==100) {error.textContent='Supera el control para cerrar la semana.';return;}
        record.done[id]=true;
        save();
        if(id===239) return render();
        week=Math.floor((id+1)/6);day=(id+1)%6;
      }
      draw();
      root.querySelector('article').scrollIntoView();
    };
  }
  return {render, context:()=>weeks[week]?.slice(0,3).join(' · ') || ''};
})();
