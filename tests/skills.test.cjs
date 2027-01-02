const test=require('node:test'),assert=require('node:assert/strict');
global.window=global;global.BaseIA={programa:[[0,0,Array(40)]]};
const saved=new Map();global.localStorage={getItem:k=>saved.get(k)??null};
for(const name of ['data/competencias','modules/evidence','modules/semana1-retos','modules/campus-state','modules/study','modules/type-lab','modules/reinforcement','modules/skills','modules/showcase'])require('../js/'+name+'.js');
const {Skills:S,Showcase:D,Evidence:E,Competencias:C,TypeLab:T}=BaseIA;
test('The map indexes 24 available lessons once and keeps future skills unclaimed',()=>{
 const rows=S.collect({done:{0:true},notes:{1:'secret'},retos:{2:'resuelto'},grades:{0:100}},'p',()=>true);
 assert.equal(rows.length,24);assert.equal(new Set(rows.map(r=>r.id)).size,24);
 assert.equal(rows[0].level,1);assert.ok(rows.slice(1).every(r=>!r.level));
 assert.equal(Object.keys(S.names).length,12);
 assert.ok(rows.every(r=>r.skills.every(k=>S.names[k])&&S.projects[r.week]));
 assert.equal(S.collect({},'p',id=>id<6).length,6);
 assert.ok(!JSON.stringify(rows).includes('secret'));
});
test('Staged rubric separates mistakes, assisted work and a fresh unassisted solution',()=>{
 function solve(hint,miss,prev){
  let s=prev?E.restart(14,prev):E.initial(14);
  if(hint)s=E.hint(14,s);
  C.steps(14).forEach((q,i)=>{
    const a=q.fields.map(f=>f.expected??'PRIVATE rationale');
    if(i===0&&miss)a[0]='404';
    s=E.submit(14,s,a);
  });
  return s;
 }
 const get=s=>S.trace({evidence:{14:JSON.stringify(s)}},'p',14);
 const miss=solve(false,true),win=solve(false,false);
 assert.equal(get(miss).level,2);assert.equal(get(solve(true,false)).level,3);assert.equal(get(win).level,4);
 assert.equal(get(solve(false,false,miss)).level,3);
 const latest=get(solve(false,true,win));
 assert.equal(latest.level,4);assert.equal(latest.recent.pass,false);
 assert.ok(!JSON.stringify(latest).includes('PRIVATE'));
});
test('Separate transfer practice stays scoped to the current learner',()=>{
 const answers=[0,1,2].map(j=>{
  const c=T.sample('review',0,j),a={};
  if(j)a.code=c.solution;
  c.inputs.forEach((v,i)=>{a['v'+i]=String(c.expected(v));a['t'+i]=typeof c.expected(v);});return a;
 });
 for(const help of [1,0]){
  saved.set('a:pilot-v1:br015-review',JSON.stringify([{answers,draft:{},help,at:1}]));
  assert.equal(S.trace({},'a',6).level,help?3:4);
  assert.equal(S.trace({},'b',6).level,0);
 }
});
test('Interview simulations contrast one defect with its correction in both languages',()=>{
 for(const en of [true,false])for(const w of [0,1,2,3]){
  const a=D.execute(w,'A',en),b=D.execute(w,'B',en);
  assert.ok(a.some(r=>!r.pass));assert.ok(b.every(r=>r.pass));
  assert.deepEqual(a.map(r=>r.expected),b.map(r=>r.expected));
 }
 assert.equal(D.execute(1,'A')[0].actual,'7');assert.equal(D.execute(1,'B')[0].actual,7);
});
