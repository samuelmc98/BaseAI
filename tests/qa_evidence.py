"""IT-013: isolated browser verification of Semana 1 interactive challenges, Weeks 2-3 evidence, and 3 visible states."""
from playwright.sync_api import expect, sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os, json

ROOT = Path.cwd()
ev_answers = {
    6: [['185', '0'], ['Number(x) + 5', '12', '26', '1'], ['1']],
    8: [['1']],
    9: [['0', '0', '1', '1', '1', '1', '0', '1', '2'], ['2']],
    10: [['3', '1'], ['1', '1', '0'], ['1', '0', '0']],
    16: [['1'], ['0', '0', '0'], ['1', '0', '0', '1']]
}

def route(r):
    u = urlparse(r.request.url)
    f = ROOT / (u.path[1:] or 'index.html')
    if u.hostname == 'qa.github.io' and f.is_file() and f.resolve().is_relative_to(ROOT):
        r.fulfill(path=f)
    else:
        r.abort()

def archive_route(r):
    if urlparse(r.request.url).path=='/js/modules/campus.js':
        return r.fulfill(content_type='application/javascript',body=(ROOT/'js/modules/campus.js').read_text().replace('const releasedWeeks=new Set([0,1,2,3]);','const releasedWeeks=new Set([0,1,2,3,4,5,6,7]);'))
    return route(r)

def run(b, width, theme):
    ctx = b.new_context(viewport={'width': width, 'height': 820}, is_mobile=width < 500, has_touch=width < 500, reduced_motion='reduce')
    ctx.route('**/*', archive_route)
    p = ctx.new_page()
    p.set_default_timeout(10000)
    errors, dialogs = [], []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda d: (dialogs.append((d.type, d.message)), d.accept()))
    p.goto('https://qa.github.io/')
    L = p.locator
    def act(x): L('[data-action="' + x + '"]:visible').first.press('Enter')
    if theme == 'light': p.locator('[data-theme-toggle]').click()
    def record(): return p.evaluate("JSON.parse(localStorage['campus2027:local']||'{}')")
    def check_width(label): assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, theme, label)
    def goto_lesson(id, pane):
        if L('.journey-hero').count(): act('resume')
        act('view:plan')
        week = L('[data-action="week:' + str(id // 6) + '"]')
        week.locator('xpath=ancestor::details').evaluate('(e)=>e.open=true')
        week.press('Enter')
        days = L('[data-days]')
        days.evaluate('(e)=>e.open=true')
        act('day:' + str(id % 6))
        act('pane:' + pane)

    # 1) Verify all 6 redesigned Week 1 interactive challenges load in pane:lab without overflow
    for d in range(6):
        goto_lesson(d, 'lab')
        box = L('[data-s1-challenge="' + str(d) + '"]')
        assert box.is_visible(), f'S1D{d+1} challenge missing'
        check_width(f'S1D{d+1} lab')

    # Solve S1D4 (id=3) interactively via card buttons + 25-min budget check + reload immutability
    goto_lesson(3, 'lab')
    box = L('[data-s1-challenge="3"]')
    cards = box.locator('.s1-test-card')
    for idx, role in [(0, 'Humo'), (1, 'Humo'), (2, 'Confirmación'), (3, 'Confirmación'), (7, 'Regresión'), (8, 'Regresión'), (9, 'Regresión')]:
        cards.nth(idx).get_by_role('button', name=role, exact=True).click()
    box.locator('textarea').fill('Humo, confirmaciones INC-01/INC-02, stock y cupones dentro de 20 min.')
    box.get_by_role('button', name='Guardar plan inicial →').press('Enter')
    assert 'Aviso de última hora' in box.inner_text()
    box.locator('textarea').fill('Mantengo cupones y stock dentro del presupuesto de 25 min.')
    box.get_by_role('button', name='Cerrar plan y predecir resultados →').press('Enter')
    box.get_by_role('button', name='Precios visibles').click()
    inps = box.locator('input[type=text]')
    for i, val in enumerate(['15', '55', '63,75', 'Bloqueado', '41', '68']):
        inps.nth(i).fill(val)
    box.get_by_role('button', name='Bloquear predicciones y ejecutar versión C →').press('Enter')
    # Reload: must stay in phase 3 with same variant and locked predictions
    prev = record()
    p.reload()
    goto_lesson(3, 'lab')
    box = L('[data-s1-challenge="3"]')
    assert 'Consola de ejecución de la versión C' in box.inner_text() and record() == prev
    check_width('S1D4 console')
    fsets = box.locator('fieldset')
    for j in range(7):
        fsets.nth(j).get_by_role('button', name=('Falla' if j == 5 else 'Pasa'), exact=True).click()
    fsets.nth(7).get_by_role('button', name='Cerrar ambos con evidencia de confirmación').click()
    fsets.nth(8).get_by_role('button', name='El cupón del 10 % deja de aplicarse').click()
    fsets.nth(9).get_by_role('button', name='Bloquear C y abrir incidencia nueva').click()
    box.locator('textarea').fill('Ticket: cupón 10 % omitido en 40 € (45 vs 41 €). Pendiente 50,01 y 74,99.')
    box.get_by_role('button', name='Finalizar y evaluar reto del Día 4').press('Enter')
    assert 'Competencia demostrada' in box.inner_text()
    act('pane:review')
    assert L('[data-session-state]').inner_text() == 'Competencia demostrada'
    print(f'{width} {theme} S1D4 interactivo OK', flush=True)

    # 2) Verify Weeks 2-3 Evidence (S2D1, S2D3, S2D4, S2D5, S3D5) + 3 states
    def step(box, values):
        fields = box.locator('form select, form textarea, form input')
        assert fields.count() == len(values), (fields.count(), values)
        for i, val in enumerate(values):
            f = fields.nth(i)
            if f.evaluate('(e)=>e.tagName') == 'SELECT': f.select_option(val)
            else: f.fill(val)
        box.locator('form button[type=submit]').press('Enter')
        check_width('evidence step')

    for id, vals in ev_answers.items():
        goto_lesson(id, 'review')
        box = L('[data-evidence="' + str(id) + '"]')
        assert 'Sin evidencia registrada' in L('[data-evidence-label]').inner_text()
        assert L('[data-session-state]').inner_text() == 'Pendiente'
        box.locator('form button[type=submit]').press('Enter')
        assert box.locator('[aria-invalid=true]').count() >= 1
        for i, a in enumerate(vals):
            if id == 6 and i == 1 and width == 360 and theme == 'light':
                prev = record()
                p.evaluate("window.origSet=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};void 0")
                step(box, a)
                assert 'Sin guardar' in box.inner_text() and record() == prev
                p.evaluate('Storage.prototype.setItem=window.origSet;void 0')
            step(box, a)
        assert 'Práctica superada' in box.inner_text(), (id, box.inner_text())
        assert not record()['done']
        assert L('[data-session-state]').inner_text() == 'Competencia demostrada'
        print(f'{width} {theme} S{id//6+1}D{id%6+1} OK', flush=True)

    # IT-027: a repeated prediction error should come before correct work.
    goto_lesson(7, 'review')
    box=L('[data-evidence="7"]')
    for n in range(2):
        if n: box.get_by_role('button',name='Repetir práctica').press('Enter')
        for vals in [['0','0','1'],['2','1'],['1','0','Comprobar el valor en el límite.']]:
            step(box,vals)
        expect(box).to_contain_text('Necesitas repasar')
    before=record()
    act('view:record')
    plan=L('study-reviews')
    expect(plan).to_contain_text('Dificultad repetida · predicción')
    assert plan.locator('button').first.get_attribute('data-action')=='reinforce:7'
    plan.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
    check_width('review plan')
    if os.environ.get('GITHUB_ACTIONS'):
        out=Path(os.environ['RUNNER_TEMP'])/'baseai-regression'/'preview'
        out.mkdir(exist_ok=True,parents=True)
        p.screenshot(path=str(out/f'it027-{width}-{theme}.png'),animations='disabled')
    L('#language-toggle').click()
    expect(plan).to_contain_text('Repeated difficulty · prediction')
    plan.locator('summary').press('Enter')
    check_width('review list')
    L('#language-toggle').click()
    expect(plan).to_contain_text('Tu plan de repaso')
    act('reinforce:7')
    expect(box).to_be_visible()
    act('view:record')
    plan.locator('summary').press('Enter')
    act('reinforce:3')
    expect(L('[data-s1-challenge="3"]')).to_be_visible()
    assert before==record()
    print(width,theme,'IT027 repeated prediction, ES/EN, direct review and practice, unchanged grades OK',flush=True)

    # 3) Export, reject tampered evidence, import legacy v2 with "nubes verdes" -> Recorrida
    act('view:record')
    with p.expect_download() as d: act('export')
    saved = json.loads(Path(d.value.path()).read_text())
    assert saved == record()
    bad = {**saved, 'evidence': {**saved['evidence'], '6': '{"v":1,"pass":true}'}}
    L('[data-import]').set_input_files({'name': 'test.json', 'mimeType': 'application/json', 'buffer': json.dumps(bad).encode()})
    p.wait_for_timeout(200)
    assert dialogs[-1][0] == 'alert' and record() == saved
    old = {k: v for k, v in saved.items() if k != 'evidence'}
    old['done'] = {'6': True}; old['notes'] = {'6': 'nubes verdes'}; old['noteModes'] = {'6': 'free'}
    L('[data-import]').set_input_files({'name': 'legacy.json', 'mimeType': 'application/json', 'buffer': json.dumps(old).encode()})
    for _ in range(100):
        if record()['done'].get('6'):break
        p.wait_for_timeout(50)
    assert record()['done'].get('6') is True
    goto_lesson(6, 'review')
    assert 'Sin evidencia registrada' in L('[data-evidence-label]').inner_text()
    assert L('[data-session-state]').inner_text() == 'Recorrida'
    # Reviewer page still works
    p.goto('https://qa.github.io/labs/reservas-review.html')
    L('#duration').fill('32'); L('#run button').press('Enter')
    assert 'Reserva directa' in L('#outcome').inner_text()
    check_width('reservas-review')
    assert not errors, errors
    ctx.close()
    print(f'{width} {theme} Semana 1 + evidencia + legado OK', flush=True)

if __name__ == '__main__':
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'), args=['--no-sandbox', '--disable-gpu'])
        for w, t in [(360, 'light'), (1366, 'dark'), (360, 'dark'), (1366, 'light')]:
            run(b, w, t)
        b.close()
