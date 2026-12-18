"""Prueba puntual del catálogo. No guarda ni publica las imágenes."""
import collections, csv, hashlib, io, re, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import requests
with open('Escudos.csv',encoding='utf-8-sig') as f:
 rows=list(csv.DictReader(f,delimiter=';'))
assert len(rows)==651
for key in ('ID_FIFA','ID_FM'):
 assert len(set(r[key] for r in rows))==651
links=[(r['ID_FM'],r['URL']) for r in rows if r['URL']]
assert all(re.fullmatch(r'https://i\.postimg\.cc/[a-zA-Z0-9]+/'+id+r'\.png',url) for id,url in links)
if len(sys.argv)>1:links=[pair for pair in links if pair[0] in sys.argv[1:]]
def check(item):
 id,url=item
 try:
  with requests.get(url,timeout=8,allow_redirects=False,stream=True) as req:
   if req.status_code!=200:return id,'HTTP'+str(req.status_code),''
   data=req.raw.read(4000000,decode_content=True)
  im=Image.open(io.BytesIO(data))
  if max(im.size)>4096:return id,'grande',''
  im.load()
  return id,f'{im.format}-{im.width}x{im.height}',hashlib.sha256(data).hexdigest()
 except Exception as exc:return id,type(exc).__name__,''
with ThreadPoolExecutor(5) as pool:
 result=list(pool.map(check,links))
print('RESUMEN',len(result),dict(collections.Counter(k for i,k,h in result)))
print('REVISAR',[(i,k) for i,k,h in result if k!='PNG-512x512'][:45])
groups=collections.defaultdict(list)
for i,k,h in result:
 if h:groups[h].append(i)
print('IDENTICOS',[v for v in groups.values() if len(v)>1][:50])
