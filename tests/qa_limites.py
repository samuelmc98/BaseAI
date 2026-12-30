from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os
# Run from the repository root with Python Playwright. BAI_CHROMIUM may
# point to an existing local Chromium executable instead of the bundled one.
pw=sync_playwright().start()
b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
errors=[]
def route(r):
 u=urlparse(r.request.url)
 f=Path(u.path[1:] or 'index.html')
 if u.hostname=='qa.github.io' and f.is_file() and f.resolve().is_relative_to(Path.cwd()):r.fulfill(path=f)
 else:r.abort()
def act(x):L('[data-action="'+x+'"]:visible').first.click()
pred=[[0,0],[1,1],[1,1],[1,2],[1,2],[0,0]]
verdict=[1,1,0,1,1,0]
for w in (360,1366):
 for theme in ('light','dark'):
  c=b.new_context(viewport={'width':w,'height':820},is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
  c.route('**/*',route);p=c.new_page();L=p.locator;p.set_default_timeout(5000)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto('https://qa.github.io/')
  if theme=='light':p.locator('[data-theme-toggle]').click()
  def enter():
   act('resume');act('next');act('pane:review');L('.limit-review').locator('xpath=ancestor::details').evaluate('(e)=>e.open=true')
  enter()
  panel=L('.limit-review')
  def click(values):
   for j,x in enumerate(values):panel.locator('select').nth(j).select_option(str(x))
   panel.locator('[data-limites-body] button').press('Enter')
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
  def record():return p.evaluate("JSON.parse(localStorage['campus2027:local']||'{}')")
  panel.locator('button').press('Enter')
  assert panel.locator('select').first.get_attribute('aria-invalid')=='true'
  assert 'Resultado observado' not in panel.inner_text()
  for i,arr in enumerate(pred):
   click(arr)
   if i==0:
    p.reload();enter();assert 'Predicción 2 de 6' in panel.inner_text()
   if i==1 and w==360 and theme=='light':
    saved=record()
    other=c.new_page();other.goto(p.url)
    other.locator('[data-action=resume]:visible').first.click()
    other.locator('[data-action=next]:visible').first.click()
    other.locator('[data-action="pane:review"]:visible').first.click()
    # Other tab holds the same snapshot. Update the original via a different field.
    p.evaluate("localStorage.setItem('campus2027:local',JSON.stringify({...JSON.parse(localStorage['campus2027:local']),notes:{0:'otro cambio'}}))")
    box=other.locator('.limit-review');box.locator('xpath=ancestor::details').evaluate('(e)=>e.open=true')
    box.locator('select').nth(0).select_option('1');box.locator('select').nth(1).select_option('1')
    box.locator('button').press('Enter')
    assert 'Sin guardar' in box.inner_text()
    assert record()['limitReview']==saved['limitReview'] and record()['notes']['0']=='otro cambio'
    other.close();p.reload();enter();assert 'Predicción 3 de 6' in panel.inner_text()
  assert 'Ejecución 1 de 6' in panel.inner_text()
  for v in verdict:click([v])
  click([2]);click([1])
  assert 'Necesitas repasar' in panel.inner_text()
  assert record()['retos']['1']=='repasar'
  panel.get_by_role('button',name='Repetir con los mismos casos').press('Enter')
  for arr in pred:click(arr)
  for v in verdict:click([v])
  click([0])
  p.evaluate("window.originalSet=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};void 0")
  click([1])
  assert 'Sin guardar' in panel.inner_text()
  assert '0 XP' in L('.side-xp').inner_text()
  p.evaluate("Storage.prototype.setItem=window.originalSet;void 0")
  click([1])
  assert 'Reto superado' in panel.inner_text()
  assert '20 XP' in L('.side-xp').inner_text()
  s=record()
  assert not s['done']
  p.reload();enter()
  assert 'Reto superado' in panel.inner_text()
  assert 'Primer intento: 9,00' in panel.inner_text()
  assert record()==s
  assert p.evaluate("BaseIA.CampusState.clean(JSON.parse(localStorage['campus2027:local'])).limitReview === JSON.parse(localStorage['campus2027:local']).limitReview")
  assert p.evaluate("JSON.parse(JSON.parse(localStorage['campus2027:local']).limitReview).attempts===2")
  panel.get_by_role('button',name='Repetir con los mismos casos').press('Enter')
  for arr in pred:click(arr)
  for v in verdict:click([v])
  click([0]);click([1])
  assert '20 XP' in L('.side-xp').inner_text()
  act('next');assert not panel.count()
  print(w,theme,'OK',flush=True)
  c.close()
assert not errors,errors
b.close();pw.stop()
