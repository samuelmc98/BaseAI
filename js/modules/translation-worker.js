/* The worker loads model weights, not a cloud translation endpoint.
 * Only inference runs on the device; there is no request containing learner text.
 * Version-pinned library documented at https://huggingface.co/docs/transformers.js/v3.8.1/en/installation */
let pipelinePromise;
async function load(id){
 if(!pipelinePromise) pipelinePromise=(async()=>{
  const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
  env.allowLocalModels=false;
  env.useBrowserCache=true;
  if(env.backends?.onnx?.wasm)env.backends.onnx.wasm.numThreads=1;
  return pipeline('translation','Xenova/opus-mt-es-en',{device:'wasm',dtype:'q8',progress_callback:()=>self.postMessage({id,type:'progress'})});
 })();
 return pipelinePromise;
}
self.onmessage=async({data})=>{
 const {id,texts}=data||{};
 if(!Array.isArray(texts)||texts.length>8||texts.some(x=>typeof x!=='string'||x.length>18000)){self.postMessage({id,type:'error'});return;}
 try{
  const translator=await load(id),translations=[];
  for(const text of texts){
   // Marian has limited input context. Split long prose on sentence/word boundaries.
   const parts=text.match(/[^.!?]+[.!?]+|[^.!?]+$/gu)||[text];
   const chunks=[];let chunk='';
   for(const p of parts){for(const sub of p.match(/.{1,350}(?:\s|$)|.{1,350}/gu)||[p]){
    if(chunk.length+sub.length>350&&chunk){chunks.push(chunk.trim());chunk='';}
    chunk+=sub;
   }}if(chunk.trim())chunks.push(chunk.trim());
   const out=[];
   for(const chunk of chunks){
    const result=await translator(chunk,{max_new_tokens:220});
    const translated=result?.[0]?.translation_text;
    if(!translated)throw new Error('No translation');
    out.push(translated);
   }
   translations.push(out.join(' '));
  }
  self.postMessage({id,type:'done',translations});
 }catch{pipelinePromise=null;self.postMessage({id,type:'error'});}
};
