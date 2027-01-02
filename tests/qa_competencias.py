"""IT-012: actual browser controls, all 37 new staged cases; no real user data or network."""
from playwright.sync_api import expect, sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os,json,sys
ROOT=Path.cwd()
def route(r):
 # Offline fixture for historical progress across all eight authored weeks.
 if urlparse(r.request.url).path=='/js/modules/campus.js':
     return r.fulfill(content_type='application/javascript',body=Path('js/modules/campus.js').read_text().replace('const releasedWeeks=new Set([0,1,2,3]);','const releasedWeeks=new Set([0,1,2,3,4,5,6,7]);'))
 u=urlparse(r.request.url)
 f=(ROOT/(u.path[1:] or 'index.html')).resolve()
 if u.hostname=='qa.github.io' and f.is_relative_to(ROOT) and f.is_file():r.fulfill(path=f)
 else:r.abort()
def run(b,width,theme):
 ctx=b.new_context(viewport={'width':width,'height':820},is_mobile=width<500,has_touch=width<500,reduced_motion='reduce')
 ctx.route('**/*',route);p=ctx.new_page();p.set_default_timeout(12000);errors=[];dialogs=[]
 p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:(dialogs.append(d.message),d.accept()))
 p.goto('https://qa.github.io/');L=p.locator
 def act(x):L('[data-action="'+x+'"]:visible').first.press('Enter')
 def no_overflow():assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,theme,L('.flow-title').inner_text())
 if theme=='light':p.locator('[data-theme-toggle]').click()
 act('resume')
 new_ids=p.evaluate('BaseIA.Competencias.ids.filter(id=>id>=6)')
 def record():return p.evaluate("JSON.parse(localStorage['campus2027:local']||'{}')")
 def submit(box,fields):
  controls=box.locator('form select, form textarea, form input')
  assert controls.count()==len(fields),(width,theme,controls.count(),fields)
  for i,val in enumerate(fields):
   item=controls.nth(i)
   if item.evaluate('(el)=>el.tagName')=='SELECT':item.select_option(str(val))
   else:item.fill(str(val))
  box.locator('form button[type=submit]').press('Enter')
  no_overflow()
 for id in range(48):
  assert L('[data-pane=learn]').is_visible()
  assert L('.academic-goal').is_visible()
  assert L('.academic-goal').inner_text().endswith(p.evaluate('(id)=>BaseIA.Competencias.rows[id].goal',id))
  no_overflow()
  act('pane:lab');assert L('[data-academic-artifact]').is_visible()
  L('[data-academic-artifact] summary').press('Enter');assert L('[data-academic-artifact] li').count()==3
  no_overflow()
  act('pane:review')
  if id in [3,7,14,16,22,23]:
   before=record()
   reflection=L('[data-reflection]')
   reflection.locator('summary').press('Enter')
   panel=reflection.locator('case-defense')
   button=panel.locator('[data-judge]')
   button.press('Enter')
   expect(panel.locator('[role=alert]')).to_contain_text('Falta una respuesta')
   def choose(field,text=None):
    labels=panel.locator(f'[data-field="{field}"] label')
    (labels.filter(has_text=text) if text else labels.first).locator('input').check()
   def pair(answers):
    for j,value in enumerate(answers[:4]):choose(j,value)
    panel.locator('textarea').fill('Repetir con otra entrada antes de ampliar el alcance.')
    button.press('Enter')
    assert not panel.locator('[role=status]').count()
    no_overflow()
    for j,value in enumerate(answers[4:]):choose(4+j,value)
    button.press('Enter')
    expect(panel).to_contain_text('revisión humana')
    no_overflow()
   if id==14:
    answers=['Rechazar la operación','El código 400','Cada rechazo','Repetir desde 40','Aceptar el caso','Coinciden el conflicto']
    choose(0,answers[0])
    panel.locator('textarea').fill('Prueba de idioma')
    L('#language-toggle').click()
    expect(panel).to_contain_text('Observed evidence')
    expect(panel.locator('input:checked')).to_have_count(1)
    L('#language-toggle').click()
    expect(panel).to_contain_text('Evidencia observada')
    expect(panel.locator('textarea')).to_have_value('Prueba de idioma')
    pair(answers)
    expect(panel).to_contain_text('justificación es incoherente')
    expect(panel).to_contain_text('Caso nuevo bien justificado')
    if os.environ.get('GITHUB_ACTIONS'):
     out=Path(os.environ['RUNNER_TEMP'])/'baseai-regression'/'preview'
     out.mkdir(exist_ok=True,parents=True)
     p.screenshot(path=str(out/f'it028-{width}-{theme}.png'),animations='disabled')
    panel.locator('[data-retry]').press('Enter')
    answers[1]='El saldo bajó'
    pair(answers)
    expect(panel).to_contain_text('Repaso de casos ya vistos')
    expect(panel).to_contain_text('La decisión concuerda')
   elif id in [7,23]:
    pair(['Mantener bloqueo' if id==7 else 'Mantener el bloqueo']+[None]*5)
    expect(panel).to_contain_text('Bloqueo conservador pendiente')
   elif id==22:
    pair(['Retener el canal','El caso gratuito','Un cliente elegible','Repetir el caso','Autorizar el piloto','Pasaron los cinco'])
    expect(panel).to_contain_text('Dos decisiones coherentes en el primer intento')
   else:pair([None]*6)
   assert before==record()
   if id==23:
    panel.locator('[data-keep]').press('Enter')
    text=record()['notes']['23']
    assert 'Repetir con otra entrada' in text and 'Nueva decisión' in text and 'Becas.' in text
    assert not record()['done'].get('23')
    with p.expect_download() as downloaded:act('dossier')
    assert text in Path(downloaded.value.path()).read_text()
   print(width,theme,'IT028 paired decisions',id,'OK',flush=True)
  elif id<24 and id!=5:
   reflection=L('[data-reflection]')
   reflection.locator('summary').press('Enter')
   no_overflow()
   assert not reflection.locator('[role=status]').inner_text()
   reflection.locator('input').first.check()
   reflection.locator('textarea').fill('Repetir con otra entrada antes de ampliar el alcance.')
   reflection.locator('[data-judge]').press('Enter')
   assert reflection.locator('[role=status] p').count()==2
   no_overflow()
  if id in new_ids:
   box=L('[data-evidence="'+str(id)+'"]');assert box.is_visible()
   assert 'Sin evidencia registrada' in L('[data-evidence-label]').inner_text()
   data=p.evaluate('(id)=>BaseIA.Competencias.steps(id).map(q=>({body:q.body,answers:q.fields.map(f=>f.expected??"Justificación para revisión humana") }))',id)
   assert data[1]['body'].split('\n')[0] not in box.inner_text()
   box.locator('form button[type=submit]').press('Enter')
   assert box.locator('[aria-invalid=true]').count()>=1
   for i,stage in enumerate(data):
    if id==7 and i==0:
     prior=record()
     p.evaluate("window.originalSet=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};void 0")
     submit(box,stage['answers']);assert 'Sin guardar' in box.inner_text() and record()==prior
     p.evaluate('Storage.prototype.setItem=window.originalSet;void 0')
    submit(box,stage['answers'])
    if id==7 and i==0:
     assert 'Paso 2 de 3' in box.inner_text()
   assert 'Decisiones superadas' in box.inner_text(),(id,box.inner_text())
   assert 'justificación pendiente' in L('[data-evidence-label]').inner_text()
   assert not record()['done']
   assert record()['retos'][str(id)]=='resuelto'
   assert p.evaluate('(id)=>!!BaseIA.Evidence.decode(id,JSON.parse(localStorage["campus2027:local"]).evidence[id])',id)
   if id==77:
    L('[data-evidence="'+str(id)+'"] button').filter(has_text='Repetir práctica').press('Enter')
    assert 'Intento 2' in box.inner_text()
    box.locator('button').filter(has_text='Ver pista').press('Enter')
    for stage in data:submit(box,stage['answers'])
    assert 'Primer intento:' in box.inner_text() and 'Intentos: 2' in box.inner_text()
   print(width,theme,'S'+str(id//6+1)+'D'+str(id%6+1),'OK',flush=True)
  if id%6==5:
   L('[data-exam] summary').press('Enter')
   assert L('[data-question]').count()==5
   # Exercise one full revised weekly control on each of the eight weeks.
   answers=p.evaluate('(w)=>(BaseIA.enero[w]||BaseIA.guias[w].detail).quiz.map(q=>q[2])',id//6)
   for i,k in enumerate(answers):
    L('input[name="q'+str(i)+'"][value="'+str(k)+'"]').check()
    if i<4:act('question:next')
   L('[data-quiz] button[type=submit]').press('Enter')
   assert record()['grades'][str(id//6)]==100
  if id==23:
   assert L('[data-action=complete]').is_visible()
   act('pane:learn')  # Continue browsing without marking the lesson complete.
  if id<47:act('next')
  no_overflow()
 assert len(record()['evidence'])==37
 assert len(record()['retos'])==37
 assert not record()['done']
 # IT-031: replay a saved attempt without leaking its private free-text answer.
 unchanged=record()
 act('view:portfolio')
 pro=L('qa-portfolio')
 pro.locator('summary').first.press('Enter')
 origin=pro.locator('[data-from-lesson]')
 origin.locator('summary').press('Enter')
 expect(origin.locator('[data-action="reinforce:0"]')).to_be_visible()
 pro.locator('[data-week="2"]').press('Enter')
 origin.locator('summary').press('Enter')
 expect(origin).to_contain_text('Mi valoración de la integridad · Falla')
 pro.locator('[data-entry="0"]').fill('Mi incidencia de inventario')
 origin.locator('.qa-tick input').nth(1).uncheck()
 origin.locator('[data-prefill]').press('Enter')
 expect(pro.locator('[data-entry="0"]')).to_have_value('Mi incidencia de inventario')
 expect(pro.locator('[data-entry="1"]')).to_have_value('')
 expect(pro.locator('[data-entry="4"]')).to_have_value('HTTP 409 · GET plazas=2')
 expect(pro.locator('[data-entry="6"]')).to_have_value('')
 origin.locator('[data-replay]').press('Enter')
 expect(origin.locator('[data-trace]')).to_contain_text('Falla · POST × 4')
 expect(origin.locator('[data-trace]')).to_contain_text('Pasa · POST × 2')
 expect(origin.locator('[data-append-trace]')).not_to_be_checked()
 origin.locator('[data-copy-tests]').press('Enter')
 assert 'GET 3' in pro.locator('[data-entry="5"]').input_value()
 no_overflow()
 if os.environ.get('GITHUB_ACTIONS'):
  out=Path(os.environ['RUNNER_TEMP'])/'baseai-regression'/'preview'
  out.mkdir(exist_ok=True,parents=True)
  origin.locator('[data-trace]').evaluate('e=>e.scrollIntoView({block:"center",behavior:"instant"})')
  p.screenshot(path=str(out/f'it031-{width}-{theme}.png'),animations='disabled')
 for i,val in [(1,'API simulada con 3 plazas'),(6,'Bloquear por pérdida de inventario'),(7,'Repetir y verificar el cupo')]:
  pro.locator(f'[data-entry="{i}"]').fill(val)
 peer=pro.locator('[data-peer]')
 peer.locator('summary').press('Enter')
 peer.locator('button').first.press('Enter')
 peer.locator('textarea').first.fill('Versión simulada para revisor')
 with p.expect_download() as downloaded:peer.locator('[data-peer-file]').press('Enter')
 review=downloaded.value.path().read_text()
 assert 'Versión simulada para revisor' in review and 'POST /inscripciones' in review
 assert all(private not in review for private in ['Mi incidencia de inventario','Bloquear por pérdida','GET plazas=2','Mi valoración','API simulada con 3 plazas'])
 expect(pro.locator('[data-entry="1"]')).to_have_value('API simulada con 3 plazas')
 print('IT031 peer review copy isolated OK',width,theme,flush=True)
 pro.locator('[data-include]').check()
 for attach in [False,True]:
  if attach:
   origin.locator('summary').press('Enter')
   origin.locator('[data-append-trace]').check()
  pro.locator('[data-preview]').press('Enter')
  for ext in ['md','html']:
   with p.expect_download() as downloaded:pro.locator(f'[data-file="{ext}"]').press('Enter')
   data=downloaded.value.path().read_text()
   assert ('Mi valoración de la integridad' in data)==attach
   assert 'Justificación para revisión humana' not in data and 'Repetir con otra entrada' not in data
  pro.locator('[data-edit]').press('Enter')
 pro.locator('[data-week="3"]').press('Enter')
 origin.locator('summary').press('Enter')
 origin.locator('[data-replay]').press('Enter')
 expect(origin).to_contain_text('Falla · Q2')
 L('#language-toggle').click()
 expect(pro.locator('h3')).to_have_text('Build your cases')
 origin.locator('summary').press('Enter')
 expect(origin).to_contain_text('Fail · Q2')
 L('#language-toggle').click()
 expect(pro.locator('h3')).to_have_text('Prepara tus casos')
 assert record()==unchanged
 print('IT031 source, controls, privacy, two formats, Faro ES/EN OK',width,theme,flush=True)
 act('view:record')
 with p.expect_download() as downloaded:act('export')
 saved=json.loads(Path(downloaded.value.path()).read_text())
 assert saved==record()
 old={k:v for k,v in saved.items() if k!='evidence'};old['done']={'41':True};old['notes']={'41':'Nota histórica'}
 L('[data-import]').set_input_files({'name':'legacy.json','mimeType':'application/json','buffer':json.dumps(old).encode()})
 for _ in range(100):
     if record()['done'].get('41'):break
     p.wait_for_timeout(50)
 assert record()['done'].get('41') is True
 assert record()['notes']['41']=='Nota histórica' and record()['retos']==old['retos'] and not record()['evidence']
 assert not errors,errors
 ctx.close();print(width,theme,'48 clases, 37 casos, 8 controles, exportación y legado OK',flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 combos=[(360,'light'),(1366,'dark'),(360,'dark'),(1366,'light')]
 if len(sys.argv)>1:combos=[combos[int(sys.argv[1])]]
 for w,t in combos:run(b,w,t)
 b.close()
