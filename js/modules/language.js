/* Local, on-demand bilingual display. No inference or remote translation at runtime.
 * Spanish is canonical. Missing translations are visible QA defects, not silent machine fallbacks. */
window.BaseIA = window.BaseIA || {};
BaseIA.Language = (() => {
 'use strict';
 const KEY='baseai:language', attrs=['aria-label','title','placeholder','alt'];
 const skip='[translate="no"],[data-no-translate],script,style,noscript,svg,code,pre:not([data-log]):not(#code-output),textarea,[contenteditable="true"],[data-own],.s1-phase-review dd,#notes,[data-user-text]';
 let lang='es', observer, toggle, status, scheduled=false, scanning=false;
 const originals=new WeakMap(), originalAttrs=new WeakMap(), changed=new Set(), changedAttrs=new Set(), missing=new Set(), lookupCache=new Map();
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
  document.title=pressed?(lookup(fullText(sourceTitle))||sourceTitle):sourceTitle;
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
  changed.clear();changedAttrs.clear();missing.clear();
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
  const reviewed=BaseIA.ReviewEN?.(key)??BaseIA.English?.find(key);
  if(reviewed!==null&&reviewed!==undefined)return reviewed;
  if(lookupCache.has(key))return lookupCache.get(key);
  const value=BaseIA.CatalogEN?.find(key);
  lookupCache.set(key,value);return value;
 }
 function apply(item, english){
  if(lang!=='en'||!item.el.isConnected||!english)return;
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
  if(item.el.matches('[data-log],#code-output')&&item.source.includes('\n')){
   apply(item,item.source.split('\n').map(line=>BaseIA.ReviewEN.log(line)).join('\n'));return;
  }
  const found=lookup(text);
  if(found!==undefined&&found!==null){apply(item,found);return;}
  if(!irrelevant(text))missing.add(text);
 }
 function scan(){
  if(lang!=='en'||scanning)return;
  scanning=true;missing.clear();
  // Remove detached nodes to avoid keeping previous lessons alive.
  for(const node of changed)if(!node.isConnected)changed.delete(node);
  for(const el of changedAttrs)if(!el.isConnected)changedAttrs.delete(el);
  const items=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
   const node=walker.currentNode,el=node.parentElement;
   if(visible(el))items.push({node,el,source:getText(node)});
  }
  for(const el of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]')){
   if(!visible(el,true)||el.closest('[translate="no"]'))continue;
   for(const attr of attrs)if(el.hasAttribute(attr)){const source=getAttr(el,attr);if(source)items.push({el,attr,source});}
  }
  for(const item of items)collect(item);
  scanning=false;
  msg(missing.size?'Some text is still in Spanish.':'');
 }
 function schedule(){
  if(lang!=='en'||scheduled)return;
  scheduled=true;queueMicrotask(()=>{scheduled=false;scan();});
 }
 // Fetch only the local English assets. Classic scripts with async=false download
 // together but execute in insertion order. Build the index only after all data.
 const requests=new Map();
 let switching=false, revision=0, ready=false;
 function script(url){
  if(requests.has(url))return requests.get(url);
  const el=document.createElement('script');
  el.async=false;
  el.src=url;
  const job=new Promise((resolve,reject)=>{
   el.onload=()=>resolve();
   el.onerror=()=>{requests.delete(url);el.remove();reject(new Error('English asset unavailable'));};
  });
  requests.set(url,job);
  document.head.append(el);
  return job;
 }
 async function loadEnglish(){
  const manifest=document.getElementById('english-assets');
  const files=Array.from(manifest.content.querySelectorAll('script[data-src]'),s=>s.dataset.src);
  const index=files.pop();
  if(!index||files.length!==17)throw new Error('Empty English catalogue');
  await Promise.all(files.map(script));
  if(!BaseIA.English?.find||!BaseIA.ReviewEN||!BaseIA.ReviewedTemplates||!BaseIA.PretranslatedEN?.length)throw new Error('Incomplete English data');
  await script(index);
  if(!BaseIA.CatalogEN?.size)throw new Error('Missing English index');
  lookupCache.clear();
  ready=true;
 }
 function reveal(){
  delete document.documentElement.dataset.loadingEnglish;
  toggle?.removeAttribute('aria-busy');
  switching=false;
 }
 function activate(next,persist){
  lang=next;
  if(persist)try{localStorage.setItem(KEY,lang);}catch{}
  currentMode();
  if(lang==='es'){restore();msg('');}
  else scan();
 }
 async function set(next,persist=true){
  if(next!=='es'&&next!=='en')return;
  const ticket=++revision;
  if(next==='es'||ready){
   reveal();activate(next,persist);return;
  }
  switching=true;
  toggle?.setAttribute('aria-busy','true');
  toggle?.setAttribute('aria-label','Cancelar carga de inglés');
  msg('Cargando inglés… · Loading English…');
  let timer;
  try{
   await Promise.race([loadEnglish(),new Promise((_,reject)=>{
    timer=setTimeout(()=>reject(new Error('English load timeout')),8000);
   })]);
   if(ticket===revision)activate('en',persist);
  }catch{
   if(ticket===revision){
    activate('es',false);
    msg('No se pudo cargar el inglés. Pulsa EN para reintentar. · English unavailable. Select EN to retry.');
   }
  }finally{
   clearTimeout(timer);
   if(ticket===revision)reveal();
  }
 }
 function init(){
  toggle=document.getElementById('language-toggle');if(!toggle)return;
  status=document.getElementById('language-status');sourceTitle=document.title;
  toggle.addEventListener('click',()=>set(switching||lang==='en'?'es':'en'));
  observer=new MutationObserver(records=>{if(records.some(r=>{const el=r.target.nodeType===Node.ELEMENT_NODE?r.target:r.target.parentElement;return !el?.closest('#language-status,#header-timer-display,#kpi-time');}))schedule();});
  observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','class','open','aria-label','title','placeholder','alt']});
  let saved='es';try{saved=localStorage.getItem(KEY)||'es';}catch{}
  if(saved==='en')set('en',false);else {reveal();currentMode();}
 }
 document.addEventListener('DOMContentLoaded',init);
 // CampusState.noteReady must identify previously saved English worksheets
 // even on a Spanish-only visit. Keep this small set in sync via the loader test.
 const headings=new Map(Object.entries({
  "Entrada y condición inicial": "Input and initial state",
  "Resultado esperado y motivo": "Expected result and rationale",
  "Observado y evidencia": "Actual result and evidence",
  "Conclusión y siguiente prueba": "Conclusion and next test",
  "Resumen del proyecto": "Project summary",
  "Evidencias por caso": "Evidence for each case",
  "Riesgos pendientes": "Outstanding risks",
  "Decisión y justificación": "Decision and rationale"
}));
 const english=text=>ready?(lookup(text)??text):(headings.get(text)??text);
 const localize=text=>lang==='en'?english(text):text;
 return {english,localize,get language(){return lang;},set,sourceText,scan,missing:()=>[...missing]};
})();
