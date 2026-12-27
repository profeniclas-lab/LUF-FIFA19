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
}
function newYear26(){
 if(!active26())return
 const a=pro().v26
 a.original={};a.manual={};a.climate={};a.award={};a.coverage=[season(),1]
 for(const p of P()){p.startO26=p.o;if(season()>1){valuation26(p,0);openValuation(p)}}
 for(const i of ids){const c=C(i);c.startValue26=teamValue(i);c.startCash26=c.cash;c.debtBase26=c.cash;delete c.board26}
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
 return '<div class="match26"><small>'+esc(e.label)+'</small><div>'+club(e.x===i?e.y:e.x)+' <b>'+score+'</b></div><small>'+result+(b?' · Localía climática +'+b:'')+'</small></div>'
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
 const pool=eligiblePlayers28().filter(p=>early?mayPlan(p):p.sale23!==-1&&!p.moved&&(p.i<0||p.sale23===1||p.request||p.min<u.j*28||Math.random()<1-.93**(1+visibility(p))))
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
  const canDirect=c.ids.length+directPending<35&&(early?0:quota28(i))+directPending<4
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
 pending.sort((a,b)=>bonusOf(b)-bonusOf(a)||score(b)-score(a))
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

let section26='Grandes titulares',pageNews26=0,onlyNews26=false,followingNews27=false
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
function newsPlayers26(){
 const list=(pro().v26.feed?.[section26]||[]).filter(n=>(!onlyNews26||fav(n.i)||fav(n.other))&&(!followingNews27||n.following27||tracked27(P()[n.k],n.other)))
 const categories=['Grandes titulares','Seguimiento','Mercado','Rendimiento','Lesiones','Contratos','Selecciones']
 pageNews26=clamp(pageNews26,0,Math.max(0,Math.ceil(list.length/10)-1))
 const start=10*pageNews26
 return '<h2>Noticias de jugadores</h2><div class="bar"><select aria-label="Noticias de jugadores" onchange="section26=this.value;pageNews26=0;render()">'+categories.map(k=>op20(k,k,section26)).join('')+'</select><label><input type="checkbox" '+(onlyNews26?'checked':'')+' onchange="onlyNews26=this.checked;pageNews26=0;render()"> Solo favoritos</label><label><input type="checkbox" '+(followingNews27?'checked':'')+' onchange="followingNews27=this.checked;pageNews26=0;render()"> Solo jugadores seguidos</label></div>'+
 (list.slice(start,start+10).map(n=>'<article><small>T'+n.s+' · '+date22(n.d)+' · '+esc(n.type)+'</small><p>'+tag20(esc(playerName(n.k)),'profile20('+Number(n.k)+')')+' '+esc(n.text)+'</p></article>').join('')||'<p>Sin novedades para este filtro desde la actualización.</p>')+
 (start?tag20('Más recientes','pageNews26--;render()'):'')+(start+10<list.length?tag20('Ver anteriores','pageNews26++;render()'):'')
}

// No se añaden al diccionario histórico: setDerby conserva la fecha de activación.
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
 const busy=new Set(),rows=[],known=(x,y)=>state.rivals?.[derbyKey(x,y)]||classicNames[derbyKey(x,y)]
 for(const k of Object.keys({...classicNames,...state.rivals}))if(level(...k.split('-').map(Number),state.days.length))k.split('-').forEach(i=>busy.add(+i))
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
function rivalsPanel26(){
 const rows=proposals26()
 return '<details><summary>Clásicos documentados y rivales propuestos · '+rows.length+'</summary><p>Para clubes sin clásico se busca en el mismo país con brechas de hasta 3, 6 y 10 puntos. Después se priorizan países cercanos y nivel similar. Solo se aplica desde la fecha abierta si aceptás.</p>'+rows.map(([x,y,n,label])=>'<article><small>'+label+' · ±'+(n*2)+' de ánimo</small><p>'+club(x)+' × '+club(y)+'</p>'+tag20('Activar','setDerby('+x+','+y+','+n+')')+'</article>').join('')+'</details>'
}
