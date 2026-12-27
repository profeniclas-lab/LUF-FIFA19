// LUF 2.0. Los índices históricos siguen vinculados al mismo ID FIFA.
const seedOrder=ids.slice().sort((a,b)=>catalogo[a][4]-catalogo[b][4])
for(const i of ids){
 const [name,o,b,country,k,fid]=catalogo[i]
 if(teams[i][3]!==fid)throw Error('ID de club incorrecto')
 teams[i][0]=name;teams[i][1]=o;teams[i][4]=country
}
pages.push('Planteles','Central de mercado','Finanzas','Jugadores','Informes técnicos','Estadísticas de jugadores','Objetivos y comparador','Entrenadores','Liberados')
pages[40]='Rendimiento de clubes';pages[41]='Buscar intercambios';pages[42]='Sincronización FIFA 19'
let rebuilding=false
const pro=()=>state.pro,P=()=>pro().players,C=i=>pro().clubs[i],squad=i=>C(i).ids.map(j=>P()[j])
// The historical indices of the eligible prefix never change.
const fifaCompatible28=k=>['club','libre'].includes(fichas[k]?.[8])
const activeCount28=fichas.findIndex((_,k)=>!fifaCompatible28(k))
if(activeCount28<0||fichas.slice(activeCount28).some((_,n)=>fifaCompatible28(activeCount28+n)))throw Error('Catálogo FIFA incompatible')
const eligiblePlayers28=()=>P().filter(p=>fifaCompatible28(p.k))
// El seguimiento manual permanece independiente de la pertenencia al plantel.
const autoTrack27=(p,other=-1)=>!!pro().mis24?.some(i=>i===p.i||i===other)
const tracked27=(p,other=-1)=>autoTrack27(p,other)||pro().tracked.includes(p.k)
const randomInt=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[randomInt(0,a.length-1)]
const sum=a=>a.reduce((t,x)=>t+x,0),avg=a=>sum(a)/(a.length||1),dec=x=>cents22(x)
const basePay=d=>Math.round(200000/.9**(13-d)),cupPay=c=>200000*(c+1)
const opening=j=>[30,60,90].includes(j),windowOpen=()=>!!pro()&&(pro().closing22||special()||pro().j>=30&&pro().j<=93&&pro().j%30<4),marketDay=()=>special()?pro().j-pro().grace22+4+(pro().v24?1:0):pro().j%30+1
const positions=['POR','LD','LI','DFC','DFC','MC','MC','MCO','MD','MI','DC']
const options20={POR:['POR'],LD:['LD','LI','DFC','MCD MC'],LI:['LI','LD','DFC','MCD MC'],DFC:['DFC','MC','LD LI'],MC:['MC MCD','MCO','MD MI','DFC'],MCO:['MCO','MC','DC','MD MI','ED EI'],MD:['MD ED MCO','MI EI','MC','DC'],MI:['MI EI MCO','MD ED','MC','DC'],DC:['DC','EI ED','MCO']}
const attack={POR:0,DFC:.05,LD:.25,LI:.25,MCD:.2,MC:.5,MCO:.8,ED:.85,MD:.85,MI:.85,EI:.85,DC:.95}
const natural=(p,r)=>pro()?.v24?p.pos===r||p.extra.includes(r):options20[r][0].split(' ').includes(p.pos)||p.extra.includes(r)
function emptySeason(){return {min:0,g:0,a:0,apps:0,y:0,r:0,marks:0,giant:0,cs:0,splits:{}}}
function initializePro(legacy=false){
 const clubs=ids.map(i=>({ids:[],cash:catalogo[i][2],ledger:[],base:teams[i][1],buy:0,swaps28:0,sell:0,games:0,gf:0,ga:0,big:0,stage:0,auto:true,accept:true}))
 const players=(legacy?fichas:fichas.slice(0,activeCount28)).map(([id,n,o,i,pos,age,nat,v],k)=>{
  if(i>=0)clubs[i].ids.push(k)
  const cap=o<65?randomInt(73,79)+(age<=23?5:0):Math.min(99,o+randomInt(10,20))
  return {k,i,o,pos,age,v,cap,extra:[],learn:{},years:i<0?0:randomInt(1,3),m:50,energy:100,hurt:0,ban:{},yellow:{},last:[],peak:0,idle:0,change:0,period:[0,0,0,0],...emptySeason()}
 })
 state.pro={format:2,j:0,statCoverage:{prior:0,mixed:false},players,clubs,mis24:[],details:{},frozen:{},adjust:{},news:[],deals:[],tracked:[],offers:[],logs:[],archives:[]}
 ensureVenues(pro())
 upgradeRecord()
 init22(true)
}
function validatePro(p){
 ensureVenues(p)
 if(!Array.isArray(p.offers)||p.offers.some(o=>!["Pendiente","Vencida","Rechazada","Aceptada"].includes(o.status))||!p.details||!p.frozen||!p.adjust)throw Error("Guardado incompleto")
 if(p.format!==2||![activeCount28,fichas.length].includes(p.players.length)||p.clubs.length!==651||!Number.isInteger(p.j)||p.j<0||p.j>102)throw Error('Base incompatible')
 const seen=new Set()
 p.clubs.forEach((c,i)=>{
  validateInvestment(c,p.stadiums[teams[i][3]])
  if(c.ids.length<18||c.ids.length>(p.v24?35:c.ids.includes(c.extraKeeper22)?34:33)||!Number.isFinite(c.cash))throw Error('Plantel')
  for(const k of c.ids){if(seen.has(k)||p.players[k].i!==i)throw Error('Vínculo');seen.add(k)}
 })
 p.players.forEach((x,k)=>{
  if([x.ideal,x.idealWindow,x.idealPremium,x.lastWindow].some(n=>n!=null&&(!Number.isSafeInteger(n)||n<0))||
     x.priceIndex!=null&&(!Number.isFinite(x.priceIndex)||x.priceIndex<=0)||
     x.honours!=null&&(!Array.isArray(x.honours)||x.honours.some(row=>!Array.isArray(row)||!Number.isInteger(row[0])||!/^(L([1-9]|1[0-3])|F|C|A|K)-[0-9]+$/.test(row[1])||!teams[row[2]])))throw Error('Historial individual inválido')
  if(x.k!==k||x.pos!==(p.v24?normal24(fichas[k][4]):fichas[k][4])||x.i!==-1&&!seen.has(k)||!Number.isFinite(x.o)||x.o<1||x.o>99||x.extra.some(r=>!positions.includes(r)))throw Error('Jugador')})
}
function note20(s){pro().news.unshift('T'+season()+' · J'+pro().j+' · '+s);pro().news.length=Math.min(150,pro().news.length)}
function money(i,amount,label,j=pro().j,type="otros",gate=null){
 if(!amount)return
 const c=C(i);amount=Math.sign(amount)*Math.round(Math.abs(amount));c.cash+=amount;c.ledger.push(state.year23?[season(),j,label,amount,c.cash,type,gate,null,state.year23.day]:[season(),j,label,amount,c.cash,type,...(gate?[gate]:[])])
}
const fitEnergy23=p=>state.year23&&!closing23&&state.year23.phase!==3?Math.min(100,p.energy+(pro().v24&&!yr().ready&&plan23[yr().day]?.kind!=='N'?12:recharge23(p))):p.energy
const fitScore=p=>p.o*.45+25*(p.last.length?avg(p.last):6.5)/10+.15*p.m+.05*fitEnergy23(p)
function lineup(i,t,ideal=false){
 if(ideal)return bestEleven22(i,false)
 const list=squad(i).filter(p=>ideal||(!p.hurt&&!p.ban[t]))
 if(pro().v24)return asignar24(list,false,C(i).pins22||{},t,prioridad24(i,t))
 const slots=Array(11).fill(null)
 for(const [n,k] of Object.entries(C(i).pins22||{})){
  const j=list.findIndex(p=>p.k===k&&fitEnergy23(p)>=55)
  if(j>=0)slots[n]=list.splice(j,1)[0].k
 }
 // Cubrir primero puestos naturales, después recurrir a los suplentes.
 for(let step=0;step<=5;step++)for(const n of [0,1,2,3,4,5,6,10,7,8,9]){
  if(slots[n]!==null)continue
  let best=-1,value=-Infinity,r=positions[n]
  for(let z=0;z<list.length;z++){
   let p=list[z]
   if((p.pos==='POR')!==(n===0)&&!(n===0&&step===5))continue
   if(step===0?!natural(p,r):step<5&&!options20[r][step]?.split(' ').includes(p.pos))continue
   let score=fitScore(p)-Math.max(0,70-fitEnergy23(p))*.40
   if(score>value){best=z;value=score}
  }
  if(best>=0)slots[n]=list.splice(best,1)[0].k
 }
 return slots
}
const penalty=(p,r)=>pro().v24?p.o-posicion24(p,r):natural(p,r)?0:[6,4,2][Math.min(2,Math.floor((p.learn[r]?.[0]||0)/270))]
function fitness(i,kind,c){
 const t=kind==='L'&&c>=0?'K':kind
 if(pro().v24)return fitness24(i,t)+(pro().v283?cohesionBoost283(cohesion283(i)):0)
 return clamp(sum(lineup(i,t).map((k,n)=>{
  if(k===null)return -15
  const p=P()[k]
  return (p.m-50)*.06-(100-fitEnergy23(p))*.04-penalty(p,positions[n])+(p.last.length?avg(p.last)-6.5:0)
 }))/11,-6,4)
}
function teamValue(i){return sum(squad(i).map(p=>p.v))}
function teamStrength(i){
 const xi=lineup(i,'L',true),rest=squad(i).filter(p=>!xi.includes(p.k)).map(p=>p.o).sort((a,b)=>b-a)
 const bench=avg(rest.slice(0,7))
 return .75*avg(xi.map((k,n)=>k!=null&&pro().v24?posicion24(P()[k],positions[n]):P()[k]?.o||0))+.2*bench+.05*(avg(rest.slice(7))||bench)
}
function roundBegin(kind,d,games,scores){
 const cup=kind==='L'?dates[d].c:-1,t=cup>=0?'K':kind
 advance22(t,d,games)
 const batches=beginSelections(t,d,games,scores)
 const ranks=Array.from({length:13},(_,i)=>rank(i+1)),book=valueSnapshot()
 games.forEach(([x,y],k)=>{
  const key=kind+'-'+d+'-'+k,r=scores[k]
  if(lateKey&&lateKey!==key)return
  if(!r){pro().frozen[key]=[{},{}];return}
  const gate=gateFor(x,y,t,d,ranks)
  const frozen=pro().frozen[key],detail=r[2]?pro().details[key]:null
  for(const [n,i,j] of [[0,x,y],[1,y,x]]){
   const f=r[n],a=r[1-n],diff=gap22(i,j),c=C(i)
   const win=f>a||f===a&&r[3]===i
   const date=t==='L'&&!lateKey?dates[d].j:pro().j
   if(pro().v24){
    if(pro().v26)debtStart26(i,n,f,a,diff,date)
    else{c.ayuda24=Math.max(c.ayuda24||0,ayuda24(f,a,diff,n));c.base25=(c.base25||0)+contract(i,book).expense+Math.round(coachValue22(c.dt.k)*.005)}
    sorpresa25(i,j,t,f,a,win)
   }
   payMatch(i,n,j,t,d,date,book,gate,frozen?.[0]?.charged)
   if(t==='K'){
    if(win){money(i,cupPay(cup),labels[cup]+' · Copa',date,'premio');cupSponsor(i,cup,book.world,date);c.stage=cup+1}
   }else{
    const base=basePay(div(i))*(t==='F'||t==='A'||t==='C'?.5:1)
    const factor=f>a?(n?1.4:1)+(ranks[div(j)-1].indexOf(j)<4?.75:0)+(diff>=12?2:diff>=8?1:diff>=4?.5:0)+(f-a>=4?.3:0)+(level(i,j,state.days.length)?.5:0):f===a&&n?.4:0
    money(i,base*factor,({L:'Liga',C:'Campeones',F:'Favoritos',A:'Alternativa'})[t]+' · '+nameOf(j)+' '+f+'–'+a,date,'premio')
   }
   if(state.year23)challengeGame23(i,t,f,a,diff,win)
    if(t==='L'){c.games++;c.gf+=f;c.ga+=a}
   if(diff>=4&&f>=a)c.big+=f>a?1:.5
   surprise22(i,j,diff,f,a,date,contract(i,book).expense)
   money(i,-Math.round(coachValue22(c.dt.k)*.005),'DT · '+coachName22(c.dt.k),date,'tecnicos')
   if(pro().v283){
    if(t==='L')c.lastLeagueDT283=c.dt.k
    if(t==='C')c.lastCrownDT283=c.dt.k
    if(t==='K'&&cup===9)coachAward283(i,win?3:1.5,win?'Campeón Copa Universal':'Subcampeón Copa Universal')
    if(t==='F'&&d>=cupFav.length&&games.length===1)coachAward283(i,win?1:.5,win?'Campeón Favoritos':'Subcampeón Favoritos')
   }
   coachGame22(i,j,f-a,diff,state.days.length,t)
   const rows=playTeam(i,t,f,a,diff,null,detail?.[n],key,n,!r[2])
   registerSide(i,j,key,n,r,rows)
   recordPerformance(batches.get(dayKey(t,d,i)),t,i,j,rows,a,diff)
   if(pro().v26){
    for(const [k,min,mark,g,ass,y,r,hurt,slot] of rows)awardRow26(eventScope(t,i),k,slot,min,mark,diff,t==='K'?2+cup/9:level(i,j,state.days.length)?2:1,win?1:f===a?.5:0,i)
    debtEnd26(i)
   }
  }
  delete pro().frozen[key]
  if(pro().v26){delete pro().v26.original[key]}
 })
 finishSelections(batches,t,d)
}
// Fase 2.2: una sola escala de evaluación para clubes y selecciones.
const resultRating2722=(f,a)=>f-a>=4?1:f>a?.5:a-f>=4?-1:a>f?-.5:0
const meritThresholds2722=[7,10,20,30,40]
const meritRating2722=(f,a,diff)=>{
 const tier=meritThresholds2722.findLastIndex(x=>Math.abs(diff)>=x)
 if(tier<0)return 0
 if(diff>0)return f>a?[.5,1,1.5,2,2.5][tier]:f===a?[.25,.5,1.25,1.75,2.25][tier]:a-f<=3?[.1,.25,1,1.25,1.5][tier]:0
 return f>a?0:f===a?[-.25,-.5,-.75,-1,-1.25][tier]:[-.5,-.75,-1,-1.5,-2][tier]
}
const collectiveRating2722=(f,a,pos)=>{
 const w=attack[pos]
 return (1-w)*(a===0?1:-.32*a)+w*(f===0?-.65:.16*f)
}
const floorRating2722=(f,a,diff,min)=>min<45?0:f-a>=4?7:f>a?6.7:diff>=20?(f===a?7:a-f<=3?6.7:0):0
function rating2722({f,a,diff,min,pos,lost=0,g=0,ass=0,y=0,r=0,duels=0,saves=0},noise=Math.random()*.8-.4){
 const collective=6.6+Math.min(1,min/60)*(resultRating2722(f,a)+meritRating2722(f,a,diff)+collectiveRating2722(f,a,pos))+noise
 const positive=g*1.5+ass*.75+Math.min(3,(duels+saves)*.75)
 // El piso corrige el subtotal colectivo, no borra los actos individuales.
 const floor=floorRating2722(f,a,diff,min)
 const total=(floor?Math.max(collective,floor):collective)+positive-y*.22-r*1.5-Math.max(0,lost)/30
 return clamp(Math.round(total*10)/10,1,10)
}
// Acciones destacadas (no el total de intervenciones): tres oportunidades
// independientes, ponderadas por minutos, puesto y presión del rival.
function highlights2722(pos,min,f,a,diff,manual,simulate=true){
 if(manual)return manual.slice()
 if(!simulate||min<=0||pos==='DC')return [0,0]
 const pressure=clamp(1+diff/60+(a-f)*.04,.65,1.55)
 const rate=pos==='POR'?.24:attack[pos]<=.25?.16:attack[pos]<=.5?.10:.055
 let n=0
 for(let j=0;j<3;j++)if(Math.random()<rate*pressure*Math.min(1,min/90))n++
 return pos==='POR'?[0,n]:[n,0]
}
function ratingRules2722(){
 return '<details><summary>Evaluación individual · Fase 2.2</summary><p>Nota inicial 6,6. Goles +1,50; asistencias +0,75; amarillas −0,22; rojas −1,50; pérdida de global por puesto −0,10 por cada 3 puntos. Azar de −0,40 a +0,40. Intervenciones defensivas y paradas destacadas +0,75 cada una (máximo conjunto +3,00). La nota no incluye directamente el ánimo.</p>'+
 '<p>Resultado: +1 por ganar por 4 o más; +0,50 por otra victoria; 0 por empate (incluidos penales); −0,50 por derrota por hasta 3; −1 por goleada en contra. Se ponderan resultado, mérito y rendimiento ofensivo/defensivo por minutos, al 100 % desde los 60.</p>'+
 table('Rival superior|Victoria|Empate|Derrota hasta 3|Derrota por 4 o más',[[7,.5,.25,.1,0],[10,1,.5,.25,0],[20,1.5,1.25,1,0],[30,2,1.75,1.25,0],[40,2.5,2.25,1.5,0]].map(row=>row20(...row)).join(''))+
 table('Rival inferior|Victoria|Empate|Derrota',[[7,0,-.25,-.5],[10,0,-.5,-.75],[20,0,-.75,-1],[30,0,-1,-1.5],[40,0,-1.25,-2]].map(row=>row20(...row)).join(''))+
 '<p>Las filas indican la diferencia mínima de global permanente. Desde 45 minutos, piso colectivo 6,7 en victoria normal, 7,0 en goleada, 7,0 en empate ante rival al menos 20 puntos superior y 6,7 al perder por hasta 3 ante ese rival. Después se suman y restan los actos individuales. Nota final entre 1 y 10, con un decimal. Las actas anteriores conservan sus notas.</p></details>'
}
function playTeam(i,t,f,a,diff,frozen,manual,key,side,simulateHighlights=!manual){
 const pool=squad(i),xi=manual?.xi||lineup(i,t)
 const available=pool.filter(p=>!p.hurt&&!p.ban[t])
 const events=manual?.events||[],minutes=new Map(),role=new Map()
 for(const p of pool){
  if(p.hurt&&!state.year23)p.hurt--
  if(p.ban[t])p.ban[t]--
  if(xi.includes(p.k))p.m=dec(50+(p.m-50)*.9)
 }
 xi.forEach((k,n)=>{if(k!==null){minutes.set(k,90);role.set(k,positions[n])}})
 let changes=0
 const entered=new Map()
 const leave=(k,m)=>minutes.set(k,m-(entered.get(k)??0))
 const replace=(out,k,m)=>{
  leave(out,m);entered.set(k,m);minutes.set(k,90-m)
  role.set(k,role.get(out));changes++
 }
 for(const [type,k,m,other] of events)if(type==='sub')replace(k,other,m)
 const touched=new Set(events.flatMap(e=>[e[1],e[3]]))
 for(const k of xi.slice().sort((a,b)=>(P()[a]?.energy||0)-(P()[b]?.energy||0))){
  if(k===null||changes>=7||minutes.get(k)!==90||touched.has(k)||manual?.fixed)continue
  const p=P()[k],r=role.get(k)
  if(Math.random()>(p.pos==='POR'?(avg(p.last)<5&&p.last.length?.12:.007):.45+(100-p.energy)/140))continue
  const bench=available.filter(b=>!minutes.has(b.k)&&natural(b,r)).sort((a,b)=>b.energy-a.energy||b.o-a.o)
  if(bench.length)replace(k,bench[0].k,randomInt(50,84))
 }
 for(const p of available){
  if(pro().v26)p.available26=(p.available26||0)+1
  if(minutes.has(p.k)){p.idleGames22=0;if(!xi.includes(p.k))p.m=dec(50+(p.m-50)*.9)}
  else{
   p.idleGames22=(p.idleGames22||0)+1
   const drop=(p.idleGames22>=3?2:1)*(p.pos==='POR'?.2:1)*(pro().v24?[.1,.3,.45,.7,1,1.25][p.rol24??3]:1)
   if(p.m>30)p.m=dec(Math.max(30,p.m-drop))
  }
 }
 const rows=[...minutes.keys()].map(k=>({p:P()[k],k,g:0,a:0,y:0,r:0,h:0}))
 const get=k=>rows.find(b=>b.k===k)
 for(const [type,k,m,other] of events){
  let b=get(k);if(!b)continue
  if(type==='gol'||type==='penal'){b.g++;if(other!=null&&get(other))get(other).a++}
  if(type==='amarilla'&&++b.y===2){b.r=1;leave(k,m)}
  if(type==='roja'){b.r=1;leave(k,m)}
  if(type==='lesión'&&b.p.pos!=='POR')b.h=randomInt(1,20)
 }
 const draw=exclude=>{
  let list=rows.filter(b=>b!==exclude&&minutes.get(b.k)>0)
  let weights=list.map(b=>(attack[b.p.pos]+.005)**2*minutes.get(b.k)),n=Math.random()*sum(weights)
  return list.find((b,z)=>(n-=weights[z])<=0)
 }
 for(let g=sum(rows.map(b=>b.g))+(manual?.own||0);g<f;g++){
  const b=draw();if(!b)break;b.g++
  if(Math.random()<.7){const other=draw(b);if(other)other.a++}
 }
 let results=[]
 for(const b of rows){
  const {p,k}=b,r=role.get(k),played=minutes.get(k)
  if(!manual?.fixed&&!touched.has(k)){
   if(Math.random()<.083)b.y++
   if(Math.random()<.003&&p.pos!=='POR'){b.r=1;minutes.set(k,randomInt(1,Math.max(1,played)))}
   if(p.pos!=='POR'&&Math.random()<(pro().v24?riesgo24(p):.004+(100-p.energy)*.00012+Math.max(0,p.age-32)*.0002))b.h=randomInt(1,Math.random()<.9?5:20)
  }
  const min=minutes.get(k)
  // Un suplente puede entrar y marcar en el 90 sin completar un minuto.
  if(!min&&!entered.has(k))continue
  if(b.h){if(pro().v26)p.injury26=(p.injury26||0)+b.h;delete p.treated23;if(pro().v26)headline26(p,"Lesiones","se lesionó en "+nameOf(i)+" · "+b.h+" días",b.h);else if(pro().v24&&p.o>80)titular25(playerName(k)+" · "+nameOf(i)+" · lesión de "+b.h+" días")}
  p.hurt=Math.max(p.hurt,b.h)
  p.yellow[t]=(p.yellow[t]||0)+b.y
  if(p.yellow[t]>=5){p.ban[t]=(p.ban[t]||0)+1;p.yellow[t]-=5}
  if(b.r)p.ban[t]=(p.ban[t]||0)+(b.y>=2?1:randomInt(2,3))
  const impact=collectiveRating2722(f,a,p.pos)
  const modern=!!pro().v26
  const [duels,saves]=modern?highlights2722(r,min,f,a,diff,manual?.metrics26?.[k],simulateHighlights):[0,0]
  const mark=modern?rating2722({f,a,diff,min,pos:p.pos,lost:penalty(p,r),g:b.g,ass:b.a,y:b.y,r:b.r,duels,saves}):
   clamp(Math.round((6.2+Math.sign(f-a)*.35+impact+b.g*.85+b.a*.5-b.r*1.8-b.y*.22+clamp(diff/24,-.4,.7)+(p.m-50)/130-penalty(p,r)*.1+Math.random()*1.6-.8)*10)/10,1,10)
  p.last.push(mark);if(p.last.length>5)p.last.shift()
  p.g+=b.g;p.a+=b.a;p.y+=b.y;p.r+=b.r;p.apps++;p.min+=min;p.marks+=mark
  const clean=Number(r==='POR'&&min>=60&&a===0)
  p.cs+=clean
  // Mantener la división del partido, aun si el jugador se transfiere.
  const line=p.splits[t==='L'?'L'+div(i):t]??=[0,0,0,0,0,0,0,0]
  line[0]++;line[1]+=min;line[2]+=b.g;line[3]+=b.a;line[4]+=Math.round(mark*10)
  line[5]+=b.y;line[6]+=b.r;line[7]+=clean
  p.m=dec(clamp(p.m+(brave22(f,a,diff)??Math.sign(f-a))*3+impact*6+(mark-6.5)*1.5,0,100))
  credit22(p,f,a,diff,min,mark,r)
  if(state.year23)p.played23=pro().clock22
  p.energy=clamp(p.energy-(pro().v24?gasto24(r,min):Math.round(min*(r==='POR'?.09:.20))),0,100)
  const q=p.period;q[0]+=min;q[1]+=mark*min;q[2]++
  if(pro().v26){const v=p.valuePeriod26??=[0,0,0,0];v[0]+=min;v[1]+=mark*min;v[2]++}
  if(mark>=7.5&&diff>=4){q[3]+=diff>=20?2:diff>=12?1.75:diff>=8?1.5:1.25;p.giant++}
  if(!natural(p,r)){
   const l=p.learn[r]??=[0,0];l[0]+=min;l[1]+=min*mark
   if(l[0]>=900&&l[1]>=l[0]*6.5){p.extra.push(r);note20(fichas[k][1]+' aprendió a jugar de '+r+' en '+nameOf(i))}
  }
  if(pro().v26&&(mark>=9||b.g>=3||b.a>=3||tracked27(p)&&(mark>=8||b.g>=1||b.a>=1)))headline26(p,"Rendimiento","destacó con "+nameOf(i)+" · "+b.g+" goles, "+b.a+" asistencias · nota "+mark.toFixed(1),Math.max(0,diff)+b.g*3+b.a*2)
  results.push([k,min,mark,b.g,b.a,b.y,b.r,b.h,positions.indexOf(r),...(modern?[duels,saves]:[])])
 }
 if(pro().v283)matchPeople283(i,available,minutes,xi)
 return results
}

// Las actas recientes son parciales. Solo se puede separar el historial previo
// si todos los partidos fueron de liga y no hubo movimientos de plantel.
function upgradeSplits(){
 const u=pro()
 if(u.statCoverage){
  if(!Number.isInteger(u.statCoverage.prior)||u.statCoverage.prior<0||typeof u.statCoverage.mixed!=='boolean')throw Error('Cobertura de estadísticas inválida')
  for(const p of P()){
   if(!Number.isInteger(p.cs)||p.cs<0||p.cs>p.apps||!p.splits||typeof p.splits!=='object'||Array.isArray(p.splits))throw Error('Estadísticas inválidas')
   for(const [key,line] of Object.entries(p.splits)){
    if(!/^(L([1-9]|1[0-3])|K|F|C|A)$/.test(key)||!Array.isArray(line)||line.length!==8||line.some(x=>!Number.isSafeInteger(x)||x<0)||line[7]>line[0])throw Error('Desglose inválido')
   }
  }
  return
 }
 const mixed=log13.some(e=>e.type!=='league')||u.deals.some(d=>d[0]===season())
 u.statCoverage={prior:log13.length,mixed}
 for(const p of P()){
  p.splits={}
  p.cs=0
  if(!mixed&&p.apps&&p.i>=0)p.splits['L'+div(p.i)]=[p.apps,p.min,p.g,p.a,Math.round(p.marks*10),p.y,p.r,0]
 }
}
