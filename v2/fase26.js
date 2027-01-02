// LUF 2.6 · reglas prospectivas. El historial deportivo y contable no se reescribe.
const active26=()=>!!pro()?.v26
function ensure26(){
 const u=pro()
 if(!u?.v24||u.v26)return
 u.v26={since:[season(),yr()?.day||0],original:{},manual:{},climate:{},award:{},awardHistory:[],coverage:[season(),yr()?.day||1],release:[]}
 // Un saldo histórico se conserva. El primer partido usa el saldo disponible si falta la referencia.
 for(const i of ids){
  const c=C(i)
  c.debtBase26=c.cash;c.refi26=null;c.refiYear26=0
  c.base25=0;c.ayuda24=0
  c.startValue26=teamValue(i);c.startCash26=c.inicial24??c.cash;actualRole26(i)
 }
 for(const p of P()){p.startO26=p.o;p.valuePeriod26=p.period.slice()}
 boardStart26()
 ensure283()
}
function newYear26(){
 if(!active26())return
 const a=pro().v26
 a.original={};a.manual={};a.climate={};a.award={};a.coverage=[season(),1]
 for(const p of P()){p.startO26=p.o;if(season()>1){valuation26(p,0);openValuation(p)}}
 for(const i of ids){const c=C(i);c.startValue26=teamValue(i);c.startCash26=c.cash;c.debtBase26=c.cash;delete c.board26;delete c.lastLeagueDT283;delete c.lastCrownDT283}
 boardStart26()
}
function validate26(){
 if(!active26())return
 const a=pro().v26
 if(!a.original||!a.manual||!a.climate||!a.award||!Array.isArray(a.awardHistory)||!Array.isArray(a.coverage))throw Error('Registro 2.6 incompleto')
 for(const c of pro().clubs){
  if(!Number.isFinite(c.debtBase26)||!Number.isFinite(c.startCash26)||!Number.isFinite(c.startValue26)||!c.board26||!Number.isInteger(c.board26.rank))throw Error('Finanzas 2.6 inválidas')
  if(c.refi26&&(!Number.isFinite(c.refi26.left)||c.refi26.left<0||!Number.isInteger(c.refi26.matches)||c.refi26.matches<0||c.refi26.matches>100||!Number.isFinite(c.refi26.due??0)||(c.refi26.due??0)<0||(c.refi26.due??0)>c.refi26.left))throw Error('Refinanciación inválida')
 }
 for(const p of P())if(p.formIndex26!=null&&(!Number.isFinite(p.formIndex26)||p.formIndex26<.7-1e-8||p.formIndex26>1.3+1e-8))throw Error('Valoración inválida')
}
// País completo, no meteorología en tiempo real. Países no clasificados: templado.
const climates26=[
 ['cold','Noruega|Suecia|Finlandia|Islandia|Rusia|Canadá|Estonia|Letonia|Lituania|Bielorrusia|Bielorusia|Ucrania|Mongolia|Kazajistán|Kirguistán|Groenlandia|Islas Feroe'],
 ['cool','Dinamarca|Inglaterra|Escocia|Gales|Irlanda|Irlanda del Norte|República de Irlanda|Alemania|Polonia|Austria|Suiza|República Checa|Chequia|Eslovaquia|Países Bajos|Bélgica|Luxemburgo|Hungría|Eslovenia|Rumania|Rumanía|Serbia|Croacia|Bosnia y Herzegovina|Bulgaria|Japón|Corea del Sur|Corea del Norte|China|Estados Unidos'],
 ['med','España|Portugal|Italia|Grecia|Turquía|Chipre|Malta|Francia|Mónaco|Israel|Albania|Montenegro|Macedonia del Norte|Macedonia|Georgia|Armenia|Azerbaiyán'],
 ['dry','Arabia Saudita|Catar|Qatar|Emiratos Árabes Unidos|Kuwait|Baréin|Bahréin|Omán|Yemen|Irak|Irán|Jordania|Siria|Egipto|Libia|Argelia|Marruecos|Túnez|Mauritania'],
 ['tropic','Brasil|Colombia|Ecuador|Venezuela|Perú|Bolivia|Paraguay|Guyana|Surinam|México|Guatemala|Belice|Honduras|El Salvador|Nicaragua|Costa Rica|Panamá|Cuba|Haití|República Dominicana|Jamaica|Trinidad y Tobago|Puerto Rico|India|Bangladés|Bangladesh|Tailandia|Vietnam|Indonesia|Malasia|Singapur|Filipinas|Camboya|Laos|Myanmar|Sri Lanka|Nigeria|Ghana|Camerún|Costa de Marfil|Senegal|Congo|RD Congo|República Democrática del Congo|Gabón|Guinea|Guinea Ecuatorial|Kenia|Uganda|Tanzania|Angola|Mozambique|Madagascar|Etiopía|Sudán|Sudán del Sur|Benín|Togo|Burkina Faso|Malí|Níger|Chad|Sierra Leona|Liberia|Gambia|Guinea-Bisáu|Ruanda|Burundi|Somalia|Zambia|Zimbabue|Malaui|Papúa Nueva Guinea|Fiyi|Samoa|Tonga|Islas Salomón|Vanuatu|Tahíti|Seychelles|Mauricio|Comoras|Maldivas'],
 ['south','Argentina|Uruguay|Chile|Australia|Nueva Zelanda|Sudáfrica|Lesoto|Esuatini|Suazilandia|Namibia|Botsuana']
]
const zone26=new Map(climates26.flatMap(([z,n])=>n.split('|').map(s=>[s,z])))
function climate26(home,away,day,neutral=false){
 if(neutral||!day||home===away)return 0
 const a=zone26.get(home)||'cool',b=zone26.get(away)||'cool'
 if(a===b)return 0
 const m=new Date(Date.UTC(2025,0,day)).getUTCMonth()+1
 const winter=m===12||m<=2,summer=m>=6&&m<=8
 if(a==='cold'&&winter)return ({tropic:3,dry:3,med:2,south:2,cool:1})[b]||0
 if(a==='cool'&&winter)return ({tropic:1,dry:1,med:.5,south:1})[b]||0
 if(a==='dry'&&summer)return ({cold:3,cool:2,med:1,south:2,tropic:.5})[b]||0
 if(a==='med'&&summer)return ({cold:1,cool:.5,south:1})[b]||0
 if(a==='tropic')return ({cold:2,cool:1,south:summer?.5:1,med:1,dry:.5})[b]||0
 if(a==='south')return summer?({tropic:1,dry:1,med:.5})[b]||0:winter?({cold:2,cool:1})[b]||0:0
 return 0
}
function clubClimate26(x,y,c){return active26()?climate26(country(x),country(y),yr()?.day,c===9):0}
function rememberSim26(key,r,x,y,neutral){
 if(!active26())return
 const a=pro().v26
 if(r&&!r[2]&&!a.original[key])a.original[key]=r.slice(0,2)
 if(r&&!r[2]){const bonus=climate26(country(x),country(y),yr().day,neutral);if(bonus)a.climate[key]=bonus;else delete a.climate[key]}
}
function scoreMap26(kind){
 return kind==='L'?state.scores:kind==='F'?state.tour.scores:kind==='C'?state.crown?.scores:yr().alt.scores
}
function currentMatches26(i){
 if(!active26()||!yr())return []
 const h=yr(),out=[]
 if(h.phase===3){
  // dates22 está alineado con los informes, también para los aplazados.
  for(let n=allReports.length-1;n>=0&&pro().dates22[n]===h.day;n--){
   const a=allReports[n]
   for(const e of a.rows)if(e.x===i||e.y===i)out.push({...e,key:(a.type==='league'||a.type==='cup'?'L':a.type==='champions'?'C':a.type.startsWith('alt')?'A':'F')+'-'+a.date+'-'+e.k,label:a.label,official:true})
  }
 }else{
  for(const {kind,d} of fixtures23(h.day)){
   const a=games23(kind,d)||[],scores=scoreMap26(kind)
   const k=a.findIndex(v=>v[0]===i||v[1]===i)
   if(k<0)continue
   const [x,y]=a[k],key=kind+'-'+d+'-'+k
   if(h.res[key])continue
   out.push({x,y,k,key,label:label13(kind,d),r:scores?.[k]})
  }
  for(const [key,r] of reservations23(h.day))if(r.x===i||r.y===i)out.push({x:r.x,y:r.y,key,label:'Aplazado · '+sheetLabel(key),r:h.late[key]})
 }
 return out
}
function matchLine26(i,e){
 const r=e.r,n=e.x===i?0:1,score=r?r[n]+' – '+r[1-n]:'Pendiente de simulación'
 const result=e.official?'Cerrado':r?r[2]?'Manual provisional':'Simulado provisional':'Programado'
 const b=e.key?pro().v26.climate[e.key]:null
 return '<div class="match26"><small>'+esc(e.label)+'</small><div class="matchTeams29 '+(r?'':'pending29')+'">'+club(i)+' <b>'+score+'</b> '+club(e.x===i?e.y:e.x)+'</div><small>'+result+(b?' · Localía climática +'+b:'')+'</small></div>'
}
function dayClub26(i){
 if(!active26()||!yr())return ''
 const matches=currentMatches26(i)
 if(matches.length)return '<article><h3>'+date22(yr().day)+' · Partido de la fecha</h3>'+matches.map(e=>matchLine26(i,e)).join('')+'</article>'
 const last=log13.findLast(e=>e.x===i||e.y===i)
 return '<article><h3>'+date22(yr().day)+' · Sin partido disputado/programado</h3>'+(last?'<small>Último resultado oficial</small>'+matchLine26(i,{...last,official:true}):'Sin resultados todavía.')+'</article>'
}
function retrieveOriginal26(key,r){
 if(!active26())return null
 return pro().v26.original[key]||(r&&!r[2]?r.slice(0,2):null)
}
function matchScore26(key){
 if(!yr())return null
 const [kind,d,k]=key.split('-')
 return yr().late[key]??scoreMap26(kind)?.[k]
}
function handicap26(r){return [Math.max(0,r[0]-r[1]),Math.max(0,r[1]-r[0])]}
function fifaControls26(form,key,x,y,stored){
 if(!active26()||typeof document.createElement!=='function')return
 const a=pro().v26,prev=a.manual[key],original=retrieveOriginal26(key,matchScore26(key)),hand=original?handicap26(original):null
 const panel=document.createElement('div')
 panel.className='fifa26'
 panel.innerHTML=(!$('side')?'<label>¿Qué equipo manejaste?<select id="side">'+op20('','Sin asignar',prev?.club==null)+[x,y].map(i=>op20(i,nameOf(i),prev?.club===i)).join('')+'</select></label>':'')+
 (original?'<p>Simulación original: '+original.join(' – ')+'</p><label>Modo de registro <select id="mode26">'+op20('direct','Marcador directo',prev?.mode!=='difference')+op20('difference','Diferencia de goles',prev?.mode==='difference')+'</select></label><small>En FIFA empezá '+hand.join(' – ')+'. Introducí el resultado final incluyendo esa ventaja; los goles que no identifiques se asignan a participantes del encuentro.</small>':'<p>Sin simulación original disponible · marcador directo.</p>')
 form.insertBefore(panel,form.querySelector('button.go').closest('p')||form.querySelector('button.go'))
 const prior=form.onsubmit
 form.onsubmit=e=>{
  const mode=$('mode26')?.value||'direct',side=$('side')?.value,r=[+$('n0').value,+$('n1').value]
  if(mode==='difference'&&hand&&r.some((v,n)=>v<hand[n])){e.preventDefault();return alert('El marcador final debe incluir la ventaja inicial '+hand.join(' – ')+'.')}
  if($('pen')&&r[0]===r[1]&&!$('pen').value){e.preventDefault();return alert('Elegí el ganador por penales.')}
  if(original&&!a.original[key])a.original[key]=original
  a.manual[key]={club:side===''||side==null?null:+side,mode,...(original?{original:original.slice()}:{}),final:r}
  prior.call(form,e)
 }
}
function personal26(){
 const history=[]
 for(const e of log13){
  const {x,y,r}=e;if(!r[2])continue
  const type=e.type,kind=type==='league'||type==='cup'?'L':type==='champions'?'C':type.startsWith('alt')?'A':'F'
  const d=e.t??e.d??e.date
  const key=kind+'-'+d+'-'+e.k
  const meta=pro().v26.manual[key],i=r[4]??meta?.club
  if(i!==x&&i!==y){history.push([-1,0,0,0]);continue}
  history.push([i,i===x?r[0]:r[1],i===x?r[1]:r[0],r[3]==null?0:r[3]===i?1:-1])
 }
 return history
}
// Cobertura natural sin contar al mismo jugador en dos puestos.
const roles26=[...new Set(positions)]
function pending26(i,early=false){return (early?pro().early:pro().offers).filter(o=>o.to===i&&o.status==='Pendiente')}
function cover26(i,extra=[],ignore=[]){
 const roster=[...new Map(squad(i).filter(p=>!ignore.includes(p.k)).concat(extra).map(p=>[p.k,p])).values()].sort((a,b)=>b.o-a.o||a.k-b.k)
 const slots=positions.concat(positions),used=new Map(),fill=Array(slots.length).fill(null)
 function assign(n,seen){
  for(const p of roster){
   if(seen.has(p.k)||!natural(p,slots[n])||(p.pos==='POR')!==(slots[n]==='POR'))continue
   seen.add(p.k);const old=used.get(p.k)
   if(old==null||assign(old,seen)){used.set(p.k,n);fill[n]=p;return true}
  }
  return false
 }
 slots.forEach((_,n)=>assign(n,new Set()))
 for(const r of roles26){const ii=slots.flatMap((v,n)=>v===r?[n]:[]),sorted=ii.map(n=>fill[n]).filter(Boolean).sort((a,b)=>b.o-a.o);ii.forEach((n,k)=>fill[n]=sorted[k]||null)}
 return {slots,fill}
}
function roleNeeds26(i,early=false){
 const offers=pending26(i,early),extra=offers.map(o=>P()[o.k]),drop=offers.map(o=>o.swap).filter(k=>k!=null)
 const a=cover26(i,extra,drop)
 const available=cover26(i,extra,drop.concat(squad(i).filter(p=>p.hurt>=8||p.request&&p.years===1).map(p=>p.k)))
 const needs=roles26.map(r=>{
  const indices=a.slots.flatMap((v,k)=>v===r?[k]:[]),first=indices.filter(k=>k<11),bench=indices.filter(k=>k>=11)
  const missing=first.filter(k=>!a.fill[k]).length,backup=bench.filter(k=>!a.fill[k]).length
  const exit=indices.filter(k=>a.fill[k]&&!available.fill[k]).length
  const titular=Math.min(...first.map(k=>a.fill[k]?.o??0))
  const reserve=Math.min(...bench.map(k=>a.fill[k]?.o??0))
  return {r,missing,backup,exit,titular,reserve,priority:missing?3:backup?2:exit?1:0}
 })
 return needs.sort((a,b)=>b.priority-a.priority||a.titular-b.titular||a.reserve-b.reserve)
}
function actualRole26(i){
 const s=squad(i),xi=bestEleven22(i,false),cover=cover26(i,[],xi),back=new Set(cover.fill.slice(0,11).filter(Boolean).map(p=>p.k))
 // 7 rotantes como máximo, pero los suplentes naturales de cada puesto tienen prioridad
 // sobre el quinto central aunque su global sea más alto.
 const bench=s.filter(p=>!xi.includes(p.k)&&back.has(p.k)).sort((a,b)=>b.o-a.o)
 const rotate=new Set(bench.slice(0,7).map(p=>p.k))
 for(const p of s){
  p.rol24=xi.includes(p.k)?(p.o>=stats[i].o+3?5:4):rotate.has(p.k)?3:back.has(p.k)?2:p.age<=23?1:0
 }
}
const ratios26=[[.50,.65,.85],[1,1.25,1.60],[.75,.90,1.10],[.90,1.10,1.30],[1.20,1.50,1.80],[1.50,2,2.50]]
function priceRatio26(to,p,q){
 const c=C(p.i),band=ratios26[p.rol24??0],discount=(p.sale23===1?.15:0)+(p.request?.10:0)+(p.years===1?.10:0)+(c.cash<0?.10:0)
 const min=p.sale23===1||p.request||c.cash<0||p.years===1?.35:.50
 return clamp(band[0]-discount+(level(to,p.i,state.days.length)?.25:0)-(q&&natural(q,need(p.i))?.10:0),min,3)
}
function candidatePrice26(i,p){
 if(p.i<0)return 0
 const ratio=priceRatio26(i,p,null),band=ratios26[p.rol24??0]
 return Math.round(p.v*(ratio+Math.max(.03,(band[1]-band[0])*.30)))
}
function autoMarket26(early=false){
 const u=pro(),list=early?u.early:u.offers,byRole={}
 const pool=eligiblePlayers28().filter(p=>early?mayPlan(p):!locked210(p)&&p.sale23!==-1&&!p.moved&&!preLocked283(p)&&(p.i<0||p.sale23===1||p.request||p.min<u.j*28||Math.random()<1-.93**(1+visibility(p))))
 const distress={}
 for(const r of roles26){byRole[r]=pool.filter(p=>natural(p,r));distress[r]=byRole[r].filter(p=>p.i>=0&&p.sale23===1&&C(p.i).cash<0)}
 const offersBy=Array.from({length:651},()=>[])
 list.forEach(o=>offersBy[o.to].push(o))
 for(const i of ids){
  const c=C(i)
  if(!c.auto)continue
  if(c.cash<0||debtSeverity26(i)>=.15){
   const severity=debtSeverity26(i)
   const spare=squad(i).filter(p=>!p.moved&&p.sale23!==-1&&eligible(i,p,null)).sort((a,b)=>(a.rol24??0)-(b.rol24??0)||b.v-a.v)
   for(const p of spare.slice(0,severity>=.30?6:severity>=.15?3:1))p.sale23=1
   continue
  }
  const all=offersBy[i],pending=all.filter(o=>o.status==='Pendiente')
  const directPending=pending.filter(o=>o.swap==null).length
  const swapPending=pending.length-directPending
  const canDirect=c.ids.length+directPending+preReservations283(i).length<35&&(early?0:quota28(i)+preQuota283(i))+directPending<4
  const canSwap=!early&&quota28(i,true)+swapPending<4
  if(all.length>=15||!canDirect&&!canSwap)continue
  const budget=c.cash-sum(pending.map(o=>Math.max(0,totalOf(o))))
  if(budget<0)continue
  const needs=roleNeeds26(i,early),selected=needs
  const opts=[],seen=new Set(all.filter(o=>o.status!=='Cancelada').map(o=>o.k)),context=marketContext282(u.standings)
  for(const n of selected){
   const priority=n.priority
   if(opts.length&&priority<opts[0].priority)break
   const candidates=byRole[n.r]
   // Muestreo acotado por posición, para que el mercado de 651 clubes siga ágil.
   for(let z=0;z<55&&candidates.length;z++){
    const p=pick(z%3===0&&distress[n.r].length?distress[n.r]:candidates)
    if(seen.has(p.k)||p.i===i||!priority&&p.o<stats[i].o-3||!priority&&p.o<=stats[i].o&&p.o<=n.reserve)continue
    seen.add(p.k)
    const direct=canDirect&&eligible(i,null,p,true)&&(p.i<0||eligible(p.i,p,null,true))
    const swap=canSwap&&p.i>=0&&quota28(p.i,true)<4
    if(!direct&&!swap)continue
    const cost=candidatePrice26(i,p),bonus=fee(p),years=p.age>=32?1:randomInt(1,3),total=cost+bonus+annualFee22(p.v,years)
    if((!direct||total>budget)&&!swap)continue
    const gain=clamp((p.o-Math.max(n.titular,stats[i].o-6)+12)/24,0,1),ov=clamp((p.o-stats[i].o+8)/16,0,1)
    const cheap=1-clamp((total+p.v*.005*10)/Math.max(1,budget),0,1)
    const age=clamp((p.cap-p.o)/20*.6+(34-p.age)/16*.4,0,1)
    const form=clamp((avg(p.last)||6.5)-5,0,4)/4
    const chance=playerAssessment282(i,p,{bonus,years,context}).chance/100
    const necessity=n.missing?1:n.backup?.85:n.exit?.65:.2
    const score=priority?40*necessity+25*(gain+ov)/2+15*cheap+10*age+5*form+5*chance:10*necessity+45*ov+15*cheap+15*age+10*form+5*chance
    opts.push({p,cost,bonus,years,score,priority,direct:direct&&total<=budget,swap})
   }
  }
  opts.sort((a,b)=>b.score-a.score||a.p.k-b.p.k)
  for(const {p,cost,bonus,years,direct,swap} of opts){
   let swapped=false
   if(swap){
    const qList=squad(i).filter(a=>a.sale23!==-1&&!a.moved&&(a.rol24??0)<4&&eligible(i,a,p,true)&&eligible(p.i,p,a,true))
    const swapContext=marketContext282()
    const candidates=qList.map(q=>{
     const compensation=p.v-q.v
     const a=swapAssessment282({to:i,from:p.i,k:p.k,swap:q.k,cost:compensation,carry27:true},swapContext)
     return {q,compensation,a,score:(a.buyer.chance+a.seller.chance+a.player.chance+a.other.chance)/4}
    }).filter(x=>(x.compensation<=0||x.compensation<=budget)&&(x.compensation>=0||-x.compensation<=C(p.i).cash))
     .sort((a,b)=>b.score-a.score||a.q.k-b.q.k)
    const best=candidates[0]
    if(best&&(!direct||p.request||best.score>=75)&&accepts282(best.a.buyer.chance))swapped=offer(i,p.k,best.compensation,best.q.k,null,years)
   }
   if(swapped||direct&&offer(i,p.k,cost,null,bonus,years)){
    if(p.years===1||p.sale23===1){p.interest22??=[];if(!p.interest22.includes(i)&&p.interest22.length<6)p.interest22.push(i)}
    break
   }
  }
 }
}
function status26(o){
 if(o.status==='Pendiente'&&o.counter26!=null)return 'Contraoferta del vendedor · '+cash20(o.counter26)
 return null
}
function counter26(o,amount){
 if(o.status!=='Pendiente'||o.from<0||o.stage23||o.second26||o.counter26!=null||!Number.isSafeInteger(amount)||amount<=o.cost)return false
 o.first26??=o.cost;o.counter26=amount;o.approved=false
 return true
}
function counterReply26(o,amount){
 if(o.status!=='Pendiente'||o.counter26==null||o.second26||!Number.isSafeInteger(amount)||amount<o.cost)return false
 const proposed={...o,cost:amount}
 if(totalOf(proposed)>0&&totalOf(proposed)>C(o.to).cash||sellerNet(proposed)<0&&C(o.from).cash< -sellerNet(proposed))return false
 o.first26??=o.cost;o.second26=true;o.cost=amount
 o.approved=amount>=o.counter26&&!o.counterAuto282
 o.counterAsked26=o.counter26;delete o.counter26;delete o.counterAuto282
 return true
}
function manualCounter26(n,early=false){
 const o=(early?pro().early:pro().offers)[n]
 const v=prompt('Contraoferta única del vendedor · EUR',Math.max(o.cost+1,o.swap!=null?P()[o.k].v-P()[o.swap].v:Math.round(P()[o.k].v*priceRatio26(o.to,P()[o.k],null))))
 if(v!==null){if(!counter26(o,+v))return alert('Importe inválido o ya se utilizó la contraoferta.');change20()}
}
function manualReply26(n,early=false){
 const o=(early?pro().early:pro().offers)[n]
 const v=prompt('Segunda y última propuesta del comprador · EUR',o.counter26)
 if(v!==null){if(!counterReply26(o,+v))return alert('Importe inválido o falta saldo.');change20()}
}
function marketTick26(close,fast=false){
 if(!windowOpen())return
 const pending=pro().offers.filter(o=>o.status==='Pendiente'),interest=new Map(),context=marketContext282()
 const score=o=>{if(!interest.has(o))interest.set(o,playerBid282(o,context).chance);return interest.get(o)}
 pending.sort((a,b)=>score(b)-score(a)||bonusOf(b)-bonusOf(a))
 for(const o of pending){
  for(let step=0;step<(fast?6:1)&&o.status==='Pendiente';step++){
   const p=P()[o.k],q=P()[o.swap],i=o.to,j=o.from
   const reject=why=>{o.status='Rechazada';o.reason23=why}
   if(!possible(o)){reject(p.sale23===-1||q?.sale23===-1?'Intransferible':p.i!==j||p.moved?'Jugador no disponible':totalOf(o)>C(i).cash?'Presupuesto insuficiente':'Cupos, posiciones o intercambio no disponibles');break}
   if(o.counter26!=null){
    if(!C(i).auto)break
    const budget=C(i).cash-bonusOf(o)-(o.contract22||0)
    const amount=Math.min(o.counter26,budget)
    if(q&&amount>o.cost&&!accepts282(clubAssessment282(i,p,q,amount).chance)){reject('El comprador rechazó la compensación revisada');break}
    if(amount<=o.cost||!counterReply26(o,amount)){reject('Contraoferta fuera del presupuesto');break}
    if(!fast)break
    continue
   }
   if(!o.stage23){
    if(j>=0&&!o.approved&&!C(j).accept)break
    if(j>=0&&!o.approved){
     if(q){
      const a=clubAssessment282(j,q,p,-o.cost+(o.otherBonus||0)+(o.otherContract22||0))
      if(!accepts282(a.chance)){
       const fair=p.v-q.v
       if(!o.second26&&o.cost<fair&&counter26(o,fair)){o.counterAuto282=true;continue}
       reject('El club rechazó el intercambio · '+a.chance+' % · '+a.fit.label);break
      }
     }else{
      const limit=Math.round(p.v*sellerRatio(i,p,false,null))
      if(o.cost<limit){
       if(o.second26){reject('El club rechazó la oferta final');break}
       if(!counter26(o,Math.max(o.cost+1,limit))){reject('El club rechazó el importe');break}
       continue
      }
     }
    }
    o.stage23=1
    if(j>=0)continue
   }
   if(o.stage23===1){
    const reason=playerResponses282(o)
    if(reason){reject('Rechazó el destino: '+reason);break}
    o.stage23=2;continue
   }
   o.stage23=3
   if(close){o.agreed23=true;decide(o,true,true)}
   break
  }
 }
}
// La valoración de forma se aplica únicamente al abrir el mercado.
const expected26=[.10,.20,.25,.48,.675,.825]
function valuation26(p,j){
 if(!active26())return
 if(p.i<0){p.valuePeriod26=[0,0,0,0];return}
 const [min,total,apps,big]=p.valuePeriod26??p.period,mark=min?total/min:0
 const possibleMinutes=Math.max(90,(p.available26??Math.max(apps,C(p.i).games))*90)
 const usage=min/possibleMinutes,role=p.rol24??3
 let pct=min?(mark>=8?5:mark>=7.5?3:mark>=7?1:mark<5.7?-5:mark<6.25?-3:0):0
 if(p.age<=23&&usage>=.6)pct+=3
 if(p.intlStar26)pct+=2
 if(possibleMinutes>=450&&usage<expected26[role]*.5)pct-=3
 if(p.injury26>=8)pct-=2
 // Un año restante es un descuento reversible, no una penalización repetida.
 const expiry=p.years===1?-10:0,previous=p.expiryDiscount26||0
 const index=p.formIndex26??1,seasonal=clamp(pct+expiry-previous,-10,10)
 p.formIndex26=clamp(index*(1+seasonal/100),.70,1.30)
 p.expiryDiscount26=expiry;p.valuePeriod26=[0,0,0,0];delete p.available26;delete p.intlStar26;delete p.injury26
}
function debtSeverity26(i){const c=C(i);return (Math.max(0,-c.cash)+(c.refi26?.due||0))/Math.max(1,teamValue(i))}
function debtRate26(f,a,d,visit){return f>a&&visit&&d<0?10:ayuda24(f,a,d,visit)}
function debtStart26(i,n,f,a,diff,date){
 const c=C(i)
 if(c.cash<0){
  const base=Math.min(-c.cash,c.debtBase26<0?-c.debtBase26:-c.cash)
  const fine=Math.round(base*.05),rate=debtRate26(f,a,diff,n),aid=Math.round(fine*rate/100)
  if(fine){c.deuda24.push([yr().day,fine,aid]);money(i,-fine,'Multa · 5 % del saldo negativo anterior · '+date22(yr().day),date,'multa24');money(i,aid,'Ayuda deportiva · '+rate+' %',date,'ayuda24')}
 }
 // Cada partido hace vencer una cuota. El impago queda en la deuda
 // refinanciada (no pasa a la caja operativa ni devenga otra multa).
 if(c.refi26&&c.refi26.matches){
  const loan=c.refi26;loan.due??=0
  loan.due+=Math.round((loan.left-loan.due)/loan.matches)
  loan.matches--
 }
}
function repay26(i){
 const c=C(i),loan=c.refi26
 if(!loan)return
 const part=Math.min(loan.due||0,Math.max(0,Math.floor(c.cash)))
 if(part){money(i,-part,'Pago de cuotas de refinanciación',pro().j,'refiPago26');loan.left-=part;loan.due-=part}
 if(!loan.left)delete c.refi26
}
function canRefi26(i){
 const c=C(i)
 return c.cash<0&&!c.refi26&&(!c.refiYear26||season()-c.refiYear26>=3)&&debtSeverity26(i)>=.30
}
function refinance26(i){
 const c=C(i);if(!canRefi26(i))return false
 const principal=Math.ceil(-c.cash);c.refi26={left:Math.round(principal*1.10),matches:100,due:0};c.refiYear26=season()
 money(i,principal,'Refinanciación · principal de deuda',pro().j,'refiCapital26')
 return true
}
function debtEnd26(i){
 const c=C(i);repay26(i);c.debtBase26=c.cash
 if(c.auto&&canRefi26(i))refinance26(i)
 const severity=debtSeverity26(i)
 if(severity>=.15&&c.auto){
  // Se restringen inversiones voluntarias; los sueldos y la continuidad deportiva siguen protegidos.
  const a=squad(i).filter(p=>p.sale23!==-1&&!p.moved&&eligible(i,p,null)).sort((a,b)=>(a.rol24??0)-(b.rol24??0)||b.v-a.v)
  for(const p of a.slice(0,severity>=.5?8:severity>=.30?6:3))p.sale23=1
 }
}
// Diagnóstico informativo: no modifica deuda, pagos, multas ni partidas.
function precisionRisk270(i){
 const c=C(i),amounts=[c.cash,c.debtBase26,c.refi26?.left??0,c.refi26?.due??0]
 return amounts.some(v=>!Number.isSafeInteger(v))?2:amounts.some(v=>Math.abs(v)>=Number.MAX_SAFE_INTEGER*.9)?1:0
}
function precisionWarning270(){
 const levels=ids.map(precisionRisk270),unsafe=levels.filter(v=>v===2).length,near=levels.filter(v=>v===1).length
 if(!unsafe&&!near)return ''
 return '<article class="loss" role="alert"><strong>Alerta de precisión contable</strong><p>'+
 (unsafe?unsafe+' club(es) con importes fuera del rango de enteros exactos. ':'')+
 (near?near+' club(es) se acercan al límite. ':'')+
 'Exportá un respaldo y revisá las finanzas antes de avanzar. Los importes existentes y el reglamento no se han modificado.</p></article>'
}
function recovery26(i){
 const c=C(i),debt=debtSeverity26(i)
 return '<article><h3>Recuperación económica</h3><p>'+['Saldo positivo','Alerta de deuda','Priorizar ventas y libres','Inversiones voluntarias restringidas','Plan obligatorio de recuperación','Emergencia económica'][debt>=.5?5:debt>=.30?4:debt>=.15?3:debt>=.05?2:debt>0?1:0]+' · '+number20(debt*100)+' % del valor del plantel</p>'+
 (c.refi26?'<p>Deuda refinanciada '+cash20(c.refi26.left)+' · '+c.refi26.matches+' cuotas aún por vencer · Vencido sin pagar '+cash20(c.refi26.due||0)+'.</p>':canRefi26(i)?tag20('Refinanciar en 100 partidos (+10 % de interés)','if(confirm(&quot;¿Refinanciar la deuda?&quot;)){refinance26('+i+');change20()}'):c.refiYear26?'<p>Última refinanciación: T'+c.refiYear26+'</p>':'')+'</article>'
}
function releaseFee26(p){return Math.round(p.v*Math.min(25,5*Math.max(0,p.years))/100)}
function releaseCard26(p,open=false){
 if(!active26()||p.i!==focus20||p.i<0)return ''
 const queued=(pro().v26.release||[]).some(a=>a[0]===p.k)
 return '<details'+(open?' open':'')+'><summary>Rescindir contrato</summary><p>Indemnización: '+cash20(releaseFee26(p))+ ' · 5 % por año restante.'+(C(p.i).cash<releaseFee26(p)?' Aviso: la indemnización dejaría el saldo en negativo.':'')+' La rescisión se ejecuta al cierre del día si se conserva el mínimo reglamentario y la cobertura indispensable.</p>'+
 (queued?tag20('Cancelar rescisión','queueRelease26('+p.k+',false)'):eligible(p.i,p,null,true)?tag20('Programar liberación','queueRelease26('+p.k+',true)'):'Salida protegida por el reglamento.')+'</details>'
}
function queueRelease26(k,add){
 const p=P()[k],a=pro().v26.release??=[]
 if(add){if(p.i!==focus20||!eligible(p.i,p,null,true)||a.some(v=>v[0]===k))return
  if(!confirm('¿Programar la liberación de '+playerName(k)+' por '+cash20(releaseFee26(p))+'?'))return
  a.push([k,p.i])
 }else pro().v26.release=a.filter(v=>v[0]!==k)
 save();render();profile20(k,true)
}
function processRelease26(){
 const a=pro().v26.release??=[]
 for(const [k,i] of a.splice(0)){
  const p=P()[k];if(p.i!==i||!eligible(i,p,null,true)){note20('Rescisión cancelada · '+playerName(k)+' · salida protegida');continue}
  const old=teamStrength(i);discard(p);updateStrength(i,old);jerarquia24(i)
 }
}
// Objetivos congelados. En migración no se inventan planteles de inicio históricos.
function boardStart26(){
 for(let d=1;d<=13;d++){
  const members=group(d),history=(state.history||[]).slice(-3)
  const historic=i=>history.length?sum(history.map((h,n)=>{
   const k=h.order.indexOf(i),dd=teams[k][2],pos=dd===1?k:k-51-(dd-2)*50
   return (1-(dd-1+Math.max(0,pos)/50)/13)*(n+1)
  }))/sum(history.map((_,n)=>n+1)):null
  const metrics=members.map(i=>{
   const c=C(i)
   return {i,ov:series[i][0][0],depth:teamStrength(i),resource:Math.max(0,c.startCash26??c.cash),history:historic(i)}
  })
  const ranks=(key)=>new Map(metrics.slice().sort((a,b)=>b[key]-a[key]||a.i-b.i).map((a,n)=>[a.i,1-n/(members.length-1)]))
  const ro=ranks('ov'),rd=ranks('depth'),rr=ranks('resource'),rh=history.length?ranks('history'):ro
  metrics.sort((a,b)=>score(b.i)-score(a.i)||a.i-b.i)
  function score(i){return .40*ro.get(i)+.25*rd.get(i)+.20*rh.get(i)+.15*rr.get(i)}
  metrics.forEach(({i},n)=>{
   const rank=n+1,c=C(i),goal=rank<=3?1:rank<=10?(d===1?5:20):rank<=20?(d===1?10:20):rank<=30?30:rank<=40?(d===13?40:members.length-20):d===13?members.length:members.length-20
   c.board26={rank,goal,score:dec(score(i)*100),label:rank<=3?'Campeonato':rank<=10?(d===1?'Top 5':'Ascenso'):rank<=20?(d===1?'Top 10':'Ascenso'):rank<=30?'Tranquilidad':d===13?'Competitividad':'Permanencia'}
  })
 }
}
function boardPressure26(i){
 const c=C(i),b=c.board26
 if(!b||stats[i].g<10)return false
 return rank(div(i)).indexOf(i)+1>b.goal+5
}
function boardPanel26(i){
 if(!active26())return ''
 const b=C(i).board26
 return '<p><b>Directiva · '+b.label+'</b> · objetivo '+b.goal+'º o mejor · recursos y nivel inicial '+b.rank+'º'+(boardPressure26(i)?' · Bajo presión':'')+'</p>'
}
function boardNews26(){
 if(!active26()||pro().j<10||pro().j%5)return
 const below=ids.filter(i=>boardPressure26(i)&&C(i).dt.run>=4).sort((a,b)=>C(b).dt.run-C(a).dt.run).slice(0,5)
 for(const i of below)titular25(nameOf(i)+' está por debajo del objetivo de la directiva · '+C(i).board26.label)
}
function titlePossible26(i,order){
 return stats[i].g>=2*(order.length-1)-5&&stats[order[0]].p-stats[i].p<=5*Math.max(0,2*(order.length-1)-stats[i].g)
}
function attendance26(i,j,rankings,cup,t,kind){
 const d=div(i),order=rankings[d-1],pos=order.indexOf(i)+1,remaining=Math.max(0,2*(order.length-1)-stats[i].g),gap=gap22(i,j)
 if(gap>=20||level(i,j,t)||cup===9||kind==='L'&&remaining<=5&&titlePossible26(i,order))return 100
 const promotion=d>1&&remaining<=5&&Math.abs(stats[i].p-stats[order[19]].p)<=5*remaining
 const relegation=d<13&&remaining<=5&&Math.abs(stats[i].p-stats[order[order.length-21]].p)<=5*remaining
 const bonus=(gap>=10?10:gap>=5?5:0)+(promotion?15:0)+(relegation?10:0)+(cup===8?15:0)+
 (stats[j].g&&rankings[div(j)-1].indexOf(j)<4?15:0)
 return clamp(70+formAttendance(fanState[i])+Math.min(35,bonus),20,100)
}
// Acumuladores compactos por competición (Fase 2 leerá estos datos).
function awardRow26(scope,k,slot,min,mark,diff,importance,outcome,team){
 if(!active26())return
 const p=P()[k],a=pro().v26.award[scope]??={}
 const v=a[k]??=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,team]
 v[0]++;v[1]+=min;v[2]+=Math.round(mark*100);v[3]+=Math.round(mark*min*100)
 v[4]+=Math.round(clamp(diff,-30,30)*min*100);v[5]+=importance*min;v[6]+=outcome*min;v[7]+=slot===0?min:0
 // Minutos en nueve familias de puestos, sin duplicación por puestos dobles.
 const family=['POR','LD','LI','DFC','MC','MCO','MD','MI','DC'].indexOf(positions[slot])
 if(family>=0)v[8+family]+=min
 v[17]=team
 if(scope==='N'&&mark>=7.5)p.intlStar26=true
}
function archiveAwards26(){
 if(!active26())return
 const a=pro().v26
 // Capturar antes de poner estadísticas y edad a cero.
 const player=P().map(p=>[p.k,p.i,p.age,p.startO26??p.o,p.o,p.pos,p.splits,p.ideal||0])
 a.awardHistory.push({season:season(),coverage:a.coverage,players:player,detail:a.award,nations:lun24()?.players||{}})
 a.award={}
}

// Fase 2. El archivo es la fuente de los premios cerrados. Consultarlo no modifica la partida.
let scopeAwards26='*',yearAwards26=0
const scopeLabels26={'*':'Universales',...Object.fromEntries(Array.from({length:13},(_,i)=>['L'+(i+1),'División '+(i+1)])),K:'Copa Universal',F:'Favoritos',A:'Copa Alternativa',C:'Campeones',N:'Naciones'}
const families26=['POR','LD','LI','DFC','MC','MCO','MD','MI','DC']
function tableAwards26(snapshot,scope){
 const ledger=snapshot?.detail||pro().v26.award,rows=new Map()
 for(const [code,list] of Object.entries(ledger)){
  if(scope!=='*'&&scope!==code)continue
  for(const [id,v] of Object.entries(list)){
   if(!v[1])continue
   const k=+id,p=P()[k],past=snapshot?.players[k]
   if(!p||snapshot&&!past)continue
   const split=code==='N'?(snapshot?snapshot.nations:lun24().players)[k]:(past?past[6]:p.splits)[code]
   const r=rows.get(k)||{k,age:past?past[2]:p.age,start:past?past[3]:p.startO26??p.o,end:past?past[4]:p.o,m:0,g:0,a:0,weighted:0,context:0,slots:Array(9).fill(0),max:0}
   r.m+=v[1];r.weighted+=v[3]/100;r.context+=v[4]/1000+(v[5]-v[1])*.5+v[6]
   r.g+=split?.[2]||0;r.a+=split?.[3]||0
   r.slots.forEach((n,i)=>r.slots[i]+=v[8+i])
   if(v[1]>r.max){r.max=v[1];r.team=v[17];r.national=code==='N'}
   rows.set(k,r)
  }
 }
 let max=0
 for(const r of rows.values()){
  r.pos=families26[r.slots.indexOf(Math.max(...r.slots))]
  r.mark=r.weighted/r.m;r.gain=r.end-r.start;max=Math.max(max,r.m)
  r.score=r.mark+.1*r.context/r.m
 }
 const all=[...rows.values()],minimum=Math.ceil(max*.25)
 const compare=(x,y)=>y.score-x.score||y.m-x.m||x.k-y.k
 const pool=all.filter(r=>r.m>=minimum).sort(compare)
 const best=(pick,score)=>pick.sort((x,y)=>score(y)-score(x)||compare(x,y))[0]
 const median=pool.map(r=>r.start).sort((a,b)=>a-b)[Math.floor(pool.length/2)]
 const prizes=[
  [scope==='*'?'Balón de Oro':'Mejor jugador',pool[0]],
  ...[['Arquero',['POR']],['Defensor',['DFC','LD','LI']],['Mediocampista',['MC','MCO','MI','MD']],['Delantero',['DC']]].map(([label,ps])=>[label,pool.find(r=>ps.includes(r.pos))]),
  ['Goleador',best(all.filter(r=>r.g>0),r=>r.g),'g'],['Asistente',best(all.filter(r=>r.a>0),r=>r.a),'a'],
  ['Joven sub-22',pool.find(r=>r.age<=21)],['Revelación',pool.find(r=>r.start<median&&r.gain>0)],
  ['Mayor evolución',best(pool.filter(r=>r.gain>0),r=>r.gain),'gain']
 ]
 const used=new Set(),eleven=positions.map(pos=>{
  const r=pool.find(x=>x.pos===pos&&!used.has(x.k))
  if(r)used.add(r.k)
  return [pos,r]
 })
 return {prizes,eleven,minimum,count:all.length}
}
function awardsPanel26(){
 const a=pro().v26,history=a.awardHistory,snap=history.find(s=>s.season===yearAwards26)
 const final=!!snap||yr()?.day===365&&yr().phase===3
 const coverage=snap?.coverage||a.coverage
 const data=tableAwards26(snap,scopeAwards26)
 const selector='<div class="bar"><select aria-label="Temporada de premios" onchange="yearAwards26=+this.value;render()">'+op20(0,'Actual · T'+season(),snap?yearAwards26:0)+history.slice().reverse().map(s=>op20(s.season,'Temporada '+s.season,yearAwards26)).join('')+'</select><select aria-label="Ámbito de premios" onchange="scopeAwards26=this.value;render()">'+Object.entries(scopeLabels26).map(([code,label])=>op20(code,label,scopeAwards26)).join('')+'</select></div>'
 const head=selector+'<article><small>'+(final?'PALMARÉS FINAL':'CLASIFICACIÓN PROVISIONAL')+' · '+data.count+' participantes</small><h2>'+scopeLabels26[scopeAwards26]+'</h2><p>Notas desde el día '+coverage[1]+' de T'+coverage[0]+'. Los goles y las asistencias incluyen los registros de la temporada disponibles para esos participantes.</p></article>'
 if(!data.count)return head+'<p>Esta competición todavía no tiene minutos registrados en el período elegido.</p>'
 function card([label,r,stat]){
  if(!r)return '<article><small>'+label+'</small><p>Sin candidato</p></article>'
  const side=r.national?nNombre24(r.team):nameOf(r.team)
  return '<article><small>'+label.toUpperCase()+'</small><h3>'+tag20(esc(playerName(r.k)),'profile20('+r.k+')')+'</h3><p>'+esc(side)+' · '+r.pos+' · '+r.age+' años</p><b>'+(stat==='g'?r.g+' goles':stat==='a'?r.a+' asistencias':stat==='gain'?'+'+r.gain.toFixed(2)+' de global':r.score.toFixed(2)+' puntos')+'</b><p>'+r.m+' min · Nota '+r.mark.toFixed(2)+' · '+r.g+' G · '+r.a+' A</p><small>Global '+r.start.toFixed(1)+' → '+r.end.toFixed(1)+'</small></article>'
 }
 return head+'<details><summary>Criterios de elección</summary><p>Nota ponderada por minutos, más 0,01 por punto de diferencia a favor del rival (hasta ±30), 0,05 por unidad extra de importancia y 0,10 por victoria o 0,05 por empate. Se promedian los ajustes por minuto. Desempate por minutos e ID. El equipo corresponde al último del torneo con más minutos.</p><p>Mínimo de '+data.minimum+' minutos (25 % del máximo), salvo goles y asistencias. En esos dos premios y en evolución desempata el puntaje. Revelación exige mejora y global inicial inferior a la mediana. La evolución es la de toda la temporada. El once usa el puesto más jugado y no repite jugadores.</p></details><div class="premios26">'+data.prizes.map(card).join('')+'</div><h2>Once ideal</h2><div class="premios26">'+data.eleven.map(card).join('')+'</div>'
}

let pageNews26=0
function headline26(p,type,text,extra=0,other=-1){
 const a=pro()?.v26
 if(!a||!yr())return
 const i=p.i,day=yr().day,s=season(),weight=(p.o-60)*.7+(p.rol24||0)*2+Math.min(8,p.v/4000000)+(i>=0?(14-div(i))*.6:0)+extra
 const following=tracked27(p,other),score=Math.round(weight+(fav(i)||fav(other)?15:0)+(following?20:0))
 if(score<15&&!following)return
 const feed=a.feed??={}
 const list=feed[type]??=[]
 if(list.some(n=>n.s===s&&n.d===day&&n.k===p.k&&n.text===text))return
 const item={s,d:day,k:p.k,i,other,text,score,type,...(following?{following27:true}:{})}
 if(following){
  const tracked=feed['Seguimiento']??=[]
  tracked.unshift(item)
  if(tracked.length>300)tracked.pop()
 }
 list.unshift(item)
 if(list.length>100)list.pop()
 const top=feed['Grandes titulares']??=[]
 const same=top.findIndex(n=>n.s===s&&n.d===day&&n.k===p.k)
 if(same>=0&&top[same].score>=score)return
 if(same>=0)top.splice(same,1)
 top.push(item);top.sort((x,y)=>y.s-x.s||y.d-x.d||y.score-x.score||x.k-y.k)
 const limit=top.findIndex((n,j)=>j>=5&&n.s===s&&n.d===day)
 if(limit>=0)top.splice(limit,1)
 if(top.length>100)top.pop()
}
// El nombre funciona como enlace, sin recuadro individual ni fondo.
const playerNewsLink211=k=>tag20(esc(playerName(k)),'profile20('+k+')','playerNewsLink211')
function playerNewsMix211(){
 const feed=pro().v26.feed||{},unique=new Map()
 for(const list of Object.values(feed))for(const n of list){
  if(!P()[n.k])continue
  const key=JSON.stringify([n.s,n.d,n.k,n.type,n.text])
  if(!unique.has(key))unique.set(key,n)
 }
 // Variedad sin tocar Math.random del motor ni cambiar el orden al repintar.
 // Mezclar por temporada y bloques de siete días: lo reciente sigue arriba.
 const blocks=new Map()
 for(const n of unique.values()){
  const key=n.s*100+Math.floor((n.d-1)/7)
  if(!blocks.has(key))blocks.set(key,[])
  blocks.get(key).push(n)
 }
 return [...blocks.keys()].sort((a,b)=>b-a).flatMap(key=>shuffle(blocks.get(key),state.seed+key+(yr()?.day||0)))
}
function newsPlayers26(){
 const list=playerNewsMix211()
 pageNews26=clamp(pageNews26,0,Math.max(0,Math.ceil(list.length/10)-1))
 const start=10*pageNews26
 const labels={Mercado:'Mercado',Rendimiento:'Rendimiento',Lesiones:'Lesión',Contratos:'Contrato',Selecciones:'Selecciones',Seguimiento:'Seguimiento'}
 return '<h2>Noticias de jugadores</h2><div class="playerNews211">'+
 (list.slice(start,start+10).map(n=>{
  const i=n.i,other=n.other,nation=lun24()?.pais[n.k]
  return '<article class="playerStory211"><small class="storyMeta211">'+esc(labels[n.type]||n.type)+' · T'+n.s+' · '+date22(n.d)+(n.following27?' · Seguido':'')+'</small><p>'+playerNewsLink211(n.k)+' '+esc(n.text)+'</p>'+
  '<div class="storyTeams211">'+(ids.includes(i)?crest(i)+'<span>'+place20(i)+'</span>':'<span>Libre</span>')+(ids.includes(other)&&other!==i?' <span>→</span> '+crest(other)+'<span>'+place20(other)+'</span>':'')+(n.type==='Selecciones'&&nation>=0?nationLabel211(nation):'')+'</div></article>'
 }).join('')||'<p>Todavía no hay novedades de jugadores.</p>')+'</div>'+
 (start?tag20('Página anterior','pageNews26--;render()'):'')+(start+10<list.length?tag20('Más noticias','pageNews26++;render()'):'')
}

// El catálogo histórico es independiente de las nuevas rivalidades documentadas y propuestas.
const researched26=[
 [470,620,'Derbi de Lincolnshire'],[41,421,'Derbi de la M1'],[147,270,'Derbi de Hamburgo'],
 [15,25,'Derbi del Rin'],[15,62,'Derbi del Rin'],[62,124,'Derbi del Rin'],[25,124,'Derbi del Rin'],
 [207,209,'Atlantic Cup'],[234,329,'Cascadia Cup'],[180,329,'Cascadia Cup'],[311,369,'Texas Derby'],
 [317,368,'Rocky Mountain Cup'],[178,233,'401 Derby'],[212,278,'California Clásico'],
 [214,135,'Derby della Scala'],[331,390,'Derbi de Viena'],[420,461,'Derbi de Zúrich'],
 [308,371,'Derbi de Estocolmo'],[371,434,'Derbi de Estocolmo'],[423,176,'Derbi de Yorkshire del Sur'],
]
const neighbors26=['Argentina Brasil','Argentina Chile','Brasil Colombia','España Portugal','España Francia','Francia Bélgica','Francia Alemania','Francia Italia','Francia Suiza','Bélgica Países Bajos','Alemania Países Bajos','Alemania Austria','Alemania Suiza','Alemania Dinamarca','Alemania Chequia','Alemania Polonia','Austria Chequia','Suiza Austria','Suiza Italia','Italia Austria','Chequia Polonia','Dinamarca Suecia','Suecia Noruega','Finlandia Suecia','Noruega Finlandia','Inglaterra Escocia','Inglaterra Gales','Irlanda Irlanda del Norte','Estados Unidos Canadá','Estados Unidos México','Grecia Turquía','Polonia Ucrania','Rusia China','Finlandia Rusia']
function proposals26(){
 const busy=new Set(),rows=[],known=(x,y)=>state.rivals213?.[derbyKey(x,y)]||state.rivals?.[derbyKey(x,y)]||classicNames[derbyKey(x,y)]
 for(const k of rivalKeys213())if(level(...k.split('-').map(Number),state.days.length))k.split('-').forEach(i=>busy.add(+i))
 for(const [x,y,title] of researched26)if(!known(x,y)){rows.push([x,y,2,title]);busy.add(x);busy.add(y)}
 const order=ids.slice().sort((x,y)=>stats[y].o-stats[x].o||x-y)
 for(const max of [3,6,10,Infinity])for(const x of order){
  if(busy.has(x))continue
  const gap=y=>Math.abs(stats[x].o-stats[y].o)
  const near=y=>neighbors26.includes(country(x)+' '+country(y))||neighbors26.includes(country(y)+' '+country(x))
  const options=order.filter(y=>x!==y&&!known(x,y)&&gap(y)<=max&&(max===Infinity?country(x)!==country(y):country(x)===country(y)))
  const rank=y=>gap(y)+(busy.has(y)?2:0)+(max===Infinity&&near(y)?-3:0)
  const y=options.sort((i,j)=>rank(i)-rank(j)||i-j)[0]
  if(y===undefined)continue
  rows.push([x,y,max===Infinity?1:1.5,max===Infinity?'Internacional · 50 %':'Nacional · 75 %'])
  busy.add(x);busy.add(y)
 }
 return rows
}
function ensureRivals213(){
 if(!pro()?.v26||state.rivals213)return
 const at=journal.length
 state.rivals213={}
 const add=(x,y,l,name)=>{state.rivals213[derbyKey(x,y)]={name,levels:[[at,l]]}}
 for(const [k,name] of Object.entries(classicNames))add(...k.split('-').map(Number),3,name)
 for(const [x,y,l,name] of proposals26())add(x,y,l,name)
 for(const {x,y} of derbyCandidates())if(!state.rivals?.[derbyKey(x,y)]&&!state.rivals213[derbyKey(x,y)])add(x,y,1,'Rivalidad deportiva')
 refreshRivals()
}
function rivalsPanel26(){
 if(state.rivals213){
  const rows=Object.entries(state.rivals213).filter(([k,row])=>row.levels.at(-1)[1]>0)
  return '<article><h2>Rivalidades activadas automáticamente</h2><p>'+rows.filter(([k])=>classicNames[k]).length+' históricas del catálogo · '+rows.filter(([k])=>!classicNames[k]).length+' nuevas o ajustadas. Las fechas ya cerradas conservan sus reglas originales.</p></article>'
 }
 const rows=proposals26()
 return '<details><summary>Clásicos documentados y rivales propuestos · '+rows.length+'</summary><p>Para clubes sin clásico se busca en el mismo país con brechas de hasta 3, 6 y 10 puntos. Después se priorizan países cercanos y nivel similar. Solo se aplica desde la fecha abierta si aceptás.</p>'+rows.map(([x,y,n,label])=>'<article><small>'+label+' · ±'+(n*2)+' de ánimo</small><p>'+club(x)+' × '+club(y)+'</p>'+tag20('Activar','setDerby('+x+','+y+','+n+')')+'</article>').join('')+'</details>'
}

// LUF 2.8.3 · Fase 2. Datos prospectivos: no se reconstruyen minutos no registrados.
const active283=()=>!!pro()?.v283
const expected283=[0,.15,.20,.40,.65,.80]
const time283=()=>pro().clock22||0
function ensure283(){
 const u=pro()
 if(!u?.v26||u.v283)return
 // Capturar el valor vigente de los libres antes de sustituir su curva de desempleo.
 const b=bench22(),ratings=staff22.map((_,k)=>coachRating22(k)),now=time283()
 for(let k=0;k<ratings.length;k++)if(b.at[k]==null)b.changes[k]={rating:Math.max(55,ratings[k]),left:now}
 else if(ratings[k]<55)b.changes[k]={rating:55}
 u.v283={since:[season(),yr()?.day||0],pre:[],honors:[]}
 // Ausencia de datos históricos: base neutral; sólo se incorporan hechos nuevos.
 for(const p of P())if(p.i>=0){p.sat283=50;p.usage283=[];p.join283=now-219}
 for(const i of ids){C(i).coh283={xi:[],overlap:[],moves:[],coachSince:now-219};C(i).pre283=[]}
}
function validate283(){
 if(!active283())return
 const h=pro().v283,number=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b
 if(!Array.isArray(h.since)||h.since.length!==2||!Array.isArray(h.pre)||!Array.isArray(h.honors))throw Error('Registro 2.8.3 inválido')
 for(const p of P()){
  if(p.sat283!=null&&(!number(p.sat283,0,100)||!Array.isArray(p.usage283)||p.usage283.length>10||p.usage283.some(x=>!Number.isInteger(x)||x<0||x>90)||!Number.isFinite(p.join283)))throw Error('Satisfacción inválida')
 }
 for(const c of pro().clubs){const a=c.coh283
  if(!a||!Array.isArray(a.xi)||a.xi.length>11||new Set(a.xi).size!==a.xi.length||a.xi.some(k=>!P()[k])||!Array.isArray(a.overlap)||a.overlap.length>10||a.overlap.some(x=>!number(x,0,1))||!Array.isArray(a.moves)||a.moves.some(x=>!Number.isFinite(x))||!Number.isFinite(a.coachSince))throw Error('Cohesión inválida')
 }
 const locked=new Set(),counts=new Map()
 for(const [n,o] of h.pre.entries()){
  if(!P()[o.k]||!ids.includes(o.to)||!ids.includes(o.from)||o.to===o.from||!Number.isInteger(o.s)||o.s<1||!Number.isInteger(o.day)||o.day<1||o.day>365||o.chance!=null&&!number(o.chance,0,100)||!Number.isInteger(o.arrival)||o.arrival!==o.s+1||![0,1,2,3].includes(o.win)||![1,2,3].includes(o.years)||!Number.isSafeInteger(o.reference)||o.reference<=0||!Number.isSafeInteger(o.bonus)||o.bonus<Math.round(o.reference*.20)||o.bonus>Math.round(o.reference*.40)||o.contract!==annualFee22(o.reference,o.years)||!['Pendiente','Firmado','Concretado','Rechazado','Incumplido'].includes(o.status))throw Error('Precontrato inválido')
  if(!C(o.to).pre283?.includes(n))throw Error('Índice de precontratos inválido')
  if(o.status==='Firmado'){if(locked.has(o.k)||P()[o.k].i!==o.from||P()[o.k].pre283!==n)throw Error('Precontrato duplicado o sin jugador');locked.add(o.k)}
  if(['Pendiente','Firmado','Concretado'].includes(o.status)){const key=o.s+':'+o.to;counts.set(key,(counts.get(key)||0)+1)}
 }
 if([...counts.values()].some(n=>n>4)||P().some(p=>p.pre283!=null&&!locked.has(p.k))||ids.some(i=>!Array.isArray(C(i).pre283)||new Set(C(i).pre283).size!==C(i).pre283.length||C(i).pre283.some(n=>h.pre[n]?.to!==i)))throw Error('Cupos o índices de precontrato inválidos')
}
const satisfaction283=p=>p.sat283??50
const usage283=p=>p.usage283?.length?avg(p.usage283)/90:null
const satLabel283=v=>v>=80?'Desea renovar':v>=60?'Normal':v>=40?'Preocupación':v>=20?'Interés externo':'Posible solicitud de salida'
function changeSat283(p,amount){
 if(!active283()||p.i<0)return
 p.sat283=dec(clamp(satisfaction283(p)+amount,0,100));p.usage283??=[];p.join283??=time283()
}
function nationalAbsent283(){
 if(!yr()||plan23[yr().day]?.kind!=='N'||!lun24()?.calls.length)return null
 return new Set(lun24().calls.at(-1).flat())
}
function matchPeople283(i,available,minutes,xi){
 if(!active283())return
 const absent=nationalAbsent283()
 const c=C(i),h=c.coh283,newXI=xi.filter(k=>k!=null)
 if(h.xi.length){h.overlap.push(newXI.filter(k=>h.xi.includes(k)).length/Math.max(1,11));if(h.overlap.length>10)h.overlap.shift()}
 h.xi=newXI;h.moves=h.moves.filter(t=>time283()-t<90)
 for(const p of available){
  if(absent?.has(p.k)&&!minutes.has(p.k))continue
  const prior=satisfaction283(p),list=p.usage283??=[]
  list.push(clamp(minutes.get(p.k)||0,0,90));if(list.length>10)list.shift()
  // Se conoce una muestra mínima de tres encuentros elegibles antes de evaluar el cumplimiento.
  if(list.length<3)continue
  const target=expected283[p.rol24??0],actual=usage283(p)
  // Variación máxima de 3 por encuentro; sin penalización por ser reserva.
  const change=target?clamp((actual-target)*8,-3,3):actual>0?1:.25
  changeSat283(p,change+(p.years>1?.15:0))
  if(prior>=20&&p.sat283<20){p.request=true;if(p.sale23!==-1)p.sale23=1;headline26(p,'Vestuario','pidió más oportunidades en '+nameOf(i))}
  else if(prior>=40&&p.sat283<40&&tracked27(p))headline26(p,'Vestuario','está insatisfecho con su participación en '+nameOf(i))
 }
}
function rosterMove283(i,p,arriving){
 if(active210()&&arriving)p.joinLeague210=clock210()
 if(!active283()||i<0)return
 const h=C(i).coh283;h.moves.push(time283());h.moves=h.moves.filter(t=>time283()-t<90)
 if(arriving){
  for(const a of squad(i))if(a!==p&&natural(a,p.pos)&&p.o>=a.o&&a.rol24>=2)changeSat283(a,-3)
  p.sat283=50;p.usage283=[];p.join283=time283()
 }else{delete p.sat283;delete p.usage283;delete p.join283}
}
function cohesion283(i){
 if(!active283())return 50
 const c=C(i),h=c.coh283,now=time283(),roster=squad(i)
 const continuity=h.overlap.length?avg(h.overlap):.60
 const tenure=avg(roster.map(p=>clamp((now-(p.join283??now-219))/365,0,1)))
 const stability=clamp(1-h.moves.filter(x=>now-x<90).length/Math.max(1,roster.length),0,1)
 const dt=clamp((now-h.coachSince)/365,0,1)
 return Math.round(40*continuity+30*tenure+20*stability+10*dt)
}
const cohesionBoost283=v=>v>=90?1:v>=75?.5:v>=60?.25:v>=40?0:v>=25?-.5:-1
function peoplePanel283(i){
 if(!active283())return ''
 const v=cohesion283(i),s=squad(i),low=s.filter(p=>satisfaction283(p)<40)
 return '<details><summary>Cohesión '+v+' / 100 · '+(cohesionBoost283(v)>=0?'+':'')+ovr(cohesionBoost283(v))+' al global efectivo · '+low.length+' insatisfechos</summary><p>Continuidad del once 40 %, tiempo compartido 30 %, estabilidad del plantel 20 % y continuidad del DT 10 %. La satisfacción es independiente del ánimo; se usan hasta diez partidos disponibles, sin lesiones, suspensiones ni selección coincidente.</p>'+
 table('Jugador|Jerarquía|Minutos exigidos|Participación reciente|Satisfacción',s.slice().sort((a,b)=>satisfaction283(a)-satisfaction283(b)||b.o-a.o).map(p=>row20(who(p.k),nivel24[p.rol24??0],Math.round(expected283[p.rol24??0]*100)+' %',usage283(p)==null?'—':Math.round(usage283(p)*100)+' %',ovr(satisfaction283(p))+' · '+satLabel283(satisfaction283(p)))).join(''))+'</details>'
}
const inferior283=[[.25,.15,0,-.15,-.30],[.40,.25,.10,-.10,-.25],[.65,.50,.25,0,-.20],[1,.75,.50,.15,-.10],[1.25,1,.75,.25,0],[1.50,1.25,1,.35,0]]
const superior283=[[.25,.15,0,-.15,-.30],[.20,.10,-.10,-.25,-.45],[.15,.05,-.25,-.50,-.75],[.10,0,-.50,-.75,-1],[.05,0,-.75,-1,-1.25],[0,0,-1,-1.25,-1.50]]
function coachDelta283(delta,gap,t){
 const band=[0,7,10,20,30,40].findLastIndex(x=>Math.abs(gap)>=x)
 const column=delta>=4?0:delta>0?1:delta===0?2:delta>=-3?3:4
 return (gap>=0?inferior283:superior283)[band][column]*(t==='F'?.5:1)
}
function coachAdjust283(k,delta){
 const b=bench22(),before=coachRating22(k),rating=dec(clamp(before+delta,55,100))
 if(b.at[k]!=null)b.changes[k]={rating}
 else {const prior=b.changes[k];b.changes[k]={rating:dec(clamp((prior?.rating??before)+delta,55,100)),left:prior?.left??time283()}}
 return dec(coachRating22(k)-before)
}
function coachPerformance283(i,delta,gap,t){
 const dt=C(i).dt;let change=coachDelta283(delta,gap,t)
 const merit=delta<0&&delta>=-3&&gap>=20
 if(t!=='F'){
  dt.win283=delta>0?(dt.win283||0)+1:0
  dt.unbeaten283=delta>=0?(dt.unbeaten283||0)+1:0
  dt.loss283=delta<0&&!merit?(dt.loss283||0)+1:0
  if(dt.win283===3)change+=.25
  if(dt.unbeaten283===5)change+=.25
  if(dt.loss283===3)change-=.25
  if(dt.loss283===5)change-=.50
 }
 dt.last283=coachAdjust283(dt.k,change)
 return merit
}
function coachAward283(i,amount,reason,k=C(i).dt.k){
 if(!active283()||i==null||!staff22[k])return
 const h=pro().v283.honors
 if(h.some(r=>r[0]===season()&&r[1]===i&&r[3]===reason))return
 const delta=coachAdjust283(k,amount)
 h.push([season(),i,k,reason,delta])
}
function coachAnnual283(){
 if(!active283())return
 for(let d=1;d<=13;d++){
  const a=rank(d)
  a.forEach((i,n)=>{
   const k=C(i).lastLeagueDT283??C(i).dt.k
   if(n===0)coachAward283(i,2,'Campeón de división',k)
   else if(d>1&&n<20)coachAward283(i,1,'Ascenso',k)
   else if(d<13&&n>=a.length-20)coachAward283(i,-1,'Descenso',k)
   else if(d<13&&(C(i).board26?.rank||0)>a.length-20)coachAward283(i,.5,'Permanencia',k)
  })
 }
 if(crown?.events.length===13){const a=champOrder();coachAward283(a[0],2,'Campeón de Campeones',C(a[0]).lastCrownDT283??C(a[0]).dt.k);coachAward283(a[1],1,'Subcampeón de Campeones',C(a[1]).lastCrownDT283??C(a[1]).dt.k)}
}
function coachRules283(){
 const head='Brecha|Goleada a favor|Victoria|Empate|Derrota|Goleada en contra',labels=['0–6,99','7–9,99','10–19,99','20–29,99','30–39,99','40+']
 return '<p>Global entre 55 y 100. Se comparan los globales permanentes de los clubes; penales se consideran empate. Favoritos: 50 % y sin rachas generales.</p><h3>Club inferior</h3>'+table(head,inferior283.map((a,n)=>row20(labels[n],...a.map(ovr))).join(''))+'<h3>Club superior</h3>'+table(head,superior283.map((a,n)=>row20(labels[n],...a.map(ovr))).join(''))+'<p>3 victorias +0,25; 5 invictos +0,25; 3 derrotas no meritorias −0,25 y 5 −0,50. Una derrota hasta 3 goles ante rival ≥20 superior no aumenta la presión ni la racha negativa. Libres: 30 días de gracia; luego −0,50 por cada 30 días, hasta −5.</p>'
}

// Precontratos: no adelantan vencimientos ni alteran los contratos de intercambio.
const preRecords283=()=>pro().v283?.pre||[]
const preLocked283=p=>active283()&&p&&Number.isInteger(p.pre283)&&preRecords283()[p.pre283]?.status==='Firmado'
function clubPre283(i){return (C(i).pre283||[]).map(n=>preRecords283()[n]).filter(Boolean)}
function preReservations283(i,k=-1){return active283()?clubPre283(i).filter(o=>o.status==='Firmado'&&o.k!==k):[]}
function preQuota283(i,k=-1){
 if(!active283())return 0
 const win=special()?0:Math.floor(pro().j/30)
 return preReservations283(i,k).filter(o=>o.arrival===season()&&(win===0||o.win===win)).length
}
const preMin283=p=>Math.round(p.v*.2),preMax283=p=>Math.round(p.v*.4)
function preReason283(to,p,extra=false){
 if(!active283()||!yr()||pro().j<60)return 'Desde J60 de la Liga'
 if(locked210(p)||costlyBlocked210(to))return 'Garantía deportiva o restricción por cuotas vencidas'
 if(!p||!fifaCompatible28(p.k)||p.i<0||p.i===to||p.years!==1||p.next22>season()+1)return 'Requiere último año de contrato en otro club'
 if(preLocked283(p))return 'Ya tiene un precontrato firmado'
 if(clubPre283(to).filter(o=>o.s===season()&&['Pendiente','Firmado','Concretado'].includes(o.status)).length>=4)return 'Límite de cuatro precontratos por temporada'
 if(clubPre283(to).some(o=>o.s===season()&&o.k===p.k))return 'Ya existe una propuesta de precontrato'
 if(!eligible(to,null,p,true,true)||!eligible(p.i,p,null,true,true))return 'Plantel o puesto protegido sin cobertura'
 const reserved=preReservations283(to)
 if(C(to).ids.length+reserved.length>=35||p.pos==='POR'&&squad(to).filter(a=>a.pos==='POR').length+reserved.filter(o=>P()[o.k].pos==='POR').length>=3)return 'No hay plaza proyectada'
 if(C(to).cash<preMin283(p)+annualFee22(p.v))return 'Saldo insuficiente para prima y contrato'
 return ''
}
function offerPre283(to,k,bonus,years){
 const p=P()[k]
 if(preReason283(to,p)||![1,2,3].includes(years)||!Number.isSafeInteger(bonus)||bonus<preMin283(p)||bonus>preMax283(p))return false
 const contract=annualFee22(p.v,years)
 if(C(to).cash<bonus+contract)return false
 const o={s:season(),arrival:season()+1,win:p.next22<=season()?0:p.window22,k,to,from:p.i,reference:p.v,bonus,contract,years,status:'Pendiente',day:yr().day}
 const n=preRecords283().push(o)-1;(C(to).pre283??=[]).push(n)
 return true
}
function unlockPre283(o,status,reason){
 o.status=status;o.reason=reason
 const p=P()[o.k];if(p?.pre283!=null&&preRecords283()[p.pre283]===o)delete p.pre283
}
function tickPre283(){
 if(!active283()||!yr()||pro().j<60)return
 for(const [n,o] of preRecords283().entries()){
  if(o.status!=='Pendiente')continue
  const p=P()[o.k]
  if(o.s!==season()||p.i!==o.from||p.years!==1||preLocked283(p)||locked210(p)||costlyBlocked210(o.to)||p.renew===true){unlockPre283(o,'Rechazado','Contrato o jugador no disponible');continue}
  if(C(o.to).cash<o.bonus+o.contract||active210()&&openCredits210(o.from).length&&!eligible(o.from,p,null,true,true)||!eligible(o.to,null,p,true,true)||C(o.to).ids.length+preReservations283(o.to).length>=35||
   p.pos==='POR'&&squad(o.to).filter(a=>a.pos==='POR').length+preReservations283(o.to).filter(a=>P()[a.k].pos==='POR').length>=3){
   unlockPre283(o,'Rechazado','Saldo o plaza insuficiente');continue
  }
  const a=playerAssessment282(o.to,p,{bonus:o.bonus,years:o.years,freeTerms:true})
  if(!accepts282(a.chance)){unlockPre283(o,'Rechazado','El jugador rechazó · '+a.chance+' %');continue}
  o.status='Firmado';o.chance=a.chance;p.pre283=n
  delete p.renew;delete p.yearsWanted22
  for(const b of [...pro().offers,...pro().early])if(b.status==='Pendiente'&&(b.k===p.k||b.swap===p.k)){b.status='Rechazada';b.reason23='Precontrato firmado'}
  headline26(p,'Contratos','firmó un precontrato con '+nameOf(o.to)+' para T'+o.arrival,5,o.to)
 }
}
function preExpire283(p){
 if(!preLocked283(p))return false
 const o=preRecords283()[p.pre283],to=o.to,from=p.i
 if(season()<o.arrival){
  // El acuerdo contempla continuar en el club de origen hasta el cambio de temporada.
  p.years=1;p.window22=0;p.next22=o.arrival;return true
 }
 if(season()!==o.arrival||from!==o.from||!eligible(from,p,null,true,true)||!eligible(to,null,p,false,true)||C(to).cash<o.bonus+o.contract){
  unlockPre283(o,'Incumplido','No se cumplen saldo, cupo o cobertura reglamentaria');return false
 }
 const prior=teamStrength(to),reward=signingReward27(to,p)
 rosterMove283(from,p,false);unpin22(from,p.k);C(from).ids.splice(C(from).ids.indexOf(p.k),1);C(from).sell++
 llegada24(p,to,null);p.i=to;C(to).ids.push(p.k);C(to).buy++;p.moved=true
 p.years=o.years;p.window22=o.win;p.next22=season()+1;p.request=false;p.idle=0;p.idleGames22=0
 for(const field of ['sale23','renew','review22','yearsWanted22','cut22','interest22'])delete p[field]
 C(to).targets=C(to).targets.filter(k=>k!==p.k);rosterMove283(to,p,true)
 money(to,-o.bonus,'Prima de precontrato · '+playerName(p.k),pro().j,'primas')
 money(to,-o.contract,'Contrato acordado · '+playerName(p.k),pro().j,'contrato')
 entryPrice(p,o.bonus*5)
 pro().deals.push([season(),pro().j,p.k,from,to,0,o.bonus,p.v])
 if(reward)sports22(to,reward,'Patrocinio · Incorporación destacada · '+playerName(p.k),pro().j)
 unlockPre283(o,'Concretado','Incorporación sin pase al vencer el contrato')
 updateStrength(to,prior);jerarquia24(to);jerarquia24(from)
 headline26(p,'Mercado','se incorporó por precontrato a '+nameOf(to),10,to)
 return true
}
function autoPre283(){
 if(!active283()||pro().j<60||pro().j%10)return
 const pool=eligiblePlayers28().filter(p=>p.i>=0&&p.years===1&&!p.renew&&!preLocked283(p)&&p.next22<=season()+1)
 const byRole=Object.fromEntries(roles26.map(r=>[r,pool.filter(p=>natural(p,r))]))
 for(const i of ids){
  if(!C(i).auto||C(i).cash<=0||clubPre283(i).filter(o=>o.s===season()&&['Pendiente','Firmado','Concretado'].includes(o.status)).length>=4)continue
  const role=roleNeeds26(i)[0],list=byRole[role.r],seen=new Set(),opts=[]
  const ctx=marketContext282()
  for(let z=0;z<20&&list.length;z++){
   const p=pick(list);if(seen.has(p.k)||p.i===i||p.o<role.titular-5&&p.o<role.reserve||preReason283(i,p))continue
   seen.add(p.k);const bonus=preMin283(p),years=p.age>=32?1:2
   if(C(i).cash<bonus+annualFee22(p.v,years))continue
   const a=playerAssessment282(i,p,{bonus,years,freeTerms:true,context:ctx})
   if(a.chance>=65)opts.push({p,bonus,years,score:a.chance+Math.min(10,p.o-stats[i].o)})
  }
  const best=opts.sort((a,b)=>b.score-a.score||a.p.k-b.p.k)[0]
  if(best)offerPre283(i,best.p.k,best.bonus,best.years)
 }
}
function prePanel283(i){
 if(!active283())return ''
 const rows=preRecords283().filter(o=>o.to===i||o.from===i).slice().reverse()
 return '<details '+(rows.some(o=>o.status==='Firmado'||o.status==='Pendiente')?'open':'')+'><summary>Precontratos · '+clubPre283(i).filter(o=>o.s===season()&&['Pendiente','Firmado','Concretado'].includes(o.status)).length+' / 4 esta temporada</summary><p>Desde J60, sin coste de pase. El jugador debe tener un año restante. La prima (20–40 %) y el contrato (5 % por año) se fijan al firmar y se cobran al incorporarse. Se reserva una plaza y un cupo de la primera ventana siguiente; si vence más tarde, se respeta también el cupo de su ventana de llegada. Sin renovación o traspaso tras la firma. En caso de incumplimiento reglamentario, no se ejecuta.</p>'+
 (rows.length?table('Jugador|Origen|Destino|Llegada|Prima|Contrato|Estado',rows.map(o=>row20(who(o.k),place20(o.from),place20(o.to),'T'+o.arrival+' · '+(o.win?'J'+o.win*30:'Inicio'),cash20(o.bonus),cash20(o.contract)+' · '+o.years+' año(s)',esc(o.status+(o.reason?' · '+o.reason:'')))).join('')):'<p>Sin precontratos.</p>')+'</details>'
}
function bidPre283(k){
 const p=P()[k],i=focus20,reason=preReason283(i,p)
 if(reason)return alert(reason)
 box.innerHTML='<form class="form21" id="preForm283"><h2>Precontrato · '+esc(playerName(k))+'</h2><p>'+place20(p.i)+' → '+place20(i)+' · incorporación T'+(season()+1)+' · '+(p.next22<=season()||p.window22===0?'Inicio':'J'+p.window22*30)+'</p><label>Prima · EUR (20–40 %)<input id="preBonus283" type="number" step="1" required min="'+preMin283(p)+'" max="'+preMax283(p)+'" value="'+preMin283(p)+'"></label><label>Contrato<select id="preYears283">'+[1,2,3].map(y=>op20(y,y+' año(s)',y===1)).join('')+'</select></label><div id="preQuote283"></div><div class="bar"><button class="go">Enviar precontrato</button><button type="button" onclick="box.close()">Cancelar</button></div></form>'
 const form=$('preForm283'),quote=()=>{const bonus=+$('preBonus283').value,years=+$('preYears283').value
  $('preQuote283').innerHTML='<p>Al incorporarse: '+cash20(bonus+annualFee22(p.v,years))+' · Pase 0</p><p>Interés del jugador: '+esc(assessmentText282(playerAssessment282(i,p,{bonus,years,freeTerms:true}),playerWeights282))+'</p>'}
 form.oninput=quote;form.onsubmit=e=>{e.preventDefault();if(!offerPre283(i,k,+$('preBonus283').value,+$('preYears283').value))return alert('Revisá condiciones, saldo y cupos.');box.close();change20()}
 quote();if(!box.open)box.showModal()
}

// LUF 2.10 · Infraestructura y garantía deportiva. Registro prospectivo,
// independiente del dinero de patrocinio, las multas y las refinanciaciones.
const infraRules210=[null,[20000,5000],[17500,5000],[15000,2500],[15000,2500],[12500,2500],[12500,2500],[10000,2500],[10000,2500],[7500,2500],[7500,2500],[5000,2500],[5000,2500]]
const creditRates210={10:3,20:5,30:8,50:12,75:18,100:25}
const creditAge210=a=>a<=21?.75:a<=25?.80:a<=29?.70:a<=32?.55:a<=35?.40:0
const clock210=()=> (season()-1)*102+pro().j
const active210=()=>!!pro()?.v210
const credits210=i=>(C(i).credit210||[]).map(n=>pro().v210.loans[n])
const openCredits210=i=>credits210(i).filter(a=>a.status==='Activo')
const pledged210=p=>!!(p&&active210()&&p.credit210!=null&&pro().v210.loans[p.credit210]?.status==='Activo')
const bankHeld210=p=>!!(p&&active210()&&p.credit210!=null&&pro().v210.loans[p.credit210]?.status==='Subasta')
const locked210=p=>pledged210(p)||bankHeld210(p)
const costlyBlocked210=i=>active210()&&openCredits210(i).some(a=>a.missed>=3)
const infraBusy210=i=>!!C(i).infra210?.work
function freshMerit210(i){return {s:season(),expected:C(i).board26?.rank??rank(div(i)).indexOf(i)+1,upsets:0,run:0,unbeaten:false,cup:0,crowds:0,homes:0}}
function ensure210(){
 if(!active26())return
 const u=pro()
 if(u.v210)return
 u.v210={since:[season(),yr()?.day||0,u.j],loans:[],lastLeague:clock210()}
 for(const i of ids){C(i).infra210={merit:freshMerit210(i),history:[]};C(i).credit210=[]}
}
function startInfrastructure210(){
 if(!active210())return
 for(const i of ids){const h=C(i).infra210;if(h.merit.s!==season()||pro().j===0&&!h.merit.homes&&!h.merit.run&&!h.merit.upsets)h.merit=freshMerit210(i)}
}
function recordMerit210(e,type){
 if(!active210()||rebuilding||!['league','cup','groups','playoff','champions','alt','altko'].includes(type))return
 for(const [i,f,a,gap] of [[e.x,e.r[0],e.r[1],e.delta],[e.y,e.r[1],e.r[0],-e.delta]]){
  const m=C(i).infra210.merit
  if(f>a&&gap>=10)m.upsets+=gap>=20?20:10
  m.run=f>=a?m.run+1:0;if(m.run>=10)m.unbeaten=true
  if(type==='cup')m.cup=Math.max(m.cup,({6:50,7:75,8:100,9:100})[dates[e.t]?.c]||0)
 }
}
function recordCrowd210(i,percent){
 if(!active210()||rebuilding)return
 const m=C(i).infra210.merit;m.crowds+=percent;m.homes++
}
function merit210(i,final=false){
 const m=C(i).infra210.merit,d=div(i),r=final?rank(d):[],pos=final?r.indexOf(i)+1:999
 const league=Math.max(pos===1?100:0,d>1&&pos<=20?70:0,pos<=5?80:0,m.expected-pos>=10?50:m.expected-pos>=5?25:0,d<13&&m.expected>r.length-20&&pos<=r.length-20?40:0)
 const cash=C(i).cash,afterTax=cash-Math.round(Math.max(0,cash-(C(i).inicial24??cash))*.2)
 const noDebt=afterTax>=0&&!(C(i).refi26?.left>0)&&!openCredits210(i).length
 return {league:final?league:0,cup:m.cup,upsets:m.upsets,run:m.unbeaten?25:0,debt:final&&noDebt?20:0,crowd:m.homes&&m.crowds/m.homes>90?30:0}
}
function infrastructureQuote210(i){
 const rule=infraRules210[div(i)-1],c=C(i),paid=c.work?constructionPlans[c.work.index].seats:0
 const seats=rule?Math.max(0,Math.min(rule[1],rule[0]-venue(i)-paid)):0
 return {seats,cap:rule?.[0]||0,duration:rule?.[1]===5000?30:15}
}
function closeInfrastructure210(){
 if(!active210())return
 for(const i of ids){
  const h=C(i).infra210,points=merit210(i,true),total=sum(Object.values(points)),q=infrastructureQuote210(i)
  if(h.history.some(v=>v.s===season()))continue
  const record={s:season(),division:div(i),points,total,seats:0,status:'Sin premio'}
  h.history.push(record)
  if(total>=100&&q.seats>0&&!h.work){
   record.seats=q.seats;record.status='Adjudicada'
   h.work={s:season(),seats:q.seats,left:q.duration,duration:q.duration,cap:q.cap}
   note20(nameOf(i)+' recibe una ampliación patrocinada de '+q.seats+' localidades.')
   if(fav(i)||pro().mis24.includes(i))titular25(nameOf(i)+' obtiene una ampliación patrocinada de '+q.seats+' localidades')
  }
 }
}
function progressInfrastructure210(){
 for(const i of ids){
  const h=C(i).infra210,w=h.work
  if(!w||C(i).work)continue
  if(--w.left>0)continue
  const seats=Math.max(0,Math.min(w.seats,w.cap-venue(i)))
  pro().stadiums[teams[i][3]]+=seats
  const record=h.history.find(a=>a.s===w.s);record.status='Terminada';record.seats=seats
  delete h.work
  note20(nameOf(i)+' inaugura '+seats+' localidades financiadas por su patrocinador.')
  if(fav(i)||pro().mis24.includes(i))titular25(nameOf(i)+' inaugura su ampliación patrocinada')
 }
}

function covered210(roster){
 return roster.length>=18&&roster.filter(p=>p.pos==='POR').length>=2&&roles26.every(r=>roster.filter(p=>natural(p,r)).length>=(r==='DFC'||r==='MC'?2:1))
}
function protectedRoster210(i,roster){
 return !active210()||!openCredits210(i).length||covered210(roster.filter(p=>!pledged210(p)&&!(pro().v283&&preLocked283(p))))
}
function creditRisk210(i){
 const c=C(i),severity=debtSeverity26(i),ratio=c.cash/Math.max(1,teamValue(i))
 return severity>=.30?['Crítica',.40]:severity>=.15?['Delicada',.60]:severity>0||ratio<.025?['Regular',.75]:ratio<.15?['Buena',.90]:['Excelente',1]
}
function creditExpiry210(p){return ((p.next22??season()+1)+p.years-2)*102+(p.window22||0)*30}
function creditTenure210(p){
 if(p.joinLeague210!=null)return clock210()-p.joinLeague210
 const last=pro().deals.findLast(d=>d[2]===p.k&&d[4]===p.i)
 return last?clock210()-((last[0]-1)*102+last[1]):clock210()
}
function principalLeft210(a){
 return Math.ceil(a.principal*a.left/a.total)
}
function creditQuote210(i,p,term){
 const c=C(i),loans=openCredits210(i),rate=creditRates210[term],risk=creditRisk210(i),value=teamValue(i)
 const cap=Math.max(0,Math.floor(Math.min((p?.v||0)*creditAge210(p?.age??99)*risk[1],value*.25-sum(loans.map(principalLeft210)))))
 let reason=''
 if(!p||p.i!==i||!fifaCompatible28(p.k))reason='Jugador ajeno al plantel'
 else if(!rate)reason='Plazo no disponible'
 else if(!creditAge210(p.age))reason='Edad no admitida'
 else if(locked210(p)||preLocked283(p))reason='Jugador comprometido'
 else if(loans.length>=2)reason='Máximo de dos créditos'
 else if(loans.some(a=>a.due>0))reason='Regularizá las cuotas vencidas primero'
 else if(credits210(i).some(a=>a.executed!=null&&clock210()-a.executed<102))reason='Ejecución de garantía durante las últimas 102 jornadas'
 else if(creditTenure210(p)<10)reason='Requiere diez jornadas en el club'
 else if(!p.years||creditExpiry210(p)<=clock210()+Number(term))reason='Contrato vence antes o al finalizar el crédito'
 else if(!covered210(squad(i).filter(q=>q!==p&&!pledged210(q)&&!(pro().v283&&preLocked283(q)))))reason='No conservaría 18 jugadores y cobertura indispensable'
 else if((pro().v26.release||[]).some(a=>a[0]===p.k)||preRecords283().some(o=>o.k===p.k&&o.status==='Pendiente'))reason='Tiene una salida pendiente'
 else if(cap<1)reason='Límite del 25 % del plantel'
 return {cap,rate,risk:risk[0],reason}
}
function requestCredit210(i,k,principal,term){
 if(!active210())return false
 const p=P()[k],q=creditQuote210(i,p,term)
 if(q.reason||!Number.isSafeInteger(principal)||principal<1||principal>q.cap)return false
 const total=principal+Math.round(principal*q.rate/100)
 const a={i,k,principal,value:p.v,term,rate:q.rate,total,left:total,due:0,scheduled:0,paid:0,missed:0,start:clock210(),status:'Activo',risk:q.risk}
 const n=pro().v210.loans.push(a)-1;C(i).credit210.push(n);p.credit210=n
 money(i,principal,'Crédito con garantía · '+playerName(k),pro().j,'creditCapital210')
 note20(nameOf(i)+' recibe financiación con garantía de '+playerName(k)+'.')
 return true
}
function payCredit210(a,amount){
 if(a?.status!=='Activo'||!Number.isSafeInteger(amount)||amount<=0||amount>a.left||C(a.i).cash<amount)return false
 money(a.i,-amount,'Cuota de crédito · '+playerName(a.k),pro().j,'creditPay210')
 a.left-=amount;a.paid+=amount;a.due=Math.max(0,a.due-amount)
 if(!a.due)a.missed=0
 if(!a.left){a.status='Cancelado';a.ended=clock210();delete P()[a.k].credit210;note20(nameOf(a.i)+' cancela el crédito de '+playerName(a.k)+'.')}
 return true
}
function executeCredit210(a){
 const p=P()[a.k],old=teamStrength(a.i)
 if(p.i!==a.i||!covered210(squad(a.i).filter(q=>q!==p&&!pledged210(q))))throw Error('Garantía deportiva sin cobertura')
 a.status='Subasta';a.executed=clock210();a.windows=[];a.bids=[];a.recovery=0
 // La ejecución transfiere el jugador a custodia, no a otro club.
 discard(p,true,true);p.credit210=pro().v210.loans.indexOf(a)
 updateStrength(a.i,old);jerarquia24(a.i)
 note20(nameOf(a.i)+' pierde a '+playerName(a.k)+' por ejecución de garantía.')
 titular25(nameOf(a.i)+' pierde a '+playerName(a.k)+' por impago del crédito deportivo')
}
function loanTick210(a){
 if(a.status!=='Activo'||clock210()<=a.start)return
 const elapsed=Math.min(a.term,clock210()-a.start),target=Math.floor(a.total*elapsed/a.term)
 a.due=Math.min(a.left,Math.max(0,target-a.paid));a.scheduled=target
 if(a.due>0&&C(a.i).cash>0)payCredit210(a,Math.min(a.due,C(a.i).cash))
 if(a.status!=='Activo')return
 if(a.due>0){
  a.missed++;if(a.missed>=5)executeCredit210(a)
  else if(fav(a.i)||pro().mis24.includes(a.i))note20(nameOf(a.i)+' · Crédito: '+a.missed+' cuota(s) impagas'+(a.missed===4?' · último aviso':a.missed===3?' · incorporaciones onerosas bloqueadas':''))
 }else a.missed=0
}
const bankWindow210=()=>season()*4+Math.floor(pro().j/30)
const bankMinimum210=a=>Math.max(1,Math.ceil(P()[a.k].v*((a.windows.length>=2||a.windows.length===1&&windowOpen()&&!a.windows.includes(bankWindow210()))?.50:.70)))
function bankEligible210(a,i,price,bonus,years){
 const p=P()[a.k]
 return a.status==='Subasta'&&bankHeld210(p)&&!p.moved&&i!==a.i&&!costlyBlocked210(i)&&Number.isSafeInteger(price)&&price>=bankMinimum210(a)&&[1,2,3].includes(years)&&Number.isSafeInteger(bonus)&&bonus>=fee(p)&&bonus<=fee(p,40)&&C(i).cash>=price+bonus+annualFee22(p.v,years)&&eligible(i,null,p,false,false,true)
}
function bankBid210(n,i,price,bonus,years){
 const a=pro().v210.loans[n]
 if(!windowOpen()||!a||!bankEligible210(a,i,price,bonus,years)||a.bids.some(b=>b.i===i&&b.status==='Pendiente'))return false
 a.bids.push({i,price,bonus,years,status:'Pendiente',window:bankWindow210()});return true
}
function bankSale210(a,b){
 const p=P()[a.k],i=b.i,old=teamStrength(i),contract=annualFee22(p.v,b.years),recovery=Math.floor(b.price*.95),surplus=Math.max(0,recovery-a.left)
 if(!bankEligible210(a,i,b.price,b.bonus,b.years))return false
 if(!accepts282(playerAssessment282(i,p,{bonus:b.bonus,years:b.years}).chance))return false
 const reward=signingReward27(i,p)
 a.status='Vendido';a.ended=clock210();a.recovery=Math.min(a.left,recovery);a.commission=b.price-recovery;a.surplus=surplus;a.shortfall=Math.max(0,a.left-recovery);a.left=0;a.due=0;a.buyer=i;a.sale=b.price
 delete p.credit210;llegada24(p,i,null);addFree22(p,i);p.years=b.years;p.window22=Math.floor(pro().j/30);p.moved=true;p.request=false;p.idleGames22=0;p.joinLeague210=clock210()
 delete p.sale23;delete p.renew;delete p.review22;delete p.yearsWanted22
 C(i).buy++;C(i).targets=C(i).targets.filter(k=>k!==p.k);rosterMove283(i,p,true)
 money(i,-b.price,'Subasta bancaria · '+playerName(p.k),pro().j,'creditAuction210')
 money(i,-b.bonus,'Prima · '+playerName(p.k),pro().j,'primas')
 money(i,-contract,'Contrato · '+playerName(p.k),pro().j,'contrato')
 if(surplus)money(a.i,surplus,'Excedente subasta · '+playerName(p.k),pro().j,'creditSurplus210')
 pro().deals.push([season(),pro().j,p.k,-1,i,b.price,b.bonus,p.v])
 updateStrength(i,old);jerarquia24(i);if(reward)sports22(i,reward,'Patrocinio · Incorporación destacada · '+playerName(p.k),pro().j)
 headline26(p,'Mercado','se incorpora por subasta bancaria a '+nameOf(i),10,i)
 b.status='Aceptada';for(const o of a.bids)if(o!==b&&o.status==='Pendiente')o.status='Rechazada'
 return true
}
function bankTick210(wasOpen){
 if(!wasOpen)return
 const win=bankWindow210(),closing=[4,34,64,94].includes(pro().j)
 for(const a of pro().v210.loans){
  if(a.status!=='Subasta'||a.executed===clock210()||P()[a.k].moved)continue
  if(!a.windows.includes(win)){a.windows.push(win);if(a.windows.length>2)throw Error('Ventanas de subasta inválidas')}
  const p=P()[a.k],price=bankMinimum210(a),bonus=fee(p),years=1
  // Una ronda de ofertas IA por ventana, junto a las ofertas manuales.
  if(a.aiWindow!==win){
   a.aiWindow=win
   const pool=ids.filter(i=>C(i).auto&&!pro().mis24.includes(i)&&bankEligible210(a,i,price,bonus,years)&&!a.bids.some(b=>b.i===i&&b.window===win)&&p.o>=stats[i].o-4).map(i=>[i,playerAssessment282(i,p,{bonus,years}).chance]).filter(x=>x[1]>=70).sort((x,y)=>y[1]-x[1])
   for(const [i] of pool.slice(0,5))a.bids.push({i,price,bonus,years,status:'Pendiente',window:win})
  }
  for(const b of a.bids.filter(b=>b.status==='Pendiente').sort((x,y)=>y.price-x.price||y.bonus-x.bonus)){
   if(bankSale210(a,b))break
   b.status='Rechazada'
  }
  if(a.status==='Subasta'&&closing&&a.windows.length===2){
   a.status='Liberado';a.ended=clock210();a.shortfall=a.left;a.left=0;a.due=0;delete p.credit210
   note20(playerName(p.k)+' queda libre tras dos ventanas de subasta bancaria.')
  }
 }
}
function autoCredit210(){
 if(pro().j%10!==0)return
 for(const i of ids){
  const c=C(i)
  if(!c.auto||pro().mis24.includes(i)||c.cash>=0||openCredits210(i).length||debtSeverity26(i)>=.15)continue
  const expenses=Math.round(teamValue(i)*.005),principal=Math.min(Math.ceil(-c.cash+expenses),expenses*5)
  if(principal<=0)continue
  // Sólo un crédito prudente para un déficit transitorio; nunca refinanciar en cadena.
  if(credits210(i).some(a=>clock210()-a.start<102))continue
  const candidates=squad(i).filter(p=>!locked210(p)&&p.age<=35&&p.v>=principal&&creditExpiry210(p)>clock210()+30).sort((a,b)=>(a.rol24??0)-(b.rol24??0)||a.v-b.v)
  for(const p of candidates){
   const q=creditQuote210(i,p,30)
   if(!q.reason&&q.cap>=principal&&principal*1.08/30<=expenses*.15&&principal>-c.cash){requestCredit210(i,p.k,principal,30);break}
  }
 }
}
function leagueFinance210(){
 if(!active210()||rebuilding||clock210()<=pro().v210.lastLeague)return false
 pro().v210.lastLeague=clock210()
 progressInfrastructure210()
 for(const a of pro().v210.loans)loanTick210(a)
 autoCredit210()
 return true
}
function validate210(){
 if(!active210())return
 const u=pro().v210,seen=new Set()
 if(!Array.isArray(u.loans)||!Array.isArray(u.since)||!Number.isSafeInteger(u.lastLeague)||u.lastLeague>clock210())throw Error('Registro 2.10 inválido')
 for(const i of ids){
  const c=C(i),h=c.infra210
  if(!h?.merit||!Array.isArray(h.history)||!Array.isArray(c.credit210)||h.merit.s!==season()&&!(state.setup23&&h.merit.s===season()-1))throw Error('Infraestructura 2.10 inválida')
  if(h.work&&(!Number.isInteger(h.work.left)||h.work.left<1||h.work.left>h.work.duration||h.work.seats<1||h.work.seats+venue(i)+(c.work?constructionPlans[c.work.index].seats:0)>h.work.cap))throw Error('Obra patrocinada inválida')
  if(openCredits210(i).length>2||!protectedRoster210(i,squad(i)))throw Error('Cobertura de garantía inválida')
  for(const n of c.credit210){if(seen.has(n)||u.loans[n]?.i!==i)throw Error('Crédito duplicado');seen.add(n)}
 }
 if(seen.size!==u.loans.length)throw Error('Crédito sin club')
 for(const [n,a] of u.loans.entries()){
  const p=P()[a.k]
  if(!p||!creditRates210[a.term]||!['Activo','Cancelado','Subasta','Vendido','Liberado'].includes(a.status)||![a.principal,a.total,a.left,a.due,a.paid,a.missed].every(v=>Number.isSafeInteger(v)&&v>=0)||a.due>a.left||a.left>a.total)throw Error('Saldo de crédito inválido')
  if(a.status==='Activo'&&(p.i!==a.i||p.credit210!==n||a.paid+a.left!==a.total||a.missed>4)||a.status==='Subasta'&&(p.i!==-1||p.credit210!==n||!Array.isArray(a.windows)||a.windows.length>2||!Array.isArray(a.bids)))throw Error('Custodia de garantía inválida')
 }
 for(const p of P())if(p.credit210!=null&&(!locked210(p)||u.loans[p.credit210].k!==p.k))throw Error('Garantía duplicada o huérfana')
}
function qBlocked210(o){return o.swap!=null&&costlyBlocked210(o.from)&&sellerNet(o)<0}
function infrastructurePanel210(i){
 if(!active210())return ''
 const h=C(i).infra210,m=h.merit,q=infrastructureQuote210(i),points=merit210(i),total=sum(Object.values(points)),w=h.work
 const extra=w?Math.round(w.seats*(m.homes?m.crowds/m.homes:70)/100)*ticketRates[div(i)-1]:0
 return '<section class="investment20 development210"><h3>Ampliación patrocinada</h3>'+
 (w?'<p><b>+'+number20(w.seats)+' localidades · '+(C(i).work?'En espera de la obra existente':'Obra financiada por el patrocinador')+'</b></p><progress value="'+(w.duration-w.left)+'" max="'+w.duration+'" aria-label="Avance de ampliación patrocinada"></progress><p>Restan '+w.left+' jornadas de Liga · Aforo actual '+number20(venue(i))+' · Recaudación local adicional estimada '+cash20(extra)+'</p>':q.seats?'<p>Objetivo: <b>'+total+' / 100 puntos</b> · Premio: '+number20(q.seats)+' localidades · Límite del programa: '+number20(q.cap)+'</p><progress value="'+Math.min(total,100)+'" max="100" aria-label="Mérito del patrocinador"></progress>':'<p>El estadio o la división no cumple las condiciones actuales del programa.</p>')+
 '<p>Victorias ante superiores '+points.upsets+' · Copa '+points.cup+' · Invicto '+points.run+' · Ocupación '+points.crowd+'</p><p>Ocupación registrada: '+(m.homes?number20(dec(m.crowds/m.homes))+' % ('+m.homes+' localías)':'Sin partidos registrados')+' · Los méritos de clasificación y deuda se evalúan al cierre de temporada.</p>'+
 '<details><summary>Objetivos e historial</summary><p>Campeón 100 · Top 5 80 · Ascenso 70 · Superar previsión por 10/5 puestos 50/25 · Evitar descenso previsto 40 (sólo el mayor). Copa: octavos 50, cuartos 75, semifinal 100. Vencer a un club de +10/+20 global: 10/20. Diez invicto: 25 una vez. Sin deuda: 20. Ocupación superior al 90 %: 30. Se entrega como máximo un premio por temporada, sin movimiento de dinero.</p>'+
 table('Temporada|División|Puntos|Localidades|Estado',h.history.slice().reverse().map(a=>row20(a.s,a.division,a.total,number20(a.seats),esc(a.status))).join(''))+'</details></section>'
}
function creditPlayerOptions210(i,term){
 return squad(i).slice().sort((a,b)=>b.v-a.v).map(p=>{
  const q=creditQuote210(i,p,term)
  return '<option value="'+p.k+'" '+(q.reason?'disabled':'')+'>'+esc(playerName(p.k))+' · '+p.age+' años · '+(q.reason?q.reason:cash20(q.cap))+'</option>'
 }).join('')
}
let creditTermUI210=30,creditPlayerUI210=null
function creditPanel210(i){
 if(!active210())return ''
 const c=C(i),risk=creditRisk210(i),loans=credits210(i),term=creditTermUI210
 const candidate=P()[creditPlayerUI210],p=candidate?.i===i&&!creditQuote210(i,candidate,term).reason?candidate:squad(i).find(p=>!creditQuote210(i,p,term).reason)
 const q=p?creditQuote210(i,p,term):null
 return '<section class="investment20 development210"><h3>Crédito con garantía deportiva</h3><p>Riesgo: <b>'+risk[0]+'</b> · Cupos: '+openCredits210(i).length+'/2 · Capital pendiente estimado: '+cash20(sum(openCredits210(i).map(principalLeft210)))+' · Límite de cartera: '+cash20(Math.floor(teamValue(i)*.25))+'</p>'+
 (costlyBlocked210(i)?'<p class="loss">Incorporaciones onerosas y precontratos bloqueados por cuotas vencidas.</p>':'')+
 '<div class="bar"><label>Plazo <select aria-label="Plazo del crédito" onchange="creditTermUI210=+this.value;render()">'+Object.entries(creditRates210).map(([t,r])=>op20(t,t+' jornadas · '+r+' %',+t===term)).join('')+'</select></label><label>Garantía <select aria-label="Jugador en garantía" onchange="creditPlayerUI210=+this.value;render()"><option value="">Elegir jugador</option>'+creditPlayerOptions210(i,term).replace('value="'+p?.k+'"','value="'+p?.k+'" selected')+'</select></label></div>'+
 (q?'<p>Valor de referencia '+cash20(p.v)+' · Máximo disponible '+cash20(q.cap)+'</p><div class="bar"><label>Capital <input id="creditAmount210" type="number" min="1" max="'+q.cap+'" step="1" value="'+q.cap+'" oninput="creditPreview210('+term+')"></label><span id="creditPreview210">'+creditTotalText210(q.cap,term)+'</span>'+tag20('Solicitar crédito','confirmCredit210('+i+','+p.k+','+term+')','go')+'</div>':'<p>No hay un jugador que cumpla las condiciones para este plazo.</p>')+
 '<p>El contrato y el jugador permanecen en el club. No se permiten pases ni rescisión mientras sea garantía. Interés simple, cobro al cierre de liga y ejecución al quinto impago consecutivo.</p>'+
 (loans.length?'<div class="creditHistory210">'+loans.slice().reverse().map(a=>{
  const n=pro().v210.loans.indexOf(a)
  return '<article><b>'+who(a.k)+' · '+esc(a.status)+'</b><p>Capital '+cash20(a.principal)+' · '+a.term+' jornadas · '+a.rate+' % · Total '+cash20(a.total)+'</p><p>Pendiente '+cash20(a.left)+' · Vencido '+cash20(a.due)+' · Impagos '+a.missed+'/5'+(a.executed!=null?' · Garantía ejecutada':'')+'</p>'+
  (a.status==='Activo'?tag20('Amortizar','manualPayCredit210('+n+')')+(a.due?tag20('Regularizar vencido','manualPayCredit210('+n+',true)'):''):a.status==='Vendido'||a.status==='Liberado'?'<p>Recuperado '+cash20(a.recovery||0)+' · Excedente '+cash20(a.surplus||0)+' · Pérdida asumida por el banco '+cash20(a.shortfall||0)+'</p>':'')+'</article>'
 }).join('')+'</div>':'')+bankPanel210(i)+'</section>'
}
function creditTotalText210(amount,term){
 if(!Number.isSafeInteger(amount)||amount<1)return 'Ingresá un capital válido'
 const total=amount+Math.round(amount*creditRates210[term]/100)
 return 'Total '+cash20(total)+' · Cuota aprox. '+cash20(Math.ceil(total/term))
}
function creditPreview210(term){$('creditPreview210').textContent=creditTotalText210(+$('creditAmount210').value,term)}
function confirmCredit210(i,k,term){
 const amount=+$('creditAmount210').value
 if(!confirm('¿Solicitar '+cash20(amount)+' con garantía de '+playerName(k)+'? '+creditTotalText210(amount,term)))return
 if(!requestCredit210(i,k,amount,term))return alert('El crédito no cumple las condiciones actuales.')
 change20()
}
function manualPayCredit210(n,due=false){
 const a=pro().v210.loans[n],max=Math.min(a.left,Math.max(0,C(a.i).cash))
 if(max<1)return alert('No hay saldo disponible.')
 const raw=due?String(a.due):prompt('Importe a amortizar (máximo '+max+')',String(max))
 if(raw==null)return
 if(!payCredit210(a,Number(raw)))return alert('Importe inválido o saldo insuficiente.')
 change20()
}
function bankPanel210(i){
 if(!active210())return ''
 const auctions=pro().v210.loans.map((a,n)=>[a,n]).filter(([a])=>a.status==='Subasta')
 return '<details class="auction210" '+(auctions.length?'open':'')+'><summary>Subastas bancarias · '+auctions.length+' jugadores</summary><p>Precio mínimo: 70 % del valor actual en la primera ventana, 50 % en la segunda. Se aplican cupos, contrato, prima y aceptación del jugador. Las ofertas se resuelven al cierre de Liga; en caso de no venta en dos ventanas, el jugador queda libre.</p>'+
 '<p>Club comprador: '+club(i)+' · Saldo '+cash20(C(i).cash)+'</p>'+
 (!auctions.length?'<p>No hay garantías en subasta.</p>':table('Jugador|Global|Pos.|Mínimo|Estado',auctions.map(([a,n])=>{
  const p=P()[a.k],minimum=bankMinimum210(a),pending=a.bids.some(b=>b.i===i&&b.status==='Pendiente')
  return row20(who(p.k),ovr(p.o),esc(p.pos),cash20(minimum),pending?'Oferta pendiente':windowOpen()&&bankEligible210(a,i,minimum,fee(p),1)?tag20('Ofertar','manualBankBid210('+n+','+i+')'):'No disponible')
 }).join('')))+'</details>'
}
function manualBankBid210(n,i){
 const a=pro().v210.loans[n],p=P()[a.k],min=bankMinimum210(a),raw=prompt('Oferta por '+playerName(p.k)+' · mínimo '+min+' · prima '+cash20(fee(p))+' · contrato '+cash20(annualFee22(p.v)),String(min))
 if(raw==null)return
 if(!bankBid210(n,i,Number(raw),fee(p),1))return alert('La oferta no cumple las condiciones.')
 change20()
}
