"""IT-018 visual and navigation impact; no repeat of the old scoring suites."""
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright
import os,json,re
ROOT=Path.cwd()
OUT=Path(os.environ.get('BAI_PREVIEW',Path(os.environ['RUNNER_TEMP'])/'baseai-regression'/'preview' if os.environ.get('GITHUB_ACTIONS') else '/tmp/bai-journey'));OUT.mkdir(parents=True,exist_ok=True)
def route(r):
    u=urlparse(r.request.url)
    f=(ROOT/(u.path[1:] or 'index.html')).resolve()
    if u.hostname=='qa.github.io' and f.is_relative_to(ROOT) and f.is_file():r.fulfill(path=f)
    else:r.abort()
def run(b,w,t):
    c=b.new_context(viewport={'width':w,'height':900 if w>500 else 780},is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
    c.route('**/*',route);p=c.new_page();p.set_default_timeout(5000);errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('console',lambda m:errors.append(m.text) if m.type=='error' and 'Content Security Policy' in m.text else None)
    L=p.locator
    def act(key):L('[data-action="'+key+'"]:visible').first.press('Enter')
    def check(label):
        p.wait_for_timeout(40)
        dims=p.evaluate('({scroll:document.documentElement.scrollWidth,width:innerWidth,theme:document.documentElement.dataset.theme})')
        assert dims['scroll']<=dims['width']+1,(w,t,label,dims)
        assert dims['theme']==t,(w,t,label,dims)
    def colors(loc):
        fg,bg=loc.evaluate('e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor]')
        def lum(c):
            v=[float(n)/255 for n in re.findall(r'\d+',c)[:3]]
            return .05+sum(a*(n/12.92 if n<=.04045 else ((n+.055)/1.055)**2.4) for a,n in zip([.2126,.7152,.0722],v))
        ratio=lum(fg)/lum(bg)
        assert max(ratio,1/ratio)>=4.5,(w,t,fg,bg,ratio)
    def shot(name):
        p.screenshot(path=str(OUT/f'{w}-{t}-{name}.png'),animations='disabled')
    p.goto('https://qa.github.io/')
    assert p.evaluate('document.documentElement.dataset.theme')=='slate'
    assert L('[data-theme-toggle]').get_attribute('aria-pressed')=='true'
    if t=='light':L('[data-theme-toggle]').press('Enter')
    check('portada');colors(L('[data-action=resume]'));shot('portada')
    assert L('.journey-status').is_visible()
    # On small screens the illustration occupies its own row below the text.
    layer='::before' if w<=950 else None
    assert L('.journey-hero').evaluate("""(e,layer)=>{
        const style=getComputedStyle(e,layer);
        return style.backgroundImage.includes('qa-career.webp') &&
            (!layer || (style.content!=='none' && parseFloat(style.height)>0));
    }""",layer),(w,t,layer)
    assert p.evaluate("""async()=>{const img=new Image();img.src='assets/qa-career.webp';
        await img.decode();return img.naturalWidth>0}""")
    assert L('[data-nav=inicio]:visible').count()==1
    assert L('[data-nav=inicio]:visible').get_attribute('aria-current')=='page'
    for nav in ['lesson','plan','record']:
        L('[data-nav="'+nav+'"]:visible').press('Enter')
        assert L({'lesson':'.flow','plan':'.syllabus','record':'.grade-list'}[nav]).is_visible()
        assert L('[data-nav="'+nav+'"]:visible').get_attribute('aria-current')=='page'
        check(nav);shot(nav)
    L('[data-nav=inicio]:visible').press('Enter');act('resume')
    check('aprende');assert L('.flow-title').bounding_box()['y']>=60;shot('aprende')
    # Even during a long lesson, only the global header follows the viewport.
    for pane in ['learn','lab','review']:
        act('pane:'+pane)
        before=p.eval_on_selector_all('.flow-title,.week-index,.flow-steps','els=>els.map(e=>e.getBoundingClientRect().top)')
        assert len(before)==3
        p.evaluate("window.scrollTo({top:850,behavior:'instant'})")
        dy=p.evaluate('scrollY')
        after=p.eval_on_selector_all('.flow-title,.week-index,.flow-steps','els=>els.map(e=>e.getBoundingClientRect().top)')
        assert dy>0 and all(abs(a-b+dy)<2 for a,b in zip(after,before)),(w,t,pane,before,after,dy)
        p.evaluate("window.scrollTo({top:0,behavior:'instant'})")
    if t=='light':
        fresh=c.new_page()
        fresh.goto('https://qa.github.io/')
        assert fresh.evaluate("document.documentElement.dataset.theme")=='light'
        fresh.locator('[data-theme-toggle]').click()
        expect(p.locator('html')).to_have_attribute('data-theme','slate')
        fresh.reload()
        assert fresh.evaluate("document.documentElement.dataset.theme")=='slate'
        fresh.locator('[data-theme-toggle]').click()
        expect(p.locator('html')).to_have_attribute('data-theme','light')
        fresh.close()
    for day in range(6):
        assert L('[data-action="day:'+str(day)+'"]').get_attribute('aria-current')=='step'
        act('pane:lab');assert L('[data-s1-challenge="'+str(day)+'"]').is_visible()
        check('día '+str(day+1)+' práctica')
        if day==0:
            shot('practica')
            # Change theme in place, preserving an in-progress field and navigation.
            inp=L('[data-s1-challenge="0"] input[type=text]').first
            inp.fill('Borrador de prueba')
            original=p.evaluate('localStorage.getItem("campus2027:local")')
            L('[data-theme-toggle]').press('Enter')
            assert inp.input_value()=='Borrador de prueba'
            assert p.evaluate('localStorage.getItem("campus2027:local")')==original
            L('[data-theme-toggle]').press('Enter')
            assert inp.input_value()=='Borrador de prueba'
        act('pane:review');assert L('[data-pane=review]').is_visible();check('revisa')
        if day==0:shot('revisa')
        if day<5:act('next')
    act('next');act('pane:lab');assert L('[data-lab]').is_visible();check('semana 2')
    act('view:plan');check('programa');shot('programa')
    act('view:record');check('progreso');shot('progreso')
    assert L('a[href^="legal/"]').count()==0 and not list((ROOT/"legal").glob("*.html"))
    act('view:plan');act('session:18');check('Faro');shot('faro')
    act('pane:lab');check('Faro lab');shot('faro-lab')
    L('#language-toggle').click()
    expect(L('.flow-title h1')).to_have_text('What can an assistant claim?')
    check('Faro English');shot('faro-en')
    L('#language-toggle').click()
    act('view:plan');act('session:0')
    L('[data-pick="1"]').press('Enter')
    expect(L('.decision-result')).to_contain_text('15 minutos')
    act('view:plan');act('session:14')
    L('[data-pick="1"]').press('Enter')
    p.reload();check('volver')
    expect(L('[data-action=return-work]')).to_be_in_viewport()
    shot('volver');act('return-work')
    expect(L('.decision-result')).to_contain_text('previsto')
    for answer in [0,2,0]:L(f'[data-pick="{answer}"]').press('Enter')
    L('[data-mini] textarea').fill('Reabrir si queda cero.')
    L('[data-mini]').evaluate('e=>e.scrollIntoView({block:"center",behavior:"instant"})')
    check('Andén');shot('anden')
    L('#language-toggle').click()
    expect(L('[data-report]')).to_have_text('Download my Markdown report')
    with p.expect_download() as dl:L('[data-report]').press('Enter')
    data=dl.value.path().read_text()
    assert 'Reabrir si queda cero.' in data and 'The balances of both accounts.' in data
    L('#language-toggle').click()
    act('view:plan');act('session:6');act('pane:lab')
    source=L('[data-lab] textarea[name=source]')
    source.fill('// ejemplo 25')
    p.go_back();expect(L('[data-pane=learn]')).to_be_visible()
    p.go_forward();expect(source).to_have_value('// ejemplo 25')
    p.reload();act('return-work');expect(source).to_be_visible();expect(source).to_have_value('// ejemplo 25')
    L('[data-nav=inicio]:visible').press('Enter');act('resume')
    assert L('[data-mini] .decision-result').is_visible()
    act('view:record')
    L('.campus-content [data-action="view:portfolio"]').press('Enter')
    expect(L('[data-nav=portfolio]:visible')).to_have_attribute('aria-current','page')
    skills=L('skill-map')
    assert skills.locator('[data-skill-lesson]').count()==24
    check('skill map');shot('it030-map')
    p.go_back();expect(L('.grade-list')).to_be_visible()
    p.go_forward();expect(skills).to_be_visible()
    skills.locator('[data-filter]').select_option('api')
    expect(skills.locator('[data-skill-lesson="14"]')).to_be_visible()
    skills.locator('[data-group]').select_option('weeks')
    skills.locator('[data-filter]').select_option('2')
    assert skills.locator('[data-skill-lesson]').count()==6
    L('#language-toggle').click()
    expect(skills.locator('h1')).to_have_text('My portfolio')
    expect(skills.locator('[data-filter]')).to_have_value('2')
    check('skills EN')
    L('#language-toggle').click()
    expect(skills.locator('h1')).to_have_text('Mi portfolio')
    before=p.evaluate("localStorage.getItem('campus2027:local')")
    skills.locator('[data-interview] > summary').press('Enter')
    for week in range(4):
        demo=skills.locator(f'[data-interview] [data-demo="{week}"]')
        demo.locator('summary').press('Enter')
        demo.locator('[data-run=A]').press('Enter')
        expect(demo).to_contain_text('Falla')
        if week==2:
            demo.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            shot('it030-demo')
        demo.locator('[data-run=B]').press('Enter')
        expect(demo).to_contain_text('3/3 pruebas superadas')
        check('demo '+str(week))
        demo.locator('summary').press('Enter')
    assert before==p.evaluate("localStorage.getItem('campus2027:local')")
    skills.locator('[data-project="2"]').first.press('Enter')
    expect(L('qa-portfolio [data-week="2"]')).to_have_attribute('aria-pressed','true')
    L('qa-portfolio > details > summary').press('Enter')
    act('view:plan');act('view:portfolio')
    print('IT030 filters, history, four demos, project link OK',w,t,flush=True)
    L('[data-portfolio] > summary').press('Enter')
    for week in range(4):
        panel=L('[data-portfolio] details').nth(week)
        panel.locator('summary').press('Enter')
        panel.locator('textarea').first.fill('Caso '+str(week))
        panel.locator('textarea').last.fill('Decision privada')
        for mode in [0,1]:
            with p.expect_download() as dl:panel.locator('button').nth(mode).press('Enter')
            payload=dl.value.path().read_text()
            assert 'Caso '+str(week) in payload and ('Decision privada' in payload)==bool(mode)
        check('portfolio')
        panel.locator('summary').press('Enter')
    # Recruiter portfolio: deliberately mix private, unfinished and selected cases.
    pro=L('qa-portfolio')
    pro.locator(':scope > details > summary').press('Enter')
    pro.locator('[data-copy]').press('Enter')
    expect(pro.locator('[data-entry="2"]')).to_have_value('Caso 0')
    pro.locator('[data-entry="0"]').fill('BORRADOR EXCLUIDO')
    pro.locator('[data-week="2"]').press('Enter')
    pro.locator('[data-include]').check()
    pro.locator('[data-preview]').press('Enter')
    expect(pro.locator('[aria-invalid=true]')).to_have_count(1)
    sample=['Una reserva rechazada consume una plaza','Andén · Simulación v2. Los rechazos no modifican el cupo. Hay 3 plazas libres.','1. Consultar el cupo.\n2. Solicitar 4 plazas en una sola petición.\n3. Volver a consultar el cupo.','HTTP 409 y 3 plazas libres.','HTTP 409 y 2 plazas libres.','La lectura posterior muestra 2 plazas frente a las 3 iniciales. Sin otras operaciones durante la prueba.','Detener la venta. Una petición rechazada reduce la disponibilidad para el siguiente cliente.','Repetir desde 3 plazas y comprobar que quedan 3 tras el rechazo. Reservar 1 y verificar que quedan 2.']
    for i,value in enumerate(sample):
        pro.locator(f'[data-entry="{i}"]').fill(value)
    check('QA portfolio editor')
    pro.locator('[data-preview]').press('Enter')
    expect(pro.frame_locator('iframe').locator('h2')).to_have_text(sample[0])
    pro.locator('h3').evaluate('e=>e.scrollIntoView({block:"start",behavior:"instant"})')
    check('QA portfolio preview');shot('it029')
    for ext in ['html','md']:
        with p.expect_download() as dl:pro.locator(f'[data-file="{ext}"]').press('Enter')
        data=dl.value.path().read_text()
        assert 'Decision privada' not in data and 'BORRADOR EXCLUIDO' not in data and sample[0] in data and 'QA-03' in data and 'QA-01' not in data
        if ext=='html':
            doc=c.new_page()
            doc.set_content(data)
            assert doc.locator('script,img,link,iframe').count()==0
            assert doc.evaluate('document.documentElement.scrollWidth<=innerWidth')
            doc.screenshot(path=str(OUT/f'{w}-{t}-it029-export.png'),full_page=True)
            doc.close()
    L('#language-toggle').click()
    expect(pro.frame_locator('iframe').locator('h1')).to_have_text('QA portfolio')
    pro.locator('[data-edit]').press('Enter')
    expect(pro.locator('[data-entry="0"]')).to_have_value(sample[0])
    pro.locator('[data-week="0"]').press('Enter')
    expect(pro.locator('[data-entry="0"]')).to_have_value('BORRADOR EXCLUIDO')
    L('#language-toggle').click()
    expect(pro.locator(':scope > details > summary')).to_have_text('Mi expediente de QA')
    act('view:plan');act('view:portfolio')
    pro.locator(':scope > details > summary').press('Enter')
    pro.locator('[data-week="2"]').press('Enter')
    expect(pro.locator('[data-entry="0"]')).to_have_value(sample[0])
    expect(pro.locator('[data-include]')).not_to_be_checked()
    print('IT029 selection, draft, privacy, HTML, Markdown and EN OK',w,t,flush=True)
    # Audit ungraded examples without touching assessment state.
    if t=='light':p.emulate_media(reduced_motion='no-preference')
    seen=[]
    p.on('request',lambda r:seen.append(r.url) if 'visual-steps.js' in r.url else None)
    for i in range((0 if t=='slate' else 1)+(0 if w==360 else 2),24,4):
        act('view:plan');act('session:'+str(i))
        if i not in (0,14):
            pair=L('decision-pair')
            expect(pair).to_be_visible()
            # An incorrect answer opens a hint. A second attempt advances.
            for idx in range(2):
                for _ in range(2):
                    pair.locator('button:not([data-restart])').first.press('Enter')
                    if pair.evaluate('e=>e.answers.length')>idx:break
                assert pair.evaluate('e=>e.answers.length')==idx+1
            L('decision-pair [data-restart]').press('Enter')
            check('decision '+str(i))
        act('pane:lab')
        tr=L('study-trace')
        tr.locator('summary').press('Enter')
        next_step=tr.locator('button').last
        expect(next_step).to_be_visible()
        assert tr.locator('.trace-motion').evaluate("e=>getComputedStyle(e).transitionDuration") == ('0s' if t=='slate' else '0.26s')
        next_step.press('Enter')
        L('#language-toggle').click()
        expect(next_step).to_have_text('Next step')
        expect(tr.locator('li').nth(1)).to_have_attribute('aria-current','step')
        next_step.press('Enter');expect(next_step).to_have_text('Replay')
        check('trace EN '+str(i))
        L('#language-toggle').click()
        expect(next_step).to_have_text('Repetir')
        tr.evaluate('e=>e.scrollIntoView({block:"center",behavior:"instant"})')
        check('trace ES '+str(i));shot('ejemplo-'+str(i))
        next_step.press('Enter')
        expect(tr.locator('li').first).to_have_attribute('aria-current','step')
    assert len(seen)==1,seen
    print('Visual steps and decisions OK',w,t,flush=True)
    # Standalone public surfaces, not hidden sandbox runner.
    for path in ['labs/index.html?area=qa','labs/index.html?area=js','labs/index.html?area=web','labs/index.html?area=ai','labs/reservas-review.html']:
        p.goto('https://qa.github.io/'+path);check(path)
        assert L('[data-theme-toggle]').is_visible(),path
        if path in ['labs/index.html?area=qa','labs/reservas-review.html']:shot(path.split('/')[-1].split('?')[0])
    p.goto('https://qa.github.io/');check('persistencia')
    assert not errors,errors
    c.close()
    print(f'{w} {t}: portada, aula, programa, progreso, seis clases y pestañas, semana 2, programa, expediente, cinco laboratorios/revisor sin borradores legales; tema y borrador OK',flush=True)
def measure_load(browser):
    """Loopback benchmark. Route interception would disable Chromium's HTTP cache."""
    from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
    from threading import Thread
    class Static(SimpleHTTPRequestHandler):
        def log_message(self,*args):pass
        def do_GET(self):
            path=Path(self.translate_path(self.path)).resolve()
            if path==ROOT:path=ROOT/'index.html';self.path='/index.html'
            if not path.is_relative_to(ROOT) or not path.is_file() or path.suffix not in {'.html','.css','.js','.webp','.svg','.ico','.woff2','.png'}:
                self.send_error(404);return
            super().do_GET()
        def end_headers(self):
            self.send_header('Cache-Control','public, max-age=600')
            super().end_headers()
    with ThreadingHTTPServer(('127.0.0.1',0),Static) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            for lang in ['es','en']:
                ctx=browser.new_context()
                ctx.add_init_script(f"localStorage.setItem('baseai:language','{lang}')")
                page=ctx.new_page()
                for state in ['cold','warm']:
                    page.goto(f'http://127.0.0.1:{server.server_port}/?visit={state}')
                    expect(page.locator('.journey-hero h1')).to_be_visible()
                    expect(page.locator('html')).to_have_attribute('lang',lang)
                    stats=page.evaluate(r"""()=>{
                      const js=performance.getEntriesByType('resource').filter(r=>r.initiatorType==='script');
                      const en=js.filter(r=>/data\/(i18n|review-en)/.test(r.name));
                      const sum=list=>list.reduce((a,r)=>a+r.transferSize,0);
                      return {js:js.length,jsBytes:sum(js),englishBytes:sum(en),loadMs:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)};
                    }""")
                    print('loopback',lang,state,stats,flush=True)
                    if lang=='es':assert stats['englishBytes']==0
                    elif state=='cold':assert stats['englishBytes']>0
                ctx.close()
        finally:server.shutdown()

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
    for w,t in [(1366,'slate'),(360,'slate'),(1366,'light'),(360,'light')]:run(b,w,t)
    measure_load(b)
    b.close()
