const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const env={console,BaseIA:{}};env.window=env;vm.createContext(env);
for(const path of ['js/modules/evidence.js','js/modules/limites.js','js/data/campus.js','js/data/campus-enero.js','js/data/campus-guias.js','js/data/lecturas.js','js/data/practicas.js','js/modules/campus-state.js'])vm.runInContext(fs.readFileSync(path,'utf8'),env);
const E=env.BaseIA.Evidence,S=env.BaseIA.CampusState;

// Plan de 20 min (<= 25 min) que cubre humo, confirmaciones INC-01/INC-02, 5 unidades y ambos cupones.
const day4Plan=['1','1','2','2','0','0','0','3','3','3','0','0','Priorizo humo, confirmaciones INC-01/INC-02, stock y cupones; descarto idioma e historial por coste.'];
const day4Adjusted=['1','1','2','2','0','0','0','3','3','3','0','0','Confirmo que ambos casos de cupón y el límite de stock caben en 20 minutos tras el aviso.'];
// Casos elegidos: índices [0, 1, 2, 3, 7, 8, 9] -> Abrir, Comprar(15), 50(55), 75(63,75), 5u(Bloqueado), 40+cup(41), 80+cup(68)
const day4Preds=['0','15','55','63,75','Bloqueado','41','68'];
function day4Answers(variant,release='1'){
  const verdicts={
    sinCupon:['1','1','1','1','1','0','1'],
    acumula:['1','1','1','1','1','1','0'],
    sinStock:['1','1','1','1','0','1','1']
  }[variant];
  const finding={sinCupon:'1',acumula:'2',sinStock:'3'}[variant];
  return [day4Plan,day4Adjusted,day4Preds,[...verdicts,'1',finding,release,'Ticket reproducible del fallo nuevo en C; pendiente probar 50,01 €, 74,99 €, idioma e historial.']];
}

const answers={
  2:[['0','0'],['1','1'],['1','1'],['1','2'],['1','2'],['0','0'],['0','0'],...['1','1','0','1','1','1','0'].map(x=>[x]),['0'],['1'],['B, sala libre. Introducir duración de 32 minutos. Debería rechazar; reserva directa. Ocupa intervalo no válido. Prioridad alta por planificación. Control 35: pide confirmación.','2']],
  3:day4Answers('sinCupon'),
  5:[['0'],['1']],6:[['185','0'],['Number(x) + 5','12','26','1'],['1']],8:[['1']],
  9:[['0','0','1','1','1','1','0','1','2'],['2']],10:[['3','1'],['1','1','0'],['1','0','0']],16:[['1'],['0','0','0'],['1','0','0','1']]
};
const legacyDay4Answers=[['0','1'],['55','63,75','41','68.74'],['1','1','1','0'],['1','1','1','C pierde 5 € de portes a 74,99 €. Cerrar originales, abrir incidencia y bloquear C.']];

function solve(id,list=answers[id],s=E.initial(id)){for(const a of list){s=E.submit(id,s,a);assert.ok(s,`submission ${id} ${a}`)}return s}

for(const id of E.ids)test(`Activity ${id}: complete, grade, encode, dossier, historical result`,()=>{
  const s=solve(id),g=E.grade(id,s.current);
  assert.equal(g.pass,true);assert.equal(g.score,g.max);
  assert.ok(E.dossier(id,JSON.stringify(s)).includes('Intento 1'));
  const r=S.empty();r.evidence[id]=JSON.stringify(s);
  assert.equal(S.clean(r).evidence[id],r.evidence[id]);
  assert.equal(Object.keys(S.clean(r).done).length,0);
  assert.equal(S.sessionState(S.clean(r),id),'Competencia demostrada');
  assert.ok(E.restart(id,s));
});

test('Three visible states: Pendiente, Recorrida and Competencia demostrada without migration',()=>{
  const r=S.empty();
  assert.equal(S.sessionState(r,6),'Pendiente');
  r.notes[6]='nubes verdes';r.noteModes[6]='free';
  assert.equal(S.complete(r,1,0),null);
  assert.equal(r.done[6],true);
  assert.equal(S.sessionState(r,6),'Recorrida');
  assert.notEqual(S.sessionState(r,6),'Competencia demostrada');
  // Resolver con pista no otorga Competencia demostrada
  let assisted=E.hint(6,E.initial(6));
  assisted=solve(6,answers[6],assisted);
  r.evidence[6]=JSON.stringify(assisted);
  assert.equal(S.sessionState(r,6),'Recorrida');
  // Repetir con datos nuevos sin pistas sí demuestra competencia
  const retry=E.restart(6,assisted);
  const passed=solve(6,[['185','0'],['Number(x)+5','14','29','1'],['1']],retry);
  r.evidence[6]=JSON.stringify(passed);
  assert.equal(S.sessionState(r,6),'Competencia demostrada');
  assert.equal(S.stats(r).demonstrated,1);
});

test('Day 4 oracle matches all variants and contract rules',()=>{
  assert.equal(E.cartC(50,1,false,null),5500);
  assert.equal(E.cartC(75,1,false,null),6375);
  assert.equal(E.cartC(40,1,true,null),4100);
  assert.equal(E.cartC(40,1,true,'sinCupon'),4500);
  assert.equal(E.cartC(80,1,true,null),6800);
  assert.equal(E.cartC(80,1,true,'acumula'),6000);
  assert.equal(E.cartC(10,5,false,null),null);
  assert.equal(E.cartC(10,5,false,'sinStock'),5500);
});

test('Day 4 v2: all three variants pass with valid plan, never pass by publishing C, rotate on retry and lock on reload',()=>{
  for(const variant of E.day4Variants){
    const s=solve(3,day4Answers(variant,'1'),E.initial(3,variant));
    const g=E.grade(3,s.current);
    assert.equal(g.pass,true,`variant ${variant} should pass`);
    assert.equal(E.demonstrated(3,JSON.stringify(s)),true);
    // Publicar C nunca aprueba
    const pub=solve(3,day4Answers(variant,'0'),E.initial(3,variant));
    assert.equal(E.grade(3,pub.current).pass,false,`publishing C in ${variant} must fail`);
    // Recargar conserva variante y no permite editar predicciones cerradas
    let partial=E.initial(3,variant);
    partial=E.submit(3,partial,day4Plan);
    partial=E.submit(3,partial,day4Adjusted);
    partial=E.submit(3,partial,day4Preds);
    const reloaded=E.decode(3,JSON.stringify(partial));
    assert.equal(reloaded.current.variant,variant);
    assert.equal(reloaded.current.answers.length,3);
    assert.deepEqual([...reloaded.current.answers[2]],day4Preds);
    // Repetir rota a una variante distinta
    const next=E.restart(3,s);
    assert.notEqual(next.current.variant,variant);
  }
  // Superar 25 minutos es rechazado
  const overBudget=['1','1','2','2','3','3','3','3','3','3','3','3','Todo incluido'];
  assert.equal(E.submit(3,E.initial(3,'sinCupon'),overBudget),null);
});

test('Day 4 preserves legacy v1 records and upgrades cleanly on restart',()=>{
  const legacy=solve(3,legacyDay4Answers,E.initial());
  assert.equal(legacy.v,1);
  const r=S.empty();r.evidence[3]=JSON.stringify(legacy);r.retos[3]='resuelto';
  const cleaned=S.clean(r);
  assert.equal(cleaned.evidence[3],r.evidence[3]);
  assert.equal(S.sessionState(cleaned,3),'Competencia demostrada');
  assert.equal(S.stats(cleaned).xp,20);
  const restarted=E.restart(3,legacy);
  assert.equal(restarted.v,2);
  assert.equal(restarted.history.length,1);
  assert.equal(E.day4Variants.includes(restarted.current.variant),true);
});

test('Reservation outcomes and critical failures below or above threshold',()=>{assert.deepEqual([10,25,30,35,60,65,32].map(E.reservationObserved),[0,1,2,2,2,0,1]);let a=structuredClone(answers[2]);a[6][0]='1';const r=solve(2,a);const g=E.grade(2,r.current);assert.ok(g.score>=56);assert.equal(g.pass,false);assert.equal(E.submit(2,E.initial(),['0','3']),null);});

test('Legacy cart C omission helper remains available',()=>{assert.equal(E.cart(7499,false,false),6874);assert.equal(E.cart(7499,false,true),6374);assert.equal(E.submit(3,E.initial(),['0','0']),null);});

test('Conversion rejects code outside grammar, constants cannot pass; hint and retry tracked',()=>{assert.equal(E.expression('window.alert(1)','18').ok,false);assert.equal(E.expression('x + 5','18').value,'185');assert.equal(E.expression('Number(x)+5','18').value,23);let a=structuredClone(answers[6]);a[1][0]='23';const bad=solve(6,a);assert.equal(E.grade(6,bad.current).pass,false);let s=E.hint(6,E.initial());s=solve(6,answers[6],s);assert.match(E.status(6,JSON.stringify(s)),/ayuda/);const retry=E.restart(6,s);const good=solve(6,[['185','0'],['Number(x)+5','14','29','1'],['1']],retry);assert.equal(good.history.length,1);assert.equal(E.grade(6,good.current,1).pass,true);assert.match(E.status(6,JSON.stringify(good)),/Competencia demostrada/);assert.equal(E.grade(6,good.history[0]).assisted,true);});

test('Separate session progress, historical XP, invalid evidence and schema',()=>{const r=S.empty();r.notes[6]='nubes verdes';r.noteModes[6]='free';assert.equal(S.complete(r,1,0),null);assert.equal(r.done[6],true);assert.equal(E.status(6,r.evidence[6]),'Sin evidencia registrada');assert.equal(S.sessionState(r,6),'Recorrida');r.retos[6]='resuelto';r.evidence[6]='{"v":1,"history":[],"current":{"answers":[["185","0"],["23","12","26","1"],["1"]],"hints":[],"pass":true}}';assert.equal(S.clean(r).evidence[6],undefined);assert.equal(S.clean(r).retos[6],'resuelto');assert.equal(S.stats(S.clean(r)).xp,20);assert.equal(S.clean(r).notes[6],'nubes verdes');});

test('Debug actual runs and trace cutoff',()=>{const a=E.debugCount([true,false,true,false],1,'assignment');assert.equal(a.count,3);assert.equal(a.flags.every(Boolean),true);assert.equal(E.debugCount([true],0,'correct').count,1);assert.equal(E.debugCount([false,false],0,'correct').count,0);const b=structuredClone(answers[9]);b[0][0]='1';b[0][1]='2';const g=E.grade(9,solve(9,b).current);assert.equal(g.score,8);assert.equal(g.pass,true);b[1][0]='4';assert.equal(E.grade(9,solve(9,b).current).pass,false);});

test('Every affected lesson stays within 120 min and has a measurable objective',()=>{for(const id of [0,1,2,3,4,5,6,8,9,10,16]){const unit=env.BaseIA.enero.flatMap(w=>w.lessons)[id];assert.equal(unit.timePlan.reduce((n,t)=>n+parseInt(t),0),120);assert.ok(unit.objectives.length>=3);}});
