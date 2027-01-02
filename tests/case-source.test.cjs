const test=require('node:test'),assert=require('node:assert/strict');
global.window=global;global.BaseIA={};
const db=new Map();global.localStorage={getItem:k=>db.get(k)??null};
for(const name of ['data/competencias','modules/evidence','modules/semana1-retos','modules/study','modules/type-lab','modules/showcase','modules/portfolio','modules/case-source'])require('../js/'+name+'.js');
const {Evidence:E,Competencias:C,TypeLab:T,Semana1Retos:G,CaseSource:S,Portfolio:P}=BaseIA;
const all=()=>true;
function solve(id,{hint=false,wrong=false,s=E.initial(id)}={}){
 if(hint)s=E.hint(id,s);
 C.steps(id).forEach((q,i)=>{
  const a=q.fields.map(f=>f.expected??'PRIVATE rationale');
  if(wrong&&i===0)a[1]='400';
  s=E.submit(id,s,a);assert.ok(s);
 });
 return s;
}
const record=(id,s)=>({evidence:{[id]:JSON.stringify(s)},notes:{[id]:'PRIVATE notes'}});
test('No hidden, incomplete or malformed practice becomes evidence',()=>{
 for(const r of [{},record(14,E.initial(14)),record(14,{pass:true}),record(14,E.submit(14,E.initial(14),['400','409','201']))])
  assert.equal(S.collect(2,'p',r,all).length,0);
 assert.equal(S.collect(2,'p',record(14,solve(14)),()=>false).length,0);
});
test('Andén preserves wrong predictions and assisted work, even after a new draft',()=>{
 const first=solve(14,{wrong:true,hint:true}),second=solve(14,{s:E.restart(14,first)});
 const r=record(14,E.restart(14,second)),before=JSON.stringify(r);
 const [a,b]=S.collect(2,'p',r,all);
 assert.match(a.answers,/HTTP 400/);assert.match(a.meta,/Para repasar · Con ayuda/);
 assert.match(b.answers,/HTTP 409/);assert.match(b.answers,/integridad · Falla/);
 assert.match(b.meta,/Intento 2 · Reto superado · Sin pistas/);
 assert.equal(b.values.length,5);assert.match(b.values[4],/GET plazas=2/);
 for(const en of [true,false]){
  const item=S.collect(2,'p',r,all,en)[1],trace=S.report(item,en);
  assert.match(trace[3],/POST × 4.*409 · GET 3.*409 · GET 2/);
  assert.match(trace[4],/POST × 2.*201 · GET 1.*201 · GET 1/);
  const fields={week:2,values:[...item.values,'test','decision','retest'],results:[]};
  const plain=P.output([fields],en),full=P.output([{...fields,trace}],en);
  for(const k of ['md','html']){
    assert.ok(full[k].includes(item.meta)&&!plain[k].includes(item.meta));
    assert.doesNotMatch(full[k],/PRIVATE|undefined|HTTP 400/);
  }
 }
 assert.equal(before,JSON.stringify(r));
});
test('Gimnasio uses the actual threshold and correct answer indices for all four variants',()=>{
 for(const v of G.d1Variants){
  const s=G.initial(0,v.key),a=s.current;
  a.preds=G.d1Scenarios(v).map(x=>x.key);a.obs=G.d1Observations(v).map(x=>x.key);
  a.finished=true;a.riskNotes=['PRIVATE','PRIVATE','PRIVATE'];
  const item=S.collect(0,'p',record(0,s),all)[0];
  assert.ok(item);assert.match(item.answers,/Cancelada.*\n.*Defecto/);
  assert.equal(item.replay()[0][0],v.cancelH*60+' min');
  assert.doesNotMatch(S.report(item).join(' '),/PRIVATE/);
 }
});
test('JavaScript runs saved expressions, not the solution, including alternate order',()=>{
 const runs=[0,1].map(i=>({draft:{},at:100,help:0,answers:[0,1,2].map(j=>{
   const c=T.sample('review',i,j),a={};if(j)a.code=c.solution;
   c.inputs.forEach((v,k)=>{a['v'+k]=String(c.expected(v));a['t'+k]=typeof c.expected(v);});return a;
 })}));
 runs[0].answers[1].code='x+4';db.set('p:pilot-v1:br015-review',JSON.stringify(runs));
 const [a,b]=S.collect(1,'p',{},all);
 assert.match(a.answers,/x\+4/);assert.match(a.meta,/Para repasar/);
 assert.match(a.replay()[1][2],/074/);assert.equal(b.replay()[1][1],b.replay()[1][2]);
 assert.equal(S.collect(1,'other',{},all).length,0);
});
test('Faro shows observed regression and selected recommendation, excluding private text',()=>{
 const r=record(22,solve(22));
 for(const en of [false,true]){
  const a=S.collect(3,'p',r,all,en)[0];
  assert.match(a.answers,/Q2/);assert.match(a.answers,/bloquear|block/);
  assert.equal(a.replay().filter(x=>!x[3]).length,1);
  assert.doesNotMatch(S.report(a,en).join(' '),/PRIVATE|undefined/);
 }
});
require('../js/modules/peer-review.js');
test('Review worksheet contains two reviewed fields, six distinct criteria and a new challenge',()=>{
 for(const en of [true,false]){
  const sheets=[0,1,2,3].map(w=>BaseIA.PeerReview.sheet(w,'fixture v1','one\n# two',en));
  assert.equal(new Set(sheets.map(s=>s.split('____')[0].slice(-245))).size,4);
  for(const s of sheets){
   assert.match(s,/fixture v1/);assert.match(s,/    # two/);
   assert.equal(s.match(/____ \/ 2/g).length,6);
   assert.ok(s.includes(en?'Not reproduced':'No reproducido'));
  }
 }
});
