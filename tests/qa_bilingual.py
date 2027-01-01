"""IT-021: audit the first twenty-four lessons and independent pages.
No grading suites, no worker mocks. Any missing translation is a release blocker.
"""
from pathlib import Path
from urllib.parse import urlparse
import json,os,sys,time
from playwright.sync_api import expect, sync_playwright
ROOT=Path.cwd()
OUT=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/baseai-bilingual.json');WIDTH=int(sys.argv[2]) if len(sys.argv)>2 else 1366
miss={}; timing=[];errors=[];external=[];all_seen=set();pages=0
def route(r):
 u=urlparse(r.request.url)
 if u.hostname!='qa.github.io':external.append(u.hostname);r.abort();return
 f=(ROOT/(u.path[1:] or 'index.html')).resolve()
 if f.is_relative_to(ROOT) and f.is_file():r.fulfill(path=f)
 else:r.abort()
def inspect(p,label):
 global pages
 p.evaluate("""()=>{document.querySelectorAll('details').forEach(e=>{if(e.getClientRects().length)e.open=true});BaseIA.Language.scan()}""")
 expect(p.locator('html')).to_have_attribute('lang','en')
 p.wait_for_timeout(15)
 assert p.evaluate("document.documentElement.lang")=='en',label
 m=p.evaluate("BaseIA.Language.missing()")
 if m:miss[label]=m;print('Missing',label,m,flush=True)
 pages+=1
 return len(m)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 c=b.new_context(viewport={'width':WIDTH,'height':900},is_mobile=WIDTH<500,has_touch=WIDTH<500)
 c.route('**/*',route);p=c.new_page();p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(10000);p.goto('https://qa.github.io/')
 assert p.evaluate("typeof BaseIA.Language?.missing==='function'")
 initial_external=len(external)
 started=p.evaluate("()=>{const t=performance.now();document.querySelector('#language-toggle').click();return t;}")
 expect(p.locator('html')).to_have_attribute('lang','en')
 timing.append(p.evaluate('t=>performance.now()-t',started))
 print('catalogue',p.evaluate('({exact:BaseIA.CatalogEN.size,templates:BaseIA.CatalogEN.templates})'),'home',inspect(p,'home'),flush=True)
 for nav in ['lesson','plan','record']:
  p.locator('[data-nav="'+nav+'"]:visible').first.press('Enter');inspect(p,nav)
 p.locator('[data-nav=inicio]:visible').first.press('Enter')
 def act(k):p.locator('[data-action="'+k+'"]:visible').first.press('Enter')
 act('resume')
 for i in range(24):
  for pane in ['learn','lab','review']:
   act('pane:'+pane);inspect(p,f'S{i//6+1}D{i%6+1}:{pane}')
  if i%6==5:print(f'week {i//6+1} audited',flush=True)
  if i<23:act('next')
 act('view:plan');inspect(p,'program')
 assert p.locator('.week-sheet [data-action^="session:"]').evaluate_all("els=>els.map(e=>e.dataset.action)")==['session:'+str(i) for i in range(24)]
 assert not p.locator('.syllabus :disabled,.future-topics button,.future-topics a').count()
 assert '🔒' not in p.locator('.syllabus').inner_text()
 p.locator('[data-http]').evaluate('e=>e.open=true')
 for answer in ['changed','same','changed','same','same','changed']:
  act('audit:'+answer);inspect(p,'HTTP '+answer)
 assert '6 correct' in p.locator('[data-audit]').inner_text()
 act('session:23')
 assert not p.locator('[data-action="next"]:visible').count()
 act('view:record');inspect(p,'record')
 p.evaluate("""()=>{const r=BaseIA.CampusState.empty();r.done[41]=true;r.notes[41]='historical';r.retos[41]='repasar';r.grades[7]=100;localStorage.setItem('campus2027:local',JSON.stringify(r))}""")
 p.reload()
 p.locator('[data-nav=record]:visible').first.press('Enter')
 inspect(p,'previous record')
 assert '0 of 24 sessions completed' in p.locator('#view-inicio').inner_text()
 assert not p.locator('[data-action="retry:41"]').count()
 act('view:plan')
 for action in ['week:4','start:4','session:24','retry:41']:
  p.evaluate("""key=>{const b=document.createElement('button');b.dataset.action=key;document.querySelector('#view-inicio').append(b);b.click();b.remove()}""",action)
  assert p.locator('.syllabus').is_visible(),action
 assert p.evaluate("JSON.parse(localStorage.getItem('campus2027:local')).notes[41]")=='historical'
 translation_external=len(external)-initial_external
 print('main-page new external requests:',translation_external,flush=True)
 for path in ['labs/index.html?area=qa','labs/index.html?area=js','labs/index.html?area=web','labs/index.html?area=ai','labs/reservas-review.html']:
  p.goto('https://qa.github.io/'+path);inspect(p,path)
 c.close();b.close()
unique=sorted(set(t for m in miss.values() for t in m))
report={'status':'BLOCKED' if unique or errors or translation_external else 'COVERAGE_PASS','screens':pages,'viewport':WIDTH,'missing_unique':unique,'missing_by_screen':miss,'page_errors':errors,'toggle_ms':timing,'external_requests_after_toggle_main':translation_external}
OUT.write_text(json.dumps(report,ensure_ascii=False,indent=2))
print('screens',pages,'unique missing',len(unique),'page errors',errors,'toggle ms',timing,flush=True)
# This report is a partial coverage measurement, not a linguistic review.
sys.exit(1 if unique or errors or translation_external else 0)
