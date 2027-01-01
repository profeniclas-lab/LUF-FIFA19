// Reglamento 2.4. Se activa al inscribir la primera temporada de una partida nueva.
const normal24=r=>({MCD:'MC',EI:'MI',ED:'MD'})[r]||r
const campos24=['MI','MD','DC','MCO','MC','LI','LD','DFC']
const matriz24=[
 [100,90,50,55,55,75,65,40],[90,100,50,55,55,65,75,40],
 [75,75,100,90,65,40,40,40],[65,65,75,100,90,55,55,40],
 [65,65,40,75,100,55,55,85],[75,65,50,55,65,100,90,65],
 [65,75,50,55,65,90,100,65],[40,40,40,55,85,75,75,100]]
function posicion24(p,r){
 if(p.pos===r||p.extra.includes(r))return p.o
 if(p.pos==='POR'||r==='POR')return 0
 return Math.max(40,p.o*matriz24[campos24.indexOf(r)][campos24.indexOf(p.pos)]/100)
}
const fisico24=e=>e>=90?1:e>=80?.97:e>=70?.92:e>=60?.85:e>=50?.75:e>=40?.65:.5
function efectivo24(p,r){
 const base=posicion24(p,r)
 if(!base)return 0
 return dec(clamp(base*fisico24(fitEnergy23(p))+(p.m-50)*.06+(p.last.length?avg(p.last)-6.5:0),1,99))
}
const riesgo24=p=>.004+(100-p.energy)*.00012+(p.energy<60?.014:0)+Math.max(0,p.age-32)*.0002
function gasto24(r,min){
 const [a,b]=({POR:[5,8],DFC:[13,17],LD:[20,25],LI:[20,25],MC:[19,24],MI:[21,26],MD:[21,26],MCO:[17,22],DC:[16,21]})[r]
 return Math.round(randomInt(a,b)*min/90)
}
const nivel24=['Reserva','Promesa','Suplente','Rotación','Titular','Estrella']
function jerarquia24(i){
 if(pro().v26)return actualRole26(i)
 const xi=bestEleven22(i,false),list=squad(i).sort((a,b)=>b.o-a.o)
 let sub=0
 for(const p of list)p.rol24=xi.includes(p.k)?(p.o>=stats[i].o+3?5:4):sub++<7?3:p.age<=23?1:sub<=14?2:0
}
function asignar24(list,ideal,pins,t,prioridad=1){
 const rows=list.slice()
 while(rows.length<11)rows.push({k:null})
 const scored=positions.map((r,z)=>rows.map(p=>{
  if(p.k===null)return 0
  if((r==='POR')!==(p.pos==='POR'))return -5000
  if(pins[z]===p.k&&(ideal||fitEnergy23(p)>=55))return 10000
  if(ideal)return posicion24(p,r)
  const rotation=t==='N'?0:prioridad===0?(p.rol24>=4?-7:3):prioridad===2&&p.rol24>=4?2:0
  return efectivo24(p,r)+rotation
 }))
 return resolver24(rows,scored.map(a=>a.map(v=>-v))).map((k,n)=>k!=null&&((positions[n]==='POR')===(P()[k].pos==='POR'))?k:null)
}
function prioridad24(i,t){
 const c=C(i),p=c.priority24?.[t]??(t==='L'||t==='K'||t==='C'?2:1)
 if(p===2||!yr())return p
 const next=plan23.slice(yr().day+1,yr().day+3)
 return next.some(v=>v.kind==='L'&&(c.priority24?.[dates[v.d].c>=0?'K':'L']??2)>p)?0:p
}
function fitness24(i,t){
 const xi=lineup(i,t),base=bestEleven22(i,false)
 return clamp(sum(xi.map((k,n)=>(k==null?0:efectivo24(P()[k],positions[n]))-(base[n]==null?0:posicion24(P()[base[n]],positions[n]))))/11,-26,5)
}
function animo24(p,d){
 const before=p.emocion24||0,after=clamp(before+d,-10,10)
 p.m=dec(clamp(p.m+after-before,0,100));p.emocion24=after
}
function llegada24(p,i,out){
 const others=squad(i).filter(a=>a!==out),same=others.filter(a=>a.pos===p.pos).sort((a,b)=>b.o-a.o)
 const seats=principal24(p.pos),starter=same.length<seats||p.o>same[seats-1].o
 if(same.length>seats)same.forEach((a,n)=>{
  if(n>=seats)animo24(a,starter?-5:-3)
  else if(p.o>a.o)animo24(a,-5)
 })
 if(starter)for(const a of others)if(a.pos!==p.pos)animo24(a,3)
 p.m=50;animo24(p,5)
}
function renovacion24(){
 for(const p of P()){p.moved=false;delete p.emocion24}
 for(const i of ids){const c=C(i);c.buy=c.swaps28=c.sell=0;c.inicial24=c.cash;c.deuda24=[];c.ayuda24=0;c.base25=0;c.form25=null;c.impuesto24=0}
 pro().grace22=4;pro().standings=ids.map(i=>group(div(i)).indexOf(i)+1)
 if(season()>1)expire22(0)
 for(const i of ids)jerarquia24(i)
}
function inicio24(){
 const u=pro()
 if(!u.v24){
  u.v24=1;u.mis24??=[];u.mov24=[];u.history24=[]
  for(const p of P()){
   p.pos=normal24(p.pos);p.extra=[...new Set(p.extra.map(normal24))].filter(r=>r!==p.pos)
   delete p.review22;delete p.cut22
   if(p.i>=0)p.window22=p.years===1?0:1
  }
  for(const i of ids){
   const c=C(i);delete c.extraKeeper22
   const porteros=squad(i).filter(p=>p.pos==='POR').sort((a,b)=>b.o-a.o)
   for(const p of porteros.slice(3))discard(p)
  }
  for(const i of ids){
   const c=C(i)
   while(c.ids.length<18){
    const p=P().filter(a=>!newFifa212(a.k)&&a.i<0&&a.pos!=='POR'&&fichas[a.k][8]==='libre').sort((a,b)=>a.v-b.v)[0]
    addFree22(p,i);p.window22=0
    money(i,-fee(p)-annualFee22(p.v),'Regularización · '+playerName(p.k),0,'contrato')
    u.deals.push([season(),0,p.k,-1,i,0]);p.moved=true
   }
   c.cash=Math.max(c.cash,Math.ceil(teamValue(i)*.15))
  }
 }
 renovacion24()
 for(const [y,j,k,,to] of u.deals)if(y===season()&&!j&&to>=0)P()[k].moved=true
 nuevaLun24()
}
function ayuda24(f,a,d,visita){
 if(f>a)return d>=30?60:d>=20?50:d>=12?40:visita&&d>=0?25:10
 if(f===a)return d>=20?40:d>=12?30:visita?10:0
 return d>=20?(a-f<=3?30:f>=2?25:0):0
}
function multa24(){
 for(const i of ids){
  const c=C(i),rate=c.ayuda24;c.ayuda24=0
  const base=c.base25;c.base25=0
  if(!base||c.cash>=0)continue
  const fine=Math.round(base*.05),aid=Math.round(fine*rate/100)
  c.deuda24.push([yr().day,fine,aid])
  money(i,-fine,'Multa · 5 % de plantel y DT · '+date22(yr().day),pro().j,'multa24')
  money(i,aid,'Ayuda deportiva · '+rate+' %',pro().j,'ayuda24')
 }
}
function cierre24(){
 const u=pro(),balances=[]
 for(const i of ids){
  const c=C(i),tax=Math.round(Math.max(0,c.cash-c.inicial24)*.2)
  c.impuesto24=tax;money(i,-tax,'Impuesto anual a las ganancias',u.j,'ganancias24')
  balances.push([c.inicial24,c.cash,tax,c.deuda24])
 }
 u.history24.push({balances,offers:u.mov24.concat(u.offers),season:season()});u.mov24=[]
 renovarN24()
}
function estado24(i){
 const c=C(i),v=teamValue(i),risk=-c.cash/v
 return risk>=.30?'Recuperación económica':risk>=.15?'Gastos restringidos':risk>=.05?'Priorizar ventas':risk>0?'Saldo negativo':'Saldo positivo'
}
// Preferencias de visualización de esta sesión: no se guardan dentro de la partida.
let mineMode29='cards',mineSort29='division'
function pendingMine29(i){return [...pro().early,...pro().offers].filter(a=>a.status==='Pendiente'&&a.from===i&&!a.approved&&!a.stage23).length}
function mineOrder29(mine){
 const ranking=new Map(),alerts=new Map(),pending=new Map()
 for(const i of mine){if(!ranking.has(div(i)))ranking.set(div(i),rank(div(i)));if(mineSort29==='attention')alerts.set(i,clubAlerts28(i));if(mineSort29==='pending')pending.set(i,pendingMine29(i))}
 const pos=i=>ranking.get(div(i)).indexOf(i)+1
 const orders={division:(a,b)=>div(a)-div(b)||pos(a)-pos(b),position:(a,b)=>pos(a)-pos(b)||div(a)-div(b),name:(a,b)=>nameOf(a).localeCompare(nameOf(b),'es'),balance:(a,b)=>C(b).cash-C(a).cash,pending:(a,b)=>pending.get(b)-pending.get(a),attention:(a,b)=>alerts.get(b).filter(v=>v.critical).length-alerts.get(a).filter(v=>v.critical).length||alerts.get(b).length-alerts.get(a).length}
 return mine.slice().sort((a,b)=>orders[mineSort29](a,b)||nameOf(a).localeCompare(nameOf(b),'es'))
}
function mineActions29(i){
 return '<div class="mineActions29">'+tag20('Dirección','focus20='+i+';go(30)','plain29')+tag20('Plantel · '+C(i).ids.length,'focus20='+i+';go(26)','plain29')+tag20('Finanzas','focus20='+i+';go(28)','plain29')+'</div>'
}
function mineDetails29(i){
 return '<details class="mineDetails29"><summary>Detalles y administración</summary>'+fitnessReport28(i)+(pro().v283?peoplePanel283(i):'')+prioridades24(i)+tag20('Quitar de Mis clubes','miClub24('+i+',false)')+'</details>'
}
function misClubes24(){
 const mine=pro().mis24,order=mineOrder29(mine)
 const available=[...new Set([...state.fav,...ids])].filter(i=>!mine.includes(i))
 const controls='<div class="mineToolbar29" aria-label="Mis clubes"><div class="bar">'+(available.length?'<select data-club-picker="id" aria-label="Club para administrar" id="agregar24">'+available.map(i=>op20(i,(fav(i)?'★ ':'')+nameOf(i),false)).join('')+'</select>'+tag20('Agregar','miClub24(+document.getElementById(&quot;agregar24&quot;).value,true)','go'):'')+'</div><div class="bar mineSort29"><label>Ordenar por <select aria-label="Orden de Mis clubes" onchange="mineSort29=this.value;render()">'+Object.entries({division:'División',position:'Posición',name:'Nombre',balance:'Saldo',pending:'Propuestas por responder',attention:'Requieren atención'}).map(([v,label])=>op20(v,label,v===mineSort29)).join('')+'</select></label><div class="mineModes29">'+['cards','table'].map((v,n)=>'<button aria-pressed="'+(mineMode29===v)+'" onclick="mineMode29=&quot;'+v+'&quot;;render()">'+['Tarjetas','Tabla'][n]+'</button>').join('')+'</div></div></div>'
 if(!mine.length)return controls+'<p>Agregá los clubes que querés administrar. Los favoritos se conservan por separado.</p>'
 if(mineMode29==='table')return controls+mineCallups211()+'<section class="mineTable29"><table><thead><tr><th>Club</th><th>Clasificación</th><th>Saldo y estado</th><th>Partido / último resultado</th><th>Gestión</th></tr></thead><tbody>'+order.map(i=>'<tr data-mine="'+i+'"><td>'+club(i)+'</td><td>'+positionMine28(i)+'</td><td>'+resumen25(i,false)+'</td><td>'+dayClub26(i)+'</td><td>'+mineActions29(i)+mineDetails29(i)+'</td></tr>').join('')+'</tbody></table></section>'
 return controls+mineCallups211()+'<div class="mineGrid29">'+order.map(i=>'<article class="mineCard29" data-mine="'+i+'"><h2>'+club(i)+'</h2>'+positionMine28(i)+resumen25(i)+mineActions29(i)+mineDetails29(i)+'</article>').join('')+'</div>'
}
function positionMine28(i){
 const d=div(i),table=rank(d),pos=table.indexOf(i)+1,z=zone(d,pos,table.length)
 return '<p><strong class="'+z+'">'+pos+'º / '+table.length+'</strong> · División '+d+' · '+stats[i].p+' pts · '+stats[i].g+' PJ'+(z==='up'?' · Ascenso':z==='down'?' · Descenso':'')+' <small>(oficial)</small></p>'
}
function fitnessReport28(i){
 const xi=bestEleven22(i,false),first=xi.map(k=>P()[k]).filter(Boolean),s=squad(i),low=first.filter(p=>fitEnergy23(p)<70),hurt=first.filter(p=>p.hurt)
 return '<details><summary>Condición física · '+Math.round(avg(first.map(fitEnergy23)))+' % en el once · '+low.length+' por debajo del 70 % · '+s.filter(p=>p.hurt).length+' lesionados</summary><p>Energía actual y estimada para la fecha (incluye la recuperación prevista si corresponde). Once de referencia por nivel, no cambia la alineación del partido.</p>'+
 table('Posición|Jugador|Energía actual|Para la fecha|Global efectivo|Estado',xi.map((k,n)=>{
  const p=P()[k];return row20(positions[n],p?who(k):'Sin cobertura',p?p.energy+' %':'—',p?fitEnergy23(p)+' %':'—',p?ovr(efectivo24(p,positions[n])):'—',p?status20(p):'—')
 }).join(''))+'</details>'
}
function clubAlerts28(i){
 const c=C(i),s=squad(i),order=rank(div(i)),pos=order.indexOf(i)+1,first=bestEleven22(i,false).map(k=>P()[k]).filter(Boolean),items=[]
 const add=(label,page,critical=false)=>items.push({label,page,critical})
 if(stats[i].g>=10&&pos>order.length-10)add('Entre los 10 últimos de su división ('+pos+'º)',1,true)
 if(stats[i].m<40)add('Ánimo '+ovr(stats[i].m)+' / 100',37,stats[i].m<25)
 const form=forms12[i]||[]
 if(form.length>=3&&form.slice(-3).every(x=>x==='P'))add('Tres derrotas consecutivas',37)
 if(form.length>=5&&form.slice(-5).every(x=>x==='G'||x==='E'))add('Cinco partidos sin perder',37)
 const tired=first.filter(p=>fitEnergy23(p)<70).length,injured=first.filter(p=>p.hurt).length
 if(tired>=4)add(tired+' titulares con energía menor al 70 %',26,true)
 if(injured>=3)add(injured+' titulares lesionados',26,true)
 const coverage=cover26(i),missing=roles26.filter(r=>coverage.fill.slice(0,11).some((p,n)=>coverage.slots[n]===r&&!p))
 if(missing.length)add('Falta cobertura natural: '+missing.join(', '),26)
 if(c.cash<0||c.refi26?.due>0)add('Saldo negativo o cuotas vencidas · '+cash20(c.cash),28,debtSeverity26(i)>=.15)
 if(boardPressure26(i))add('Entrenador bajo presión de la directiva',30,true)
 if(pro().v283){const coh=cohesion283(i),low=s.filter(p=>satisfaction283(p)<40),locked=s.filter(preLocked283);if(coh<40)add('Cohesión baja · '+coh+' / 100',26,true);if(low.length)add(low.length+' jugador(es) insatisfecho(s)',26,low.some(p=>satisfaction283(p)<20));if(locked.length)add(locked.length+' jugador(es) con precontrato firmado',27);if(preReservations283(i).length)add(preReservations283(i).length+' precontrato(s) por incorporar',27)}
 if(pro().sync28&&pro().sync28.rosters?.[i]!==rosterSync28(i))add('Cambios de plantel desde el último TSV generado',42)
 const pending=pro().offers.filter(o=>o.status==='Pendiente'&&(o.to===i||o.from===i)).length
 if(pending)add(pending+' propuesta(s) de mercado pendiente(s)',27)
 if(pro().v210){for(const a of openCredits210(i))if(a.due)add('Crédito deportivo · '+a.missed+'/5 impagos · '+cash20(a.due),28,a.missed>=3);if(C(i).infra210.work)add('Ampliación patrocinada · '+C(i).infra210.work.left+' jornadas restantes',28)}
 const expiring=s.filter(p=>p.years===1&&(p.next22??season()+1)<=season()+1).length
 if(expiring)add(expiring+' contrato(s) en último año',26)
 return items
}
function mineAlerts28(){
 const all=(pro().mis24||[]).map(i=>[i,clubAlerts28(i)]).filter(([,a])=>a.length)
 // Mostrar cinco avisos, críticos primero; el resto continúa disponible aquí.
 const items=all.flatMap(([i,a])=>a.map(v=>({i,...v}))).sort((a,b)=>Number(b.critical)-Number(a.critical))
 const group=rows=>{
  const clubs=new Map()
  for(const v of rows){if(!clubs.has(v.i))clubs.set(v.i,[]);clubs.get(v.i).push(v)}
  return [...clubs].map(([i,a])=>'<article><h3>'+club(i)+'</h3>'+a.map(v=>'<p>'+tag20((v.critical?'⚠ ':'')+esc(v.label),'focus20='+i+';'+(v.page===1?'go(1);D='+div(i)+';render()':'go('+v.page+')'),v.critical?'alertCritical29':'plain29')+'</p>').join('')+'</article>').join('')
 }
 return '<h2>Avisos de Mis clubes</h2>'+((pro().mis24||[]).length&&!pro().sync28?'<p>'+tag20('Todavía no generaste el TSV de esta partida','go(42)','plain29')+'</p>':'')+(items.length?'<div class="homeAlerts29">'+group(items.slice(0,5))+'</div>'+(items.length>5?'<details><summary>Ver '+(items.length-5)+' avisos más</summary><div class="homeAlerts29">'+group(items.slice(5))+'</div></details>':''):'<p>'+((pro().mis24||[]).length?'Sin avisos para tus clubes.':'Agregá clubes para recibir avisos.')+'</p>')+tag20('Ver Mis clubes','go(37)','plain29')
}
function miClub24(i,add){
 const u=pro()
 if(add&&ids.includes(i)&&!u.mis24.includes(i))u.mis24.push(i)
 if(!add)u.mis24=u.mis24.filter(k=>k!==i)
 change20()
}
function prioridades24(i){
 const c=C(i)
 return '<details><summary>Rotación y administración · '+c.ids.length+' / 35</summary><p>'+estado24(i)+' · '+cash20(c.cash)+'</p><div class="bar">'+Object.entries({L:'Liga',K:'Copa',F:'Favoritos',A:'Alternativa',C:'Campeones'}).map(([k,v])=>'<label>'+v+' <select onchange="priorizar24('+i+',\''+k+'\',+this.value)">'+['Baja','Media','Alta'].map((s,n)=>op20(n,s,n===(c.priority24?.[k]??(['L','K','C'].includes(k)?2:1)))).join('')+'</select></label>').join('')+'</div>'+table('Club|Saldo|Prioridad|Ofertar|Responder',settings20(i))+'</details>'
}
function priorizar24(i,k,n){(C(i).priority24??={})[k]=n;save()}
function resolver24(rows,costs){
 const n=11,m=rows.length
 const u=Array(n+1).fill(0),v=Array(m+1).fill(0),pos=Array(m+1).fill(0),link=Array(m+1).fill(0)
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
function origen24(k){
 const l=lun24(),i=l.pais[k],s=yr()?l.players[k]:null
 const origin=fichas[k][6],name=nacional24(k)
 return esc(name)+(i>=0&&origin!==name?' · Origen '+esc(origin):'')+(i<0?' · Sin selección':s?' · Internacional '+s[0]+' PJ, '+s[2]+' G, '+s[3]+' A':'')
}
function bajas24(i,t){
 const a=squad(i).filter(p=>p.hurt||p.ban[t])
 return '<p>Once recomendado según energía, posición, ánimo y forma.</p>'+(a.length?'<p class="loss">Bajas · '+a.map(p=>esc(playerName(p.k))+' ('+(p.hurt?p.hurt+' días de lesión':p.ban[t]+' de suspensión')+')').join(' · ')+'</p>':'')
}
function finanzas24(i){
 const c=C(i)
 return (pro().v26?recovery26(i):'')+'<article><b>'+estado24(i)+'</b> · Inicio '+cash20(c.inicial24)+'<p>Multas por deuda '+cash20(sum(c.deuda24.map(a=>a[1])))+' · Cubierto '+cash20(sum(c.deuda24.map(a=>a[2])))+'</p><p>Impuesto estimado al renovar · '+cash20(Math.max(0,Math.round((c.cash-c.inicial24)*.2)))+'</p></article>'
}
function reglas24(){
 return '<article><h2>Temporada 2.6</h2><p>18 a 35 futbolistas, máximo tres arqueros. Hasta cuatro altas y quince propuestas por ventana. Cada jugador puede cambiar una vez de club por temporada. Ventanas de inicio hasta J4 y después de J30, J60 y J90 durante cuatro jornadas. Las obras y los entrenamientos avanzan por día.</p><p>Si un club comienza un partido en negativo, la multa es el 5 % del saldo negativo del último partido (o el saldo actual si es menor en valor absoluto). No se cobra en descansos. El mejor beneficio del partido cubre hasta el 60 %. Al renovar se descuenta un 20 % de la ganancia anual.</p><p>Naciones · 211 selecciones, 55 fechas y 15 ascensos y descensos entre divisiones. Se convocan 22 al comenzar cada mes. El desgaste se comparte con el club y las sanciones se cumplen por torneo.</p></article>'
}

function titular25(texto){
 const items=pro().titulares25??=[]
 items.unshift([season(),yr().day,texto])
 if(items.length>600)items.pop()
}
function sorpresa25(i,j,t,f,a,win){
 const c=C(i),r=c.form25??={loss:0,blank:0,fav:0,wins:0,liga:0}
 r.loss=f<a?r.loss+1:0;r.blank=f===0?r.blank+1:0
 if(fav(j)){r.fav++;if(win)r.wins++}
 if(t==='L')r.liga=win?r.liga+1:0
 if(yr().day<=10)return
 const n=nameOf(i),o=nameOf(j)
 if(r.loss===5||r.loss>5&&r.loss%5===0)titular25(n+' acumula '+r.loss+' derrotas seguidas tras caer ante '+o)
 if(r.blank===4)titular25(n+' lleva cuatro partidos sin marcar')
 if(fav(j)&&r.fav>=4&&r.wins===r.fav)titular25(n+' volvió a ganar ante un favorito · '+r.wins+' victorias en '+r.fav+' cruces')
 if(t==='K'&&!win&&(fav(i)||series[i][0][0]>=series[j][0][0]+4))titular25(o+' elimina a '+n+' de la Copa · '+a+'–'+f+(f===a?' por penales':''))
}

let concretadas26=false,favoritos25=false,operaciones25=false,pagina25=0,division25=0,estadoCaja25='',soloCaja25=false,ordenCaja25=1,dirCaja25=-1
function delegar25(){
 return '<details><summary>Delegación de favoritos</summary>'+['auto','accept'].map((a,n)=>tag20((n?'Respuestas':'Ofertas')+' automáticas','bulk20('+n+',true)')+tag20((n?'Respuestas':'Ofertas')+' manuales','bulk20('+n+',false)')).join('')+table('Club|Saldo|Prioridad|Ofertas|Respuestas',state.fav.map(settings20).join(''))+'</details>'
}
function central25(){
 const u=pro(), filtra=(a,b)=>!favoritos25||fav(a)||fav(b)
 const rows=operaciones25?u.deals.filter(d=>filtra(d[3],d[4])).reverse():
 [...u.mov24,...u.early,...u.offers].filter(o=>filtra(o.from,o.to)&&(!concretadas26||o.status==='Aceptada')).reverse().sort((a,b)=>(b.fecha24||0)-(a.fecha24||0))
 const last=Math.max(0,Math.ceil(rows.length/50)-1)
 pagina25=clamp(pagina25,0,last)
 const list=rows.slice(pagina25*50,pagina25*50+50).map(o=>{
  if(operaciones25){
   const [s,j,k,a,b,v,bonus,price,terms]=o
   return row20(who(k),place20(a),b<0?'Liberado':place20(b),P()[k].pos,s,j,cash20(v),bonus==null?'—':cash20(bonus),price==null?'—':cash20(price)+(terms?'<small>Contrato heredado · '+contractText27(terms)+'</small>':''))
  }
  return row20(who(o.k),place20(o.from),place20(o.to),P()[o.k].pos,bidStatus23(o),o.fecha24?date22(o.fecha24):'—',o.swap==null?'—':who(o.swap),cash20(purchaseOf(o)),cash20(bonusOf(o)),(swapCarry27(o)?'Vigentes':cash20(o.contract22||0)),cash20(totalOf(o)))
 }).join('')
 return '<article><small>'+ (windowOpen()?'MERCADO ABIERTO':'MERCADO CERRADO')+'</small><div class="bar">'+
 ['Propuestas','Movimientos históricos'].map((s,k)=>tag20(s,'operaciones25='+!!k+';pagina25=0;render()',!!k===operaciones25?'on':'')).join('')+
 tag20('★ Solo favoritos','favoritos25=!favoritos25;pagina25=0;render()',favoritos25?'on':'')+(pro().v26&&!operaciones25?tag20('Solo concretadas','concretadas26=!concretadas26;pagina25=0;render()',concretadas26?'on':''):'')+tag20('Sincronización FIFA 19','go(42)')+'</div><p>Para responder o presentar una oferta entrá en Dirección del club.</p>'+
 tag20('Dirección · '+place20(focus20),'go(30)','go')+tag20('Mis clubes','go(37)')+delegar25()+'</article>'+(pro().v210?bankPanel210(focus20):'')+'<div class="bar">'+rows.length+' registros · Página '+(pagina25+1)+' de '+(last+1)+(pagina25?tag20('←','pagina25--;render()'):'')+(pagina25<last?tag20('→','pagina25++;render()'):'')+'</div><div class="fija25 mercado26">'+table('Jugador|Vendedor|Comprador|Pos.|'+(operaciones25?'Temporada|Jornada|Pase|Prima|Valor al llegar':'Estado|Fecha|Intercambio|Pase|Prima|Contrato|Costo total'),list)+'</div>'
}
function caja25(i){
 const c=C(i),dt=Math.round(coachValue22(c.dt.k)*.005),plantel=Math.round(teamValue(i)*.005)
 let sponsor=0,ing=0,gas=0,sale=0,buy=0
 for(const [s,,,v,,tipo] of c.ledger){
  if(s!==season()||tipo==='saldo')continue
  if(tipo==='pases'){if(v>0)sale+=v;else buy-=v;continue}
  if(tipo==='principal')sponsor+=v
  if(v>0)ing+=v;else gas-=v
 }
 return [i,c.cash,div(i),plantel+dt,plantel,dt,sponsor,ing,gas,sale,buy,ing-gas+sale-buy]
}
function finanzas25(){
 const rows=ids.filter(i=>(!soloCaja25||fav(i))&&(!division25||div(i)===division25)&&(!estadoCaja25||(estadoCaja25==='d'?C(i).cash<0:estadoCaja25==='p'?C(i).cash>0:C(i).cash===0))).map(caja25)
 rows.sort((a,b)=>dirCaja25*(ordenCaja25?a[ordenCaja25]-b[ordenCaja25]:collator20.compare(nameOf(a[0]),nameOf(b[0]))))
 const labels=['Club','Saldo','Div.','Por partido','Plantel / partido','DT / partido','Patr. principal','Ingresos','Gastos','Ventas','Compras','Balance']
 return '<article><div class="bar">'+tag20('★ Solo favoritos','soloCaja25=!soloCaja25;render()',soloCaja25?'on':'')+
 '<select aria-label="División" onchange="division25=+this.value;render()">'+Array.from({length:14},(_,d)=>op20(d,d?'División '+d:'Todas las divisiones',d===division25)).join('')+'</select><select aria-label="Saldo" onchange="estadoCaja25=this.value;render()">'+Object.entries({'':'Todos los saldos',p:'Positivo',d:'Deuda',z:'En cero'}).map(([k,v])=>op20(k,v,k===estadoCaja25)).join('')+'</select></div><p>'+rows.length+' clubes · Costos actuales por partido y acumulados de temporada. Ingresos y gastos excluyen pases. Primas y contratos cuentan como gastos. El balance incluye ventas y compras.</p></article><div class="fija25">'+
 table(labels.map((l,n)=>tag20(l+(ordenCaja25===n?dirCaja25===1?' ↑':' ↓':''),'dirCaja25=ordenCaja25==='+n+'?-dirCaja25:-1;ordenCaja25='+n+';render()')).join('|'),rows.map(a=>row20(tag20(place20(a[0]),'focus20='+a[0]+';go(28)','club'),signed20(a[1]),a[2],...a.slice(3,11).map(cash20),signed20(a[11]))).join(''))+'</div>'
}
function referencias25(i){
 const xi=bestEleven22(i,false),s=squad(i),bench=s.filter(p=>!xi.includes(p.k))
 const by={}
 for(const r of new Set(positions)){
  const sorted=a=>a.filter(p=>p&&posicion24(p,r)>0).sort((a,b)=>posicion24(b,r)-posicion24(a,r))
  const first=sorted(xi.map((k,n)=>positions[n]===r?P()[k]:null))
  const second=sorted(bench.filter(p=>natural(p,r)))
  by[r]={first,second,t:first.at(-1),b:second[0],count:positions.filter(a=>a===r).length}
 }
 return by
}
// Referencia compartida por Dirección y Buscar intercambios. Cuenta cobertura natural
// por puesto, incluidos los puestos secundarios, sin modificar las reglas del mercado.
function coverageNatural25(i){
 const roster=squad(i)
 return Object.fromEntries([...new Set(positions)].map(r=>{
  const count=positions.filter(v=>v===r).length,n=roster.filter(p=>natural(p,r)).length
  return [r,{count,n,delta:n-2*count,k:n<count?0:n<2*count?1:2}]
 }))
}
function diferencia25(p,r,base){
 return base?dec(posicion24(p,r)-posicion24(base,r)):null
}
function mejora25(p){
 const i=focus20
 if(i===p.i)return ''
 const refs=referencias25(i)
 return '<article><h3>Encaje en '+place20(i)+'</h3><p>Global por posición, sin cansancio. En puestos dobles se compara con el titular de menor global y el primer relevo natural.</p>'+table('Puesto|Global|Titular|Cambio|Suplente|Cambio',Object.entries(refs).filter(([r])=>posicion24(p,r)>0).map(([r,{t,b}])=>{
 const delta=q=>q?(diferencia25(p,r,q)>0?'+':'')+diferencia25(p,r,q):'Vacante'
 return row20(r,ovr(posicion24(p,r)),t?esc(playerName(t.k)):'—',delta(t),b?esc(playerName(b.k)):'—',delta(b))
 }).join(''))+'</article>'
}
const directionTabs29={summary:'Resumen',negotiations:'Negociaciones',reinforcements:'Refuerzos',admin:'Administración',history:'Historial'}
function directionOpen29(tab){
 directionTab29=tab;render()
}
function directionFor29(i,tab){
 focus20=i;directionTab29=tab
 if(view!==30)go(30,tab);else render()
}
function coverageStrip29(i,detail=false){
 const list=Object.entries(coverageNatural25(i)).map(([r,{n,count,delta,k}])=>{
  const status=k===0?'Falta titular':k===1?'Falta relevo':delta>0?'Excedente':'Cubierto'
  const tone=k===0?'lack':k===1?'backup':delta>0?'extra':'enough'
  const html='<b>'+r+'</b><strong>'+(delta>0?'+':'')+delta+'</strong><small>'+status+' · '+n+'/'+2*count+'</small>'
  return detail?'<button type="button" class="tradeRole284 '+tone+'" data-role="'+r+'" onclick="coverageDetail29(&quot;'+r+'&quot;)" aria-label="'+r+' · '+status+' · '+n+'/'+2*count+'">'+html+'</button>':'<div class="tradeRole284 '+tone+'" data-role="'+r+'">'+html+'</div>'
 }).join('')
 return '<div class="tradeRoles284" aria-label="Cobertura natural de posiciones">'+list+'</div>'
}
function coverageDetail29(role){
 const el=$('coverageDetail29');if(!el)return
 el.open=true
 const row=el.querySelector('[data-position="'+role+'"]')
 if(row){row.scrollIntoView({block:'nearest',inline:'nearest'});row.focus({preventScroll:true})}
}
function gestion25(i){
 const c=C(i),a=caja25(i),u=pro(),refs=referencias25(i)
 const deals=u.deals.filter(d=>d[0]===season()&&(d[3]===i||d[4]===i)).reverse()
 const movimientos=libres=>table('J|Jugador|Pos.|Desde|Destino|Pase',deals.filter(d=>(d[4]<0)===libres).map(([,j,k,x,y,v])=>row20(j,who(k),P()[k].pos,place20(x),place20(y),cash20(v))).join(''))
 const ofertas=rec=>[false,true].map(e=>(e?u.early:u.offers).some(o=>(rec?o.from:o.to)===i)?(e?'<h3>Anticipadas</h3>':'')+offersTable21([i],rec,e):'').join('')||'<p>Sin propuestas.</p>'
 const coverage=coverageNatural25(i)
 const puestos=Object.entries(refs).map(([r,{first,second,t}])=>{
  const {n,count,k}=coverage[r]
  return [k,t?posicion24(t,r):0,r,first,second,n,count]
 }).sort((a,b)=>a[0]-b[0]||a[1]-b[1])
 const jugador=(p,r)=>who(p.k)+' · '+ovr(posicion24(p,r))
 const priorities=()=>'<h2>Prioridades de contratación</h2><p>Primero titulares, relevos naturales, próximas salidas y lesiones prolongadas. Con cobertura suficiente, prioridad a jugadores por encima del global del club. Abrí la ficha de un candidato para ver la mejora.</p>'+
 table('Puesto|Cobertura natural|Titulares|Relevos naturales|Buscar',puestos.map(([k,v,r,first,second,n,count])=>row20(r,['Falta titular','Falta relevo','Cubierto'][k]+' · '+n+'/'+2*count,first.map(p=>jugador(p,r)).join('<br>')||'—',second.slice(0,count).map(p=>jugador(p,r)).join('<br>')||'—',tag20('Buscar '+r,"searchRole20('"+r+"')")).replace('<tr>','<tr data-position="'+r+'" tabindex="-1">')).join(''))
 const swaps=()=>pro().v26?tag20('Buscar intercambios','go(41)','go'):''
 const tabs='<div class="directionTabs29" role="navigation" aria-label="Secciones de Dirección">'+Object.entries(directionTabs29).map(([v,label])=>'<button '+(v===directionTab29?'aria-current="page"':'')+' onclick="directionOpen29(&quot;'+v+'&quot;)">'+label+(v==='negotiations'&&pendingMine29(i)?' · '+pendingMine29(i):'')+'</button>').join('')+'</div>'
 const summary='<div class="directionSummary29"><div><small>Saldo</small><strong class="'+(a[1]<0?'loss':'profit20')+'">'+cash20(a[1])+'</strong></div><div><small>Plantel</small><strong>'+c.ids.length+' / 35</strong></div><div><small>Incorporaciones</small><strong>'+quotaText28(i)+'</strong></div><div><small>Propuestas</small><strong>'+(windowOpen()?u.offers:u.early).filter(o=>o.to===i).length+' / 15</strong></div></div>'
 const panels={
  summary:()=>clubCallups211(i)+'<article class="directionCover29"><h2>Cobertura de posiciones</h2>'+coverageStrip29(i,true)+'<p class="coverageHint29">Titulares y un relevo por plaza · − faltantes / + sobrantes.</p><details id="coverageDetail29"><summary>Ver titulares, relevos y prioridades</summary>'+priorities()+'</details></article><div class="bar directionActions29">'+tag20('Propuestas por responder · '+pendingMine29(i),"directionOpen29('negotiations')",pendingMine29(i)?'go':'')+swaps()+tag20('Buscar refuerzos','searchRole20(&quot;&quot;)')+'</div>',
  negotiations:()=>'<h2>Propuestas recibidas</h2>'+ofertas(true)+'<h2>Propuestas enviadas</h2>'+ofertas(false)+(pro().v283?prePanel283(i):'')+reglasPases25(),
  reinforcements:()=>'<div class="bar">'+swaps()+'</div>'+priorities()+'<h2>Buscar refuerzos</h2>'+search20()+'<h2>Objetivos y comparación</h2>'+targetsPanel(i),
  admin:()=>'<article><p>Plantel '+cash20(teamValue(i))+' · DT '+cash20(coachValue22(c.dt.k))+'</p><p>Por partido '+cash20(a[3])+' · Plantel '+cash20(a[4])+' · DT '+cash20(a[5])+'</p>'+estado24(i)+'</article>'+(pro().v283?peoplePanel283(i):'')+prioridades24(i)+squadExtras23(i)+'<h3>Solicitan salir</h3>'+(squad(i).filter(p=>p.request).map(p=>who(p.k)).join(' ')||'Sin solicitudes')+'<details><summary>Informe técnico y desarrollo juvenil</summary>'+technical20(i,squad(i))+'</details>',
  history:()=>'<h2>Movimientos de la temporada</h2>'+movimientos(false)+'<h2>Liberados</h2>'+movimientos(true)
 }
 return tabs+summary+'<div class="directionPanel29">'+panels[directionTab29]()+'</div>'
}
function clasificacion25(){
 if(yr().day<=10)return
 for(let d=1;d<=13;d++){
  const order=rank(d),initial=order.slice().sort((a,b)=>series[b][0][0]-series[a][0][0])
  const last=order.at(-1),weak=initial.at(-1),pos=order.indexOf(weak)+1
  if(initial.slice(0,5).includes(last)&&C(last).form25&&!C(last).form25.caida){
   C(last).form25.caida=true
   titular25(nameOf(last)+' está último en la división '+d+' · '+stats[last].f+' goles en '+stats[last].g+' partidos')
  }
  if(pos<=5&&C(weak).form25?.liga>=3&&!C(weak).form25.revelacion){
   C(weak).form25.revelacion=true
   titular25(nameOf(weak)+' arrancó con el menor global de la división '+d+' y ya está '+pos+'º tras '+C(weak).form25.liga+' triunfos de Liga seguidos')
  }
 }
}
let paginaNoticias25=0
function noticias25(){
 const a=pro().titulares25||[]
 if(!a.length)return ''
 const max=Math.ceil(a.length/12)-1
 paginaNoticias25=clamp(paginaNoticias25,0,max)
 return '<details open><summary>Figuras y sorpresas · '+a.length+'</summary>'+a.slice(paginaNoticias25*12,paginaNoticias25*12+12).map(([s,d,n])=>'<p><small>T'+s+' · '+date22(d)+'</small> '+esc(n)+'</p>').join('')+(paginaNoticias25?tag20('Más nuevas','paginaNoticias25--;render()'):'')+(paginaNoticias25<max?tag20('Anteriores','paginaNoticias25++;render()'):'')+'</details>'
}
function rendimiento25(p,cup,d){
 if(cup!=='N'&&cup!=='*')return splitLine20(p,cup,d)
 const a=yr()?lun24().players[p.k]:null
 if(!a)return cup==='*'&&p.apps?p:null
 const [apps,min,g,as,marks,cs,r,y]=a
 const b={...p,apps,min,g,a:as,marks:marks/100,cs,r,y,ideal:0}
 if(cup==='*')for(const key of ['apps','min','g','a','marks','cs','r','y','ideal'])b[key]+=p[key]||0
 return b
}
function resumen25(i,showMatch=true){
 const s=squad(i),o=[...pro().early,...pro().offers].filter(a=>a.status==='Pendiente'&&a.from===i&&!a.approved&&!a.stage23)
 return (showMatch&&pro().v26?dayClub26(i):'')+'<p>'+signed20(C(i).cash)+' · '+s.filter(p=>p.hurt).length+' bajas · '+s.filter(p=>p.request).length+' solicitudes de salida · '+need(i)+' prioritario</p>'+tag20('Por responder · '+o.length,'directionFor29('+i+',&quot;negotiations&quot;)',o.length?'go':'')
}
