const test=require('node:test'),assert=require('node:assert/strict');
global.window=global;global.BaseIA={};
for(const name of ['data/competencias','modules/evidence','modules/reinforcement','modules/portfolio'])require('../js/'+name+'.js');
const {Portfolio:P,Competencias:C,Evidence:E}=BaseIA;
const v=Array.from({length:8},(_,i)=>'Test '+i);
test('Require all eight fields even for sparse or whitespace-only drafts',()=>{
 assert.equal(P.missing(v),-1);
 for(let i=0;i<8;i++){const a=v.slice();a[i]='  ';assert.equal(P.missing(a),i);}
 for(const a of [null,{},[],Array(8),[...v,'a'],['a'.repeat(121),...v.slice(1)]])assert.equal(P.valid(a),false);
});
test('Both languages and formats exclude unrelated properties, inert markup, preserve line breaks',()=>{
 const bad='</p><img src="x">\n# test';
 for(const en of [true,false]){
  const {html,md}=P.output([0,2].map(week=>({week,values:[bad,...v.slice(1)],results:[],notes:'PRIVATE'})),en);
  assert.ok(html.includes('&lt;img')&&!html.includes('<img'));
  assert.ok(md.includes('\n    # test'));
  for(const s of [html,md]){
    assert.doesNotMatch(s,/PRIVATE|QA-02|QA-04/);
    assert.ok(s.includes('QA-01')&&s.includes('QA-03')&&s.includes(en?'Actual result':'Resultado observado'));
  }
 }
});
test('A complete recorded attempt contributes status only, ignoring draft, hidden and forged results',()=>{
 let s=E.initial(14);
 for(const q of C.steps(14))s=E.submit(14,s,q.fields.map(f=>f.expected??'PRIVATE rationale'));
 const record={evidence:{14:JSON.stringify(s),15:'{"pass":true}',16:JSON.stringify(E.initial(16))},notes:{14:'PRIVATE'}};
 assert.deepEqual(P.evidence(record,2,()=>false,false),[]);
 assert.deepEqual(P.evidence(record,2,()=>true,false),['Día 3 · Superado · sin pistas']);
 assert.deepEqual(P.evidence(record,2,()=>true,true),['Day 3 · Passed · without hints']);
});
