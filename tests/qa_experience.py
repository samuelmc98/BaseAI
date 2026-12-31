"""IT-015: UI impact only. Uses synthetic profiles and real browser DOM; no production data."""
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import os,json,re
ROOT=Path.cwd()
def route(r):
    u=urlparse(r.request.url)
    f=(ROOT/(u.path[1:] or 'index.html')).resolve()
    if u.hostname=='qa.github.io' and f.is_relative_to(ROOT) and f.is_file():r.fulfill(path=f)
    else:r.abort()
def contrast(color):
    nums=[float(x)/255 for x in re.findall(r'\d+',color)[:3]]
    return .05+sum(a*(n/12.92 if n<=.04045 else ((n+.055)/1.055)**2.4) for a,n in zip([.2126,.7152,.0722],nums))
def run(b,w,t):
    c=b.new_context(viewport={'width':w,'height':900},is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
    c.route('**/*',route);p=c.new_page();p.set_default_timeout(5000);errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto('https://qa.github.io/');L=p.locator
    def act(key):L('[data-action="'+key+'"]:visible').first.press('Enter')
    def width(label):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),(w,t,label,p.evaluate('document.documentElement.scrollWidth'))
    def colors(loc):
        fg,bg=loc.evaluate('e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor]')
        if 'rgba' in bg and bg.endswith(', 0)'):return
        ratio=contrast(fg)/contrast(bg);assert max(ratio,1/ratio)>=4.5,(w,t,fg,bg,ratio)
    def shot(name):
        folder=os.environ.get('BAI_PREVIEW')
        if folder:
            Path(folder).mkdir(parents=True,exist_ok=True)
            p.screenshot(path=str(Path(folder)/f'{w}-{t}-{name}.png'),animations='disabled')
    if t=='light':p.locator('[data-theme-toggle]').click()
    width('portada');colors(L('[data-action=resume]'));shot('portada')
    # Other top-level areas share the new brand; avoid executing their old academic suites.
    for nav in ['lesson','plan','record']:
        L('[data-nav="'+nav+'"]:visible').first.press('Enter')
        assert L({'lesson':'.flow','plan':'.syllabus','record':'.grade-list'}[nav]).is_visible();width(nav)
    L('[data-nav=inicio]:visible').first.press('Enter');act('resume')
    width('learn');shot('aprende')
    assert L('[data-pane=learn]').is_visible()
    colors(L('[data-action="pane:learn"]'))
    # S1: all six mount and no obsolete workshop or review widgets appear.
    for d in range(6):
        assert L('[data-action="day:'+str(d)+'"]').get_attribute('aria-current')=='step'
        act('pane:lab');box=L('[data-s1-challenge="'+str(d)+'"]')
        assert box.is_visible()
        assert L('[data-lab],qa-criterio,.limit-review').count()==0
        assert 'Taller anterior' not in L('.flow').inner_text()
        assert box.locator('[aria-current=step]').count()==1
        assert box.locator('.s1-stepper .locked button').count()==0
        assert box.locator('.s1-stepper button').count()==0
        width('S1D'+str(d+1));colors(L('.flow-steps [data-action="pane:lab"]'))
        if d==0:shot('practica')
        act('pane:review');assert L('[data-s1-review="'+str(d)+'"]').is_visible()
        assert 'taller' not in L('[data-review-summary]').inner_text().lower()
        colors(L('.flow-steps [data-action="pane:review"]'));width('review')
        if d==0:shot('revisa')
        if d<5:act('next')
    # Existing labs in week 2 must still exist.
    act('next');act('pane:lab');assert L('[data-lab]').count()==1 and L('[data-lab]').is_visible()
    width('S2D1')
    act('view:plan');width('programa');shot('programa')
    act('view:record');width('expediente');shot('progreso')
    # Real D1 transitions and locked prior predictions; no persistence on review.
    p.evaluate('localStorage.removeItem("campus2027:local")');p.reload();act('resume');act('pane:lab')
    box=L('[data-s1-challenge="0"]')
    def click(label):box.get_by_role('button',name=label,exact=True).press('Enter')
    def raw():return p.evaluate('localStorage.getItem("campus2027:local")')
    for i,f in enumerate(box.locator('input[type=text]').all()):f.fill(['¿Cuál es el límite?','Dos horas','Tres horas'][i%3])
    click('Cerrar preguntas y recibir respuestas de Producto →')
    old=raw();box.get_by_role('button',name='Consultar Interrogar (fase completada)').press('Enter')
    assert box.locator('.s1-phase-review').is_visible()
    assert 'Dos horas' in box.locator('.s1-phase-review').inner_text()
    assert box.locator('.s1-phase-review input,.s1-phase-review textarea').count()==0
    assert raw()==old
    colors(box.locator('.s1-stepper button').first)
    click('Volver a Predecir (8)');assert box.locator('.s1-phase-review').is_hidden()
    assert box.get_by_role('button',name='Consultar Interrogar (fase completada)').evaluate('e=>e===document.activeElement')
    for i,k in enumerate([0,1,3,2,3,0,3,3]):
        btn=box.locator('fieldset').nth(i).locator('button').nth(k)
        btn.press('Enter')
        assert btn.evaluate('e=>e===document.activeElement') and btn.get_attribute('aria-pressed')=='true'
    click('Bloquear predicciones y observar la app →')
    old=raw();box.get_by_role('button',name='Consultar Predecir (8) (fase completada)').press('Enter')
    assert box.locator('.s1-review-list dd').count()==8
    assert raw()==old;shot('fases')
    click('Volver a Juzgar (8)')
    assert box.locator('.s1-stepper .active').inner_text().endswith('En curso')
    p.reload();act('resume');act('pane:lab')
    assert box.locator('.s1-stepper button').count()==2
    assert raw()==old
    # Exercise completed stages from the five other renderers using valid synthetic state.
    p.evaluate("""()=>{const r=BaseIA.CampusState.empty();for(let i=1;i<6;i++){const s=BaseIA.Semana1Retos.initial(i),a=s.current;a.phase=i===1?1:3;
        if(i===1)a.partitions='Partición anterior';
        if(i===2){a.warmup=0;a.warmupWhy='Evidencia anterior';a.explorerLog=['Observación anterior'];a.ticket1.expected='Resultado esperado';}
        if(i===3){a.plan1[0]=1;a.plan2[0]=1;a.why1='Plan anterior';a.why2='Plan posterior';a.preds[0]='0';}
        if(i===4){a.warmup=['29,99','30','30,01'];a.claims=[0,1,2,3,0,1];a.bugNotes='Evidencia anterior';}
        if(i===5){a.ambigPick=5;a.ambigQuestion='Pregunta anterior';a.ticketNotes=['Ticket A','Ticket B'];}
        r.evidence[i]=JSON.stringify(s);}
        r.notes[0]='Apunte histórico';r.done[0]=true;r.retos[0]='resuelto';localStorage.setItem('campus2027:local',JSON.stringify(r));}""")
    p.reload();act('resume')
    for d in range(1,6):
        L('[data-days]').evaluate('(e)=>e.open=true');act('day:'+str(d));act('pane:lab');box=L('[data-s1-challenge="'+str(d)+'"]')
        old=raw()
        for prior in box.locator('.s1-stepper button').all():
            prior.press('Enter');assert box.locator('.s1-phase-review').is_visible()
            assert raw()==old
            assert box.locator('.s1-phase-review input,.s1-phase-review textarea').count()==0
            box.locator('.s1-phase-review button').press('Enter');assert box.locator('.s1-phase-review').is_hidden()
        width('consultas D'+str(d+1))
    # Historical progress remains unchanged and accessible.
    act('view:record');assert p.evaluate('JSON.parse(localStorage["campus2027:local"]).notes[0]')=='Apunte histórico'
    assert p.evaluate('JSON.parse(localStorage["campus2027:local"]).done[0]') is True
    assert not errors,errors
    c.close();print(f'{w} {t}: portada + 4 áreas + S1 seis retos, S2, navegación de fases y expediente OK',flush=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
    combos=[(360,'light'),(1366,'dark'),(360,'dark'),(1366,'light')]
    for w,t in combos:run(b,w,t)
    b.close()
