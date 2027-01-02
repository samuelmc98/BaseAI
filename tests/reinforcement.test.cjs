const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const mem=new Map(),env={BaseIA:{},localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)}};
env.window=env;vm.createContext(env);
for(const file of ['data/competencias','modules/evidence','modules/semana1-retos','modules/study','modules/reinforcement'])
 vm.runInContext(fs.readFileSync('js/'+file+'.js','utf8'),env);
const {Reinforcement:R,Evidence:E,Competencias:C}=env.BaseIA;
function solve(id,wrong=-1,s=E.initial(id)){
 C.steps(id).forEach((q,j)=>{
   const a=q.fields.map(f=>f.expected??'Justificación para revisión humana');
   if(j===wrong)a[0]=a[0]==='0'?'1':'0';
   s=E.submit(id,s,a);assert.ok(s);
 });
 return s;
}
test('Only completed current-format challenges, scoped to visible lessons and profile',()=>{
 const record={evidence:{0:'invalid',6:JSON.stringify(E.initial(6)),7:JSON.stringify(solve(7)),12:JSON.stringify(solve(12)),24:JSON.stringify(solve(24))}};
 const before=JSON.stringify(record);
 R.stamp('a',7,record.evidence[7]);
 const a=R.collect('a',record,id=>id<24);
 assert.equal(a.length,2);assert.equal(a[0].id,12);assert.equal(a[0].due,null);
 assert.ok(a[1].due>Date.now());assert.equal(R.collect('b',record,id=>id===7)[0].due,null);
 assert.equal(JSON.stringify(record),before);assert.doesNotMatch(JSON.stringify([...mem]),/Justificación/);
});
test('Staged rubric identifies the specific phase, recurrences and subsequent recovery',()=>{
 for(let i=0;i<3;i++){
   let s=solve(7,i);s=solve(7,i,E.restart(7,s));
   const scores=R.scores(7,JSON.stringify(s));
   assert.equal(scores[0].phase,i);
   assert.equal(R.plan(7,scores,null,1).level,0);
   s=solve(7,-1,E.restart(7,s));assert.equal(R.plan(7,R.scores(7,JSON.stringify(s)),null,1).level,3);
 }
});
test('1/3/7 days, assisted retries reset interval, unavailable dates never inferred',()=>{
 const win={pass:true,help:false},help={...win,help:true},miss={pass:false,phase:1};
 for(const [list,days] of [[[miss],1],[[win],3],[[win,win],7],[[win,help],1],[[help,win],3]]){
   const date={at:1,count:list.length},due=1+days*86400000;
   assert.equal(R.plan(7,list,date,2).due,due);
   assert.equal(R.plan(7,list,date,due).ready,true);
   assert.equal(R.plan(7,list,date,due-1).ready,false);
   assert.equal(R.plan(7,list,{...date,count:0},2).due,null);
 }
 assert.equal(R.plan(7,[miss,{...miss,phase:2}],null,5).level,1);
});
test('All 24 public lesson indices have an evaluator, empty work is not a failure',()=>{
 for(let id=0;id<24;id++){
   const engine=id<6?env.BaseIA.Semana1Retos:E;
   assert.ok(engine.ids.includes(id));
   assert.equal(R.scores(id,JSON.stringify(engine.initial(id))).length,0);
 }
});
