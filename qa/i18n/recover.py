"""Reconstruct the draft checkpoint from versioned assets, avoiding another 7k model calls."""
import hashlib,json,sys
from pathlib import Path
m=json.loads(Path('qa/i18n/review-manifest.json').read_text())
candidate_file=Path(sys.argv[1])
origins={r['source']:r['origins'] for r in json.loads(candidate_file.read_text())} if candidate_file.is_file() else {}
out=Path(sys.argv[2])
with out.open('w',encoding='utf8') as f:
 for name,digest in m['asset_hashes'].items():
  p=Path(name);raw=p.read_bytes()
  if hashlib.sha256(raw).hexdigest()!=digest:raise ValueError(f'Asset hash mismatch: {name}')
  text=raw.decode();data,_=json.JSONDecoder().raw_decode(text[text.index('push(...')+len('push(...'):])
  for es,en in data:
   h=hashlib.sha256((es+'\0'+en).encode()).hexdigest()
   record={'source':es,'target':en,'origins':origins.get(es,['catalogue/dynamic']), 'status':'reviewed-recovered' if m['reviewed'].get(es)==h else 'draft','flags':[]}
   f.write(json.dumps(record,ensure_ascii=False)+'\n')
print('Restored',out)
