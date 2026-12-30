"""IT-016: browser toggle, source integrity, focus, preference, and simulated translator. No inference-quality claim."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT=Path.cwd()
OUT=os.environ.get('BAI_PREVIEW')
if OUT:Path(OUT).mkdir(exist_ok=True,parents=True)
def shot(p,name):
 if OUT:p.screenshot(path=str(Path(OUT)/name),animations='disabled')
def route(r):
 u=urlparse(r.request.url)
 if u.hostname!='qa.github.io':r.abort();return
 if u.path.endswith('/translation-worker.js'):
  # deterministic fixture: no actual model weights, records requested strings, preserves source values.
  r.fulfill(content_type='application/javascript',body="""self.onmessage=({data})=>self.postMessage({id:data.id,type:'done',translations:data.texts.map(t=>'EN: '+t)});""");return
 f=(ROOT/(u.path[1:] or 'index.html')).resolve()
 if f.is_relative_to(ROOT) and f.is_file():r.fulfill(path=f)
 else:r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 for w in [360,1366]:
  c=b.new_context(viewport={'width':w,'height':900},is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
  c.add_init_script('Object.defineProperty(globalThis, "Translator", {value:undefined,configurable:true});');c.route('**/*',route);p=c.new_page();p.set_default_timeout(8000);issues=[];p.on('pageerror',lambda e:issues.append(str(e)))
  p.goto('https://qa.github.io/');L=p.locator
  assert L('#view-inicio').evaluate("e=>e.classList.contains('slate')")
  assert L('#language-toggle').is_visible()
  def act(k):L('[data-action="'+k+'"]:visible').first.press('Enter')
  def switch():L('#language-toggle').press('Enter')
  def width():assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(w,p.evaluate('document.documentElement.scrollWidth'))
  width();shot(p,f'{w}-dark-spanish.png')
  switch();p.wait_for_function("document.documentElement.lang==='en'")
  assert L('.hero h1').inner_text()=='Learn QA and artificial intelligence'
  assert L('[data-action=resume]').inner_text()=='Start class'
  p.wait_for_function("Array.from(document.querySelectorAll('[data-nav=academia]')).some(e=>e.getClientRects().length&&e.textContent.trim()==='AI Library')")
  p.wait_for_timeout(300)
  print('uncatalogued home (simulated)',w,p.evaluate("Array.from(document.querySelectorAll('body *')).filter(e=>e.childNodes.length===1&&e.textContent.startsWith('EN: ')&&e.getClientRects().length).map(e=>e.textContent)"),flush=True)
  shot(p,f'{w}-dark-english.png')
  # The user selected a global theme. Secondary sections must keep it.
  for nav in ['academia','aprendizaje','laboratorio']:
   L('[data-nav="'+nav+'"]:visible').first.press('Enter')
   assert L('#view-'+nav).is_visible()
   assert p.evaluate("getComputedStyle(document.body).backgroundColor")=='rgb(11, 17, 32)'
   width()
  L('[data-nav=inicio]:visible').first.press('Enter')
  act('resume');p.wait_for_function("document.querySelector('.flow-title h1').textContent==='What a QA does'")
  assert L('.reading h2').inner_text()=='What does a QA contribute to the team?'
  assert 'A requirement is what the product is agreed to do' in L('.reading').inner_text()
  assert L('.flow-steps [data-action="pane:lab"]').inner_text()=='Practise'
  act('pane:lab');p.wait_for_function("document.querySelector('[data-s1-challenge] h3').textContent==='The meeting before coding'")
  box=L('[data-s1-challenge]')
  # Keep a not-yet-submitted input unchanged across both toggles, not just stored progress.
  inp=box.locator('input[type=text]').first;inp.fill('Mi pregunta personal: ¿es válida?')
  before=p.evaluate("localStorage.getItem('campus2027:local')")
  switch();assert inp.input_value()=='Mi pregunta personal: ¿es válida?'
  assert box.locator('h3').inner_text()=='La reunión antes de programar'
  switch();assert inp.input_value()=='Mi pregunta personal: ¿es válida?'
  assert box.locator('h3').inner_text()=='The meeting before coding'
  assert p.evaluate("localStorage.getItem('campus2027:local')")==before
  # Exercise real translated buttons; keyboard focus must stay on the selected control.
  for i,field in enumerate(box.locator('input[type=text]').all()):field.fill('Personal QA response '+str(i))
  box.get_by_role('button',name='Lock questions and receive Product’s answers →').press('Enter')
  p.wait_for_function("document.querySelector('[data-s1-challenge] .s1-stepper .active').textContent.includes('Predict')")
  option=box.locator('fieldset').first.get_by_role('button',name='Confirmed',exact=True)
  option.press('Enter')
  assert option.get_attribute('aria-pressed')=='true'
  assert option.evaluate('e=>e===document.activeElement')
  saved=p.evaluate("localStorage.getItem('campus2027:local')")
  switch();switch()
  assert p.evaluate("localStorage.getItem('campus2027:local')")==saved
  width()
  shot(p,f'{w}-practice-english.png')
  # Reload persists locale; choose light and reload to verify preference.
  p.reload();assert L('#view-inicio').evaluate("e=>e.classList.contains('slate')")
  p.wait_for_function("document.documentElement.lang==='en'")
  act('theme');assert not L('#view-inicio').evaluate("e=>e.classList.contains('slate')")
  p.reload();assert not L('#view-inicio').evaluate("e=>e.classList.contains('slate')")
  switch();assert p.evaluate("document.documentElement.lang")=='es'
  assert not issues,issues
  print(f'{w}: default dark, persisted light, ES/EN, translations, active draft preserved, reload OK',flush=True)
  c.close()
 # Failure of the actual inference layer must be signalled; no fabricated translation.
 c=b.new_context(viewport={'width':360,'height':800})
 c.add_init_script('Object.defineProperty(globalThis,"Translator",{value:undefined,configurable:true});')
 c.route('**/*',route)
 c.route('**/translation-worker.js*',lambda r:r.fulfill(content_type='application/javascript',body="self.onmessage=({data})=>self.postMessage({id:data.id,type:'error'});"))
 p=c.new_page();p.goto('https://qa.github.io/')
 p.locator('#language-toggle').click();p.locator('[data-action=resume]').click()
 # Most S1D1 visible text is reviewed; inject new, unlisted academic prose to force the worker.
 p.evaluate("()=>{const el=document.createElement('p');el.id='qa-uncatalogued';el.textContent='La comprobación independiente comprueba datos inéditos del ejercicio.';document.querySelector('.reading').append(el);}")
 p.wait_for_function("document.querySelector('#language-status').textContent.includes('still in Spanish')")
 assert p.locator('.reading h2').inner_text()=='What does a QA contribute to the team?'
 p.locator('#language-toggle').click()
 assert p.locator('.reading h2').inner_text()=='¿Qué aporta un QA al equipo?'
 assert p.locator('#language-status').is_hidden()
 assert p.locator('#qa-uncatalogued').inner_text()=='La comprobación independiente comprueba datos inéditos del ejercicio.'
 c.close()
 print('Translation worker failure: Spanish originals remain available. Worker inference is simulated.',flush=True)
 b.close()
