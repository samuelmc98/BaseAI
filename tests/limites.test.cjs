const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const env=vm.createContext({});env.window=env;
vm.runInContext(fs.readFileSync('js/modules/limites.js','utf8'),env);
const L=env.BaseIA.Limites;
const correct={pred:[[0,0],[1,1],[1,1],[1,2],[1,2],[0,0]],verdict:[1,1,0,1,1,0],causes:[0,1]};
test('BR-010 uses exact weights and critical gates',()=>{
 const g=L.grade(correct);assert.equal(g.units,60);assert.equal(g.pass,true);
 for(const i of [0,1,5]){
  const a=structuredClone(correct);a.pred[i][0]^=1;assert.equal(L.grade(a).pass,false);
 }
 for(const i of [2,5]){
  const a=structuredClone(correct);a.verdict[i]=1;assert.equal(L.grade(a).pass,false);
 }
 for(const i of [0,1]){
  const a=structuredClone(correct);a.causes[i]=2;assert.equal(L.grade(a).pass,false);
 }
 const a=structuredClone(correct);a.pred[2][1]=2;a.pred[3][0]=0;a.pred[4][1]=1;a.verdict[1]=0;
 assert.equal(L.grade(a).units,49);assert.equal(L.grade(a).pass,true);
 a.verdict[0]=0;assert.equal(L.grade(a).units,47);assert.equal(L.grade(a).pass,false);
});
test('BR-010 locks predictions and preserves first attempt on restart',()=>{
 let s=L.initial();
 for(const x of correct.pred)s=L.step(s,x);
 assert.equal(s.pred.length,6);
 for(const x of correct.verdict)s=L.step(s,[x]);
 s=L.step(s,[2]);s=L.step(s,[1]);
 assert.equal(s.attempts,1);assert.equal(L.grade(s.first).pass,false);
 s=L.restart(s);
 for(const x of correct.pred)s=L.step(s,x);
 for(const x of correct.verdict)s=L.step(s,[x]);
 for(const x of correct.causes)s=L.step(s,[x]);
 assert.equal(s.attempts,2);assert.equal(L.grade(s.first).pass,false);assert.equal(L.grade(s.last).pass,true);
 assert.equal(L.step(s,[0]),null);
 assert.ok(L.decode(JSON.stringify(s)));
});
test('BR-010 rejects malformed and out-of-order saved records',()=>{
 assert.equal(L.decode('malformed'),null);assert.equal(L.decode(JSON.stringify({...L.initial(),verdict:[1]})),null);
 assert.equal(L.decode(JSON.stringify({...L.initial(),pred:[[2,1]]})),null);
 assert.equal(L.decode(JSON.stringify({...L.initial(),attempts:1})),null);
 assert.equal(L.decode(JSON.stringify({...L.initial(),pred:[[0,-1]]})),null);
});
