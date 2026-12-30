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
 c.route('**/*',route);p=c.new_page();L=p.locator;p.set_default_timeout(12000)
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
 def field(name):
  q=L('[name='+name+']')
  if q.is_hidden():q.locator('xpath=ancestor::details').evaluate('(e)=>e.open=true')
  return q
 field('e0').select_option('0');field('e1').select_option('1');stage('run')
 assert field('v0').evaluate('e=>e===document.activeElement')
 field('v0').select_option('0');field('v1').select_option('0');stage('judge')
 for missing,blank in [((0,1,2),'   '),((0,),'\u200b'),((1,),' \u200b '),((2,),'\u200b'),((0,1,2),' \u200b ')]:
  for i in range(3):field(f'r{i}').fill(blank if i in missing else 'Prueba')
  field('r2').press('Tab');p.keyboard.press('Enter')
  assert field(f'r{missing[0]}').evaluate('e=>e===document.activeElement')
  for i in range(3):
   item=field(f'r{i}')
   assert (item.get_attribute('aria-invalid')=='true')==(i in missing)
   if i in missing:assert item.evaluate("e=>document.getElementById(e.getAttribute('aria-describedby')).textContent.includes(e.labels[0].firstChild.textContent)")
 assert p.evaluate("!JSON.parse(localStorage['campus2027:local']).workshops[0]")
 p.reload();act('resume');act('pane:lab')
 assert field('r2').input_value()==' \u200b '
 field('r2').fill('')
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
 p.evaluate('localStorage.clear()');p.reload();act('resume');act('pane:review')
 # The original one-click challenge was replaced by the full D1 assessment.
 # Seed a legitimate final phase, then drive the actual finish button in two tabs.
 def ready_d1():
  p.evaluate("""()=>{const r=BaseIA.CampusState.empty(),s=BaseIA.Semana1Retos.initial(0,'gymA'),a=s.current;Object.assign(a,{phase:3,questions:[{q:'¿Cuándo?',a:'2h',b:'3h'},{q:'¿Impago?',a:'5d',b:'7d'},{q:'¿Espera?',a:'2',b:'3'}],preds:[0,1,3,2,3,0,3,3],obs:[0,1,1,0,0,2,0,3],topRisks:[0,1,2],riskNotes:['Aforo','Cancelación','Espera']});r.evidence[0]=JSON.stringify(s);localStorage.setItem('campus2027:local',JSON.stringify(r));}""")
 ready_d1();p.reload();act('resume');act('pane:lab')
 finish=L('[data-s1-challenge="0"] button').filter(has_text='Finalizar')
 p.evaluate("window.originalSet=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};void 0")
 finish.press('Enter')
 assert 'Sin guardar' in L('[data-s1-status]').inner_text() and '· 0 XP' in L('.side-xp').inner_text()
 p.evaluate("Storage.prototype.setItem=window.originalSet;void 0")
 other=c.new_page();other.goto(p.url)
 other.locator('[data-action=resume]:visible').first.click();other.locator('[data-action="pane:lab"]:visible').first.click()
 finish.press('Enter');assert '· 20 XP' in L('.side-xp').inner_text()
 other.locator('[data-s1-challenge="0"] button').filter(has_text='Finalizar').press('Enter')
 assert 'Sin guardar' in other.locator('[data-s1-status]').inner_text() and '· 0 XP' in other.locator('.side-xp').inner_text()
 p.reload();act('resume');act('pane:lab');assert '· 20 XP' in L('.side-xp').inner_text()
 assert p.evaluate("JSON.parse(localStorage['campus2027:local']).retos[0]==='resuelto'")
 other.close()
 print('05/06 OK',w)
 def second_week():
  p.reload();act('resume')
  for _ in range(6):L('[data-action=next]:visible').first.press('Enter')
  act('pane:lab')
  if L('[data-notes]').is_hidden():L('[data-notebook] summary').first.click()
  return L('[data-notes]')
 p.evaluate('localStorage.clear()')
 notes=second_week()
 for blank in ['\u200b',' \u2800\u200d ']:
  notes.fill(blank);L('[data-action="pane:review"]:visible').first.press('Enter')
  assert L('[data-action=complete]').is_hidden()
  assert 'texto visible' in L('[data-review-summary]').inner_text()
  notes=second_week()
  assert notes.input_value()==blank
  assert p.evaluate("!JSON.parse(localStorage['campus2027:local']).done[6]")
 notes.fill('')
 act('worksheet')
 sheet=notes.input_value()
 assert sheet.count('…')==4
 empty=sheet.replace('…','')
 bullets='\n'.join('- '+line for line in empty.split('\n'))
 rows=empty.lower().splitlines()
 marked=['\n'.join(marker+line for line in rows) for marker in ('▪ ','☐ ')]
 marked.append('\n'.join(f'{i}.{line}' for i,line in enumerate(rows,1)))
 numbered='\n'.join(f'{i} - {line}' for i,line in enumerate(rows,1))
 marked.extend([numbered,sheet.replace('…','☐'),sheet.replace('…','□'),sheet.replace('…','◻'),sheet.replace('…','◇'),sheet.replace('…','0',3).replace('…','☐'),
                '\n'.join(f'{chr(65+i)}) {line}' for i,line in enumerate(rows)),
                'Encabezados eliminados por completo', '0'])
 for draft in marked + [empty.lower(),bullets,bullets.lower()] + [sheet.replace('…','').replace(':',sep) for sep in (' :','：','::','\u200b:')] + [sheet.replace('…',''),sheet.replace('…','dato',1).replace('…','\u200b')]:
  notes.fill(draft);L('[data-action="pane:review"]:visible').first.press('Enter')
  assert L('[data-action=complete]').is_hidden()
  notes=second_week()
  assert notes.input_value()==draft and p.evaluate("!JSON.parse(localStorage['campus2027:local']).done[6]")
  assert p.evaluate("JSON.parse(localStorage['campus2027:local']).noteModes[6]==='template'")
  assert '· 0 XP' in L('.side-xp').text_content()
 act('free-notes')
 assert notes.input_value()==draft and p.evaluate("JSON.parse(localStorage['campus2027:local']).noteModes[6]==='template'")
 notes.fill('')
 act('free-notes')
 p.reload()
 notes=second_week()
 assert notes.input_value()=='' and p.evaluate("JSON.parse(localStorage['campus2027:local']).noteModes[6]==='free'")
 act('worksheet')
 answered=sheet.replace('…','値は 0')
 notes.fill(answered);act('pane:review');act('complete');p.reload()
 assert p.evaluate("s=>{const r=JSON.parse(localStorage['campus2027:local']);return r.done[6] && r.notes[6]===s}",answered)
 p.evaluate('localStorage.clear()')
 notes=second_week()
 act('free-notes')
 original='He documentado entrada y condición inicial. El pedido no cambió.'
 notes.fill(original);L('[data-action="pane:review"]:visible').first.press('Enter')
 L('[data-action=complete]').press('Enter');p.reload()
 assert p.evaluate("s=>{const r=JSON.parse(localStorage['campus2027:local']);return r.done[6] && r.notes[6]===s && r.noteModes[6]==='free'}",original)
 print('08 OK',w)
 c.close()
assert not errors,errors
b.close()
pw.stop()
