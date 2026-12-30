from impact import select
from unittest.mock import patch
from pathlib import Path
repo=Path.cwd()
def choose(*files):
    return select(repo,'base','head',files)[0]
assert choose('css/experience.css')=={'qa_experience','node_static'}
assert choose('docs/notes.md')==set()
assert choose('tests/qa_pages.py')=={'qa_pages_smoke'}
assert choose('qa/impact.py')=={'qa_impact'}
assert choose('unknown.py') is None
with patch('impact.ui_only',return_value=True):
    assert choose('js/modules/semana1-retos.js')=={'qa_experience','qa_i18n_gate'}
    assert choose('js/modules/campus.js')=={'qa_experience','node_campus_ui','qa_i18n_gate'}
with patch('impact.ui_only',return_value=False):
    assert 'qa_semana1_full' in choose('js/modules/semana1-retos.js')
    assert 'qa_005_08' in choose('js/modules/campus.js')
assert 'qa_005_08' in choose('js/modules/campus-state.js')
print('QA por impacto: 9 verificaciones de selección superadas.')

assert choose('js/data/i18n-en.js')=={'qa_language','qa_i18n_gate','node_static'}
assert choose('js/modules/translation-worker.js')=={'qa_language','qa_i18n_gate','node_static'}
