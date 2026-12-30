"""Pack candidate catalogue into local JS assets. Keep review status separate; never claim draft is reviewed."""
import hashlib,json,re,sys
from pathlib import Path
src=Path(sys.argv[1])
rows={}
for line in src.read_text().splitlines():
 try:r=json.loads(line);rows[r['source']]=r
 except json.JSONDecodeError:pass
overrides=json.loads(Path('qa/i18n/manual-overrides.json').read_text())
for source,target in overrides.items():
 if source in rows:rows[source].update(target=target,status='reviewed-manual',flags=[])
# Additional exact keys, including discovered dynamic cases, may be reviewed individually.
 else:rows[source]={'source':source,'target':target,'origins':['manual review'],'status':'reviewed-manual','flags':[]}
def digest(a,b):return hashlib.sha256((a+'\0'+b).encode()).hexdigest()
dest=Path('js/data/i18n');dest.mkdir(exist_ok=True)
for old in dest.glob('en-*.js'):old.unlink()
pairs=[];size=0;shards=[]
def flush():
 global pairs,size
 if not pairs:return
 p=dest/f'en-{len(shards)+1:02}.js'
 p.write_text("window.BaseIA=window.BaseIA||{};BaseIA.PretranslatedEN=BaseIA.PretranslatedEN||[];BaseIA.PretranslatedEN.push(..."+json.dumps(pairs,ensure_ascii=False,separators=(',',':'))+");\n")
 shards.append(str(p));pairs=[];size=0
for a,row in sorted(rows.items()):
 if not row['target'] or row['flags']:continue
 b=row['target'];pair=[a,b];n=len(json.dumps(pair,ensure_ascii=False).encode())
 if size+n>65000:flush()
 pairs.append(pair);size+=n
flush()
manifest={'schema':1,'status':'DRAFT_DO_NOT_DEPLOY','source_candidate_count':len(rows),'unresolved_flags':[{'source':r['source'],'target':r['target'],'flags':r['flags']} for r in rows.values() if r['flags']],
 'asset_hashes':{p:hashlib.sha256(Path(p).read_bytes()).hexdigest() for p in shards},
 'reviewed':{r['source']:digest(r['source'],r['target']) for r in rows.values() if r['status'].startswith('reviewed') and not r['flags']},
 'draft_count':sum(r['status']=='draft' for r in rows.values())}
Path('qa/i18n/review-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
for p in [Path('index.html'),Path('labs/index.html'),Path('labs/reservas-review.html'),*Path('legal').glob('*.html')]:
 s=p.read_text();prefix='' if p.name=='index.html' and p.parent==Path('.') else '../'
 scripts='\n'.join(f'<script defer src="{prefix}{f}?v=it017"></script>' for f in shards)
 if p.parent==Path('.'):
  s=re.sub(r'\s*<script defer src="js/data/i18n/en-\d+\.js[^"]*"></script>','',s)
  s=s.replace('  <script defer src="js/modules/catalog-en.js?v=it017"></script>',scripts+'\n  <script defer src="js/modules/catalog-en.js?v=it017"></script>')
 else:
  marker='<!-- I18N CATALOG START -->'
  s=re.sub(r'<!-- I18N CATALOG START -->[\s\S]*?<!-- I18N CATALOG END -->','',s)
  s=s.replace('</head>',marker+'\n<script defer src="../js/data/i18n-en.js?v=it017"></script>\n'+scripts+'\n<script defer src="../js/modules/catalog-en.js?v=it017"></script>\n<script defer src="../js/modules/language.js?v=it017"></script>\n<!-- I18N CATALOG END -->\n</head>',1)
  if 'id="language-toggle"' not in s:
   toggle='<button id="language-toggle" type="button" class="i18n-button" translate="no" aria-pressed="false" aria-label="Cambiar idioma a inglés">ES / EN</button><p id="language-status" role="status" translate="no" hidden></p>'
   s=re.sub(r'(<body(?:\s[^>]*)?>)',lambda m:m[1]+toggle,s,count=1)
 p.write_text(s)
# Fingerprint every source that can introduce learner-facing copy. New content invalidates approval.
sources=[Path('index.html'),*Path('js').rglob('*.js'),*Path('labs').glob('*.js'),*Path('labs').glob('*.html'),*Path('legal').glob('*.html')]
manifest['source_hashes']={str(p):hashlib.sha256(p.read_bytes()).hexdigest() for p in sources if '/i18n/' not in str(p)}
Path('qa/i18n/review-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('catalogue',len(rows),'candidates;',len(shards),'assets;',len(manifest['reviewed']),'reviewed;',manifest['draft_count'],'draft;',len(manifest['unresolved_flags']),'flagged')
