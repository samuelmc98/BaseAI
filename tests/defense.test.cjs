const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const env={BaseIA:{}};env.window=env;vm.createContext(env);
vm.runInContext(fs.readFileSync('js/modules/defense.js','utf8'),env);
const {assess}=env.BaseIA.Defense;
const decisions=JSON.parse(fs.readFileSync('js/modules/campus.js','utf8').split('const decisions=')[1].split('];')[0]+']');
for(const id of [3,7,14,16,22,23])test('Two decisions must be supported independently, lesson '+id,()=>{
 const [,choices,key]=decisions[id];let accepted=0;
 for(let i=0;i<choices.length;i++)for(let n=0;n<32;n++){
   const values=[i,...Array.from({length:5},(_,k)=>(n>>k)&1)];
   const result=assess(id,key,values);
   assert.equal(result.manual,i===2);
   assert.equal(result.supported,(n&7)===0);
   assert.equal(result.transfer,(n&24)===0);
   assert.equal(result.coherent,i===key&&n===0);
   if(result.coherent)accepted++;
 }
 assert.equal(accepted,1);
 for(const a of [[],[key,0,0,0,0],[key,0,0,0,0,2],[key,0,0,0,0,null],new Array(6)])assert.equal(assess(id,key,a),null);
});
