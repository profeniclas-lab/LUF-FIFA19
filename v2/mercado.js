const playerName=k=>fichas[k][1]
function intrinsicPrice(p){
 const age=Math.max(.1,1-.09*Math.max(0,p.age-27)),future=p.age<=24?1+.04*Math.min(15,p.cap-p.o):1
 return Math.max(1,Math.round(120*2**((p.o-65)/3.8)*age*future*(p.pos==='POR'?.8:1)))*10000
}
function revalue(p){
 p.v=Math.max(1,Math.round(intrinsicPrice(p)*(p.priceIndex??1)*(100+(p.idealPremium||0))/100))
}
function openValuation(p){
 p.lastWindow=p.idealWindow||0
 p.idealPremium=Math.min(10,p.lastWindow)
 p.idealWindow=0
 revalue(p)
}
function entryPrice(p,value){
 p.v=Math.max(1,Math.round(value))
 p.priceIndex=p.v/intrinsicPrice(p)
 p.idealPremium=0
}
function evolve(p,sector,j){
 let before=p.o
 if(p.i<0){
  if(++p.idle>2&&p.o>65)p.o=Math.max(65,p.o-.25)
 }else{
  p.idle=0
  const [min,total,num,big]=p.period,usage=Math.min(1,min/(90*30)),c=C(p.i)
  const change=.35*(stats[p.i].o-c.base)+.25*(min?total/min-6.5:0)+.15*usage+.15*sector+.1*Math.min(4,big)
  const youth=p.age<=19?1.6:p.age<=23?1.35:p.age<=27?1.15:p.age<=30?1:p.age<=33?.8:p.age<=36?.6:p.age<=40?.4:.25
  const difficulty=p.o<70?1:p.o<80?.85:p.o<85?.65:p.o<90?.45:p.o<95?.25:.1
  if(!p.peak)p.o=dec(clamp(p.o+(change>0?change*difficulty*youth*(.15+.85*usage):change)*Number(min>0),1,p.cap))
  p.request=p.min<j*10&&p.o>=stats[p.i].o-3||p.m<24
  p.period=[0,0,0,0]
 }
 if(p.o>=p.cap&&!p.peak)p.peak=season()*3+j/30
 if(p.i>=0&&p.peak&&season()*3+j/30-p.peak>6&&p.o>65)p.o=dec(Math.max(65,before-randomInt(1,3)*.25))
 p.change=dec(p.o-before);if(p.change&&pro().tracked.includes(p.k))note20(playerName(p.k)+" · Global "+before+" → "+p.o);p.moved=false;openValuation(p)
}
function marketStart(j){
 const u=pro()
 u.offers=[];u.standings=[]
 for(let d=1;d<=13;d++){
  const clubs=rank(d)
  clubs.forEach((i,k)=>u.standings[i]=k+1)
  const order=key=>clubs.slice().sort((i,h)=>C(i)[key]/Math.max(1,C(i).games)-C(h)[key]/Math.max(1,C(h).games))
  const df=order('ga'),at=order('gf').reverse(),grade=k=>k<10?(10-k)/5:k>=clubs.length-10?(clubs.length-11-k)/5:0
  for(const i of clubs){
   for(const p of squad(i))evolve(p,grade(df.indexOf(i))*(1-attack[p.pos])+grade(at.indexOf(i))*attack[p.pos],j)
  }
 }
 for(const i of ids){
  const c=C(i)
  c.base=stats[i].o;c.buy=c.sell=c.games=c.gf=c.ga=0
  c.cut=0;c.before=c.ids.length
 }
 for(const p of P())if(p.i<0)evolve(p,0,j)
 u.offers=u.early
 u.early=[]
 settle()
 note20('Abrió el mercado. Se actualizaron los planteles y los valores.')
}
function updateStrength(i,old){
 let change=dec(teamStrength(i)-old),before=stats[i].o
 award(i,change,0);C(i).base+=stats[i].o-before
 ;(pro().adjust[journal.length]??=[]).push([i,change])
 if(series[i].length>1)series[i][series[i].length-1]=[stats[i].o,stats[i].m]
}
function discard(p){
 const c=C(p.i);c.ids.splice(c.ids.indexOf(p.k),1)
 pro().deals.push([season(),pro().j,p.k,p.i,-1,0])
 p.i=-1;p.years=0;p.idle=0;p.request=false
}
function regularize(){
 let count=0
 for(const i of ids){
  const old=teamStrength(i),c=C(i),compare=(a,b)=>a.min-b.min||a.o-b.o||a.cap-b.cap
  const keepers=squad(i).filter(p=>p.pos==='POR').sort(compare)
  const target=c.ids.length>24?21:c.ids.length
  while(keepers.length>2&&c.ids.length>18){discard(keepers.shift());count++}
  while(c.ids.length>target){
   const xi=lineup(i,'L',true),lost=squad(i).filter(p=>!xi.includes(p.k)&&p.pos!=='POR').sort(compare)[0]
   if(!lost)break
   discard(lost);count++
  }
  if(c.ids.length<c.before-c.sell+c.buy){c.cut=c.before-c.sell+c.buy-c.ids.length;updateStrength(i,old)}
 }
 note20('Regularización concluida · '+count+' jugadores liberados')
}
const special=()=>season()===1&&pro().j<32
function need(i){
 const xi=lineup(i,'L',true),s=squad(i)
 if(s.filter(p=>p.pos==='POR').length===1)return 'POR'
 const weak=xi.map((k,n)=>[P()[k]?P()[k].o-penalty(P()[k],positions[n]):-1,positions[n]]).filter(x=>x[1]!=='POR')
 return weak.sort((a,b)=>a[0]-b[0])[0][1]
}
function attraction(i,p,context){
 if(i<0)return 0
 const pos=(context?.standings||pro().standings)[i],d=div(i),o=stats[i].o,gap=p.o-o
 const race=pos<=(d===1?4:20)?1:Math.max(0,1-(pos-(d===1?4:20))/Math.max(4,(102-pro().j)/3))
 return 25*clamp(1-gap/11,0,1)+15*(14-d)/13+10*(52-pos)/51+15*race+C(i).stage+Math.min(10,C(i).big)+10*Number(natural(p,context?context.role(i):need(i))||gap>=0)+clamp((o-catalogo[i][1])+2,0,5)
}
function eligible(i,out,inc,projected=false){
 const c=C(i),n=c.ids.length+Number(!!inc)-Number(!!out)
 if(n<18||!projected&&(inc&&n>24||inc&&c.buy>=3||out&&c.sell>=3&&!c.renewing))return false
 const a=squad(i).filter(p=>p!==out)
 if(inc)a.push(inc)
 const g=a.filter(p=>p.pos==='POR').length
 if(!g||!projected&&!out&&inc&&special()&&c.before>24||inc?.pos==='POR'&&g>2)return false
 if(out)for(const r of new Set(positions)){
  const min=r==='DFC'||r==='MC'?2:1
  if(natural(out,r)&&a.filter(p=>natural(p,r)).length<min&&!(special()&&c.ids.length>24&&a.some(p=>natural(p,r))))return false
 }
 return true
}
// Las ofertas nuevas separan el dinero del vendedor y la prima del jugador.
// Las propuestas de 2.0.2 conservan el importe y las condiciones originales.
const feeRange=p=>p.i<0?[20,40]:[15,30]
const fee=(p,percent=feeRange(p)[0])=>Math.round(p.v*percent/100)
const signingCost=p=>(p.i<0?0:p.v)+fee(p)
const bonusOf=o=>o.bonus??(o.from<0?o.cost:0)
const purchaseOf=o=>o.from<0?0:o.cost
const totalOf=o=>purchaseOf(o)+bonusOf(o)
const sellerNet=o=>purchaseOf(o)-(o.otherBonus||0)
const directPrice=(free,cost,bonus)=>Math.round(free?bonus*5:(cost+bonus*100/15)/2)
// El pago positivo va del club que recibe al primer jugador al club que lo entrega.
function swapPrices(first,other,cost){
 const a=other>first?Math.max(first,Math.round((first+other+cost)/2)):first
 const b=first>other?Math.max(other,Math.round((other+first-cost)/2)):other
 return [a,b]
}
const nextWindow=()=>[30,60,90].find(j=>j>pro().j)
const mayPlan=p=>!windowOpen()&&!!nextWindow()&&p.i>=0&&p.years===1
function possible(o){
 const {to,from,k,swap,cost}=o,p=P()[k],q=P()[swap]
 return windowOpen()&&p.i===from&&from!==to&&!p.moved&&(!q||!q.moved&&q.i===to&&from>=0)&&
  (totalOf(o)<=0||C(to).cash>=totalOf(o))&&(sellerNet(o)>=0||from>=0&&C(from).cash>=-sellerNet(o))&&
  eligible(to,q,p)&&(from<0||eligible(from,p,q))
}
function offer(to,k,cost,swap=null,bonus=null){
 const p=P()[k],from=p.i,early=!windowOpen()
 if(from===to||early&&(!mayPlan(p)||swap!=null)||from<0&&swap!=null)return false
 const [low,high]=feeRange(p)
 if(swap!=null){
  if(!P()[swap]||P()[swap].i!==to)return false
  bonus=fee(p,20)
 }
 else{
  bonus??=fee(p)
  if(!Number.isSafeInteger(bonus)||bonus<fee(p,low)||bonus>fee(p,high))return false
 }
 if(from<0)cost=0
 const o={to,k,from,cost,swap,bonus,reference:p.v,status:'Pendiente'}
 if(swap!=null){o.otherReference=P()[swap].v;o.otherBonus=fee(P()[swap],20)}
 const list=early?pro().early:pro().offers
 if(!Number.isSafeInteger(cost)||!Number.isSafeInteger(totalOf(o))||cost<0&&swap===null||
    list.some(a=>a.k===k&&a.to===to&&a.status!=='Cancelada'))return false
 if(early){
  if(C(to).cash<totalOf(o))return false
  o.openAt=nextWindow()
 }else if(!possible(o))return false
 list.push(o)
 return true
}
function sellerRatio(to,p,starter,q){
 const from=p.i,c=C(from)
 let ratio=special()&&c.ids.length>24?.65:p.request?.8:starter?(p.o>stats[from].o+3?1.65:1.27):.95
 if(level(to,from,state.days.length))ratio+=.35
 if(p.years===1)ratio-=.08
 if(c.cash<0)ratio-=.08
 if(q&&natural(q,need(from)))ratio-=.15
 return ratio
}
function interestMargin(i,p,context){
 return attraction(i,p,context)+(p.request?22:0)-attraction(p.i,p,context)
}
function decide(o,accept,manual=false){
 if(o.status!=='Pendiente')return
 const {to,from,k,cost,swap}=o,p=P()[k],q=P()[swap]
 if(!accept||!possible(o)){o.status='Rechazada';return}
 const wants=(a,i)=>a.o<=stats[i].o+10&&interestMargin(i,a)+randomInt(-9,12)>=0
 let response=wants(p,to)&&(!q||wants(q,from))
 if(from>=0&&!manual){
  const ratio=sellerRatio(to,p,lineup(from,'L').includes(k),q)
  response=response&&cost+(q?.v||0)>=p.v*ratio
 }
 if(!response){o.status='Rechazada';return}
 const old=teamStrength(to),prev=from>=0?teamStrength(from):0
 function move(a,i,v){
  pro().deals.push([season(),pro().j,a.k,a.i,i,v])
  if(a.i>=0){let c=C(a.i);c.ids.splice(c.ids.indexOf(a.k),1);c.sell++}
  C(i).targets=C(i).targets.filter(k=>k!==a.k)
  C(i).ids.push(a.k);C(i).buy++;a.i=i;a.moved=true;a.years=randomInt(1,3);a.request=false;a.idle=0;a.m=55
 }
 move(p,to,purchaseOf(o));if(q)move(q,from,-cost)
 if(from>=0)money(to,-cost,'Pase · '+playerName(k),pro().j,'pases')
 money(to,-bonusOf(o),'Prima · '+playerName(k),pro().j,'primas')
 if(o.bonus!=null){
  if(q){
   money(from,-o.otherBonus,'Prima · '+playerName(q.k),pro().j,'primas')
   const values=swapPrices(p.v,q.v,cost)
   if(values[0]!==p.v)entryPrice(p,values[0])
   if(values[1]!==q.v)entryPrice(q,values[1])
   o.otherValue=q.v
   pro().deals.at(-1).push(o.otherBonus,q.v)
  }else entryPrice(p,directPrice(from<0,cost,o.bonus))
 }
 o.newValue=p.v
 pro().deals[pro().deals.length-(q?2:1)].push(bonusOf(o),p.v)
 updateStrength(to,old)
 if(from>=0){money(from,cost,'Venta · '+playerName(k),pro().j,'pases');updateStrength(from,prev)}
 o.status='Aceptada'
 for(const rival of pro().offers)if(rival.status==='Pendiente'&&(rival.k===k||rival.swap===k||q&&(rival.k===q.k||rival.swap===q.k)))rival.status='Rechazada'
 if(pro().tracked.includes(k)||fav(to)||fav(from)||p.o>=82)note20(playerName(k)+' se incorpora a '+nameOf(to))
}
function visibility(p){return (p.idealWindow||0)+(p.lastWindow||0)}
function autoMarket(early=false){
 const u=pro(),pool=P().filter(p=>early?mayPlan(p):!p.moved&&(p.i<0||p.request||special()&&C(p.i).ids.length>24||p.min<u.j*28||Math.random()<1-.93**(1+visibility(p))))
 const byRole={}
 for(const r of new Set(positions))byRole[r]=pool.filter(p=>natural(p,r))
 for(const i of ids){
  const c=C(i)
  if(!c.auto||(early?c.ids.length>=24:c.buy>=3||c.ids.length>24||special()&&c.before>24))continue
  const r=need(i),list=byRole[r]
  let opts=[]
  for(let t=0;t<60;t++){
   const p=pick(list)
   if(!p||p.i===i||p.o<stats[i].o-6||p.o>stats[i].o+8)continue
   const cost=p.i<0?0:Math.round(p.v*(p.request?.95:1.1))
   if(cost+fee(p)<=c.cash||p.request&&!early)opts.push([p,cost])
  }
  const priority=p=>p.o+Math.log2(1+visibility(p))
  for(const [p,cost] of opts.sort((a,b)=>priority(b[0])-priority(a[0]))){
   if(!early&&p.request&&p.i>=0&&C(p.i).ids.length<=24){
    let target=need(p.i)
    const q=squad(i).filter(a=>!a.moved&&natural(a,target)&&a.o>=p.o-5).sort((a,b)=>a.min-b.min)[0]
    if(q&&offer(i,p.k,cost-q.v,q.k))break
   }
   const [lo,hi]=feeRange(p)
   const budget=Math.max(0,c.cash-cost)
   const bonus=Math.min(budget,fee(p,randomInt(lo,hi)))
   if(offer(i,p.k,cost,null,bonus))break
  }
 }
}
function settle(){
 // Un jugador evalúa primero la prima más alta entre las propuestas viables.
 const list=pro().offers.filter(o=>o.status==='Pendiente'&&(o.from<0||C(o.from).accept||o.approved))
 const bids=new Map()
 for(const o of list){
  if(!bids.has(o.k))bids.set(o.k,[])
  bids.get(o.k).push(o)
 }
 for(const options of bids.values()){
  options.sort((a,b)=>bonusOf(b)-bonusOf(a)||attraction(b.to,P()[b.k])-attraction(a.to,P()[a.k]))
  for(const o of options)decide(o,true,!!o.approved)
 }
}
function leagueEnd(j){
 const u=pro()
 if(windowOpen())settle()
 u.j=j
 progressVenues()
 if(j===32&&season()===1)regularize()
 if([29,59,89].includes(j))autoMarket(true)
 if(opening(j))marketStart(j)
 if(windowOpen())autoMarket()
 else if([34,64,94].includes(j)){
  for(const o of u.offers)if(o.status==='Pendiente')o.status='Vencida'
  note20('Cerró el mercado · '+u.offers.filter(o=>o.status==='Aceptada').length+' operaciones')
 }
}
function annual(){
 const u=pro()
 u.archives.push(P().map(p=>[p.i,p.o,p.apps,p.min,p.g,p.a,p.apps?dec(p.marks/p.apps):0]))
 for(const i of ids){
  const c=C(i),old=teamStrength(i)
  c.renewing=true
  for(const p of squad(i)){
   p.years--
   if(!p.years){
    const renew=p.renew??(!p.request&&(p.m>=35||p.min>1500))
    if(renew||!eligible(i,p,null))p.years=randomInt(1,3)
    else discard(p)
   }
   delete p.renew
  }
  updateStrength(i,old)
  delete c.renewing;c.stage=c.big=0
 }
 for(const p of P()){
  p.ideal=0;p.age++;p.energy=100;p.m=(p.m+50)/2;p.yellow={};Object.assign(p,emptySeason())
 }
 u.statCoverage={prior:0,mixed:false}
 u.j=0;u.offers=[];u.logs=[];u.adjust={};u.details={};u.frozen={}
}

// Probabilidad condicional de compra directa. Una consulta no consume azar ni
// cambia el mercado. En cada búsqueda se reutilizan los cálculos de cada club.
function scoutingContext(to){
 const projected=!windowOpen(),standings=projected?[]:pro().standings
 if(projected)for(let d=1;d<=13;d++)rank(d).forEach((i,n)=>standings[i]=n+1)
 const roles=[],starters=[],sent=new Set(pro().offers.filter(o=>o.to===to).map(o=>o.k))
 const context={standings,role:i=>roles[i]??=need(i)}
 return p=>{
  const from=p.i
  const blocked=reason=>({chance:0,reason})
  if(from===to)return {chance:null,reason:'En tu plantel'}
  if(p.o>stats[to].o+10)return blocked('Global demasiado alto')
  if(!projected&&(p.moved||sent.has(p.k)))return blocked(p.moved?'Ya cambió de club':'Ya hay una oferta')
  if(C(to).cash<signingCost(p))return blocked('Falta presupuesto')
  if(!eligible(to,null,p,projected))return blocked('Sin cupo de llegada')
  if(from>=0){
   if(!eligible(from,p,null,projected))return blocked('Salida protegida')
   const xi=starters[from]??=new Set(lineup(from,'L'))
   if(C(from).accept&&sellerRatio(to,p,xi.has(p.k),null)>1)return blocked('Exige una oferta mayor')
  }
  const margin=interestMargin(to,p,context)
  // El motor elige uno de los 22 enteros de -9 a +12 con la misma probabilidad.
  const chance=Math.round(100*clamp(13-Math.ceil(-margin),0,22)/22)
  return {chance,reason:!chance?'Sin interés':from>=0&&!C(from).accept?'Sujeto a decisión manual':from<0?'Con prima mínima':'Pase y prima mínima'}
 }
}
