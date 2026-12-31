/* IT-017: deterministic local lookup of pretranslated strings and explicit templates.
 * No external network, no translation model and no changes to application state.
 */
window.BaseIA=window.BaseIA||{};
BaseIA.CatalogEN=(()=>{
 'use strict';
 const exact=new Map(), patterns=[], grouped=new Map(), cache=new Map();
 const marker=/⟦(\d+)⟧/g;
 const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 for(const [source,draft] of (BaseIA.PretranslatedEN||[])){
  const target=BaseIA.ReviewedTemplates?.get(source)??draft;
  if(!source||!target)continue;
  const slots=[...source.matchAll(marker)].map(m=>m[1]);
  if(!slots.length){exact.set(source,target);continue;}
  const tSlots=[...target.matchAll(marker)].map(m=>m[1]);
  if(JSON.stringify([...slots].sort())!==JSON.stringify([...tSlots].sort()))continue;
  const chunks=source.split(marker);
  const fixed=source.replace(marker,'');
  if(fixed.replace(/[^\p{L}]/gu,'').length<5||/⟧\s*⟦/.test(source)||new Set(slots).size!==slots.length)continue;
  let regex='^',groups=[];
  for(let i=0;i<chunks.length;i++){if(i%2){regex+='(.+?)';groups.push(chunks[i]);}else regex+=escape(chunks[i]);}
  regex+='$';
  const prefix=chunks[0].trim().match(/^\p{L}+/u)?.[0]||'';
  patterns.push({regex:new RegExp(regex,'u'),target,groups,score:fixed.length,prefix});
 }
 patterns.sort((a,b)=>b.score-a.score);
 for(const p of patterns){if(!grouped.has(p.prefix))grouped.set(p.prefix,[]);grouped.get(p.prefix).push(p);}
 function find(value,depth=0){
  if(exact.has(value))return exact.get(value);
  if(cache.has(value))return cache.get(value);
  if(depth>3)return undefined;
  const first=value.trim().match(/^\p{L}+/u)?.[0]||'';
  for(const p of [...(grouped.get(first)||[]),...(first?grouped.get('')||[]:[])]){
   const match=p.regex.exec(value);if(!match)continue;
   const bySlot=new Map(p.groups.map((g,i)=>[g,match[i+1]]));
   const result=p.target.replace(marker,(_,n)=>{
    const original=bySlot.get(n);
    return BaseIA.ReviewEN?.exact(original)??BaseIA.English?.find(original)??exact.get(original)??(original.length<value.length?find(original,depth+1):undefined)??original;
   });
   cache.set(value,result);return result;
  }
  cache.set(value,undefined);return undefined;
 }
 return {find,size:exact.size,templates:patterns.length};
})();
