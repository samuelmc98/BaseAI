const test = require('node:test'), assert = require('node:assert/strict'), vm = require('node:vm'), fs = require('node:fs');
const env = { console, BaseIA: {} }; env.window = env; vm.createContext(env);
for (const p of [
  'js/modules/limites.js', 'js/modules/evidence.js', 'js/modules/semana1-retos.js',
  'js/data/campus.js', 'js/data/campus-enero.js', 'js/data/campus-guias.js',
  'js/data/lecturas.js', 'js/data/practicas.js', 'js/modules/campus-state.js'
]) vm.runInContext(fs.readFileSync(p, 'utf8'), env, { filename: p });

const R = env.BaseIA.Semana1Retos, S = env.BaseIA.CampusState;

test('Day 1 (Gimnasio): requires 8 exact predictions, >=7/8 observations including critical "Sin evidencia", and rotates variant', () => {
  const s = R.initial(0, 'gymA');
  const a = s.current;
  a.questions = [
    { q: '¿Qué es antelación?', a: '2 horas', b: '24 horas' },
    { q: '¿Qué es impago?', a: '1 día', b: '5 días' },
    { q: '¿Límite de espera?', a: 'Sin límite', b: 'Máximo 3' }
  ];
  a.preds = [0, 1, 3, 2, 3, 0, 3, 3];
  a.obs = [0, 1, 1, 0, 0, 2, 0, 3];
  a.topRisks = [0, 1, 2];
  a.riskNotes = ['A los socios sin espacio', 'A socios que cancelan en plazo', 'A quienes esperan plaza'];
  a.finished = true;
  assert.equal(R.gradeAttempt(0, a).pass, true);
  assert.equal(R.demonstrated(0, JSON.stringify(s)), true);
  // Fallar la observación crítica (#6) impide aprobar aunque acierte 7/8
  const bad = structuredClone(a); bad.obs[5] = 0;
  assert.equal(R.gradeAttempt(0, bad).pass, false);
  // Repetir rota a gymB
  const next = R.restart(0, s);
  assert.equal(next.current.variant, 'gymB');
});

test('Day 2 (Aparcamiento): oracle and 7 hidden mutants killed with <= 10 cases in both variants', () => {
  for (const [vKey, freeMax, cases] of [
    ['parkA', 30, [
      { minutes: '0', resident: false, expectedRejected: true, expectedAmount: '' },
      { minutes: '30', resident: false, expectedRejected: false, expectedAmount: '0' },
      { minutes: '60', resident: false, expectedRejected: false, expectedAmount: '2' },
      { minutes: '600', resident: true, expectedRejected: false, expectedAmount: '9' },
      { minutes: '1440', resident: false, expectedRejected: false, expectedAmount: '18' },
      { minutes: '1441', resident: false, expectedRejected: true, expectedAmount: '' },
      { minutes: '30,5', resident: false, expectedRejected: true, expectedAmount: '' }
    ]],
    ['parkB', 20, [
      { minutes: '0', resident: false, expectedRejected: true, expectedAmount: '' },
      { minutes: '20', resident: false, expectedRejected: false, expectedAmount: '0' },
      { minutes: '60', resident: false, expectedRejected: false, expectedAmount: '3' },
      { minutes: '600', resident: true, expectedRejected: false, expectedAmount: '12' },
      { minutes: '1440', resident: false, expectedRejected: false, expectedAmount: '24' },
      { minutes: '1441', resident: false, expectedRejected: true, expectedAmount: '' },
      { minutes: '20.5', resident: false, expectedRejected: true, expectedAmount: '' }
    ]]
  ]) {
    const ev = R.evaluateParkingBattery(vKey, cases);
    assert.equal(ev.allOracleOk, true, vKey);
    assert.equal(ev.killedCount, 7, vKey);
    const s = R.initial(1, vKey);
    s.current.partitions = 'Inválidos, gratis, horas, tope y residente';
    s.current.cases = cases;
    s.current.runs = 1;
    s.current.firstRunCases = structuredClone(cases);
    for (const m of R.d2Mutants) s.current.explanations[m.id] = 'Rompe ' + m.rule;
    s.current.finished = true;
    assert.equal(R.gradeAttempt(1, s.current).pass, true, vKey);
  }
});

test('Day 3 (Restaurante): replay engine verifies reproducibility AND rejects redundant extra steps', () => {
  // Ticket 1 mínimo (2 pasos) reproduce bug 1 en restA
  const t1Min = [
    { op: 'create', name: 'Ana', shift: '13:00', guests: 2 },
    { op: 'edit', target: 1, name: 'Ana', shift: '21:00', guests: 4 }
  ];
  const r1 = R.verifyRestaurantTicket('restA', 1, t1Min);
  assert.deepEqual({ rep: r1.reproduced, min: r1.minimal }, { rep: true, min: true });
  // Añadir un paso sobrante debe fallar minimalidad
  const t1Extra = [
    { op: 'create', name: 'Ana', shift: '13:00', guests: 2 },
    { op: 'create', name: 'Luis', shift: '21:00', guests: 3 },
    { op: 'edit', target: 1, name: 'Ana', shift: '21:00', guests: 4 }
  ];
  const r1Extra = R.verifyRestaurantTicket('restA', 1, t1Extra);
  assert.equal(r1Extra.reproduced, true);
  assert.equal(r1Extra.minimal, false);
  // Ticket 2 mínimo (3 pasos) reproduce bug 2 en restA
  const t2Min = [
    { op: 'create', name: 'Ana', shift: '13:00', guests: 6 },
    { op: 'edit', target: 1, name: 'Ana', shift: '13:00', guests: 8 },
    { op: 'cancel', target: 1 }
  ];
  const r2 = R.verifyRestaurantTicket('restA', 2, t2Min);
  assert.deepEqual({ rep: r2.reproduced, min: r2.minimal }, { rep: true, min: true });
  // Cancelar sin editar NO dispara bug 2
  assert.equal(R.verifyRestaurantTicket('restA', 2, [t2Min[0], t2Min[2]]).reproduced, false);
});

test('Day 4 (Versión C): all 3 variants pass within 25 min, fail if publishing C, and rotate variant', () => {
  const plan = [1, 1, 2, 2, 0, 0, 0, 3, 3, 3, 0, 0]; // 20 min
  assert.equal(R.d4Minutes(plan), 20);
  const preds = { 0: '0', 1: '15', 2: '55', 3: '63,75', 7: 'Bloqueado', 8: '41', 9: '68' };
  for (const [v, failIdx, finding] of [['sinCupon', 8, 1], ['acumula', 9, 2], ['sinStock', 7, 3]]) {
    const s = R.initial(3, v);
    const a = s.current;
    a.plan1 = [...plan]; a.why1 = 'Prioridad por riesgo';
    a.plan2 = [...plan]; a.why2 = 'Cupón y stock cubiertos';
    a.preds = { ...preds };
    a.verdicts = { 0: 1, 1: 1, 2: 1, 3: 1, 7: 1, 8: 1, 9: 1, [failIdx]: 0 };
    a.closeChoice = 1; a.findingChoice = finding; a.releaseChoice = 1;
    a.ticketText = 'Incidencia documentada en C; pendiente 50,01 y 74,99.';
    a.finished = true;
    assert.equal(R.gradeAttempt(3, a).pass, true, v);
    const english = structuredClone(a); english.preds[7]='Blocked';
    assert.equal(R.gradeAttempt(3, english).pass, true, v+' English');
    const pub = structuredClone(a); pub.releaseChoice = 0;
    assert.equal(R.gradeAttempt(3, pub).pass, false, v + ' publishing must fail');
    assert.notEqual(R.restart(3, s).current.variant, v);
  }
});

test('Day 5 (Agente IA): BVA warm-up, invented claim gate, and live bug reproduction in all 3 variants', () => {
  // Reproducir los 3 fallos ocultos en la app viva
  for (const v of R.d5Variants) {
    const sim = R.createBoardState(), actions=[];
    const run=(op,payload={})=>{actions.push({op,payload});R.boardAction(sim,v,op,payload);};
    run( 'create', { title: 'F1', body: 'B1' });
    run('open', { id: 1 });
    run('save', { title: 'F1 editada', body: 'B2' });
    if (v === 'reopenLoss') {
      run('close');
      run('open', { id: 1 });
    } else if (v === 'undoStale') {
      run('save', { title: 'F1 v3', body: 'B3' });
      run('close');
      run('delete', { id: 1 });
      run('undo');
    }
    assert.equal(sim.bugTriggered, true, v);
    const s = R.initial(4, v);
    Object.assign(s.current, {
      warmup: ['29,99', '30,00', '30.01'],
      claims: [0, 0, 1, 2, 3, 1],
      boardActions:actions, bugReproduced: sim.bugTriggered, bugEvidence: sim.bugEvidence, bugPick: v, bugNotes: 'Reproducido',
      promptOracle: 'Verificar persistencia', promptEvidence: 'Reabrir tras editar', promptBlocked: 'Si no se observa',
      finished: true
    });
    assert.equal(R.gradeAttempt(4, s.current).pass, true, v);
    const missInv = structuredClone(s.current); missInv.claims[4] = 1;
    assert.equal(R.gradeAttempt(4, missInv).pass, true);
    missInv.claims[4] = 0;
    assert.equal(R.gradeAttempt(4, missInv).pass, false);
  }
});

test('Day 6 (Cine): detects 2 hidden bugs in <=12 cases, verifies ticket cases, and requires evidence-backed decision', () => {
  const s = R.initial(5, 'cine0'); // rejectedOccupies + discountAt4
  const c1Req = { seats: ['A1', 'A2'], age: 25, paymentOk: false };
  const c1Obs = R.cinemaCalc([], c1Req, ['rejectedOccupies', 'discountAt4']);
  assert.equal(c1Obs.status, 'Rechazada');
  assert.equal(c1Obs.occupiedAfter.length, 2); // bug!
  const c2Req = { seats: ['B1', 'B2', 'B3', 'B4'], age: 30, paymentOk: true };
  const c2Obs = R.cinemaCalc([], c2Req, ['rejectedOccupies', 'discountAt4']);
  assert.equal(c2Obs.totalCents, 3240); // 10% off at 4 tickets -> bug!
  Object.assign(s.current, {
    ambigPick: 5, ambigQuestion: '¿Cuántas horas antes de la sesión se puede devolver?',
    cases: [
      { occupiedBefore: [], req: c1Req, userPred: { status: 'Rechazada', totalCents: null, occupiedCount: 0 }, observed: c1Obs, oracleMatchesUser: true },
      { occupiedBefore: [], req: c2Req, userPred: { status: 'Confirmada', totalCents: 3600, occupiedCount: 4 }, observed: c2Obs, oracleMatchesUser: true }
    ],
    ticketBugs: ['rejectedOccupies', 'discountAt4'],
    ticketCases: [0, 1],
    ticketNotes: ['Pago rechazado ocupa butacas', 'Descuento indebido con 4 entradas'],
    releaseChoice: 1, citedTickets: [true, true],
    board:{links:[[0,1,0],[1,4,0]],risk:1,locked:true,tries:[[1,2,0,1]]},
    defenseChoice: 0, defenseText: 'Mantengo bloqueo hasta desactivar el cupo fantasma o mitigar en taquilla física.',
    finished: true
  });
  assert.equal(R.gradeAttempt(5, s.current).pass, true);
  for(const initial of [0,1,2])for(const final of [0,1,2]){
    const t=structuredClone(s);t.current.releaseChoice=initial;t.current.defenseChoice=final;
    const raw=JSON.stringify(t);
    assert.equal(R.demonstrated(5,raw),initial!==0&&final!==1);
    assert.equal(R.decode(5,raw).current.defenseChoice,final);
    assert.equal(R.decode(5,raw).current.releaseChoice,initial);
    assert.match(R.dossier(5,raw),/Dictamen inicial/);
    assert.match(R.dossier(5,raw),/Decisión final/);
  }
  for(const mutate of [b=>b.links[0][0]=1,b=>b.links[1][1]=2,b=>b.links[1][2]=1,b=>b.risk=0,b=>b.tries[0][1]=0,b=>b.tries.unshift([0,0,0,0])]){
    const t=structuredClone(s);mutate(t.current.board);
    assert.equal(R.demonstrated(5,JSON.stringify(t)),false);
  }
  const legacy=structuredClone(s);delete legacy.current.board;legacy.current.defenseChoice=1;
  assert.equal(R.demonstrated(5,JSON.stringify(legacy)),true);
  assert.deepEqual(JSON.parse(JSON.stringify(R.decode(5,JSON.stringify(legacy)))),JSON.parse(JSON.stringify(legacy)));
  // Persistencia en CampusState sin marcar done automáticamente y con estado Competencia demostrada
  const r = S.empty();
  r.evidence[5] = JSON.stringify(s);
  const cleaned = S.clean(r);
  assert.equal(cleaned.evidence[5], r.evidence[5]);
  assert.equal(S.sessionState(cleaned, 5), 'Competencia demostrada');
  assert.equal(cleaned.done[5], undefined);
});

test('IT014 malformed v3 input is rejected before sessionState; old v1/v2 evidence is archived verbatim',()=>{
 const raw=JSON.stringify({v:3,id:0,history:[],current:{variant:'gymA',phase:4,hints:[],finished:true}});
 assert.equal(R.decode(0,raw),null);const rec=S.empty();rec.evidence[0]=raw;
 rec.done[0]=true;rec.retos[0]='resuelto';rec.notes[0]='anterior';
 const clean=S.clean(rec);assert.equal(clean.evidence[0],undefined);assert.equal(S.sessionState(clean,0),'Recorrida');assert.equal(S.stats(clean).xp,20);
 assert.equal(S.archiveEvidence(rec,0,raw),true);assert.equal(S.archiveEvidence(rec,0,raw),true);assert.equal(Object.keys(rec.evidenceArchive).length,1);assert.equal(S.clean(rec).evidenceArchive['0:0'],raw);
 for(const id of R.ids){const state=R.initial(id);assert.ok(R.decode(id,JSON.stringify(state)));state.current.variant='bad';assert.equal(R.decode(id,JSON.stringify(state)),null);}
});
test('IT014 all confirmations cannot pass D4; correct risk coverage and categories are mandatory',()=>{
 const s=R.initial(3,'sinCupon'),a=s.current;
 for(const i of [2,3,8])a.plan1[i]=a.plan2[i]=2;
 Object.assign(a,{why1:'plan inicial',why2:'ajuste',preds:{2:'55',3:'63.75',8:'41'},verdicts:{2:1,3:1,8:0},closeChoice:1,findingChoice:1,releaseChoice:1,ticketText:'cupón omitido',finished:true});
 assert.equal(R.gradeAttempt(3,a).pass,false);assert.equal(R.demonstrated(3,JSON.stringify(s)),false);
});
test('IT014 parking variants have a feasible seven-mutant battery; corrections after feedback cannot demonstrate independent mastery',()=>{
 for(const v of R.d2Variants){
  const cases=[0,v.freeMax,60,Math.min(v.maxMin,Math.ceil(v.capCents/v.hourCents)*60+60),v.maxMin,v.maxMin+1,v.freeMax+0.5].map((n,i)=>{const resident=i===3,val=R.parkingCalc(v.key,String(n),resident);return {minutes:String(n),resident,expectedRejected:val===null,expectedAmount:val===null?'':String(val/100)};});
  const s=R.initial(1,v.key),a=s.current;Object.assign(a,{partitions:'fronteras',cases,firstRunCases:structuredClone(cases),runs:1,explanations:Object.fromEntries(R.d2Mutants.map(m=>[m.id,'frontera'])),finished:true});
  assert.equal(R.gradeAttempt(1,a).pass,true,v.key);assert.equal(R.demonstrated(1,JSON.stringify(s)),true);
  a.runs=2;assert.equal(R.gradeAttempt(1,a).pass,true);assert.equal(R.demonstrated(1,JSON.stringify(s)),false);
  a.runs=1;a.firstRunCases[0].minutes='-1';assert.equal(R.demonstrated(1,JSON.stringify(s)),false);
  assert.match(R.dossier(1,JSON.stringify(s)),/Batería diseñada/);
 }
});
test('IT014 known variant is practice only; new gymnastics variants change order and critical observation',()=>{
 const all=R.d1Variants.map(v=>{const s=R.initial(0,v.key),a=s.current;Object.assign(a,{questions:[{q:'q',a:'a',b:'b'},{q:'q',a:'a',b:'b'},{q:'q',a:'a',b:'b'}],preds:R.d1Scenarios(v).map(x=>x.key),obs:R.d1Observations(v).map(x=>x.key),topRisks:[0,1,2],riskNotes:['a','b','c'],finished:true});assert.equal(R.gradeAttempt(0,a).pass,true);return a;});
 assert.equal(new Set(all.map(a=>a.variant)).size,4);assert.notDeepEqual(all[0].preds,all[2].preds);
 const state={v:3,id:0,history:all.map(a=>({...a,hints:[0]})),current:all[0]};assert.equal(R.demonstrated(0,JSON.stringify(state)),false);assert.match(R.status(0,JSON.stringify(state)),/repetición/);
});
test('IT014 restaurant C/D new hidden bugs are reproducible by minimal tickets',()=>{
 for(const [key,edit,adjust] of [['restC',{name:'Eva',shift:'21:00',guests:4},{name:'Eva',shift:'13:00',guests:4}],['restD',{name:'Ana',shift:'21:00',guests:6},{name:'Ana',shift:'13:00',guests:6}]]){
  const first={op:'create',name:'Ana',shift:'13:00',guests:4};assert.equal(R.verifyRestaurantTicket(key,1,[first,{op:'edit',target:1,...edit}]).minimal,true,key);
  assert.equal(R.verifyRestaurantTicket(key,2,[first,{op:'edit',target:1,...adjust},{op:'cancel',target:1}]).minimal,true,key);
 }
});
test('IT014 every cinema defect pair can be distinguished from reference and no duplicate pair is advertised',()=>{
 const pairs=new Set();for(const v of R.d6VariantPairs){const key=[...v.bugs].sort().join(',');assert.ok(!pairs.has(key));pairs.add(key);for(const bug of v.bugs){const [occupied,req]=({rejectedOccupies:[[],{seats:['A1'],age:25,paymentOk:false}],discountAt4:[[],{seats:['A1','A2','A3','A4'],age:25,paymentOk:true}],childAt12:[[],{seats:['A1'],age:12,paymentOk:true}],allows9:[[],{seats:R.D6_SEATS.slice(0,9),age:25,paymentOk:true}],doubleSellSeat:[['A1'],{seats:['A1'],age:25,paymentOk:true}]})[bug];assert.equal(R.cinemaDetectsBug({occupiedBefore:occupied,req},bug),true,bug);}}
});
