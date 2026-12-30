const playerName=k=>fichas[k][1]
function intrinsicPrice(p){
 const age=Math.max(.1,1-.09*Math.max(0,p.age-27)),future=p.age<=24?1+.04*Math.min(15,p.cap-p.o):1
 return Math.max(1,Math.round(120*2**((p.o-65)/3.8)*age*future*(p.pos==='POR'?.8:1)))*10000
}
function revalue(p){
 p.v=Math.max(1,Math.round(intrinsicPrice(p)*(p.priceIndex??1)*(p.formIndex26??1)*(100+(p.idealPremium||0))/100))
}
function openValuation(p){
 p.lastWindow=p.idealWindow||0
 p.idealPremium=Math.min(10,p.lastWindow)
 p.idealWindow=0
 revalue(p)
}
function entryPrice(p,value){
 p.v=Math.max(1,Math.round(value))
 p.priceIndex=p.v/(intrinsicPrice(p)*(p.formIndex26??1))
 p.idealPremium=0
}
function evolve(p,sector,j){
 let before=p.o
 if(pro().v26)valuation26(p,j)
 if(p.i<0){
  if(++p.idle>2&&p.o>65)p.o=Math.max(65,p.o-.25)
 }else{
  p.idle=0
  const [min,total,num,big]=p.period,usage=Math.min(1,min/(90*30)),c=C(p.i)
  const change=.35*(stats[p.i].o-c.base)+.25*(min?total/min-6.5:0)+.15*usage+.15*sector+.1*Math.min(4,big)
  const youth=p.age<=19?1.6:p.age<=23?1.35:p.age<=27?1.15:p.age<=30?1:p.age<=33?.8:p.age<=36?.6:p.age<=40?.4:.25
  const difficulty=p.o<70?1:p.o<80?.85:p.o<85?.65:p.o<90?.45:p.o<95?.25:.1
  if(!p.peak)p.o=dec(clamp(p.o+(change>0?change*difficulty*youth*(.15+.85*usage):change)*Number(min>0),1,p.cap))
  if(p.merit22&&!p.peak)p.o=dec(Math.min(p.cap,p.o+p.merit22))
  delete p.merit22
  p.request=p.min<j*10&&p.o>=stats[p.i].o-3||p.m<24||pro().v283&&satisfaction283(p)<20
  if(p.request&&(state.year23||p.sale23===-1))p.sale23=1
  p.period=[0,0,0,0]
 }
 if(p.o>=p.cap&&!p.peak)p.peak=season()*3+j/30
 if(p.i>=0&&p.peak&&season()*3+j/30-p.peak>6&&p.o>65)p.o=dec(Math.max(65,before-randomInt(1,3)*.25))
 p.change=dec(p.o-before);if(p.change&&tracked27(p))note20(playerName(p.k)+" · Global "+before+" → "+p.o);if(!pro().v24)p.moved=false;openValuation(p)
}
function marketStart(j){
 const u=pro()
 if(u.v24){u.mov24.push(...u.offers);for(const p of P())delete p.emocion24}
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
  if(u.v26)jerarquia24(i)
  c.base=stats[i].o;c.buy=c.swaps28=c.sell=c.games=c.gf=c.ga=0
  c.cut=0;c.before=c.ids.length
 }
 for(const p of P())if(p.i<0)evolve(p,0,j)
 if(state.year23){
  expire22(j/30)
  for(const o of u.early)if(P()[o.k].i!==o.from){o.status='Vencida';o.reason23='Contrato finalizado · presentar oferta de libre'}
 }
 u.offers=u.early
 u.early=[]
 if(state.year23)marketTick23(true,!u.v26);else settle()
 note20('Abrió el mercado. Se actualizaron los planteles y los valores.')
}
function updateStrength(i,old){
 let change=dec(teamStrength(i)-old),before=stats[i].o
 award(i,change,0);C(i).base+=stats[i].o-before
 ;(pro().adjust[journal.length+Number(!!lateKey)]??=[]).push([i,change])
 if(series[i].length>1)series[i][series[i].length-1]=[stats[i].o,stats[i].m]
}
function discard(p,expired=false,execution=false){
 if(!execution&&pro().v210&&(locked210(p)||!protectedRoster210(p.i,squad(p.i).filter(q=>q!==p))))return false
 if(pro().v283){if(preLocked283(p))unlockPre283(preRecords283()[p.pre283],'Incumplido','Salida reglamentaria anterior al acuerdo');rosterMove283(p.i,p,false)}
 if(pro().v26&&!expired&&p.i>=0&&p.years>0)money(p.i,-releaseFee26(p),'Indemnización · '+playerName(p.k),pro().j,'indemnizacion26')
 if(pro().v26)headline26(p,"Contratos","queda libre tras salir de "+nameOf(p.i))
 unpin22(p.i,p.k);delete p.sale23;delete p.review22;delete p.cut22;delete p.yearsWanted22;delete p.renew;delete p.interest22
 const c=C(p.i);c.ids.splice(c.ids.indexOf(p.k),1)
 pro().deals.push([season(),pro().j,p.k,p.i,-1,0])
 p.i=-1;p.years=0;p.idle=0;p.request=false
}
const special=()=>!!pro()?.grace22&&(season()===1||!!pro().v24)&&(pro().j<pro().grace22||pro().closing22&&pro().j===pro().grace22)
function need(i){
 if(pro().v26){const s=squad(i),a=[...new Set(positions)].map(r=>{const n=positions.filter(x=>x===r).length,players=s.filter(p=>natural(p,r));return [r,players.length<n?2:players.length<2*n?1:0,avg(players.map(p=>p.o))]});return a.sort((a,b)=>b[1]-a[1]||a[2]-b[2])[0][0]}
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
// Fase 1.1 · misma estimación deportiva para búsqueda y respuesta.
const playerWeights282={titular:35,global:25,contrato:15,oportunidad:10,division:5,proyecto:5,edad:5}
const clubWeights282={necesidad:35,utilidad:25,excedente:25,valor:10,edad:5}
const weighted282=(weights,factors)=>Math.round(sum(Object.entries(weights).map(([k,w])=>w*clamp(factors[k],0,1))))
const accepts282=chance=>Math.random()*100<chance
function marketContext282(standings=pro().standings){return {standings,rosters:new Map()}}
function roleFit282(i,p,out,context){
 const roster=context?.rosters?(context.rosters.get(i)||context.rosters.set(i,squad(i)).get(i)):squad(i)
 let best={role:p.pos,rank:99,count:0,slots:1,value:.10,need:.10,label:'Excedente'}
 for(const r of roles26){
  if(!natural(p,r)||(p.pos==='POR')!==(r==='POR'))continue
  const slots=positions.filter(x=>x===r).length
  let count=0,ahead=0
  for(const a of roster)if(a.k!==p.k&&a.k!==out?.k&&natural(a,r)&&(a.pos==='POR')===(r==='POR')){
   count++;if(a.o>p.o||a.o===p.o&&a.k<p.k)ahead++
  }
  const value=ahead<slots?1:ahead<2*slots?.72:ahead<3*slots?.42:.12
  const need=count<slots?1:count<2*slots?.9:ahead<slots?.62:ahead<2*slots?.45:.12
  const label=ahead<slots?'Titular probable':ahead<2*slots?'Relevo / rotación':ahead<3*slots?'Suplente':'Excedente'
  if(value>best.value||value===best.value&&need>best.need)best={role:r,rank:ahead,count,slots,value,need,label}
 }
 return best
}
function playerAssessment282(i,p,{out=null,bonus=fee(p),years=1,carry=false,context=null,freeTerms=false}={}){
 const fit=roleFit282(i,p,out,context),from=p.i
 let opportunity=from<0||p.request?1:[1,.90,.75,.50,.15,.10][p.rol24??3]
 if(pro().v283&&from>=0&&!p.request)opportunity=clamp(opportunity+(50-satisfaction283(p))/200,0,1)
 const [low,high]=freeTerms?[20,40]:feeRange(p),range=Math.max(1,fee(p,high)-fee(p,low))
 const contract=carry?.80:clamp(.75+.20*(bonus-fee(p,low))/range+.05*(p.age<30?years/3:1/years),0,1)
 const place=(context?.standings||pro().standings)[i],d=div(i)
 const project=Number.isFinite(place)&&place>0?clamp(1-(place-1)/50,.15,1):.55
 const factors={titular:fit.value,global:clamp(.85+(p.o-stats[i].o)/25,.10,1),contrato:contract,oportunidad:opportunity,
  division:from<0?.80:clamp(1-Math.max(0,d-div(from))/12,0,1),proyecto:project,
  edad:p.age<=23||p.age>=32?.35+.65*fit.value:.65+.35*fit.value}
 return {chance:weighted282(playerWeights282,factors),factors,fit}
}
function clubAssessment282(i,incoming,outgoing,cashPaid=0,context=null){
 const fit=roleFit282(i,incoming,outgoing,context),departure=roleFit282(i,outgoing,null,context)
 const actual=outgoing.rol24??null
 const surplus=actual==null?1-departure.value*.9:[1,.90,.65,.50,.15,.08][actual]
 const utility=clamp(.75*fit.value+.25*clamp(.85+(incoming.o-stats[i].o)/25,.10,1),0,1)
 const balance=incoming.v-outgoing.v-cashPaid,base=Math.max(1,incoming.v,outgoing.v)
 const potential=a=>clamp((a.cap-a.o)/20,0,1)*.5+clamp((36-a.age)/18,0,1)*.5
 const factors={necesidad:fit.need,utilidad:utility,excedente:surplus,valor:clamp(.90+balance/base,0,1),edad:clamp(.65+potential(incoming)-potential(outgoing),0,1)}
 return {chance:weighted282(clubWeights282,factors),factors,fit}
}
function swapAssessment282(o,context=null){
 const p=P()[o.k],q=P()[o.swap],carry=swapCarry27(o)
 return {buyer:clubAssessment282(o.to,p,q,o.cost+(o.bonus||0)+(o.contract22||0),context),seller:clubAssessment282(o.from,q,p,-o.cost+(o.otherBonus||0)+(o.otherContract22||0),context),
  player:playerAssessment282(o.to,p,{out:q,carry,bonus:bonusOf(o),years:o.years22||1,context}),
  other:playerAssessment282(o.from,q,{out:p,carry,bonus:o.otherBonus,years:o.years22||1,context})}
}
function playerBid282(o,context=null){
 return playerAssessment282(o.to,P()[o.k],{out:P()[o.swap],carry:swapCarry27(o),bonus:bonusOf(o),years:o.years22||1,context})
}
function playerResponses282(o,context=null){
 const p=P()[o.k],q=P()[o.swap],a=playerBid282(o,context)
 const b=q?playerAssessment282(o.from,q,{out:p,carry:swapCarry27(o),bonus:o.otherBonus,years:o.years22||1,context}):null
 const yes=accepts282(a.chance),other=!b||accepts282(b.chance)
 return [!yes?playerName(p.k)+' ('+a.chance+' %)':'',!other?playerName(q.k)+' ('+b.chance+' %)':''].filter(Boolean).join(' y ')
}
function assessmentText282(a,weights){
 const names={titular:'Titularidad',global:'Global relativo',contrato:'Contrato',oportunidad:'Falta de oportunidades',division:'División',proyecto:'Proyecto',edad:'Edad / potencial',necesidad:'Necesidad',utilidad:'Utilidad',excedente:'Excedente',valor:'Valor económico'}
 return a.chance+' % · '+a.fit.label+' · '+Object.entries(weights).map(([k,w])=>names[k]+' '+number20(Math.round(a.factors[k]*w*10)/10)+'/'+w).join(' · ')
}

const quota28=(i,swap=false)=>swap?(C(i).swaps28??0):C(i).buy
const quotaText28=i=>quota28(i)+'/4 compras o libres · '+quota28(i,true)+'/4 intercambios'+(pro().v283&&preQuota283(i)?' · '+preQuota283(i)+' cupo(s) reservado(s) por precontrato':'')
function ensureMarket28(){
 const u=pro()
 if(!u.v24)return
 const completed=Array(651).fill(0)
 for(const o of u.offers)if(o.status==='Aceptada'&&o.swap!=null&&ids.includes(o.to)&&ids.includes(o.from)){completed[o.to]++;completed[o.from]++}
 for(const i of ids){
  const c=C(i)
  if(c.swaps28==null){c.swaps28=Math.min(c.buy,completed[i]);c.buy-=c.swaps28}
  if(!Number.isSafeInteger(c.buy)||c.buy<0||!Number.isSafeInteger(c.swaps28)||c.swaps28<0)throw Error('Cupos de mercado inválidos')
 }
}
function eligible(i,out,inc,projected=false,pre=false,bank=false){
 if(pro().v210&&(locked210(out)||locked210(inc)&&!(bank&&bankHeld210(inc))))return false
 const c=C(i),reserved=pro().v283?preReservations283(i,inc?.k):[],n=c.ids.length+Number(!!inc)-Number(!!out)
 if(pro().v283&&(inc&&(!pre&&preLocked283(inc)||n+reserved.length>35)||out&&!pre&&preLocked283(out)))return false
 if(inc&&!fifaCompatible28(inc.k))return false
 if(pro().v24){if(n>35||n<18&&(!inc||n<=c.ids.length)||inc&&!projected&&quota28(i,!!out)+(pro().v283&&!out?preQuota283(i,pre?inc.k:-1):0)>=4)return false}
 else if(n<18&&(!inc||n<=c.ids.length)||!projected&&(inc&&n>24||inc&&c.buy>=3&&!special()||out&&c.sell>=3&&!c.renewing&&!(special()&&excess22(i))))return false
 const a=squad(i).filter(p=>p!==out)
 if(inc)a.push(inc)
 if(pro().v210&&out&&!protectedRoster210(i,a))return false
 const g=a.filter(p=>p.pos==='POR').length
 if(g<Math.min(2,squad(i).filter(a=>a.pos==='POR').length)||inc?.pos==='POR'&&g+reserved.filter(o=>P()[o.k].pos==='POR').length>(pro().v24?3:2))return false
 if(out)for(const r of new Set(positions)){
  const min=r==='DFC'||r==='MC'?2:1
  if(natural(out,r)&&a.filter(p=>natural(p,r)).length<min&&!(special()&&c.ids.length>(pro().v24?35:24)&&a.some(p=>natural(p,r))))return false
 }
 return true
}
// Las ofertas nuevas separan el dinero del vendedor y la prima del jugador.
// Las propuestas de 2.0.2 conservan el importe y las condiciones originales.
const feeRange=p=>p.i<0?[20,40]:[15,30]
const fee=(p,percent=feeRange(p)[0])=>Math.round(p.v*percent/100)
const signingCost=p=>(p.i<0?0:p.v)+fee(p)+annualFee22(p.v)
const bonusOf=o=>o.bonus??(o.from<0?o.cost:0)
const purchaseOf=o=>o.from<0?0:o.cost
const totalOf=o=>purchaseOf(o)+bonusOf(o)+(o.contract22||0)
const sellerNet=o=>purchaseOf(o)-(o.otherBonus||0)-(o.otherContract22||0)
const directPrice=(free,cost,bonus)=>Math.round(free?bonus*5:(cost+bonus*100/15)/2)
// El pago positivo va del club que recibe al primer jugador al club que lo entrega.
function swapPrices(first,other,cost){
 const a=other>first?Math.max(first,Math.round((first+other+cost)/2)):first
 const b=first>other?Math.max(other,Math.round((other+first-cost)/2)):other
 return [a,b]
}
const nextWindow=()=>[30,60,90].find(j=>j>pro().j)
const mayPlan=p=>(!pro().v210||!locked210(p))&&(!pro().v283||!preLocked283(p))&&(!pro().v24||!p.moved)&&!windowOpen()&&!!nextWindow()&&p.i>=0&&p.sale23!==-1&&(p.years===1||p.sale23===1)
const contractTerms27=p=>[p.years,p.window22,p.next22]
const equalTerms27=(p,terms)=>Array.isArray(terms)&&contractTerms27(p).every((v,n)=>v===terms[n])
const swapCarry27=o=>o.carry27===true
function possible(o){
 const {to,from,k,swap,cost}=o,p=P()[k],q=P()[swap]
 return !!p&&(!pro().v210||!locked210(p)&&!locked210(q)&&(!costlyBlocked210(to)||totalOf(o)<=0)&&(!q||!costlyBlocked210(from)||sellerNet(o)>=0))&&fifaCompatible28(p.k)&&(!q||fifaCompatible28(q.k))&&windowOpen()&&p.sale23!==-1&&q?.sale23!==-1&&p.i===from&&from!==to&&!p.moved&&(!q||!q.moved&&q.i===to&&from>=0)&&
  (!swapCarry27(o)||q&&equalTerms27(p,o.terms27)&&equalTerms27(q,o.otherTerms27))&&
  (totalOf(o)<=0||C(to).cash>=totalOf(o))&&(sellerNet(o)>=0||from>=0&&C(from).cash>=-sellerNet(o))&&
  eligible(to,q,p)&&(from<0||eligible(from,p,q))
}
function offer(to,k,cost,swap=null,bonus=null,years=1){
 const p=P()[k];if(!p||pro().v210&&(locked210(p)||locked210(P()[swap]))||!fifaCompatible28(k)||swap!=null&&!fifaCompatible28(swap)||pro().v283&&(preLocked283(p)||preLocked283(P()[swap])))return false
 const from=p.i,early=!windowOpen(),carry=!!pro().v26&&swap!=null
 if(!carry&&![1,2,3].includes(years))return false
 if(from===to||early&&(!mayPlan(p)||swap!=null)||from<0&&swap!=null)return false
 const [low,high]=feeRange(p)
 if(swap!=null){
  if(!P()[swap]||P()[swap].i!==to)return false
  bonus=carry?0:fee(p,20)
 }
 else{
  bonus??=fee(p)
  if(!Number.isSafeInteger(bonus)||bonus<fee(p,low)||bonus>fee(p,high))return false
 }
 if(from<0)cost=0
 const o={to,k,from,cost,swap,bonus,reference:p.v,years22:carry?p.years:years,contract22:carry?0:annualFee22(p.v,years),status:'Pendiente'}
 if(swap!=null){
  const q=P()[swap];o.otherReference=q.v;o.otherBonus=carry?0:fee(q,20);o.otherContract22=carry?0:annualFee22(q.v,years)
  if(carry){o.carry27=true;o.terms27=contractTerms27(p);o.otherTerms27=contractTerms27(q)}
 }
 const list=early?pro().early:pro().offers
 if(pro().v24&&(p.moved||list.filter(a=>a.to===to).length>=15))return false
 if(pro().v210&&(costlyBlocked210(to)&&totalOf(o)>0||qBlocked210(o))||!Number.isSafeInteger(cost)||!Number.isSafeInteger(totalOf(o))||cost<0&&swap===null||
    list.some(a=>a.k===k&&a.to===to&&a.status!=='Cancelada'))return false
 if(early){
  if(C(to).cash<totalOf(o))return false
  o.openAt=nextWindow()
 }else if(!possible(o))return false
 if(pro().v24){o.fecha24=yr().day;o.ventana24=early?nextWindow():special()?0:Math.floor(pro().j/30)*30}
 list.push(o)
 if(pro().v24)for(const [a,d] of [[p,to],[P()[swap],from]])if(a&&pro().v26)headline26(a,"Mercado","recibió una oferta de "+nameOf(d),0,d);else if(a?.o>80)titular25(nameOf(d)+' presenta una oferta por '+playerName(a.k)+' · Global '+a.o)
 return true
}
function sellerRatio(to,p,starter,q){
 if(pro().v26)return priceRatio26(to,p,q)
 const from=p.i,c=C(from)
 let ratio=special()&&c.ids.length>(pro().v24?35:24)?.65:p.request?.8:starter?(p.o>stats[from].o+3?1.65:1.27):.95
 if(level(to,from,state.days.length))ratio+=.35
 if(p.sale23===1)ratio-=.2
 if(p.years===1)ratio-=.08
 if(c.cash<0)ratio-=pro().v24&&c.cash<-.3*teamValue(from)?.2:.08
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
 if(!o.agreed23){
  const rejected=pro().v26?playerResponses282(o):wants(p,to)&&(!q||wants(q,from))?'':'Jugador'
  let response=!rejected
  if(from>=0&&!manual){
   if(pro().v26&&q)response=response&&accepts282(clubAssessment282(from,q,p,-cost).chance)
   else response=response&&cost+(q?.v||0)>=p.v*sellerRatio(to,p,lineup(from,'L').includes(k),q)
  }
  if(!response){o.status='Rechazada';o.reason23=rejected?'Rechazó el destino: '+rejected:'El club rechazó la propuesta';return}
 }
 const old=teamStrength(to),prev=from>=0?teamStrength(from):0,carry=swapCarry27(o)
 // Premio sobre el valor y el global ANTES de la incorporación, no financia la oferta.
 const signing=pro().v26?signingReward27(to,p):0,otherSigning=pro().v26&&q?signingReward27(from,q):0
 if(pro().v24){llegada24(p,to,q);if(q)llegada24(q,from,p)}
 function move(a,i,v){
  if(pro().v26)headline26(a,"Mercado",(carry?"se incorporó con contrato vigente a ":"firmó con ")+nameOf(i)+(a.i>=0?" desde "+nameOf(a.i):" como libre"),10+(a.i>=0?Math.abs(gap22(a.i,i)):0),i)
  pro().deals.push([season(),pro().j,a.k,a.i,i,v])
  if(a.i>=0){if(pro().v283)rosterMove283(a.i,a,false);unpin22(a.i,a.k);let c=C(a.i);c.ids.splice(c.ids.indexOf(a.k),1);c.sell++}
  C(i).targets=C(i).targets.filter(k=>k!==a.k)
  C(i).ids.push(a.k);if(pro().v24&&q)C(i).swaps28=(C(i).swaps28??0)+1;else C(i).buy++;a.i=i;a.moved=true;if(!carry)a.years=o.years22||1;a.request=false;a.idle=0;if(!pro().v24)a.m=55
  if(pro().v283)rosterMove283(i,a,true);if(!carry){a.window22=pro().v24&&special()?0:Math.max(1,Math.floor(pro().j/30));a.next22=season()+1}a.idleGames22=0
  delete a.sale23;delete a.renew;delete a.yearsWanted22;delete a.cut22;delete a.review22;delete a.interest22
  if(!carry)money(i,-(a===p?o.contract22:o.otherContract22),'Contrato · '+playerName(a.k)+' · '+a.years+' año(s)',pro().j,'contrato')
 }
 move(p,to,purchaseOf(o));if(q)move(q,from,-cost)
 if(from>=0)money(to,-cost,(carry?'Compensación de intercambio · ':'Pase · ')+playerName(k),pro().j,'pases')
 money(to,-bonusOf(o),'Prima · '+playerName(k),pro().j,'primas')
 if(o.bonus!=null){
  if(q){
   money(from,-o.otherBonus,'Prima · '+playerName(q.k),pro().j,'primas')
   if(!carry){const values=swapPrices(p.v,q.v,cost)
   if(values[0]!==p.v)entryPrice(p,values[0])
   if(values[1]!==q.v)entryPrice(q,values[1])}
   o.otherValue=q.v
   pro().deals.at(-1).push(o.otherBonus,q.v,...(carry?[o.otherTerms27.slice()]:[]))
  }else entryPrice(p,directPrice(from<0,cost,o.bonus))
 }
 o.newValue=p.v
 pro().deals[pro().deals.length-(q?2:1)].push(bonusOf(o),p.v,...(carry?[o.terms27.slice()]:[]))
 updateStrength(to,old)
 if(from>=0){money(from,cost,(carry?'Compensación de intercambio · ':'Venta · ')+playerName(k),pro().j,'pases');updateStrength(from,prev)}
 if(pro().v24){jerarquia24(to);if(from>=0)jerarquia24(from);o.firma24=yr().day;for(const a of [p,q])if(!pro().v26&&a?.o>80)titular25(playerName(a.k)+" firma con "+nameOf(a.i)+" · Global "+a.o)}
 if(signing)sports22(to,signing,'Patrocinio · Incorporación destacada · '+playerName(k),pro().j)
 if(otherSigning)sports22(from,otherSigning,'Patrocinio · Incorporación destacada · '+playerName(q.k),pro().j)
 o.status='Aceptada'
 for(const rival of pro().offers)if(rival.status==='Pendiente'&&(rival.k===k||rival.swap===k||q&&(rival.k===q.k||rival.swap===q.k)))rival.status='Rechazada'
 if(tracked27(p,from)||fav(to)||fav(from)||p.o>=82)note20(playerName(k)+' se incorpora a '+nameOf(to))
}
function visibility(p){return (p.idealWindow||0)+(p.lastWindow||0)}
function autoMarket(early=false){
 if(pro().v26)return autoMarket26(early)
 const u=pro(),pool=eligiblePlayers28().filter(p=>early?mayPlan(p):p.sale23!==-1&&!p.moved&&(p.i<0||p.sale23===1||p.request||special()&&C(p.i).ids.length>(u.v24?35:24)||p.min<u.j*28||Math.random()<1-.93**(1+visibility(p))))
 const byRole={}
 for(const r of new Set(positions))byRole[r]=pool.filter(p=>natural(p,r))
 for(const i of ids){
  const c=C(i)
  if(u.v24){
   if(c.cash<0){
    const severity=-c.cash/teamValue(i)
    if(severity>=.05&&c.auto){
     const spare=squad(i).filter(p=>!p.moved&&p.sale23!==-1&&eligible(i,p,null)).sort((a,b)=>a.min-b.min||b.v-a.v)
     for(const p of spare.slice(0,severity>=.30?6:severity>=.15?3:1))p.sale23=1
    }
    continue
   }
   if(!c.auto||c.ids.length>=35||!early&&c.buy>=4&&!(special()&&c.ids.length<18)||(early?u.early:u.offers).filter(a=>a.to===i).length>=15)continue
  }else if(!c.auto||(early?c.ids.length>=24:c.buy>=3&&!special()||c.ids.length>=24))continue
  const r=need(i),list=byRole[r]
  let opts=[]
  for(let t=0;t<60;t++){
   const p=pick(list)
   if(!p||p.i===i||p.o<stats[i].o-6||p.o>stats[i].o+8)continue
   if(p.years===1||p.sale23===1){p.interest22??=[];if(!p.interest22.includes(i)&&p.interest22.length<6)p.interest22.push(i)}
   const cost=p.i<0?0:Math.round(p.v*(p.request?.95:1.1))
   if(cost+fee(p)<=c.cash||p.request&&!early)opts.push([p,cost])
  }
  const priority=p=>p.o+(p.sale23===1?4:0)+Math.log2(1+visibility(p))
  for(const [p,cost] of opts.sort((a,b)=>priority(b[0])-priority(a[0]))){
   if(!early&&p.request&&p.i>=0&&C(p.i).ids.length<=(u.v24?35:24)){
    let target=need(p.i)
    const q=squad(i).filter(a=>a.sale23!==-1&&!a.moved&&natural(a,target)&&a.o>=p.o-5).sort((a,b)=>a.min-b.min)[0]
    if(q&&offer(i,p.k,cost-q.v,q.k))break
   }
   const [lo,hi]=feeRange(p)
   const budget=Math.max(0,c.cash-cost-annualFee22(p.v))
   const bonus=Math.min(budget,fee(p,randomInt(lo,hi)))
   if(offer(i,p.k,cost,null,bonus,randomInt(1,3)))break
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
 const wasOpen=windowOpen(),openingPeriod=special()
 u.j=j
 const financeAdvanced=u.v210&&leagueFinance210()
 if(wasOpen){
  u.closing22=true
  try{
   if(state.year23){
     if(openingPeriod&&(!u.v26||j!==u.grace22))autoMarket()
     // En el calendario actual no se encadenan varias respuestas en un solo cierre.
     marketTick23(true,!u.v26&&(openingPeriod?j===u.grace22:[34,64,94].includes(j)))
     if(!u.v26&&openingPeriod&&j===u.grace22)for(let pass=0;pass<2;pass++){autoMarket();marketTick23(true,true)}
    }
    else if(openingPeriod){for(let pass=0;pass<3;pass++){autoMarket();settle()}}
   else settle()
  }finally{delete u.closing22}
 }
 if(!u.v24)progressVenues()
 if(j===32&&u.legacyCut22){for(const i of ids)trim22(i);u.legacyCut22=false}
 if(openingPeriod&&j===u.grace22){
  for(const o of u.offers)if(o.status==='Pendiente')o.status='Vencida'
  if(!u.v24)for(const i of ids)trim22(i)
  note20(u.v24?'Cerró el mercado inicial.':'Regularización inicial cerrada · Consultá Liberados en Dirección deportiva.')
 }
 if(!state.year23&&[34,64,94].includes(j))expire22((j-4)/30)
 if([29,59,89].includes(j))autoMarket(true)
 if(opening(j))marketStart(j)
 if(windowOpen()&&!special())autoMarket()
 else if([34,64,94].includes(j)){
  for(const o of u.offers)if(o.status==='Pendiente')o.status='Vencida'
  note20('Cerró el mercado · '+u.offers.filter(o=>o.status==='Aceptada').length+' operaciones')
 }
 if(financeAdvanced)bankTick210(wasOpen)
 if(u.v283)autoPre283()
}
function annual(){
 const u=pro()
 if(u.v283){coachAnnual283();for(const o of preRecords283())if(o.status==='Pendiente')unlockPre283(o,'Rechazado','Temporada concluida')}
 if(u.v26)archiveAwards26()
 u.archives.push(P().map(p=>[p.i,p.o,p.apps,p.min,p.g,p.a,p.apps?dec(p.marks/p.apps):0]))
 if(u.v24)cierre24()
 coachRenew22()
 for(const i of ids){
  const c=C(i)
  c.stage=c.big=0
  compress22(i)
 }
 for(const p of P()){
  p.ideal=0;p.age++;p.energy=100;p.m=dec((p.m+50)/2);p.idleGames22=0;delete p.interest22;p.yellow={};Object.assign(p,emptySeason())
 }
 u.statCoverage={prior:0,mixed:false}
 u.j=0;u.offers=[];u.logs=[];u.adjust={};u.details={};u.frozen={}
}

// Probabilidad condicional de compra directa. Una consulta no consume azar ni
// cambia el mercado. En cada búsqueda se reutilizan los cálculos de cada club.
function arrivalBlock27(to,p,projected,proposalCount=pro().offers.filter(o=>o.to===to).length){
 const c=C(to),reasons=[]
 if(c.ids.length>=35)reasons.push('plantel completo')
 if(!projected&&quota28(to)+(pro().v283?preQuota283(to):0)>=4)reasons.push('límite de compras/libres')
 if(pro().v283&&c.ids.length+preReservations283(to).length>=35&&!reasons.includes('plantel completo'))reasons.push('plazas reservadas por precontrato')
 if(!projected&&proposalCount>=15)reasons.push('límite de propuestas')
 if(p.pos==='POR'&&squad(to).filter(a=>a.pos==='POR').length>=3)reasons.push('cupo de arqueros')
 return reasons.join(', ')
}
function scoutingContext(to){
 const projected=!windowOpen(),standings=projected?[]:pro().standings
 if(projected)for(let d=1;d<=13;d++)rank(d).forEach((i,n)=>standings[i]=n+1)
 const roles=[],starters=[],proposals=pro().offers.filter(o=>o.to===to),sent=new Set(proposals.map(o=>o.k))
 const context={...marketContext282(standings),role:i=>roles[i]??=need(i)}
 return p=>{
  const from=p.i
  const blocked=reason=>({chance:0,reason})
  if(!fifaCompatible28(p.k))return blocked('No compatible con FIFA 19')
  if(pro().v210&&locked210(p))return blocked(bankHeld210(p)?'En custodia bancaria':'Jugador en garantía')
  if(p.sale23===-1)return blocked('Intransferible')
  if(pro().v283&&preLocked283(p))return blocked('Precontrato firmado')
  if(from===to)return {chance:null,reason:'En tu plantel'}
  if(!pro().v26&&p.o>stats[to].o+10)return blocked('Global demasiado alto')
  if(pro().v24&&p.moved)return blocked("Ya se incorporó esta temporada")
  if(!projected&&(p.moved||sent.has(p.k)))return blocked(p.moved?'Ya cambió de club':'Ya hay una oferta')
  if(C(to).cash<(pro().v26&&from>=0?candidatePrice26(to,p)+fee(p)+annualFee22(p.v):signingCost(p)))return blocked('Falta presupuesto')
  const restriction=pro().v26?arrivalBlock27(to,p,projected,proposals.length):''
  if(!eligible(to,null,p,projected)&&!restriction)return blocked('Sin cupo de llegada')
  if(from>=0){
   if(!eligible(from,p,null,projected))return blocked('Salida protegida')
   const xi=starters[from]??=new Set(lineup(from,'L'))
   if(!pro().v26&&C(from).accept&&sellerRatio(to,p,xi.has(p.k),null)>1)return blocked('Exige una oferta mayor')
  }
  if(pro().v26){
   const a=playerAssessment282(to,p,{context}),why=a.fit.label+' · '+(from<0?'Con prima mínima':'Pase sugerido y prima mínima')+(from>=0&&!C(from).accept?' · decisión manual del club':from>=0?' · sujeto al club':'')
   return {chance:a.chance,reason:restriction?'Condicional · '+restriction+' · '+why:why,...(restriction?{blockedNow:true,restriction}:{})}
  }
  const margin=interestMargin(to,p,context)
  // El motor elige uno de los 22 enteros de -9 a +12 con la misma probabilidad.
  const chance=Math.round(100*clamp(13-Math.ceil(-margin),0,22)/22)
  const reason=!chance?'Sin interés':from>=0&&!C(from).accept?'Sujeto a decisión manual':from<0?'Con prima mínima':pro().v26?'Pase sugerido y prima mínima':'Pase y prima mínima'
  return {chance,reason:restriction&&chance?'Condicional · '+restriction+' · objetivo futuro':reason,...(restriction?{blockedNow:true,restriction}:{})}
 }
}
