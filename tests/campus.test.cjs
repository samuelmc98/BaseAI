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
  for(const name of ['js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/modules/campus-state.js']){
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
  const tail=['js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/modules/campus-state.js','js/modules/campus.js','js/app.js'];
  assert.deepEqual(scripts.slice(-6),tail);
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
  for(const f of ['js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/modules/campus-state.js','js/modules/campus.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),env);
  env.BaseIA.Campus.render();
  assert.match(fakeRoot.innerHTML,/Qué hace un QA/);assert.match(fakeRoot.innerHTML,/240/);
  assert.equal(storage['campus2027:local'],undefined);
  const click=a=>handlers.click({target:{closest:()=>({dataset:{action:a}})}});
  assert.match(fakeRoot.innerHTML,/Empezar clase/);
  assert.match(fakeRoot.innerHTML,/Aprende QA e inteligencia artificial/);assert.match(fakeRoot.innerHTML,/Ver programa/);
  assert.equal((fakeRoot.innerHTML.match(/data-action="day:/g)||[]).length,6);
  assert.equal((fakeRoot.innerHTML.match(/labs\/index.html\?area=/g)||[]).length,5);
  click('theme');assert.equal(storage['study-theme'],'slate');assert.equal(themes.at(-1),true);
  click('theme');assert.equal(storage['study-theme'],'light');assert.equal(themes.at(-1),false);
  click('complete');assert.match(elements['[data-message]'].textContent,/Anota/);
  notes.focus=()=>{};
  elements['[data-sheet-message]']={};
  for(let day=0;day<6;day++){
    click('day:'+day);
    assert.match(fakeRoot.innerHTML,/Prepara tu entrega/);
    click('worksheet');
    assert.equal(notes.value.split('…').length-1,[3,10,8,11,5,4][day]);
    click('complete');
    assert.match(elements['[data-message]'].textContent,/plantilla/);
    notes.value='';notes.oninput();
  }
  click('day:0');
  notes.value='prueba';notes.oninput();click('worksheet');
  assert.equal(notes.value,'prueba');
  click('complete');assert.match(fakeRoot.innerHTML,/<pre[^>]*>prueba<\/pre>/);assert.match(fakeRoot.innerHTML,/Casos positivos/);
  assert.equal(JSON.parse(storage['campus2027:local']).notes[0],'prueba');
  assert.doesNotMatch(fakeRoot.innerHTML,/Aprende QA e inteligencia artificial/);
  click('view:plan');assert.match(fakeRoot.innerHTML,/Programa de estudios/);
  for(const view of ['plan','record']){
    click('view:'+view);
    const html=fakeRoot.innerHTML;
    assert.equal((html.match(/<summary><span><span aria-hidden="true">🔒/g)||[]).length,8);
    assert.equal((html.match(/disabled class="[^"]*pending-week/g)||[]).length,64);
    for(const w of Array.from({length:32},(_,i)=>i+8)){
      assert.ok(!html.includes('data-action="week:'+w+'"'));
      click('week:'+w);assert.equal(fakeRoot.innerHTML,html);
    }
  }
  click('week:3');click('day:5');click('day:5');
  assert.match(fakeRoot.innerHTML,/5 preguntas/);
  click('week:5');click('previous');
  assert.match(fakeRoot.innerHTML,/Semana 5 de 40<.*Día 6 de 6/);
  for(const w of [4,5,6,7]){
  click('week:'+w);
  for(let d=0;d<6;d++){
    click('day:'+d);
    assert.equal((fakeRoot.innerHTML.match(/aria-current="step"/g)||[]).length,1);
    assert.ok(!fakeRoot.innerHTML.includes('data-action="step:'));
    assert.ok(fakeRoot.innerHTML.includes(env.BaseIA.guias[w].detail.lessons[d].title));
    assert.ok(fakeRoot.innerHTML.includes('Semana '+(w+1)+' de 40</strong><strong>Día '+(d+1)+' de 6'));
    assert.match(fakeRoot.innerHTML,/class="lesson-block exercise"/);
    assert.match(fakeRoot.innerHTML,/Contrastar mi respuesta/);
    for(const n of [99,100,101,102])assert.ok(fakeRoot.innerHTML.includes('value="'+ 'x'.repeat(n)+'"'));
  }
  assert.match(fakeRoot.innerHTML,/5 preguntas/);
  assert.ok(fakeRoot.innerHTML.includes(env.BaseIA.programa[1][2][w-4][3]));
  }
  click('week:1');click('day:3');assert.match(fakeRoot.innerHTML,/Sigue el bucle/);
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
  assert.match(fakeRoot.innerHTML,/Semana 5 de 40<.*Día 1 de 6/);
  click('resume');assert.match(fakeRoot.innerHTML,/Semana 5 de 40<.*Día 1 de 6/);
  assert.equal(JSON.parse(storage['campus2027:local']).notes[24],'Apunte conservado');
  assert.equal(notes.value,'Apunte conservado');
  for(let i=0;i<29;i++)progress.done[i]=true;
  progress.grades[4]=100;progress.notes[29]='Entrega de riesgos';
  await restore(progress);click('complete');
  assert.match(fakeRoot.innerHTML,/Semana 6 de 40<.*Día 1 de 6/);
  for(let i=0;i<47;i++)progress.done[i]=true;
  progress.notes[47]='Proyecto';progress.grades[7]=100;
  await restore(progress);click('complete');
  assert.match(fakeRoot.innerHTML,/Programa de estudios/);
  click('resume');assert.match(fakeRoot.innerHTML,/CLASES DISPONIBLES COMPLETADAS/);
  await restore(copy);
  const other=JSON.stringify({...copy,notes:{0:'Edición externa'}});
  storage['campus2027:local']=other;
  notes.value='Sin guardar';notes.oninput();
  assert.match(elements['[data-storage]'].textContent,/otra pestaña/);
  await restore(copy);
  assert.equal(storage['campus2027:local'],other);
  storage['campus2027:2']='{';
  env.BaseIA.Store.state.user={id:2};env.BaseIA.Campus.render();
  notes.value='Temporal';notes.oninput();click('view:record');
  assert.match(fakeRoot.innerHTML,/No se pudo leer/);
  assert.equal(storage['campus2027:2'],'{');
  env.BaseIA.Store.state.user={id:1};env.BaseIA.Campus.render();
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
  for(const [text,asset] of [[shell,'assets/mark.svg'],[campus,'assets/ruta.webp']]){
    assert.ok(text.includes(asset));
    assert.ok(fs.statSync(path.join(root,asset)).size>0);
  }
  assert.equal(fs.readFileSync(path.join(root,'assets/ruta.webp')).toString('ascii',8,12),'WEBP');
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
