const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const env={console,BaseIA:{}};env.window=env;vm.createContext(env);
for(const path of ['js/data/competencias.js','js/modules/evidence.js','js/modules/limites.js','js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/data/lecturas.js','js/data/practicas.js','js/modules/campus-state.js'])vm.runInContext(fs.readFileSync(path,'utf8'),env);
const {Competencias:C,Evidence:E,CampusState:S}=env.BaseIA;
function solve(id,list,s=E.initial()){for(const a of list){s=E.submit(id,s,a);assert.ok(s,'respuesta válida '+id+' '+JSON.stringify(a));}return s;}
function sample(id){return C.steps(id).map(q=>q.fields.map(f=>f.expected??'Justificación del alumno para revisión humana'));}
test('48 lessons with distinct measurable outcomes and 120-minute plan; 37 new staged cases outside S1 and one supplemental transfer case; 40 weekly questions',()=>{
 assert.equal(C.rows.length,48);assert.equal(C.ids.length,38);assert.equal(E.ids.length,45);
 assert.equal(new Set(C.rows.map(r=>r.goal)).size,48);
 for(let w=0;w<8;w++){
   const detail=env.BaseIA.enero[w]||env.BaseIA.guias[w].detail;assert.equal(detail.quiz.length,5);
   for(const q of detail.quiz){assert.equal(q[1].length,3);assert.equal(new Set(q[1]).size,3);assert.ok(q[2]>=0&&q[2]<3&&q[3]);}
   for(let d=0;d<6;d++){const u=detail.lessons[d];assert.ok(u.academic.goal&&u.academic.recall&&u.academic.artifact);assert.equal(u.academic.rubric.length,3);assert.equal(u.timePlan.reduce((n,x)=>n+parseInt(x),0),120);assert.ok(u.tasks.length>=3);}
 }
});
for(const id of C.ids.filter(id=>id>=6))test('New case '+id+' · prediction, observed, transfer, wrong answer, assistance, persistence',()=>{
 const steps=C.steps(id),answers=sample(id);
 assert.equal(steps.length,3);assert.ok(steps[0].body.includes('antes de observar'));assert.ok(!steps[0].body.includes(steps[1].body));
 assert.equal(steps[2].fields.at(-1).kind,'textarea');
 const first=E.initial();assert.equal(E.grade(id,first.current),null);
 assert.equal(E.submit(id,first,[]),null);
 const solved=solve(id,answers),g=E.grade(id,solved.current);
 assert.equal(g.pass,true);assert.equal(g.score,g.max);assert.ok(g.max>=4);
 assert.match(E.status(id,JSON.stringify(solved)),/justificación pendiente/);
 assert.ok(E.dossier(id,JSON.stringify(solved)).includes('Justificación del alumno'));
 const legacy=S.empty();legacy.done[id]=true;legacy.notes[id]='apunte anterior';legacy.retos[id]='resuelto';legacy.grades[Math.floor(id/6)]=80;
 legacy.evidence[id]=JSON.stringify(solved);const cleaned=S.clean(legacy);
 assert.equal(cleaned.evidence[id],legacy.evidence[id]);assert.equal(cleaned.done[id],true);assert.equal(cleaned.notes[id],'apunte anterior');assert.equal(S.stats(cleaned).xp,S.stats(legacy).xp);
 // Every graded field matters, open text is recorded but not scored.
 for(let i=0;i<steps.length;i++)for(let j=0;j<steps[i].fields.length;j++){
  const f=steps[i].fields[j];if(f.expected===undefined)continue;
  const wrong=JSON.parse(JSON.stringify(answers));
  wrong[i][j]=f.options?String((Number(f.expected)+1)%f.options.length):String(Number(f.expected)+1);
  assert.equal(E.grade(id,solve(id,wrong).current).pass,false);
 }
 const assisted=solve(id,answers,E.hint(id,E.initial()));assert.match(E.status(id,JSON.stringify(assisted)),/ayuda/);
 const retry=solve(id,answers,E.restart(id,assisted));assert.match(E.status(id,JSON.stringify(retry)),/repetición/);
 assert.equal(retry.history.length,1);assert.equal(E.grade(id,retry.history[0]).assisted,true);
 const bogus=JSON.parse(JSON.stringify(solved));bogus.current.pass=true;assert.equal(E.decode(id,JSON.stringify(bogus)),null);
});
test('Five real JavaScript inputs per lesson detect constants and preserve original examples',()=>{
 for(const [initial,values,expected,body] of env.BaseIA.Practicas.snippets){
   assert.equal(values.length,5);assert.equal(expected.length,5);
   const broken=vm.runInNewContext(initial+';valida');const fixed=vm.runInNewContext('function valida(x){'+body+'};valida');
   assert.ok(values.some((v,i)=>broken(v)!==expected[i]));
   assert.ok(expected.some(x=>x!==expected[0]));
   values.forEach((v,i)=>assert.equal(fixed(v),expected[i]));
 }
});

test('Public controls resist picking by text length in both languages',()=>{
 for(const path of [...fs.readFileSync('index.html','utf8').matchAll(/src="(js\/[^"?]+\.js)/g)].map(m=>m[1]).filter(x=>x.startsWith('js/data/i18n')||x.endsWith('review-en.js')||x.endsWith('catalog-en.js')))vm.runInContext(fs.readFileSync(path,'utf8'),env);
 const B=env.BaseIA;
 for(const [w,{quiz}] of B.enero.slice(0,4).entries()){
   for(const render of [s=>s,s=>B.ReviewEN(s)??B.English.find(s)??B.CatalogEN.find(s)??s]){
     for(const choose of [Math.min,Math.max]){
       const picks=quiz.map(([,options])=>{
         const lengths=options.map(s=>render(s).length);
         return lengths.indexOf(choose(...lengths));
       });
       assert.ok(S.score(S.empty(),w,quiz,picks).grade<S.PASS,'length cue in week '+(w+1));
     }
   }
   assert.equal(S.score(S.empty(),w,quiz,quiz.map(q=>q[2])).grade,100);
 }
});
test('Static campus restricts scripts, connections and optional integrations',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/data-campus-mode="static"/);
 assert.match(html,/script-src 'self';/);
 assert.match(html,/connect-src 'none'/);
 assert.doesNotMatch(html,/\son\w+=|modules\/(auth|tutor)\.js/i);
});

test('IT025: six presentation orders keep canonical identities for all public questions',()=>{
 vm.runInContext(fs.readFileSync('js/modules/study.js','utf8'),env);
 const study=env.BaseIA.Study;
 const orders=[];
 for(let a=0;a<3;a++)for(let b=0;b<2;b++){
   const choices=[(a+.5)/3,(b+.5)/2];
   orders.push(study.order(3,()=>choices.shift()));
 }
 assert.equal(new Set(orders.map(a=>a.join())).size,6);
 for(let w=0;w<4;w++){
   const quiz=env.BaseIA.enero[w].quiz;
   for(const ord of orders){
     const picks=quiz.map(q=>ord[ord.findIndex(id=>q[1][id]===q[1][q[2]])]);
     assert.equal(S.score(S.empty(),w,quiz,picks).grade,100);
   }
   const draft=study.attempt('test',quiz,0,null);
   draft.answers[0]=0;draft.at=1;
   assert.equal(study.attempt('test',quiz,0,draft),draft);
   assert.notEqual(study.attempt('test',quiz,1,draft),draft);
   draft.orders[1]=[0,0,2];
   assert.notEqual(study.attempt('test',quiz,0,draft),draft);
 }
 assert.equal(new Set(env.BaseIA.enero[1].lessons.map(l=>l.example)).size,6);
});
