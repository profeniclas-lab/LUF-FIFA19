# Auditoría de solo lectura. No genera ni modifica tablas de FIFA.
import argparse,csv,json,pathlib,collections,datetime,math,hashlib,io,zipfile
parser=argparse.ArgumentParser(description='Verificar el delta FIFA 19 Fase 2.1 de LUF.')
parser.add_argument('source',type=pathlib.Path,help='ZIP FIFA19_FC26_Fase2.1')
parser.add_argument('--expected',type=pathlib.Path,help='JSON opcional para la prueba privada')
args=parser.parse_args()
v=pathlib.Path(__file__).resolve().parent
z=zipfile.ZipFile(args.source)

f=json.loads((v/'base.js').read_text().split('fichas=',1)[1]); old={r[0]:r for r in f[:24338]}; oldex={r[0]:r for r in f[24338:]}
def t(name,enc='utf-16'):
 with z.open(name) as raw,io.TextIOWrapper(raw,encoding=enc,newline='') as c:return list(csv.DictReader(c,delimiter='\t'))
m={int(r['playerid_anterior']):r for r in t('AUDITORIA/01_Migracion_LUF_FIFA19.tsv','utf-8-sig')}
audit={int(r['playerid']):r for r in t('AUDITORIA/02_Altas_agentes_libres.tsv','utf-8-sig')}
players={int(r['playerid']):r for r in t('IMPORTAR/players.txt') if r['playerid'].strip() and int(r['playerid'])>0}
edit={int(r['playerid']):r for r in t('IMPORTAR/editedplayernames.txt') if r['playerid'].strip() and int(r['playerid'])>0}
links=collections.defaultdict(set)
for r in t('IMPORTAR/teamplayerlinks.txt'):
 if r['playerid'].strip() and r['teamid'].strip():links[int(r['playerid'])].add(int(r['teamid']))
assert len(m)==283
delta=[]
for k,r in enumerate(f[:24338]):
 if r[0] in m:
  a=m[r[0]];assert r[1]==a['nombre_anterior'];i=int(a['playerid_nuevo']);assert i in players and players[i]['gender']=='0';delta.append([k,r[0],i,a['nombre_nuevo']])
updated={int(m[i]['playerid_nuevo']) if i in m else i for i in old}
assert len(updated)==24338 and updated<=players.keys()
eligible={i for i,r in players.items() if r['gender']=='0'}-{i for i,r in oldex.items() if r[8]=='especial' and i in players and i not in updated and i not in edit}
new=eligible-updated
assert len(new)==996 and audit.keys()<=new and not new&oldex.keys()
nats=collections.defaultdict(collections.Counter)
for i,o in old.items():
 if i not in m:nats[players[i]['nationality']][o[6]]+=1
nat={n:c.most_common()[0][0] for n,c in nats.items() if len(c)==1}
nat['179']='Pakistán' # Abdullah Iqbal; club official announcement verifies selection, 2024-08-08
roles={'0':'POR','3':'LD','5':'DFC','7':'LI','10':'MC','12':'MD','14':'MC','16':'MI','18':'MCO','23':'MD','25':'DC','27':'MI'}
add=[]
for i in sorted(new):
 r=players[i];a=audit.get(i);e=edit.get(i)
 assert links[i]=={111592} and r['gender']=='0'
 name=a['nombre'] if a else e['commonname'] or (' '.join([e['firstname'],e['surname']])).strip()
 o=int(r['overallrating']);cap=int(r['potential']);assert cap>=o
 pos=roles[r['preferredposition1']];country=nat[r['nationality']]
 # 901 additions use birth dates shifted five years by the FIFA19 conversion.
 # Earlier 95 additions carry real dates; use the same 2025-06-30 reference as the LUF base.
 date=datetime.date(2020 if a else 2025,6,30); b=datetime.date(1582,10,14)+datetime.timedelta(days=int(r['birthdate']))
 age=date.year-b.year-((date.month,date.day)<(b.month,b.day))
 price=max(1,math.floor(120*2**((o-65)/3.8)*max(.1,1-.09*max(0,age-27))*(1+.04*min(15,cap-o) if age<=24 else 1)*(.8 if pos=='POR' else 1)+.5))*10000
 assert name.strip() and age>=15 and 1<=o<=99 and 1<=cap<=99
 add.append([i,name,o,-1,pos,age,country,price,'libre',cap])
assert len({r[0] for r in add})==996
print('age',min(x[5] for x in add),max(x[5] for x in add),'ovr',min(x[2] for x in add),max(x[2] for x in add),'cap',min(x[-1] for x in add),max(x[-1] for x in add),'nations',len({x[6] for x in add}))
assert len(eligible)==25334 and len(set(players)-eligible)==324
print('Activos:',len(eligible),'excluidos:',len(set(players)-eligible))
source_sha=hashlib.sha256(args.source.read_bytes()).hexdigest()
data='// Delta derivado de FIFA19_FC26_Fase2.1.zip (SHA-256 '+source_sha+').\n// No contiene datos de partidas. Sustituciones: [índice, ID anterior, ID FIFA definitivo, nombre].\nconst replacements212=[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in delta)+'\n]\n// Altas: ficha LUF seguida de potencial FIFA. Todos libres.\nconst additions212=[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in add)+'\n]\n'
assert data in (v/'motor.js').read_text(), 'Delta publicado distinto del derivado'
if args.expected:args.expected.write_text(json.dumps({'replacements':delta,'additions':add,'eligibleIds':sorted(eligible),'sourceSha':source_sha},ensure_ascii=False),encoding='utf-8')
print('OK: delta idéntico, 283 sustituciones; 996 altas, IDs, nacionalidades, roles, 901 + 95, y SHA-256.')
