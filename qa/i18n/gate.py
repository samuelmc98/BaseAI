"""Hard release gate. Automated generation and structural checks do not certify meaning."""
import hashlib,json,sys
from pathlib import Path
m=json.loads(Path('qa/i18n/review-manifest.json').read_text())
errors=[]
preflight='--preflight' in sys.argv
reports=[a for a in sys.argv[1:] if a!='--preflight']
sources=[Path('index.html'),*Path('js').rglob('*.js'),*Path('labs').glob('*.js'),*Path('labs').glob('*.html'),*Path('legal').glob('*.html')]
current={str(p):hashlib.sha256(p.read_bytes()).hexdigest() for p in sources if '/i18n/' not in str(p)}
if current!=m.get('source_hashes'):errors.append('Source content changed after catalogue generation: regenerate and re-review affected keys.')
pairs={}
for path,sha in m['asset_hashes'].items():
 p=Path(path);raw=p.read_bytes()
 if hashlib.sha256(raw).hexdigest()!=sha:errors.append(f'Catalogue asset changed after review: {path}')
 text=raw.decode();start=text.index('push(...')+len('push(...')
 values,_=json.JSONDecoder().raw_decode(text[start:])
 for es,en in values:
  if es in pairs:errors.append(f'Duplicate key: {es[:60]}')
  pairs[es]=en
pending=[]
for es,en in pairs.items():
 digest=hashlib.sha256((es+'\0'+en).encode()).hexdigest()
 if m['reviewed'].get(es)!=digest:pending.append(es)
if pending:errors.append(f'{len(pending)} catalogue keys lack a recorded exact bilingual review.')
if m.get('unresolved_flags'):errors.append(f'{len(m["unresolved_flags"])} unresolved structural flags.')
# Exact SHA/asset identity and browser coverage are mandatory, not inferred from a green unit test.
if m.get('status')!='REVIEWED_FOR_RELEASE':errors.append('Manifest remains DRAFT_DO_NOT_DEPLOY.')
if m.get('source_candidate_count')!=len(pairs):errors.append('Catalogue does not contain every candidate key.')
for coverage in reports:
 r=json.loads(Path(coverage).read_text())
 if r.get('missing_unique') or r.get('page_errors') or r.get('external_requests_after_toggle_main'):errors.append(f'Coverage or no-download check failed: {coverage}')
 if r.get('screens',0)<159:errors.append(f'Partial screen audit: {coverage}')
if not preflight and len(reports)!=2:errors.append('Desktop AND mobile reports required.')
for e in errors:print('BLOCKED:',e)
print(f'Review gate: {len(pairs)-len(pending)}/{len(pairs)} reviewed; {len(pending)} pending.')
sys.exit(1 if errors else 0)
