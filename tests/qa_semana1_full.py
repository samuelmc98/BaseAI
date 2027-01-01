"""IT-014 end-to-end: each new challenge through real DOM and persistence, never production data."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os,sys,json
ROOT=Path.cwd()
def route(r):
 u=urlparse(r.request.url);f=(ROOT/(u.path[1:] or 'index.html')).resolve()
 if u.hostname=='qa.github.io' and f.is_relative_to(ROOT) and f.is_file():r.fulfill(path=f)
 else:r.abort()
def run(b,w,t):
 c=b.new_context(viewport={'width':w,'height':820},is_mobile=w<500,has_touch=w<500,reduced_motion='reduce');c.route('**/*',route);p=c.new_page();p.set_default_timeout(12000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto('https://qa.github.io/');L=p.locator
 def act(k):L('[data-action="'+k+'"]:visible').first.press('Enter')
 if t=='light':p.locator('[data-theme-toggle]').click()
 act('resume')
 def enter(d):
  act('view:plan');week=L('[data-action="week:0"]');week.locator('xpath=ancestor::details').evaluate('(e)=>e.open=true');week.press('Enter');L('[data-days]').evaluate('(e)=>e.open=true');act('day:'+str(d));act('pane:lab');return L('[data-s1-challenge="'+str(d)+'"]')
 def click(box,name):box.get_by_role('button',name=name,exact=True).press('Enter')
 def finish(box,d):
  if d!=5:box.get_by_role('button',name='Finalizar',exact=False).press('Enter')
  assert 'Competencia demostrada' in box.inner_text(),(d,box.inner_text())
  assert p.evaluate('(d)=>BaseIA.Semana1Retos.demonstrated(d,JSON.parse(localStorage["campus2027:local"]).evidence[d])',d)
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
  with p.expect_download() as dl:click(box,'Descargar mi evidencia y entregables')
  payload=Path(dl.value.path()).read_text();assert 'Intento 1' in payload and 'pendiente' in payload
  act('pane:review');assert L('[data-session-state]').inner_text()=='Competencia demostrada'
  print(w,t,'D'+str(d+1),'DOM + evaluación + dossier OK',flush=True)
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
 click(box,'Ejecutar batería contra las 7 versiones');assert '7 / 7 cazadas' in box.inner_text()
 p.reload();box=enter(1);assert '7 / 7 cazadas' in box.inner_text()
 for f in box.locator('.s1-mutant input').all():f.fill('Regla separada por el valor de frontera')
 finish(box,1)
 # D3 reproduce in the live application, then design two minimal tickets.
 box=enter(2);click(box,'Cumple (prueba negativa pasa)');box.locator('input[type=text]').fill('El rechazo es el esperado.');click(box,'Entrar a la app del restaurante →')
 app=box.locator('.s1-sandbox');app.get_by_label('Nombre',exact=True).fill('Ana');click(app,'Crear reserva');app.get_by_label('Nuevo turno').select_option('21:00');app.get_by_label('Nuevos comensales').fill('6');click(app,'Guardar edición');assert '13:00 · 6 comensales' in app.inner_text();click(box,'Pasar a construir los 2 tickets reproducibles →')
 for num,steps in enumerate([[('create','13:00','4'),('edit','21:00','6')],[('create','13:00','6'),('edit','13:00','8'),('cancel','13:00','8')]]):
  card=box.locator('fieldset').nth(num)
  for op,shift,guests in steps:
   card.get_by_label('Acción').select_option(op);card.get_by_label('Turno').select_option(shift);card.get_by_label('Comensales').fill(guests);click(card,'+ Añadir paso')
  assert 'Reproducido desde cero sin pasos sobrantes' in card.inner_text();card.get_by_label('Esperado',exact=True).fill('El cambio y el aforo se guardan correctamente');card.get_by_label('Observado',exact=True).fill('La hora o el aforo no coinciden con la regla')
 click(box,'Guardar tickets y responder lo que no es defecto →');box.locator('.s1-pill-group button').nth(2).press('Enter');box.locator('textarea').fill('El límite acordado es de 30 caracteres.');finish(box,2)
 # D4 separately exercised by qa_evidence.py, including immutable predictions and release decision.
 # D5 real board actions and replay after reload.
 box=enter(4)
 for i,v in enumerate(['29,99','30','30,01']):box.locator('input[type=text]').nth(i).fill(v)
 click(box,'Guardar calentamiento y auditar al agente IA →')
 for i,k in enumerate([0,0,1,2,3,1]):box.locator('fieldset').nth(i).locator('button').nth(k).press('Enter')
 click(box,'Cerrar auditoría y pasar a explorar la app →');app=box.locator('.s1-sandbox');app.get_by_label('Título de ficha').fill('Ficha A');app.get_by_label('Detalle').fill('Detalle A');click(app,'Crear ficha');click(app,'Abrir');app.get_by_label('Título',exact=True).fill('Ficha B');click(app,'Guardar cambios');click(app,'Cerrar y volver a la lista');p.reload();box=enter(4);app=box.locator('.s1-sandbox');assert 'Ficha B' in app.inner_text();click(app,'Abrir');assert 'Evidencia de fallo capturada' in box.inner_text();box.locator('fieldset').get_by_role('button').nth(0).press('Enter');box.locator('textarea').last.fill('El título volvió a Ficha A al reabrir.');click(box,'Pasar a corregir el encargo para el agente IA →')
 for f in box.locator('textarea').all():f.fill('Comparar el título guardado y reabierto; registrar ambos; si falta evidencia, bloqueado.')
 finish(box,4)
 # D6 run two actual hidden failures, including room state across reload and explicit reset.
 box=enter(5);box.locator('.s1-pill-group button').nth(5).press('Enter');box.locator('textarea').fill('¿Qué plazo exacto antes de la sesión?');click(box,'Abrir Taquilla de Cine (máx. 12 casos) →')
 app=box.locator('.s1-sandbox');click(app,'A1');click(app,'A2');app.get_by_label('Pago simulado').select_option('0');app.get_by_label('Predicción: estado').select_option('Rechazada');app.get_by_label('Predicción: total butacas ocupadas tras operar').fill('0');click(app,'Ejecutar caso en Taquilla');assert '2/12 ocupadas' in app.inner_text();p.reload();box=enter(5);app=box.locator('.s1-sandbox');assert '2/12 ocupadas' in app.inner_text();click(app,'Reiniciar sala (vaciar butacas)')
 for seat in ['B1','B2','B3','B4']:click(app,seat)
 app.get_by_label('Edad espectador').fill('30');app.get_by_label('Predicción: total (€, vacío si rechaza)').fill('36');app.get_by_label('Predicción: total butacas ocupadas tras operar').fill('4');click(app,'Ejecutar caso en Taquilla');assert '32,40' in box.inner_text()
 click(box,'Cerrar batería y redactar informe de lanzamiento →')
 for i,(bug,case) in enumerate([('rejectedOccupies','0'),('discountAt4','1')]):
  card=box.locator('fieldset').nth(i);card.get_by_label('Defecto detectado').select_option(bug);card.get_by_label('Caso ejecutado que lo reproduce').select_option(case);card.get_by_label('Resumen del ticket',exact=False).fill('Estado e importe comparados con la regla')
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
 assert not errors,errors;c.close()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu']);combos=[(360,'light'),(1366,'dark'),(360,'dark'),(1366,'light')]
 if len(sys.argv)>1:combos=[combos[int(sys.argv[1])]]
 for w,t in combos:run(b,w,t)
 b.close()
