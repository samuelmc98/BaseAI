"""Regression independent of lesson content. No real network or credentials."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

def route(r):
    url = urlparse(r.request.url)
    f = Path(url.path[1:] or "index.html").resolve()
    if url.hostname == "qa.github.io" and f.is_relative_to(Path.cwd()) and f.is_file():
        r.fulfill(path=f)
    else:
        r.abort()

def check(browser, width, notes, expected):
    c = browser.new_context(viewport={"width": width, "height": 820},
                            is_mobile=width < 500, has_touch=width < 500,
                            reduced_motion="reduce")
    try:
        c.route("**/*", route)
        p = c.new_page()
        p.set_default_timeout(10000)
        p.goto("https://qa.github.io/")
        def act(name):
            p.locator('[data-action="'+name+'"]:visible').first.click()
        act("view:plan"); act("week:1"); act("pane:lab")
        field = p.locator("[data-notes]")
        field.evaluate("e=>{e.closest('details').open=true}")
        field.fill(notes)
        act("pane:review")
        complete = p.locator('[data-action=complete]:visible')
        if complete.count():
            complete.first.press("Enter")
        p.reload()
        saved = p.evaluate("JSON.parse(localStorage.getItem('campus2027:local')||'{}')")
        actual = bool(saved.get("done",{}).get("6"))
        label = " ".join(f"U+{ord(ch):04X}" for ch in notes) if not expected else "texto visible"
        print(f"{width} {label}: esperado done={expected}, observado done={actual}",flush=True)
        return actual == expected
    finally:
        c.close()

def main():
    failed = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("BAI_CHROMIUM"),
                                     args=["--no-sandbox","--disable-gpu"])
        try:
            for width in (360,1366):
                for notes, expected in (("   ",False),("\u200b",False),("\u2800",False),
                                        ("\u200b \u2800",False)):
                    if not check(browser, width, notes, expected):
                        failed.append((width,repr(notes)))
        finally:
            browser.close()
    if failed:
        print("QA-005-08: se concedió crédito con apuntes invisibles:", failed,flush=True)
        return 1
    print("QA-005-08: crédito bloqueado en los casos probados",flush=True)
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
