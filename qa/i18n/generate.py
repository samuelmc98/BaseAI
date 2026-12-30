"""Generate draft translations offline. A draft translation never counts as reviewed.
Usage: python qa/i18n/generate.py CANDIDATES MODEL_DIR CHECKPOINT_JSONL
Model: Helsinki-NLP opus-mt-es-en, converted to CTranslate2 int8.
Dependencies: ctranslate2==4.9.5, sentencepiece==0.2.3.
"""
import json,re,sys,time,collections
from pathlib import Path
import ctranslate2,sentencepiece as spm
source,model,out=map(Path,sys.argv[1:4])
rows=json.loads(source.read_text())
done={}
if out.exists():
 for line in out.read_text().splitlines():
  try:r=json.loads(line);done[r['source']]=r
  except json.JSONDecodeError:pass
model_dir=str(model)
s=spm.SentencePieceProcessor(model_file=str(model/'source.spm'))
t=spm.SentencePieceProcessor(model_file=str(model/'target.spm'))
translator=ctranslate2.Translator(model_dir,device='cpu',compute_type='int8',inter_threads=2,intra_threads=3)
marker=re.compile(r'⟦(\d+)⟧')
def encode(txt):
 # Encode explicit source EOS; otherwise the converted model may endlessly repeat.
 return s.encode(marker.sub(lambda m:f'746201{int(m[1]):02}901',txt),out_type=str)+['</s>']
def decode(r):
 return marker.sub(lambda m:m[0],re.sub(r'746201(\d\d)901',lambda m:'⟦'+str(int(m[1]))+'⟧',t.decode(r.hypotheses[0]))).strip()
def digits(x):return collections.Counter(re.findall(r'(?<!\w)\d+(?:[.,]\d+)?',marker.sub('',x)))
def flags(a,b):
 f=[]
 if not b.strip():f.append('empty')
 if len(a)>12 and len(b)>max(len(a)*2.6,100):f.append('possible repetition')
 if collections.Counter(marker.findall(a))!=collections.Counter(marker.findall(b)):f.append('placeholder mismatch')
 if digits(a)!=digits(b):f.append('number mismatch')
 if re.search(r'[¿¡]',b):f.append('untranslated punctuation')
 if re.search(r'\b(?:la prueba|el usuario|los datos|las pruebas|el resultado|de la prueba)\b',b,re.I):f.append('Spanish residue')
 if a==b and re.search(r'[áéíóúñ¿¡]',a,re.I):f.append('unchanged Spanish')
 if '\ufffd' in b or '<unk>' in b:f.append('unknown token')
 return f
pending=[]
with out.open('a',encoding='utf8') as file:
 for row in rows:
  if row['source'] in done:continue
  if row.get('reviewed') is not None:
   r={'source':row['source'],'target':row['reviewed'],'origins':row['origins'],'status':'reviewed-it016','flags':[]};file.write(json.dumps(r,ensure_ascii=False)+'\n');done[r['source']]=r
  else:pending.append(row)
 file.flush()
 pending.sort(key=lambda r:len(encode(r['source'])))
 start=time.monotonic()
 for ix in range(0,len(pending),128):
  chunk=pending[ix:ix+128]
  encoded=[encode(r['source']) for r in chunk]
  results=translator.translate_batch(encoded,beam_size=1,max_batch_size=64,max_decoding_length=min(512,max(80,2*max(map(len,encoded)))))
  for row,result in zip(chunk,results):
   a=row['source'];b=decode(result);r={'source':a,'target':b,'origins':row['origins'],'status':'draft','flags':flags(a,b)}
   file.write(json.dumps(r,ensure_ascii=False)+'\n');done[a]=r
  file.flush()
  print(f'{len(done)}/{len(rows)} keys; {time.monotonic()-start:.1f}s; {sum(bool(v["flags"]) for v in done.values())} flagged',flush=True)
