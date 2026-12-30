"""Run preflight first: pending semantic reviews never waste time on full UI audits."""
import os,subprocess,sys,tempfile
from pathlib import Path
def run(args):return subprocess.run([sys.executable,*args],check=False).returncode
if run(['qa/i18n/gate.py','--preflight']):sys.exit(1)
with tempfile.TemporaryDirectory(prefix='baseai-i18n-') as folder:
 paths=[str(Path(folder)/'desktop.json'),str(Path(folder)/'mobile.json')]
 results=[run(['qa/i18n/coverage.py',p,str(w)]) for p,w in zip(paths,[1366,360])]
 if any(results):sys.exit(1)
 sys.exit(run(['qa/i18n/gate.py',*paths]))
