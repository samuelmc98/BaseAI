// Exercise only the decision pairs added after IT-025. Minimal DOM, no layout claims.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const index=src('index.html');
const ids=[1,2,3,4,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20,21,22,23];
const expected=['12','01','20','12','10','21','02','10','20','12','01','12','01','20','12','01','21','02','10','21','02','10'];
function fixture(){
  const registry={},db=new Map();
  class Element{
    constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};}
    append(...children){this.children.push(...children);}
    replaceChildren(){this.children=[];}
    setAttribute(name,val){this[name]=val;}
    focus(){this.focused=true;}
    querySelector(){return null;}
  }
  const doc={documentElement:{lang:'es'},createElement:tag=>registry[tag]?new registry[tag]():new Element(tag)};
  const env={document:doc,HTMLElement:Element,customElements:{define:(tag,ctor)=>registry[tag]=ctor},
    MutationObserver:class{constructor(fn){this.fn=fn;}observe(){}disconnect(){}},
    localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)},BaseIA:{}};
  env.window=env;vm.createContext(env);
  for(const name of ['study','decisions'])vm.runInContext(src('js/modules/'+name+'.js'),env);
  function mount(id,user='p'){
    let pair;
    const example=new Element('aside');example.before=(p,solution)=>{pair=p;assert.equal(solution.tag,'details');};
    const root={querySelector:q=>q.includes('aside.worked')?example:null};
    env.BaseIA.Study.pilot(root,user,id);
    pair.connectedCallback();
    return pair;
  }
  return {mount,db,doc,env};
}
function nodes(node){return [node,...node.children.flatMap(nodes)];}
function copy(pair){return nodes(pair).map(n=>n.textContent).join(' ');}
function click(pair,i){
  const buttons=nodes(pair).filter(x=>x.tag==='button'&&x.dataset.restart===undefined);
  assert.equal(buttons.length,3);
  assert.equal(new Set(buttons.map(b=>b.textContent)).size,3);
  const position=pair.orders[pair.answers.length].indexOf(i);
  buttons[position].onclick();
}
test('The new component loads between the study module and campus',()=>{
  const files=[...index.matchAll(/src="js\/modules\/(study|decisions|campus)\.js/g)].map(x=>x[1]);
  assert.deepEqual(files,['study','decisions','campus']);
  assert.match(src('js/modules/campus.js'),/class="reading"[\s\S]*?<aside class="worked">/);
});
for(const [n,id] of ids.entries())test('Decision pair S'+(Math.floor(id/6)+1)+' D'+(id%6+1),()=>{
  const {mount,db,doc}=fixture();
  for(const lang of ['es','en'])for(let a=0;a<3;a++)for(let b=0;b<3;b++){
    doc.documentElement.lang=lang;
    const user=lang+a+b;
    let pair=mount(id,user);
    const l=Number(lang==='en');
    assert.equal(pair.answers.length,0);
    for(const [j,i] of [a,b].entries()){
      const step=pair.item.steps[j];
      assert.equal(step.answer,+expected[n][j]);
      for(const field of [step.prompt,step.reason,step.hint,...step.choices])assert(field[l].trim());
      const correct=i===step.answer;
      click(pair,i);
      if(!correct){
        assert.equal(pair.answers.length,j);
        assert(copy(pair).includes(step.hint[l]));
        assert(!copy(pair).includes(step.reason[l]));
        click(pair,i);
      }
      assert.equal(pair.answers.length,j+1);
      assert(copy(pair).includes(step.reason[l]));
      assert.equal(copy(pair).includes(l?'Expected answer':'Respuesta esperada'),!correct);
      doc.documentElement.lang=l?'es':'en';pair.watch.fn();
      assert(copy(pair).includes(step.reason[1-l]));
      doc.documentElement.lang=lang;
      pair.disconnectedCallback();pair=mount(id,user);
      assert.equal(pair.answers[j],i);
    }
    assert.equal(mount(id,'other').answers.length,0);
    nodes(pair).find(x=>x.dataset.restart!==undefined).onclick();
    assert.equal(mount(id,user).answers.length,0);
  }
  assert([...db.keys()].every(k=>k.endsWith(':pilot-v1:pair-'+id)));
});
test('Malformed history, a corrected second choice and unavailable storage',()=>{
  const {db,mount,env}=fixture();
  db.set('p:pilot-v1:pair-1','[7]');
  const pair=mount(1);
  assert.equal(pair.answers.length,0);
  env.localStorage.setItem=()=>{throw Error('quota');};
  click(pair,0);click(pair,1);
  assert.equal(pair.answers[0],1);
  assert(copy(pair).includes('No se guardó'));
  assert(copy(pair).includes('Bien razonado'));
});
