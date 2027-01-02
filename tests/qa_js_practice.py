"""IT-012: verify all 30 JavaScript inputs using the existing unique-origin sandbox."""
from playwright.sync_api import expect, sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os,time
delays=[]
ROOT=Path.cwd()
def route(r):
 u=urlparse(r.request.url);f=(ROOT/(u.path[1:] or 'index.html')).resolve()
 if width==360 and u.path.endswith('/en-08.js'):
  time.sleep(1.2);delays.append(u.path)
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
   expect(p.locator('[data-log]')).to_contain_text('FALLA · Caso',timeout=10000)
   if d==0:
    source.fill('function valida(x){return String(Number(x)+5)}')
    L('[data-op="Probar función"]').press('Enter')
    expect(log).to_contain_text('17 number ≠ "17" string')
    assert log.inner_text().count('FALLA · Caso')==5 and 'Primer fallo · Caso 1' in log.inner_text()
    assert log.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    def snap(where,name):
     if name=='transfer':
      assert where.locator('h3').bounding_box()['y']>=60
     else:where.evaluate('e=>e.scrollIntoView({block:"center",behavior:"instant"})')
     assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
     if os.environ.get('GITHUB_ACTIONS'):
      out=Path(os.environ['RUNNER_TEMP'])/'baseai-regression'/'preview'
      out.mkdir(exist_ok=True,parents=True)
      p.screenshot(path=str(out/f'br015-{width}-{name}.png'),animations='disabled')
    snap(log,'types')
    L('#language-toggle').click()
    expect(log).to_contain_text('First mismatch')
    L('#language-toggle').click()
    expect(log).to_contain_text('Primer fallo')
    def send(block,predictions,code=None):
     form=block.locator('form')
     for j,(value,kind) in enumerate(predictions):
      form.locator(f'[name=v{j}]').fill(value);form.locator(f'[name=t{j}]').select_option(kind)
     if code:form.locator('[name=code]').fill(code)
     form.locator('[type=submit]').press('Enter')
     assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
    tray=L('type-exercise[data-kind=tray]')
    send(tray,[('7','string'),('13','string')]);send(tray,[('7','number'),('13','number')],'Number(x)+3')
    send(tray,[('5.5','number')])
    expect(tray).to_contain_text('5.5 · number')
    with p.expect_download() as dl:tray.locator('[data-download]').press('Enter')
    data=Path(dl.value.path()).read_text()
    assert '"7" · string' in data and '5.5 · number' in data and 'valida(' not in data
    act('pane:review')
    rev=L('type-exercise[data-kind=review]')
    send(rev,[('074','string'),('144','string')])
    if width==360:
     rev.locator('[data-hint]').press('Enter')
     expect(rev).to_contain_text('cantidad o de un código')
    send(rev,[('11','number'),('18','number')],'Number(x)+4')
    assert not rev.locator('[data-hint]').count()
    rev.locator('[name=v0]').fill('0007')
    if width==360:
     # The workshop already loaded English. Start a fresh Spanish document.
     p.reload();act('return-work')
     expect(rev.locator('[name=v0]')).to_have_value('0007')
     delays.clear()
     L('#language-toggle').click()
     expect(rev).to_contain_text('New case without hints')
     expect(rev.locator('[name=v0]')).to_have_value('0007')
     assert delays
     delays.clear()
    p.reload();act('return-work')
    if width==360:
     expect(rev).to_contain_text('New case without hints')
     assert delays
     expect(rev.locator('[name=v0]')).to_have_value('0007')
     L('#language-toggle').click()
     expect(rev).to_contain_text('Caso nuevo sin pistas')
     print('360 delayed EN chunk (+1200 ms), ES/EN, reload, restore, EN/ES OK',flush=True)
    expect(rev.locator('[name=v0]')).to_have_value('0007')
    send(rev,[('0007','string'),('0014','string')],'"00"+x')
    expect(rev).to_contain_text('Transferencia sin ayuda '+('pendiente' if width==360 else 'sí'))
    snap(rev,'transfer')
    rev.locator('[data-again]').press('Enter')
    expect(rev).to_contain_text('Intento 2')
    expect(rev).to_contain_text('etiqueta')
    act('view:portfolio')
    L('skill-map input[type=checkbox]').check()
    row=L('[data-skill-lesson="6"]')
    expect(row).to_contain_text('Aplicado' if width==360 else 'Autónomo')
    row.locator('[data-project]').press('Enter')
    expect(L('qa-portfolio [data-attach]')).not_to_be_checked()
    expect(L('qa-portfolio')).to_contain_text('Distinguir cantidades de códigos')
    origin=L('qa-portfolio [data-from-lesson]')
    origin.locator('summary').press('Enter')
    expect(origin).to_contain_text('Con ayuda' if width==360 else 'Sin pistas')
    origin.locator('[data-replay]').press('Enter')
    expect(origin).to_contain_text('11 · number')
    expect(origin).to_contain_text('074')
    assert origin.locator('option').count()==1
    act('view:record')
    expect(L('type-reminder')).to_contain_text('Próximo repaso')
    L('type-reminder button').press('Enter');act('pane:lab')
    assert 'String(Number(x)+5)' in source.input_value()
    print('BR-015 types, transfer, help, portfolio, resume, schedule OK',width,flush=True)
   source.fill(solution);L('[data-op="Probar función"]').press('Enter')
   expect(p.locator('[data-log]')).to_contain_text('PASA · Caso 5',timeout=10000)
   text='\n'.join(log.inner_text().splitlines()[-(10 if d==0 else 5):])
   assert text.count('PASA · Caso')==5 and 'FALLA · Caso' not in text,(width,d,text)
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
   print(width,'S2D'+str(d+1),'5 entradas correctas; fallo inicial detectado',flush=True)
   if d<5:act('next')
  assert not errors,errors;c.close()
 b.close()
