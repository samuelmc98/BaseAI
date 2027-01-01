const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const pages=['index.html','labs/index.html','labs/reservas-review.html'];
function setup(page='index.html',saved='es',fail=''){
 const html=read(page), src=file=>path.normalize(path.join(path.dirname(page),file.split('?')[0]));
 const manifest=[...html.matchAll(/<script data-src="([^"]+)"/g)].map(m=>({dataset:{src:m[1]}}));
 assert.equal(manifest.length,18);
 assert.match(html,/<template id="english-assets">/);
 assert.match(html,/<script data-language-boot src=/);
 assert.doesNotMatch(html,/<script[^>]*\ssrc="[^"]*(?:i18n|review-en|catalog-en)/);
 const requests=[],init=[],timers=new Map(),storage=new Map([['baseai:language',saved],['campus2027:local','private']]);
 const toggle={setAttribute(){},removeAttribute(){},addEventListener(_,callback){this.click=callback;}};
 const status={},root={dataset:{},lang:'es'};
 const text={data:'Aprende QA e inteligencia artificial',isConnected:true,
  parentElement:{isConnected:true,closest:()=>null,matches:()=>false,getClientRects:()=>[1]}};
 const elements={'language-toggle':toggle,'language-status':status,'english-assets':{content:{querySelectorAll:()=>manifest}}};
 const doc={documentElement:root,currentScript:{hasAttribute:()=>true},title:'Base AI Study · QA e inteligencia artificial',body:{},
  addEventListener:(name,cb)=>{if(name==='DOMContentLoaded')init.push(cb);},
  head:{append:script=>{
   assert.equal(script.async,false);
   const file=src(script.src);
   assert.match(file,/^js\/(data|modules)\//);
   requests.push(file);
   queueMicrotask(()=>{
    if(fail&&file.includes(fail)){fail='';script.onerror();return;}
    run(file);script.onload();
   });
  }},
  createElement:()=>({remove(){}}),querySelectorAll:()=>[],getElementById:key=>elements[key],
  createTreeWalker(){let once=true;return {nextNode(){if(once){once=false;this.currentNode=text;return true;}return false;}};}
 };
 const env={document:doc,NodeFilter:{SHOW_TEXT:4},MutationObserver:class{observe(){}},addEventListener(){},
  setTimeout(fn,ms){timers.set(ms,fn);return ms;},clearTimeout(ms){timers.delete(ms);},
  localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},queueMicrotask};
 env.window=env;vm.createContext(env);
 function run(file){vm.runInContext(read(file),env,{filename:file});}
 run('js/modules/theme.js');
 assert.equal(!!root.dataset.loadingEnglish,saved==='en');
 run('js/modules/language.js');
 for(const cb of init)cb();
 return {root,requests,status,storage,toggle,text,B:env.BaseIA,run,timers};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));
for(const page of pages){
 test(page+' · ES skips English, first switch builds once, ES restores text',async()=>{
  const {root,requests,toggle,text,B,storage}=setup(page);
  assert.equal(requests.length,0);
  assert.equal(B.CatalogEN,undefined);
  await toggle.click();
  assert.equal(root.lang,'en');
  assert.equal(text.data,'Learn QA and artificial intelligence');
  assert.equal(new Set(requests).size,18);
  assert.equal(requests.at(-1),'js/modules/catalog-en.js');
  assert(B.CatalogEN.size>6000);
  await toggle.click();assert.equal(root.lang,'es');
  assert.equal(text.data,'Aprende QA e inteligencia artificial');
  await toggle.click();assert.equal(requests.length,18);
  assert.equal(storage.get('campus2027:local'),'private');
 });
 test(page+' · saved English waits for the full index',async()=>{
  const {root,requests,text}=setup(page,'en');
  assert(root.dataset.loadingEnglish);
  await settle();
  assert.equal(requests.length,18);
  assert.equal(root.dataset.loadingEnglish,undefined);
  assert.equal(root.lang,'en');
  assert.equal(text.data,'Learn QA and artificial intelligence');
 });
}
test('A failed chunk leaves Spanish usable and retry loads only missing assets',async()=>{
 const {root,requests,status,toggle,B}=setup('index.html','en','en-08.js');
 await settle();
 assert.equal(root.lang,'es');assert.equal(root.dataset.loadingEnglish,undefined);
 assert.match(status.textContent,/retry/);assert.equal(B.CatalogEN,undefined);
 await toggle.click();
 assert.equal(root.lang,'en');assert.equal(requests.length,19);
 assert.equal(B.PretranslatedEN.length,7210);
});
test('Cancel in-flight switch, ignore late completion, reuse downloads',async()=>{
 const {toggle,root,storage,requests}=setup();
 const first=toggle.click();await toggle.click();await first;
 assert.equal(root.lang,'es');assert.equal(storage.get('baseai:language'),'es');
 await toggle.click();assert.equal(root.lang,'en');assert.equal(requests.length,18);
});
test('Timeout releases the returning visitor even if a request is late',async()=>{
 const {timers,root,status,toggle}=setup('index.html','en');
 timers.get(8000)();await settle();
 assert.equal(root.lang,'es');assert.match(status.textContent,/retry/);
 assert.equal(root.dataset.loadingEnglish,undefined);
 await toggle.click();assert.equal(root.lang,'en');
});
test('English worksheet headings survive Spanish-only visits without accepting blank fields',async()=>{
 const {run,B,requests,toggle}=setup();
 for(const f of ['data/competencias','data/campus','data/campus-enero','data/campus-guias','data/lecturas','data/practicas','modules/campus-state'])run('js/'+f+'.js');
 const originals=new Map();
 for(let w=1;w<4;w++)for(const [d,unit] of B.enero[w].lessons.entries()){
  const names=unit.worksheet.map(x=>{const y=B.Language.english(x);originals.set(x,y);return y;});
  const sheet=names.map(y=>y+': evidence').join('\n');
  assert(B.CampusState.noteReady(sheet,w,d,'template'));
  assert(!B.CampusState.noteReady(sheet.replace(': evidence',': …'),w,d,'template'));
 }
 assert.equal(requests.length,0);
 await toggle.click();
 for(const [key,value] of originals)assert.equal(B.Language.english(key),value);
});
test('The three pages resolve to identical English cache keys',()=>{
 const keys=page=>[...read(page).matchAll(/data-src="([^"]+)"/g)].map(m=>new URL(m[1],new URL(page,'https://qa.github.io/BaseAI/')).href);
 for(const page of pages.slice(1))assert.deepEqual(keys(page),keys(pages[0]));
});
