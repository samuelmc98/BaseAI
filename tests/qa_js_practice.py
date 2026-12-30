"""IT-012: verify all 30 JavaScript inputs using the existing unique-origin sandbox."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os
ROOT=Path.cwd()
def route(r):
 u=urlparse(r.request.url);f=(ROOT/(u.path[1:] or 'index.html')).resolve()
 if u.hostname=='qa.github.io' and f.is_relative_to(ROOT) and f.is_file():r.fulfill(path=f)
 else:r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 for width in [360,1366]:
  c=b.new_context(viewport={'width':width,'height':820},is_mobile=width<500,reduced_motion='reduce')
  c.route('**/*',route);p=c.new_page();p.set_default_timeout(12000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto('https://qa.github.io/');L=p.locator
  def act(k):L('[data-action="'+k+'"]:visible').first.press('Enter')
  act('resume')
  for _ in range(6):act('next')
  for d in range(6):
   act('pane:lab')
   source=L('[name=source]');log=L('[data-log]')
   starter=p.evaluate('(d)=>BaseIA.Practicas.snippets[d][0]',d)
   solution=p.evaluate('(d)=>"function valida(x){"+BaseIA.Practicas.snippets[d][3]+";}"',d)
   source.fill(starter)
   L('[data-op="Probar función"]').press('Enter')
   p.wait_for_function("document.querySelector('[data-log]').textContent.includes('FALLA · Caso')")
   source.fill(solution);L('[data-op="Probar función"]').press('Enter')
   p.wait_for_function("document.querySelector('[data-log]').textContent.includes('PASA · Caso 5')")
   text='\n'.join(log.inner_text().splitlines()[-5:])
   assert text.count('PASA · Caso')==5 and 'FALLA · Caso' not in text,(width,d,text)
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
   print(width,'S2D'+str(d+1),'5 entradas correctas; fallo inicial detectado',flush=True)
   if d<5:act('next')
  assert not errors,errors;c.close()
 b.close()
