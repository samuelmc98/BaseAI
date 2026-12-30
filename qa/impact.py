"""Plan regression checks by the actual diff from the last published/validated baseline.
Unknown/shared functional changes fail safe to broader coverage. No AI, no deployment.
"""
import re
import subprocess
from pathlib import Path

BROWSER=('qa_language','qa_experience','qa_pages','qa_evidence','qa_competencias','qa_js_practice','qa_semana1_full')
STATE=('qa_005_08_state','qa_005_08')
NODE_UI='node_campus_ui'
STATIC='node_static'
CAMPUS_UI=('qa_experience',NODE_UI)
# UI-only edits must match display code; any unrecognised campus change expands coverage.
UI_LINE=re.compile(r"""^\s*(?:<|\$\{|if\(box\)box\.innerHTML=|if\(id===1&&BaseIA\.Limites\).*Reto de límites|return record\.workshops\?\.\[id\]\?.*no certifica dominio|root\.querySelector\('\.flow'\)\?\.setAttribute\('data-current-pane'|[`;}]?\s*$)""")

def read(repo,ref,path):
    return subprocess.check_output(['git','-C',str(repo),'show',f'{ref}:{path}'],text=True)

def changed_lines(repo,base,head,path):
    d=subprocess.check_output(['git','-C',str(repo),'diff','--no-ext-diff','--unified=0',base,head,'--',path],text=True)
    return [l[1:] for l in d.splitlines() if l.startswith(('+','-')) and not l.startswith(('+++','---'))]

THEME_LINES={"  let slate=false;","  let slate=true;","  try { slate=localStorage.getItem('study-theme')==='slate'; } catch {}","  try { slate=localStorage.getItem('study-theme')!=='light'; } catch {}","      toggle.textContent=slate?'Claro':'Oscuro';","      toggle.textContent=slate?'☀ Claro':'☾ Oscuro';"}

def normalize_theme(s):
    return s.replace('let slate=false;','let slate=true;').replace("localStorage.getItem('study-theme')==='slate'","localStorage.getItem('study-theme')!=='light'").replace("slate?'Claro':'Oscuro'","slate?'☀ Claro':'☾ Oscuro'")

def ui_only(repo,base,head,path):
    if path.endswith('semana1-retos.js'):
        try:
            a,b=(read(repo,ref,path) for ref in (base,head))
            return a.split('  function mount(',1)[0]==b.split('  function mount(',1)[0] and a.split('  return {\n    VERSION, ids, titles, durations,',1)[-1]==b.split('  return {\n    VERSION, ids, titles, durations,',1)[-1]
        except subprocess.CalledProcessError:return False
    if path.endswith('campus.js'):
        # Never pass changes to save callbacks, event handlers or grading/completion
        # through a display-only path. Compare protected source blocks exactly.
        try:
            old,new=(normalize_theme(read(repo,ref,path)) for ref in (base,head))
            if old.split("  function evidenceLabel(",1)[0]!=new.split("  function evidenceLabel(",1)[0]:return False
            for start,end in [('      BaseIA.Taller.bind(','  function worksheet()'),('  root.addEventListener(',None)]:
                def cut(s):
                    part=s.split(start,1)[1]
                    return part.split(end,1)[0] if end else part
                if cut(old)!=cut(new): return False
            # UI lines may contain markup; require unchanged state/data function bodies.
            return all(l in THEME_LINES or UI_LINE.search(l) and not re.search(r'\b(?:save\(|localStorage|record\.[\w.]+\s*=(?!=)|state\.challenge\(|state\.complete\()',l) for l in changed_lines(repo,base,head,path))
        except (IndexError,subprocess.CalledProcessError):return False
    return False

def select(repo,base,head,files):
    jobs=set();reasons=[];unknown=[]
    for f in files:
        if f.startswith(('docs/','legal/')) and f.endswith('.md') or f in ('README.md',):continue
        if f.startswith('js/data/i18n/') or f.startswith('qa/i18n/') or f in ('js/modules/catalog-en.js','js/modules/translation-worker.js','js/modules/language.js','js/data/i18n-en.js'):
            jobs.update(('qa_language','qa_i18n_gate',STATIC));continue
        if f.startswith(('css/','assets/')) or f=='index.html':
            jobs.update(('qa_experience',STATIC));continue
        if f=='js/modules/semana1-retos.js':
            jobs.add('qa_experience')
            if not ui_only(repo,base,head,f):jobs.update(('node:tests/semana1-retos.test.cjs','qa_semana1_full','qa_evidence',*STATE))
            continue
        if f=='js/modules/campus.js':
            jobs.update(CAMPUS_UI)
            if not ui_only(repo,base,head,f):jobs.update(('node:tests/campus.test.cjs','qa_pages','qa_evidence','qa_competencias',*STATE))
            continue
        if f in ('js/data/i18n-en.js','js/modules/language.js','js/modules/translation-worker.js'):
            jobs.update(('qa_language',STATIC));continue
        if f in ('tests/qa_evidence.py','tests/qa_competencias.py','tests/qa_semana1_full.py','tests/qa_limites.py'):
            # Exact theme fixture inversion only: academic test logic is unchanged.
            try:
                lines=changed_lines(repo,base,head,f)
                theme_fixture=re.compile(r"^\s*if (?:theme|t)\s*==\s*'(?:dark|light)':\s*act\('theme'\)\s*$")
                if lines and all(theme_fixture.fullmatch(l) for l in lines):
                    jobs.add('qa_language');continue
            except subprocess.CalledProcessError:pass
        if f=='tests/campus.test.cjs':
            try:
                lines=changed_lines(repo,base,head,f)
                if lines and all(l.strip().startswith(("const tail=[","assert.deepEqual(scripts.slice(")) or l.strip() in {"click('theme');assert.equal(storage['study-theme'],'slate');assert.equal(themes.at(-1),true);","click('theme');assert.equal(storage['study-theme'],'light');assert.equal(themes.at(-1),false);"} for l in lines):
                    jobs.update((NODE_UI,'qa_language'));continue
            except subprocess.CalledProcessError:pass
        if f.startswith('tests/') and f.endswith('.test.cjs'):
            jobs.add('node:'+f);continue
        if f=='tests/qa_pages.py':
            # Run changed shell assertions quickly; full suite remains available.
            jobs.add('qa_pages_smoke');continue
        if f.startswith('tests/') and Path(f).stem in BROWSER:
            jobs.add(Path(f).stem);continue
        if f in ('qa/impact.py','qa/run.py','qa/test_impact.py','.github/workflows/baseai-qa.yml'):
            jobs.add('qa_impact');continue
        if f in ('js/modules/campus-state.js','js/store.js') or f.startswith('qa/progress_'):
            jobs.update(('node:tests/campus.test.cjs','qa_pages','qa_evidence','qa_competencias',*STATE));continue
        if f in ('js/modules/evidence.js','js/data/competencias.js'):
            jobs.update(('node:tests/evidence.test.cjs','node:tests/competencias.test.cjs','qa_evidence','qa_competencias'));continue
        if f.startswith('js/data/'):
            jobs.update(('node:tests/campus.test.cjs','node:tests/competencias.test.cjs','qa_competencias','qa_experience'));continue
        if f=='js/modules/taller.js':
            jobs.update(('node:tests/campus.test.cjs','qa_js_practice','qa_experience','qa_language'));continue
        if f.startswith('labs/'):
            jobs.update(('node:tests/campus.test.cjs','qa_js_practice','qa_experience'));continue
        if f.startswith('js/modules/') or f=='js/app.js':
            jobs.update((STATIC,'qa_experience'));continue
        unknown.append(f)
    if unknown:return None,['Dependencia no clasificada: '+', '.join(unknown)]
    if (repo/'qa/i18n/gate.py').is_file() and any(f=='index.html' or f.startswith(('js/','labs/','legal/')) and f.endswith(('.js','.html')) for f in files):
        jobs.add('qa_i18n_gate')
    if not jobs:reasons.append('Solo documentación, sin cambios ejecutables.')
    return jobs,reasons
