"""Extract and normalize text candidates from HTML and JS syntax; no runtime network."""
import html,json,re,subprocess,sys
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
ROOT=Path.cwd()
rows=json.loads(subprocess.check_output(['node','qa/i18n/extract.cjs']))
entries=defaultdict(set)
MARK=re.compile(r'⟦(\d+)⟧')
def normalize(s):return re.sub(r'\s+',' ',html.unescape(s)).strip()
def candidate(s):
 if not s or len(s)>4000 or not re.search(r'[a-záéíóúñüA-ZÁÉÍÓÚÑÜ]',s):return False
 if re.match(r'^(https?://|mailto:|data:|[.#][\w-]+(?:\W|$)|\[data-|[a-z_-]+/[a-z_-]+\b)',s):return False
 if re.fullmatch(r'[\w.-]+\.(?:js|json|html|py|css|md|png|jpg|webp|svg|txt)',s):return False
 if len(s)<2 or re.fullmatch(r'[\w-]+(?:[:.]\w+)+',s):return False
 if re.fullmatch(r'[A-Z0-9_]{1,6}',s):return False
 if re.match(r'^(?:function\s|(?:const|let|var)\s+\w+\s*=|return\s|async\s+function|document\.|window\.|BaseIA\.|\{|\[)\s*',s) and not re.search(r'[áéíóúñ¿¡]',s):return False
 if re.fullmatch(r'[-_a-z0-9]+',s) and ('-' in s or '_' in s or len(s)<=2):return False
 if re.match(r'^\w*\(.*\)$',s) and not re.search(r'\s',s):return False
 if re.match(r'^⟦\d+⟧$',s):return False
 return True
def emit(s,origin):
 s=normalize(s)
 if candidate(s):entries[s].add(origin)
class VisibleParser(HTMLParser):
 def __init__(self,origin):super().__init__(convert_charrefs=True);self.origin=origin;self.exclude=[]
 def handle_starttag(self,tag,attrs):
  if tag in ('script','style','pre','code','svg','textarea','noscript'):self.exclude.append(tag)
  if not self.exclude:
   for key,val in attrs:
    if key in ['aria-label','title','placeholder','alt'] and val:emit(val,self.origin)
 def handle_endtag(self,tag):
  if self.exclude and tag==self.exclude[-1]:self.exclude.pop()
 def handle_data(self,data):
  if not self.exclude:emit(data,self.origin)
for r in rows:
 s=r['text'];origin=f"{r['file']}:{r['line']}"
 if re.search(r'</?[A-Za-z][\w-]*(?:\s|/?>)',s):
  p=VisibleParser(origin);p.feed(s)
 else:emit(s,origin)
for path in [Path('index.html'),*Path('labs').glob('*.html'),*Path('legal').glob('*.html')]:
 p=VisibleParser(str(path));p.feed(path.read_text())
# Explicit sources that are already reviewed in IT-016 do not need machine inference.
reviewed=json.loads(subprocess.check_output(['node','-e',"""global.window=global;require('./js/data/i18n-en.js');let s='';process.stdin.on('data',x=>s+=x);process.stdin.on('end',()=>{let e=JSON.parse(s);console.log(JSON.stringify(Object.fromEntries(e.map(k=>[k,BaseIA.English.find(k)]).filter(x=>x[1]!==null))));})"""],input=json.dumps(list(entries)),text=True))
result=[{'source':k,'origins':sorted(v),'reviewed':reviewed.get(k)} for k,v in sorted(entries.items())]
out=Path(sys.argv[1]);out.write_text(json.dumps(result,ensure_ascii=False,indent=2))
print(f'{len(result)} candidate keys, {sum(x["reviewed"] is not None for x in result)} reviewed, {sum(bool(MARK.search(x["source"])) for x in result)} templates, {sum(len(x["source"].split()) for x in result)} words',flush=True)
