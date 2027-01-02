// Las capacidades pertenecen al club y se guardan por ID FIFA. La simulación se conserva
// para identificar los aforos de partidas anteriores y respetar importaciones y obras.
const stadiumRanges=[[40,95],[30,65],[25,55],[20,45],[18,38],[15,32],[12,28],[10,24],[8,20],[7,17],[5,14],[4,11],[3,9]]
const ticketRates=[68,52,41,33,28,24,20,17,15,12,9,6,4]
const fifaIndex=new Map(teams.map((t,i)=>[String(t[3]),i]))
const venue=i=>pro().stadiums[teams[i][3]]
const validSeats=x=>Number.isSafeInteger(x)&&x>0&&x<=1000000
const venueData=i=>sedesLUF[teams[i][3]]
const initialCapacity=i=>venueData(i)[0]
function legacyCapacity(i){
 const rank=catalogo[i][4],d=teams[rank][2]
 const [min,max]=stadiumRanges[d-1]
 // Partidas y navegadores distintos reciben el mismo estadio inicial.
 const mix=((Math.imul(teams[i][3],2654435761)>>>0)%10001)/10000
 return Math.round((min+(max-min)*mix)*10)*100
}
function ensureVenues(u){
 if(u.stadiums===undefined){
  u.venueVersion=1
  u.stadiums=Object.fromEntries(ids.map(i=>[teams[i][3],initialCapacity(i)]))
  // La beta anterior ya descontó la jornada de liga al aplazar.
  for(const [id,teams] of Object.entries(u.frozen||{}))if(id.startsWith('L-'))teams[0].charged=true
 }
 const a=u.stadiums
 if(!a||typeof a!=='object'||Array.isArray(a)||Object.keys(a).length!==ids.length||ids.some(i=>!validSeats(a[teams[i][3]])))throw Error('Capacidades de estadio inválidas')
 if(!u.venueVersion){
  for(const i of ids){
   const id=teams[i][3],c=u.clubs[i]
   if(a[id]===legacyCapacity(i)&&!c.work&&!c.ledger.some(m=>m[5]==='obra'))a[id]=initialCapacity(i)
  }
  u.venueVersion=1
 }
}
function parseCapacityTSV(text){
 const [header,...rows]=text.replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/)
 const cols=header.split('\t').map(c=>c.trim().toLowerCase())
 const key=cols.indexOf('id_club_fifa'),field=cols.indexOf('capacidad')
 if(key<0||field<0||new Set(cols).size!==cols.length)throw Error('Se necesitan columnas únicas id_club_fifa y capacidad.')
 const update={}
 rows.forEach((row,n)=>{
  if(!row.trim())return
  const data=row.split('\t').map(s=>s.trim()),id=data[key],seats=data[field]
  if(!fifaIndex.has(id)||Object.hasOwn(update,id)||!/^\d+$/.test(seats)||!validSeats(Number(seats)))throw Error('Fila '+(n+2)+' inválida. Revisá el ID, los duplicados y la capacidad entera.')
  update[id]=Number(seats)
 })
 if(!Object.keys(update).length)throw Error('El archivo no contiene estadios.')
 return update
}
function sportTarget(i,members=group(div(i))){
 if(pro()?.v26&&members.length===group(div(i)).length&&members.every(j=>div(j)===div(i))){const a=C(i).board26;if(a)return {initial:a.rank,goal:a.goal===1?null:a.goal-1}}
 const sorted=members.slice().sort((a,b)=>series[b][0][0]-series[a][0][0]||catalogo[a][4]-catalogo[b][4])
 const initial=sorted.indexOf(i)+1
 return {initial,goal:initial===1?null:Math.max(1,initial-3)}
}
function valueSnapshot(){
 const values=ids.map(teamValue),max=Array(14).fill(0)
 for(const i of ids)max[div(i)]=Math.max(max[div(i)],values[i])
 return {values,max,world:Math.max(...max)}
}
function contract(i,books){
 const expense=Math.round(books.values[i]*.005),maximum=books.max[div(i)]
 const pct=clamp(dec(40+stats[i].o-series[i][0][0]),0,100)
 const solidarity=maximum*7/20000
 const sponsor=Math.round(expense*Math.round(pct*1000)/100000+solidarity)
 return {expense,pct,solidarity,sponsor,net:sponsor-expense}
}
// Forma del público independiente de la racha deportiva. Se reconstruye a
// partir de las actas en su orden de cierre sin contabilizar dinero otra vez.
let fanState=[]
function resetFans(){
 fanState=ids.map(()=>({run:0,dry:0,heavy:false,derby:false}))
}
function recordFans({x,y,r,t,rival213}){
 const rival=!!(rival213??level(x,y,t??events.length))
 for(const [i,z] of [[x,r[0]-r[1]],[y,r[1]-r[0]]]){
  const a=fanState[i],sign=Math.sign(z)
  a.run=sign===0?0:Math.sign(a.run)===sign?a.run+sign:sign
  a.dry=z>0?0:a.dry+1
  a.heavy=z<=-4
  a.derby=z<0&&rival
 }
}
function formAttendance(a){
 const streak=Math.abs(a.run)>=5?15:Math.abs(a.run)>=3?8:0
 return streak*Math.sign(a.run)-5*Math.floor(a.dry/5)-(a.heavy?10:0)-(a.derby?10:0)
}
function matchInterest(i,j,rankings,cup,t,kind){
 if(pro().v26)return attendance26(i,j,rankings,cup,t,kind)
 const d=div(i),order=rankings[d-1],pos=order.indexOf(i)+1
 const live=stats[i].g>0,cut=order.length-20
 const inTitleRace=live&&pos<=4&&stats[order[0]].p-stats[i].p<=5
 const survival=d<13&&stats[i].g>=90&&Math.abs(stats[i].p-stats[order[cut-1]].p)<=5
 const modifier=formAttendance(fanState[i])+(level(i,j,t)?25:0)+
   (stats[j].g&&rankings[div(j)-1].indexOf(j)<4?15:0)+
   (live&&d>1&&pos<=20?10:0)+(inTitleRace?15:0)+(survival?15:0)+(cup>=7?20:0)
 return clamp(70+modifier,20,100)
}
// Alquiler prospectivo: capacidad registrada (no los asientos cerrados por obra).
const rentRate213=cap=>cap<5000?.25:cap<10000?.20:cap<15000?.15:0
function gateFor(x,y,kind,d,rankings){
 const cup=kind==='K'?dates[d].c:-1
 const neutral=cup===9||(kind==='A'&&d===alt23.length+3)||(kind==='F'&&d===cupFav.length+3)
 const host=neutral&&openSeats(y)>openSeats(x)?y:x
 const secondary=['K','F','A','C'].includes(kind),rate=secondary?rentRate213(venue(host)):0
 const cap=rate?15000:openSeats(host),usual=ticketRates[div(host)-1],price=secondary?Math.max(25,usual):usual,t=kind==='L'||kind==='K'?d:events.length
 const home=matchInterest(x,y,rankings,cup,t,kind)
 const percent=neutral?Math.round((home+matchInterest(y,x,rankings,cup,t,kind))/2):home
 const crowd=Math.round(cap*percent/100),total=crowd*price
 const share=neutral?50:kind==='K'?60:kind==='L'?100:70
 const rental=Math.round(total*rate),net=total-rental
 const local=Math.round(net*share/100)
 const gate={cap,price,percent,crowd,total,receipts:[local,net-local]}
 if(rate){
  const grossLocal=Math.round(total*share/100)
  gate.rental=rental;gate.net=net;gate.rate=rate
  gate.grossReceipts=[grossLocal,total-grossLocal]
  gate.rentShares=gate.grossReceipts.map((v,n)=>v-gate.receipts[n])
 }
 return gate
}
function payMatch(i,n,j,kind,d,date,book,gate,charged=false){
 if(pro().v210&&kind==='L'&&n===0)recordCrowd210(i,gate.percent)
 if(kind==='L'&&n===0&&!C(i).work){
  const recent=C(i).homeCrowds??=[]
  recent.push(gate.percent)
  if(recent.length>5)recent.shift()
 }
 const {pct,sponsor,expense}=contract(i,book)
 const name=kind==='K'?labels[dates[d].c]:kind==='L'?'Liga J'+dates[d].j:kind==='C'?'Campeones J'+(d+1):kind==='A'?'Alternativa '+altTitle23(d):'Favoritos '+tfTitle(d)
 const event=(lateKey?'Aplazado · ':'')+name+' · '+nameOf(j)
 money(i,sponsor,'Patrocinio '+pct+' % + adicional · '+event,date,'principal')
 if(!charged)money(i,-expense,'Plantel · 0,5 % · '+event,date,'plantel')
 const gross=gate.grossReceipts?.[n]??gate.receipts[n]
 if(gross)money(i,gross,'Entradas · '+event,date,'entradas',[gate.crowd,gate.cap,gate.price,gate.percent])
 if(gate.rentShares?.[n])money(i,-gate.rentShares[n],'Alquiler de estadio · '+event,date,'alquiler213')
}
// Todos los premios del patrocinador deportivo cuentan para el límite.
const sportsLimit22=80000000
function sports22(i,value,label,date){
 const c=C(i),paid=Math.min(Math.max(0,sportsLimit22-c.sport22),Math.round(value))
 if(paid>0){money(i,paid,label,date,'deportivo');c.sport22+=paid}
}
function upsetReward27(gap,expense){
 return gap>=20?Math.round(expense):gap>=10?Math.round(expense*.5):0
}
function signingReward27(i,p){
 const gap=dec(p.o-stats[i].o),rate=gap>=15?.15:gap>=10?.10:gap>=5?.05:0
 return Math.min(Math.round(p.v*rate),5*Math.round(teamValue(i)*.005))
}
function surprise22(i,j,gap,f,a,date,expense){
 const modern=!!pro().v26
 if(modern&&f>a&&gap>=10)sports22(i,upsetReward27(gap,expense??Math.round(teamValue(i)*.005)),'Patrocinio · Victoria ante '+nameOf(j)+' · '+(gap>=20?'100':'50')+' % del plantel por partido',date)
 if(gap<12)return
 const scale=gap>30?2:gap>20?1.5:1
 const part=(f>a&&!modern?1:f===a?.50:0)+(f>0?.25:0)+(a<=2?.25:0)
 if(part)sports22(i,basePay(div(i))*part*scale,'Mérito ante '+nameOf(j)+' · '+f+'–'+a,date)
}
function cupSponsor(i,phase,world,date){
 const rate=({6:.10,7:.15,8:.20,9:.40})[phase]
 if(rate)sports22(i,world*rate/100,'Patrocinio deportivo · '+['Cuartos','Semifinal','Final','Campeón de Copa'][phase-6]+' · '+rate+' %',date,'deportivo')
}
function awardRate(pos,canRise,champion,cut=20){
 if(champion)return 6
 if(canRise&&pos<=cut)return pos<=5?4:3
 return pos<=5?1:0
}
// Liquidación antes de vencimientos, movimientos de división y reinicio de j.
function closeSportContracts(){
 const books=valueSnapshot()
 function pay(i,standings,pos,label,rate,scale){
  const goal=sportTarget(i,standings).goal
  const base=books.max[div(i)]
  if(rate)sports22(i,base*rate*scale/100,'Patrocinio deportivo · '+label+' · '+rate*scale+' %',pro().j,'deportivo')
  if(goal&&pos<=goal)sports22(i,base*2*scale/100,'Objetivo superado · '+label+' · '+2*scale+' %',pro().j,'deportivo')
 }
 for(let d=1;d<=13;d++){
  const a=rank(d)
  a.forEach((i,k)=>pay(i,a,k+1,'Liga D'+d+' · '+(k+1)+'º',awardRate(k+1,d>1,k===0),1))
 }
 if(crown?.events.length===13){
  const a=champOrder()
  a.forEach((i,k)=>pay(i,a,k+1,'Campeones · '+(k+1)+'º',awardRate(k+1,false,k===0),.25))
 }
 if(state.year23&&alt23.winner!=null){
  const qualified=qualifiers23()
  alt23.groups.forEach((g,n)=>{
   const a=orderAlt23(n)
   a.forEach((i,k)=>pay(i,a,k+1,i===alt23.winner?'Campeón de Alternativa':'Alternativa · Grupo '+(n+1),awardRate(k+1,qualified.includes(i),i===alt23.winner,2),.25))
  })
 }
 if(cupFav?.winner!=null){
  for(const g of (state.year23?state.tour.groups.map((_,i)=>i):[0,1,2,3])){
   const a=tfOrder(g)
   a.forEach((i,k)=>pay(i,a,k+1,i===cupFav.winner?'Campeón de Favoritos':'Favoritos · Grupo '+tfNames[g]+' · '+(k+1)+'º',awardRate(k+1,true,i===cupFav.winner,state.year23?16/state.tour.groups.length:4),.25))
  }
 }
}

// Capacidad registrada, distinta del aforo utilizable durante la obra.
const constructionPlans=[
 {seats:1000,cost:3000000,days:5},
 {seats:2500,cost:8000000,days:10},
 {seats:5000,cost:18000000,days:15},
 {seats:10000,cost:40000000,days:25},
 {seats:20000,cost:90000000,days:40}
]
const maxVenue=120000
const openSeats=i=>C(i).work?Math.floor(venue(i)*.9):venue(i)
const managedVenue=i=>C(i).venueMode?C(i).venueMode==='auto':!fav(i)
function plan22(i,plan){
 // Las partidas clásicas conservan su economía y sus reglas de plantel.
 if(!pro().v24){
  const factor=(.60+.40*(13-div(i))/12)*(.7+stats[i].o/200)*(.35+1.75*(venue(i)/80000)**1.55)
  return {...plan,cost:Math.round(plan.cost*factor/1000)*1000}
 }
 const cap=venue(i),price=ticketRates[div(i)-1],ratio=plan.seats/cap
 const size=cap<=10000?1:cap<=20000?1.10:cap<=40000?1.20:cap<=60000?1.30:cap<=80000?1.40:1.50
 const expansion=ratio<=.10?1:ratio<=.20?1.10:ratio<=.30?1.20:ratio<=.50?1.35:1.50
 return {...plan,cost:Math.round(plan.seats*price*25*size*expansion)}
}
function mayBuild(i,plan){
 return !!plan&&(!pro().v210||!infraBusy210(i))&&(!pro().v26||debtSeverity26(i)<.15)&&!C(i).work&&venue(i)+plan.seats<=maxVenue&&C(i).cash>=plan22(i,plan).cost
}
function beginWork(i,index){
 if(!mayBuild(i,constructionPlans[index]))return false
 const plan=plan22(i,constructionPlans[index])
 const c=C(i)
 money(i,-plan.cost,'Obra · +'+plan.seats+' localidades',pro().j,'obra')
 c.work={index,left:plan.days,cost:plan.cost}
 c.homeCrowds=[]
 note20(nameOf(i)+' amplía su estadio en '+plan.seats+' localidades. Durante las obras usará el 90 % del aforo.')
 return true
}
function progressVenues(){
 for(const i of ids){
  const c=C(i)
  if(c.work){
   if(--c.work.left===0){
    const plan=constructionPlans[c.work.index]
    pro().stadiums[teams[i][3]]+=plan.seats
    delete c.work
    note20(nameOf(i)+' inauguró '+plan.seats+' localidades. Aforo total de '+venue(i)+'.')
   }
   continue
  }
  if(!managedVenue(i)||c.homeCrowds?.length!==5||avg(c.homeCrowds)<85)continue
  // Conservar margen para fichajes y mantenimiento tras una ampliación.
  const reserve=Math.max(c.cash*.75,teamValue(i)*.005*10)
  const index=constructionPlans.findLastIndex(p=>mayBuild(i,p)&&c.cash-plan22(i,p).cost>=reserve)
  if(index>=0)beginWork(i,index)
 }
}
function validateInvestment(c,stadium){
 if(c.venueMode!==undefined&&!['auto','manual'].includes(c.venueMode))throw Error('Gestión del estadio inválida')
 if(c.homeCrowds!==undefined&&(!Array.isArray(c.homeCrowds)||c.homeCrowds.length>5||c.homeCrowds.some(v=>!Number.isInteger(v)||v<20||v>100)))throw Error('Asistencia inválida')
 if(c.work){
  const {index,left}=c.work,plan=constructionPlans[index]
  if(!Number.isInteger(index)||!plan||!Number.isInteger(left)||left<1||left>plan.days||stadium+plan.seats>maxVenue)throw Error('Obra incompatible con la capacidad del estadio')
 }
}
const trainingSteps22=[[50,25000],[55,75000],[60,125000],[65,200000],[70,500000],[75,750000],[80,1000000],[85,1500000],[90,2250000],[95,3500000],[99,5000000]]
const priceOfTraining=target=>(trainingSteps22.find(a=>target<=a[0])||trainingSteps22.at(-1))[1]
function trainingQuote(p){
 const target=dec(p.o+1),price=priceOfTraining(target)
 const blocked=p.i>=0&&pro().v26&&debtSeverity26(p.i)>=.15?'Inversión restringida por deuda':pro().training22.some(a=>a[0]===p.k)?'Programado para el próximo cierre':p.i<0?'Necesita un club':target>p.cap||target>99?'El punto completo superaría su potencial':C(p.i).cash<price?'Saldo insuficiente':''
 return {target,price,blocked}
}
function trainPlayer(k){
 const p=P()[k]
 if(!p)return false
 const {target,price,blocked}=trainingQuote(p)
 if(blocked)return false
 const i=p.i,old=teamStrength(i),before=p.o
 money(i,-price,'Entrenamiento · '+playerName(k)+' · '+before+' → '+target,pro().j,'entreno')
 p.o=target
 if(!p.peak&&p.o===p.cap)p.peak=season()*3+pro().j/30
 revalue(p)
 updateStrength(i,old)
 if(pro().v26)jerarquia24(i)
 return true
}
