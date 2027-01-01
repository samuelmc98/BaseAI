const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
// DOM contract only. Actual motion, layout and focus rendering require browser QA.
function create(fail=false){
  let requests=0,Trace,notify,current;
  class El{
    constructor(){this.dataset={};this.attributes={};this.nodes={};}
    setAttribute(k,v){this.attributes[k]=v;}
    removeAttribute(k){delete this.attributes[k];}
    remove(){}
    focus(){this.focused=true;}
    querySelector(k){return this.nodes[k]??=new El();}
    querySelectorAll(k){return Array.from({length:k==='li'?3:2},(_,i)=>this.querySelector(k+i));}
  }
  const doc={documentElement:{lang:'es'},createElement:()=>new El(),querySelectorAll:()=>[current],
    head:{append(script){
      requests++;
      if(fail){fail=false;script.onerror();return;}
      vm.runInContext(read(script.src.split('?')[0]),ctx);script.onload();
    }}};
  const ctx=vm.createContext({BaseIA:{},document:doc,HTMLElement:El,
    customElements:{define(name,c){assert.equal(name,'study-trace');Trace=c;}},
    MutationObserver:class {constructor(fn){notify=fn;}observe(){}}
  });
  ctx.window=ctx;
  vm.runInContext(read('js/modules/visuals.js'),ctx);
  function trace(id){
    current=new Trace();current.dataset.lesson=String(id);current.connectedCallback();
    return current;
  }
  function change(lang){doc.documentElement.lang=lang;notify();current.attributeChangedCallback();}
  return {trace,change,requests:()=>requests,visuals:ctx.BaseIA.Visuals};
}
test('Four distinct local illustrations and four marks; no requests on initial render',()=>{
  const {trace,visuals,requests}=create();
  for(const name of ['badge','scene']){
    const images=[0,1,2,3].map(w=>visuals[name](w));
    assert.equal(new Set(images).size,4);
    for(const art of images){
      assert.match(art,/aria-hidden="true"/);
      assert.doesNotMatch(art,/<script|href=|<image|<foreignObject/);
    }
  }
  for(let i=0;i<24;i++)assert.match(trace(i).innerHTML,/trace-motion/);
  assert.equal(requests(),0);
});
test('24 bilingual walkthroughs preserve step, reveal only past values, replay and step back',async()=>{
  const {trace,change,requests}=create();
  const titles=new Set();
  for(let id=0;id<24;id++){
    const t=trace(id);
    t.panel.open=true;await t.panel.ontoggle();
    assert.equal(t.main.hidden,false);titles.add(t.steps.title[0]);
    for(let i=0;i<3;i++){
      for(const [lang,idx] of [['es',0],['en',1]]){
        change(lang);
        assert.equal(t.pos,i);
        assert.equal(t.prev.disabled,i===0);
        assert.equal(t.cells.filter(el=>el.attributes['aria-current']==='step').length,1);
        assert.equal(t.cells[i].attributes['aria-current'],'step');
        const text=t.querySelector('.trace-content p').textContent;
        assert.ok(t.steps.notes[i][idx].length>12&&text.includes(t.steps.notes[i][idx]));
        assert.equal(t.querySelector('strong').textContent,t.steps.title[idx]);
        for(let j=0;j<3;j++)assert.equal(t.cells[j].textContent,j<=i?t.steps.values[j][idx]:'…');
      }
      if(i!==2)t.next.onclick();
    }
    t.prev.onclick();assert.equal(t.pos,1);
    t.prev.onclick();assert(t.next.focused);
    t.next.onclick();t.next.onclick();assert.equal(t.next.textContent,'Replay');
    t.next.onclick();assert.equal(t.pos,0);
  }
  assert.equal(titles.size,24);assert.equal(requests(),1);
});
test('Failed load can be retried by reopening the example',async()=>{
  const {trace,requests}=create(true);
  const t=trace(14);t.panel.open=true;
  await t.panel.ontoggle();assert.match(t.notice.textContent,/reintentar/);
  t.panel.open=false;await t.panel.ontoggle();t.panel.open=true;await t.panel.ontoggle();
  assert.equal(t.steps.values[1][0],'POST · 400');assert.equal(requests(),2);
});
test('Motion only in the opt-in media block; walkthrough is outside the assessed form',()=>{
  const css=read('css/start.css').split('/* Weekly artwork')[1];
  const [base,motion]=css.split('@media(prefers-reduced-motion:no-preference)');
  assert.doesNotMatch(base,/transition:|animation:/);
  assert.match(motion,/transition:transform/);
  assert.doesNotMatch(motion,/infinite/);
  assert.match(read('js/modules/campus.js'),/<section data-pane="lab" hidden>\s+\$\{id<24&&BaseIA.Visuals\?'<study-trace data-no-translate/);
  assert.doesNotMatch(read('js/modules/visuals.js'),/localStorage|data-action|record\./);
});
