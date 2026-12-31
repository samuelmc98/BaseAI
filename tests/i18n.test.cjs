const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const env={};
env.window=env;
const files=['js/data/i18n-en.js',...fs.readdirSync('js/data/i18n').sort().map(f=>'js/data/i18n/'+f),'js/data/review-en.js','js/modules/catalog-en.js'];
for(const f of files)vm.runInNewContext(fs.readFileSync(f,'utf8'),env,{filename:f});
const B=env.BaseIA;
const translate=s=>B.ReviewEN(s)??B.English.find(s)??B.CatalogEN.find(s);
B.Language={english:s=>translate(s)??s};
test('Comparisons and boolean operators keep their meaning in English',()=>{
 const ops=s=>(s.replaceAll('≥','>=').replaceAll('≤','<=').match(/!==?|===?|<=|>=|&&|\|\||[<>]/g)||[]).sort();
 for(const [a,b] of B.PretranslatedEN){
   if(!ops(a).length||a.startsWith('<')||a.startsWith('http'))continue;
   const english=a.includes('⟦')?(B.ReviewedTemplates.get(a)??b):translate(a);
   assert.deepEqual(ops(english),ops(a),a);
 }
});
test('Feedback distinguishes missing evidence and a passed test',()=>{
 assert.match(translate('Faltan criterios obligatorios. Revisa las evidencias antes de repetir.'),/unmet/);
 assert.equal(translate('x >= 60'),'x >= 60');
 assert.equal(translate('!a'),'!a');
});

test('The gym, restaurant, box office and code review use the right terminology',()=>{
 for(const [source,expected] of [
  ['Pasa','Pass'],['Falla','Fail'],['Bloqueado','Blocked'],['Gravedad','Severity'],
  ['Comensales','Party size'],['Crear ficha','Create card'],
  ['Abrir Taquilla de Cine (máx. 12 casos) →','Open the cinema box office (up to 12 cases) →']
 ])assert.equal(translate(source),expected);
 for(const code of ['casos[i].ok = true','casos[i].ok === true','casos[i].ok === false'])assert.equal(translate(code),code);
});
