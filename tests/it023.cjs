const assert=require('node:assert/strict');
global.window=global;global.BaseIA={};
require('../js/modules/semana1-retos.js');
for(const choice of [0,1,2,3,null]){
 const r=BaseIA.Semana1Retos.gradeAttempt(4,{finished:true,warmup:['29,99','30','30,01'],claims:[0,0,1,2,choice,1],bugReproduced:true,bugPick:0,variant:0,promptOracle:'oracle',promptEvidence:'evidence',promptBlocked:'blocked'});
 assert.equal(r.pass,[1,3].includes(choice));assert.equal(r.score,r.pass?8:7)
}
global.HTMLElement=class{nodes={};querySelector(k){return this.nodes[k]??={}}};
global.document={documentElement:{}};
global.customElements={get(){},define(k,c){global.Widget=c}};
eval(require('fs').readFileSync('js/modules/campus.js','utf8').split('// IT-023. Formative only.')[1].replace(/^.*\n/,''));
for(let n=4;n<=9;n++)for(let day=0;day<6;day++){
 const c=new Widget();c.dataset={day};c.seats=n;
 for(let lang of ['es','en']){
 document.documentElement.lang=lang;c.answer=undefined;c.paint();
 const status=()=>c.nodes['[role=status]'].textContent;
 assert.equal(status(),'');
 for(const v of ['', 'bad','99',String([n-2,2,n,1,1,3][day])]){
 c.nodes.input.value=v;c.nodes.button.onclick();
 if(!v||v==='bad')assert.match(status(),/entero|whole/);else if(v==='99')assert.match(status(),/esperado|Expected/);
 }
 c.nodes.input.value=String([n-2,2,n,400,1,3][day]);c.nodes.button.onclick();assert.match(status(),/correcta|Correct/);
 c.nodes.input.oninput();assert.equal(status(),'');
 }}
console.log('5 grading cases + 72 component scenarios OK')
