// Regression controller; real campus state functions, no network/real data.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const env = { console }; env.window = env; env.BaseIA = {};
vm.createContext(env);
for (const name of ['js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/data/practicas.js','js/modules/campus-state.js']) {
  vm.runInContext(fs.readFileSync(name,'utf8'),env,{filename:name});
}
const s = env.BaseIA.CampusState;
const negatives = ['', '   ', '\u200b', '\u2800', ' \u200b\u2800 ', '\u0301', '\u2060'];
const positives = ['Prueba QA: error 400', '日本語のメモ', 'ทดสอบระบบ', 'e\u0301', '✅ Resultado'];
let failures = [], count = 0;
for (let week=1; week<8; week++) for (let day=0; day<6; day++) {
  for (const [notes,expected] of [...negatives.map(n=>[n,false]),...positives.map(n=>[n,true])]) {
    const r = s.empty(), id = week*6 + day;
    for(let d=0;d<day;d++) r.done[week*6+d]=true;
    r.grades[week]=80;
    r.notes[id]=notes;
    const answer=s.complete(r,week,day);
    count++;
    if (Boolean(r.done[id])!==expected || (answer===null)!==expected ||
        r.notes[id]!==notes || s.clean(r).notes[id]!==notes ||
        Boolean(s.clean(r).done[id])!==expected) {
      failures.push({week:week+1,day:day+1,expected,actual:Boolean(r.done[id]),codepoints:[...notes].map(c=>'U+'+c.codePointAt(0).toString(16).toUpperCase())});
    }
  }
}
console.log('QA-005-08 estado: '+count+' casos; '+failures.length+' fallos. Ejemplos: '+JSON.stringify(failures.slice(0,8)));
assert.equal(failures.length,0,'QA-005-08: reglas de crédito o conservación de texto incorrectas');
