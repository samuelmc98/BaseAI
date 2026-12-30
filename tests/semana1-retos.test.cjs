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
    const pub = structuredClone(a); pub.releaseChoice = 0;
    assert.equal(R.gradeAttempt(3, pub).pass, false, v + ' publishing must fail');
    assert.notEqual(R.restart(3, s).current.variant, v);
  }
});

test('Day 5 (Agente IA): BVA warm-up, invented claim gate, and live bug reproduction in all 3 variants', () => {
  // Reproducir los 3 fallos ocultos en la app viva
  for (const v of R.d5Variants) {
    const sim = R.createBoardState();
    R.boardAction(sim, v, 'create', { title: 'F1', body: 'B1' });
    R.boardAction(sim, v, 'open', { id: 1 });
    R.boardAction(sim, v, 'save', { title: 'F1 editada', body: 'B2' });
    if (v === 'reopenLoss') {
      R.boardAction(sim, v, 'close');
      R.boardAction(sim, v, 'open', { id: 1 });
    } else if (v === 'undoStale') {
      R.boardAction(sim, v, 'save', { title: 'F1 v3', body: 'B3' });
      R.boardAction(sim, v, 'close');
      R.boardAction(sim, v, 'delete', { id: 1 });
      R.boardAction(sim, v, 'undo');
    }
    assert.equal(sim.bugTriggered, true, v);
    const s = R.initial(4, v);
    Object.assign(s.current, {
      warmup: ['29,99', '30,00', '30.01'],
      claims: [0, 0, 1, 2, 3, 1],
      bugReproduced: sim.bugTriggered, bugEvidence: sim.bugEvidence, bugPick: v, bugNotes: 'Reproducido',
      promptOracle: 'Verificar persistencia', promptEvidence: 'Reabrir tras editar', promptBlocked: 'Si no se observa',
      finished: true
    });
    assert.equal(R.gradeAttempt(4, s.current).pass, true, v);
    const missInv = structuredClone(s.current); missInv.claims[4] = 1;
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
    defenseChoice: 0, defenseText: 'Mantengo bloqueo hasta desactivar el cupo fantasma o mitigar en taquilla física.',
    finished: true
  });
  assert.equal(R.gradeAttempt(5, s.current).pass, true);
  // Persistencia en CampusState sin marcar done automáticamente y con estado Competencia demostrada
  const r = S.empty();
  r.evidence[5] = JSON.stringify(s);
  const cleaned = S.clean(r);
  assert.equal(cleaned.evidence[5], r.evidence[5]);
  assert.equal(S.sessionState(cleaned, 5), 'Competencia demostrada');
  assert.equal(cleaned.done[5], undefined);
});
