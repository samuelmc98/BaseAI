const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
function tab(storage){
  let click,html;
  const error={};
  const panel={focus(){},scrollIntoView(){},querySelector:()=>error,
    get dataset(){return {progress:html.match(/data-progress="([01]*)"/)[1]};},
    set outerHTML(value){html=value;}
  };
  const root={addEventListener(k,f){if(k==='click')click=f;},
    querySelector:k=>k==='[data-audit]'?panel:k==='[data-notes]'?{}:null,
    set innerHTML(value){html=value;}
  };
  const env={document:{getElementById:()=>root},BaseIA:{Store:{state:{}}},
    localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v}};
  env.window=env;
  vm.createContext(env);
  for(const file of ['data/campus','data/campus-enero','data/campus-guias','data/lecturas','data/practicas','modules/taller','modules/campus-state','modules/campus']){
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/'+file+'.js'),'utf8'),env);
  }
  env.BaseIA.Campus.render();
  const act=action=>click({target:{closest:()=>({dataset:{action}})}});
  act('view:plan');
  return {act,error,read:()=>html};
}
test('A stale answer cannot score an unseen case or undo another tab',()=>{
  const storage={},a=tab(storage),b=tab(storage);
  a.act('audit:changed'); b.act('audit:changed');
  assert.match(b.read(),/1 de 6 resueltos/);
  assert.match(b.error.textContent,/No se registró/);
  b.act('audit:same');
  assert.match(b.read(),/2 aciertos/);
  a.act('audit:reset');
  assert.match(a.read(),/2 de 6 resueltos/);
  assert.match(tab(storage).read(),/2 aciertos/);
});
test('HTTP 400 pass threshold, explanations and progress after reload',()=>{
 for(const expected of [4,5,6]){
  const storage={};let t=tab(storage);
  for(let i=0;i<6;i++){
   t.act('audit:'+([0,2,5].includes(i)===(i<expected)?'changed':'same'));
   if(i===2)t=tab(storage);
  }
  assert.ok(t.read().includes(expected+' aciertos'));
  assert.equal(t.read().includes('Práctica superada'),expected>=5);
  assert.equal((t.read().match(/ · (Correcto|Revisa)/g)||[]).length,6);
 }
});
