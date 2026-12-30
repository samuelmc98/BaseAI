/* IT-016 · bilingual display layer; no translation is written to academic state.
 * Reviewed local strings are instant. Uncatalogued academic prose is translated
 * on-device. Never attach a remote page-translation script to the document. */
window.BaseIA = window.BaseIA || {};
BaseIA.Language = (() => {
 'use strict';
 const scriptUrl=document.currentScript?.src||new URL('js/modules/language.js',document.baseURI);
 const KEY='baseai:language', attrs=['aria-label','title','placeholder','alt'];
 const skip='[translate="no"],[data-no-translate],script,style,noscript,svg,code,pre,textarea,[contenteditable="true"],[data-own],.s1-phase-review dd';
 let lang='es', observer, toggle, status, timer, epoch=0, busy=false, failed=false, engine=null, worker=null, requestId=0;
 const originals=new WeakMap(), originalAttrs=new WeakMap(), cache=new Map(), changed=new Set(), changedAttrs=new Set(), queued=new Map();
 let sourceTitle='';
 const fullText=text=>String(text??'').trim().replace(/\s+/gu,' ');
 const irrelevant=text=>!/[\p{L}]/u.test(text)||/^(?:https?:\/\/|[\w.-]+\.(?:js|py|json|html|md)$)/iu.test(text)||/^(?:[A-Z]{1,5}|[A-Z]?\d+|[\d.]+\s*(?:XP|min|€|%))$/u.test(text);
 function msg(text) {
  if(!status)return;
  if(status.textContent!==text)status.textContent=text;if(status.hidden!==!text)status.hidden=!text;
 }
 function currentMode(){
  const pressed=lang==='en';
  document.documentElement.lang=lang;
  toggle?.setAttribute('aria-pressed',String(pressed));
  toggle?.setAttribute('aria-label',pressed?'Switch language to Spanish':'Cambiar idioma a inglés');
  document.title=pressed?'Base AI Study — QA & AI 2027':sourceTitle;
 }
 function sourceText(el){
  if(!el)return '';
  if(el.nodeType===Node.TEXT_NODE)return getText(el);
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let result='';
  while(walker.nextNode()){
   const n=walker.currentNode,r=originals.get(n);
   result+=r&&n.data===r.translated?r.source:n.data;
  }
  return result;
 }
 function restore(){
  for(const node of changed){const r=originals.get(node);if(r&&node.data===r.translated)node.data=r.source;originals.delete(node);}
  for(const el of changedAttrs){const map=originalAttrs.get(el);if(map)for(const [attr,r] of map)if(el.getAttribute(attr)===r.translated)el.setAttribute(attr,r.source);originalAttrs.delete(el);}
  changed.clear();changedAttrs.clear();queued.clear();
 }
 function visible(el,attribute=false){
  if(!el||el.closest(skip)&&!(attribute&&el.tagName==='TEXTAREA'))return false;
  if(el.closest('[hidden],[aria-hidden="true"]'))return false;
  for(let d=el.closest('details:not([open])');d;d=d.parentElement?.closest('details:not([open])')){const summary=d.querySelector(':scope > summary');if(el!==d&&!summary?.contains(el))return false;}
  if(el.tagName==='OPTION')el=el.closest('select');
  return !!el?.getClientRects().length;
 }
 function getText(node){
  const before=originals.get(node);
  return before&&node.data===before.translated?before.source:node.data;
 }
 function getAttr(el,attr){
  const before=originalAttrs.get(el)?.get(attr),actual=el.getAttribute(attr);
  return before&&actual===before.translated?before.source:actual;
 }
 function lookup(key){
  const reviewed=BaseIA.English?.find(key);
  if(reviewed!==null&&reviewed!==undefined)return reviewed;
  return cache.get(key);
 }
 function apply(item, english){
  if(lang!=='en'||!item.el.isConnected||!english||!visible(item.el,!!item.attr))return;
  const {node,el,attr,source}=item;const raw=attr?getAttr(el,attr):getText(node);
  if(raw!==source)return;
  const result=source.replace(/^(\s*)[\s\S]*?(\s*)$/u,(_,start,end)=>start+english+end);
  if(result===source)return;
  if(attr){
   let map=originalAttrs.get(el);if(!map){map=new Map();originalAttrs.set(el,map);}
   map.set(attr,{source,translated:result});changedAttrs.add(el);
   if(el.getAttribute(attr)!==result)el.setAttribute(attr,result);
  } else {
   // An option without a value otherwise changes its submitted value when its text changes.
   if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.setAttribute('value',el.value);
   originals.set(node,{source,translated:result});changed.add(node);
   if(node.data!==result)node.data=result;
  }
 }
 function collect(item){
  const text=fullText(item.source);
  if(!text)return;
  const found=lookup(text);
  if(found!==undefined&&found!==null){apply(item,found);return;}
  if(irrelevant(text)||failed)return;
  let items=queued.get(text);
  if(!items){items=[];queued.set(text,items);}
  if(!items.some(x=>x.node===item.node&&x.el===item.el&&x.attr===item.attr&&x.source===item.source))items.push(item);
 }
 function scan(){
  if(lang!=='en')return;
  // Remove detached nodes to avoid keeping previous lessons alive.
  for(const node of changed)if(!node.isConnected)changed.delete(node);
  for(const el of changedAttrs)if(!el.isConnected)changedAttrs.delete(el);
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
   const node=walker.currentNode,el=node.parentElement;
   if(visible(el))collect({node,el,source:getText(node)});
  }
  for(const el of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]')){
   if(!visible(el,true)||el.closest('[translate="no"]'))continue;
   for(const attr of attrs)if(el.hasAttribute(attr)){const source=getAttr(el,attr);if(source)collect({el,attr,source});}
  }
  if(queued.size&&!busy&&!failed)void process();
  else if(!queued.size&&!busy&&!failed)msg(cache.size?'English includes automatic translations. Switch to ES for the original Spanish material.':'');
 }
 function schedule(){
  if(lang!=='en')return;
  clearTimeout(timer);timer=setTimeout(scan,45);
 }
 function workerEngine(){
  if(!worker)worker=new Worker(new URL('translation-worker.js?v=it016',scriptUrl),{type:'module'});
  return texts=>new Promise((resolve,reject)=>{
   const id=++requestId;
   const timeout=setTimeout(()=>{cleanup();reject(new Error('Local translation timed out'));},240000);
   const cleanup=()=>{clearTimeout(timeout);worker?.removeEventListener('message',onMessage);worker?.removeEventListener('error',onError);};
   function onMessage(e){
    if(e.data?.id!==id)return;
    if(e.data.type==='progress'){if(lang==='en')msg('Preparing local English translation. The first download may take a few minutes; you can switch back to Spanish at any time.');return;}
    cleanup();if(e.data.type==='done')resolve(e.data.translations);else reject(new Error('Local translation failed'));
   }
   function onError(){cleanup();reject(new Error('Local translator unavailable'));}
   worker.addEventListener('message',onMessage);worker.addEventListener('error',onError);
   worker.postMessage({id,texts});
  });
 }
 async function makeEngine(){
  if(typeof globalThis.Translator?.availability==='function'){
   try{
    const options={sourceLanguage:'es',targetLanguage:'en'};
    const availability=await globalThis.Translator.availability(options);
    if(availability!=='unavailable'){
     const translator=await globalThis.Translator.create({...options,monitor(m){m.addEventListener('downloadprogress',()=>{if(lang==='en')msg('Downloading the local English language pack…');});}});
     return async texts=>{try{const out=[];for(const text of texts)out.push(await translator.translate(text));return out;}catch{engine=workerEngine();return engine(texts);}};
    }
   }catch{/* cross-browser fallback; the model runs in a worker */}
  }
  return workerEngine();
 }
 async function process(){
  if(busy||failed||lang!=='en')return;
  busy=true;const run=epoch;
  msg('Preparing English translation on your device. The first use may require a language-model download.');
  try{
   if(!engine)engine=await makeEngine();
   while(lang==='en'&&epoch===run&&queued.size){
    const batch=[...queued.entries()].slice(0,8);batch.forEach(([key])=>queued.delete(key));
    // Translate only visible current material; stale navigation is discarded.
    const active=batch.filter(([key,items])=>{if(cache.has(key)){items.forEach(item=>apply(item,cache.get(key)));return false;}return items.some(item=>item.el.isConnected&&visible(item.el,!!item.attr));});
    if(!active.length)continue;
    const translations=await engine(active.map(([key])=>key));
    if(!Array.isArray(translations)||translations.length!==active.length)throw new Error('Incomplete translation response');
    for(let i=0;i<active.length;i++){
     const [key,items]=active[i],translated=translations[i];
     if(typeof translated!=='string'||!translated.trim())throw new Error('Empty translation');
     cache.set(key,translated.trim());
     if(cache.size>3000)cache.delete(cache.keys().next().value);
     if(lang==='en'&&epoch===run)items.forEach(item=>apply(item,translated.trim()));
    }
   }
  }catch{
   if(lang==='en'&&epoch===run){failed=true;queued.clear();msg('Some content is still in Spanish: the local translator could not start. Switch ES / EN to retry. Your answers and progress are safe.');}
   engine=null;if(worker){worker.terminate();worker=null;}
  }finally{
   busy=false;
   if(lang==='en'&&!failed){if(queued.size)void process();else schedule();}
  }
 }
 function set(next,persist=true){
  if(next!=='es'&&next!=='en')return;
  if(next===lang&&next==='es')return;
  lang=next;epoch++;failed=false;clearTimeout(timer);
  if(persist)try{localStorage.setItem(KEY,lang);}catch{}
  currentMode();
  if(lang==='es'){restore();msg('');}
  else {scan();}
 }
 function init(){
  toggle=document.getElementById('language-toggle');if(!toggle)return;
  status=document.getElementById('language-status');sourceTitle=document.title;
  toggle.addEventListener('click',()=>set(lang==='es'?'en':'es'));
  observer=new MutationObserver(records=>{if(records.some(r=>{const el=r.target.nodeType===Node.ELEMENT_NODE?r.target:r.target.parentElement;return !el?.closest('#language-status,#header-timer-display,#kpi-time');}))schedule();});
  observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','class','open','aria-label','title','placeholder','alt']});
  let saved='es';try{saved=localStorage.getItem(KEY)||'es';}catch{}
  if(saved==='en')set('en',false);else currentMode();
 }
 document.addEventListener('DOMContentLoaded',init);
 return {get language(){return lang;},set,sourceText};
})();
