const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
function environment(){
  const env={window:{},console};
  env.window=env;
  env.BaseIA={};
  vm.createContext(env);
  for(const name of ['js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/data/lecturas.js','js/data/practicas.js','js/modules/taller.js','js/modules/campus-state.js']){
    vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),env,{filename:name});
  }
  return env.BaseIA;
}
test('Academic structure: 40 weeks and 24 detailed January lessons',()=>{
  const {programa,enero,guias}=environment();
  assert.equal(programa.length,10);
  assert.equal(programa.flatMap(m=>m[2]).length,40);
  assert.equal(enero.length,4);
  assert.equal(enero.flatMap(w=>w.lessons).length,24);
  assert.equal(Object.keys(guias).length,36);
  for(const [w,g] of Object.entries(guias)){
    assert.ok(+w>=4&&+w<40);assert.equal(g.tasks.length,6);assert.equal(g.quiz.length,4);
    for(const q of g.quiz){assert.equal(q[1].length,3);assert.ok(q[2]>=0&&q[2]<3&&q[3]);assert.equal(new Set(q[1]).size,3);}
  }
  for(const w of enero){
    assert.equal(w.lessons.length,6);
    assert.equal(w.quiz.length,5);
    for(const l of w.lessons){
      assert.ok(l.theory.length>=3&&l.objectives.length>=2&&l.tasks.length>=3&&l.deliverable&&l.hint);
    }
    for(const q of w.quiz){
      assert.ok(q[0]&&q[1].length>=3&&Number.isInteger(q[2])&&q[2]>=0&&q[2]<q[1].length&&q[3]);
      assert.equal(new Set(q[1]).size,q[1].length);
    }
  }
});
test('Completion requires notes, preceding days and a passing control',()=>{
  const {CampusState:s}=environment(),r=s.empty();
  assert.match(s.complete(r,0,0),/Anota/);
  r.notes[1]='Mi trabajo';
  assert.match(s.complete(r,0,1),/anteriores/);
  for(let i=0;i<5;i++){r.notes[i]='Trabajo';assert.equal(s.complete(r,0,i),null);}
  r.notes[5]='Proyecto';
  assert.match(s.complete(r,0,5),/80/);
  r.grades[0]=80;assert.equal(s.complete(r,0,5),null);
  assert.equal(s.stats(r).sessions,6);
  assert.equal(s.next(r).week,1);
});
test('Quiz rejects missing answers, gives explanation indices, and keeps best grade',()=>{
  const {CampusState:s,enero}=environment(),r=s.empty(),q=enero[0].quiz;
  assert.equal(s.score(r,0,q,[0]),null);
  const right=q.map(x=>x[2]);
  assert.equal(s.score(r,0,q,right).grade,100);
  const wrong=q.map(x=>(x[2]+1)%x[1].length);
  assert.equal(s.score(r,0,q,wrong).grade,0);
  assert.equal(r.grades[0],100);assert.equal(r.attempts[0],2);
});
test('All 240 sessions complete and resume finds the next incomplete session',()=>{
  const {CampusState:s,programa,enero,guias}=environment(),r=s.empty();
  for(let w=0;w<40;w++){
    const row=programa.flatMap(m=>m[2])[w];
    const q=w<4?enero[w].quiz:[[row[3],[row[4],row[5]],0,'Repaso'],...guias[w].quiz];assert.equal(q.length,5);
    for(let d=0;d<6;d++){
      const n=s.next(r);assert.equal(n.week,w);assert.equal(n.day,d);
      r.notes[w*6+d]='Evidence';
      if(d===5)s.score(r,w,q,q.map(x=>x[2]));
      assert.equal(s.complete(r,w,d),null);
    }
  }
  const stat=s.stats(r);
  assert.equal(stat.sessions,240);assert.equal(stat.exams,40);assert.equal(stat.percent,100);assert.equal(stat.hours,480);
  assert.equal(s.next(r).allDone,true);
  const copy=s.clean(JSON.parse(JSON.stringify(r)));
  assert.equal(s.stats(copy).percent,100);
});
test('Legacy notes are preserved and unchanged weeks retain progress',()=>{
  const {CampusState:s}=environment();
  const r=s.clean({done:{0:true,24:true},notes:{0:'Before',24:'After'},grades:{0:100,4:100}});
  assert.equal(r.archive[0],'Before');assert.equal(r.notes[0],undefined);
  assert.equal(r.done[0],undefined);assert.equal(r.done[24],true);assert.equal(r.notes[24],'After');
  assert.equal(r.grades[0],undefined);assert.equal(r.grades[4],100);
});
test('Imported records drop invalid entries and protect storage shape',()=>{
  const {CampusState:s}=environment();
  const r=s.clean(JSON.parse('{"version":2,"done":{"0":true,"1":false,"240":true,"__proto__":true},"notes":{"0":"<script>test</script>","1":42},"grades":{"0":110,"1":80},"attempts":{"0":-1,"2":3}}'));
  assert.equal(Object.keys(r.done).length,1);assert.equal(r.notes[1],undefined);
  assert.equal(r.grades[0],undefined);assert.equal(r.grades[1],80);assert.equal(r.attempts[2],3);
  assert.equal(r.notes[0],'<script>test</script>'); // Stored as text, never inserted as HTML.
});
test('Static HTML loads modules in dependency order and declarations exist',()=>{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const scripts=[...html.matchAll(/<script defer src="([^"]+)"/g)].map(x=>x[1].split('?')[0]);
  for(const s of scripts)assert.ok(fs.existsSync(path.join(root,s)),s);
  const tail=['js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/data/lecturas.js','js/data/practicas.js','js/modules/taller.js','js/modules/campus-state.js','js/modules/campus.js','js/app.js'];
  assert.deepEqual(scripts.slice(-9),tail);
  assert.ok(html.includes('id="view-inicio"'));
});
test('Campus renderer initializes lessons, navigates, and persists notes (DOM stub)',async()=>{
  const notes={},elements={
    '[data-notes]':notes,
    '[data-storage]':{textContent:''},'.campus-content':{scrollIntoView(){}},
    '[data-message]':{textContent:''}
  };
  let handlers={},storage={};
  const themes=[];
  elements['.theme-switch']={setAttribute(){}};
  const fakeRoot={classList:{toggle:(name,value)=>themes.push(value)},innerHTML:'',addEventListener:(type,fn)=>{handlers[type]=fn},querySelector:s=>elements[s]||null};
  const env={console,document:{getElementById:()=>fakeRoot},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}};
  env.window=env;env.BaseIA={Store:{state:{user:null}},Tutor:{toggle(){}}};vm.createContext(env);
  for(const f of ['js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/data/lecturas.js','js/data/practicas.js','js/modules/taller.js','js/modules/campus-state.js','js/modules/campus.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8').replace('const releasedWeeks=new Set([0,1,2,3]);','const releasedWeeks=new Set([0,1,2,3,4,5,6,7]);'),env);
  env.BaseIA.Campus.render();
  assert.match(fakeRoot.innerHTML,/class="hero journey-hero"/);
  handlers.click({target:{closest:()=>({dataset:{action:'resume'}})}});
  assert.doesNotMatch(fakeRoot.innerHTML,/class="hero journey-hero"/);
  assert.match(fakeRoot.innerHTML,/Qué hace un QA/);assert.match(fakeRoot.innerHTML,/data-pane="learn"/);
  assert.equal(storage['campus2027:local'],undefined);
  const click=a=>handlers.click({target:{closest:()=>({dataset:{action:a}})}});
  assert.doesNotMatch(fakeRoot.innerHTML,/Prepara tu entrega|El progreso se guardará|Laboratorios adicionales/);
  assert.match(fakeRoot.innerHTML,/aseguramiento de la calidad/);
  assert.match(fakeRoot.innerHTML,/Completar y pasar a la clase 2/);
  assert.match(fakeRoot.innerHTML,/Siguiente clase · Día 2/);
  click('next');
  assert.match(fakeRoot.innerHTML,/Casos positivos/);
  assert.equal(storage['campus2027:local'],undefined);
  click('previous');
  assert.match(fakeRoot.innerHTML,/Qué hace un QA/);
  const panes=['learn','lab','review'].map(pane=>({dataset:{pane},hidden:pane!=='learn'}));
  fakeRoot.querySelectorAll=sel=>sel==='[data-pane]'?panes:[];
  notes.value='borrador';
  for(const name of ['lab','review','learn']){
    click('pane:'+name);
    assert.deepEqual(panes.filter(p=>!p.hidden).map(p=>p.dataset.pane),[name]);
    assert.equal(notes.value,'borrador');
  }
  notes.value='';
  assert.match(fakeRoot.innerHTML,/Ir a la práctica/);assert.match(fs.readFileSync(path.join(root,'index.html'),'utf8'),/data-nav="plan"[^>]*>Programa/);
  assert.equal((fakeRoot.innerHTML.match(/data-action="day:/g)||[]).length,6);
  assert.match(fakeRoot.innerHTML,/data-pane="lab" hidden/);
  assert.equal(themes.at(-1),true);
  click('theme');assert.equal(storage['study-theme'],'light');assert.equal(themes.at(-1),false);
  click('theme');assert.equal(storage['study-theme'],'slate');assert.equal(themes.at(-1),true);
  click('complete');assert.match(elements['[data-message]'].textContent,/Anota/);
  notes.focus=()=>{};
  elements['[data-sheet-message]']={};
  for(let day=0;day<6;day++){
    click('day:'+day);
    assert.match(fakeRoot.innerHTML,/Guardar y revisar/);
    click('worksheet');
    assert.equal(notes.value.split('…').length-1,4);
    click('complete');
    assert.match(elements['[data-message]'].textContent,/plantilla/);
    notes.value='';notes.oninput();
  }
  click('day:0');
  elements['[data-check-message]']={};
  elements['[data-check]']={scrollIntoView(){}};
  const correct=env.BaseIA.enero[0].lessons[0].challenge[2];
  click('check:'+((correct+1)%3));
  assert.equal(JSON.parse(storage['campus2027:local']).retos[0],'repasar');
  click('day:1');click('retry:0');
  assert.match(fakeRoot.innerHTML,/Tienes un intento pendiente/);
  click('check:'+correct);
  assert.match(elements['[data-check-message]'].textContent,/20 XP/);
  click('check:'+correct);
  assert.doesNotMatch(elements['[data-check-message]'].textContent,/20 XP/);
  assert.equal(JSON.parse(storage['campus2027:local']).retos[0],'resuelto');
  notes.value='prueba';notes.oninput();click('worksheet');
  assert.equal(notes.value,'prueba');
  click('complete');assert.match(elements['[data-message]'].textContent,/guarda el informe/);
  const forged=['prueba','TC-1.1 · ejemplo','TC-1.2 · ejemplo',...env.BaseIA.enero[0].lessons[0].report.map(x=>x+' · motivo')].join('\n');
  notes.value=forged;notes.oninput();click('complete');
  assert.match(elements['[data-message]'].textContent,/guarda el informe/);
  assert.equal(JSON.parse(storage['campus2027:local']).done[0],undefined);
  const fields={};
  const form=elements['[data-lab]']={
    elements:{namedItem:k=>fields[k]??={value:'',focus(){}}},
    querySelector:()=>({querySelector:()=>({})}),querySelectorAll:()=>[]
  };
  click('resume');
  const stage=stage=>form.onclick({target:{closest:()=>({dataset:{stage}})}});
  const set=(k,v)=>form.elements.namedItem(k).value=String(v);
  set('r0','pedido');set('r1','stock');set('r2','impacto');
  stage('judge');stage('save');
  set('e0',0);stage('run');stage('judge');stage('save');
  assert.equal(notes.value,forged);
  set('e1',1);stage('run');
  const verdict=i=>env.BaseIA.Taller.qaCase(0,i).pass?0:1;
  set('v0',verdict(0));set('v1',1-verdict(1));stage('judge');stage('save');
  assert.equal(notes.value,forged);
  set('v1',verdict(1));stage('judge');set('r2',' ');stage('save');
  assert.equal(notes.value,forged);
  set('r2','impacto');stage('save');
  const delivery=notes.value;
  assert.notEqual(delivery,forged);
  delete elements['[data-lab]'];
  const normalWrite=env.localStorage.setItem;
  env.localStorage.setItem=()=>{throw Error('quota');};
  click('complete');
  assert.match(elements['[data-message]'].textContent,/No se pudo guardar/);
  click('resume');
  assert.match(fakeRoot.innerHTML,/Día 1\/6/);
  assert.equal(notes.value,delivery);
  assert.equal(JSON.parse(storage['campus2027:local']).done[0],undefined);
  env.localStorage.setItem=normalWrite;
  click('complete');assert.ok(fakeRoot.innerHTML.includes(delivery));assert.match(fakeRoot.innerHTML,/Casos positivos/);
  assert.equal(JSON.parse(storage['campus2027:local']).notes[0],delivery);
  assert.doesNotMatch(fakeRoot.innerHTML,/Aprende QA e inteligencia artificial/);
  click('view:plan');assert.match(fakeRoot.innerHTML,/Programa de estudios/);assert.equal((fakeRoot.innerHTML.match(/data-action="session:/g)||[]).length,48);
  for(const view of ['plan','record']){
    click('view:'+view);
    const html=fakeRoot.innerHTML;
    assert.equal((html.match(/<summary><span aria-hidden="true">🔒/g)||[]).length,0);
    assert.equal((html.match(/disabled class="[^"]*pending-week/g)||[]).length,0);
    for(const w of Array.from({length:32},(_,i)=>i+8)){
      assert.ok(!html.includes('data-action="week:'+w+'"'));
      click('week:'+w);assert.equal(fakeRoot.innerHTML,html);
    }
  }
  click('week:3');click('day:5');click('day:5');
  assert.match(fakeRoot.innerHTML,/5 preguntas/);
  click('week:5');click('previous');
  assert.match(fakeRoot.innerHTML,/SEMANA 5[\s\S]*Día 6\/6/);
  for(const w of [4,5,6,7]){
  click('week:'+w);
  for(let d=0;d<6;d++){
    click('day:'+d);
    assert.equal((fakeRoot.innerHTML.match(/aria-current="step"/g)||[]).length,1);
    assert.ok(!fakeRoot.innerHTML.includes('data-action="step:'));
    assert.ok(fakeRoot.innerHTML.includes(env.BaseIA.guias[w].detail.lessons[d].title));
    assert.ok(fakeRoot.innerHTML.includes('SEMANA '+(w+1))&&fakeRoot.innerHTML.includes('Día '+(d+1)+'/6'));
    assert.match(fakeRoot.innerHTML,/class="lab-brief"/);
    assert.match(fakeRoot.innerHTML,/Contrastar mi respuesta/);
    assert.match(fakeRoot.innerHTML,/data-lab/);assert.match(fakeRoot.innerHTML,/data-check/);
  }
  assert.match(fakeRoot.innerHTML,/5 preguntas/);
  assert.ok(fakeRoot.innerHTML.includes(env.BaseIA.programa[1][2][w-4][3]));
  }
  click('week:1');click('day:3');assert.match(fakeRoot.innerHTML,/Analizador de pruebas/);
  click('resume');assert.match(fakeRoot.innerHTML,/Casos positivos/);
  const before=storage['campus2027:local'],copy=env.BaseIA.CampusState.empty();
  copy.notes[0]='Copia';
  let message='',prompt='';
  env.alert=m=>message=m;
  env.confirm=m=>{prompt=m;return false;};
  const restore=async data=>handlers.change({target:{matches:()=>true,files:[{size:100,text:async()=>JSON.stringify(data)}]}});
  await restore({...copy,notes:[]});
  assert.match(message,/incompatibles/);assert.equal(prompt,'');
  await restore(copy);assert.match(prompt,/Actual:.*\nCopia:/);
  assert.equal(storage['campus2027:local'],before);
  env.confirm=()=>true;
  const write=env.localStorage.setItem;
  env.localStorage.setItem=()=>{throw Error('quota')};
  await restore(copy);assert.match(message,/Se mantiene/);
  env.localStorage.setItem=write;
  click('resume');assert.equal(storage['campus2027:local'],before);
  await restore(copy);assert.equal(notes.value,'Copia');
  const progress=env.BaseIA.CampusState.empty();
  progress.notes[24]='Apunte conservado';
  for(let i=0;i<23;i++)progress.done[i]=true;
  progress.grades[3]=100;progress.notes[23]='Entrega';
  await restore(progress);
  click('complete');
  assert.match(fakeRoot.innerHTML,/SEMANA 5[\s\S]*Día 1\/6/);
  click('resume');assert.match(fakeRoot.innerHTML,/SEMANA 5[\s\S]*Día 1\/6/);
  assert.equal(JSON.parse(storage['campus2027:local']).notes[24],'Apunte conservado');
  assert.equal(notes.value,'Apunte conservado');
  for(let i=0;i<29;i++)progress.done[i]=true;
  progress.grades[4]=100;progress.notes[29]='Entrega de riesgos';
  await restore(progress);click('complete');
  assert.match(fakeRoot.innerHTML,/SEMANA 6[\s\S]*Día 1\/6/);
  for(let i=0;i<47;i++)progress.done[i]=true;
  progress.notes[47]='Proyecto';progress.grades[7]=100;
  await restore(progress);click('complete');
  assert.match(fakeRoot.innerHTML,/Programa de estudios/);
  click('resume');assert.match(fakeRoot.innerHTML,/Completada/);
  await restore(copy);
  const other=JSON.stringify({...copy,notes:{0:'Edición externa'}});
  storage['campus2027:local']=other;
  notes.value='Sin guardar';notes.oninput();
  assert.match(elements['[data-storage]'].textContent,/otra pestaña/);
  await restore(copy);
  assert.equal(storage['campus2027:local'],other);
  storage['campus2027:2']='{';
  env.BaseIA.Store.state.user={id:2};env.BaseIA.Campus.render();
  assert.match(fakeRoot.innerHTML,/class="hero journey-hero"/);
  handlers.click({target:{closest:()=>({dataset:{action:'resume'}})}});
  assert.doesNotMatch(fakeRoot.innerHTML,/class="hero journey-hero"/);
  notes.value='Temporal';notes.oninput();click('view:record');
  assert.match(fakeRoot.innerHTML,/No se pudo leer/);
  assert.equal(storage['campus2027:2'],'{');
  env.BaseIA.Store.state.user={id:1};env.BaseIA.Campus.render();
  assert.match(fakeRoot.innerHTML,/class="hero journey-hero"/);
  handlers.click({target:{closest:()=>({dataset:{action:'resume'}})}});
  assert.doesNotMatch(fakeRoot.innerHTML,/class="hero journey-hero"/);
  assert.match(fakeRoot.innerHTML,/Qué hace un QA/);assert.equal(notes.value,'');
});
test('Practice fixtures include boundaries, HTTP statuses and exact AI verdicts',()=>{
  const env={window:{}};env.window=env;vm.createContext(env);
  vm.runInContext(fs.readFileSync(path.join(root,'labs/lab-data.js'),'utf8'),env);
  const f=env.LabData;
  assert.equal(f.validation.length,8);
  assert.ok(f.validation.some(t=>t.expected && t.value.length>100));
  for(const {value,expected} of f.validation)
    assert.equal(typeof value==='string'&&value.trim().length>=1&&value.trim().length<=100,expected);
  assert.deepEqual([...new Set(f.cases.map(c=>c[2]))].sort(),[201,400,401,403,404,500]);
  assert.equal(f.ai.length,4);
  for(const item of f.ai)assert.equal(new Set(item[3].map(x=>x[1])).size,2);
});
test('Isolated runner worker source executes a correct and incorrect validator (VM only)',()=>{
  const html=fs.readFileSync(path.join(root,'labs/runner.html'),'utf8');
  const runner=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  // Capture worker content without launching a browser.
  let workerSource;
  const env={window:{addEventListener(){}},capture:(s)=>workerSource=s};
  vm.createContext(env);vm.runInContext(runner+'\ncapture(workerCode);',env);
  let output;
  const worker={self:{postMessage:value=>{output=value}}};
  vm.createContext(worker);vm.runInContext(workerSource,worker);
  const cases=[{value:'',expected:false},{value:'a',expected:true},{value:null,expected:false}];
  worker.self.onmessage({data:{source:'function valida(s){return typeof s==="string" && s.trim().length>=1 && s.trim().length<=100}',cases}});
  assert.equal(output.split('\n').filter(l=>l.startsWith('PASA')).length,3);
  worker.self.onmessage({data:{source:'function valida(){return true}',cases}});
  assert.match(output,/FALLA/);
});

test('Study shell and labs use the new brand and local stylesheet',()=>{
  const read=p=>fs.readFileSync(path.join(root,p),'utf8');
  assert.match(read('index.html'),/css\/study.css/);
  assert.match(read('css/study.css'),/#view-inicio.slate/);
  for(const p of ['index.html','labs/index.html']){
    assert.match(read(p),/Base AI Study/);
    assert.doesNotMatch(read(p),/University/i);
  }
});
test('Landing page assets match the relative routes used on Pages',()=>{
  const shell=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const campus=fs.readFileSync(path.join(root,'js/modules/campus.js'),'utf8');
  for(const [text,asset] of [[shell,'assets/mark.svg'],[campus,'assets/qa-career.webp']]){
    assert.ok(text.includes(asset));
    assert.ok(fs.statSync(path.join(root,asset)).size>0);
  }
  assert.equal(fs.readFileSync(path.join(root,'assets/qa-career.webp')).toString('ascii',8,12),'WEBP');
});
test('Static pages omit referrers and the practice page limits resources to local files',()=>{
  const read=p=>fs.readFileSync(path.join(root,p),'utf8');
  for(const p of ['index.html','labs/index.html'])assert.match(read(p),/name="referrer" content="no-referrer"/);
  const lab=read('labs/index.html');
  for(const directive of ["default-src 'none'","connect-src 'none'","form-action 'none'","script-src 'self'","frame-src 'self'"])assert.ok(lab.includes(directive));
  assert.match(lab,/sandbox="allow-scripts"/);
});
test('The campus shell loads local scripts, stylesheets and Latin fonts',()=>{
  const read=p=>fs.readFileSync(path.join(root,p),'utf8');
  assert.doesNotMatch(read('index.html'),/<(?:script|link)\b[^>]*(?:src|href)=["'](?:https?:)?\/\//i);
  assert.match(read('index.html'),/css\/utilities\.css/);
  const css=read('css/utilities.css');
  assert.ok(css.includes('.hidden{display:none}'));
  for(const name of ['inter','jetbrains-mono']){
    assert.ok(css.includes('../assets/fonts/'+name+'.woff2'));
    assert.equal(fs.readFileSync(path.join(root,'assets/fonts',name+'.woff2')).subarray(0,4).toString(),'wOF2');
  }
});
test('48 missions, 8 projects, one-time rewards and backward compatible profiles',()=>{
 const {CampusState:s,Practicas:p,enero,guias,Taller:t}=environment();
 const old=s.clean({version:2,done:{0:true},notes:{0:'Mi evidencia'},grades:{0:80}});
 assert.equal(s.stats(old).xp,100);
 assert.equal(s.challenge(old,0,false),0);
 assert.equal(s.clean(old).retos[0],'repasar');
 const seen=new Set();
 for(let w=0;w<8;w++){
   const week=enero[w]||guias[w].detail;
   for(let d=0;d<6;d++){
    const u=week.lessons[d],q=u.challenge,i=w*6+d;
    assert.equal(new Set(q[1]).size,3);
    assert.ok(q[1][q[2]]&&q[3]&&u.worksheet.length&&u.review);
    assert.ok(t.html(w,d,String).includes(p.projects[w][0]));
    seen.add(q[0]);
    assert.equal(s.challenge(old,i,true),20);
    assert.equal(s.challenge(old,i,true),0);
    assert.equal(s.challenge(old,i,false),0);
   }
 }
 assert.equal(seen.size,48);
 const copy=s.clean(JSON.parse(JSON.stringify(old)));
 assert.equal(s.stats(copy).xp,1060);assert.equal(copy.notes[0],'Mi evidencia');
 assert.equal(s.stats(copy).level,6);
 assert.equal(s.stats(s.clean({version:2,retos:{0:'inventado',48:'resuelto'}})).xp,0);
});
test('Project simulations reproduce defects and corrections',()=>{
 const {Taller:t,Practicas:p}=environment();
 const run=(w,v)=>t.simulate(w,{n:1,version:'B',...v});
 assert.match(run(0,{price:50,version:'A'}),/7,50/);
 assert.match(run(0,{price:50}),/Descuento 0,00/);
 assert.match(run(0,{price:75}),/Portes 0,00/);
 assert.match(run(0,{price:75,version:'A'}),/Portes 5,00/);
 assert.match(run(0,{price:80,flag:true}),/12,00/);
 assert.match(run(0,{n:5}),/bloqueado/);
 assert.equal(t.api('POST /reservas','{"plazas":"1"}',2)[2],2);
 assert.equal(t.api('POST /reservas','{"plazas":2}',2)[0],201);
 assert.equal(t.api('POST /reservas','{"plazas":1}',0)[0],409);
 assert.equal(t.api('GET /viajes/99','',0)[0],404);
 assert.equal(p.facts.filter(x=>x[3]).length,2);
 assert.equal(p.facts.filter(x=>x[4]).length,4);
 assert.match(run(4,{nights:2,hours:48}),/Devolución 160/);
 assert.match(run(4,{nights:2,hours:47}),/Devolución 80/);
 assert.match(run(4,{n:3}),/bloqueada/);
 assert.match(run(5,{n:500,balance:800,flag:true}),/Aceptada/);
 assert.match(run(5,{n:500,balance:800,flag:true,version:'A'}),/800,00/);
 assert.equal(t.advance(2,'Cancelar','A'),4);
 assert.equal(t.advance(2,'Cancelar','B'),2);
 assert.equal(t.advance(3,'Cancelar','A'),3);
 assert.match(run(7,{n:4,balance:5,flag:true,version:'A'}),/Rechazado/);
 assert.match(run(7,{n:4,balance:5,flag:true}),/restantes 1/);
 assert.match(run(7,{n:2,balance:5,flag:false}),/Rechazado · Plazas restantes 3/);
});
test('All 18 JavaScript reference cases run, every starter needs an edit',()=>{
 const {Practicas:p}=environment();
 for(const [initial,values,expected,body] of p.snippets){
   const starter=vm.runInNewContext(initial+';valida');
   const solution=vm.runInNewContext('function valida(x){'+body+'};valida');
   assert.ok(values.some((v,i)=>starter(v)!==expected[i]));
   values.forEach((v,i)=>assert.equal(solution(v),expected[i]));
 }
});
test('The lesson banner scrolls normally and each day has distinct activities',()=>{
 const css=fs.readFileSync(path.join(root,'css/study.css'),'utf8');
 assert.match(css,/\.lesson-position\{position:static/);
 assert.doesNotMatch(css,/\.lesson-position\{[^}]*position:(sticky|fixed)/);
 const {Taller:t}=environment();
 for(let w=0;w<8;w++){
   const screens=new Set();
   for(let d=0;d<6;d++){
     const body=t.html(w,d,String).split('<form data-lab>')[1].split('</form>')[0].split('<details')[0];
     assert.ok(body.length>80);
     screens.add(body);
   }
   assert.equal(screens.size,6);
 }
 assert.equal(t.activity(7,4).rows.length,15);
});
test('Daily results can be added without overwriting prior notes',()=>{
 const {Taller:t}=environment();
 const box={},note={value:'Apuntes',oninput(){}},log={},rows=Array.from({length:6},()=>({}));
 const form={closest:()=>box,elements:{},querySelector:q=>rows[Number(q.match(/\d+/)[0])]};
 for(let i=0;i<6;i++)form.elements['case'+i]={value:'estimación'};
 t.bind({querySelector:q=>({'[data-lab]':form,'[data-log]':log,'[data-notes]':note})[q]},5,1);
 const act=op=>box.onclick({target:{closest:()=>({dataset:{op}})}});
 act('Ejecutar serie');
 assert.match(rows[2].textContent,/Excede el límite/);
 assert.match(rows[3].textContent,/Saldo final 300/);
 act('Copiar evidencia al cuaderno');
 assert.match(note.value,/^Apuntes\n/);assert.match(note.value,/estimación/);
});
test('Week 1 separates incorrect predictions, product defects and confirmations',()=>{
 const {Taller:t}=environment();
 const inputs=[[20,20],[49.99,50,50.01],[74.99,75,75.01],[10,50,75,40],[80,80,40],[30]];
 inputs.forEach((prices,d)=>{
  const cases=prices.map((x,i)=>t.qaCase(d,i,x,3));
  assert.deepEqual(cases.flatMap((c,i)=>c.pass?[]:[i]),[1,2].includes(d)?[1]:[]);
  assert.equal(new Set(cases.map(c=>c.label)).size,cases.length);
 });
 assert.equal(t.qaCase(5,0,30,3).expected,7650);
});
test('A learner must predict before observing and judge before reporting, without losing notes',()=>{
 const {Taller:t}=environment();
 const fields={},nodes={},note={value:'Anterior',oninput(){}};
 const node=k=>nodes[k]??={hidden:true,querySelector:()=>node(k+'p')};
 const get=k=>fields[k]??={name:k,focus(){},value:'',checkValidity:()=>true};
 const form={elements:{namedItem:get},querySelector:node,querySelectorAll:()=>[]};
 t.bind({querySelector:k=>k==='[data-lab]'?form:note},0,1);
 const act=stage=>form.onclick({target:{closest:()=>({dataset:{stage}})}});
 [49.99,50,50.01].forEach((n,i)=>{get('p'+i).valueAsNumber=n;get('e'+i).value='0';});
 act('run');assert.match(node('[data-result-msg]').textContent,/Revisa TC-2.3/);
 get('e2').value='1';act('run');assert.equal(node('[data-verdict]').hidden,false);
 for(let i=0;i<3;i++)get('v'+i).value='0';
 act('judge');assert.match(node('[data-feedback]').textContent,/TC-2.2/);
 get('v1').value='1';act('judge');assert.equal(node('[data-report]').hidden,false);
 for(let i=0;i<3;i++)get('r'+i).value='Justificación';
 act('save');act('save');assert.ok(note.value.startsWith('Anterior'));
 assert.equal(note.value.split('FALLA').length,2);
});

test('Week 1 accepts high valid totals and requires a report for the active session',()=>{
 const {Taller:t}=environment();
 assert.match(t.html(0,5,String),/max="340000" name="e0"/);
 assert.equal(t.qaCase(5,0,50000,3).expected,12750000);
 assert.equal(t.qaCase(5,0,100000,4).pass,true);
 assert.equal(t.delivered(0,'x'),false);
});
test('Each available class has its own explanatory reading and worked example',()=>{
  const {lecturas}=environment();
  assert.equal(lecturas.length,48);
  for(const [question,concept,reason,example] of lecturas){
    assert.match(question,/^¿.+\?$/);
    for(const text of [concept,reason,example])assert.ok(text.length>65,text);
  }
  for(const k of [0,1,2,3])assert.equal(new Set(lecturas.map(r=>r[k])).size,48);
});
test('Stock workshop requires both validated results after reload, independently of labels',()=>{
  const {CampusState:s,Taller:t,enero}=environment();
  const note=['TC-1.1','TC-1.2',...enero[0].lessons[0].report].map(x=>x+' · x').join('\n');
  const receipt=[0,1].map(i=>t.qaCase(0,i).pass?'P':'F').join('');
  for(const stockReport of [undefined,receipt[0],receipt+'P','XX',receipt.replace(/^./,x=>x==='P'?'F':'P'),receipt]){
    const r=s.clean(JSON.parse(JSON.stringify({...s.empty(),notes:{0:note},stockReport})));
    assert.equal(t.delivered(0,r.notes[0],r.stockReport),stockReport===receipt);
  }
});
test('Week 1 rejects handwritten case labels, including after reload',()=>{
 const {Taller:t,CampusState:s,enero}=environment();
 for(let d=0;d<6;d++){
   const labels=Array.from({length:4},(_,i)=>'TC-'+(d+1)+'.'+(i+1)).concat(enero[0].lessons[d].report);
   const note=labels.map(label=>label+' · x').join('\n');
   const record=s.clean({...s.empty(),notes:{[d]:note}});
   assert.equal(t.delivered(d,note,record.workshops[d]),false);
   if(d)assert.equal(t.delivered(d,note,'PP'),false);
 }
});
test('Week 1 keeps each workshop report separate from editable notes and other days',()=>{
 const {Taller:t,CampusState:s,enero}=environment();
 let record=s.empty();
 for(let d=0;d<6;d++){
   const fields={},nodes={},note={value:'Apuntes'};
   const node=k=>nodes[k]??={hidden:true,querySelector:()=>node(k+'p')};
   const get=k=>fields[k]??={name:k,focus(){},value:'',checkValidity:()=>true};
   const form={elements:{namedItem:get},querySelector:node,querySelectorAll:()=>[]};
   t.bind({querySelector:k=>k==='[data-lab]'?form:note},0,d,r=>{record.workshops[d]=r;});
   const act=stage=>form.onclick({target:{closest:()=>({dataset:{stage}})}});
   const prices=[49.99,50,50.01];
   [89.99,90,90.01].forEach((n,i)=>{get('new'+i).valueAsNumber=n;get('free'+i).value=i===2?'1':'0';});
   get('qty').valueAsNumber=3;
   const rows=Array.from({length:[2,3,3,4,3,1][d]},(_,i)=>{
     const price=d===5?30:prices[i];
     get('p'+i).valueAsNumber=price;
     const r=t.qaCase(d,i,price,3);
     get('total'+i).valueAsNumber=[25,55,63.75,41][i];
     get('e'+i).value=String(r.expected);
     get('e'+i).valueAsNumber=r.expected/100;
     return r;
   });
   act('run');rows.forEach((r,i)=>get('v'+i).value=r.pass?'0':'1');
   act('judge');act('save');assert.equal(record.workshops[d],undefined);
   const answer='検証\u200b済み · می\u200cروم';
   enero[0].lessons[d].report.forEach((_,i)=>get('r'+i).value=answer);
   for(const blank of ['\u200b',' \u200b \t','\u2060\ufe0f','\u2800']){
     get('r0').value=blank;
     act('save');
     assert.equal(record.workshops[d],undefined);
     assert.equal(note.value,'Apuntes');
   }
   get('r0').value=answer;
   act('save');record.notes[d]=note.value;
   record=s.clean(JSON.parse(JSON.stringify(record)));
   const proof=record.workshops[d];
   assert.ok(proof.includes(answer));
   assert.ok(t.delivered(d,record.notes[d]+'\nMás notas',proof),String(d));
   assert.equal(t.delivered(d,'Texto sin informe',proof),false);
   if(d)assert.equal(t.delivered(d,note.value,record.workshops[d-1]),false);
 }
});

test('Review requires a persisted receipt after quota failure or stale tab',()=>{
 for(const stale of [false,true]){
  const notes={},elements={
    '[data-notes]':notes,
    '[data-storage]':{textContent:''},'.campus-content':{scrollIntoView(){}},
    '[data-message]':{textContent:''}
  };
  let handlers={},storage={};
  const themes=[];
  elements['.theme-switch']={setAttribute(){}};
  const fakeRoot={classList:{toggle:(name,value)=>themes.push(value)},innerHTML:'',addEventListener:(type,fn)=>{handlers[type]=fn},querySelector:s=>elements[s]||null};
  const env={console,document:{getElementById:()=>fakeRoot},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}};
  env.window=env;env.BaseIA={Store:{state:{user:null}},Tutor:{toggle(){}}};vm.createContext(env);
  for(const f of ['js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/data/lecturas.js','js/data/practicas.js','js/modules/taller.js','js/modules/campus-state.js','js/modules/campus.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),env);
  env.BaseIA.Campus.render();
  assert.match(fakeRoot.innerHTML,/class="hero journey-hero"/);
  handlers.click({target:{closest:()=>({dataset:{action:'resume'}})}});
  assert.doesNotMatch(fakeRoot.innerHTML,/class="hero journey-hero"/);
  assert.match(fakeRoot.innerHTML,/Qué hace un QA/);assert.match(fakeRoot.innerHTML,/data-pane="learn"/);
  assert.equal(storage['campus2027:local'],undefined);
  const click=a=>handlers.click({target:{closest:()=>({dataset:{action:a}})}});

  const summary=elements['[data-review-summary]']={};
  const complete=elements['[data-action="complete"]']={};
  elements['[data-feedback]']={};
  let submit;
  env.BaseIA.Taller.bind=(_root,_week,_day,fn)=>{submit=fn;};
  click("day:1");click("day:0");
  notes.value='Borrador';notes.oninput();
  const key='campus2027:local',write=env.localStorage.setItem;
  if(stale)storage[key]+=' ';
  else env.localStorage.setItem=()=>{throw Error('quota');};
  const previous=storage[key];
  notes.value+='\nInforme';
  submit('PP');click('pane:review');
  assert.doesNotMatch(summary.innerHTML,/Informe registrado/);
  assert.match(summary.innerHTML,/Sin guardar/);
  assert.equal(complete.hidden,true);
  assert.equal(storage[key],previous);
  click('pane:lab');
  assert.equal(notes.value,'Borrador\nInforme');
  if(!stale){
    env.localStorage.setItem=write;
    submit('PP');
    assert.match(summary.innerHTML,/Informe registrado/);
    assert.equal(complete.hidden,false);
    assert.equal(JSON.parse(storage[key]).notes[0],notes.value);
  }
 }
});
test('Week 1 restores unfinished reports by day and rechecks verdicts without submitting',()=>{
 const {Taller:t,CampusState:s}=environment();
 const open=draft=>{
   const els={},nodes={};
   const get=k=>els[k]??={name:k,value:'',focus(){}};
   for(const name of ['e0','e1','v0','v1','r0','r1','r2'])get(name);
   const node=k=>nodes[k]??={hidden:true,querySelector:()=>node(k+'p')};
   const form={elements:{namedItem:get},querySelector:node,querySelectorAll:k=>k.includes('[name]')?Object.values(els):[]};
   const out={get,node,act:stage=>form.onclick({target:{closest:()=>({dataset:{stage}})}}),edit:()=>form.oninput()};
   t.bind({querySelector:k=>k==='[data-lab]'?form:{value:''}},0,0,r=>out.report=r,draft,v=>{out.draft=v;return true});
   return out;
 };
 const first=open();
 first.get('e0').value='0';first.get('e1').value='1';first.act('run');
 first.get('v0').value='0';first.get('v1').value='0';first.act('judge');
 first.get('r0').value='Sobreventa';first.edit();
 const r=s.clean({...s.empty(),drafts:{0:first.draft,1:'invalid',6:first.draft}});
 assert.deepEqual(Object.keys(r.drafts),['0']);
 assert.equal(r.workshops[0],undefined);assert.equal(r.done[0],undefined);
 const again=open(r.drafts[0]);
 assert.equal(again.get('r0').value,'Sobreventa');
 assert.equal(again.node('[data-report]').hidden,false);
 again.act('save');assert.equal(again.report,undefined);
 again.get('r1').value='Venta perdida';again.get('r2').value='¿Y cero?';again.act('save');
 assert.match(again.report,/Sobreventa/);
 const invalid=JSON.parse(first.draft);invalid.values.v1='1';
 const wrong=open(JSON.stringify(invalid));
 assert.equal(wrong.node('[data-report]').hidden,true);
 wrong.act('save');assert.equal(wrong.report,undefined);
});

test('Weeks 2–8 require visible notes and retain the original draft',()=>{
  const state=environment().CampusState;
  for(let week=1;week<=7;week++){
    const r=state.empty(), id=week*6;
    for(const note of ['   ','\u200b','\u2800',' \u200d\u0301\ufe0f\t']){
      r.notes[id]=note;
      assert.ok(state.complete(r,week,0));
      assert.equal(r.done[id],undefined);
      assert.equal(r.notes[id],note);
    }
    const original=' 日本語 می\u200cروم 👩‍💻 ';
    r.notes[id]=original;
    assert.equal(state.complete(r,week,0),null);
    assert.equal(r.done[id],true);
    assert.equal(r.notes[id],original);
  }
});

test('Worksheet labels alone or partial answers cannot award credit',()=>{
  const {CampusState:s,enero,guias}=environment();
  for(let w=1;w<=7;w++)for(let d=0;d<6;d++){
    const labels=(enero[w]||guias[w].detail).lessons[d].worksheet;
    const r=s.empty(), id=w*6+d;
    for(let i=0;i<d;i++)r.done[id-d+i]=true;
    r.grades[w]=100;
    const sheet=values=>labels.map((key,i)=>key+': '+values(i)).join('\n');
    for(const note of [sheet(()=>'').replaceAll(':',' :'),sheet(()=>'…').replaceAll(':','\t : '),sheet(()=>''),sheet(()=>'…'),sheet(i=>i?'0':'\u2800'),labels[0]+': dato']){
      r.notes[id]=note;
      assert.match(s.complete(r,w,d),/plantilla/);
      assert.equal(r.done[id],undefined);
      assert.equal(r.notes[id],note);
    }
    r.notes[id]=sheet(i=>i?'日本語':'0').replaceAll(':',' : ');
    assert.equal(s.complete(r,w,d),null);
  }
});

test('QA-005-11: Unicode worksheet boundaries preserve drafts and XP across 42 sessions',()=>{
  const {CampusState:s,enero,guias}=environment();
  for(let w=1;w<=7;w++)for(let d=0;d<6;d++){
    const labels=(enero[w]||guias[w].detail).lessons[d].worksheet;
    const id=w*6+d, r=s.empty();
    for(let i=0;i<d;i++)r.done[id-d+i]=true;
    r.grades[w]=100;
    const xp=s.stats(r).xp;
    for(const sep of ['：','::','\u200b:', '﹕','∶',' — ','\u202f: … :','：\u2060::','',': !!!']){
      const sheet=value=>labels.map(key=>key+sep+value).join('\r\n');
      r.notes[id]=sheet('');
      assert.match(s.complete(r,w,d),/plantilla/);
      assert.equal(r.done[id],undefined);
      assert.equal(r.notes[id],sheet(''));
      assert.equal(s.stats(r).xp,xp);
      if(sep)assert.ok(s.noteReady(sheet('0'),w,d));
    }
    for(const note of ['0','結果は正常','تجربة','ผ่าน','👩‍💻','Nota libre: sin errores']){
      r.notes[id]=note;
      assert.equal(s.complete(r,w,d),null);
      assert.equal(r.notes[id],note);
      assert.equal(s.stats(r).xp,xp);
      delete r.done[id];
    }
  }
});

test('QA-005-12: formatted headings still require every answer',()=>{
  const {CampusState:s,enero,guias}=environment();
  for(let w=1;w<=7;w++)for(let d=0;d<6;d++){
    const labels=(enero[w]||guias[w].detail).lessons[d].worksheet;
    const id=w*6+d,r=s.empty();
    for(let i=0;i<d;i++)r.done[id-d+i]=true;
    r.grades[w]=100;
    const xp=s.stats(r).xp;
    for(const format of [k=>'- '+k,k=>k.toLowerCase(),k=>'- '+k.toLowerCase(),
      k=>'• **'+k.toUpperCase()+'**',(k,i)=>(i+1)+'. '+k,
      (k,i)=>(i+1)+' - '+k.toLowerCase(),(k,i)=>(i+1)+'　— '+k,
      k=>'▪ '+k.toLowerCase(),k=>'☐ '+k.toLowerCase(),(k,i)=>(i+1)+'.'+k.toLowerCase()]){
      const sheet=values=>labels.map((k,i)=>format(k,i)+': '+(values[i]??'')).join('\n');
      for(const draft of [sheet([]),sheet(labels.map(()=>'☐')),sheet(['0','値','ผ่าน','☐']),sheet(['dato']),sheet(['0','値','ผ่าน'])]){
        r.notes[id]=draft;
        assert.match(s.complete(r,w,d),/plantilla/);
        assert.equal(r.notes[id],draft);
        assert.equal(r.done[id],undefined);
        assert.equal(s.stats(r).xp,xp);
      }
      for(const value of ['0','値','ผ่าน','تجربة']){
        assert.ok(s.noteReady(sheet(labels.map(()=>value)),w,d));
      }
    }
  }
});

test('Worksheet mode is durable: changed or deleted headings never become free notes',()=>{
  const {CampusState:s,enero,guias}=environment();
  for(let w=1;w<=7;w++)for(let d=0;d<6;d++){
    const labels=(enero[w]||guias[w].detail).lessons[d].worksheet;
    const id=w*6+d, r=s.empty();
    for(let i=0;i<d;i++)r.done[id-d+i]=true;
    r.grades[w]=100;
    r.retos[id]='resuelto';r.noteModes[id]='template';
    const xp=s.stats(r).xp;
    const format=(values)=>labels.map((key,i)=>String.fromCharCode(65+i)+') '+key+': '+(values[i]??'')).join('\n');
    for(const text of [format([]),format(['0']),format(labels.map(()=> '☐')),
      labels.map((_,i)=>'Apartado '+i+': …').join('\n'),'Apuntes sin ningún título','0']){
      r.notes[id]=text;
      const snapshot=s.clean(JSON.parse(JSON.stringify(r)));
      assert.equal(snapshot.noteModes[id],'template');
      assert.match(s.complete(snapshot,w,d),/plantilla/);
      assert.equal(snapshot.done[id],undefined);
      assert.equal(snapshot.notes[id],text);
      assert.equal(s.stats(snapshot).xp,xp);
    }
    const legacy=s.clean(r);delete legacy.noteModes[id];
    legacy.notes[id]=format([]);
    assert.match(s.complete(legacy,w,d),/plantilla/);
    legacy.notes[id]='Nota libre: 日本語 0';
    assert.equal(s.complete(legacy,w,d),null);
    r.notes[id]=format(labels.map((_,i)=>i?'ผ่าน':'0'));
    assert.equal(s.complete(s.clean(r),w,d),null);
  }
});

test('QA-005-16: any symbol-only structured answer is insufficient; free text is independent of labels',()=>{
  const {CampusState:s,enero,guias}=environment();
  for(let w=1;w<=7;w++)for(let d=0;d<6;d++){
    const labels=(enero[w]||guias[w].detail).lessons[d].worksheet;
    const id=w*6+d,r=s.empty();
    for(let i=0;i<d;i++)r.done[id-d+i]=true;
    r.grades[w]=100;
    r.noteModes[id]='template';
    for(const symbol of ['□','☐','◻','◇','○','✗','…','---','😀','☑','✅','➖','\\','∅','⚪','❓']){
      r.notes[id]=labels.map(k=>k+': '+symbol).join('\n');
      assert.match(s.complete(s.clean(r),w,d),/plantilla/,symbol);
    }
    const prose='He documentado '+labels[0].toLowerCase()+'. El pedido no cambió.';
    r.notes[id]=prose;
    assert.match(s.complete(s.clean(r),w,d),/plantilla/);
    const legacy=s.clean(r);delete legacy.noteModes[id];
    assert.equal(s.complete(legacy,w,d),null);
    r.noteModes[id]='free';
    const explicit=s.clean(JSON.parse(JSON.stringify(r)));
    assert.equal(explicit.noteModes[id],'free');
    assert.equal(s.complete(explicit,w,d),null);
    r.noteModes[id]='template';
    r.notes[id]=labels.map((k,i)=>'A) '+k+': '+(i?'ผ่าน':'0')).join('\n');
    assert.equal(s.complete(s.clean(r),w,d),null);
  }
});
