// Stable skill keys, independent of display order, course marks and the current language.
window.BaseIA.Skills=(()=>{
  const names={
    manual:['QA manual','Manual QA'],strategy:['Estrategia de calidad','Quality strategy'],
    js:['JavaScript','JavaScript'],api:['Pruebas de API','API testing'],
    git:['Git y GitHub','Git and GitHub'],a11y:['Accesibilidad','Accessibility'],
    ai:['Evaluación de IA','AI evaluation'],assisted:['IA aplicada a QA','AI for QA'],
    sql:['SQL','SQL'],python:['Python','Python'],playwright:['Playwright','Playwright'],ci:['CI/CD','CI/CD']
  };
  const projects=['Gimnasio','JavaScript','Andén','Faro'];
  const catalog=[
    ['manual','Aclarar un requisito ambiguo','Clarify an ambiguous requirement'],
    ['manual','Probar los valores límite','Test boundary values'],
    ['manual','Reproducir una incidencia','Reproduce a defect'],
    ['strategy manual','Priorizar una regresión','Prioritize regression tests'],
    ['assisted','Contrastar una afirmación de IA','Check an AI claim'],
    ['strategy manual','Defender una decisión de lanzamiento','Defend a release decision'],
    ['js','Distinguir cantidades de códigos','Distinguish quantities from codes'],
    ['js manual','Probar condiciones y fronteras','Test conditions and boundaries'],
    ['js manual','Comprobar el retorno de una función','Check a function’s return value'],
    ['js','Trazar un contador','Trace a counter'],
    ['js','Depurar sin modificar las entradas','Debug without mutating inputs'],
    ['js','Diseñar pruebas para una función','Design function tests'],
    ['api manual','Verificar persistencia tras recargar','Verify persistence after reload'],
    ['a11y manual','Localizar controles por rol y nombre','Find controls by role and name'],
    ['api','Comprobar el estado después de un rechazo','Check state after rejection'],
    ['api','Validar tipos y campos JSON','Validate JSON fields and types'],
    ['assisted api','Auditar una prueba E2E propuesta por IA','Audit an AI-generated E2E test'],
    ['git','Identificar la revisión probada','Identify the tested revision'],
    ['ai','Separar hechos de inferencias','Separate facts from inference'],
    ['ai','Definir excepciones y abstención','Define exceptions and abstention'],
    ['ai','Detectar información inventada','Detect unsupported claims'],
    ['ai','Calcular métricas con una rúbrica','Calculate metrics with a rubric'],
    ['ai strategy','Aislar una regresión crítica','Isolate a critical regression'],
    ['ai strategy','Definir los límites de una evaluación','Define evaluation limits']
  ];
  const levels=[['Pendiente','Pending'],['Iniciado','Started'],['Practicado','Practised'],['Aplicado','Applied'],['Autónomo','Independent'],['Demostrado','Demonstrated']];
  function trace(record,profile,id){
    const raw=record.evidence?.[id];
    const scores=raw?BaseIA.Reinforcement.scores(id,raw):[];
    let level=record.done?.[id]?1:0;
    if(scores.length)level=scores.some(s=>s.pass)?3:2;
    // A passing routine exercise alone does not establish transfer to a new case.
    if(level===3&&id!==6&&BaseIA.CampusState.demonstrated(record,id)){
      if(id===5){
        const s=BaseIA.Semana1Retos.decode(id,raw);
        const first=s?.history[0]||s?.current;
        if(first?.board&&scores[0].pass&&!scores[0].help)level=4;
      }else if(id>=6&&BaseIA.Competencias.ids.includes(id)&&scores[0].pass&&!scores[0].help)level=4;
    }
    const last=scores.at(-1);
    let recent=last?{pass:last.pass,help:!!last.help}:null;
    let attempts=scores.length;
    if(id===6){
      const runs=BaseIA.Study.read(profile+':pilot-v1:br015-review');
      if(BaseIA.TypeLab.valid(runs)){
        runs.forEach((r,i)=>{
          if(r.answers.length!==3)return;
          const g=BaseIA.TypeLab.result('review',i,r);
          const pass=g.scores.every(x=>x.pass);
          level=Math.max(level,g.independent?4:pass?3:2);
          recent={pass,help:!!r.help};attempts++;
        });
      }
    }
    return {level,attempts,recent};
  }
  function collect(record,profile,visible){
    return catalog.flatMap(([group,es,en],id)=>visible(id)?
      [{id,week:Math.floor(id/6),skills:group.split(' '),title:[es,en],...trace(record,profile,id)}]:[]);
  }
  function line(row,en){
    const lang=Number(en),r=row.recent;
    return (en?'Day ':'Día ')+(row.id%6+1)+' · '+row.title[lang]+' · '+levels[row.level][lang]+
      (r?(en?' · Last case: ':' · Último caso: ')+(r.pass?(en?'passed':'superado'):(en?'review':'repasar'))+
        (r.help?(en?' with help':' con ayuda'):(en?' without hints':' sin pistas')):'');
  }
  function add(p,tag,text=''){
    const el=document.createElement(tag);el.textContent=text;p.append(el);return el;
  }
  if(typeof customElements!=='undefined')customElements.define('skill-map',class extends HTMLElement{
    connectedCallback(){
      this.watch=new MutationObserver(()=>this.paint());
      this.watch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    }
    disconnectedCallback(){this.watch.disconnect();}
  });
  function mount(root,profile,record,visible){
    const box=root.querySelector('skill-map');if(!box)return;
    const rows=collect(record,profile,visible);
    const active=Object.keys(names).filter(k=>rows.some(r=>r.skills.includes(k)));
    const weeks=[...new Set(rows.map(r=>r.week))];
    let filter='all',mode='skills',only=false;
    box.paint=()=>{
      const en=document.documentElement.lang==='en',lang=Number(en),t=(es,eng)=>en?eng:es;
      const button=(p,label,fn)=>{
        const b=add(p,'button',label);b.type='button';b.className='secondary';b.onclick=fn;return b;
      };
      box.replaceChildren();
      const top=add(box,'header');
      add(top,'small',t('PRIVADO · EN ESTE NAVEGADOR','PRIVATE · ON THIS BROWSER'));
      add(top,'h1',t('Mi portfolio','My portfolio'));
      add(top,'p',t('Busca una habilidad, revisa cómo la practicaste y elige qué enseñar.','Find a skill, review how you practised it and choose what to show.'));
      const stat=add(top,'div');stat.className='skill-totals';
      for(const [n,label] of [[rows.filter(r=>r.attempts).length,t('Clases con evidencia','Lessons with evidence')],[rows.filter(r=>r.level===4).length,t('Casos autónomos','Independent cases')]]){
        const cell=add(stat,'div');add(cell,'strong',String(n));add(cell,'span',label);
      }
      const edit=w=>{
        const target=root.querySelector('qa-portfolio');
        if(!target)return;
        target.openProject(w);
      };
      const open=button(top,t('Preparar expediente','Build portfolio'),()=>edit());open.className='primary';open.dataset.editCases='';
      const guide=add(box,'details');guide.className='fold';
      add(guide,'summary',t('Cómo se valoran mis evidencias','How evidence is assessed'));
      add(guide,'p',t('Iniciado indica que recorriste la clase. Practicado requiere un intento completo. Aplicado exige resolver el ejercicio. Autónomo requiere superar un caso nuevo sin pistas. Demostrado se reserva para un proyecto defendido y evaluado.','Started means you completed the lesson. Practised requires a completed attempt. Applied requires solving the exercise. Independent requires a fresh case without hints. Demonstrated is reserved for a defended and assessed project.'));
      add(guide,'p',t('El nivel describe el mejor resultado de cada caso. Una actividad no acredita una tecnología completa. Los borradores, notas y XP no otorgan niveles.','Levels describe the best result per case. One activity does not certify an entire technology. Drafts, notes and XP do not award levels.'));
      const demos=add(box,'details');demos.className='fold';demos.dataset.interview='';
      add(demos,'summary',t('Demostraciones para entrevistas','Interview demos'));
      for(const w of weeks)BaseIA.Showcase.show(demos,w,en);
      const filters=add(box,'div');filters.className='skill-filters';
      const choose=add(filters,'label',t('Organizar por','Group by'));
      const by=add(choose,'select');by.dataset.group='';
      const option=(el,k,title)=>{add(el,'option',title).value=k;};
      option(by,'skills',t('Habilidad','Skill'));option(by,'weeks',t('Semana y proyecto','Week and project'));by.value=mode;
      const which=add(filters,'label');const select=add(which,'select');select.dataset.filter='';
      const tick=add(filters,'label');tick.className='skill-check';
      const checkbox=add(tick,'input');checkbox.type='checkbox';checkbox.checked=only;
      add(tick,'span',t('Solo con evidencia','With evidence only'));
      const status=add(box,'p');status.setAttribute('role','status');
      const list=add(box,'div');list.className='skill-list';
      function populate(){
        which.replaceChildren(document.createTextNode(mode==='skills'?t('Habilidad','Skill'):t('Proyecto','Project')),select);
        select.replaceChildren();option(select,'all',t('Todas las clases','All lessons'));
        if(mode==='skills')for(const k of active)option(select,k,names[k][lang]);
        else for(const w of weeks)option(select,String(w),(w+1)+' · '+projects[w]);
        select.value=filter;
      }
      function paintList(){
        list.replaceChildren();
        const matches=rows.filter(r=>(!only||r.attempts)&&(filter==='all'||(mode==='skills'?r.skills.includes(filter):r.week===Number(filter))));
        status.textContent=matches.length?t('Clases en esta selección · ','Lessons in selection · ')+matches.length:t('Todavía no hay evidencias aquí. Desmarca el filtro y abre una práctica.','No evidence yet. Clear the checkbox and open a practice task.');
        const groups=filter!=='all'?[filter]:mode==='skills'?active:weeks.map(String);
        for(const group of groups){
          const items=matches.filter(r=>mode==='skills'?(filter==='all'?r.skills[0]===group:r.skills.includes(group)):String(r.week)===group);
          if(!items.length)continue;
          const card=add(list,'details');card.className='fold';
          card.open=groups.length===1||list.children.length===1;
          const heading=add(card,'summary',mode==='skills'?names[group][lang]:projects[group]);
          add(heading,'small',' · '+items.filter(r=>r.attempts).length+'/'+items.length+t(' con evidencia',' with evidence'));
          for(const row of items){
            const entry=add(card,'section');entry.dataset.skillLesson=row.id;
            const label=add(entry,'div');
            add(label,'small',projects[row.week]+' · '+(en?'W':'S')+(row.week+1)+'D'+(row.id%6+1));
            add(label,'strong',row.title[lang]);
            add(label,'span',levels[row.level][lang]+(row.attempts?' · '+row.attempts+(row.attempts===1?t(' intento',' attempt'):t(' intentos',' attempts')):''));
            if(row.recent)add(label,'p',line(row,en).split(' · ').slice(3).join(' · '));
            const actions=add(entry,'div');
            const b=button(actions,row.attempts?t('Revisar práctica','Review practice'):t('Practicar','Practise'),null);
            b.dataset.action='reinforce:'+row.id;
            const project=button(actions,t('Editar proyecto','Edit project'),()=>edit(row.week));project.dataset.project=row.week;
          }
        }
      }
      by.onchange=()=>{mode=by.value;filter='all';populate();paintList();};
      select.onchange=()=>{filter=select.value;paintList();};
      checkbox.onchange=()=>{only=checkbox.checked;paintList();};
      populate();paintList();
      const future=Object.keys(names).filter(k=>!active.includes(k));
      if(future.length)add(box,'p',t('Próximas habilidades · ','Upcoming skills · ')+future.map(k=>names[k][lang]).join(' · '));
    };
    box.paint();
  }
  return {mount,collect,line,trace,names,projects};
})();
