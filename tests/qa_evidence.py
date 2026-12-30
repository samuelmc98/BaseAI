"""IT-011: isolated browser, deliberate fictitious records and no external network."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os,json
ROOT=Path.cwd()
answers={2:[['0','0'],['1','1'],['1','1'],['1','2'],['1','2'],['0','0'],['0','0']]+[[v] for v in ['1','1','0','1','1','1','0']]+[['0'],['1'],['B, sala libre; introducir 32 y solicitar. Esperado rechazo; observado reserva directa. Ocupa intervalo no válido. Prioridad alta.','2']],3:[['0','1'],['55','63,75','41','68.74'],['1','1','1','0'],['1','1','1','Faltan 5 € de portes justo por debajo del umbral. Bloquear C.']],5:[['0'],['1']],6:[['185','0'],['Number(x) + 5','12','26','1'],['1']],8:[['1']],9:[['0','0','1','1','1','1','0','1','2'],['2']],10:[['3','1'],['1','1','0'],['1','0','0']],16:[['1'],['0','0','0'],['1','0','0','1']]}

def route(r):
 u=urlparse(r.request.url);f=ROOT/(u.path[1:] or 'index.html')
 if u.hostname=='qa.github.io' and f.is_file() and f.resolve().is_relative_to(ROOT):r.fulfill(path=f)
 else:r.abort()

def run(b,width,theme):
 ctx=b.new_context(viewport={'width':width,'height':820},is_mobile=width<500,has_touch=width<500,reduced_motion='reduce')
 ctx.route('**/*',route);p=ctx.new_page();p.set_default_timeout(10000);errors=[];dialogs=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:(dialogs.append((d.type,d.message)),d.accept()))
 p.goto('https://qa.github.io/');L=p.locator
 def act(x):L('[data-action="'+x+'"]:visible').first.press('Enter')
 if theme=='dark':act('theme')
 def enter(id):
  # Seed only navigation by opening the programme; no synthetic completion.
  if not L('.desk-nav').count():act('resume')
  act('view:plan')
  week=L('[data-action="week:'+str(id//6)+'"]');week.locator('xpath=ancestor::details').evaluate('(e)=>e.open=true');week.press('Enter')
  days=L('[data-days]');days.evaluate('(e)=>e.open=true');act('day:'+str(id%6));act('pane:review')
  assert L('[data-evidence="'+str(id)+'"]').is_visible()
 def record():return p.evaluate("JSON.parse(localStorage['campus2027:local']||'{}')")
 def step(box,values):
  fields=box.locator('form select, form textarea, form input');assert fields.count()==len(values),(fields.count(),values)
  for i,val in enumerate(values):
   f=fields.nth(i)
   if f.evaluate('(e)=>e.tagName')=='SELECT':f.select_option(val)
   else:f.fill(val)
  box.locator('form button[type=submit]').press('Enter')
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,theme,box.inner_text())
 for id,vals in answers.items():
  enter(id);box=L('[data-evidence="'+str(id)+'"]')
  assert 'Sin evidencia registrada' in L('[data-evidence-label]').inner_text()
  box.locator('form button[type=submit]').press('Enter');assert box.locator('[aria-invalid=true]').count()>=1
  if id==2:assert 'Resultado observado:' not in box.inner_text()
  if id==3:
   step(box,['0','0']);assert 'distintas' in box.inner_text()
   if width==360 and theme=='light':
    # Simulate another tab writing a historical note after this snapshot.
    p.evaluate("let r=JSON.parse(localStorage['campus2027:local']);r.notes['222']='otra pestaña';localStorage.setItem('campus2027:local',JSON.stringify(r));void 0")
    prev=record();step(box,['0','1']);assert 'Sin guardar' in box.inner_text() and record()==prev
    p.reload();enter(id)
  for i,a in enumerate(vals):
   if id==2 and i<7:assert 'Resultado observado:' not in box.inner_text()
   if id==6 and i==1 and width==360 and theme=='light':
    prev=record();p.evaluate("window.origSet=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};void 0")
    step(box,a);assert 'Sin guardar' in box.inner_text() and record()==prev
    p.evaluate('Storage.prototype.setItem=window.origSet;void 0')
   step(box,a)
   if id==2 and i==0:
    prev=record();p.reload();enter(id);assert 'Predicción 2 de 7' in box.inner_text() and record()==prev
  assert 'Práctica superada' in box.inner_text(),(id,box.inner_text())
  assert not record()['done']
  assert p.evaluate('(id)=>!!BaseIA.Evidence.decode(id,JSON.parse(localStorage["campus2027:local"]).evidence[id])',id)
  if id==2:
   assert 'redacción pendiente' in box.inner_text().lower()
   with p.expect_download() as downloaded:box.get_by_role('button',name='Descargar mi ticket sin solución').press('Enter')
   assert Path(downloaded.value.path()).read_text()==vals[-1][0]
  if id==6:
   old=record();p.reload();enter(id);assert 'Práctica demostrada' in box.inner_text() and record()==old
   # Historical notes can mark the session as traversed without changing evidence.
   assert 'Práctica demostrada' in L('[data-evidence-label]').inner_text()
  print(f'{width} {theme} S{id//6+1}D{id%6+1} OK',flush=True)
 assert len(record()['retos'])==6 and all(v=='resuelto' for v in record()['retos'].values())
 assert p.evaluate('BaseIA.CampusState.stats(JSON.parse(localStorage["campus2027:local"])).xp')==120
 # Retain exact record across real import/export. Incompatible evidence rejected.
 act('view:record')
 with p.expect_download() as d:act('export')
 saved=json.loads(Path(d.value.path()).read_text());assert saved==record()
 bad={**saved,'evidence':{**saved['evidence'],'6':'{"v":1,"pass":true}'}}
 L('[data-import]').set_input_files({'name':'test.json','mimeType':'application/json','buffer':json.dumps(bad).encode()});p.wait_for_timeout(200);assert dialogs[-1][0]=='alert' and record()==saved
 # Old v2 copy, no new evidence fields; progress and notes retained without asserting competence.
 old={k:v for k,v in saved.items() if k!='evidence'};old['done']={'6':True};old['notes']={'6':'nubes verdes'};old['noteModes']={'6':'free'}
 L('[data-import]').set_input_files({'name':'legacy.json','mimeType':'application/json','buffer':json.dumps(old).encode()});p.wait_for_function("JSON.parse(localStorage['campus2027:local']).done[6]===true")
 enter(6);assert 'Sin evidencia registrada' in L('[data-evidence-label]').inner_text() and record()['retos']==old['retos']
 # Reviewer receives no model solution, can independently reproduce B.
 p.goto('https://qa.github.io/labs/reservas-review.html');L('#duration').fill('32');L('#run button').press('Enter');assert 'Reserva directa' in L('#outcome').inner_text();assert 'debería rechazarse' not in L('body').inner_text().lower();assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
 assert not errors,errors;ctx.close();print(f'{width} {theme} exportación, legado y reproductor OK',flush=True)

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 for w,t in [(360,'light'),(1366,'dark'),(360,'dark'),(1366,'light')]:run(b,w,t)
 b.close()
