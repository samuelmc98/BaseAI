from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os,re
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
def stage(x):L('[data-stage='+x+']').click()
def color():
 p.wait_for_timeout(400)
 fg,bg=L('[data-action=resume]:visible').first.evaluate('el=>[getComputedStyle(el).color,getComputedStyle(el).backgroundColor]')
 def lum(c):
  v=[float(n)/255 for n in re.findall(r'\d+',c)]
  return .05+sum(a*(n/12.92 if n<=.04045 else ((n+.055)/1.055)**2.4) for a,n in zip([.2126,.7152,.0722],v))
 ratio=lum(fg)/lum(bg);assert max(ratio,1/ratio)>=4.5
 return round(max(ratio,1/ratio),2)
for w in [360,1366]:
 c=b.new_context(viewport={'width':w,'height':820},is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
 c.route('**/*',route);p=c.new_page();L=p.locator;p.set_default_timeout(2000)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('https://qa.github.io/')
 assert not L('[data-tutor-ui]:visible').count()
 for theme in ['light','dark']:
  if theme=='dark':act('theme')
  btn=L('[data-action=resume]:visible').first
  p.mouse.move(0,0);base=color();btn.focus();focus=color();btn.hover();hover=color()
  print(w,theme,base,focus,hover)
 p.mouse.move(0,0)
 L('[data-action=resume]:visible').first.press('Enter');act('pane:lab')
 def field(name):return L('[name='+name+']')
 field('e0').select_option('0');field('e1').select_option('1');stage('run')
 assert field('v0').evaluate('e=>e===document.activeElement')
 field('v0').select_option('0');field('v1').select_option('0');stage('judge')
 field('r0').fill('Sobreventa');field('r1').fill('Venta perdida')
 stage('save');act('next');act('previous');act('pane:lab')
 print('after navigation:',repr(field('r0').input_value()),flush=True)
 assert field('r0').input_value()=='Sobreventa'
 assert field('r0').is_visible()
 act('pane:review');assert not L('[data-action=complete]').is_visible()
 p.reload();act('resume');act('pane:lab')
 assert field('r1').input_value()=='Venta perdida'
 field('r2').fill('¿Qué pasa con cero?')
 p.reload();act('resume');act('pane:lab')
 assert field('r2').input_value()=='¿Qué pasa con cero?'
 p.evaluate("window.originalSet=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};void 0")
 stage('save');act('pane:review')
 assert not L('[data-action=complete]').is_visible() and 'Sin guardar' in L('[data-review-summary]').inner_text()
 p.evaluate("Storage.prototype.setItem=window.originalSet;void 0")
 act('pane:lab');stage('save');act('complete');p.reload();act('resume')
 assert 'Casos positivos' in L('.flow-title').inner_text()
 assert p.evaluate("JSON.parse(localStorage['campus2027:local']).done[0]===true")
 assert p.evaluate('document.documentElement.scrollWidth')<=w
 print('reload, quota, retry OK',w,flush=True)
 act('previous')
 for i in range(48):
  assert L('[data-pane]').count()==3
  assert L('[data-pane=learn]').is_visible()
  assert p.evaluate('document.documentElement.scrollWidth')<=w
  if i<47:act('next')
 assert p.evaluate("Object.keys(JSON.parse(localStorage['campus2027:local']).done).length")==1
 print('48 lessons OK',w)
 c.close()
assert not errors,errors
b.close()
pw.stop()
