// Los objetivos pertenecen al club. La comparación es temporal y no altera el plantel.
let comparison21=[null,null],lookup21=['','']
function targetActions(p){
 const i=focus20,inList=C(i).targets.includes(p.k),chosen=comparison21.includes(p.k)
 return '<div class="bar actions21">'+(p.i===i?'':tag20((inList?'Quitar de objetivos de ':'Objetivo de ')+place20(i),'targetPlayer('+p.k+')',inList?'on':''))+
 tag20(chosen?'Ver comparación':comparison21[0]==null?'Comparar jugador':'Comparar con '+esc(playerName(comparison21[0])),'selectCompare('+p.k+')')+
 tag20('Ver objetivos de '+place20(i),'box.close();go(32)')+'</div>'
}
function targetPlayer(k){
 const c=C(focus20)
 if(!P()[k]||!fifaCompatible28(k)||P()[k].i===focus20)return
 c.targets=c.targets.includes(k)?c.targets.filter(j=>j!==k):[...c.targets,k]
 change20();profile20(k)
}
function selectCompare(k){
 if(!comparison21.includes(k)){
  const n=comparison21[0]==null?0:1
  comparison21[n]=k;lookup21[n]=''
 }
 box.close();go(32)
}
function optionsCompare(n){
 const term=fold(lookup21[n]),other=comparison21[1-n],current=comparison21[n]
 const list=[]
 if(current!=null)list.push(current)
 if(term){
  for(const p of eligiblePlayers28()){
   if(list.length>=60)break
   if(p.k!==other&&p.k!==current&&fold(playerName(p.k)+' '+currentClub20(p)+' '+fichas[p.k][0]).includes(term))list.push(p.k)
  }
 }else for(const k of [...C(focus20).targets,...C(focus20).ids,...pro().tracked]){
  if(k!==other&&!list.includes(k))list.push(k)
 }
 return op20('',term&&!list.length?'Sin coincidencias':'Elegí un jugador',current==null)+list.map(k=>op20(k,playerName(k)+' · '+currentClub20(P()[k])+' · '+P()[k].pos+' · '+number20(P()[k].o),k===current)).join('')
}
function filterCompare(n,v){
 lookup21[n]=v
 $('compareList'+n).innerHTML=optionsCompare(n)
}
function compareTable(){
 const [a,b]=comparison21.map(k=>P()[k])
 if(!a||!b)return '<p>Elegí dos jugadores. Podés buscar por nombre, club o ID FIFA, o usar el botón Comparar de sus fichas.</p>'
 const fields=[
  ['Club',currentClub20],['Posición',positions20],['Edad',p=>p.age],
  ['Global',p=>p.o,1],['Potencial',p=>p.cap,1],['Por desarrollar',p=>dec(p.cap-p.o),1],
  ['Valor',p=>p.v,-1,cash20],['Contrato',p=>p.i<0?'Libre':p.years+' temp.'],
  ['Mínimo estimado para fichar',p=>p.i===focus20?null:signingCost(p),-1,cash20],
  ['Ánimo',p=>Math.round(p.m),1],['Energía',p=>p.energy,1],['Estado',status20],
  ['Partidos',p=>p.apps,1],['Minutos',p=>p.min,1],['Goles',p=>p.g,1],['Asistencias',p=>p.a,1],
  ['Goles y asistencias / 90 min',p=>p.min?dec((p.g+p.a)*90/p.min):null,1],
  ['Nota media',p=>p.apps?dec(p.marks/p.apps):null,1],
  ['Vallas invictas',p=>p.pos==='POR'?p.cs:null,1],['Amarillas',p=>p.y,-1],['Rojas',p=>p.r,-1],
  ['Once ideal esta temporada',p=>p.ideal||0,1],['Once ideal en su carrera',p=>p.honours?.length||0,1]
 ]
 const body=fields.map(([label,fn,dir,fmt])=>{
  const values=[fn(a),fn(b)]
  return row20(label,...values.map((v,n)=>{
   const high=dir&&v!=null&&values[1-n]!=null&&dir*(v-values[1-n])>0
   return '<span class="'+(high?'profit20':'')+'">'+(v==null?'—':fmt?fmt(v):typeof v==='string'?esc(v):number20(v))+'</span>'
  }))
 }).join('')
 return '<section class="compareTable21"><table><thead><tr><th>Temporada '+season()+'</th><th>'+who(a.k)+'</th><th>'+who(b.k)+'</th></tr></thead><tbody>'+body+'</tbody></table></section>'+
 '<p>En verde, el valor más favorable. Para una compra se estima el pase al valor actual más la prima mínima. Se incluye un año de contrato al 5 %. El vendedor puede exigir otro importe.</p>'
}
function targetsPanel(i){
 const c=C(i),assess=scoutingContext(i)
 const list=c.targets.map(k=>{
  const p=P()[k],v=assess(p)
  return row20(who(k),p.pos,place20(p.i),p.o,p.cap,p.i>=0?p.years:'Libre',cash20(p.v),cash20(signingCost(p)),v.chance===null?'—':v.chance+' %'+(v.blockedNow?' *<br><small>'+esc(v.reason)+'</small>':''),tag20('Comparar','selectCompare('+k+')')+tag20('Quitar','removeTarget('+k+')'))
 }).join('')
 const inputs=[0,1].map(n=>'<div class="form21"><label>Jugador '+(n+1)+'<input type="search" placeholder="Nombre, club o ID FIFA" value="'+esc(lookup21[n])+'" oninput="filterCompare('+n+',this.value)"></label>'+
 '<select id="compareList'+n+'" aria-label="Elegir jugador '+(n+1)+'" onchange="comparison21['+n+']=this.value===\'\'?null:+this.value;render()">'+optionsCompare(n)+'</select></div>').join('')
 return '<div class="bar"><h2>Objetivos de '+place20(i)+' · '+c.targets.length+'</h2>'+tag20('Buscar jugadores','searchRole20(&quot;&quot;)','go')+(pro().v26?tag20('Buscar intercambios','go(41)'):'')+'</div>'+
 '<p>Agregá jugadores desde su ficha. La lista es privada de este club y se mantiene al cambiar de temporada. Marcar un objetivo no envía una oferta.</p>'+
 (list?table('Jugador|Pos.|Club|Global|Pot.|Contrato|Valor|Costo estimado|Probabilidad|Acciones',list):'')+
 '<div class="bar"><h2>Comparador</h2>'+tag20('Limpiar','comparison21=[null,null];lookup21=[\'\',\'\'];render()')+'</div><div class="duo">'+inputs+'</div>'+compareTable()
}
function toggleTarget27(k){
 const c=C(focus20)
 if(P()[k]?.i===focus20||!P()[k]||!fifaCompatible28(k))return
 c.targets=c.targets.includes(k)?c.targets.filter(j=>j!==k):[...c.targets,k]
 change20()
}
function removeTarget(k){
 const c=C(focus20)
 c.targets=c.targets.filter(v=>v!==k);change20()
}

function contractText27(terms){
 const [years,window,next]=terms
 return years+' año(s) · vence '+(window===0?'Inicio':'J'+window*30)+' / T'+(next+years-1)
}
function bid20(k,preferredSwap=null){
 const i=focus20,p=P()[k];if(!p||!fifaCompatible28(k))return
 const free=p.i<0,plan=mayPlan(p),[lo,hi]=feeRange(p)
 const swap=free||plan?'':'<label>Intercambiar por<select id="swap"><option value="">Sin intercambio</option>'+pick20(C(i).ids.filter(k=>(!pro().v24||!P()[k].moved)&&P()[k].sale23!==-1),preferredSwap)+'</select></label><small>Para recibir una compensación en dinero indicá un importe negativo.</small>'
 box.innerHTML='<form class="form21" id="offer21"><small>'+(plan?'PROPUESTA ANTICIPADA · J'+nextWindow():'MERCADO ABIERTO')+'</small><h2>'+esc(playerName(k))+'</h2>'+
 '<p>'+place20(p.i)+' → '+place20(i)+'<br>Valor '+cash20(p.v)+' · Saldo '+cash20(C(i).cash)+'</p>'+(pro().v26&&!free?'<p>Rol del vendedor: '+nivel24[p.rol24??0]+' · Pase mínimo estimado '+cash20(Math.round(p.v*priceRatio26(i,p,null)))+' · Podés ofertar más. Una contraoferta del vendedor y una segunda propuesta final.</p>':'')+
 (plan?'<p>La oferta se evalúa al abrir el próximo mercado. En ese momento se comprueban saldo, cupos y autorizaciones. Los importes de tu oferta quedan fijos.</p>':'')+
 (free?'':'<label id="priceLabel21"><span id="caption21">Precio del pase · EUR</span><input required type="number" step="1" id="bid" min="0" value="'+(pro().v26?candidatePrice26(i,p):p.v)+'"></label>')+swap+
 '<div id="bonusGroup21"><label>Prima al jugador · EUR ('+lo+'–'+hi+' %)<input type="number" step="1" required id="bonus21" min="'+fee(p)+'" max="'+fee(p,hi)+'" value="'+fee(p)+'"></label>'+
 '<div class="bar">'+[lo,(lo+hi)/2,hi].map(rate=>'<button type="button" onclick="setBonus21('+k+','+rate+')">'+number20(rate)+' %</button>').join('')+'</div></div>'+
 '<label id="contractGroup27">Contrato · 5 % por año<select id="years22"><option value="1">1 año</option><option value="2">2 años</option><option value="3">3 años</option></select></label>'+
 '<div class="quote21" id="quote21" aria-live="polite"></div><div class="bar"><button id="confirmBid21" class="go">Enviar propuesta</button><button type="button" onclick="box.close()">Cancelar</button></div></form>'
 const form=$('offer21')
 form.oninput=()=>quote21(k)
 if(!free&&!plan)$('swap').onchange=()=>{
  $('bid').value=$('swap').value===''?p.v:p.v-P()[+$('swap').value].v
  quote21(k)
 }
 form.onsubmit=e=>{e.preventDefault();send20(k)}
 if(preferredSwap!=null&&$('swap')&&$('swap').value===String(preferredSwap))$('bid').value=p.v-P()[preferredSwap].v
 quote21(k)
 if(!box.open)box.showModal()
}
function setBonus21(k,rate){
 $('bonus21').value=fee(P()[k],rate)
 quote21(k)
}
function bidFields21(k){
 const p=P()[k],raw=$('swap')?.value
 const q=raw?P()[+raw]:null
 return {p,q,cost:p.i<0?0:Number($('bid').value),bonus:q?pro().v26?0:fee(p,20):Number($('bonus21').value)}
}
function quote21(k){
 const {p,q,cost,bonus}=bidFields21(k),carry=!!q&&!!pro().v26
 $('contractGroup27').hidden=carry;$('years22').disabled=carry
 $('bonusGroup21').hidden=!!q
 $('bonus21').disabled=!!q
 if(p.i>=0){
  $('caption21').textContent=q?'Compensación en dinero · EUR':'Precio del pase · EUR'
  if(q)$('bid').removeAttribute('min')
  else $('bid').min=0
 }
 const valid=Number.isSafeInteger(cost)&&Number.isSafeInteger(bonus)&&
  (q||cost>=0&&bonus>=fee(p)&&bonus<=fee(p,feeRange(p)[1]))
 const values=carry?[p.v,q.v]:q?swapPrices(p.v,q.v,cost):[directPrice(p.i<0,cost,bonus)]
 const years=+$('years22').value,contract=carry?0:annualFee22(p.v,years)
 const total=cost+bonus+contract,other=q?(carry?0:fee(q,20)+annualFee22(q.v,years))-cost:0
 const issue=!valid?'Revisá los importes y el rango de la prima.':
  total>0&&total>C(focus20).cash?'Saldo insuficiente.':
  q&&other>0&&other>C(p.i).cash?'El otro club no tiene saldo para la compensación.':
  pro().v26&&windowOpen()&&(!eligible(focus20,q,p)||p.i>=0&&!eligible(p.i,p,q))?'No disponible ahora · cupos o puestos protegidos. Podés marcar un objetivo.':''
 const line=(label,value)=>'<p>'+label+' <b>'+cash20(value)+'</b></p>'
 $('quote21').innerHTML=(valid&&carry?
  '<p><b>Contratos vigentes · sin primas ni coste de renovación</b></p><p>'+esc(playerName(k))+' · '+contractText27(contractTerms27(p))+'</p><p>'+esc(playerName(q.k))+' · '+contractText27(contractTerms27(q))+'</p>'+
  line(total<0?'Compensación a recibir':total>0?'Compensación a pagar':'Sin compensación',Math.abs(total))+
  line('Valor de '+esc(playerName(k)),p.v)+line('Valor de '+esc(playerName(q.k)),q.v)+
  line('Compensación por diferencia de valores',p.v-q.v)+
  '<p>El vendedor y ambos jugadores deben aceptar. Los contratos se renuevan únicamente en su vencimiento.</p>':valid?
  line('Prima para '+esc(playerName(k))+(q?' · 20 %':''),bonus)+line('Contrato · '+years+' año(s)',contract)+line(total<0?'Ingreso neto':'Costo total',Math.abs(total))+line('Nuevo valor del jugador',values[0])+
  (q?line('Prima a cargo del otro club · 20 %',fee(q,20))+line('Contrato a cargo del otro club',annualFee22(q.v,years))+line('Nuevo valor de '+esc(playerName(q.k)),values[1]):''):'')+
  (valid&&pro().v26?(carry?(()=>{
   const a=swapAssessment282({to:focus20,from:p.i,k:p.k,swap:q.k,cost,carry27:true})
   return '<p><b>Evaluación deportiva estimada (independiente)</b></p><p>Tu club: '+esc(assessmentText282(a.buyer,clubWeights282))+' · decisión tuya</p><p>Otro club: '+esc(assessmentText282(a.seller,clubWeights282))+'</p><p>'+
    esc(playerName(p.k))+': '+esc(assessmentText282(a.player,playerWeights282))+'</p><p>'+esc(playerName(q.k))+': '+esc(assessmentText282(a.other,playerWeights282))+'</p>'
  })():'<p>Probabilidad del jugador: '+esc(assessmentText282(playerAssessment282(focus20,p,{bonus,years}),playerWeights282))+'</p>'):'')+
  (issue?'<p class="loss">'+issue+'</p>':'')+
  (mayPlan(p)&&C(focus20).ids.length>=(pro().v24?35:24)?'<small>Tu plantel está completo. Sin vacante al abrir el mercado, la oferta será rechazada.</small>':'')
 $('confirmBid21').disabled=!!issue
}
function send20(k){
 const {q,cost,bonus}=bidFields21(k)
 if(!offer(focus20,k,cost,q?.k??null,bonus,+$('years22').value))return alert('Revisá importes, saldo, cupos, puestos protegidos o propuestas anteriores. Hay 15 propuestas y 4 compras/libres + 4 intercambios por ventana.')
 box.close();save();go(pro().v24?30:27)
}
function preAnswer21(n,accept){
 const o=pro().early[n]
 if(o?.status!=='Pendiente')return
 if(accept)o.approved=true
 else o.status='Rechazada'
 change20()
}
function offersTable21(clubs,incoming,early){
 const list=early?pro().early:pro().offers
 const rows=list.map((o,n)=>{
  if(!clubs.includes(incoming?o.from:o.to))return ''
  const name=early?'preAnswer21':'answer20'
  const action=pro().v26&&o.status==='Pendiente'&&o.counter26!=null?(incoming?bidStatus23(o):bidStatus23(o)+' '+tag20('Responder','manualReply26('+n+','+early+')','go')+tag20('Rechazar',name+'('+n+',false)')):incoming&&o.status==='Pendiente'&&!o.approved&&!o.stage23?
   tag20(early?'Autorizar':'Aceptar',name+'('+n+',true)','go')+tag20('Rechazar',name+'('+n+',false)')+(pro().v26&&o.from>=0&&!o.second26?tag20('Contraoferta','manualCounter26('+n+','+early+')'):''):
   state.year23?bidStatus23(o):o.status==='Pendiente'&&o.approved?'Autorizada · '+(o.openAt?'J'+o.openAt:'al cierre'):esc(o.status)
  return row20(place20(o.to),place20(o.from),who(o.k),P()[o.k].pos,o.swap==null?'—':who(o.swap),
   cash20(purchaseOf(o)),cash20(bonusOf(o)),o.swap==null?'—':cash20(o.otherBonus||0),(swapCarry27(o)?'Vigentes<br>'+contractText27(o.terms27)+'<br>'+contractText27(o.otherTerms27):cash20(o.contract22||0)),cash20(totalOf(o)),action)
 }).join('')
 return rows?table('Comprador|Vendedor|Jugador|Pos.|Intercambio|Pase o ajuste|Prima comprador|Prima vendedor|Contrato|Costo comprador|Estado',rows):'<p>Sin propuestas para mostrar.</p>'
}
function earlyPanel21(clubs){
 if(!nextWindow()||windowOpen())return ''
 return '<section class="early21"><article><small>PRÓXIMA APERTURA · J'+nextWindow()+'</small><h2>Ofertas anticipadas</h2><p>Podés presentar propuestas por transferibles o jugadores en su último año desde la ficha. Se resuelven al abrir el mercado si hay saldo, cupo y acuerdo de las partes. Una autorización manual todavía requiere el consentimiento del jugador.</p>'+
 tag20('Buscar contratos por vencer',"category20='Último año de contrato';chance20='likely';filter20='';ranges251=rangeFields251.map(()=>['','']);page20=0;order20.search=['Global',-1];go(29)",'go')+'</article>'+
 '<details open><summary>Recibidas · Favoritos y club seleccionado</summary>'+offersTable21(clubs,true,true)+'</details>'+
 '<details open><summary>Enviadas</summary>'+offersTable21(clubs,false,true)+'</details></section>'
}
function dealHistory21(i){
 return table('T|J|Jugador|Pos.|Desde|Hacia|Pase o ajuste|Prima del destino|Valor al llegar',pro().deals.filter(d=>d[3]===i||d[4]===i).reverse().map(([s,j,k,a,b,v,bonus,price,terms])=>
  row20(s,j,who(k),P()[k].pos,place20(a),place20(b),cash20(v),bonus==null?'—':cash20(bonus),price==null?'—':cash20(price)+(terms?'<small>Contrato heredado · '+contractText27(terms)+'</small>':''))).join(''))
}

// Intercambios deportivos. Una búsqueda no consume azar, no ofrece jugadores
// ni modifica los planteles. Las coberturas evitan contar un futbolista dos veces.
let tradePlayer27=null,tradeRole27='DC',tradeMode27='either',tradePage27=0
const tradeModes27={either:'Necesita mi puesto o tiene excedente',both:'Ambas condiciones',need:'Necesita mi puesto',surplus:'Tiene excedente del puesto buscado'}
function exchangeCandidates27(to,q,role,mode='either'){
 if(!q||q.i!==to||q.moved||q.sale23===-1||!roles26.includes(role))return []
 const matches=[]
 for(const i of ids){
  if(i===to)continue
  const coverage=cover26(i),assigned=new Set(coverage.fill.filter(Boolean).map(p=>p.k))
  const own=coverage.slots.flatMap((r,n)=>r===role?[coverage.fill[n]]:[])
  const over=own.every(Boolean)?squad(i).filter(p=>natural(p,role)&&!assigned.has(p.k)):[],
        surplus=new Set(over.map(p=>p.k))
  const needs=roleNeeds26(i,!windowOpen()),target=needs.find(n=>n.r===q.pos)
  const shortage=target&&(target.missing||target.backup||target.exit||needs[0].r===q.pos)
  const want=!!shortage,excess=over.length>0
  if(mode==='both'?!(want&&excess):mode==='need'?!want:mode==='surplus'?!excess:!want&&!excess)continue
  const context=marketContext282()
  const candidates=squad(i).filter(p=>natural(p,role)&&!p.moved&&p.sale23!==-1&&eligible(to,q,p,true)&&eligible(i,p,q,true))
   .map(p=>({p,excess:surplus.has(p.k),difference:p.v-q.v,assessment:swapAssessment282({to,from:i,k:p.k,swap:q.k,cost:p.v-q.v,carry27:true},context)}))
   .sort((a,b)=>Number(b.excess)-Number(a.excess)||b.assessment.seller.chance-a.assessment.seller.chance||b.p.o-a.p.o||a.p.k-b.p.k)
  matches.push({i,want,excess,over:over.length,target,candidates})
 }
 return matches.sort((a,b)=>Number(b.want&&b.excess)-Number(a.want&&a.excess)||Number(!!b.candidates.length)-Number(!!a.candidates.length)||b.over-a.over||
  (b.candidates[0]?.p.o||0)-(a.candidates[0]?.p.o||0)||a.i-b.i)
}
function tradeOverview284(i){
 const balance=C(i).cash
 const list=Object.entries(coverageNatural25(i)).map(([r,{n,count,delta,k}])=>{
  const status=k===0?'Falta titular':k===1?'Falta relevo':delta>0?'Excedente':'Cubierto'
  const tone=k===0?'lack':k===1?'backup':delta>0?'extra':'enough'
  return '<div class="tradeRole284 '+tone+'" data-role="'+r+'"><b>'+r+'</b><strong>'+ (delta>0?'+':'')+delta+'</strong><small>'+status+' · '+n+'/'+(2*count)+'</small></div>'
 }).join('')
 return '<div class="tradeTop284"><button class="clubReturn20" onclick="go(30)">← Volver a Dirección del club</button><div class="tradeBalance284"><small>'+place20(i)+' · Saldo disponible</small><strong class="'+(balance<0?'loss':balance>0?'profit20':'')+'">'+cash20(balance)+'</strong></div></div>'+
 '<article class="tradeCoverage284"><h2>Cobertura natural de posiciones</h2><div class="tradeRoles284">'+list+'</div><p>Objetivo: titulares y un relevo natural por plaza. Los números indican jugadores faltantes (−) o sobrantes (+) respecto de ese objetivo. Igual que en Dirección, un jugador con posiciones secundarias puede cubrir más de un puesto; los excedentes no garantizan que sea transferible.</p></article>'
}
function tradeTable284(j,rows){
 const head='Jugador|Global|Valor|Contrato vigente|Diferencia de valores|Club rival / tu club|Jugador recibido / ofrecido|Acciones'
 return '<section class="tradeGrid284" tabindex="0" aria-label="Jugadores candidatos de '+place20(j)+'"><table><thead><tr>'+head.split('|').map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></section>'
}
function tradeFinder27(i){
 const roster=squad(i).filter(p=>fifaCompatible28(p.k)&&!p.moved&&p.sale23!==-1).sort((a,b)=>b.o-a.o||a.k-b.k)
 if(!roster.some(p=>p.k===tradePlayer27))tradePlayer27=null
 const q=P()[tradePlayer27],canOffer=windowOpen()&&quota28(i,true)<4&&pro().offers.filter(o=>o.to===i).length<15
 const choices='<div class="bar tradeFilters27"><label>Mi club<select data-club-picker="id" aria-label="Club para intercambiar" onchange="focus20=+this.value;tradePlayer27=null;tradePage27=0;render()">'+
  [...new Set([...pro().mis24,...state.fav,...seedOrder])].map(k=>op20(k,nameOf(k),k===i)).join('')+'</select></label>'+
  '<label>Jugador que ofrezco<select aria-label="Jugador que ofrezco" onchange="tradePlayer27=this.value===&quot;&quot;?null:+this.value;tradePage27=0;render()">'+op20('','Elegí un jugador',tradePlayer27===null)+
  roster.map(p=>op20(p.k,playerName(p.k)+' · '+p.pos+' · '+ovr(p.o)+' · '+cash20(p.v),p.k===tradePlayer27)).join('')+'</select></label>'+
  '<label>Puesto que busco<select aria-label="Puesto que busco" onchange="tradeRole27=this.value;tradePage27=0;render()">'+roles26.map(r=>op20(r,r,tradeRole27===r)).join('')+'</select></label>'+
  '<label>Coincidencia<select aria-label="Coincidencia de intercambio" onchange="tradeMode27=this.value;tradePage27=0;render()">'+Object.entries(tradeModes27).map(([v,n])=>op20(v,n,tradeMode27===v)).join('')+'</select></label></div>'
 const overview=tradeOverview284(i)
 const info='<article><p>'+quotaText28(i)+'</p><p>Se comparan las necesidades deportivas del club y los excedentes respecto de la cobertura de titulares y relevos naturales. Primero aparecen las coincidencias dobles. Las opciones que afectan puestos protegidos se excluyen de los candidatos.</p><p>'+(canOffer?'Mercado abierto · La propuesta requiere aprobación del otro club y de ambos jugadores.':'Planificación · Podés guardar candidatos como objetivos. Para negociar, esperá una ventana y cupos disponibles.')+'</p></article>'
 if(!q)return overview+choices+info+'<p>Elegí el jugador que querés ofrecer.</p>'
 const list=exchangeCandidates27(i,q,tradeRole27,tradeMode27),pages=Math.max(1,Math.ceil(list.length/20))
 tradePage27=clamp(tradePage27,0,pages-1)
 const nav='<div class="bar pager20"><span>'+list.length+' clubes · Página '+(tradePage27+1)+' de '+pages+'</span>'+
 (tradePage27?tag20('← Anterior','tradePage27--;render()'):'')+(tradePage27+1<pages?tag20('Siguiente →','tradePage27++;render()'):'')+'</div>'
 const cards=list.slice(tradePage27*20,tradePage27*20+20).map(({i:j,want,excess,over,target,candidates})=>{
  const reason=(want?'Busca '+q.pos+' · '+(target.missing?'Falta titular':target.backup?'Falta relevo':target.exit?'Posible baja':'Prioridad técnica'):'')+
   (want&&excess?' · ':'')+(excess?over+' excedente(s) de '+tradeRole27:'')
  const rows=candidates.map(({p,excess,difference,assessment})=>{
   const now=canOffer&&eligible(i,q,p)&&eligible(j,p,q),selected=C(i).targets.includes(p.k)
   return row20(who(p.k)+(excess?'<small>Excedente de cobertura</small>':''),ovr(p.o),cash20(p.v),contractText27(contractTerms27(p)),
    (difference>0?'Pagás ':difference<0?'Recibís ':'')+cash20(Math.abs(difference)),assessment.seller.chance+' % · '+assessment.buyer.chance+' %',assessment.player.chance+' % · '+assessment.other.chance+' %',
    tag20(selected?'✓ Objetivo':'Añadir objetivo','toggleTarget27('+p.k+')',selected?'on':'')+(now?tag20('Negociar','bid20('+p.k+','+q.k+')','go'):''))
  }).join('')
  return '<article class="tradeClub27"><h3>'+club(j)+' · Global '+ovr(stats[j].o)+'</h3><p>'+esc(reason)+'</p>'+
   (rows?tradeTable284(j,rows):'<p>Sin candidato elegible para el intercambio ahora. La necesidad deportiva se conserva como referencia.</p>')+'</article>'
 }).join('')
 return overview+choices+info+'<article><strong>Ofrecés '+who(q.k)+'</strong> · '+q.pos+' · '+ovr(q.o)+' · '+cash20(q.v)+'<p>Contrato: '+contractText27(contractTerms27(q))+'</p></article>'+nav+cards+(list.length?'':'<p>Sin coincidencias. Probá otro jugador, puesto o tipo de coincidencia.</p>')
}
