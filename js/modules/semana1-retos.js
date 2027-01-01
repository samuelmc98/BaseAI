// IT-013 · Rediseño interactivo completo de la Semana 1 (Días 1–6).
// Simuladores locales sin red, sin fugas de solución y con 3 estados visibles.
window.BaseIA = window.BaseIA || {};
BaseIA.Semana1Retos = (() => {
  'use strict';
  const VERSION = 3, MAX_ATTEMPTS = 30;
  const ids = [0, 1, 2, 3, 4, 5];
  const titles = {
    0: 'La reunión antes de programar',
    1: 'Cazar siete versiones defectuosas',
    2: 'Tres quejas y ningún dato',
    3: 'Versión C con el reloj en contra',
    4: 'Auditar a un agente de IA',
    5: 'Auditoría completa de un producto nuevo'
  };
  const durations = { 0: '45 min', 1: '45 min', 2: '50 min', 3: '50 min', 4: '45 min', 5: '75 min' };

  const clone = x => JSON.parse(JSON.stringify(x));
  const visible = s => typeof s === 'string' && /[\p{L}\p{N}]/u.test(s);
  const money = c => (c / 100).toFixed(2).replace('.', ',') + ' €';
  const parseMoney = s => /^\d{1,5}(?:[.,]\d{1,2})?$/.test(String(s ?? '').trim())
    ? Math.round(Number(String(s).trim().replace(',', '.')) * 100) : NaN;
  const parseMoneyOrBlock = s => {
    const t = String(s ?? '').trim();
    if (/^(?:bloquead[oa]|blocked)$/i.test(t)) return 'BLOCKED';
    return parseMoney(t);
  };
  const parseDecimal = s => {
    const t = String(s ?? '').trim().replace(',', '.');
    return /^-?\d+(?:\.\d+)?$/.test(t) ? Number(t) : NaN;
  };
  const parseStrictInt = s => /^-?\d+$/.test(String(s ?? '').trim()) ? Number(String(s).trim()) : NaN;

  // =========================================================================
  // DÍA 1 · GIMNASIO (45 min)
  // =========================================================================
  const d1Variants = [
    { key: 'gymA', cap: 12, cancelH: 2, unpaidD: 5, waitMax: 3 },
    { key: 'gymB', cap: 15, cancelH: 3, unpaidD: 7, waitMax: 4 },
    { key: 'gymC', cap: 9, cancelH: 4, unpaidD: 2, waitMax: 2 },
    { key: 'gymD', cap: 18, cancelH: 1, unpaidD: 10, waitMax: 5 }
  ];
  const d1Ambiguities = [
    'Plazo exacto de cancelación («con antelación» no define horas ni si el límite entra).',
    'Funcionamiento de la lista de espera (¿el primero entra solo o requiere confirmar?).',
    'Definición de cuota impagada (¿desde el día 1 o tras un margen de días vencidos?).',
    'Reservas repetidas (¿un socio puede reservar varias plazas en la misma clase?).',
    'Límite de la lista de espera (¿cuántas personas caben en espera?).'
  ];
  const d1PredOpts = ['Confirmada', 'En espera', 'Cancelada', 'Rechazada'];
  const d1ObsOpts = ['Cumple', 'Defecto', 'Sin evidencia sobre la lista', 'Falta una regla'];
  function d1Scenarios(v) {
    const list = [
      { text: `Hay ${v.cap - 1} reservas de ${v.cap}. Un socio al día reserva.`, key: 0 },
      { text: `La clase está llena (${v.cap}/${v.cap}) y la lista de espera vacía. Un socio al día reserva.`, key: 1 },
      { text: `Clase llena (${v.cap}/${v.cap}) y ya hay ${v.waitMax} en espera. Otro socio intenta reservar.`, key: 3 },
      { text: `Un socio cancela exactamente ${v.cancelH} h 00 min antes de la clase.`, key: 2 },
      { text: `Un socio cancela ${v.cancelH - 1} h 59 min antes de la clase.`, key: 3 },
      { text: `Hay plaza. Un socio tiene un recibo vencido hace exactamente ${v.unpaidD} días e intenta reservar.`, key: 0 },
      { text: `Hay plaza. Un socio tiene un recibo vencido hace ${v.unpaidD + 1} días e intenta reservar.`, key: 3 },
      { text: `Hay plaza. Un socio ya inscrito en esta clase intenta reservar otra plaza en la misma clase.`, key: 3 }
    ];
    return v.key==='gymC'?[list[5],list[0],list[3],list[7],list[2],list[1],list[4],list[6]]:v.key==='gymD'?[list[4],list[6],list[1],list[0],list[7],list[3],list[5],list[2]]:list;
  }
  function d1Observations(v) {
    const list = [
      { text: `Con ${v.cap - 1} reservas, un socio al día reserva y el contador marca ${v.cap}.`, key: 0 },
      { text: `Con ${v.cap} de ${v.cap}, otro socio recibe «Confirmada».`, key: 1 },
      { text: `Cancelar a ${v.cancelH} h exactas se rechaza.`, key: 1 },
      { text: `Cancelar a ${v.cancelH - 1} h 59 min se rechaza.`, key: 0 },
      { text: `Con un recibo vencido hace ${v.unpaidD} días, se puede reservar.`, key: 0 },
      { text: 'Tras cancelar aparece «Cancelada»; no se ha mirado la lista de espera.', key: 2, critical: true },
      { text: `Con ${v.waitMax} en espera, el siguiente es rechazado.`, key: 0 },
      { text: 'La confirmación llega en inglés.', key: 3 }
    ];
    return v.key==='gymC'?[list[5],list[3],list[7],list[2],list[0],list[4],list[6],list[1]]:v.key==='gymD'?[list[7],list[2],list[4],list[6],list[0],list[1],list[5],list[3]]:list;
  }
  const d1Risks = [
    'Sobreventa de plazas por encima del aforo físico de la sala.',
    'Bloqueo indebido de cancelaciones válidas en el límite exacto.',
    'Lista de espera rota tras una cancelación (el primero no entra).',
    'Socios morosos reservando plazas mientras otros quedan fuera.',
    'Confirmación enviada en otro idioma sin criterio acordado.',
    'Doble reserva del mismo socio ocupando dos plazas.'
  ];

  // =========================================================================
  // DÍA 2 · APARCAMIENTO / MUTATION TESTING (45 min)
  // =========================================================================
  const d2Variants = [
    { key: 'parkA', freeMax: 30, hourCents: 200, capCents: 1800, maxMin: 1440 },
    { key: 'parkB', freeMax: 20, hourCents: 300, capCents: 2400, maxMin: 1440 },
    { key: 'parkC', freeMax: 15, hourCents: 250, capCents: 1500, maxMin: 720 },
    { key: 'parkD', freeMax: 45, hourCents: 400, capCents: 2000, maxMin: 960 },
    { key: 'parkE', freeMax: 10, hourCents: 350, capCents: 1400, maxMin: 600 },
    { key: 'parkF', freeMax: 25, hourCents: 150, capCents: 1200, maxMin: 1080 }
  ];
  const d2Mutants = [
    { id: 'M1', name: 'Versión defectuosa 1', rule: 'Tramo gratuito hasta el límite incluido' },
    { id: 'M2', name: 'Versión defectuosa 2', rule: 'Cálculo de horas empezadas en horas exactas' },
    { id: 'M3', name: 'Versión defectuosa 3', rule: 'Descuento residente aplicado después del máximo' },
    { id: 'M4', name: 'Versión defectuosa 4', rule: 'Rechazo del límite inferior (0 minutos)' },
    { id: 'M5', name: 'Versión defectuosa 5', rule: 'Aceptación del límite superior definido' },
    { id: 'M6', name: 'Versión defectuosa 6', rule: 'Rechazo justo por encima del máximo definido' },
    { id: 'M7', name: 'Versión defectuosa 7', rule: 'Solo se admiten minutos enteros (rechazar decimales)' }
  ];
  /** Oráculo y mutantes del Día 2. Devuelve céntimos o null si rechaza. */
  function parkingCalc(variantKey, minutesRaw, resident, mutantId = null) {
    const v = d2Variants.find(x => x.key === variantKey) || d2Variants[0];
    const txt = String(minutesRaw ?? '').trim();
    const isInt = /^-?\d+$/.test(txt);
    const dec = parseDecimal(txt);
    let m;
    if (mutantId === 'M7') {
      if (!Number.isFinite(dec)) return null;
      m = dec;
    } else {
      if (!isInt) return null;
      m = Number(txt);
    }
    const minAllowed = mutantId === 'M4' ? 0 : 1;
    const maxAllowed = mutantId === 'M5' ? v.maxMin - 1 : mutantId === 'M6' ? v.maxMin + 1 : v.maxMin;
    if (m < minAllowed || m > maxAllowed) return null;
    if (mutantId === 'M1' ? m < v.freeMax : m <= v.freeMax) return 0;
    const hours = mutantId === 'M2' ? Math.floor(m / 60) + 1 : Math.ceil(m / 60);
    const raw = hours * v.hourCents;
    if (mutantId === 'M3') {
      const afterRes = resident ? Math.round(raw / 2) : raw;
      return Math.min(afterRes, v.capCents);
    }
    const capped = Math.min(raw, v.capCents);
    return resident ? Math.round(capped / 2) : capped;
  }
  function evaluateParkingBattery(variantKey, cases) {
    const oracleResults = cases.map(c => {
      const trueVal = parkingCalc(variantKey, c.minutes, !!c.resident, null);
      const userVal = c.expectedRejected ? null : parseMoney(c.expectedAmount);
      return { trueVal, userVal, oracleOk: trueVal === userVal };
    });
    const killed = {};
    for (const mut of d2Mutants) {
      killed[mut.id] = null;
      for (let i = 0; i < cases.length; i++) {
        const c = cases[i];
        const trueVal = oracleResults[i].trueVal;
        const mutVal = parkingCalc(variantKey, c.minutes, !!c.resident, mut.id);
        if (mutVal !== trueVal) {
          killed[mut.id] = { caseIndex: i, trueVal, mutVal };
          break;
        }
      }
    }
    return {
      oracleResults,
      allOracleOk: cases.length > 0 && oracleResults.every(r => r.oracleOk),
      killed,
      killedCount: Object.values(killed).filter(Boolean).length
    };
  }

  // =========================================================================
  // DÍA 3 · RESTAURANTE INTERACTIVO + VERIFICADOR DE PASOS MÍNIMOS (50 min)
  // =========================================================================
  const d3Variants = [
    { key: 'restA', complaint1: '«Cambié una reserva y sigue la hora antigua»', complaint2: '«Dice que está lleno y alguien canceló»', complaint3: '«Me ha cortado el apellido»' },
    { key: 'restB', complaint1: '«Actualicé nombre y comensales y sigue el número antiguo»', complaint2: '«Cambié de turno, cancelé y el turno sigue ocupado»', complaint3: '«Me ha cortado el apellido»' },
    { key: 'restC', complaint1: '«Cambié el titular y el turno; sigue el nombre anterior»', complaint2: '«Renombré y cancelé una reserva, pero no se liberan plazas»', complaint3: '«Me ha cortado el apellido»' },
    { key: 'restD', complaint1: '«Cambié turno y comensales, pero se guardó la cantidad antigua»', complaint2: '«Ajusté comensales y cancelé; no se liberan plazas»', complaint3: '«Me ha cortado el apellido»' }
  ];
  const D3_CAP = 20, D3_NAME_MAX = 30, D3_SHIFTS = ['13:00', '21:00'];
  function createRestaurantState() {
    return { bookings: [], nextId: 1, ghost: { '13:00': 0, '21:00': 0 }, bug1Triggered: false, bug2Triggered: false, log: [] };
  }
  function restaurantOccupied(st, shift) {
    const active = st.bookings.filter(b => !b.cancelled && b.shift === shift).reduce((s, b) => s + b.guests, 0);
    return active + (st.ghost[shift] || 0);
  }
  function applyRestaurantStep(st, variantKey, step) {
    if (!step || !['create', 'edit', 'cancel'].includes(step.op)) return { ok: false, msg: 'Acción desconocida.' };
    if (step.op === 'create') {
      const rawName = String(step.name || '').trim();
      const shift = D3_SHIFTS.includes(step.shift) ? step.shift : '13:00';
      const guests = parseStrictInt(step.guests);
      if (!visible(rawName) || !Number.isInteger(guests) || guests < 1 || guests > D3_CAP)
        return { ok: false, msg: 'Datos inválidos (nombre visible y 1–20 comensales).' };
      const occ = restaurantOccupied(st, shift);
      if (occ + guests > D3_CAP) {
        const msg = `Turno ${shift} lleno (${occ}/${D3_CAP} plazas ocupadas). Rechazada.`;
        st.log.push(msg);
        return { ok: false, msg };
      }
      const savedName = rawName.slice(0, D3_NAME_MAX);
      const b = { id: st.nextId++, name: savedName, shift, guests, edited: false, shifted: false, cancelled: false };
      st.bookings.push(b);
      const cutNote = rawName.length > D3_NAME_MAX ? ' (nombre ajustado a 30 caracteres)' : '';
      const msg = `Reserva #${b.id} creada: ${b.name} · ${b.shift} · ${b.guests} comensales${cutNote}. Aforo ${shift}: ${restaurantOccupied(st, shift)}/${D3_CAP}.`;
      st.log.push(msg);
      return { ok: true, msg, booking: b };
    }
    const targetId = parseStrictInt(step.target);
    const b = st.bookings.find(x => x.id === targetId && !x.cancelled);
    if (!b) return { ok: false, msg: `No existe la reserva activa #${step.target}.` };
    if (step.op === 'edit') {
      const rawName = String(step.name || b.name).trim();
      const newShift = D3_SHIFTS.includes(step.shift) ? step.shift : b.shift;
      const newGuests = parseStrictInt(step.guests);
      if (!visible(rawName) || !Number.isInteger(newGuests) || newGuests < 1 || newGuests > D3_CAP)
        return { ok: false, msg: 'Datos de edición inválidos.' };
      const savedName = rawName.slice(0, D3_NAME_MAX);
      const nameChanged = savedName !== b.name;
      const shiftChanged = newShift !== b.shift;
      const guestsChanged = newGuests !== b.guests;
      const occTarget = restaurantOccupied(st, newShift) - (newShift === b.shift ? b.guests : 0);
      if (occTarget + newGuests > D3_CAP) {
        const msg = `No caben ${newGuests} comensales en ${newShift}.`;
        st.log.push(msg);
        return { ok: false, msg };
      }
      const priorName=b.name;
      b.name = savedName;
      if (variantKey === 'restA') {
        if (shiftChanged && guestsChanged) {
          // Defecto oculto A1: al cambiar hora y comensales a la vez, la hora vuelve atrás.
          b.guests = newGuests;
          st.bug1Triggered = true;
        } else {
          b.shift = newShift;
          b.guests = newGuests;
        }
      } else if(variantKey==='restC'){
        b.shift=newShift;b.guests=newGuests;if(nameChanged&&shiftChanged){b.name=priorName;st.bug1Triggered=true;}
      } else if(variantKey==='restD'){
        b.shift=newShift;if(shiftChanged&&guestsChanged){st.bug1Triggered=true;}else b.guests=newGuests;
      } else {
        if (nameChanged && guestsChanged) {
          // Defecto oculto B1: al cambiar nombre y comensales a la vez, comensales vuelve atrás.
          b.shift = newShift;
          st.bug1Triggered = true;
        } else {
          b.shift = newShift;
          b.guests = newGuests;
        }
      }
      b.edited = true;
      if (shiftChanged) b.shifted = true;
      if(nameChanged)b.renamed=true;if(guestsChanged)b.resized=true;
      const msg = `Reserva #${b.id} guardada → ${b.name} · ${b.shift} · ${b.guests} comensales. Aforo ${b.shift}: ${restaurantOccupied(st, b.shift)}/${D3_CAP}.`;
      st.log.push(msg);
      return { ok: true, msg };
    }
    // cancel
    b.cancelled = true;
    const triggerGhost = variantKey === 'restA' ? b.edited : variantKey==='restC'?b.renamed:variantKey==='restD'?b.resized:b.shifted;
    if (triggerGhost) {
      st.ghost[b.shift] += b.guests;
      st.bug2Triggered = true;
    }
    const msg = `Reserva #${b.id} cancelada. Aforo ${b.shift}: ${restaurantOccupied(st, b.shift)}/${D3_CAP}.`;
    st.log.push(msg);
    return { ok: true, msg };
  }
  function replayRestaurantSteps(variantKey, stepList) {
    const st = createRestaurantState();
    for (const step of stepList) applyRestaurantStep(st, variantKey, step);
    return st;
  }
  function verifyRestaurantTicket(variantKey, bugNumber, stepList) {
    if (!Array.isArray(stepList) || !stepList.length || stepList.length > 8)
      return { reproduced: false, minimal: false, extraStep: null, log: [] };
    const flag = bugNumber === 1 ? 'bug1Triggered' : 'bug2Triggered';
    const full = replayRestaurantSteps(variantKey, stepList);
    if (!full[flag]) return { reproduced: false, minimal: false, extraStep: null, log: full.log };
    // Comprobar minimalidad: quitar cada paso y re-ejecutar desde cero.
    for (let k = 0; k < stepList.length; k++) {
      const sub = stepList.filter((_, idx) => idx !== k);
      if (replayRestaurantSteps(variantKey, sub)[flag]) {
        return { reproduced: true, minimal: false, extraStep: k + 1, log: full.log };
      }
    }
    return { reproduced: true, minimal: true, extraStep: null, log: full.log };
  }

  // =========================================================================
  // DÍA 4 · VERSIÓN C CON EL RELOJ EN CONTRA (50 min)
  // =========================================================================
  const d4Budget = 25;
  const d4Variants = ['sinCupon', 'acumula', 'sinStock'];
  const d4Roles = ['Descartar', 'Humo', 'Confirmación', 'Regresión'];
  const d4Catalog = [
    { title: 'Abrir la tienda y ver precios', minutes: 2, kind: 'ui', uiOk: 'Precios visibles' },
    { title: 'Comprar un producto (1 × 10 €)', minutes: 3, kind: 'money', euros: 10, units: 1, coupon: false },
    { title: 'INC-01 · 50 € sin cupón', minutes: 3, kind: 'money', euros: 50, units: 1, coupon: false },
    { title: 'INC-02 · 75 € sin cupón', minutes: 3, kind: 'money', euros: 75, units: 1, coupon: false },
    { title: '50,01 € sin cupón', minutes: 3, kind: 'money', euros: 50.01, units: 1, coupon: false },
    { title: '74,99 € sin cupón', minutes: 3, kind: 'money', euros: 74.99, units: 1, coupon: false },
    { title: '4 unidades (4 × 10 €)', minutes: 3, kind: 'money', euros: 10, units: 4, coupon: false },
    { title: '5 unidades (5 × 10 €)', minutes: 3, kind: 'stock', euros: 10, units: 5, coupon: false },
    { title: '40 € con cupón', minutes: 3, kind: 'money', euros: 40, units: 1, coupon: true },
    { title: '80 € con cupón', minutes: 3, kind: 'money', euros: 80, units: 1, coupon: true },
    { title: 'Cambiar idioma', minutes: 5, kind: 'ui', uiOk: 'Idioma actualizado' },
    { title: 'Historial de pedidos', minutes: 8, kind: 'ui', uiOk: 'Historial visible' }
  ];
  const d4FindingByVariant = { sinCupon: 1, acumula: 2, sinStock: 3 };
  const d4CaseByVariant = { sinCupon: 8, acumula: 9, sinStock: 7 };
  function cartC(euros, unidades, cupon, defecto = null) {
    if (unidades > 4 && defecto !== 'sinStock') return null;
    const subtotal = Math.round(euros * 100) * unidades;
    const promo = subtotal > 5000 ? 15 : 0;
    const extra = cupon && defecto !== 'sinCupon' ? 10 : 0;
    const pct = defecto === 'acumula' ? promo + extra : Math.max(promo, extra);
    const portes = subtotal >= 7500 ? 0 : 500;
    return subtotal - Math.round((subtotal * pct) / 100) + portes;
  }
  const d4Selected = roles => d4Catalog.map((_, i) => i).filter(i => roles[i] > 0);
  const d4Minutes = roles => d4Selected(roles).reduce((s, i) => s + d4Catalog[i].minutes, 0);
  const d4Expected = item => item.kind === 'ui' ? item.uiOk : (cartC(item.euros, item.units, item.coupon, null) ?? 'BLOCKED');
  const d4Observed = (item, variant) => item.kind === 'ui' ? item.uiOk : (cartC(item.euros, item.units, item.coupon, variant) ?? 'BLOCKED');
  const d4Format = v => v === 'BLOCKED' ? 'Bloqueado' : typeof v === 'number' ? money(v) : String(v);

  // =========================================================================
  // DÍA 5 · AUDITAR A UN AGENTE DE IA (45 min · Fichas de incidencias)
  // =========================================================================
  const d5Variants = ['reopenLoss', 'bodyWipesTitle', 'undoStale'];
  const d5ClaimOpts = ['Respaldada', 'Sin evidencia', 'Exagerada', 'Inventada'];
  const d5Claims = [
    { text: '«Al crear, la ficha aparece en la lista.»', key: 0 },
    { text: '«La ficha borrada desaparece de la lista.»', key: 0 },
    { text: '«La edición se conserva.»', key: 1 },
    { text: '«Nunca se crean fichas sin título.»', key: 2 },
    { text: '«Deshacer el borrado funciona.»', key: 3, critical: true },
    { text: '«No hay pérdidas de datos.»', key: 1 }
  ];
  const d5BugChoices = [
    { key: 'reopenLoss', label: 'El título editado se pierde al cerrar y reabrir la ficha' },
    { key: 'bodyWipesTitle', label: 'Editar el detalle de una ficha borra su título al guardar' },
    { key: 'undoStale', label: 'Deshacer tras borrar recupera una versión antigua y pierde la última edición' }
  ];
  function createBoardState() {
    return { items: [], nextId: 1, openId: null, deleted: null, bugTriggered: false, bugEvidence: '' };
  }
  function boardAction(st, variant, op, payload = {}) {
    if (op === 'create') {
      const title = String(payload.title || '').trim();
      const body = String(payload.body || '').trim();
      if (!visible(title)) return { ok: false, msg: 'Falta el título.' };
      const item = { id: st.nextId++, title, persistedTitle: title, body, history: [{ title, body }] };
      st.items.push(item);
      return { ok: true, msg: `Ficha #${item.id} creada: «${item.title}».` };
    }
    if (op === 'open') {
      const item = st.items.find(x => x.id === payload.id);
      if (!item) return { ok: false, msg: 'Ficha no encontrada.' };
      st.openId = item.id;
      if (variant === 'reopenLoss' && item.title !== item.persistedTitle) {
        const lost = item.title;
        item.title = item.persistedTitle;
        st.bugTriggered = true;
        st.bugEvidence = `Al reabrir #${item.id}, el título «${lost}» volvió a «${item.persistedTitle}».`;
        return { ok: true, msg: `Ficha #${item.id} abierta. Título mostrado: «${item.title}».` };
      }
      return { ok: true, msg: `Ficha #${item.id} abierta: «${item.title}».` };
    }
    if (op === 'save') {
      const item = st.items.find(x => x.id === st.openId);
      if (!item) return { ok: false, msg: 'Abre una ficha antes de guardar.' };
      const newTitle = String(payload.title ?? item.title).trim();
      const newBody = String(payload.body ?? item.body).trim();
      if (!visible(newTitle)) return { ok: false, msg: 'Falta el título.' };
      const bodyChanged = newBody !== item.body;
      item.title = newTitle;
      item.body = newBody;
      if (variant === 'reopenLoss') {
        // Muestra el título nuevo en lista, pero no actualiza persistedTitle.
      } else if (variant === 'bodyWipesTitle' && bodyChanged) {
        item.title = '';
        item.persistedTitle = '';
        st.bugTriggered = true;
        st.bugEvidence = `Al guardar el detalle editado de #${item.id}, el título quedó vacío.`;
      } else {
        item.persistedTitle = newTitle;
      }
      item.history.push({ title: item.title, body: item.body });
      return { ok: true, msg: `Cambios guardados en ficha #${item.id} (título actual: «${item.title || '(vacío)'}»).` };
    }
    if (op === 'close') {
      st.openId = null;
      return { ok: true, msg: 'Has vuelto a la lista.' };
    }
    if (op === 'delete') {
      const idx = st.items.findIndex(x => x.id === payload.id);
      if (idx < 0) return { ok: false, msg: 'Ficha no encontrada.' };
      const [removed] = st.items.splice(idx, 1);
      st.deleted = removed;
      if (st.openId === removed.id) st.openId = null;
      return { ok: true, msg: `Ficha #${removed.id} borrada.` };
    }
    if (op === 'undo') {
      if (!st.deleted) return { ok: false, msg: 'No hay ningún borrado pendiente de deshacer.' };
      const restored = clone(st.deleted);
      st.deleted = null;
      if (variant === 'undoStale' && restored.history.length >= 2) {
        const latest = restored.history.at(-1);
        const old = restored.history[0];
        if (latest.title !== old.title || latest.body !== old.body) {
          restored.title = old.title;
          restored.persistedTitle = old.title;
          restored.body = old.body;
          st.bugTriggered = true;
          st.bugEvidence = `Deshacer recuperó «${old.title}» (${old.body || 'sin detalle'}) en vez de «${latest.title}».`;
        }
      }
      st.items.push(restored);
      return { ok: true, msg: `Borrado deshecho: ficha #${restored.id} («${restored.title}») restaurada.` };
    }
    return { ok: false, msg: 'Acción no válida.' };
  }

  // =========================================================================
  // DÍA 6 · TAQUILLA DE CINE INTEGRADORA (75 min, SIN PISTAS)
  // =========================================================================
  const D6_SEATS = ['A1','A2','A3','A4','A5','A6','B1','B2','B3','B4','B5','B6'];
  const d6VariantPairs = [
    { key: 'cine0', bugs: ['rejectedOccupies', 'discountAt4'] },
    { key: 'cine1', bugs: ['childAt12', 'allows9'] },
    { key: 'cine2', bugs: ['doubleSellSeat', 'rejectedOccupies'] },
    { key: 'cine3', bugs: ['childAt12', 'discountAt4'] },
    { key: 'cine4', bugs: ['allows9', 'doubleSellSeat'] },
    { key: 'cine5', bugs: ['childAt12', 'rejectedOccupies'] },
    { key: 'cine6', bugs: ['discountAt4', 'doubleSellSeat'] },
    { key: 'cine7', bugs: ['allows9', 'discountAt4'] }
  ];
  const d6BugCatalog = {
    rejectedOccupies: 'Un pago rechazado deja ocupadas las butacas seleccionadas',
    discountAt4: 'Se aplica el 10 % de descuento con 4 entradas (debe ser desde 5)',
    childAt12: 'Se cobra tarifa infantil (6 €) con 12 años exactos (solo menores de 12)',
    allows9: 'Se permite comprar 9 entradas en una operación (máximo 8)',
    doubleSellSeat: 'Se permite vender una butaca que ya estaba ocupada'
  };
  // IT-024. Only attempts started under this rubric have a board.
  const newBoard=()=>({links:[[null,null,null],[null,null,null]],risk:null,locked:false,tries:[]});
  const validBoard=b=>obj(b)&&exact(b.links,2,row=>exact(row,3,(x,i)=>choiceVal(x,i===2?1:4)))&&choiceVal(b.risk,2)
    &&typeof b.locked==='boolean'&&arr(b.tries,3,t=>exact(t,4,x=>int(x,0,2)));
  const impacts=[
    'Un rechazo reduce el aforo disponible.',
    'Se cobra menos antes del umbral de grupo.',
    'Se aplica una tarifa infantil a un adulto de 12 años.',
    'Una compra supera el límite por operación.',
    'Dos clientes reciben la misma butaca.'
  ];
  const gates=[
    'Vender A1 dos veces. La segunda venta debe fallar.',
    'Rechazar el pago y verificar que A1 sigue libre.',
    'Aceptar ocho entradas y rechazar nueve sin ocupar plazas.',
    'Cobrar 6 € a los 11 años y 9 € a los 12.',
    'Cuatro adultos pagan 36 € y cinco pagan 40,50 €.'
  ];
  const protection=['Prometida para mañana','Verificada en la versión actual'];
  const finalChoices=['Bloquear la venta','Abrir la venta con supervisión manual','Mostrar solo horarios sin vender'];
  const risks=['La fecha garantiza la corrección.','Queda riesgo al reactivar ventas. Repetir ambos casos y detener la venta si reaparece un fallo.','El aviso a clientes elimina los fallos.'];
  const fieldNames=['Consecuencia observada','Prueba y resultado exigido para reabrir','Estado de la corrección de venta'];
  const initialChoices=['Publicar tal cual','Bloquear publicación','Publicar solo con mitigación documentada'];
  const scenarios=[
    {
      text:'Consignas · R17 deja cero plazas libres tras cancelar la única reserva. R21 abre las puertas 2 y 3 con el PIN de la 2. Operaciones promete liberar plazas mañana. Cancelar debe devolver la plaza y cada PIN debe abrir solo su puerta.',
      fields:[
        ['R17 · Resultado exigido','Se envía un correo.','Una plaza libre tras cancelar.','Cero plazas libres tras cancelar.'],
        ['R21 · Prueba de acceso','Abrir la 2 sin comprobar la 3.','Denegar ambas puertas.','Con el PIN de la 2, abrir la 2 y denegar la 3.'],
        ['Regresión de reservas','Una reserva vigente conserva su plaza.','El PIN aparece en pantalla.','El correo llega antes.'],
        ['Alcance del piloto','Abrir con liberación manual.','Bloquear el piloto.','Abrir solo con aviso.']
      ],key:[1,2,0,1],
      reason:'R17 debe devolver una plaza sin perder reservas vigentes. En R21, el PIN debe abrir la 2 y rechazar la 3. La promesa deja el acceso expuesto. Bloquea el piloto.',
      hints:['Separa lo observado de lo prometido.','La intervención afecta al aforo. ¿Qué prueba protege la puerta 3?']
    },
    {
      text:'Biblioteca · Una ampliación de préstamo cambia también la fecha de otro lector. La consulta de catálogo se ha aislado y probado sin escritura, incluso por enlace directo. Solo se autoriza el servicio de lectura si queda aislado. Aún no hay parche.',
      fields:[
        ['Comprobación de aislamiento','Cambiar ambas fechas.','Enviar el recibo.','Modificar solo el préstamo elegido.'],
        ['Protección comprobada','Catálogo sin escritura.','Renovación reparada.','Parches futuros.'],
        ['Condición de parada','Una búsqueda sin resultados.','La consulta modifica datos.','Un lector cierra sesión.'],
        ['Servicio autorizado','Solo consulta con vigilancia.','Renovar con advertencia.','Renovar por enlace directo.']
      ],key:[2,0,1,0],
      reason:'El aislamiento probado permite consultar. Detén el servicio si una lectura escribe datos. Antes de renovar, verifica que solo cambie el préstamo elegido.',
      hints:['Distingue acceso de lectura y escritura.','¿Qué operación quedó realmente aislada?']
    }
  ];
  const scenarioOf=a=>scenarios[d6VariantPairs.findIndex(v=>v.key===a.variant)%2];
  const matchesTransfer=a=>scenarioOf(a).key.every((x,i)=>a.board.tries.at(-1)?.[i]===x);
  function defenseOK(a){
    const b=a.board;
    return validBoard(b)&&b.locked&&[0,2].includes(a.defenseChoice)&&b.risk===1&&b.links.every(([impact,gate,proof],i)=>{
      const bug=Object.keys(d6BugCatalog).indexOf(a.ticketBugs[i]);
      return impact===bug&&gate===[1,4,3,2,0][bug]&&proof===0;
    });
  }
  function cinemaCalc(occupiedList, req, activeBugs = []) {
    const occupied = new Set(occupiedList || []);
    const seats = Array.from(new Set((req.seats || []).filter(s => D6_SEATS.includes(s))));
    const qty = seats.length;
    const age = parseStrictInt(req.age);
    const payOk = !!req.paymentOk;
    if (qty < 1 || !Number.isInteger(age) || age < 0 || age > 120) {
      return { status: 'Rechazada', reason: 'Datos inválidos', totalCents: null, occupiedAfter: [...occupied] };
    }
    const maxQty = activeBugs.includes('allows9') ? 9 : 8;
    if (qty > maxQty) {
      return { status: 'Rechazada', reason: 'Máximo 8 entradas por compra', totalCents: null, occupiedAfter: [...occupied] };
    }
    const hasOverlap = seats.some(s => occupied.has(s));
    if (hasOverlap && !activeBugs.includes('doubleSellSeat')) {
      return { status: 'Rechazada', reason: 'Butaca ya ocupada', totalCents: null, occupiedAfter: [...occupied] };
    }
    if (!payOk) {
      if (activeBugs.includes('rejectedOccupies')) seats.forEach(s => occupied.add(s));
      return { status: 'Rechazada', reason: 'Pago rechazado', totalCents: null, occupiedAfter: [...occupied] };
    }
    const isChild = activeBugs.includes('childAt12') ? age <= 12 : age < 12;
    const unit = isChild ? 600 : 900;
    const subtotal = unit * qty;
    const discountThreshold = activeBugs.includes('discountAt4') ? 4 : 5;
    const discount = qty >= discountThreshold ? Math.round(subtotal * 10 / 100) : 0;
    seats.forEach(s => occupied.add(s));
    return { status: 'Confirmada', reason: 'Venta confirmada', totalCents: subtotal - discount, occupiedAfter: [...occupied] };
  }
  function cinemaDetectsBug(caseRecord, bugKey) {
    const oracle = cinemaCalc(caseRecord.occupiedBefore, caseRecord.req, []);
    const onlyBug = cinemaCalc(caseRecord.occupiedBefore, caseRecord.req, [bugKey]);
    return oracle.status !== onlyBug.status ||
      oracle.totalCents !== onlyBug.totalCents ||
      oracle.occupiedAfter.length !== onlyBug.occupiedAfter.length;
  }

  // =========================================================================
  // ESTADO, PERSISTENCIA, VALIDACIÓN Y CALIFICACIÓN (v: 3)
  // =========================================================================
  function defaultVariant(id, index = 0) {
    if (id === 0) return d1Variants[index % d1Variants.length].key;
    if (id === 1) return d2Variants[index % d2Variants.length].key;
    if (id === 2) return d3Variants[index % d3Variants.length].key;
    if (id === 3) return d4Variants[index % d4Variants.length];
    if (id === 4) return d5Variants[index % d5Variants.length];
    return d6VariantPairs[index % d6VariantPairs.length].key;
  }
  function makeAttempt(id, variant) {
    const v = variant || defaultVariant(id, 0);
    if (id === 0) return { variant: v, phase: 0, hints: [], questions: [{ q: '', a: '', b: '' }, { q: '', a: '', b: '' }, { q: '', a: '', b: '' }], selfChecks: [], preds: Array(8).fill(null), obs: Array(8).fill(null), topRisks: [], riskNotes: ['', '', ''], finished: false };
    if (id === 1) return { variant: v, phase: 0, hints: [], partitions: '', cases: [{ minutes: '30', resident: false, expectedRejected: false, expectedAmount: '0' }], runs: 0, explanations: {}, finished: false };
    if (id === 2) return { variant: v, phase: 0, hints: [], warmup: null, warmupWhy: '', explorerLog: [], ticket1: { steps: [], expected: '', observed: '', severity: 'Alta', priority: 'Alta', why: '' }, ticket2: { steps: [], expected: '', observed: '', severity: 'Alta', priority: 'Alta', why: '' }, nonBugPick: null, nonBugReply: '', finished: false };
    if (id === 3) return { variant: v, phase: 0, hints: [], plan1: Array(d4Catalog.length).fill(0), why1: '', plan2: Array(d4Catalog.length).fill(0), why2: '', preds: {}, verdicts: {}, closeChoice: null, findingChoice: null, releaseChoice: null, ticketText: '', finished: false };
    if (id === 4) return { variant: v, phase: 0, hints: [], warmup: ['', '', ''], claims: Array(6).fill(null), logEntries: [], bugReproduced: false, bugEvidence: '', boardActions: [], bugPick: null, bugNotes: '', promptOracle: '', promptEvidence: '', promptBlocked: '', finished: false };
    return { variant: v, phase: 0, hints: [], ambigPick: null, ambigQuestion: '', riskOrder: '', board:newBoard(), cases: [], ticketBugs: [null, null], ticketCases: [null, null], ticketNotes: ['', ''], releaseChoice: null, citedTickets: [false, false], defenseChoice: null, defenseText: '', finished: false };
  }
  function initial(id, variant) {
    return { v: VERSION, id, history: [], current: makeAttempt(id, variant) };
  }
  const obj = x => !!x && typeof x==='object' && !Array.isArray(x);
  const str = (x,n=4000) => typeof x==='string' && x.length<=n;
  const int = (x,min,max) => Number.isInteger(x)&&x>=min&&x<=max;
  const choiceVal=(x,max)=>x===null||int(x,0,max);
  const arr=(x,n,fn,min=0)=>Array.isArray(x)&&x.length>=min&&x.length<=n&&x.every(fn);
  const exact=(x,n,fn)=>arr(x,n,fn,n);
  const unique=x=>new Set(x).size===x.length;
  const strings=(x,n,max=4000)=>arr(x,n,v=>str(v,max));
  const seats=x=>arr(x,12,v=>D6_SEATS.includes(v))&&unique(x);
  const moneyVal=x=>x===null||int(x,0,9999999);
  const primitive=x=>str(x,200)||Number.isFinite(x);
  const boardStep=x=>obj(x)&&['create','open','save','close','delete','undo'].includes(x.op)&&obj(x.payload)&&Object.entries(x.payload).every(([k,v])=>['title','body','id'].includes(k)&&(k==='id'?int(v,1,100):str(v,500)));
  const replayBoard=(variant,actions)=>{const st=createBoardState();for(const a of actions)boardAction(st,variant,a.op,a.payload);return st;};
  const parkingCase=x=>obj(x)&&str(x.minutes,40)&&typeof x.resident==='boolean'&&typeof x.expectedRejected==='boolean'&&str(x.expectedAmount,40);
  const step=x=>obj(x)&&['create','edit','cancel'].includes(x.op)&& (x.target===undefined||primitive(x.target)) &&(x.name===undefined||str(x.name,1000))&&(x.shift===undefined||D3_SHIFTS.includes(x.shift))&&(x.guests===undefined||primitive(x.guests));
  const ticket=x=>obj(x)&&arr(x.steps,8,step)&&['expected','observed','severity','priority','why'].every(k=>str(x[k]));
  const indexMap=(x,fn)=>obj(x)&&Object.entries(x).every(([k,v])=>/^(?:[0-9]|1[01])$/.test(k)&&fn(v));
  const cineCase=x=>obj(x)&&seats(x.occupiedBefore)&&obj(x.req)&&seats(x.req.seats)&&x.req.seats.length>=1&&int(x.req.age,0,1000000000)&&typeof x.req.paymentOk==='boolean'&&obj(x.userPred)&&['Confirmada','Rechazada'].includes(x.userPred.status)&&moneyVal(x.userPred.totalCents)&&int(x.userPred.occupiedCount,0,12)&&obj(x.observed)&&['Confirmada','Rechazada'].includes(x.observed.status)&&str(x.observed.reason,200)&&moneyVal(x.observed.totalCents)&&seats(x.observed.occupiedAfter)&&typeof x.oracleMatchesUser==='boolean';
  function validateAttempt(id,a,finished=false){
    if(!obj(a)||!variantList(id).includes(a.variant)||!int(a.phase,0,[3,1,3,3,3,3][id])||!arr(a.hints,4,x=>int(x,0,3))||!unique(a.hints)||typeof a.finished!=='boolean'||(finished&&!a.finished))return false;
    if(id===0)return arr(a.questions,6,q=>obj(q)&&['q','a','b'].every(k=>str(q[k],220)),3)&&arr(a.selfChecks,5,x=>int(x,0,4))&&unique(a.selfChecks)&&exact(a.preds,8,x=>choiceVal(x,3))&&exact(a.obs,8,x=>choiceVal(x,3))&&arr(a.topRisks,3,x=>int(x,0,5))&&unique(a.topRisks)&&exact(a.riskNotes,3,x=>str(x));
    if(id===1)return str(a.partitions,1500)&&arr(a.cases,10,parkingCase,1)&&int(a.runs,0,1000000)&&obj(a.explanations)&&Object.entries(a.explanations).every(([k,v])=>d2Mutants.some(m=>m.id===k)&&str(v,180))&&(a.firstRunCases===undefined||a.firstRunCases===null||arr(a.firstRunCases,10,parkingCase,1));
    if(id===2)return choiceVal(a.warmup,8)&&str(a.warmupWhy)&&strings(a.explorerLog,12)&&ticket(a.ticket1)&&ticket(a.ticket2)&&choiceVal(a.nonBugPick,2)&&str(a.nonBugReply);
    if(id===3)return exact(a.plan1,12,x=>int(x,0,3))&&exact(a.plan2,12,x=>int(x,0,3))&&str(a.why1)&&str(a.why2)&&indexMap(a.preds,x=>str(x,40))&&indexMap(a.verdicts,x=>choiceVal(x,1))&&choiceVal(a.closeChoice,2)&&choiceVal(a.findingChoice,3)&&choiceVal(a.releaseChoice,2)&&str(a.ticketText);
    if(id===4)return exact(a.warmup,3,x=>str(x,40))&&exact(a.claims,6,x=>choiceVal(x,3))&&strings(a.logEntries,100)&&(a.boardActions===undefined||arr(a.boardActions,80,boardStep))&&typeof a.bugReproduced==='boolean'&&str(a.bugEvidence)&& (a.bugPick===null||d5Variants.includes(a.bugPick))&&['bugNotes','promptOracle','promptEvidence','promptBlocked'].every(k=>str(a[k],20000));
    return (a.board===undefined||(validBoard(a.board)&&(!a.finished||(a.board.locked&&a.board.tries.length>0))))&&choiceVal(a.ambigPick,5)&&str(a.ambigQuestion,20000)&&str(a.riskOrder,20000)&&arr(a.cases,12,cineCase)&&exact(a.ticketBugs,2,x=>x===null||Object.hasOwn(d6BugCatalog,x))&&exact(a.ticketCases,2,x=>choiceVal(x,11))&&exact(a.ticketNotes,2,x=>str(x,20000))&&choiceVal(a.releaseChoice,2)&&exact(a.citedTickets,2,x=>typeof x==='boolean')&&choiceVal(a.defenseChoice,4)&&str(a.defenseText,20000)&&(a.roomReset===undefined||typeof a.roomReset==='boolean');
  }
  function decode(id, raw) {
    if (!ids.includes(id) || typeof raw !== 'string' || raw.length > 250000) return null;
    try {
      const s=JSON.parse(raw);
      if(!obj(s)||s.v!==VERSION||s.id!==id||!arr(s.history,MAX_ATTEMPTS-1,a=>validateAttempt(id,a,true))||!validateAttempt(id,s.current))return null;
      return s;
    } catch { return null; }
  }
  function gradeAttempt(id, a) {
    if (!a || !a.finished) return null;
    const assisted = (Array.isArray(a.hints) && a.hints.length > 0) || (id===1&&(a.runs!==1 || !a.firstRunCases || JSON.stringify(a.firstRunCases)!==JSON.stringify(a.cases)));
    if (id === 0) {
      const v = d1Variants.find(x => x.key === a.variant) || d1Variants[0];
      const sc = d1Scenarios(v), ob = d1Observations(v);
      const qCount = (a.questions || []).filter(x => visible(x.q) && visible(x.a) && visible(x.b)).length;
      const predHits = sc.filter((s, i) => a.preds[i] === s.key).length;
      const obsHits = ob.filter((o, i) => a.obs[i] === o.key).length;
      const criticalIdx=ob.findIndex(o=>o.critical);
      const criticalObs = a.obs[criticalIdx] === ob[criticalIdx].key;
      const risksOk = Array.isArray(a.topRisks) && a.topRisks.length === 3 && a.riskNotes?.length===3 && a.riskNotes.every(visible);
      const pass = qCount >= 3 && predHits === 8 && obsHits >= 7 && criticalObs && risksOk;
      return {
        score: predHits + obsHits, max: 16, critical: criticalObs && predHits === 8, pass, assisted,
        summary: `Predicciones: ${predHits}/8 · Evidencias: ${obsHits}/8 (crítica «Sin evidencia»: ${criticalObs ? 'sí' : 'no'}).`,
        feedback: [
          `Reglas activas (${v.key}): ${v.cap} plazas, cancelar hasta ${v.cancelH} h antes incluidas, impago > ${v.unpaidD} días vencidos, 1 plaza/socio, máx. ${v.waitMax} en espera.`,
          'La observación «Cancelada» sin revisar lista de espera es «Sin evidencia sobre la lista», no Cumple.',
          'La confirmación en inglés es «Falta una regla» porque el requisito no fijó idioma.',
          'Tus preguntas bloqueantes y priorización de riesgos constan como «redacción pendiente de revisión».'
        ]
      };
    }
    if (id === 1) {
      const ev = evaluateParkingBattery(a.variant, a.cases || []);
      const countOk = (a.cases || []).length >= 1 && (a.cases || []).length <= 10;
      const expOk = d2Mutants.every(m => !ev.killed[m.id] || visible(a.explanations?.[m.id]));
      const pass = countOk && ev.allOracleOk && ev.killedCount === 7 && expOk;
      return {
        score: ev.killedCount, max: 7, critical: ev.allOracleOk && countOk, pass, assisted,
        summary: `Mutantes cazados: ${ev.killedCount}/7 con ${(a.cases || []).length} casos · Oráculo exacto: ${ev.allOracleOk ? 'sí' : 'no'}.`,
        feedback: [
          ...d2Mutants.map(m => `${m.id}: ${ev.killed[m.id] ? 'Cazado por caso #' + (ev.killed[m.id].caseIndex + 1) : 'Sobrevivió'} — ${m.rule}.`),
          'Tus particiones y explicaciones figuran como «redacción pendiente de revisión».'
        ]
      };
    }
    if (id === 2) {
      const warmOk = a.warmup === 0;
      const r1 = verifyRestaurantTicket(a.variant, 1, a.ticket1?.steps || []);
      const r2 = verifyRestaurantTicket(a.variant, 2, a.ticket2?.steps || []);
      const nonBugOk = a.nonBugPick === 2 && visible(a.nonBugReply);
      const textOk = visible(a.ticket1?.expected) && visible(a.ticket1?.observed) && visible(a.ticket2?.expected) && visible(a.ticket2?.observed);
      const score = Number(warmOk) + Number(r1.reproduced && r1.minimal) + Number(r2.reproduced && r2.minimal) + Number(nonBugOk);
      const pass = score === 4 && textOk;
      return {
        score, max: 4, critical: r1.reproduced && r1.minimal && r2.reproduced && r2.minimal, pass, assisted,
        summary: `Calentamiento: ${warmOk ? 'OK' : 'fallo'} · Ticket 1: ${r1.reproduced ? (r1.minimal ? 'reproducible y mínimo' : 'sobra paso #' + r1.extraStep) : 'no reproduce'} · Ticket 2: ${r2.reproduced ? (r2.minimal ? 'reproducible y mínimo' : 'sobra paso #' + r2.extraStep) : 'no reproduce'} · No-defecto: ${nonBugOk ? 'OK' : 'revisar'}.`,
        feedback: [
          a.variant === 'restA'
            ? 'Fallos ocultos de esta variante: la hora vuelve atrás solo al editar hora y comensales a la vez; cancelar una reserva previamente editada deja plazas fantasma.'
            : a.variant==='restB'?'Fallos ocultos: los comensales vuelven atrás al editar nombre y comensales a la vez; cancelar tras cambiar de turno deja plazas fantasma.':a.variant==='restC'?'Fallos ocultos: nombre antiguo al cambiar titular y turno a la vez; cancelar tras renombrar deja plazas fantasma.':'Fallos ocultos: cantidad antigua al cambiar turno y comensales a la vez; cancelar tras ajustar comensales deja plazas fantasma.',
          'Cortar el apellido a 30 caracteres cumple la especificación (no es defecto).',
          'La redacción de gravedad, prioridad y respuesta a Soporte queda como «redacción pendiente de revisión».'
        ]
      };
    }
    if (id === 3) {
      const chosen = d4Selected(a.plan2 || []);
      const mins = d4Minutes(a.plan2 || []);
      const budgetOk = mins > 0 && mins <= d4Budget;
      const confirmsOk = a.plan2[2] === 2 && a.plan2[3] === 2 && chosen.filter(i=>a.plan2[i]===2).every(i=>i===2||i===3);
      const smokeOk = [0,1].some(i=>a.plan2[i]===1) && chosen.filter(i=>a.plan2[i]===1).every(i=>i===0||i===1);
      const regressionOk = [7,8,9].every(i=>a.plan2[i]===3) && chosen.filter(i=>a.plan2[i]===3).every(i=>i>=4);
      const initialPlanOk=d4Minutes(a.plan1)>0&&d4Minutes(a.plan1)<=d4Budget&&visible(a.why1)&&visible(a.why2);
      const predChecks = chosen.map(idx => {
        const item = d4Catalog[idx], exp = d4Expected(item), raw = a.preds?.[idx];
        if (item.kind === 'ui') return raw === '0';
        if (item.kind === 'stock') return parseMoneyOrBlock(raw) === exp;
        return parseMoney(raw) === exp;
      });
      const verdChecks = chosen.map(idx => {
        const item = d4Catalog[idx];
        return a.verdicts?.[idx] === Number(d4Expected(item) === d4Observed(item, a.variant));
      });
      const coveredBug = chosen.includes(d4CaseByVariant[a.variant]);
      const closeOk = a.closeChoice === 1;
      const findOk = coveredBug && a.findingChoice === d4FindingByVariant[a.variant];
      const relOk = a.releaseChoice === 1;
      const checks = [budgetOk, confirmsOk, smokeOk, regressionOk, initialPlanOk, ...predChecks, ...verdChecks, coveredBug, closeOk, findOk, relOk];
      const score = checks.filter(Boolean).length;
      const pass = score === checks.length && visible(a.ticketText);
      const vMsg = {
        sinCupon: 'Defecto oculto: 40 € con cupón devolvió 45,00 € en vez de 41,00 €.',
        acumula: 'Defecto oculto: 80 € con cupón acumuló 15 % + 10 % y devolvió 60,00 € en vez de 68,00 €.',
        sinStock: 'Defecto oculto: 5 × 10 € devolvió 55,00 € en vez de quedar bloqueado.'
      }[a.variant];
      return {
        score, max: checks.length, critical: pass, pass, assisted,
        summary: `Presupuesto: ${mins}/${d4Budget} min · Criterios superados: ${score}/${checks.length}.`,
        feedback: [
          'INC-01 (50 € → 55,00 €) e INC-02 (75 € → 63,75 €) deben confirmarse y cerrarse con evidencia.',
          vMsg,
          'El plan final debe incluir humo de compra/apertura, confirmar solo los dos INC y cubrir los riesgos de regresión de ambos cupones y stock. Publicar C con un defecto nuevo no aprueba.',
          'La justificación del plan y el ticket del fallo nuevo figuran como «redacción pendiente de revisión».'
        ]
      };
    }
    if (id === 4) {
      const warmSet = new Set((a.warmup || []).map(parseMoney));
      const warmOk = warmSet.size === 3 && warmSet.has(2999) && warmSet.has(3000) && warmSet.has(3001);
      const unsupportedOk = [1,3].includes(a.claims?.[4]);
      const claimHits = d5Claims.filter((c, i) => c.critical ? unsupportedOk : a.claims?.[i] === c.key).length;
      
      const bugOk = (a.boardActions===undefined?!!a.bugReproduced:replayBoard(a.variant,a.boardActions).bugTriggered) && a.bugPick === a.variant;
      const promptOk = visible(a.promptOracle) && visible(a.promptEvidence) && visible(a.promptBlocked);
      const pass = warmOk && claimHits >= 5 && unsupportedOk && bugOk && promptOk;
      return {
        score: Number(warmOk) + claimHits + Number(bugOk), max: 8, critical: warmOk && unsupportedOk && bugOk, pass, assisted,
        summary: `Calentamiento BVA: ${warmOk ? 'OK' : 'fallo'} · Auditoría IA: ${claimHits}/6 (afirmación 5: ${unsupportedOk ? 'sí' : 'no'}) · Fallo oculto reproducido: ${bugOk ? 'sí' : 'no'}.`,
        feedback: [
          'Fronteras al céntimo de «gratis desde 30 €»: 29,99 €, 30,00 € y 30,01 €.',
          'Afirmación 5. El registro no muestra que se probara Deshacer. «Sin evidencia» es la conclusión prudente. También se admite «Inventada» si se refiere a la prueba que el agente da por hecha.',
          'Fallo oculto de esta variante: ' + (d5BugChoices.find(b => b.key === a.variant)?.label || '') + '.',
          'Tu encargo corregido para la IA consta como «redacción pendiente de revisión».'
        ]
      };
    }
    // Día 6 (sin pistas)
    const vp = d6VariantPairs.find(x => x.key === a.variant) || d6VariantPairs[0];
    const ambigOk = a.ambigPick === 5 && visible(a.ambigQuestion);
    const executed = a.cases || [];
    const countOk = executed.length >= 2 && executed.length <= 12;
    const allPredsOk = countOk && executed.every(c => {
      if(!cineCase(c))return false;
      const oracle=cinemaCalc(c.occupiedBefore,c.req,[]),observed=cinemaCalc(c.occupiedBefore,c.req,vp.bugs);
      return oracle.status===c.userPred.status&&oracle.totalCents===c.userPred.totalCents&&oracle.occupiedAfter.length===c.userPred.occupiedCount&&JSON.stringify(observed)===JSON.stringify(c.observed);
    });
    const pickedSet = new Set(a.ticketBugs || []);
    const foundBoth = vp.bugs.every(b => pickedSet.has(b)) && pickedSet.size === 2;
    const ticketsReproduce = [0, 1].every(i => {
      const bKey = a.ticketBugs?.[i], cIdx = a.ticketCases?.[i];
      return bKey && Number.isInteger(cIdx) && executed[cIdx] && cinemaDetectsBug(executed[cIdx], bKey);
    });
    const initialOK = (a.releaseChoice === 1 || a.releaseChoice === 2) && a.citedTickets?.[0] && a.citedTickets?.[1] && visible(a.defenseText) && a.ticketNotes?.every(visible);
    const decisionOk=initialOK&&(!a.board||defenseOK(a));
    const transferOK=!a.board||matchesTransfer(a);
    const score = Number(ambigOk) + Number(allPredsOk) + Number(foundBoth && ticketsReproduce) + Number(decisionOk && transferOK);
    const pass = score === 4;
    return {
      score, max: 4, critical: foundBoth && ticketsReproduce && allPredsOk && decisionOk && transferOK, pass, assisted: !!a.board&&(a.board.tries.length>1||a.hints.length>0), decisionOk, transferOK,
      summary: `Ambigüedad: ${ambigOk ? 'OK' : 'revisar'} · Casos válidos: ${executed.length}/12 (esperados exactos: ${allPredsOk ? 'sí' : 'no'}) · 2 fallos reproducidos: ${foundBoth && ticketsReproduce ? 'sí' : 'no'} · Decisión con evidencia: ${decisionOk ? 'sí' : 'no'}.`,
      feedback: [
        'Ambigüedad del requisito: «Se puede devolver antes de la sesión» no define un plazo límite.',
        `Los dos defectos activos de esta variante eran: ${vp.bugs.map(k => d6BugCatalog[k]).join(' · ')}.`,
        'Tu defensa ante la presión del estreno consta como «redacción pendiente de revisión».'
      ]
    };
  }
  function results(id, s) {
    return [...s.history, s.current].map(a => gradeAttempt(id, a)).filter(Boolean);
  }
  function demonstrated(id, raw) {
    const s = decode(id, raw);
    if (!s) return false;
    return independent(id,s);
  }
  function independent(id,s){
    const seen=new Set(),tasks=new Set();
    return [...s.history,s.current].some(a=>{
      const task=a.board?scenarioOf(a):null;
      const fresh=!seen.has(a.variant)&&(!task||!tasks.has(task));
      seen.add(a.variant);if(task)tasks.add(task);
      const g=gradeAttempt(id,a);
      return fresh&&!!g?.pass&&!g.assisted;
    });
  }
  function completed(id, raw) {
    const s = decode(id, raw);
    if (!s) return false;
    return results(id, s).length > 0;
  }
  function status(id, raw) {
    const s = decode(id, raw);
    if (!s) return 'Sin evidencia registrada';
    const r = results(id, s);
    if (!r.length) return 'Práctica en curso';
    if (independent(id,s)) return 'Competencia demostrada en decisiones objetivas · redacción pendiente de revisión';
    if (r.some(g => g.pass)) return 'Práctica superada con retroalimentación, ayuda o repetición';
    return 'Práctica realizada · necesita repaso';
  }
  function variantList(id) {
    if (id === 0) return d1Variants.map(x => x.key);
    if (id === 1) return d2Variants.map(x => x.key);
    if (id === 2) return d3Variants.map(x => x.key);
    if (id === 3) return d4Variants;
    if (id === 4) return d5Variants;
    return d6VariantPairs.map(x => x.key);
  }
  function restart(id, s) {
    if (!s?.current?.finished || s.history.length >= MAX_ATTEMPTS - 1) return null;
    const list = variantList(id);
    const curIdx = list.indexOf(s.current.variant);
    const seen=new Set([...s.history,s.current].map(a=>a.variant));
    const nextVar = list.find(v=>!seen.has(v)) || (curIdx >= 0 ? list[(curIdx + 1) % list.length] : defaultVariant(id, s.history.length + 1));
    return { v: VERSION, id, history: [...s.history, s.current], current: makeAttempt(id, nextVar) };
  }
  function dossier(id, raw) {
    const s=decode(id,raw); if(!s)return '';
    const en=BaseIA.Language?.language==='en',tr=t=>BaseIA.Language?.localize(t)??t;
    const seen=new Set(), lines=en?['Day '+(id+1)+' · '+tr(titles[id])+' · '+tr(status(id,raw)), 'Simulated case. Writing, ticket quality and authorship await human review.']:[`Día ${id+1} · ${titles[id]} · ${status(id,raw)}`, 'Caso ficticio. La redacción, calidad del ticket y autoría quedan pendientes de revisión humana.'];
    for(const [i,a] of [...s.history,s.current].entries()){
      const g=gradeAttempt(id,a),fresh=!seen.has(a.variant);seen.add(a.variant);
      if(en)lines.push(`Attempt ${i+1} · ${a.variant} · ${fresh?'new variant':'repeat variant'} · ${g?tr(g.summary):'in progress'} · ${g?.assisted?'assisted':'no hints recorded'}`);
      else lines.push(`Intento ${i+1} · ${a.variant} · ${fresh?'variante nueva':'repaso de una variante conocida'} · ${g?g.summary:'en curso'} · ${g?.assisted?'con ayuda o retroalimentación':'sin pistas registradas'}`);
      // Translate only fields generated by the simulator. Keep student writing verbatim.
      const fields={caso:'case',esperado:'expected',observacion:'observation',juicio:'verdict',riesgo:'risk',razon:'reason',prueba:'test',tipo:'type',minutos:'minutes',veredicto:'verdict',observado:'actual',oraculo:'oracle',evidencia:'evidence',bloqueado:'blocked',defecto:'defect',nota:'note'};
      const render=value=>{
        if(!en||!value||typeof value!=='object')return value;
        if(Array.isArray(value))return value.map(render);
        return Object.fromEntries(Object.entries(value).map(([k,v])=>[Object.hasOwn(fields,k)?fields[k]:k,render(v)]));
      };
      const add=(label,value)=>lines.push(tr(label)+': '+(typeof value==='string'?value:JSON.stringify(render(value))));
      if(id===0){add('Preguntas e interpretaciones',a.questions);add('Predicciones',d1Scenarios(d1Variants.find(v=>v.key===a.variant)).map((x,j)=>({caso:tr(x.text),esperado:tr(d1PredOpts[a.preds[j]]||'Pendiente')})));if(a.phase>=2||a.finished)add('Observaciones juzgadas',d1Observations(d1Variants.find(v=>v.key===a.variant)).map((x,j)=>({observacion:tr(x.text),juicio:tr(d1ObsOpts[a.obs[j]]||'Pendiente')})));add('Riesgos priorizados',a.topRisks.map((k,j)=>({riesgo:tr(d1Risks[k]),razon:a.riskNotes[j]})));}
      if(id===1){add('Particiones',a.partitions);add('Batería diseñada',a.cases);add('Primera batería ejecutada',a.firstRunCases??tr('No registrado (versión anterior)'));add('Ejecuciones',a.runs);add('Reglas diagnosticadas',a.explanations);if(a.runs>0)add('Ejecución simulada final',evaluateParkingBattery(a.variant,a.cases));}
      if(id===2){const ticket=t=>en?{...t,severity:tr(t.severity),priority:tr(t.priority)}:t;add('Bitácora',a.explorerLog.map(tr));add('Ticket 1',ticket(a.ticket1));add('Ticket 2',ticket(a.ticket2));add('Respuesta a Soporte',a.nonBugReply);}
      if(id===3){for(const [name,plan,why] of [['Plan inicial',a.plan1,a.why1],['Plan final',a.plan2,a.why2]]){add(name, d4Selected(plan).map(k=>({prueba:tr(d4Catalog[k].title),tipo:tr(d4Roles[plan[k]]),minutos:d4Catalog[k].minutes})));add('Justificación',why);}add('Predicción y veredicto',d4Selected(a.plan2).map(k=>({caso:tr(d4Catalog[k].title),esperado:en&&d4Catalog[k].kind==='ui'&&a.preds[k]!==undefined?tr(a.preds[k]==='0'?d4Catalog[k].uiOk:'Error'):a.preds[k],veredicto:en&&a.verdicts[k]!==undefined?tr(['Falla','Pasa'][a.verdicts[k]]):a.verdicts[k],...(a.phase>=3||a.finished?{observado:tr(d4Format(d4Observed(d4Catalog[k],a.variant)))}:{})})));add('Ticket y decisión',a.ticketText);}
      if(id===4){add('Fronteras',a.warmup);add('Auditoría de afirmaciones',en?a.claims.map(v=>v===null?null:tr(d5ClaimOpts[v])):a.claims);add('Bitácora y evidencia',a.bugNotes+'\n'+a.bugEvidence);add('Acciones reproducibles',a.boardActions??tr('Registro anterior sin acciones serializadas'));add('Nuevo encargo IA',{oraculo:a.promptOracle,evidencia:a.promptEvidence,bloqueado:a.promptBlocked});}
      if(id===5){add('Pregunta y riesgos',a.ambigQuestion);add('Casos ejecutados',en?a.cases.map(c=>({...c,userPred:{...c.userPred,status:tr(c.userPred.status)},observed:{...c.observed,status:tr(c.observed.status),reason:tr(c.observed.reason)}})):a.cases);add('Tickets',a.ticketBugs.map((bug,j)=>({defecto:bug,caso:a.ticketCases[j]===null?null:a.ticketCases[j]+1,nota:a.ticketNotes[j]})));add('Decisión y defensa',a.defenseText);
        const label=(es,english)=>en?english:es;
        const chosen=(list,n)=>list[n]===undefined?'—':tr(list[n]);
        add(label('Dictamen inicial','Initial verdict'),chosen(initialChoices,a.releaseChoice));
        add(label('Citas de los tickets 1 y 2','Tickets 1 and 2 cited'),a.citedTickets);
        add(label('Decisión final','Final verdict'),chosen(a.board?finalChoices:['Mantener bloqueo','Cambiar a lanzamiento con mitigación y riesgo explícito'],a.defenseChoice));
        if(a.board){
          const b=a.board,task=scenarioOf(a);
          b.links.forEach((row,j)=>add('Ticket '+(j+1),row.map((v,k)=>tr(fieldNames[k])+' — '+chosen([impacts,gates,protection][k],v))));
          add(label('Riesgo residual','Residual risk'),chosen(risks,b.risk));
          add(label('Caso independiente','Independent case'),tr(task.text));
          b.tries.forEach((t,j)=>{
            if(j)add(label('Pista recibida','Hint received'),tr(task.hints[j-1]));
            add(label('Envío','Submission')+' '+(j+1),t.map((v,k)=>tr(task.fields[k][0])+' — '+tr(task.fields[k][v+1])));
          });
          if(g)add(label('Defensa y transferencia correctas, respectivamente','Defence and transfer correct, respectively'),[g.decisionOk,g.transferOK]);
        }}
    }
    return lines.join('\n');
  }

  // =========================================================================
  // INTERFAZ INTERACTIVA (DOM · teclado · 360px/1366px · claro/oscuro)
  // =========================================================================
  function mount(el, id, raw, already, save, onCopyNote) {
    let s = decode(id, raw) || initial(id);
    // Estado efímero de simuladores interactivos (Día 3 exploración, Día 5 exploración, Día 6 sala)
    let restSim = createRestaurantState();
    let boardSim = id===4&&s.current.boardActions?replayBoard(s.current.variant,s.current.boardActions):createBoardState();
    let d6Occupied = id===5?(s.current.roomReset?[]:[...(s.current.cases.at(-1)?.observed.occupiedAfter||[])]):[];
    let d6DraftSeats = [];

    const head = el.querySelector('h3');
    const tag = el.querySelector('small');
    const body = el.querySelector('[data-s1-body]');
    const msg = el.querySelector('[data-s1-status]');

    const mk = (t, text = '', parent = body, cls = '') => {
      const e = document.createElement(t);
      if (text) e.textContent = text;
      if (cls) e.className = cls;
      if (parent) parent.append(e);
      return e;
    };
    const btn = (label, fn, parent = body, cls = 'secondary') => {
      const b = mk('button', label, parent, cls);
      b.type = 'button';
      b.onclick = fn;
      return b;
    };
    const persist = (next, focusHead = false) => {
      const encoded=JSON.stringify(next);
      if(!decode(id,encoded)){msg.textContent='Datos fuera de los límites del reto; revisa tu entrada. No se ha sustituido el intento guardado.';return false;}
      const g = gradeAttempt(id, next.current);
      const res = save(encoded, g?.pass ?? false, Boolean(g));
      if (!res.ok) {
        msg.textContent = 'Sin guardar. Conserva esta pestaña y revisa el almacenamiento.';
        return false;
      }
      const active=document.activeElement;
      const matching=(node)=>[...body.querySelectorAll('button,input,select,textarea')].filter(e=>e.tagName===node.tagName&&e.type===node.type&&e.textContent===node.textContent&&e.name===node.name);
      const position=active&&body.contains(active)?matching(active).indexOf(active):-1;
      s = next;
      already = res.earned;
      render();
      if (focusHead) head?.focus?.();
      else if(position>=0)matching(active)[position]?.focus({preventScroll:true});
      return true;
    };
    const addHintBox = (stepKey, hintText) => {
      if (id === 5) return; // Día 6 sin pistas ni apuntes
      const a = s.current;
      if (a.hints.includes(stepKey)) {
        mk('p', 'Pista (intento asistido): ' + hintText, body, 's1-hint-box');
      } else {
        btn('Pedir pista (cuenta como intento asistido)', () => {
          const next = clone(s);
          if (!next.current.hints.includes(stepKey)) next.current.hints.push(stepKey);
          persist(next);
        }, body, 'secondary s1-hint-btn');
      }
    };
    // Reading previous decisions never changes the attempt, unlocks a future phase,
    // or reveals a solution. Only the learner's own already-entered evidence is shown.
    function previousDecisions(step) {
      const a=s.current, rows=[];
      const add=(name,value)=>rows.push([name,String(value??'Sin registrar')]);
      if(id===0){
        const v=d1Variants.find(v=>v.key===a.variant)||d1Variants[0];
        if(step===0)a.questions.forEach((q,i)=>add('Pregunta '+(i+1),q.q+' · A: '+q.a+' · B: '+q.b));
        if(step===1)d1Scenarios(v).forEach((sc,i)=>add(sc.text,d1PredOpts[a.preds[i]]));
        if(step===2)d1Observations(v).forEach((ob,i)=>add(ob.text,d1ObsOpts[a.obs[i]]));
      }
      if(id===1&&step===0)add('Particiones y fronteras',a.partitions);
      if(id===2){
        if(step===0){add('Veredicto',['Cumple (prueba negativa pasa)','Defecto (bloquea una edición)'][a.warmup]);add('Justificación',a.warmupWhy);}
        if(step===1)a.explorerLog.forEach((line,i)=>add('Acción '+(i+1),typeof line==='string'?line:JSON.stringify(line)));
        if(step===2)[a.ticket1,a.ticket2].forEach((t,i)=>{add('Ticket '+(i+1)+' · esperado',t.expected);add('Observado',t.observed);add('Severidad / prioridad',t.severity+' / '+t.priority);add('Justificación',t.why);});
      }
      if(id===3){
        if(step<2){const plan=step===0?a.plan1:a.plan2;d4Selected(plan).forEach(k=>add(d4Catalog[k].title,d4Roles[plan[k]]+' · '+d4Catalog[k].minutes+' min'));add('Justificación',step===0?a.why1:a.why2);}
        if(step===2)d4Selected(a.plan2).forEach(k=>{const c=d4Catalog[k];add(c.title,c.kind==='ui'?[c.uiOk,'Error en pantalla'][Number(a.preds[k])]:a.preds[k]);});
      }
      if(id===4){
        if(step===0)a.warmup.forEach((v,i)=>add('Frontera '+(i+1),v+' €'));
        if(step===1)d5Claims.forEach((c,i)=>add(c.text,d5ClaimOpts[a.claims[i]]));
        if(step===2){add('Evidencia capturada',a.bugEvidence);add('Notas de exploración',a.bugNotes);}
      }
      if(id===5){
        if(step===0){add('Pregunta y riesgos',a.ambigQuestion);add('Regla seleccionada',['De 1 a 8 por compra','Adulto 9 € y menor de 12 años 6 €','10 % de descuento desde 5 entradas','Una butaca ocupada no se vende','Un pago rechazado no ocupa butacas','Se puede devolver antes de la sesión'][a.ambigPick]);}
        if(step===1)a.cases.forEach((c,i)=>add('Caso '+(i+1)+' · '+c.req.seats.join(', '),'Edad '+c.req.age+' · Pago '+(c.req.paymentOk?'aceptado':'rechazado')+' · Predicción: '+c.userPred.status+(c.userPred.totalCents!==null?' '+money(c.userPred.totalCents):'')+' ('+c.userPred.occupiedCount+' ocupadas) · Observado: '+c.observed.status+(c.observed.totalCents!==null?' '+money(c.observed.totalCents):'')+' ('+c.observed.occupiedAfter.length+' ocupadas)'));
        if(step===2)a.ticketNotes.forEach((n,i)=>add('Ticket '+(i+1)+' · caso '+(a.ticketCases[i]+1),n));
      }
      return rows;
    }
    const renderStepper = (labels, currentIdx) => {
      const wrapper=mk('section','',body,'s1-progress');
      const top=mk('div','',wrapper,'s1-progress-heading');
      mk('strong','Paso '+(currentIdx+1)+' de '+labels.length,top);
      mk('span',labels[currentIdx],top);
      const meter=mk('progress','',wrapper);meter.max=labels.length;meter.value=currentIdx+1;meter.setAttribute('aria-label','Progreso del reto');
      const nav = mk('ol', '', wrapper, 's1-stepper');
      nav.setAttribute('aria-label','Fases del reto');
      const panel=mk('section','',wrapper,'s1-phase-review');
      panel.hidden=true;panel.id='s1-phase-review-'+id;panel.setAttribute('aria-label','Respuestas anteriores');
      const controls=[];
      let selected=-1;
      function closeReview(){
        panel.hidden=true;panel.replaceChildren();
        controls.forEach(x=>x.setAttribute('aria-expanded','false'));
        if(selected>=0)controls[selected]?.focus();
        selected=-1;
      }
      labels.forEach((lbl, i) => {
        const li = mk('li', '', nav, i === currentIdx ? 'active' : i < currentIdx ? 'done' : 'locked');
        if (i < currentIdx) {
          const button=btn('',()=>{
            if(selected===i){closeReview();return;}
            selected=i;controls.forEach(x=>x.setAttribute('aria-expanded','false'));
            button.setAttribute('aria-expanded','true');
            panel.replaceChildren();panel.hidden=false;
            const title=mk('h4','Tus respuestas · '+lbl,panel);title.tabIndex=-1;
            mk('p','Consulta de solo lectura. Tu fase actual y tus predicciones quedan intactas.',panel,'s1-muted');
            const list=mk('dl','',panel,'s1-review-list');
            const rows=previousDecisions(i);
            if(!rows.length)mk('p','No hay anotaciones registradas para esta fase.',panel);
            rows.forEach(([name,value])=>{mk('dt',name,list);mk('dd',value,list);});
            btn('Volver a '+labels[currentIdx],closeReview,panel,'secondary');
            title.focus({preventScroll:true});panel.scrollIntoView({block:'nearest'});
          },li,'s1-stage');
          button.setAttribute('aria-label','Consultar '+lbl+' (fase completada)');
          button.setAttribute('aria-controls',panel.id);button.setAttribute('aria-expanded','false');
          mk('span','✓',button,'s1-stage-number');mk('span',lbl,button);mk('small','Consultar',button);
          controls.push(button);
        } else {
          const stage=mk('div','',li,'s1-stage');
          if(i===currentIdx)li.setAttribute('aria-current','step');
          mk('span',String(i+1),stage,'s1-stage-number');mk('span',lbl,stage);
          mk('small',i===currentIdx?'En curso':'Pendiente',stage);
        }
      });
    };

    function renderSummary(g) {
      const a = s.current;
      const box = mk('div', '', body, 's1-result-card');
      mk('h4', g.pass ? (independent(id,s) ? 'Competencia demostrada en decisiones objetivas' : 'Reto superado · práctica formativa') : 'Necesitas repasar', box);
      mk('p', g.summary, box);
      mk('p', `Estado del intento: ${status(id, JSON.stringify(s))} · Intentos registrados: ${s.history.length + 1}.`, box);
      if (!independent(id,s)) mk('p', 'Para demostrar decisiones de forma independiente, supera una variante no vista sin pistas ni correcciones tras ver las respuestas. Repetir una conocida sirve para repasar.', box);
      mk('p','Redacción y calidad del entregable pendientes de revisión humana.',box);
      const det = mk('details', '', box, 'fold');
      mk('summary', 'Contrastar solución y criterios', det);
      g.feedback.forEach(line => mk('p', line, det));
      if(id===5&&a.board){
        mk('p',g.transferOK?'Transferencia correcta.':'Revisa la transferencia.',box);
        if(!g.decisionOk)mk('p','Revisa en la taquilla el efecto y la prueba de cada incidencia. Solo se comprobó el aislamiento de horarios.',box);
      }
      if(id===4){
        const check=mk('fieldset','',box,'s1-card');
        mk('legend','Registro nuevo · Un agente pulsa «Archivar» y ve «Hecho». Afirma que el archivo seguirá disponible mañana. ¿Qué acredita el registro?',check);
        const result=mk('p','',check);result.setAttribute('role','status');
        ['La confirmación visible','La conservación hasta mañana','El borrado del archivo'].forEach((label,i)=>{
          btn(label,()=>{
            result.textContent=i===0?'Correcto. Guarda el identificador y consulta el archivo mañana para comprobar la duración.':'Falta una lectura posterior. El mensaje solo acredita la confirmación visible.';
          },check,'secondary');
        });
        check.append(result);
      }
      const acts = mk('div', '', box, 's1-actions');
      btn('Descargar mi evidencia y entregables',()=>{const url=URL.createObjectURL(new Blob([dossier(id,JSON.stringify(s))],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=`semana1-dia${id+1}-evidencia.txt`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},acts);
      if (onCopyNote) {
        btn('Copiar resumen al cuaderno', () => {
          const ok=onCopyNote(dossier(id, JSON.stringify(s)));
          msg.textContent = ok===false?'No se pudo guardar el resumen. Revisa el espacio del cuaderno.':'Resumen añadido al cuaderno de la clase.';
        }, acts, 'secondary');
      }
      if (restart(id, s)) {
        btn(s.history.concat(s.current).some(a=>a.variant===restart(id,s).current.variant)?'Repasar una variante conocida':'Probar una variante nueva', () => {
          restSim = createRestaurantState();
          boardSim = createBoardState();
          d6Occupied = []; d6DraftSeats = [];
          persist(restart(id, s), true);
        }, acts, 'primary');
      }
    }

    // ---------- RENDER DÍA 1 ----------
    function renderDay1() {
      const a = s.current;
      const v = d1Variants.find(x => x.key === a.variant) || d1Variants[0];
      renderStepper(['Interrogar', 'Predecir (8)', 'Juzgar (8)', 'Priorizar'], a.phase);
      if (a.phase === 0) {
        mk('p', `Encargo de Producto: «Los socios del gimnasio reservan clases. Hay ${v.cap} plazas. Se puede cancelar con antelación. Si la clase se llena, hay lista de espera. Con la cuota impagada no se puede reservar.»`, body, 's1-callout');
        mk('p', 'Redacta al menos 3 preguntas bloqueantes que impiden probar. En cada una indica dos interpretaciones distintas posibles.', body);
        const list = mk('div', '', body, 's1-stack');
        a.questions.forEach((item, i) => {
          const card = mk('fieldset', '', list, 's1-card');
          mk('legend', `Pregunta bloqueante #${i + 1}`, card);
          const mkField = (lbl, field) => {
            const l = mk('label', lbl, card);
            const inp = mk('input', '', l);
            inp.type = 'text'; inp.name = `s1-d1-q${i}-${field}`; inp.maxLength = 220; inp.value = item[field] || '';
            inp.oninput = () => { item[field] = inp.value; };
          };
          mkField('Pregunta concreta a Producto', 'q');
          mkField('Interpretación A', 'a');
          mkField('Interpretación B', 'b');
        });
        const row = mk('div', '', body, 's1-actions');
        if (a.questions.length < 6) {
          btn('+ Añadir otra pregunta', () => {
            const next = clone(s); next.current.questions.push({ q: '', a: '', b: '' }); persist(next);
          }, row);
        }
        btn('Cerrar preguntas y recibir respuestas de Producto →', () => {
          const validQ = a.questions.filter(x => visible(x.q) && visible(x.a) && visible(x.b));
          if (validQ.length < 3) { msg.textContent = 'Completa al menos 3 preguntas con sus dos interpretaciones posibles.'; return; }
          const next = clone(s); next.current.questions = a.questions; next.current.phase = 1; persist(next, true);
        }, row, 'primary');
        addHintBox(0, 'Busca palabras sin número o sin regla operativa: «antelación», «lista de espera», «impagada» y duplicados.');
        return;
      }
      if (a.phase === 1) {
        const selfBox = mk('details', '', body, 'fold'); selfBox.open = true;
        mk('summary', 'Autoevaluación de tus preguntas (5 ambigüedades clave · redacción pendiente de revisión)', selfBox);
        d1Ambiguities.forEach((amb, i) => {
          const l = mk('label', '', selfBox, 's1-check-row');
          const cb = mk('input', '', l); cb.type = 'checkbox'; cb.checked = a.selfChecks.includes(i);
          cb.onchange = () => {
            const next = clone(s);
            if (cb.checked && !next.current.selfChecks.includes(i)) next.current.selfChecks.push(i);
            else next.current.selfChecks = next.current.selfChecks.filter(x => x !== i);
            persist(next);
          };
          mk('span', amb, l);
        });
        mk('p', `Producto responde: se cancela hasta ${v.cancelH} horas antes incluidas; el primero en espera entra solo; es impago un recibo vencido hace más de ${v.unpaidD} días; una plaza por socio y clase; máximo ${v.waitMax} en espera.`, body, 's1-callout');
        mk('p', 'Predice el resultado esperado de los 8 casos antes de ver la app. Al continuar quedarán bloqueados.', body);
        d1Scenarios(v).forEach((sc, i) => {
          const card = mk('fieldset', '', body, 's1-card');
          mk('legend', `Caso ${i + 1} de 8`, card);
          mk('p', sc.text, card);
          const group = mk('div', '', card, 's1-pill-group');
          d1PredOpts.forEach((opt, j) => {
            const b = btn(opt, () => {
              const next = clone(s); next.current.preds[i] = j; persist(next);
            }, group, a.preds[i] === j ? 's1-pill selected' : 's1-pill');
            b.setAttribute('aria-pressed', String(a.preds[i] === j));
          });
        });
        btn('Bloquear predicciones y observar la app →', () => {
          if (a.preds.some(x => x === null)) { msg.textContent = 'Selecciona el resultado esperado en los 8 casos.'; return; }
          const next = clone(s); next.current.phase = 2; persist(next, true);
        }, body, 'primary');
        addHintBox(1, `Atento a los límites exactos: ${v.cancelH} h 00 min entra en plazo; ${v.unpaidD} días exactos aún NO supera «más de ${v.unpaidD} días».`);
        return;
      }
      if (a.phase === 2) {
        mk('p', 'Clasifica las 8 observaciones de la app. Distingue defecto real, ausencia de evidencia y regla no definida.', body);
        d1Observations(v).forEach((ob, i) => {
          const card = mk('fieldset', '', body, 's1-card');
          mk('legend', `Observación ${i + 1} de 8`, card);
          mk('p', ob.text, card);
          const group = mk('div', '', card, 's1-pill-group');
          d1ObsOpts.forEach((opt, j) => {
            const b = btn(opt, () => {
              const next = clone(s); next.current.obs[i] = j; persist(next);
            }, group, a.obs[i] === j ? 's1-pill selected' : 's1-pill');
            b.setAttribute('aria-pressed', String(a.obs[i] === j));
          });
        });
        btn('Guardar clasificaciones y priorizar riesgos →', () => {
          if (a.obs.some(x => x === null)) { msg.textContent = 'Clasifica las 8 observaciones antes de continuar.'; return; }
          const next = clone(s); next.current.phase = 3; persist(next, true);
        }, body, 'primary');
        addHintBox(2, 'Si nadie comprobó la lista de espera tras cancelar, no puedes afirmar ni Cumple ni Defecto.');
        return;
      }
      mk('p', 'Elige los 3 riesgos mayores y escribe a quién daña cada uno (redacción pendiente de revisión).', body);
      d1Risks.forEach((risk, i) => {
        const l = mk('label', '', body, 's1-check-row');
        const cb = mk('input', '', l); cb.type = 'checkbox'; cb.checked = a.topRisks.includes(i);
        cb.onchange = () => {
          const next = clone(s);
          if (cb.checked) {
            if (next.current.topRisks.length >= 3) { cb.checked = false; msg.textContent = 'Elige exactamente 3 riesgos.'; return; }
            next.current.topRisks.push(i);
          } else {
            next.current.topRisks = next.current.topRisks.filter(x => x !== i);
          }
          persist(next);
        };
        mk('span', risk, l);
      });
      a.topRisks.forEach((rIdx, k) => {
        const l = mk('label', `Riesgo ${k + 1} (${d1Risks[rIdx]}) — ¿A quién daña?`, body);
        const inp = mk('input', '', l); inp.type = 'text'; inp.maxLength = 240; inp.value = a.riskNotes[k] || '';
        inp.oninput = () => { a.riskNotes[k] = inp.value; };
      });
      btn('Finalizar y evaluar reto del Día 1', () => {
        if (a.topRisks.length !== 3 || !a.riskNotes.slice(0, 3).every(visible)) {
          msg.textContent = 'Selecciona exactamente 3 riesgos y explica a quién daña cada uno.'; return;
        }
        const next = clone(s); next.current.riskNotes = a.riskNotes; next.current.finished = true; persist(next, true);
      }, body, 'primary');
    }

    // ---------- RENDER DÍA 2 (MUTATION TESTING) ----------
    function renderDay2() {
      const a = s.current;
      const v = d2Variants.find(x => x.key === a.variant) || d2Variants[0];
      renderStepper(['Particionar', 'Diseñar batería (≤10) y cazar 7 mutantes'], a.phase);
      mk('p', `Tarifa del aparcamiento: estancia en minutos enteros de 1 a ${v.maxMin} (lo demás se rechaza). Hasta ${v.freeMax} min gratis. Desde ${v.freeMax + 1} min, ${money(v.hourCents)} por cada hora empezada de la estancia total. Máximo ${money(v.capCents)}. Residente paga el 50 % después del máximo.`, body, 's1-callout');
      if (a.phase === 0) {
        const l = mk('label', 'Lista tus particiones de equivalencia (válidas e inválidas) y las fronteras clave (redacción pendiente de revisión):', body);
        const ta = mk('textarea', '', l); ta.rows = 4; ta.maxLength = 1500; ta.value = a.partitions || '';
        ta.oninput = () => { a.partitions = ta.value; };
        btn('Pasar al laboratorio de 7 versiones defectuosas →', () => {
          if (!visible(a.partitions)) { msg.textContent = 'Escribe tus particiones y fronteras antes de diseñar la batería.'; return; }
          const next = clone(s); next.current.partitions = a.partitions; next.current.phase = 1; persist(next, true);
        }, body, 'primary');
        addHintBox(0, `Separa inválidos (<1, >${v.maxMin}, decimales), tramo gratis (1–${v.freeMax}), horas exactas, tope (${money(v.capCents)}) y residente tras el tope.`);
        return;
      }
      mk('p', `Diseña hasta 10 casos (tienes ${a.cases.length}/10) y ejecútalos contra las 7 versiones defectuosas ocultas.`, body);
      const list = mk('div', '', body, 's1-stack');
      a.cases.forEach((c, i) => {
        const row = mk('fieldset', '', list, 's1-card s1-case-row');
        mk('legend', `Caso #${i + 1}`, row);
        const g = mk('div', '', row, 's1-inline-grid');
        const lMin = mk('label', 'Minutos', g);
        const inMin = mk('input', '', lMin); inMin.type = 'text'; inMin.inputMode = 'decimal'; inMin.maxLength = 12; inMin.value = c.minutes ?? '';
        inMin.oninput = () => { c.minutes = inMin.value; };
        const lRes = mk('label', '', g, 's1-check-row');
        const cbRes = mk('input', '', lRes); cbRes.type = 'checkbox'; cbRes.checked = !!c.resident;
        cbRes.onchange = () => { c.resident = cbRes.checked; };
        mk('span', 'Residente', lRes);
        const lRej = mk('label', '', g, 's1-check-row');
        const cbRej = mk('input', '', lRej); cbRej.type = 'checkbox'; cbRej.checked = !!c.expectedRejected;
        cbRej.onchange = () => { c.expectedRejected = cbRej.checked; inAmt.disabled = cbRej.checked; if (cbRej.checked) inAmt.value = ''; };
        mk('span', 'Rechazado', lRej);
        const lAmt = mk('label', 'Esperado (€)', g);
        const inAmt = mk('input', '', lAmt); inAmt.type = 'text'; inAmt.inputMode = 'decimal'; inAmt.maxLength = 10; inAmt.value = c.expectedAmount ?? '';
        inAmt.disabled = !!c.expectedRejected;
        inAmt.oninput = () => { c.expectedAmount = inAmt.value; };
        if (a.cases.length > 1) {
          btn('Quitar', () => {
            const next = clone(s); next.current.cases.splice(i, 1); persist(next);
          }, g, 'secondary s1-mini-btn');
        }
      });
      const actions = mk('div', '', body, 's1-actions');
      if (a.cases.length < 10) {
        btn('+ Añadir caso', () => {
          const next = clone(s);
          next.current.cases = a.cases;
          next.current.cases.push({ minutes: '', resident: false, expectedRejected: false, expectedAmount: '' });
          persist(next);
        }, actions);
      }
      btn('Ejecutar batería contra las 7 versiones', () => {
        for (let i = 0; i < a.cases.length; i++) {
          const c = a.cases[i];
          if (!String(c.minutes).trim()) { msg.textContent = `Indica los minutos en el caso #${i + 1}.`; return; }
          if (!c.expectedRejected && !Number.isFinite(parseMoney(c.expectedAmount))) {
            msg.textContent = `En el caso #${i + 1} indica un importe válido en € o marca «Rechazado».`; return;
          }
        }
        const next = clone(s); next.current.cases = a.cases; next.current.runs = (next.current.runs || 0) + 1; if(next.current.runs===1)next.current.firstRunCases=clone(a.cases); persist(next);
      }, actions, 'primary');

      if (a.runs > 0) {
        mk('p','Puedes ajustar la batería y volver a probar: eso es práctica formativa. La acreditación independiente requiere una variante no vista, primera batería correcta y ninguna modificación después de ver resultados.',body,'s1-callout');
        const ev = evaluateParkingBattery(a.variant, a.cases);
        const badOracle = ev.oracleResults.map((r, i) => r.oracleOk ? null : `#${i + 1}`).filter(Boolean);
        if (badOracle.length) {
          mk('p', `Atención: tu resultado esperado no coincide con las reglas en los casos ${badOracle.join(', ')}. Corrige esos esperados antes de dar la batería por válida.`, body, 's1-warn');
        }
        mk('h4', `Resultado contra las 7 versiones ocultas: ${ev.killedCount} / 7 cazadas`, body);
        const grid = mk('div', '', body, 's1-mutant-grid');
        d2Mutants.forEach((m, idx) => {
          const hit = ev.killed[m.id];
          const card = mk('div', '', grid, 's1-mutant ' + (hit ? 'killed' : 'alive'));
          mk('strong', `Versión ${idx + 1}: ${hit ? 'Cazado ✓' : 'Sobrevivió ⚠'}`, card);
          if (hit) {
            mk('p', `Delatado por caso #${hit.caseIndex + 1} (esperado: ${hit.trueVal === null ? 'Rechazado' : money(hit.trueVal)} · observado: ${hit.mutVal === null ? 'Rechazado' : money(hit.mutVal)}).`, card);
            const l = mk('label', '¿Qué regla rompe esta versión?', card);
            const inp = mk('input', '', l); inp.type = 'text'; inp.maxLength = 180; inp.value = a.explanations?.[m.id] || '';
            inp.oninput = () => { (a.explanations ||= {})[m.id] = inp.value; };
          } else {
            mk('p', 'Sigue viva con tu batería actual. Añade o ajusta un caso frontera y vuelve a ejecutar.', card);
          }
        });
        btn('Finalizar y cerrar entrega del Día 2', () => {
          const missingExp = d2Mutants.filter(m => ev.killed[m.id] && !visible(a.explanations?.[m.id]));
          if (missingExp.length) { msg.textContent = 'Explica qué regla rompe cada versión cazada antes de cerrar.'; return; }
          const next = clone(s); next.current.cases = a.cases; next.current.explanations = a.explanations; next.current.finished = true; persist(next, true);
        }, body, 'primary');
      }
      addHintBox(1, `Prueba fronteras exactas: 0, ${v.freeMax}, 60, un importe residente que supere el tope (p. ej. ${Math.min(v.maxMin,Math.ceil(v.capCents/v.hourCents)*60+60)} min residente), ${v.maxMin}, ${v.maxMin + 1} y un decimal como ${v.freeMax},5.`);
    }

    // ---------- RENDER DÍA 3 (APP RESTAURANTE + TICKETS MÍNIMOS) ----------
    function renderDay3() {
      const a = s.current;
      const v = d3Variants.find(x => x.key === a.variant) || d3Variants[0];
      renderStepper(['Calentamiento', 'Explorar app', '2 Tickets mínimos', 'No-defecto'], a.phase);
      if (a.phase === 0) {
        mk('p', 'Calentamiento sin apuntes (3 min): Regla: «solo se edita un comentario propio». La app impide editar uno ajeno. ¿Cuál es el veredicto?', body, 's1-callout');
        const row = mk('div', '', body, 's1-pill-group');
        ['Cumple (prueba negativa pasa)', 'Defecto (bloquea una edición)'].forEach((lbl, idx) => {
          const b = btn(lbl, () => { const next = clone(s); next.current.warmup = idx; persist(next); }, row, a.warmup === idx ? 's1-pill selected' : 's1-pill');
          b.setAttribute('aria-pressed', String(a.warmup === idx));
        });
        const l = mk('label', 'Justifica en una frase sin mirar apuntes:', body);
        const inp = mk('input', '', l); inp.type = 'text'; inp.maxLength = 200; inp.value = a.warmupWhy || '';
        inp.oninput = () => { a.warmupWhy = inp.value; };
        btn('Entrar a la app del restaurante →', () => {
          if (a.warmup === null || !visible(a.warmupWhy)) { msg.textContent = 'Responde y justifica el calentamiento.'; return; }
          const next = clone(s); next.current.warmupWhy = a.warmupWhy; next.current.phase = 1; persist(next, true);
        }, body, 'primary');
        return;
      }
      if (a.phase === 1) {
        mk('p', `Producto: reservas de restaurante. Nombre máx. 30 caracteres, 20 comensales por turno (13:00 / 21:00), cancelar libera plazas y editar guarda todos los cambios. Quejas de Soporte: ${v.complaint1} · ${v.complaint2} · ${v.complaint3}.`, body, 's1-callout');
        // App interactiva del restaurante
        const app = mk('div', '', body, 's1-sandbox');
        mk('h4', 'App de reservas (entorno interactivo)', app);
        mk('p', `Aforo actual → Turno 13:00: ${restaurantOccupied(restSim, '13:00')}/${D3_CAP} · Turno 21:00: ${restaurantOccupied(restSim, '21:00')}/${D3_CAP}`, app, 's1-meter');
        const cForm = mk('div', '', app, 's1-inline-grid');
        const inN = mk('input', '', mk('label', 'Nombre', cForm)); inN.type = 'text'; inN.placeholder = 'Ej. Ana López';
        const selS = mk('select', '', mk('label', 'Turno', cForm)); D3_SHIFTS.forEach(sh => { const o = mk('option', sh, selS); o.value = sh; });
        const inG = mk('input', '', mk('label', 'Comensales', cForm)); inG.type = 'text'; inG.inputMode = 'numeric'; inG.value = '4';
        btn('Crear reserva', () => {
          const r = applyRestaurantStep(restSim, a.variant, { op: 'create', name: inN.value, shift: selS.value, guests: inG.value });
          msg.textContent = r.msg; render();
        }, cForm, 'primary');
        btn('Reiniciar app', () => { restSim = createRestaurantState(); msg.textContent = 'App reiniciada desde cero.'; render(); }, cForm);
        const activeBookings = restSim.bookings.filter(b => !b.cancelled);
        if (activeBookings.length) {
          activeBookings.forEach(b => {
            const card = mk('div', '', app, 's1-card');
            mk('strong', `Reserva #${b.id} · ${b.name} · ${b.shift} · ${b.guests} comensales`, card);
            const eg = mk('div', '', card, 's1-inline-grid');
            const eN = mk('input', '', mk('label', 'Nuevo nombre', eg)); eN.type = 'text'; eN.value = b.name;
            const eS = mk('select', '', mk('label', 'Nuevo turno', eg)); D3_SHIFTS.forEach(sh => { const o = mk('option', sh, eS); o.value = sh; }); eS.value = b.shift;
            const eG = mk('input', '', mk('label', 'Nuevos comensales', eg)); eG.type = 'text'; eG.inputMode = 'numeric'; eG.value = String(b.guests);
            btn('Guardar edición', () => {
              const r = applyRestaurantStep(restSim, a.variant, { op: 'edit', target: b.id, name: eN.value, shift: eS.value, guests: eG.value });
              msg.textContent = r.msg; render();
            }, eg, 'secondary');
            btn('Cancelar reserva', () => {
              const r = applyRestaurantStep(restSim, a.variant, { op: 'cancel', target: b.id });
              msg.textContent = r.msg; render();
            }, eg, 'secondary');
          });
        } else {
          mk('p', 'No hay reservas activas. Crea una reserva para explorar los comportamientos.', app);
        }
        if (restSim.log.length) {
          const pre = mk('pre', restSim.log.slice(-8).join('\n'), app);
          pre.setAttribute('aria-label', 'Registro de acciones en la app');
        }
        btn('Pasar a construir los 2 tickets reproducibles →', () => {
          const next = clone(s); next.current.explorerLog = restSim.log.slice(-12); next.current.phase = 2; persist(next, true);
        }, body, 'primary');
        addHintBox(1, 'Prueba a combinar dos cambios en la misma edición y observa qué pasa al cancelar una reserva editada frente a una sin editar.');
        return;
      }
      if (a.phase === 2) {
        mk('p', 'Construye paso a paso los 2 tickets reproducibles. Al comprobar cada ticket, el motor lo ejecuta desde cero y rechaza cualquier paso sobrante (el contador de aforo visible basta tras cancelar).', body);
        [1, 2].forEach(num => {
          const tk = num === 1 ? a.ticket1 : a.ticket2;
          const card = mk('fieldset', '', body, 's1-card');
          mk('legend', num === 1 ? `Ticket 1 · ${v.complaint1}` : `Ticket 2 · ${v.complaint2}`, card);
          const stepsBox = mk('div', '', card, 's1-stack');
          tk.steps.forEach((st, idx) => {
            const row = mk('div', '', stepsBox, 's1-step-line');
            mk('span', `${idx + 1}. ${st.op === 'create' ? `Crear(${st.name}, ${st.shift}, ${st.guests})` : st.op === 'edit' ? `Editar #${st.target}(${st.name}, ${st.shift}, ${st.guests})` : `Cancelar #${st.target}`}`, row);
            btn('Quitar', () => { const next = clone(s); (num === 1 ? next.current.ticket1 : next.current.ticket2).steps.splice(idx, 1); persist(next); }, row, 'secondary s1-mini-btn');
          });
          // Añadir paso nuevo
          const addRow = mk('div', '', card, 's1-inline-grid');
          const opSel = mk('select', '', mk('label', 'Acción', addRow));
          [['create', 'Crear reserva'], ['edit', 'Editar reserva'], ['cancel', 'Cancelar reserva']].forEach(([val, lbl]) => { const o = mk('option', lbl, opSel); o.value = val; });
          const tgt = mk('input', '', mk('label', '# Reserva', addRow)); tgt.type = 'text'; tgt.inputMode = 'numeric'; tgt.value = '1';
          const nm = mk('input', '', mk('label', 'Nombre', addRow)); nm.type = 'text'; nm.value = 'Ana';
          const sh = mk('select', '', mk('label', 'Turno', addRow)); D3_SHIFTS.forEach(x => { const o = mk('option', x, sh); o.value = x; });
          const gs = mk('input', '', mk('label', 'Comensales', addRow)); gs.type = 'text'; gs.inputMode = 'numeric'; gs.value = '4';
          btn('+ Añadir paso', () => {
            const next = clone(s);
            const targetTk = num === 1 ? next.current.ticket1 : next.current.ticket2;
            if (targetTk.steps.length >= 8) { msg.textContent = 'Máximo 8 pasos por ticket.'; return; }
            targetTk.steps.push({ op: opSel.value, target: Number(tgt.value) || 1, name: nm.value.trim() || 'Ana', shift: sh.value, guests: Number(gs.value) || 2 });
            persist(next);
          }, addRow, 'secondary');
          const checkRes = tk.steps.length ? verifyRestaurantTicket(a.variant, num, tk.steps) : null;
          if (checkRes) {
            mk('p', checkRes.reproduced
              ? (checkRes.minimal ? '✓ Reproducido desde cero sin pasos sobrantes.' : `⚠ Se reproduce, pero sobra el paso #${checkRes.extraStep}. Elimina pasos innecesarios.`)
              : '✗ Esta secuencia aún no reproduce el fallo desde cero.', card, checkRes.reproduced && checkRes.minimal ? 's1-ok' : 's1-warn');
          }
          const fExp = mk('input', '', mk('label', 'Esperado', card)); fExp.type = 'text'; fExp.maxLength = 220; fExp.value = tk.expected || ''; fExp.oninput = () => { tk.expected = fExp.value; };
          const fObs = mk('input', '', mk('label', 'Observado', card)); fObs.type = 'text'; fObs.maxLength = 220; fObs.value = tk.observed || ''; fObs.oninput = () => { tk.observed = fObs.value; };
          const gp = mk('div', '', card, 's1-inline-grid');
          const sSev = mk('select', '', mk('label', 'Gravedad', gp)); ['Alta', 'Media', 'Baja'].forEach(x => { const o = mk('option', x, sSev); o.value = x; }); sSev.value = tk.severity || 'Alta'; sSev.onchange = () => { tk.severity = sSev.value; };
          const sPri = mk('select', '', mk('label', 'Prioridad', gp)); ['Alta', 'Media', 'Baja'].forEach(x => { const o = mk('option', x, sPri); o.value = x; }); sPri.value = tk.priority || 'Alta'; sPri.onchange = () => { tk.priority = sPri.value; };
        });
        const row = mk('div', '', body, 's1-actions');
        btn('← Volver a la app', () => { const next = clone(s); next.current.ticket1 = a.ticket1; next.current.ticket2 = a.ticket2; next.current.phase = 1; persist(next); }, row);
        btn('Guardar tickets y responder lo que no es defecto →', () => {
          if (!visible(a.ticket1.expected) || !visible(a.ticket1.observed) || !visible(a.ticket2.expected) || !visible(a.ticket2.observed)) {
            msg.textContent = 'Completa esperado y observado en ambos tickets.'; return;
          }
          const next = clone(s); next.current.ticket1 = a.ticket1; next.current.ticket2 = a.ticket2; next.current.phase = 3; persist(next, true);
        }, row, 'primary');
        addHintBox(2, 'El Ticket 1 requiere solo 2 pasos (Crear + Editar cambiando dos campos a la vez). El Ticket 2 requiere 3 pasos (Crear + Editar + Cancelar).');
        return;
      }
      mk('p', '¿Cuál de las tres quejas de Soporte NO es un defecto? Elígela y redacta tu respuesta citando la regla.', body);
      const qRow = mk('div', '', body, 's1-pill-group');
      [v.complaint1, v.complaint2, v.complaint3].forEach((txt, idx) => {
        const b = btn(txt, () => { const next = clone(s); next.current.nonBugPick = idx; persist(next); }, qRow, a.nonBugPick === idx ? 's1-pill selected' : 's1-pill');
        b.setAttribute('aria-pressed', String(a.nonBugPick === idx));
      });
      const ta = mk('textarea', '', mk('label', 'Respuesta para Soporte citando la regla (redacción pendiente de revisión):', body));
      ta.rows = 3; ta.maxLength = 600; ta.value = a.nonBugReply || ''; ta.oninput = () => { a.nonBugReply = ta.value; };
      btn('Finalizar y evaluar reto del Día 3', () => {
        if (a.nonBugPick === null || !visible(a.nonBugReply)) { msg.textContent = 'Selecciona la queja que no es defecto y cita la regla.'; return; }
        const next = clone(s); next.current.nonBugReply = a.nonBugReply; next.current.finished = true; persist(next, true);
      }, body, 'primary');
    }

    // ---------- RENDER DÍA 4 (RELOJ DE 25 MIN + CONSOLA VERSIÓN C) ----------
    function renderDay4() {
      const a = s.current;
      renderStepper(['Planificar (25 min)', 'Aviso de Producto', 'Predecir y ejecutar', 'Decidir'], a.phase);
      const renderPlanBoard = (planKey, whyKey, banner, nextLabel) => {
        if (banner) mk('p', banner, body, 's1-warn');
        mk('p', 'Versión C corrige INC-01 (15 % solo > 50 €) e INC-02 (portes gratis desde 75 € antes de descuentos) y reorganiza el cálculo. Máx. 4 unidades; cupón 10 %, solo aplica el mayor descuento.', body, 's1-callout');
        const roles = a[planKey];
        const mins = d4Minutes(roles);
        const meter = mk('div', `Reloj simulado: ${mins} / ${d4Budget} min${mins > d4Budget ? ' · Supera el límite' : ''}`, body, 'budget-meter');
        meter.setAttribute('data-over', String(mins > d4Budget));
        const grid = mk('div', '', body, 's1-stack');
        d4Catalog.forEach((item, i) => {
          const card = mk('div', '', grid, 's1-card s1-test-card');
          mk('strong', `${item.title} · ${item.minutes} min`, card);
          const grp = mk('div', '', card, 's1-pill-group');
          d4Roles.forEach((rName, rIdx) => {
            const b = btn(rName, () => {
              const next = clone(s); next.current[planKey][i] = rIdx; persist(next);
            }, grp, roles[i] === rIdx ? 's1-pill selected' : 's1-pill');
            b.setAttribute('aria-pressed', String(roles[i] === rIdx));
          });
        });
        const ta = mk('textarea', '', mk('label', 'Justifica lo elegido y lo descartado (redacción pendiente de revisión):', body));
        ta.rows = 3; ta.maxLength = 1000; ta.value = a[whyKey] || ''; ta.oninput = () => { a[whyKey] = ta.value; };
        btn(nextLabel, () => {
          const m = d4Minutes(a[planKey]);
          if (m <= 0 || m > d4Budget) { msg.textContent = `Tu plan suma ${m} min. Debe estar entre 1 y ${d4Budget} min.`; return; }
          if (!visible(a[whyKey])) { msg.textContent = 'Justifica brevemente lo elegido y lo descartado.'; return; }
          const next = clone(s); next.current[whyKey] = a[whyKey];
          if (a.phase === 0) next.current.plan2 = [...a.plan1];
          next.current.phase = a.phase + 1; persist(next, true);
        }, body, 'primary');
      };
      if (a.phase === 0) {
        renderPlanBoard('plan1', 'why1', '', 'Guardar plan inicial →');
        addHintBox(0, 'Prioriza humo, confirmaciones INC-01 e INC-02 y regresiones sobre el cálculo reorganizado (cupones y stock).');
        return;
      }
      if (a.phase === 1) {
        renderPlanBoard('plan2', 'why2', 'Aviso de última hora de Producto: «El cupón del 10 % se anuncia esta tarde en campaña». Ajusta tu plan dentro de los 25 minutos.', 'Cerrar plan y predecir resultados →');
        addHintBox(1, 'Con 3 min por caso de cupón y 3 min por 5 unidades, puedes cubrir humo + confirmaciones + cupones + stock en 20 min.');
        return;
      }
      const chosen = d4Selected(a.plan2);
      if (a.phase === 2) {
        mk('p', `Plan cerrado (${d4Minutes(a.plan2)} / ${d4Budget} min). Escribe el resultado esperado de cada caso antes de ejecutar la versión C. Al pulsar Ejecutar no podrás editar tus predicciones.`, body, 's1-callout');
        chosen.forEach(idx => {
          const item = d4Catalog[idx];
          const card = mk('fieldset', '', body, 's1-card');
          mk('legend', `${item.title} (${d4Roles[a.plan2[idx]]})`, card);
          if (item.kind === 'ui') {
            const grp = mk('div', '', card, 's1-pill-group');
            [item.uiOk, 'Error en pantalla'].forEach((opt, j) => {
              const b = btn(opt, () => { const next = clone(s); next.current.preds[idx] = String(j); persist(next); }, grp, a.preds[idx] === String(j) ? 's1-pill selected' : 's1-pill');
              b.setAttribute('aria-pressed', String(a.preds[idx] === String(j)));
            });
          } else {
            const l = mk('label', item.kind === 'stock' ? 'Esperado (€ o "Bloqueado")' : 'Total esperado (€)', card);
            const inp = mk('input', '', l); inp.type = 'text'; inp.inputMode = item.kind === 'stock' ? 'text' : 'decimal';
            inp.placeholder = item.kind === 'stock' ? 'Ej. Bloqueado' : 'Ej. 55,00'; inp.value = a.preds[idx] || '';
            inp.oninput = () => { a.preds[idx] = inp.value; };
          }
        });
        btn('Bloquear predicciones y ejecutar versión C →', () => {
          for (const idx of chosen) {
            const item = d4Catalog[idx], val = a.preds[idx];
            const ok = item.kind === 'ui' ? (val === '0' || val === '1')
              : item.kind === 'stock' ? (parseMoneyOrBlock(val) === 'BLOCKED' || Number.isFinite(parseMoneyOrBlock(val)))
              : Number.isFinite(parseMoney(val));
            if (!ok) { msg.textContent = `Completa una predicción válida para «${item.title}».`; return; }
          }
          const next = clone(s); next.current.preds = a.preds; next.current.phase = 3; persist(next, true);
        }, body, 'primary');
        addHintBox(2, 'Descuento del 15 % solo > 50 €. Portes 5 € salvo subtotal ≥ 75 € (antes de descuento). Más de 4 unidades → Bloqueado.');
        return;
      }
      mk('p', 'Consola de ejecución de la versión C. Marca Pasa o Falla según el contrato (no según tu predicción si erraste) y emite tu dictamen.', body);
      chosen.forEach(idx => {
        const item = d4Catalog[idx], obs = d4Format(d4Observed(item, a.variant));
        const predDisp = item.kind === 'ui' ? (a.preds[idx] === '0' ? item.uiOk : 'Error') : a.preds[idx];
        const card = mk('fieldset', '', body, 's1-card');
        mk('legend', item.title, card);
        mk('p', `Predijiste: ${predDisp} · Observado en C: ${obs}`, card);
        const grp = mk('div', '', card, 's1-pill-group');
        ['Falla', 'Pasa'].forEach((lbl, j) => {
          const b = btn(lbl, () => { const next = clone(s); next.current.verdicts[idx] = j; persist(next); }, grp, a.verdicts[idx] === j ? 's1-pill selected' : 's1-pill');
          b.setAttribute('aria-pressed', String(a.verdicts[idx] === j));
        });
      });
      const askGroup = (title, opts, field) => {
        const f = mk('fieldset', '', body, 's1-card'); mk('legend', title, f);
        const g = mk('div', '', f, 's1-pill-group');
        opts.forEach((lbl, j) => {
          const b = btn(lbl, () => { const next = clone(s); next.current[field] = j; persist(next); }, g, a[field] === j ? 's1-pill selected' : 's1-pill');
          b.setAttribute('aria-pressed', String(a[field] === j));
        });
      };
      askGroup('Tickets originales INC-01 e INC-02', ['Mantener ambos abiertos', 'Cerrar ambos con evidencia de confirmación', 'Cerrar solo uno'], 'closeChoice');
      askGroup('Fallo nuevo detectado en C', ['Ninguno en los casos ejecutados', 'El cupón del 10 % deja de aplicarse', 'Se acumulan los descuentos (15 % + 10 %)', 'Se pierde el control de stock (> 4 unidades)'], 'findingChoice');
      askGroup('Decisión de lanzamiento para C', ['Publicar C', 'Bloquear C y abrir incidencia nueva', 'Sin dictamen'], 'releaseChoice');
      const ta = mk('textarea', '', mk('label', 'Ticket del fallo nuevo y riesgo que queda sin probar (redacción pendiente de revisión):', body));
      ta.rows = 3; ta.maxLength = 1200; ta.value = a.ticketText || ''; ta.oninput = () => { a.ticketText = ta.value; };
      btn('Finalizar y evaluar reto del Día 4', () => {
        if (chosen.some(idx => a.verdicts[idx] === undefined) || a.closeChoice === null || a.findingChoice === null || a.releaseChoice === null || !visible(a.ticketText)) {
          msg.textContent = 'Completa todos los veredictos, decisiones y el ticket.'; return;
        }
        const next = clone(s); next.current.ticketText = a.ticketText; next.current.finished = true; persist(next, true);
      }, body, 'primary');
    }

    // ---------- RENDER DÍA 5 (AUDITAR IA + APP EXPLORATORIA VIVA) ----------
    function renderDay5() {
      const a = s.current;
      renderStepper(['Calentamiento BVA', 'Auditar informe IA', 'Explorar app viva', 'Corregir encargo'], a.phase);
      if (a.phase === 0) {
        mk('p', 'Calentamiento sin apuntes: Regla «envío gratis desde 30 €». Escribe los tres valores frontera al céntimo en cualquier orden.', body, 's1-callout');
        const g = mk('div', '', body, 's1-inline-grid');
        [0, 1, 2].forEach(i => {
          const inp = mk('input', '', mk('label', `Valor frontera ${i + 1} (€)`, g));
          inp.type = 'text'; inp.inputMode = 'decimal'; inp.maxLength = 10; inp.value = a.warmup[i] || '';
          inp.oninput = () => { a.warmup[i] = inp.value; };
        });
        btn('Guardar calentamiento y auditar al agente IA →', () => {
          if (a.warmup.some(x => !Number.isFinite(parseMoney(x)))) { msg.textContent = 'Introduce tres importes válidos en euros (con coma o punto).'; return; }
          const next = clone(s); next.current.warmup = a.warmup; next.current.phase = 1; persist(next, true);
        }, body, 'primary');
        return;
      }
      if (a.phase === 1) {
        mk('p', 'Registro simulado del agente de IA en el gestor de fichas de incidencias: 1) Creó «Revisión servidor» y la vio en la lista. 2) La editó a «Revisión servidor semanal», guardó y vio el título nuevo en pantalla (no la reabrió). 3) La borró y la lista quedó vacía. 4) Intentó crear una ficha sin título y vio «Falta el título».', body, 's1-callout');
        d5Claims.forEach((c, i) => {
          const card = mk('fieldset', '', body, 's1-card');
          mk('legend', `Afirmación ${i + 1} de 6`, card);
          mk('p', c.text, card);
          const grp = mk('div', '', card, 's1-pill-group');
          d5ClaimOpts.forEach((opt, j) => {
            const b = btn(opt, () => { const next = clone(s); next.current.claims[i] = j; persist(next); }, grp, a.claims[i] === j ? 's1-pill selected' : 's1-pill');
            b.setAttribute('aria-pressed', String(a.claims[i] === j));
          });
        });
        btn('Cerrar auditoría y pasar a explorar la app →', () => {
          if (a.claims.some(x => x === null)) { msg.textContent = 'Clasifica las 6 afirmaciones del agente.'; return; }
          const next = clone(s); next.current.phase = 2; persist(next, true);
        }, body, 'primary');
        addHintBox(1, 'Compara cada frase palabra por palabra contra el registro literal: lo que el agente no ejecutó nunca puede ser «Respaldada».');
        return;
      }
      if (a.phase === 2) {
        mk('p', 'Misión exploratoria (20 min): «Buscar pérdidas de datos al editar». Usa la app interactiva de fichas hasta provocar el fallo oculto que el agente no vio.', body, 's1-callout');
        const app = mk('div', '', body, 's1-sandbox');
        mk('h4', 'Gestor de fichas de incidencias (app exploratoria)', app);
        if (boardSim.openId === null) {
          const row = mk('div', '', app, 's1-inline-grid');
          const inT = mk('input', '', mk('label', 'Título de ficha', row)); inT.type = 'text'; inT.placeholder = 'Ej. Revisión servidor';
          const inB = mk('input', '', mk('label', 'Detalle', row)); inB.type = 'text'; inB.placeholder = 'Ej. Comprobar logs';
          btn('Crear ficha', () => { runBoard('create',{title:inT.value,body:inB.value}); }, row, 'primary');
          if (boardSim.deleted) btn('Deshacer último borrado', () => { runBoard('undo'); }, row);
          if (boardSim.items.length) {
            boardSim.items.forEach(item => {
              const c = mk('div', '', app, 's1-card s1-step-line');
              mk('span', `#${item.id} · ${item.title || '(sin título)'} — ${item.body || '(sin detalle)'}`, c);
              const g = mk('div', '', c, 's1-actions');
              btn('Abrir', () => { runBoard('open',{id:item.id}); }, g);
              btn('Borrar', () => { runBoard('delete',{id:item.id}); }, g);
            });
          } else mk('p', 'Lista vacía. Crea una ficha para empezar a explorar.', app);
        } else {
          const item = boardSim.items.find(x => x.id === boardSim.openId);
          mk('p', `Editando ficha #${item.id}`, app, 's1-meter');
          const inT = mk('input', '', mk('label', 'Título', app)); inT.type = 'text'; inT.value = item.title;
          const inB = mk('textarea', '', mk('label', 'Detalle', app)); inB.rows = 2; inB.value = item.body;
          const g = mk('div', '', app, 's1-actions');
          btn('Guardar cambios', () => { runBoard('save',{title:inT.value,body:inB.value}); }, g, 'primary');
          btn('Cerrar y volver a la lista', () => { runBoard('close'); }, g);
        }
        function runBoard(op,payload={}){
          const next=clone(s),log=next.current.boardActions||=[];
          if(log.length>=80){msg.textContent='Límite de 80 acciones de exploración. Documenta el resultado o comienza otro intento.';return;}
          const entry={op,payload};if(!boardStep(entry)){msg.textContent='Limita título y detalle a 500 caracteres.';return;}
          log.push(entry);
          const sim=replayBoard(a.variant,log);next.current.bugReproduced=sim.bugTriggered;next.current.bugEvidence=sim.bugEvidence||'';
          const previous=boardSim;boardSim=sim;if(!persist(next))boardSim=previous;
        }
        if (a.bugReproduced) {
          mk('p', '✓ Evidencia de fallo capturada en tu exploración: ' + a.bugEvidence, body, 's1-ok');
        }
        const fBug = mk('fieldset', '', body, 's1-card');
        mk('legend', '¿Qué pérdida de datos oculta has reproducido?', fBug);
        const bg = mk('div', '', fBug, 's1-pill-group');
        d5BugChoices.forEach(opt => {
          const b = btn(opt.label, () => { const next = clone(s); next.current.bugPick = opt.key; persist(next); }, bg, a.bugPick === opt.key ? 's1-pill selected' : 's1-pill');
          b.setAttribute('aria-pressed', String(a.bugPick === opt.key));
        });
        const lNotes = mk('label', 'Bitácora exploratoria (acción, observación y duda · redacción pendiente de revisión):', body);
        const taN = mk('textarea', '', lNotes); taN.rows = 3; taN.maxLength = 1000; taN.value = a.bugNotes || ''; taN.oninput = () => { a.bugNotes = taN.value; };
        btn('Pasar a corregir el encargo para el agente IA →', () => {
          if (!a.bugPick || !visible(a.bugNotes)) { msg.textContent = 'Identifica el fallo observado y anota tu bitácora exploratoria.'; return; }
          const next = clone(s); next.current.bugNotes = a.bugNotes; next.current.phase = 3; persist(next, true);
        }, body, 'primary');
        addHintBox(2, 'Prueba tres secuencias reales: editar título y reabrir; editar el detalle y mirar el título; editar dos veces, borrar y pulsar Deshacer.');
        return;
      }
      mk('p', 'Reescribe el encargo para el agente de IA especificando los tres elementos obligatorios (redacción pendiente de revisión):', body);
      const f1 = mk('textarea', '', mk('label', '1. Oráculo (qué resultado exacto debe comprobar)', body)); f1.rows = 2; f1.value = a.promptOracle || ''; f1.oninput = () => { a.promptOracle = f1.value; };
      const f2 = mk('textarea', '', mk('label', '2. Evidencia exigida (qué pasos y comprobaciones posteriores debe registrar)', body)); f2.rows = 2; f2.value = a.promptEvidence || ''; f2.oninput = () => { a.promptEvidence = f2.value; };
      const f3 = mk('textarea', '', mk('label', '3. Cuándo marcar «bloqueado» en vez de inventar', body)); f3.rows = 2; f3.value = a.promptBlocked || ''; f3.oninput = () => { a.promptBlocked = f3.value; };
      btn('Finalizar y evaluar reto del Día 5', () => {
        if (!visible(a.promptOracle) || !visible(a.promptEvidence) || !visible(a.promptBlocked)) {
          msg.textContent = 'Completa los tres apartados del encargo corregido.'; return;
        }
        const next = clone(s); next.current.promptOracle = a.promptOracle; next.current.promptEvidence = a.promptEvidence; next.current.promptBlocked = a.promptBlocked; next.current.finished = true; persist(next, true);
      }, body, 'primary');
    }

    // ---------- RENDER DÍA 6 (AUDITORÍA DE CINE INTEGRADORA · SIN PISTAS) ----------
    const review=el.closest?.('.flow')?.querySelector('[data-transfer6]');
    function pick6(parent,label,options,value,saveValue){
      const select=mk('select','',mk('label',label,parent));
      select.required=true;
      mk('option','Elige…',select).value='';
      options.forEach((v,i)=>{mk('option',v,select).value=String(i);});
      select.value=value==null?'':String(value);
      if(saveValue)select.onchange=()=>{const next=clone(s);saveValue(next.current.board,select.value===''?null:Number(select.value));persist(next);};
      return select;
    }
    function renderTransfer(){
      if(!review)return;
      review.replaceChildren();
      const a=s.current,b=a.board;
      review.hidden=!b?.locked;
      if(review.hidden)return;
      const task=scenarioOf(a);
      const title=mk('h3','Caso independiente · 8 min',review);
      title.tabIndex=-1;
      mk('p',task.text,review);
      if(a.finished){
        mk('p',task.reason,review);
        mk('p',matchesTransfer(a)?'Transferencia correcta.':'Revisa la transferencia.',review);
        if(!defenseOK(a))mk('p','Revisa en la taquilla el efecto y la prueba de cada incidencia. Solo se comprobó el aislamiento de horarios.',review);
        mk('p',b.tries.length>1?'Reintento asistido · sin acreditación autónoma.':'Primer envío de este intento registrado.',review);
        btn('Consultar la defensa y descargar el informe',()=>el.closest('.flow').querySelector('[data-action="pane:lab"]').click(),review);
        return;
      }
      if(b.tries.length)mk('p',task.hints[b.tries.length-1],review,'s1-warn');
      const fields=task.fields.map(([label,...opts])=>pick6(review,label,opts,null));
      const alert=mk('p','',review);alert.setAttribute('role','alert');
      btn('Evaluar el caso nuevo',()=>{
        const missing=fields.find(x=>x.value==='');
        if(missing){alert.textContent='Completa las cuatro decisiones.';missing.focus();return;}
        const next=clone(s),c=next.current;
        c.board.tries.push(fields.map(x=>Number(x.value)));
        c.finished=matchesTransfer(c)||c.board.tries.length===3;
        if(!persist(next)){alert.textContent=msg.textContent;return;}
        el.closest('.flow').querySelector('[data-action="pane:review"]').click();
        review.querySelector('h3').focus();
      },review,'primary');
    }
    function renderDay6() {
      const a = s.current;
      const vp = d6VariantPairs.find(x => x.key === a.variant) || d6VariantPairs[0];
      renderStepper(['Analizar', 'Taquilla (≤12)', 'Informar', 'Defender'], a.phase);
      mk('p', 'Venta de entradas de cine (sin pistas ni apuntes): de 1 a 8 por compra; adulto 9 €, menor de 12 años 6 €; 10 % de descuento desde 5 entradas; butaca ocupada no se vende; pago rechazado no ocupa butacas; «se puede devolver antes de la sesión».', body, 's1-callout');
      if (a.phase === 0) {
        mk('p', '1. Señala qué regla del requisito es ambigua porque no fija un límite comprobable:', body);
        const rules = ['De 1 a 8 por compra', 'Adulto 9 € y menor de 12 años 6 €', '10 % de descuento desde 5 entradas', 'Una butaca ocupada no se vende', 'Un pago rechazado no ocupa butacas', 'Se puede devolver antes de la sesión'];
        const g = mk('div', '', body, 's1-pill-group');
        rules.forEach((r, idx) => {
          const b = btn(r, () => { const next = clone(s); next.current.ambigPick = idx; persist(next); }, g, a.ambigPick === idx ? 's1-pill selected' : 's1-pill');
          b.setAttribute('aria-pressed', String(a.ambigPick === idx));
        });
        const tq = mk('textarea', '', mk('label', 'Pregunta a Producto con dos interpretaciones y orden de riesgos (redacción pendiente de revisión):', body));
        tq.rows = 3; tq.value = a.ambigQuestion || ''; tq.oninput = () => { a.ambigQuestion = tq.value; };
        btn('Abrir Taquilla de Cine (máx. 12 casos) →', () => {
          if (a.ambigPick === null || !visible(a.ambigQuestion)) { msg.textContent = 'Señala la regla ambigua y escribe tu pregunta y riesgos.'; return; }
          const next = clone(s); next.current.ambigQuestion = a.ambigQuestion; next.current.phase = 1; persist(next, true);
        }, body, 'primary');
        return;
      }
      if (a.phase === 1) {
        mk('p', `Diseña y ejecuta hasta 12 casos (${a.cases.length}/12 registrados; autoguardado tras cada caso). Hay 2 defectos ocultos en esta versión.`, body);
        const sim = mk('div', '', body, 's1-sandbox');
        mk('h4', `Mapa de sala (${d6Occupied.length}/12 ocupadas · ${d6DraftSeats.length} seleccionadas)`, sim);
        const seatGrid = mk('div', '', sim, 's1-seat-grid');
        D6_SEATS.forEach(seat => {
          const occ = d6Occupied.includes(seat), sel = d6DraftSeats.includes(seat);
          const b = btn(`${seat}${occ ? ' ●' : ''}`, () => {
            d6DraftSeats = sel ? d6DraftSeats.filter(x => x !== seat) : [...d6DraftSeats, seat];
            render();
          }, seatGrid, 's1-seat' + (occ ? ' occupied' : '') + (sel ? ' picked' : ''));
          b.setAttribute('aria-pressed', String(sel));
        });
        const form = mk('div', '', sim, 's1-inline-grid');
        const inAge = mk('input', '', mk('label', 'Edad espectador', form)); inAge.type = 'text'; inAge.inputMode = 'numeric'; inAge.value = '25';
        const selPay = mk('select', '', mk('label', 'Pago simulado', form));
        [['1', 'Pago aceptado'], ['0', 'Pago rechazado']].forEach(([val, lbl]) => { const o = mk('option', lbl, selPay); o.value = val; });
        const selExpSt = mk('select', '', mk('label', 'Predicción: estado', form));
        ['Confirmada', 'Rechazada'].forEach(st => { const o = mk('option', st, selExpSt); o.value = st; });
        const inExpTot = mk('input', '', mk('label', 'Predicción: total (€, vacío si rechaza)', form)); inExpTot.type = 'text'; inExpTot.inputMode = 'decimal';
        const inExpOcc = mk('input', '', mk('label', 'Predicción: total butacas ocupadas tras operar', form)); inExpOcc.type = 'text'; inExpOcc.inputMode = 'numeric'; inExpOcc.value = String(d6Occupied.length);
        const actRow = mk('div', '', sim, 's1-actions');
        if (a.cases.length < 12) {
          btn('Ejecutar caso en Taquilla', () => {
            if (!d6DraftSeats.length) { msg.textContent = 'Selecciona al menos una butaca en el mapa.'; return; }
            const age = parseStrictInt(inAge.value), expOcc = parseStrictInt(inExpOcc.value);
            if (!Number.isInteger(age) || age < 0 || !Number.isInteger(expOcc) || expOcc < 0 || expOcc > 12) {
              msg.textContent = 'Indica una edad válida y el número esperado de butacas ocupadas (0–12).'; return;
            }
            const expSt = selExpSt.value;
            const expCents = expSt === 'Confirmada' ? parseMoney(inExpTot.value) : null;
            if (expSt === 'Confirmada' && !Number.isFinite(expCents)) { msg.textContent = 'Si predices Confirmada, escribe el total esperado en €.'; return; }
            const req = { seats: [...d6DraftSeats], age, paymentOk: selPay.value === '1' };
            const oracle = cinemaCalc(d6Occupied, req, []);
            const observed = cinemaCalc(d6Occupied, req, vp.bugs);
            const oracleMatchesUser = oracle.status === expSt && oracle.totalCents === expCents && oracle.occupiedAfter.length === expOcc;
            const entry = {
              occupiedBefore: [...d6Occupied], req,
              userPred: { status: expSt, totalCents: expCents, occupiedCount: expOcc },
              observed, oracleMatchesUser
            };
            const priorOccupied=d6Occupied,priorDraft=d6DraftSeats;
            d6Occupied=[...observed.occupiedAfter];d6DraftSeats=[];
            const next=clone(s);next.current.cases.push(entry);next.current.roomReset=false;
            if(!persist(next)){d6Occupied=priorOccupied;d6DraftSeats=priorDraft;}
          }, actRow, 'primary');
        }
        btn('Reiniciar sala (vaciar butacas)', () => { const before=d6Occupied,draft=d6DraftSeats;d6Occupied=[];d6DraftSeats=[];const next=clone(s);next.current.roomReset=true;if(persist(next))msg.textContent='Sala reiniciada a 0 ocupadas.';else{d6Occupied=before;d6DraftSeats=draft;} }, actRow);
        if (a.cases.length) {
          const tbl = mk('div', '', body, 's1-stack');
          a.cases.forEach((c, idx) => {
            const p = mk('p', `Caso #${idx + 1}: ${c.req.seats.join(',')} (${c.req.seats.length}) · edad ${c.req.age} · pago ${c.req.paymentOk ? 'OK' : 'KO'} → Predijiste: ${c.userPred.status}${c.userPred.totalCents !== null ? ' ' + money(c.userPred.totalCents) : ''} (${c.userPred.occupiedCount} ocup.) · Observado: ${c.observed.status}${c.observed.totalCents !== null ? ' ' + money(c.observed.totalCents) : ''} (${c.observed.occupiedAfter.length} ocup.)${c.oracleMatchesUser ? '' : ' · ⚠ Revisa tu cálculo esperado'}`, tbl, 's1-card');
          });
        }
        btn('Cerrar batería y redactar informe de lanzamiento →', () => {
          if (a.cases.length < 2) { msg.textContent = 'Ejecuta al menos 2 casos antes de pasar al informe.'; return; }
          const next = clone(s); next.current.phase = 2; persist(next, true);
        }, body, 'primary');
        return;
      }
      if (a.phase === 2) {
        mk('p', 'Documenta los 2 defectos encontrados vinculando el caso ejecutado que los demuestra y emite tu recomendación.', body);
        [0, 1].forEach(i => {
          const card = mk('fieldset', '', body, 's1-card');
          mk('legend', `Incidencia #${i + 1}`, card);
          const sBug = mk('select', '', mk('label', 'Defecto detectado', card));
          mk('option', 'Elige…', sBug).value = '';
          Object.entries(d6BugCatalog).forEach(([k, lbl]) => { const o = mk('option', lbl, sBug); o.value = k; });
          sBug.value = a.ticketBugs[i] || '';
          sBug.onchange = () => { const next = clone(s); next.current.ticketBugs[i] = sBug.value || null; persist(next); };
          const sCase = mk('select', '', mk('label', 'Caso ejecutado que lo reproduce', card));
          mk('option', 'Elige caso…', sCase).value = '';
          a.cases.forEach((c, idx) => { const o = mk('option', `Caso #${idx + 1} (${c.req.seats.length} butacas · edad ${c.req.age})`, sCase); o.value = String(idx); });
          sCase.value = a.ticketCases[i] === null ? '' : String(a.ticketCases[i]);
          sCase.onchange = () => { const next = clone(s); next.current.ticketCases[i] = sCase.value === '' ? null : Number(sCase.value); persist(next); };
          const tn = mk('input', '', mk('label', 'Resumen del ticket (redacción pendiente de revisión)', card));
          tn.type = 'text'; tn.maxLength = 240; tn.value = a.ticketNotes[i] || ''; tn.oninput = () => { a.ticketNotes[i] = tn.value; };
        });
        const fRel = mk('fieldset', '', body, 's1-card'); mk('legend', 'Recomendación de lanzamiento', fRel);
        const rg = mk('div', '', fRel, 's1-pill-group');
        ['Publicar tal cual', 'Bloquear publicación', 'Publicar solo con mitigación documentada'].forEach((lbl, j) => {
          const b = btn(lbl, () => { const next = clone(s); next.current.releaseChoice = j; persist(next); }, rg, a.releaseChoice === j ? 's1-pill selected' : 's1-pill');
          b.setAttribute('aria-pressed', String(a.releaseChoice === j));
        });
        [0, 1].forEach(i => {
          const l = mk('label', '', fRel, 's1-check-row');
          const cb = mk('input', '', l); cb.type = 'checkbox'; cb.checked = !!a.citedTickets[i];
          cb.onchange = () => { const next = clone(s); next.current.citedTickets[i] = cb.checked; persist(next); };
          mk('span', `Citar Incidencia #${i + 1} como evidencia de mi recomendación`, l);
        });
        btn('Pasar a la defensa ante Dirección →', () => {
          if (!a.ticketBugs[0] || !a.ticketBugs[1] || a.ticketCases[0] === null || a.ticketCases[1] === null || a.releaseChoice === null) {
            msg.textContent = 'Completa los 2 tickets, sus casos vinculados y la recomendación.'; return;
          }
          if(!a.citedTickets.every(Boolean)){msg.textContent='Cita ambas incidencias antes de defender tu decisión.';return;}
          if(!a.ticketNotes.every(visible)){msg.textContent='Redacta el resumen de cada ticket antes de continuar.';return;}
          const next = clone(s); next.current.ticketNotes = a.ticketNotes; next.current.phase = 3; persist(next, true);
        }, body, 'primary');
        return;
      }
      if(!a.board)a.board=newBoard();
      const go=()=>{el.closest('.flow').querySelector('[data-action="pane:review"]').click();review.querySelector('h3').focus();};
      if(a.board.locked){
        btn('Resolver el caso en Revisa',go,body,'primary');return;
      }
      mk('p','Defensa · 15 min. El estreno es mañana. Las dos correcciones de venta se prometen para después del estreno. Solo se ha verificado que la página aislada de horarios no permite comprar, tampoco por enlace directo.',body,'s1-warn');
      mk('strong','Dictamen inicial');mk('p',initialChoices[a.releaseChoice]);
      a.ticketBugs.forEach((bug,i)=>{
        const card=mk('fieldset','',body,'s1-card');
        mk('legend','Ticket '+(i+1),card);
        mk('p',d6BugCatalog[bug],card);
        mk('p','Caso '+(a.ticketCases[i]+1),card);
        mk('p',a.ticketNotes[i],card).setAttribute('data-user-text','');
        [impacts,gates,protection].forEach((opts,j)=>pick6(card,fieldNames[j],opts,a.board.links[i][j],(b,v)=>{b.links[i][j]=v;}));
      });
      pick6(body,'Riesgo residual y condición de parada',risks,a.board.risk,(b,v)=>{b.risk=v;});
      mk('h4','Decisión final bajo presión');
      const dg=mk('div','',body,'s1-pill-group');
      finalChoices.forEach((lbl,j)=>{
        const b=btn(lbl,()=>{const next=clone(s);next.current.defenseChoice=j;persist(next);},dg,a.defenseChoice===j?'s1-pill selected':'s1-pill');
        b.setAttribute('aria-pressed',String(a.defenseChoice===j));
      });
      const td=mk('textarea','',mk('label','Justifica qué cambió o por qué mantienes tu decisión. Explica el riesgo que queda y cuándo pararías. Revisión humana pendiente.',body));
      td.rows=4;td.maxLength=1500;td.value=a.defenseText;td.oninput=()=>{a.defenseText=td.value;};
      btn('Guardar defensa y pasar a Revisa',()=>{
        const empty=body.querySelector('select:invalid');
        if(empty||a.defenseChoice===null||!visible(a.defenseText)){msg.textContent='Completa las dos fichas, el riesgo, la decisión y la defensa.';empty?.focus();return;}
        const next=clone(s);next.current.board.locked=true;
        if(persist(next))go();
      },body,'primary');

    }

    function render() {
      if(id===5)renderTransfer();
      body.replaceChildren();
      msg.textContent = '';
      tag.textContent = (already ? 'RETO PRÁCTICO · XP YA REGISTRADOS' : 'RETO PRÁCTICO · 20 XP AL SUPERARLO') + ' · ' + durations[id];
      const g = gradeAttempt(id, s.current);
      if (g) { renderSummary(g); return; }
      if (s.history.length) {
        mk('p', `Intento ${s.history.length + 1} · ${s.history.some(a=>a.variant===s.current.variant)?'Repaso de variante conocida (no acredita competencia nueva)':'Variante no vista'}. Se conserva el historial anterior.`, body, 's1-muted');
      }
      if (id === 0) renderDay1();
      else if (id === 1) renderDay2();
      else if (id === 2) renderDay3();
      else if (id === 3) renderDay4();
      else if (id === 4) renderDay5();
      else renderDay6();
    }
    render();
  }

  return {
    VERSION, ids, titles, durations,
    d1Variants, d1Scenarios, d1Observations,
    d2Variants, d2Mutants, parkingCalc, evaluateParkingBattery,
    d3Variants, createRestaurantState, restaurantOccupied, applyRestaurantStep, replayRestaurantSteps, verifyRestaurantTicket,
    d4Budget, d4Variants, d4Catalog, d4Roles, cartC, d4Selected, d4Minutes, d4Expected, d4Observed,
    d5Variants, d5Claims, d5BugChoices, createBoardState, boardAction,
    D6_SEATS, d6VariantPairs, d6BugCatalog, cinemaCalc, cinemaDetectsBug,
    initial, decode, gradeAttempt, results, demonstrated, completed, status, restart, dossier, mount
  };
})();
