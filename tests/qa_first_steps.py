"""Fresh English profile, four weekly exams, JavaScript sandbox, evidence and persistence."""
from pathlib import Path
from qa_evidence import route, ev_answers
from playwright.sync_api import expect, sync_playwright
import os,json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce')
 c.route('**/*',route);p=c.new_page();p.set_default_timeout(10000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('https://qa.github.io/');L=p.locator
 def act(key):L('[data-action="'+key+'"]:visible').first.press('Enter')
 def audit():
  missing=p.evaluate("()=>{BaseIA.Language.scan();return BaseIA.Language.missing()}")
  if missing:errors.extend(missing);print('MISSING',missing,flush=True)
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
 def exam(w):
  L('[data-exam] summary').press('Enter')
  answers=p.evaluate('w=>BaseIA.enero[w].quiz.map(q=>q[2])',w)
  for i,k in enumerate(answers):
   audit()
   L(f'input[name="q{i}"][value="{k}"]').check()
   if i<4:act('question:next')
   if w==3 and i==0:
    def snapshot():return L('[data-quiz] input').evaluate_all('(xs)=>xs.map(x=>[x.name,x.value,x.checked])')
    before=snapshot()
    p.reload();act('return-work')
    assert snapshot()==before
    assert L('input[name="q1"]').first.is_visible()
  L('[data-quiz] button[type=submit]').press('Enter')
  assert p.evaluate('w=>JSON.parse(localStorage["campus2027:local"]).grades[w]',w)==100
  for i in range(5):
   audit()
   if i<4:act('question:next')
 assert L('.journey-hero h1').inner_text()=='Aprende QA e inteligencia artificial'
 L('#language-toggle').click();expect(L('html')).to_have_attribute('lang','en');p.reload()
 expect(L('html')).to_have_attribute('lang','en')
 assert p.evaluate('document.documentElement.lang')=='en'
 assert L('.journey-hero h1').inner_text()=='Learn QA and artificial intelligence'
 def en(t):return p.evaluate('t=>BaseIA.Language.localize(t)',t)
 act('start:0')
 def enter(d):
  act('view:plan');week=L('[data-action="week:0"]');week.locator('xpath=ancestor::details').evaluate('(e)=>e.open=true');week.press('Enter');L('[data-days]').evaluate('(e)=>e.open=true');act('day:'+str(d));act('pane:lab');return L('[data-s1-challenge="'+str(d)+'"]')
 def click(box,name):
  audit()
  idx=box.locator('button').evaluate_all('(bs,t)=>bs.findIndex(b=>BaseIA.Language.sourceText(b).trim()===t)',name)
  assert idx>=0,name
  box.locator('button').nth(idx).press('Enter')
 def finish(box,d):
  idx=box.locator('button').evaluate_all("bs=>bs.findIndex(b=>BaseIA.Language.sourceText(b).startsWith('Finalizar'))")
  if d!=5:
   assert idx>=0
   box.locator('button').nth(idx).press('Enter')
  audit()
  assert 'Competencia demostrada' in box.evaluate('b=>BaseIA.Language.sourceText(b)'),d
  assert p.evaluate('(d)=>BaseIA.Semana1Retos.demonstrated(d,JSON.parse(localStorage["campus2027:local"]).evidence[d])',d)
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
  with p.expect_download() as dl:click(box,'Descargar mi evidencia y entregables')
  payload=Path(dl.value.path()).read_text();assert 'Attempt 1' in payload
  assert not any(token in payload for token in ['"caso":','"juicio":','"prueba":','"oraculo":','"defecto":','"status":"Confirmada"','"status":"Rechazada"']),d
  if d==5:assert 'Initial verdict' in payload and 'Final verdict' in payload and 'Independent case' in payload
  if d==0:assert '"case":' in payload and 'Daño a socios y aforo' in payload and 'Un socio al día reserva.' not in payload
  if d==2:assert 'Booking #1 created: Ana' in payload and 'Reserva #' not in payload
  if d==3:assert '"verdict":"Pass"' in payload and 'Criteria met:' in payload
  if d%2:click(box,'Copiar resumen al cuaderno')
  act('pane:review');audit();assert L('[data-session-state]').evaluate('b=>BaseIA.Language.sourceText(b)')=='Competencia demostrada'
  if not d%2:act('save-summary');audit()
  if d==5:
   exam(0)
   with p.expect_download() as wk:act('dossier')
   assert 'Simulated practice' in Path(wk.value.path()).read_text()
  act('complete')
  assert p.evaluate('i=>!!JSON.parse(localStorage["campus2027:local"]).done[i]',d)
  audit()
  print('D'+str(d+1),'DOM + evaluación + dossier OK',flush=True)
 # D1 full progression, predictions and observed evidence locked.
 box=enter(0)
 for i,f in enumerate(box.locator('input[type=text]').all()):f.fill(['¿Cuál es el límite?','Dos horas','Tres horas'][i%3])
 click(box,'Cerrar preguntas y recibir respuestas de Producto →')
 for i,k in enumerate([0,1,3,2,3,0,3,3]):box.locator('fieldset').nth(i).locator('button').nth(k).press('Enter')
 click(box,'Bloquear predicciones y observar la app →')
 for i,k in enumerate([0,1,1,0,0,2,0,3]):box.locator('fieldset').nth(i).locator('button').nth(k).press('Enter')
 click(box,'Guardar clasificaciones y priorizar riesgos →')
 for i in [0,1,2]:box.locator('input[type=checkbox]').nth(i).check()
 for f in box.locator('input[type=text]').all():f.fill('Daño a socios y aforo')
 finish(box,0)
 # D2 design a first independent battery and retain all case values on reload.
 box=enter(1);box.locator('textarea').fill('Inválidos, gratuitos, horas y tope con residente.');click(box,'Pasar al laboratorio de 7 versiones defectuosas →')
 cases=[('0',False,True,''),('30',False,False,'0'),('60',False,False,'2'),('600',True,False,'9'),('1440',False,False,'18'),('1441',False,True,''),('30,5',False,True,'')]
 for i,(minutes,res,rej,amt) in enumerate(cases):
  if i:click(box,'+ Añadir caso')
  row=box.locator('.s1-case-row').nth(i);row.locator('input[type=text]').nth(0).fill(minutes);row.locator('input[type=checkbox]').nth(0).set_checked(res);row.locator('input[type=checkbox]').nth(1).set_checked(rej)
  if not rej:row.locator('input[type=text]').nth(1).fill(amt)
 click(box,'Ejecutar batería contra las 7 versiones');assert '7 / 7 cazadas' in box.evaluate('b=>BaseIA.Language.sourceText(b)')
 p.reload();box=enter(1);assert '7 / 7 cazadas' in box.evaluate('b=>BaseIA.Language.sourceText(b)')
 for f in box.locator('.s1-mutant input').all():f.fill('Regla separada por el valor de frontera')
 finish(box,1)
 # D3 reproduce in the live application, then design two minimal tickets.
 box=enter(2);click(box,'Cumple (prueba negativa pasa)');box.locator('input[type=text]').fill('El rechazo es el esperado.');click(box,'Entrar a la app del restaurante →')
 app=box.locator('.s1-sandbox');app.get_by_label(en('Nombre'),exact=True).fill('Ana');click(app,'Crear reserva');app.get_by_label(en('Nuevo turno')).select_option('21:00');app.get_by_label(en('Nuevos comensales')).fill('6');click(app,'Guardar edición');assert '13:00 · 6 comensales' in app.evaluate('b=>BaseIA.Language.sourceText(b)');click(box,'Pasar a construir los 2 tickets reproducibles →')
 for num,steps in enumerate([[('create','13:00','4'),('edit','21:00','6')],[('create','13:00','6'),('edit','13:00','8'),('cancel','13:00','8')]]):
  card=box.locator('fieldset').nth(num)
  for op,shift,guests in steps:
   card.get_by_label(en('Acción')).select_option(op);card.get_by_label(en('Turno')).select_option(shift);card.get_by_label(en('Comensales')).fill(guests);click(card,'+ Añadir paso')
  assert 'Reproducido desde cero sin pasos sobrantes' in card.evaluate('b=>BaseIA.Language.sourceText(b)');card.get_by_label(en('Esperado'),exact=True).fill('El cambio y el aforo se guardan correctamente');card.get_by_label(en('Observado'),exact=True).fill('La hora o el aforo no coinciden con la regla')
 click(box,'Guardar tickets y responder lo que no es defecto →');box.locator('.s1-pill-group button').nth(2).press('Enter');box.locator('textarea').fill('El límite acordado es de 30 caracteres.');finish(box,2)
 # D4: submit an English prediction for unavailable stock.

 box=enter(3)
 cards = box.locator('.s1-test-card')
 for idx, role in [(0, 'Humo'), (1, 'Humo'), (2, 'Confirmación'), (3, 'Confirmación'), (7, 'Regresión'), (8, 'Regresión'), (9, 'Regresión')]:
     click(cards.nth(idx),role)
 box.locator('textarea').fill('Humo, confirmaciones INC-01/INC-02, stock y cupones dentro de 20 min.')
 click(box,'Guardar plan inicial →')
 box.locator('textarea').fill('Mantengo cupones y stock dentro del presupuesto de 25 min.')
 click(box,'Cerrar plan y predecir resultados →')
 click(box,'Precios visibles')
 inps = box.locator('input[type=text]')
 for i, val in enumerate(['15', '55', '63,75', 'Blocked', '41', '68']):
     inps.nth(i).fill(val)
 click(box,'Bloquear predicciones y ejecutar versión C →')

 box=enter(3)
 fsets = box.locator('fieldset')
 for j in range(7):
     click(fsets.nth(j),('Falla' if j == 5 else 'Pasa'))
 click(fsets.nth(7),'Cerrar ambos con evidencia de confirmación')
 click(fsets.nth(8),'El cupón del 10 % deja de aplicarse')
 click(fsets.nth(9),'Bloquear C y abrir incidencia nueva')
 box.locator('textarea').fill('Ticket: cupón 10 % omitido en 40 € (45 vs 41 €). Pendiente 50,01 y 74,99.')
 finish(box,3)
 # D5 real board actions and replay after reload.
 box=enter(4)
 for i,v in enumerate(['29,99','30','30,01']):box.locator('input[type=text]').nth(i).fill(v)
 click(box,'Guardar calentamiento y auditar al agente IA →')
 for i,k in enumerate([0,0,1,2,3,1]):box.locator('fieldset').nth(i).locator('button').nth(k).press('Enter')
 click(box,'Cerrar auditoría y pasar a explorar la app →');app=box.locator('.s1-sandbox');app.get_by_label(en('Título de ficha')).fill('Ficha A');app.get_by_label(en('Detalle')).fill('Detalle A');click(app,'Crear ficha');click(app,'Abrir');app.get_by_label(en('Título'),exact=True).fill('Ficha B');click(app,'Guardar cambios');click(app,'Cerrar y volver a la lista');p.reload();box=enter(4);app=box.locator('.s1-sandbox');assert 'Ficha B' in app.evaluate('b=>BaseIA.Language.sourceText(b)');click(app,'Abrir');assert 'Evidencia de fallo capturada' in box.evaluate('b=>BaseIA.Language.sourceText(b)');box.locator('fieldset').get_by_role('button').nth(0).press('Enter');box.locator('textarea').last.fill('El título volvió a Ficha A al reabrir.');click(box,'Pasar a corregir el encargo para el agente IA →')
 for f in box.locator('textarea').all():f.fill('Comparar el título guardado y reabierto; registrar ambos; si falta evidencia, bloqueado.')
 finish(box,4)
 # D6 run two actual hidden failures, including room state across reload and explicit reset.
 box=enter(5);box.locator('.s1-pill-group button').nth(5).press('Enter');box.locator('textarea').fill('¿Qué plazo exacto antes de la sesión?');click(box,'Abrir Taquilla de Cine (máx. 12 casos) →')
 app=box.locator('.s1-sandbox');click(app,'A1');click(app,'A2');app.get_by_label(en('Pago simulado')).select_option('0');app.get_by_label(en('Predicción: estado')).select_option('Rechazada');app.get_by_label(en('Predicción: total butacas ocupadas tras operar')).fill('0');click(app,'Ejecutar caso en Taquilla');assert '2/12 ocupadas' in app.evaluate('b=>BaseIA.Language.sourceText(b)');p.reload();box=enter(5);app=box.locator('.s1-sandbox');assert '2/12 ocupadas' in app.evaluate('b=>BaseIA.Language.sourceText(b)');click(app,'Reiniciar sala (vaciar butacas)')
 for seat in ['B1','B2','B3','B4']:click(app,seat)
 app.get_by_label(en('Edad espectador')).fill('30');app.get_by_label(en('Predicción: total (€, vacío si rechaza)')).fill('36');app.get_by_label(en('Predicción: total butacas ocupadas tras operar')).fill('4');click(app,'Ejecutar caso en Taquilla');assert '32,40' in box.evaluate('b=>BaseIA.Language.sourceText(b)')
 click(box,'Cerrar batería y redactar informe de lanzamiento →')
 for i,(bug,case) in enumerate([('rejectedOccupies','0'),('discountAt4','1')]):
  card=box.locator('fieldset').nth(i);card.get_by_label(en('Defecto detectado')).select_option(bug);card.get_by_label(en('Caso ejecutado que lo reproduce')).select_option(case);card.get_by_label('Ticket summary',exact=False).fill('Estado e importe comparados con la regla')
 click(box,'Bloquear publicación');box.locator('input[type=checkbox]').nth(0).check();box.locator('input[type=checkbox]').nth(1).check();click(box,'Pasar a la defensa ante Dirección →')
 for i,v in enumerate([0,1,0,1,4,0,1]):box.locator('select').nth(i).select_option(str(v))
 click(box,'Bloquear la venta')
 box.locator('textarea').fill('Mantengo el bloqueo por cobro y ocupación incorrectos. Repetir ambos casos.')
 click(box,'Guardar defensa y pasar a Revisa')
 transfer=L('[data-transfer6]')
 assert transfer.is_visible() and transfer.locator('h3').evaluate('e=>e===document.activeElement')
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
 for i,v in enumerate([1,2,0,1]):transfer.locator('select').nth(i).select_option(str(v))
 click(transfer,'Evaluar el caso nuevo')
 assert p.evaluate('BaseIA.Semana1Retos.demonstrated(5,JSON.parse(localStorage["campus2027:local"]).evidence[5])')
 act('pane:lab')
 finish(box,5)
 act('view:record');p.evaluate("document.querySelectorAll('details').forEach(e=>e.open=true)");audit()
 p.reload();audit();act('resume')
 assert L('[data-action="day:0"]').count()==1
 for d in range(6):
  act('pane:lab');source=L('[name=source]')
  solution=p.evaluate('(d)=>"function valida(x){"+BaseIA.Practicas.snippets[d][3]+";}"',d)
  source.fill(solution);L('[data-op="Probar función"]').press('Enter')
  expect(p.locator('[data-log]')).to_contain_text('PASS · Case 5',timeout=10000)
  assert L('[data-log]').inner_text().count('PASS · Case')==5
  L('[data-notebook] summary').press('Enter');act('worksheet')
  notes=L('[data-notes]');sheet=notes.input_value()
  assert ('Input and initial state' if d<5 else 'Project summary') in sheet,sheet
  filled=sheet.replace('…','QA: value 12')
  notes.fill(filled);L('#language-toggle').click();assert notes.input_value()==filled
  assert p.evaluate('d=>BaseIA.CampusState.noteReady(document.querySelector("[data-notes]").value,1,d,"template")',d)
  L('#language-toggle').click();assert source.input_value()==solution
  act('pane:review');audit()
  box=L('[data-evidence]');idx=d+6
  stages=ev_answers.get(idx) or p.evaluate('id=>BaseIA.Competencias.steps(id).map(q=>q.fields.map(f=>f.expected??"Sample reasoning for manual review"))',idx)
  for stage in stages:
   controls=box.locator('form select, form textarea, form input')
   assert controls.count()==len(stage),(idx,stage)
   for i,val in enumerate(stage):
    item=controls.nth(i)
    if item.evaluate('e=>e.tagName')=='SELECT':item.select_option(str(val))
    else:item.fill(str(val))
   box.locator('form button[type=submit]').press('Enter');audit()
  if d==5:exam(1)
  act('complete')
  assert p.evaluate('i=>!!JSON.parse(localStorage["campus2027:local"]).done[i]',idx)
  print('S2D',d+1,'OK',flush=True)
 p.reload();expect(L('html')).to_have_attribute('lang','en');audit();assert p.evaluate('document.documentElement.lang')=='en'
 assert p.evaluate("Object.values(JSON.parse(localStorage['campus2027:local']).done).filter(Boolean).length") == 12
 assert L('.start-path small').inner_text()=='12 / 24'
 act('start:2')
 for d in range(6):
  idx=d+12
  case=L('booking-check')
  assert case.is_visible()
  case.locator('button').press('Enter')
  assert 'whole number' in case.inner_text()
  n=case.evaluate('e=>e.seats')
  case.locator('input').fill(str([n-2,2,n,400,1,3][d]))
  case.locator('button').press('Enter')
  assert 'Correct prediction' in case.inner_text()
  L('#language-toggle').click()
  assert 'Predicción correcta' in case.inner_text()
  L('#language-toggle').click()
  act('pane:lab')
  def op(key):L('[data-op="'+key+'"]').press('Enter')
  if d==5:
   L('[name=readme]').fill('QA-01')
   op('git add README.md')
   L('[name=readme]').fill('QA-01 and QA-02')
   op('git commit')
   assert 'QA-01' in L('[data-log]').inner_text() and 'QA-02' not in L('[data-log]').inner_text()
   op('git diff')
   assert 'QA-02' in L('[data-log]').inner_text()
  else:
   assert L('[name=route] option').all_text_contents()==['GET /viajes','GET /viajes/7','GET /viajes/99','POST /reservas']
   op('Ver viaje')
   assert 'GET /viajes/7' in L('[data-log]').inner_text()
   L('[name=route]').select_option('POST /reservas')
   for value,code in [('0',400),('3',409),('2',201),('1',409)]:
    L('[name=body]').fill('{"plazas":'+value+'}')
    op('Enviar petición')
    assert str(code) in L('[data-log]').inner_text().splitlines()[-1]
  L('[data-notebook] summary').press('Enter');act('worksheet')
  notes=L('[data-notes]')
  notes.fill(notes.input_value().replace('…','QA evidence '+str(idx)))
  act('pane:review');audit()
  box=L('[data-evidence]');stages=ev_answers.get(idx) or p.evaluate('id=>BaseIA.Competencias.steps(id).map(q=>q.fields.map(f=>f.expected??"Sample reasoning for manual review"))',idx)
  for stage in stages:
   controls=box.locator('form select, form textarea, form input')
   assert controls.count()==len(stage),(idx,stage)
   for i,val in enumerate(stage):
    item=controls.nth(i)
    if item.evaluate('e=>e.tagName')=='SELECT':item.select_option(str(val))
    else:item.fill(str(val))
   box.locator('form button[type=submit]').press('Enter');audit()
  if d==5:
   exam(2)
   for lang in ['en','es']:
    if lang=='es':L('#language-toggle').click()
    with p.expect_download() as download:act('dossier')
    report=download.value.path().read_text()
    if lang=='en':
     assert 'GET /bicis/7' in report and 'GET /bikes/7' not in report
     assert 'Sample reasoning for manual review' in report
     assert 'Registra tus expectativas' not in report and 'Estado después de la petición' not in report
    assert ('Day 6' if lang=='en' else 'Día 6') in report
    assert all(('QA evidence '+str(k)) in report for k in range(12,18))
   L('#language-toggle').click()
  act('complete')
  assert p.evaluate('i=>!!JSON.parse(localStorage["campus2027:local"]).done[i]',idx)
  print('S3D',d+1,'OK',flush=True)
 p.reload();audit()
 assert L('.start-path small').inner_text()=='18 / 24'
 act('start:3')
 for d in range(6):
  idx=d+18
  audit();act('pane:lab');audit()
  if d==5:
   L('[data-lab] details.extra summary').press('Enter')
   for k in ['A1','A3','B0','B1','B2','B4']:
    L('[data-lab] input[name="'+k+'"]').check()
   L('[data-op="Contrastar matriz"]').press('Enter');audit()
   outcome=L('[data-log]').inner_text()
   assert '2/5' in outcome and '4/5' in outcome and outcome.count('5/5')==2,outcome
   assert 'Correct answers' in outcome,outcome
   L('[data-lab] details.extra summary').press('Enter')
  L('[data-notebook] summary').press('Enter');act('worksheet')
  notes=L('[data-notes]')
  notes.fill(notes.input_value().replace('…','Faro evidence '+str(idx)))
  act('pane:review');audit()
  box=L('[data-evidence]')
  stages=p.evaluate('id=>BaseIA.Competencias.steps(id).map(q=>q.fields.map(f=>f.expected??"Sample reasoning for manual review"))',idx)
  for stage in stages:
   controls=box.locator('form select, form textarea, form input')
   assert controls.count()==len(stage)
   for i,val in enumerate(stage):
    item=controls.nth(i)
    if item.evaluate('e=>e.tagName')=='SELECT':item.select_option(str(val))
    else:item.fill(str(val))
   box.locator('form button[type=submit]').press('Enter');audit()
  for details in box.locator('details').all():
   details.locator('summary').press('Enter');audit()
  assert 'Sample reasoning for manual review' in box.inner_text()
  if d==5:
   exam(3)
   with p.expect_download() as download:act('dossier')
   report=download.value.path().read_text()
   assert 'A fictional school' in report and 'Registra tus expectativas' not in report
   assert 'Day 6' in report and all('Faro evidence '+str(k) in report for k in range(18,24))
  act('complete')
  assert p.evaluate('i=>!!JSON.parse(localStorage["campus2027:local"]).done[i]',idx)
 p.reload();audit()
 assert L('.start-path small').inner_text()=='24 / 24'
 assert not errors,errors
 c.close();b.close()
