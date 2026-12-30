"""Run from repository root with BAI_CHROMIUM set to a Chromium executable."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright


def local(route):
    url = urlparse(route.request.url)
    file = Path(url.path[1:] or 'index.html').resolve()
    if url.hostname == 'qa.github.io' and file.is_relative_to(Path.cwd()) and file.is_file():
        route.fulfill(path=file)
    else:
        route.abort()


def check(browser, width, dark):
    context = browser.new_context(viewport={'width': width, 'height': 820},
                                  is_mobile=width < 500, reduced_motion='reduce')
    context.route('**/*', local)
    page = context.new_page()
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto('https://qa.github.io/')
    if dark:
        page.locator('[data-action=theme]:visible').first.press('Enter')

    def review():
        page.locator('[data-action=resume]:visible').first.press('Enter')
        page.locator('.flow-steps [data-action="pane:review"]').press('Enter')
        page.locator('qa-criterio').locator('xpath=ancestor::details').evaluate('(e)=>e.open=true')

    review()
    panel = page.locator('qa-criterio')
    panel.locator('summary').press('Enter')
    advance = panel.locator('[data-nav] button')
    field = panel.locator('textarea')
    before = page.evaluate("localStorage.getItem('campus2027:local')")

    def decide(index):
        answers = panel.locator('[data-step] div button')
        assert answers.count() == 3
        answers.nth((index+1) % 3).press('Enter')
        assert not advance.count()
        assert 'Revisa' in panel.locator('[role=status]').inner_text()
        answers.nth(index).press('Enter')
        assert advance.is_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        advance.press('Enter')
        assert panel.locator('h3').evaluate('el => document.activeElement===el')

    for i, (decision, detail, outcome) in enumerate([(1, 2, 0), (2, 0, 1)]):
        decide(decision)
        for blank in ('   ', '\u200b', ' \u2800\u200d '):
            field.fill(blank)
            advance.press('Enter')
            assert field.get_attribute('aria-invalid') == 'true'
            assert not panel.locator('[data-model]').count()
            assert field.input_value() == blank
        question = '¿Se cuenta el día anterior? <b>Prueba</b>' if not i else '¿Cuenta el sábado?'
        field.fill(question)
        if i == 0:
            page.reload()
            review()
            assert field.input_value() == question
        advance.press('Enter')
        assert panel.locator('[data-own]').inner_text() == question
        assert not panel.locator('[data-own] b').count()
        panel.get_by_text('Editar mi pregunta').press('Enter')
        assert field.input_value() == question
        advance.press('Enter')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        decide(detail)
        decide(outcome)
        assert '3 de 3' in panel.inner_text()
        if not i:
            advance.press('Enter')
    assert before == page.evaluate("localStorage.getItem('campus2027:local')")
    page.locator('[data-action=next]:visible').first.press('Enter')
    assert not panel.count()
    assert not errors, errors
    print(width, 'dark' if dark else 'light', 'OK')
    context.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('BAI_CHROMIUM'), args=['--no-sandbox','--disable-gpu'])
    for size in (360, 1366):
        for theme in (False, True):
            check(browser, size, theme)
    browser.close()
