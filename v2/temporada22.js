// Los partidos cerrados antes de la actualización conservan su reglamento.
// La nueva regla empieza en el siguiente asiento del diario de cierres.
let replayAt22=-1
const modern22=()=>!rebuilding||(pro().from22!=null&&replayAt22>=pro().from22)
const cents22=n=>Math.sign(n)*Math.round(Math.abs(n)*100+1e-8)/100
const gap22=(i,j)=>cents22(stats[j].o-stats[i].o)
const closeGap22=(i,j)=>modern22()?gap22(i,j):stats[j].o-stats[i].o
function impact22(i,j,goals,d,t,penaltyWin=false){
 const sign=Math.sign(goals),q=Math.abs(goals),tier=Math.min(3,Math.floor(Math.abs(d)/4)),weak=d>0,upset=goals*d>0
 const global=!goals?(weak?[0,.10,.25,.5]:[0,-.05,-.10,-.25])[tier]:upset?[0,.5,1,2][tier]*(weak?1:-.5):0
 let mood=!goals?(weak?[0,3,6,10]:[0,-2,-4,-7])[tier]:upset?(weak?[5,10,18,30]:[-5,-8,-15,-25])[tier]:5*sign
 mood+=sign*(2*level(i,j,t)+(q>=6?10:q===5?7:q===4?5:0))
 if(penaltyWin)mood+=5
 return [global,mood]
}
function updateClub22(i,j,f,a,d,t,penaltyWin=false,reduced=false){
 const [change,mood]=impact22(i,j,f-a,d,t,penaltyWin)
 const special=brave22(f,a,d)
 stats[i].m=50+.8*(stats[i].m-50)
 award(i,reduced?cents22(change/2):change,special==null?mood:special*5)
 if(reduced)forms12[i].push(f>a?'G':f===a?'E':'P')
 else streak(i,f-a,true)
}
function brave22(f,a,d){
 if(f>=a||d<=20)return null
 if(state.year23){
  const elite=d>30,margin=a-f
  if(margin<=2||margin===3&&f>0)return elite?2:1
  if(margin===3&&elite||margin===4&&f>0)return 0
  if(margin===4&&elite)return -1
  return null
 }
 if(a-f<=2)return 1
 if(d>30&&f>0&&a-f<=4)return 0
 if(f>0&&a-f<=3)return 1
 return null
}
function credit22(p,f,a,d,min,mark,role){
 if(d<=20||a<=f||a-f>2||min<45||mark<6.5)return
 const both=role==='MC'&&p.pos!=='MCD'
 const def=['POR','LD','LI','DFC','MCD'].includes(role)||role==='MC'&&p.pos==='MCD'
 const merit=both?(a<=2?.03:0)+(f>0?.02:0):def?(a<=2?.05:0):(f>0?.05:0)
 if(merit)p.merit22=Math.min(state.year23?1:.25,cents22((p.merit22||0)+merit*(state.year23?2:1)))
}
function date22(day){
 if(!day)return 'Pretemporada'
 const d=new Date(Date.UTC(2025,0,day))
 return String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')+(day>365?' (+'+Math.floor((day-1)/365)+' año)':'')
}
function nextDay22(late=false,x,y){
 const u=pro(),today=u.day22
 if(late&&today&&today%5===0&&!u.used22.includes(x)&&!u.used22.includes(y))return today
 const next=today+1
 return !late&&next%5===0?next+1:next
}
function rest22(){const d=pro().day22;return d&&d%5===0?d:d+5-d%5}
function advance22(t,d,games){
 if(state.year23){pro().dates22.push(state.year23.day);return}
 const u=pro(),late=!!lateKey,match=late?games[+lateKey.split('-')[2]]:[]
 const day=nextDay22(late,...match),elapsed=day-u.day22
 // Un día libre sin partido recupera 30 en lugar de 13.
 if(elapsed){
  const rest=elapsed===2
  for(const p of P())if(p.energy<100){
   const restedAfterMakeup=u.day22>0&&u.day22%5===0&&!u.used22.includes(p.i)
   p.energy=Math.min(100,p.energy+(rest?43:restedAfterMakeup?30:13))
  }
  u.clock22+=elapsed;u.day22=day;u.used22=[]
 }
 if(late)u.used22.push(...match)
 u.dates22.push(day)
}
function calendar22(){
 const u=pro(),d=rest22(),n=u.day22
 return '<article class="agenda22"><small>CALENDARIO · TEMPORADA '+season()+'</small><h2>'+date22(n)+' · '+(n?'Día '+n:'Antes del primer cierre')+'</h2><div class="days22">'+Array.from({length:5},(_,k)=>{
  const day=d-4+k,labels=allReports.filter((a,j)=>u.dates22[j]===day).map(a=>a.label.split(' · Recuperado')[0])
  return '<div class="'+(day===n?'current22 ': '')+(k===4?'rest22':'')+'"><b>'+date22(day)+'</b><small>'+(labels.length?labels.join(' · '):k===4?'Descanso':'Jornada')+'</small></div>'
 }).join('')+'</div><p>Próxima jornada · '+date22(nextDay22())+' · Descanso '+date22(d)+'. Cada cierre ocupa una fecha. Simular no avanza el día. Los aplazados de clubes distintos pueden compartir el descanso. Si los cerrás antes, ocupan el día siguiente.</p>'+
 (pending13.length&&view!==23?tag20('Recuperar aplazados · '+pending13.length,'go(23)','go'):'')+
 '<details><summary>Fechas disputadas · '+allReports.length+'</summary>'+allReports.map((a,n)=>'<p>'+date22(u.dates22[n])+' · '+a.label+'</p>').reverse().join('')+'</details></article>'
}
function init22(fresh){
 const u=pro()
 if(u.from22!=null){
  if(!Number.isInteger(u.from22)||u.from22<0||u.from22>journal.length||!u.staff22||u.clubs.some((c,i)=>!c.dt||!staff22[c.dt.k]||u.staff22.at[c.dt.k]!==i)||u.dates22.length!==journal.length||!Array.isArray(u.training22))throw Error('Faltan datos de temporada')
  return
 }
 u.from22=journal.length;u.clock22=0;u.day22=0;u.dates22=[];u.used22=[];u.training22=[]
 for(const entry of journal){
  const day=nextDay22(Array.isArray(entry));u.dates22.push(day);u.day22=day
 }
 u.clock22=u.day22
 u.grace22=season()===1&&u.j<32?Math.max(3,u.j+3):0
 if(u.grace22&&!fresh&&u.j>=27)u.grace22=29
 if(!fresh&&u.j>=29)u.grace22=0
 u.legacyCut22=!fresh&&season()===1&&u.j>=29&&u.j<32
 for(const p of P()){
  p.o=cents22(p.o);p.m=cents22(p.m)
  if(p.i>=0){p.window22=1;p.next22=season()+1}
 }
 // La corrección de Valoyes se aplica solo si todavía está libre.
 const v=P().find(p=>fichas[p.k][0]===226604),t=fifaIndex.get('112670')
 if(v&&v.i<0&&!u.deals.some(r=>r[2]===v.k)&&C(t).ids.length<33&&(u.grace22||C(t).ids.length<24))addFree22(v,t)
 const keep=eligiblePlayers28().filter(p=>!newFifa212(p.k)&&p.i<0&&p.pos==='POR').sort((a,b)=>a.o-b.o||a.k-b.k)
 const lone=ids.filter(i=>squad(i).filter(p=>p.pos==='POR').length===1)
 const fallback=[]
 for(const i of lone){
  const target=squad(i).find(p=>p.pos==='POR').o-5
  const p=keep.find(q=>q.i<0&&q.o===target)
  if(p)addFree22(p,i,true)
  else fallback.push(i)
 }
 for(const i of fallback){
  const p=keep.find(q=>q.i<0)
  if(p)addFree22(p,i,true)
 }
 for(const i of ids){
  const c=C(i)
  c.pins22={};c.sport22=sum(c.ledger.filter(r=>r[0]===season()&&r[5]==='deportivo').map(r=>r[3]))
  if(fresh||season()===1&&u.j===0&&!journal.length)c.cash=Math.max(c.cash,Math.ceil(teamValue(i)*15/100))
  if(u.grace22)reviewList22(i)
 }
 initStaff22()
 if(!fresh)for(const [year,j,k,,i] of u.deals){
  const p=P()[k]
  if(i>=0&&p?.i===i&&[1,2,3].includes(Math.floor(j/30)))p.window22=Math.floor(j/30)
 }
 if(u.legacyCut22)for(const i of ids)reviewList22(i)
 if(u.grace22){
  u.standings=ids.map(i=>group(div(i)).indexOf(i)+1)
  for(const c of u.clubs)c.before=c.ids.length
 }
}
function addFree22(p,i,keeper=false){
 const c=C(i)
 if(keeper&&c.ids.length>=24)c.extraKeeper22=p.k
 c.ids.push(p.k);p.i=i;p.years=1;p.idle=0;p.window22=1;p.next22=season()+1
}
function reset22(){
 const u=pro()
 u.from22=0;u.grace22=0;u.day22=0;u.dates22=[];u.used22=[]
 for(const c of u.clubs)c.sport22=0
}
// Asignación de máximo global a once puestos distintos. Una posición natural
// tiene prioridad y el orden de los índices solo resuelve empates.
function bestEleven22(i,personal=true){
 if(pro().v24)return asignar24(squad(i),true,personal?C(i).pins22||{}:{},'L')
 const rows=squad(i),pins=personal?C(i).pins22||{}:{},m=rows.length,n=11
 const u=Array(n+1).fill(0),v=Array(m+1).fill(0),pos=Array(m+1).fill(0),link=Array(m+1).fill(0)
 const costs=positions.map((r,z)=>rows.map(p=>(pins[z]===p.k?-10000:0)+(r==='POR'!==(p.pos==='POR')?5000:natural(p,r)?0:100+penalty(p,r))-p.o))
 for(let a=1;a<=n;a++){
  pos[0]=a
  const min=Array(m+1).fill(Infinity),seen=new Set()
  let j=0
  do{
   seen.add(j)
   const row=pos[j]
   let step=Infinity,k=0
   for(let b=1;b<=m;b++)if(!seen.has(b)){
    const value=costs[row-1][b-1]-u[row]-v[b]
    if(value<min[b]){min[b]=value;link[b]=j}
    if(min[b]<step){step=min[b];k=b}
   }
   for(let b=0;b<=m;b++)if(seen.has(b)){u[pos[b]]+=step;v[b]-=step}else min[b]-=step
   j=k
  }while(pos[j])
  do{const k=link[j];pos[j]=pos[k];j=k}while(j)
 }
 const xi=Array(n).fill(null)
 for(let j=1;j<=m;j++)if(pos[j])xi[pos[j]-1]=rows[j-1].k
 return xi
}
function pin22(i,n,v){
 const c=C(i)
 if(n<0)c.pins22={}
 else{
  for(const z in c.pins22)if(v!==''&&c.pins22[z]===+v)delete c.pins22[z]
  if(v==='')delete c.pins22[n];else c.pins22[n]=+v
 }
 change20()
}
function starters22(i,xi){
 const c=C(i)
 return '<details><summary>Editar el once principal</summary><p>Automático elige el mejor global por puesto tras cada cambio del plantel. Fijá titulares si querés darles prioridad. Al jugar se consideran también forma, disponibilidad y cansancio.</p><div class="xi20">'+positions.map((r,n)=>{
  const options=squad(i).filter(p=>(p.pos==='POR')===(n===0)).sort((a,b)=>b.o-a.o)
  return '<label>'+r+' <select onchange="pin22('+i+','+n+',this.value)">'+op20('','Auto · '+playerName(xi[n]),c.pins22[n]==null)+options.map(p=>op20(p.k,playerName(p.k)+' · '+p.pos+' '+p.o,c.pins22[n]===p.k)).join('')+'</select></label>'
 }).join('')+'</div>'+tag20('Recalcular todos los puestos','pin22('+i+',-1)')+'</details>'
}
function keepDetail22(key,x,y,t){
 const a=pro().details[key]
 if(!a)return true
 return a.every((side,n)=>{
  if(!side)return true
  const ok=k=>k==null||P()[k]?.i===(n?y:x)&&!P()[k].hurt&&!P()[k].ban[t]
  return side.xi.every(ok)&&side.events.every(e=>ok(e[1])&&ok(e[3]))
 })
}
function ready22(kind,d,games,scores){
 const t=kind==='L'&&dates[d].c>=0?'K':kind
 for(const key in scores){
  if(!scores[key]?.[2])continue
  const [x,y]=games[key]
  if(!keepDetail22(kind+'-'+d+'-'+key,x,y,t)){
   alert(nameOf(x)+' – '+nameOf(y)+' · Revisá el acta. Cambió la disponibilidad de un jugador desde que guardaste los datos.')
   return false
  }
 }
 return true
}
const excess22=i=>pro().v24?Math.max(0,C(i).ids.length-35):Math.max(0,C(i).ids.length-24-Number(C(i).ids.includes(C(i).extraKeeper22)))
const review22=(a,b)=>a.min-b.min||a.o-b.o||a.cap-b.cap||a.k-b.k
function reviewList22(i){
 const players=squad(i),xi=bestEleven22(i),extra=players.filter(p=>p.pos==='POR').sort((a,b)=>b.o-a.o).slice(2)
 const candidates=[...extra,...players.filter(p=>p.pos!=='POR'&&!xi.includes(p.k)).sort(review22),...players.filter(p=>p.pos!=='POR'&&xi.includes(p.k)).sort(review22)]
 for(const p of candidates.slice(0,Math.max(extra.length,2*excess22(i))))p.review22=true
}
function unpin22(i,k){
 const c=C(i)
 for(const n in c.pins22)if(c.pins22[n]===k)delete c.pins22[n]
 if(c.extraKeeper22===k)delete c.extraKeeper22
}
function trim22(i){
 const c=C(i),old=teamStrength(i)
 const order=(a,b)=>Number(b.renew===false)-Number(a.renew===false)||Number(a.renew===true)-Number(b.renew===true)||review22(a,b)
 let keepers=squad(i).filter(p=>p.pos==='POR').sort(order)
 while(keepers.length>2&&(keepers.length>3||c.ids.length>18))discard(keepers.shift())
 while(c.ids.length<18){
  const emergency=eligiblePlayers28().find(p=>p.i<0&&!p.moved&&p.pos!=='POR'&&!p.review22&&natural(p,need(i)))
  if(!emergency)break
  addFree22(emergency,i);emergency.moved=true
  pro().deals.push([season(),pro().j,emergency.k,-1,i,0])
 }
 const xi=bestEleven22(i)
 const spare=squad(i).filter(p=>p.pos!=='POR'&&p.renew!==true&&!p.moved).sort((a,b)=>Number(b.renew===false)-Number(a.renew===false)||Number(xi.includes(a.k))-Number(xi.includes(b.k))||order(a,b))
 for(const p of spare){
  if(c.ids.length<=18||!excess22(i)&&!(p.review22&&p.renew===false))break
  if(!eligible(i,p,null,true)&&!excess22(i))continue
  if(xi.includes(p.k)&&!squad(i).some(q=>q!==p&&q.pos===p.pos))continue
  discard(p)
 }
 for(const p of squad(i))if(p.review22){
  if(p.renew===true)renewContract22(p,p.yearsWanted22||1)
  delete p.renew;delete p.review22
 }
 if(c.ids.length<=24)delete c.extraKeeper22
 c.buy=c.swaps28=c.sell=0
 updateStrength(i,old)
}
function penalty22(){
 for(const i of ids){
  const n=excess22(i)
  if(!n)continue
  const fee=Math.round(Math.max(...squad(i).map(p=>p.v))*.05*n)
  money(i,-fee,'Multa · '+n+' excedente(s) · '+date22(pro().day22),pro().j,'multa')
 }
}
function renewContract22(p,y){
 if(pro().v283&&preLocked283(p))return false
 const bill=annualFee22(p.v,y)
 if(C(p.i).cash<bill&&y>1){if(p.yearsWanted22)note20(playerName(p.k)+' · Renovación reducida a un año por falta de saldo');y=1}
 if(pro().v210&&pledged210(p)&&((season()+y-1)*102+(p.window22||0)*30)<=pro().v210.loans[p.credit210].start+pro().v210.loans[p.credit210].term)return false
 money(p.i,-annualFee22(p.v,y),'Renovación · '+playerName(p.k)+' · '+y+' año(s)',pro().j,'contrato')
 if(pro().v26)headline26(p,"Contratos","renovó con "+nameOf(p.i)+" por "+y+" temporada(s)")
 p.years=y;p.next22=season()+1;delete p.yearsWanted22
 for(const o of pro().early)if(o.k===p.k&&o.status==='Pendiente')o.status='Vencida'
}
function expire22(win){
 for(const i of ids){
  const c=C(i),list=squad(i).filter(p=>p.window22===win&&p.next22<=season())
  if(!list.length)continue
  const old=teamStrength(i)
  c.renewing=true
  for(const p of list){
   if(pro().v283&&preExpire283(p))continue
   p.next22=season()+1
   if(--p.years>0)continue
   const renew=p.renew??(!p.request&&(pro().v283?satisfaction283(p)>=60||(satisfaction283(p)>=40&&(p.m>=35||p.min>1500)):p.m>=35||p.min>1500)&&c.cash>=annualFee22(p.v,1))
   if(renew||!eligible(i,p,null))renewContract22(p,p.yearsWanted22||randomInt(1,3))
   else discard(p,true)
   delete p.renew
  }
  delete c.renewing;updateStrength(i,old)
 }
}
const annualFee22=(v,years=1)=>Math.round(v*years*5/100)
function queueTraining22(k){
 const p=P()[k]
 if(!p||trainingQuote(p).blocked)return false
 pro().training22.push([p.k,p.i]);return true
}
function finish22(league=false,annualDay=false){
 if(rebuilding||state.year23&&!annualDay)return
 const u=pro()
 if(u.v26)processRelease26()
 const training=u.training22.splice(0)
 for(const [k,i] of training)if(P()[k]?.i!==i||!trainPlayer(k))note20('Entrenamiento cancelado · '+playerName(k)+' · revisar saldo, club o potencial')
 coachClose22()
 if(!lateKey&&!special()&&!u.legacyCut22&&(season()>1||u.j>Math.max(3,u.grace22))){
  for(const i of ids)if(excess22(i)){
   const old=teamStrength(i)
   for(const p of squad(i))if(p.cut22&&excess22(i)){
    delete p.cut22
    if(p.pos!=='POR'||squad(i).filter(a=>a.pos==='POR').length>2)discard(p)
   }
   updateStrength(i,old)
  }
  penalty22()
 }
}
function compress22(i){
 const c=C(i)
 const groups=new Map()
 for(const r of c.ledger){
  if(!groups.has(r[0]))groups.set(r[0],[])
  groups.get(r[0]).push(r)
 }
 const ledger=[]
 for(const [year,items] of groups){
  if(items[0][5]==='saldo'||year>season()){ledger.push(...items);continue}
  const closing=year===season()?c.cash:items.at(-1)[4]
  const rows=compactLedger22(year,items,closing)
  ledger.push(...rows)
 }
 c.ledger=ledger
}
function compactLedger22(year,items,closing){
 const opening=items[0][4]-items[0][3],types=new Map()
 for(const r of items){
  const type=r[5]||'otros',name=type+(r[3]<0?'-':'+')
  if(!types.has(name))types.set(name,{type,amount:0,count:0})
  const obj=types.get(name)
  obj.amount+=r[3];obj.count++
 }
 let balance=opening
 const rows=[[year,0,'Saldo de apertura',0,opening,'saldo']]
 for(const {type,amount,count} of types.values()){
  balance+=amount
  rows.push([year,102,(financeTypes[type]||'Otros')+(type==='pases'?(amount>0?' · ventas':' · compras'):'')+' · '+count+' movimientos',amount,balance,type,null,count])
 }
 if(balance!==closing)return items
 rows.push([year,102,'Saldo al cierre',0,balance,'saldo'])
 return rows
}
function released22(i){
 const a=pro().deals.filter(r=>r[4]===-1&&(releasedView22==='all'||(releasedView22==='fav'?fav(r[3]):r[3]===i))).reverse()
 releasePage22=clamp(releasePage22,0,Math.max(0,Math.ceil(a.length/50)-1))
 return '<article><h2>Liberados · '+a.length+'</h2><p>Historial de bajas sin club de destino. Abrí la ficha para consultar el contrato actual o presentar una oferta.</p><div class="bar"><select aria-label="Filtrar bajas" onchange="releasedView22=this.value;releasePage22=0;render()">'+[['club','Club seleccionado'],['fav','Mis favoritos'],['all','Todos los clubes']].map(([v,t])=>op20(v,t,v===releasedView22)).join('')+'</select>'+
 (releasePage22?tag20('←','releasePage22--;render()'):'')+' Página '+(releasePage22+1)+' de '+Math.max(1,Math.ceil(a.length/50))+(a.length>(releasePage22+1)*50?tag20('→','releasePage22++;render()'):'')+'</div></article>'+
 table('T|J|Jugador|Anterior|Actual|Pos.|Global',a.slice(releasePage22*50,releasePage22*50+50).map(([s,j,k,club])=>row20(s,j,who(k),place20(club),place20(P()[k].i),P()[k].pos,P()[k].o)).join(''))
}
let releasedView22='club',releasePage22=0
function interest22(p,detail=false){
 const bids=[...pro().offers,...pro().early].filter(o=>o.k===p.k&&o.from===p.i)
 if(!detail)return bids.length?'Oferta · '+bids.length:p.interest22?.length?'Interés · '+p.interest22.length:'—'
 return (bids.length?'<h3>Propuestas</h3>'+bids.map(o=>'<p>'+place20(o.to)+' · '+cash20(totalOf(o))+' · '+esc(o.status)+'</p>').join(''):'')+
 (p.interest22?.length?'<p>Interés · '+p.interest22.map(place20).join(', ')+'</p>':'')
}
function rules22(){
 return '<details><summary>Global y ánimo en los cuatro torneos</summary><p>En cada par figura primero el equipo de menor global. Si gana el fuerte, su ánimo sube 5 y el del rival baja 5. El global no cambia por ese resultado.</p>'+
 table('Diferencia|Sorpresa · Global|Ánimo|Empate · Global|Ánimo',[['Menos de 4','0 / 0','+5 / −5','0 / 0','0 / 0'],['4 a menos de 8','+0,50 / −0,25','+10 / −8','+0,10 / −0,05','+3 / −2'],['8 a menos de 12','+1 / −0,50','+18 / −15','+0,25 / −0,10','+6 / −4'],['Desde 12','+2 / −1','+30 / −25','+0,50 / −0,25','+10 / −7']].map(r=>row20(...r)).join(''))+
 '<p>Contra un rival más de 20 puntos superior, perder por uno o dos cuenta como victoria para el ánimo. Si marcás y perdés por tres, también. Ante más de 30 puntos, marcar y perder por tres o cuatro cuenta como empate para el ánimo. La tabla y las rachas respetan el resultado.</p><p>Con una brecha mayor de 20 y derrota por uno o dos, recibir hasta dos goles premia a la defensa y marcar premia al ataque. Mínimo 45 minutos y nota 6,5. Se acredita hasta 0,05 por encuentro y 0,25 por apertura de mercado.</p><p>Un suplente disponible pierde 1 de ánimo, o 2 desde su tercer partido sin jugar. Para el arquero se aplica el 20 %. Piso de 30 por inactividad. Una lesión o sanción pausa el descuento.</p></details>'
}
function roster22(i){
 if(pro().v24)return prioridades24(i)
 const c=C(i),n=excess22(i),specialist=c.ids.includes(c.extraKeeper22)
 const count=squad(i).filter(p=>p.review22).length
 if(!special()&&!n&&!specialist&&!pro().legacyCut22)return ''
 const fee=n?Math.round(.05*n*Math.max(...squad(i).map(p=>p.v))):0
 return '<article><small>PLANTEL · '+c.ids.length+' / '+(specialist?25:24)+'</small>'+
 (pro().legacyCut22?'<p>El ajuste en curso se completará al cierre de J32.</p>':'')+
 (specialist?'<p>Segundo arquero asignado con cupo excepcional · '+who(c.extraKeeper22)+'</p>':'')+
 (special()?'<p>Ajuste inicial hasta el cierre de J'+pro().grace22+'. Podés superar las tres incorporaciones para completar 24. Revisá '+count+' contratos en la columna Contrato. En automático salen primero los arqueros sobrantes y los menos utilizados.</p>':'')+
 (n?'<p class="loss">'+n+' excedente(s) · '+cash20(fee)+' por cierre después del ajuste.</p>':'')+
 (n&&!special()&&!pro().legacyCut22?'<p>Marcá jugadores para liberar al próximo cierre.</p>'+squad(i).filter(p=>p.pos!=='POR'||squad(i).filter(q=>q.pos==='POR').length>2).map(p=>tag20((p.cut22?'✓ ':'')+esc(playerName(p.k)),'P()['+p.k+'].cut22=!P()['+p.k+'].cut22;change20()',p.cut22?'on':'')).join(''):'')+'</article>'
}
