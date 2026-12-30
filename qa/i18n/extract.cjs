/* Development-only source extraction. Never executed in the browser.
 * Prefer an installed Acorn; Node's bundled Acorn is a reproducible fallback on Node 24.
 */
const fs=require('node:fs'),path=require('node:path');
let acorn;
try{acorn=require('acorn');}catch{
 const source=process.binding('natives')['internal/deps/acorn/acorn/dist/acorn'];
 if(!source)throw Error('Install Acorn 8 before running extraction');
 const m={exports:{}};new Function('module','exports',source)(m,m.exports);acorn=m.exports;
}
const roots=['js','labs','legal'];
const paths=roots.flatMap(root=>fs.readdirSync(root,{recursive:true}).map(f=>path.join(root,f))).filter(p=>p.endsWith('.js')&&fs.statSync(p).isFile()&&!/i18n\/en-|catalog-en|i18n-en\.js|i18n-catalog\.en\.js|language\.js|translation-worker\.js/.test(p));
const result=[];
function emit(text,file,line,kind){if(typeof text==='string'&&text.trim())result.push({text,file,line,kind});}
function expr(n,i=0){
 if(!n)return '';
 if(n.type==='Literal'&&typeof n.value==='string')return n.value;
 if(n.type==='TemplateLiteral')return n.quasis.map((q,j)=>q.value.cooked+(j<n.expressions.length?'⟦'+(i+j)+'⟧':'')).join('');
 if(n.type==='BinaryExpression'&&n.operator==='+'){
  let index=0;
  function walk(x){if(x.type==='BinaryExpression'&&x.operator==='+')return walk(x.left)+walk(x.right);if(x.type==='Literal'&&typeof x.value==='string')return x.value;return '⟦'+(index++)+'⟧';}
  return walk(n);
 }
 return '';
}
function visit(n,file,parent){
 if(!n||typeof n!=='object')return;
 if(n.type==='Literal'&&typeof n.value==='string')emit(n.value,file,n.loc.start.line,'literal');
 if(n.type==='TemplateLiteral')emit(expr(n),file,n.loc.start.line,'template');
 if(n.type==='BinaryExpression'&&n.operator==='+'&&!(parent?.type==='BinaryExpression'&&parent.operator==='+')){
  const s=expr(n);if(s&&s.includes('⟦'))emit(s,file,n.loc.start.line,'concat');
 }
 for(const v of Object.values(n)){
  if(Array.isArray(v))for(const x of v){if(x&&typeof x.type==='string')visit(x,file,n);}
  else if(v&&typeof v.type==='string')visit(v,file,n);
 }
}
for(const file of paths){const code=fs.readFileSync(file,'utf8');const ast=acorn.parse(code,{ecmaVersion:'latest',sourceType:'script',locations:true});visit(ast,file,null);}
console.log(JSON.stringify(result));
