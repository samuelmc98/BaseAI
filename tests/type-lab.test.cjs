const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const env={};env.window=env;vm.createContext(env);
for(const f of ['js/modules/evidence.js','js/modules/type-lab.js'])vm.runInContext(read(f),env);
const T=env.BaseIA.TypeLab;
function correct(mode,i,j){
 const c=T.sample(mode,i,j),a={};
 if(j)a.code=c.solution;
 c.inputs.forEach((v,k)=>{a['v'+k]=String(c.expected(v));a['t'+k]=typeof c.expected(v);});
 return a;
}
const attempt=(i,help=0)=>({at:2000,answers:[0,1,2].map(j=>correct('review',i,j)),draft:{},help});
test('Worker compares five exact results and identifies disguised text',()=>{
 const script=read('labs/runner.html').match(/<script>([\s\S]*?)<\/script>/)[1];
 let output;
 const worker=vm.runInNewContext(script+'\nworkerCode',{window:{addEventListener(){}}});
 const self={postMessage:s=>output=s};vm.runInNewContext(worker,{self});
 const cases=['12','0','7.5','24','003'].map(value=>({value,expected:Number(value)+5}));
 for(const typed of [false,true]){
  const source='function valida(x){return '+(typed?'String(Number(x)+5)':'Number(x)+5')+'}';
  self.onmessage({data:{typed:true,source,cases}});
  assert.equal(output.split('\n').length,12);
  assert.equal((output.match(typed?/FALLA · Caso/g:/PASA · Caso/g)||[]).length,5);
  if(typed){assert.match(output,/Primer fallo · Caso 1/);assert.match(output,/17 number ≠ "17" string/);}
  assert.match(output,/x="003"/);
 }
});
test('Order tray: before, correction and decimal transfer',()=>{
 const r=[0,1,2].map(j=>T.assess('tray',0,j,correct('tray',0,j)));
 assert.deepEqual(Array.from(r[0].rows,x=>x.got.value),['7','13']);
 assert.deepEqual(Array.from(r[1].rows,x=>x.got.value),[7,13]);
 assert.equal(r[2].rows[0].got.value,5.5);
});
test('Two contracts and original predictions are independent from old shipping evidence',()=>{
 const r=attempt(0);
 assert.deepEqual([r.answers[0].v0,r.answers[0].v1,r.answers[1].v0,r.answers[1].v1,r.answers[2].v0,r.answers[2].v1],['074','144','11','18','0007','0014']);
 assert.equal(T.result('review',0,r).independent,true);
 for(const help of [1,2,3])assert.equal(T.result('review',0,attempt(0,help)).independent,false);
 for(const [key,value] of [['code','"00"+Number(x)'],['t0','number'],['v1','14'],['code','"0007"'],['code','alert(1)']]){
  const a=attempt(0);a.answers[2][key]=value;
  assert.equal(T.result('review',0,a).independent,false);
 }
});
test('All 30 retries change rules, reject the old formula, preserve previous attempts',()=>{
 const runs=[];
 for(let i=0;i<30;i++){
  const a=attempt(i);
  assert.equal(T.result('review',i,a).independent,true);
  for(const j of [1,2]){
   assert.equal(T.sample('review',i,j).label,Boolean(i%2)===(j===1));
   assert(!T.assess('review',i,j,{...a.answers[j],code:'Number(x)+5'}).pass);
  }
  runs.push(a);
 }
 assert(T.valid(runs));assert(!T.valid([...runs,runs[0]]));assert(!T.valid([null]));
});
test('Adaptive review distinguishes assisted work and consecutive independent passes',()=>{
 const runs=[attempt(0,1)];assert.equal(T.schedule(runs).days,1);
 runs.push(attempt(1));assert.equal(T.schedule(runs).days,3);
 runs.push(attempt(2));assert.equal(T.schedule(runs).days,7);
 const wrong=attempt(3);wrong.answers[1].code='"03"+Number(x)';runs.push(wrong);
 assert.equal(T.schedule(runs).reason,'zeros');assert.equal(T.schedule(runs).days,1);
});
