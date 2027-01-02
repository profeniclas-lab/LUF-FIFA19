const cash20=v=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(v)
let focus20=seedOrder[0],mode20='plantel',filter20='',page20=0,category20='Todos',record20=null
const tag20=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>'
const op20=(n,v,active)=>'<option value="'+n+'" '+(active?'selected':'')+'>'+esc(String(v))+'</option>'
const pick20=(items,active,r)=>items.slice().sort((a,b)=>P()[b].o-P()[a].o||a-b).map(k=>op20(k,pro().v24&&r?playerName(k)+' · '+P()[k].pos+' · Global '+ovr(P()[k].o)+' · Efectivo '+ovr(efectivo24(P()[k],r))+' · Energía '+fitEnergy23(P()[k])+'%':playerName(k)+' · '+P()[k].pos+' · Global '+ovr(P()[k].o),k===active)).join('')
const row20=(...args)=>'<tr>'+args.map(a=>'<td>'+a+'</td>').join('')+'</tr>'
const change20=()=>{save();render()}
const proLink=i=>(pro().v24?tag20('Dirección','focus20='+i+';go(30)'):'')+tag20('Plantel · '+C(i).ids.length,'focus20='+i+';go(26)','go')+tag20('Finanzas','focus20='+i+';go(28)')
function proNews(){return pro().news.length?'<details class="pro20"><summary>Mercado y jugadores · '+esc(pro().news[0])+'</summary>'+pro().news.slice(1,30).map(s=>'<p>'+esc(s)+'</p>').join('')+'</details>':''}
function migrate20(old){
 validateExtra(old)
 if(!Array.isArray(old.fav)||!old.fav.every(i=>ids.includes(i)))throw Error()
 state.fav=[...new Set(old.fav)]
 for(const k of ['watch','colors','badges'])if(old[k])state[k]=old[k]
 state.rivals=Object.fromEntries(Object.entries(old.rivals||{}).map(([k,v])=>[k,[[0,v.at(-1)[1]]]]))
 if(!state.days.length&&!journal.length&&old.rivals213){validateRivals213(old);state.rivals213=carryRivals213(old)}
}
async function welcome(){
 state.setup23=typeof enroll23==='function'
 const old='luf19-season1-v1',raw=localStorage.getItem(old)
 initializePro()
 if(raw){
  const legacy=raw==='LUF-DB'?await readLarge(old):JSON.parse(raw)
  committed={}
  if(confirm('Detectamos una partida LUF 1.4. ¿Copiar sus favoritos, escudos, colores y rivalidades a una nueva Temporada 1? Cancelar inicia sin preferencias. Tu partida anterior se conserva.'))migrate20(legacy)
 }
 await save()
 return false
}
function migrationPanel(){return '<article><a style="color:#74efd1" href="../v1/index.html">Abrir LUF 1.4</a><h2>Preferencias de LUF 1.4</h2><p>Usá una copia anterior para traer favoritos, colores, escudos y rivalidades. La partida deportiva sigue intacta.</p><input type=file accept=".json" onchange="importPrefs(this)"></article>'}
async function importPrefs(el){
 try{const old=JSON.parse(await el.files[0].text());if(confirm('¿Importar preferencias anteriores?')){migrate20(old);change20()}}catch{alert('Copia incompatible')}
}
const who=k=>tag20(esc(playerName(k)),'profile20('+k+')','club')
const place20=i=>i<0?'Libre':esc(nameOf(i))
const average20=p=>p.apps?(p.marks/p.apps).toFixed(2):'—'
function profile20(k,release=false){
 const p=P()[k]
 box.innerHTML='<small>FIFA '+fichas[k][0]+' · '+(pro().v24?origen24(k):esc(fichas[k][6]))+' · '+p.age+' años</small><h2>'+esc(playerName(k))+'</h2><p>'+(p.i>=0?tag20(crest(p.i)+place20(p.i),'playerClub251('+k+')','club playerClub251'):'Libre')+' · '+[p.pos,...p.extra].join(' / ')+' · '+cash20(p.v)+'</p><article>Global '+p.o+' · Potencial '+p.cap+' · '+(p.peak?(season()*3+Math.floor(pro().j/30)-p.peak>6?'Declive':'Apogeo'):'Desarrollo')+'<p>Ánimo '+Math.round(p.m)+' · Energía '+p.energy+' · '+(p.i<0?'Libre':p.years+' temporada(s) de contrato')+'</p>Últimas notas · '+(p.last.join(' / ')||'Sin actuaciones')+'<p>'+p.giant+' actuaciones destacadas ante rivales superiores</p>'+Object.entries(p.learn).map(([r,l])=>esc(r)+' · '+l[0]+' min · '+(l[1]/l[0]).toFixed(2)).join('<br>')+'</article>'+
 (pro().v283&&p.i>=0?'<article><b>Satisfacción '+ovr(satisfaction283(p))+' / 100</b> · '+satLabel283(satisfaction283(p))+' · '+nivel24[p.rol24??0]+'<p>Participación: '+(usage283(p)==null?'Sin muestra':Math.round(usage283(p)*100)+' %')+' · objetivo '+Math.round(expected283[p.rol24??0]*100)+' %</p></article>':'')+(pro().v283&&preLocked283(p)?'<p><b>Precontrato firmado con '+place20(preRecords283()[p.pre283].to)+'</b></p>':'')+(pro().v283&&!preReason283(focus20,p)?tag20('Proponer precontrato','bidPre283('+k+')','go'):'')+(pro().v24?mejora25(p):'')+(state.year23?medicalCard23(p):'')+(pro().v210&&locked210(p)?'<p><b>'+(bankHeld210(p)?'En custodia bancaria · disponible sólo en subasta':'Jugador en garantía · salida bloqueada')+'</b></p>':'')+interest22(p,true)+targetActions(p)+accoladePanel(p)+trainingCard(p)+(pro().v26?releaseCard26(p,release):'')+(autoTrack27(p)?'<p><small>Seguimiento automático · Mis clubes</small></p>':'')+tag20(pro().tracked.includes(k)?'Quitar seguimiento manual':autoTrack27(p)?'★ Mantener seguimiento si sale del club':'★ Seguir jugador','track20('+k+')')+
 (fifaCompatible28(k)&&(!pro().v210||!locked210(p))&&(!pro().v283||!preLocked283(p))&&(!pro().v24||!p.moved)&&p.sale23!==-1&&(windowOpen()||mayPlan(p))&&p.i!==focus20?tag20((windowOpen()?'Ofertar desde ':'Proponer para J'+nextWindow()+' desde ')+place20(focus20),'bid20('+k+')','go'):'')+
 '<h3>Temporada '+season()+' · Rendimiento por torneo</h3>'+byTournament20(p)+'<h3>Trayectoria</h3>'+table('T|Club / Selección|OVR|PJ|Min|G|A|Nota',careerRows211(p))+
 '<h3>Movimientos</h3>'+pro().deals.filter(d=>d[2]===k).map(([s,j,k,i,h,v,bonus,price,terms])=>'<p>T'+s+' J'+j+' · '+place20(i)+' → '+place20(h)+' · '+cash20(v)+(terms?'<br>Contrato heredado · '+contractText27(terms):'')+(bonus!=null?'<br>Prima '+cash20(bonus)+' · Valor al llegar '+cash20(price):'')+'</p>').join('')+tag20('Cerrar','box.close()')
 if(!box.open)box.showModal()
}
function track20(k){
 const u=pro();u.tracked=u.tracked.includes(k)?u.tracked.filter(i=>i!==k):[...u.tracked,k];change20();profile20(k)
}
// Ordenar la lista completa antes de recortar la página visible.
const order20={squad:null,search:['Global',-1],leaders:['Goles',-1]}
const collator20=new Intl.Collator('es',{sensitivity:'base',numeric:true})
const positions20=p=>[p.pos,...p.extra].join(' / ')
const status20=p=>(p.hurt?'Lesión · '+p.hurt+(state.year23?' días':''):Object.values(p.ban).some(Boolean)?'Suspensión '+Object.keys(p.ban).filter(t=>p.ban[t]).join('/'):(p.request?'Pide salir':'Disponible'))+(pro().v210&&locked210(p)?bankHeld210(p)?' · Subasta bancaria':' · En garantía':'')
const currentClub20=p=>pro().v210&&bankHeld210(p)?'Custodia bancaria':p.i<0?'Libre':nameOf(p.i)
const mark20=p=>p.apps?p.marks/p.apps:null
const nameColumn20=['Jugador',p=>playerName(p.k),p=>who(p.k)+(pro().v24?(p.moved?'<small class="profit20">Nuevo · Sin segundo pase</small>':'')+'<small>'+nivel24[p.rol24??0]+'</small>':''),1]
const numbers20=[
 ['PJ',p=>p.apps],['Min',p=>p.min],['Goles',p=>p.g],['Asist.',p=>p.a],
 ['Valla invicta',p=>p.pos==='POR'?p.cs:null],['TA',p=>p.y],['TR',p=>p.r],['Nota',mark20,average20],['Once ideal',p=>p.ideal||0]
]
function contractCell20(p){
 if(p.i<0)return 'Libre'
 if(pro().v283&&preLocked283(p))return 'Precontrato · '+esc(nameOf(preRecords283()[p.pre283].to))
 const window=' · '+(p.window22===0?'Inicio':'J'+30*(p.window22||1))+' / T'+((p.next22||season()+1)+p.years-1)
 if((p.years!==1&&!p.review22)||view!==26)return (p.years===1?'Último año':p.years+' temporadas')+window
 return (p.review22?'Ajuste inicial':('Último año'+window))+' <select aria-label="Renovación de '+esc(playerName(p.k))+'" onchange="renew20('+p.k+',this.value)">'+['Auto','1 año · '+cash20(annualFee22(p.v,1)),'2 años · '+cash20(annualFee22(p.v,2)),'3 años · '+cash20(annualFee22(p.v,3)),'Liberar'].map((s,n)=>op20(n,s,n===(p.renew===false?4:p.renew===true?p.yearsWanted22||1:0))).join('')+'</select>'
}
function playerColumns20(scout){
 return [['Pos.',positions20,null,1],nameColumn20,['Global',p=>p.o],...(scout?[
  ['Fichaje',p=>scout.get(p.k).chance,p=>{
   const {chance,reason,blockedNow}=scout.get(p.k)
   return (chance===null?'—':'<strong class="'+(chance>=70?'profit20':'')+'">'+chance+' %'+(blockedNow?' *':'')+'</strong>')+'<small>'+esc(reason)+'</small>'+(pro().v26&&P()[p.k].i!==focus20?tag20(C(focus20).targets.includes(p.k)?'✓ Objetivo':'Añadir objetivo','toggleTarget27('+p.k+')',C(focus20).targets.includes(p.k)?'on':''):'')
  }]]:[]),
  ['Club',currentClub20,null,1],['Edad',p=>p.age],['Cambio',p=>p.change],['Pot.',p=>p.cap],
  ['Ánimo',p=>p.m,p=>Math.round(p.m)],...(pro().v283?[['Satisfacción',p=>p.i<0?null:satisfaction283(p),p=>p.i<0?'—':ovr(satisfaction283(p))+'<small>'+satLabel283(satisfaction283(p))+'</small>']]:[]),['Energía',p=>p.energy],...numbers20,
  ['Estado',status20,null,1],['Valor',p=>p.v,p=>cash20(p.v)],['Contrato',p=>p.years,contractCell20]]
}
function sortBy20(id,label,initial){
 const prev=order20[id]
 order20[id]=[label,prev?.[0]===label?-prev[1]:initial]
 if(id==='search')page20=0
 if(id==='leaders')leadersPage20=0
 const old=$('grid20'),left=old?.scrollLeft||0
 render()
 const grid=$('grid20')
 if(grid){
  grid.scrollLeft=id==='leaders'&&numbers20.some(c=>c[0]===label)?0:left
  grid.querySelector?.('th[aria-sort] button')?.focus({preventScroll:true})
 }
}
function ordered20(list,cols,id){
 const [label,dir]=order20[id]||[]
 const col=cols.find(c=>c[0]===label)
 if(!col)return list
 const value=col[1]
 return list.map(p=>({p,v:value(p)})).sort((a,b)=>{
  if(a.v==null||b.v==null)return Number(a.v==null)-Number(b.v==null)
  const cmp=typeof a.v==='string'?collator20.compare(a.v,b.v):a.v-b.v
  return dir*cmp||(id==='leaders'&&label!=='Min'?a.p.min-b.p.min:0)||a.p.k-b.p.k
 }).map(r=>r.p)
}
function playerGrid20(id,cols,rows,offset=0){
 const head=cols.map(([title,,,initial=-1])=>{
  const dir=order20[id]?.[0]===title?order20[id][1]:0
  const name=title==='Pos.'?'Posición':title
  const button='<button type="button" aria-label="Ordenar por '+name+'" onclick="sortBy20(\''+id+'\',\''+title+'\','+initial+')">'+title+' <span aria-hidden="true">'+(dir===1?'↑':dir===-1?'↓':'↕')+'</span></button>'
  return '<th scope="col"'+(dir?' aria-sort="'+(dir===1?'ascending':'descending')+'"':'')+'>'+button+'</th>'
 }).join('')
 const body=rows.map((p,n)=>row20(...cols.map(([,value,format])=>format?format(p,offset+n):esc(String(value(p)??'—'))))).join('')
 return '<section id="grid20" class="playerGrid20 '+(id==='leaders'?'':'pin23')+'" tabindex="0" aria-label="Tabla de jugadores"><table><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table></section>'
}
function list20(list,team=false,scout=null){
 const id=team?'squad':'search',cols=playerColumns20(scout)
 if(team){
  cols.splice(cols.length-1,0,['Mercado',p=>interest22(p),null,1])
  if(typeof saleCell23==='function')cols.push(['Transferible',p=>p.sale23||0,saleCell23])
  if(pro().v26)cols.push(['Rescisión',p=>releaseFee26(p),p=>tag20((pro().v26.release||[]).some(a=>a[0]===p.k)?'Pendiente':'Rescindir','profile20('+p.k+',true)')])
 }
 const a=ordered20(list,cols,id)
 return playerGrid20(id,cols,team?a:a.slice(page20*60,page20*60+60))
}
function pager20(total,leaders=false){
 const name=leaders?'leadersPage20':'page20',page=leaders?leadersPage20:page20,count=Math.max(1,Math.ceil(total/60))
 return '<div class="bar pager20"><span>'+number20(total)+' jugadores · Página '+(page+1)+' de '+count+'</span>'+
 '<button '+(!page?'disabled':'')+' onclick="'+name+'--;render()">← Anterior</button><button '+(page+1>=count?'disabled':'')+' onclick="'+name+'++;render()">Siguiente →</button></div>'
}
function renew20(k,v){
 const p=P()[k],n=+v
 if(pro().v283&&preLocked283(p)){alert('El jugador ya firmó un precontrato.');return}
 if(pro().v26&&(p.i<0||p.years!==1||![0,1,2,3,4].includes(n)))return
 if(n>=1&&n<=3&&C(p.i).cash<annualFee22(p.v,n)){alert('Saldo insuficiente para esa duración.');render();return}
 p.renew=n===0?undefined:n!==4
 if(p.renew){p.yearsWanted22=n;if(pro().v283)for(const o of preRecords283())if(o.k===k&&o.status==='Pendiente')unlockPre283(o,'Rechazado','El club de origen optó por renovar')}
 else delete p.yearsWanted22
 save()
}
function settings20(i){
 return row20(club(i),cash20(C(i).cash),need(i),...['auto','accept'].map(a=>'<select onchange="C('+i+').'+a+'=this.value===\'1\';save()">'+op20(1,'Automático',C(i)[a])+op20(0,'Manual',!C(i)[a])+'</select>'))
}
function answer20(n,v){const o=pro().offers[n];if(v)o.approved=true;else o.status='Rechazada';change20()}
function reglasPases25(){return '<details><summary>Primas y valoración de los fichajes</summary><p>El contrato suma un 5 % del valor previo por cada año firmado en compras y libres.  '+(state.year23?'Los contratos vencen al abrir J30, J60 o J90. Cierre en J34, J64 o J94.':'Vencimientos al cierre del mercado en J34, J64 o J94.')+'</p><p>Libres · prima del 20 al 40 %. Su nuevo valor es cinco veces la prima. Si hay ofertas simultáneas se considera primero la mayor prima viable.</p><p>Compras · al pase se suma una prima del 15 al 30 %. El nuevo valor es el promedio del pase y la prima dividida por 0,15.</p><p>Intercambios · en LUF 2.7 se transfiere el contrato vigente con sus años restantes y vencimiento, sin prima ni coste de contrato nuevo. Los valores se mantienen y se puede negociar una compensación positiva o negativa. Las propuestas anteriores conservan sus condiciones.</p></details>'}
function marketPanel(i){
 const u=pro(),c=C(i),clubs=[...new Set([i,...state.fav])]
 const offers=incoming=>offersTable21(clubs,incoming,false)
 return '<article><b>'+(special()&&u.v24?'Mercado inicial · Hasta J4':special()?'Ajuste de planteles · Hasta J'+u.grace22:windowOpen()?'Jornada de mercado '+marketDay()+' de 4':'Mercado cerrado')+'</b> · Aperturas al cierre de J30, J60 y J90. '+(state.year23?(u.v26?'Cada avance del calendario es un momento de respuesta si el mercado está abierto, incluso en descanso. Los libres pasan directamente a la decisión del jugador. Las firmas se concretan al cerrar la fecha o al avanzar desde una fecha cerrada, sin alterar actas pendientes. Solo la Liga abre y cierra la ventana.':'Tres momentos para negociar con clubes. Los libres pasan directamente a la decisión del jugador. La firma se confirma al cerrar el día. Solo la Liga abre y cierra la ventana.'):'Las operaciones se completan al cerrar la jornada de liga.')+'<p>'+(u.v24?quotaText28(i)+' · '+(windowOpen()?u.offers:u.early).filter(o=>o.to===i).length+'/15 propuestas · '+c.sell+' salidas':special()?'Altas hasta completar 24 · Podés vender excedentes':c.buy+'/3 incorporaciones · '+c.sell+'/3 salidas')+' · '+c.ids.length+' jugadores · Prioridad '+need(i)+'</p>'+tag20('Buscar refuerzo','searchRole20(&quot;&quot;)','go')+tag20('Objetivos · '+c.targets.length,'go(32)')+tag20('Liberados','go(34)')+tag20('Sincronización FIFA 19','go(42)')+'</article>'+
 reglasPases25()+(pro().v283?prePanel283(i):'')+
 earlyPanel21(clubs)+
 (windowOpen()||u.offers.length?'<h2>'+(windowOpen()?'Propuestas recibidas':'Último mercado · Recibidas')+' · Favoritos y club seleccionado</h2>'+offers(true)+'<h2>Propuestas enviadas</h2>'+offers(false):'')+
 '<h2>Delegación</h2>'+['auto','accept'].map((a,n)=>tag20((n?'Respuestas':'Ofertas')+' automáticas para favoritos','bulk20('+n+',true)')+tag20('Manuales','bulk20('+n+',false)')).join('')+
 table('Club|Saldo|Prioridad|Ofertas|Respuestas',clubs.map(settings20).join(''))+
 '<h2>Movimientos del club</h2>'+dealHistory21(i)
}
function bulk20(n,b){for(const i of state.fav)C(i)[n?'accept':'auto']=b;change20()}
// 111592 = Passes Livres, confirmed in the FIFA 19 teams table.
const freeTeam28=111592
function teamPlayerRows28(){
 const seen=new Set()
 return eligiblePlayers28().map(p=>{
  const player=fichas[p.k][0],team=p.i<0?freeTeam28:teams[p.i]?.[3]
  if(!Number.isSafeInteger(player)||!Number.isSafeInteger(team)||seen.has(player))throw Error('Vínculo FIFA inválido')
  seen.add(player);return [player,team]
 })
}
function teamPlayerTSV28(){return ['playerid\tteamid',...teamPlayerRows28().map(row=>row.join('\t'))].join('\r\n')+'\r\n'}
function rosterSync28(i){return C(i).ids.filter(fifaCompatible28).slice().sort((a,b)=>a-b).join(',')}
function export20(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([teamPlayerTSV28()],{type:'text/tab-separated-values;charset=utf-8'}));a.download='teamplayerlinks.tsv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 if(!stale&&!recoveryNeeded){pro().sync28={season:season(),day:state.year23?.day??0,rosters:ids.map(rosterSync28)};save()}
}
// Exportación de solo lectura para LUF-FIFA19-SYNC. Nunca usa el global efectivo,
 // ni el resultado provisional, ni reconstruye alineaciones de partidos.
const syncFiles29=Object.freeze({
 players:'LUF_players_export.tsv',teams:'LUF_teams_export.tsv',lineups:'LUF_lineups_export.tsv',zip:'LUF_FIFA19_export.zip'
})
const syncRoles29=new Set(['POR','DFC','LI','LD','MC','MI','MD','MCO','DC'])
const syncPosition29=r=>({MCD:'MC',EI:'MI',ED:'MD'})[r]||r
const syncId29=n=>Number.isSafeInteger(n)&&n>0
const syncRating29=n=>Number.isFinite(n)&&n>=1&&n<=99
const syncText29=(header,rows)=>[header.join('\t'),...rows.map(row=>row.join('\t'))].join('\r\n')+'\r\n'
function fifaSnapshot29(){
 const players=[],clubs=[],lineups=[],files={},playerIds=new Set(),clubIds=new Set(),membership=new Map(),byKey=new Map(),byClub=new Map()
 const errors=[],warnings=[]
 let errorCount=0,warningCount=0,assigned=0,free=0,excluded=0,secondaryExtra=0,manualClubs=0,completeClubs=0,invalidPins=0
 const error=s=>{errorCount++;if(errors.length<12)errors.push(s)}
 const warn=s=>{warningCount++;if(warnings.length<12)warnings.push(s)}
 const u=pro(),roster=u.players
 if(ids.length!==651||u.clubs.length!==651||new Set(ids).size!==651)error('La Liga Universal debe contener 651 clubes únicos.')
 if(!Array.isArray(roster)||u.catalog212!==layout212||roster.length!==playerCount212(layout212))error('Cantidad de registros de jugadores incompatible con el catálogo de LUF.')
 for(const i of ids){
  const club=C(i),team=teams[i]?.[3],name=nameOf(i),rating=stats[i]?.o
  if(!syncId29(team)||team===freeTeam28||clubIds.has(team))error('ID FIFA de club inválido o duplicado: '+team+'.')
  if(typeof name!=='string'||!name.trim()||/[\t\r\n]/.test(name))error('Nombre de club inválido para TSV: '+team+'.')
  if(!syncRating29(rating))error('Global de club inválido: '+team+'.')
  clubIds.add(team);byClub.set(i,team);clubs.push([team,name,rating])
  if(!club||!Array.isArray(club.ids)){error('Plantel inválido: '+team+'.');continue}
  for(const k of club.ids){
   if(!Number.isInteger(k)||!roster?.[k]||roster[k].i!==i||membership.has(k))error('Vínculo de jugador inválido o duplicado en club '+team+' (registro '+k+').')
   else membership.set(k,i)
  }
 }
 if(Array.isArray(roster))for(let k=0;k<roster.length;k++){
  const p=roster[k],f=fichas[k],player=f?.[0]
  if(!p||p.k!==k||!f){error('Registro de jugador ausente o desalineado: '+k+'.');continue}
  if(!fifaCompatible28(k)){
   // Los guardados anteriores pueden conservar las fichas especiales excluidas
   // del mercado por 2.8. No son jugadores activos compatibles; jamás se borran.
   excluded++
   if(p.i!==-1||membership.has(k))error('Jugador incompatible todavía vinculado a un club: '+player+'.')
   continue
  }
  if(p.i===-1){free++;if(membership.has(k))error('Jugador libre también figura en un plantel: '+player+'.')}
  else{assigned++;if(!byClub.has(p.i)||membership.get(k)!==p.i)error('Jugador sin vínculo de club válido: '+player+'.')}
  const team=p.i===-1?freeTeam28:byClub.get(p.i),primary=syncPosition29(p.pos)
  if(!syncId29(player)||playerIds.has(player))error('ID FIFA de jugador inválido o duplicado: '+player+'.')
  if(!syncRating29(p.o))error('Global permanente inválido: '+player+'.')
  if(!syncRoles29.has(primary)||!Array.isArray(p.extra)||p.extra.some(r=>!syncRoles29.has(syncPosition29(r))))error('Posición inválida: '+player+'.')
  const secondary=Array.isArray(p.extra)?[...new Set(p.extra.map(syncPosition29))].filter(r=>r!==primary):[]
  if(secondary.length>1)secondaryExtra++
  playerIds.add(player);byKey.set(k,{player,team,primary,i:p.i})
  players.push([player,team,p.o,primary,secondary[0]||''])
 }
 if(players.length!==activeCount28)error('Faltan jugadores compatibles: '+players.length+' de '+activeCount28+'.')
 if(excluded)warn(excluded+' fichas históricas incompatibles (jugadoras o especiales) se conservan en la partida, pero no se exportan.')
 if(secondaryExtra)warn(secondaryExtra+' jugadores tienen más de una posición secundaria: se exporta solo la primera distinta, en el orden guardado.')
 // pins22 guarda únicamente las selecciones explícitas del editor del once.
 // No llamar a bestEleven22/lineup: un puesto automático no es persistente.
 for(const i of ids){
  const pins=C(i)?.pins22
  if(pins==null)continue
  if(typeof pins!=='object'||Array.isArray(pins)){invalidPins++;continue}
  const chosen=Object.entries(pins),repeated=new Map()
  for(const [,k] of chosen)repeated.set(k,(repeated.get(k)||0)+1)
  const valid=[]
  for(const [slot,k] of chosen){
   const n=Number(slot),p=byKey.get(k)
   if(!Number.isInteger(n)||String(n)!==slot||n<0||n>=positions.length||!p||p.i!==i||membership.get(k)!==i||repeated.get(k)!==1||(positions[n]==='POR')!==(p.primary==='POR')){
    invalidPins++;continue
   }
   valid.push([p.team,p.player,positions[n],n+1])
  }
  if(valid.length){manualClubs++;if(valid.length===11)completeClubs++;lineups.push(...valid.sort((a,b)=>a[3]-b[3]))}
 }
 if(invalidPins)warn(invalidPins+' asignaciones titulares no válidas o desactualizadas se omitieron; no se modificarán las preferencias guardadas.')
 if(!errorCount){
  files.players=syncText29(['playerid','teamid','overallrating','position1','position2'],players)
  files.teams=syncText29(['teamid','teamname','overallrating'],clubs)
  if(lineups.length)files.lineups=syncText29(['teamid','playerid','position','lineup_order'],lineups)
 }
 return {files,counts:{clubs:clubs.length,players:players.length,assigned,free,excluded,secondaryExtra,lineups:lineups.length,manualClubs,completeClubs,invalidPins},errors,warnings,errorCount,warningCount}
}
// ZIP estándar (método STORE), con CRC-32 de cada TSV y nombres UTF-8.
// Sin dependencias externas, red ni modificaciones en el guardado.
function syncZip29(files){
 const enc=new TextEncoder(),lookup=new Uint32Array(256),parts=[],central=[]
 for(let n=0;n<256;n++){let c=n;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;lookup[n]=c>>>0}
 let offset=0,centralSize=0,count=0
 const make=n=>{const bytes=new Uint8Array(n);return [bytes,new DataView(bytes.buffer)]}
 for(const [key,text] of Object.entries(files)){
  const name=enc.encode(syncFiles29[key]),data=enc.encode(text)
  let crc=0xffffffff
  for(const byte of data)crc=lookup[(crc^byte)&255]^(crc>>>8)
  crc=(crc^0xffffffff)>>>0
  const [local,l]=make(30+name.length)
  l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint16(12,0x21,true)
  l.setUint32(14,crc,true);l.setUint32(18,data.length,true);l.setUint32(22,data.length,true);l.setUint16(26,name.length,true);local.set(name,30)
  const [entry,c]=make(46+name.length)
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(14,0x21,true)
  c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);entry.set(name,46)
  parts.push(local,data);central.push(entry);offset+=local.length+data.length;centralSize+=entry.length;count++
 }
 const [end,e]=make(22)
 e.setUint32(0,0x06054b50,true);e.setUint16(8,count,true);e.setUint16(10,count,true);e.setUint32(12,centralSize,true);e.setUint32(16,offset,true)
 const zip=new Uint8Array(offset+centralSize+end.length)
 let at=0
 for(const part of [...parts,...central,end]){zip.set(part,at);at+=part.length}
 return zip
}
function exportFifa29(kind){
 const status=$('fifaExportStatus29'),tell=s=>{if(status)status.textContent=s}
 if(!storageReady||recoveryNeeded||stale||working23){tell('Esperá a que la partida esté disponible y termine el avance. No se descargó ningún archivo.');return}
 try{
  const {files,counts,errors,errorCount}=fifaSnapshot29()
  if(errorCount){tell('Exportación bloqueada: '+errorCount+' inconsistencias. '+errors[0]);return}
  if(kind!=='zip'&&!Object.hasOwn(files,kind)){tell('No hay alineaciones titulares fijadas disponibles para exportar.');return}
  const a=document.createElement('a'),zip=kind==='zip'
  a.href=URL.createObjectURL(new Blob([zip?syncZip29(files):files[kind]],{type:zip?'application/zip':'text/tab-separated-values;charset=utf-8'}))
  a.download=syncFiles29[kind];a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
  tell('Archivo generado: '+a.download+' · '+counts.clubs+' clubes · '+counts.players+' jugadores. No se modificó la partida.')
 }catch(e){tell('No se pudo exportar: '+e.message)}
}
function syncExportPanel29(){
 const {counts:c,errorCount,warningCount,errors,warnings}=fifaSnapshot29()
 const buttons=errorCount?'':'<div class="bar syncActions29">'+tag20('Descargar todos en ZIP','exportFifa29(&quot;zip&quot;)','go')+
 ['players','teams',...(c.lineups?['lineups']:[])].map(k=>tag20(syncFiles29[k],'exportFifa29(&quot;'+k+'&quot;)')).join('')+'</div>'
 return '<section class="syncExport29"><h2>Exportar para FIFA 19</h2><p>Archivos para LUF-FIFA19-SYNC · Estado actual · UTF-8, tabulaciones y global permanente sin redondear.</p>'+
 summaryCards([['Clubes',c.clubs],['Jugadores con club',c.assigned],['Agentes libres (111592)',c.free],['Total de jugadores',c.players]])+
 '<p class="'+(errorCount?'down':'up')+'"><b>'+errorCount+' inconsistencias de integridad</b> · '+warningCount+' avisos</p>'+
 (errorCount?'<p>Descarga bloqueada hasta corregir las inconsistencias. No se ha alterado la partida.</p><ul>'+errors.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
 (warnings.length?'<ul>'+warnings.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
 '<p><b>Alineaciones guardadas:</b> '+c.lineups+' titulares fijados en '+c.manualClubs+' clubes ('+c.completeClubs+' onces completos). '+(c.lineups?'El TSV incluye solo los puestos fijados; el conversor completa los automáticos.':'No se genera el TSV de alineaciones si no hay puestos fijados; el conversor organiza el once.')+'</p>'+
 buttons+'<p id="fifaExportStatus29" role="status" aria-live="polite"></p><small>Los IDs corresponden al catálogo FIFA utilizado por LUF. Comprobá su correspondencia con tu base modificada en el conversor.</small></section>'
}
function syncPanel28(){
 let old
 try{
  const rows=teamPlayerRows28(),free=rows.filter(r=>r[1]===freeTeam28).length
  old='<article><h2>Exportación anterior · teamplayerlinks.tsv</h2><p>'+rows.length+' jugadores compatibles en LUF · '+(rows.length-free)+' con club · '+free+' libres (ID '+freeTeam28+').</p><p>El TSV contiene únicamente playerid y teamid, una fila por jugador, con su club actual al exportar. No cambia atributos ni selecciona jugadores especiales.</p>'+tag20('Descargar teamplayerlinks.tsv','export20()')+(pro().sync28?'<p>Último TSV generado: T'+pro().sync28.season+' · día '+pro().sync28.day+'. La aplicación no puede comprobar si ya lo aplicaste en FIFA.</p>':'')+'<p>Usalo como tabla de actualización por playerid sobre tu teamplayerlinks original. Conservá sus demás columnas y registros. No lo reemplaces directamente: el editor de FIFA usa más columnas. Algunos jugadores añadidos pueden tener otro ID en tu base.</p><label>Comprobar IDs con tu tabla actual de FIFA (opcional) <input type="file" accept=".txt,.tsv,.csv" onchange="checkFifaLinks28(this)"></label><div id="fifaCheck28" aria-live="polite"></div></article>'
 }catch(e){old='<article>La exportación anterior no está disponible: '+esc(e.message)+'</article>'}
 return syncExportPanel29()+old
}
function compareFifaLinks28(data){
 const lines=data.replace(/^\uFEFF/,'').trim().split(/\r?\n/),head=lines.shift().split('\t').map(s=>s.trim().toLowerCase())
 const k=head.indexOf('playerid'),t=head.indexOf('teamid');if(k<0||t<0)throw Error('Columnas playerid y teamid requeridas')
 const known=new Set()
 for(const line of lines){const fields=line.split('\t'),id=fields[k]?.trim(),team=fields[t]?.trim();if(!/^\d+$/.test(id)||!/^\d+$/.test(team))throw Error('Fila inválida');known.add(Number(id))}
 const rows=teamPlayerRows28(),missing=rows.filter(r=>!known.has(r[0])).map(r=>r[0])
 return {total:rows.length,missing}
}
async function checkFifaLinks28(input){
 const output=$('fifaCheck28')
 try{
  const buffer=await input.files[0].arrayBuffer(),b=new Uint8Array(buffer)
  const data=new TextDecoder(b[0]===255&&b[1]===254?'utf-16le':b[0]===254&&b[1]===255?'utf-16be':'utf-8').decode(buffer)
  const {total,missing}=compareFifaLinks28(data)
  output.textContent=(total-missing.length)+' de '+total+' IDs presentes en tu tabla. '+(missing.length?missing.length+' sin coincidencia (no aplicar estos vínculos hasta confirmar sus IDs): '+missing.slice(0,20).join(', ')+(missing.length>20?'…':''):'Todos los IDs coinciden. Aún debés conservar las demás columnas y respetar los cupos de FIFA.')
 }catch{output.textContent='No se pudo leer la tabla. Elegí un TSV original con columnas playerid y teamid.'}
 finally{input.value=''}
}
const number20=x=>x.toLocaleString('es-AR')
const financeTypes={alquiler213:'Alquiler de estadio',creditCapital210:'Crédito con garantía recibido',creditPay210:'Cuotas de crédito deportivo',creditAuction210:'Compra en subasta bancaria',creditSurplus210:'Excedente de garantía',indemnizacion26:'Indemnizaciones',refiCapital26:'Financiación recibida',refiPago26:'Cuotas de refinanciación',multa24:'Multa por deuda',ayuda24:'Ayuda por deuda',ganancias24:'Ganancias',tax23:'Impuesto mensual',grant23:'Patrocinador comercial',medical23:'Tratamientos',tecnicos:'Entrenadores',contrato:'Contratos',multa:'Multas',principal:'Patrocinador principal',entradas:'Entradas',premio:'Premios por partido',deportivo:'Patrocinador deportivo',plantel:'Mantenimiento',obra:'Obras de estadio',entreno:'Entrenamiento',pases:'Compras y ventas',primas:'Primas de contratación',otros:'Mercado y anteriores'}
let ledgerYear=0,ledgerFilter='',ledgerPage=0
function exportSeats(){
 const rows=seedOrder.map(i=>[teams[i][3],nameOf(i),venue(i)].join('\t'))
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([['id_club_fifa\tclub\tcapacidad',...rows].join('\n')],{type:'text/tab-separated-values;charset=utf-8'}))
 a.download='LUF-estadios.tsv'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function importSeats(input){
 const file=input.files[0]
 if(!file)return
 try{
  const changes=parseCapacityTSV(await file.text())
  const modified=Object.keys(changes).filter(k=>changes[k]!==pro().stadiums[k])
  if(modified.some(k=>C(fifaIndex.get(k)).work||pro().v210&&infraBusy210(fifaIndex.get(k))))throw Error('Esperá a que termine la obra del estadio que querés actualizar.')
  if(modified.some(k=>changes[k]>maxVenue))throw Error('El aforo máximo es de 120.000.')
  if(!modified.length)return alert('Las capacidades ya coinciden.')
  if(!confirm('¿Actualizar '+modified.length+' estadios para los próximos partidos? Los resultados y las recaudaciones anteriores se conservan.'))return
  pro().stadiums={...pro().stadiums,...changes}
  for(const id of modified)C(fifaIndex.get(id)).homeCrowds=[]
  await save()
  render()
 }catch(error){alert('No se pudo importar la tabla. '+error.message)}
 finally{input.value=''}
}
const signed20=n=>'<span class="'+(n<0?'loss':'profit20')+'">'+(n>0?'+':'')+cash20(n)+'</span>'
function financeLedger(i){
 const year=ledgerYear||season(),all=C(i).ledger.filter(m=>m[0]===year),rows=all.filter(m=>!ledgerFilter||(m[5]||'otros')===ledgerFilter)
 if(!all.some(m=>m[5]==='saldo'))rows.reverse()
 const lastPage=Math.max(0,Math.ceil(rows.length/50)-1)
 ledgerPage=clamp(ledgerPage,0,lastPage)
 const byType=Object.entries(financeTypes).map(([key,name])=>[name,sum(all.filter(m=>(m[5]||'otros')===key).map(m=>m[3]))])
 const total=sum(all.map(m=>m[3]))
 return (year<season()&&all[0]?.[5]==='saldo'?'<article>Resumen anual · Apertura '+cash20(all[0][4])+' · Cierre '+cash20(all.at(-1)[4])+'</article>':'')+'<div class="bar"><h2>Historial financiero</h2><select aria-label="Temporada" onchange="ledgerYear=+this.value;ledgerPage=0;render()">'+Array.from({length:season()},(_,s)=>op20(season()-s,'Temporada '+(season()-s),year===season()-s)).join('')+'</select></div>'+
 '<div class="parts20">'+byType.map(([key,n])=>'<div><small>'+key+'</small>'+signed20(n)+'</div>').join('')+'<div><small>Balance de temporada</small>'+signed20(total)+'</div></div>'+
 '<div class="bar"><select aria-label="Tipo de movimiento" onchange="ledgerFilter=this.value;ledgerPage=0;render()">'+op20('','Todos los movimientos',!ledgerFilter)+Object.entries(financeTypes).map(([k,n])=>op20(k,n,k===ledgerFilter)).join('')+'</select>'+
 (lastPage?tag20('←','ledgerPage--;render()')+' Página '+(ledgerPage+1)+' de '+(lastPage+1)+tag20('→','ledgerPage++;render()'):'')+'</div>'+
 (rows.length?table('Fecha|Concepto y partido|Movimiento|Saldo',rows.slice(ledgerPage*50,ledgerPage*50+50).map(([s,j,l,v,w,type,gate,count,day])=>row20(Number.isInteger(day)?date22(day):type==='saldo'||count?'Resumen anual':'— <small>J'+j+' · sin fecha</small>',esc(l)+(gate?'<br><small>'+number20(gate[0])+' / '+number20(gate[1])+' · '+number20(gate[3])+' % · '+cash20(gate[2])+' por entrada</small>':''),signed20(v),cash20(w))).join('')):'<article>Todavía no hay movimientos para esta selección.</article>')
}
function finance20(i){
 const c=C(i),books=valueSnapshot(),{pct,expense,solidarity,sponsor,net}=contract(i,books),{initial,goal}=sportTarget(i)
 const price=ticketRates[div(i)-1],seats=openSeats(i),form=formAttendance(fanState[i]),occupancy=clamp(70+form,20,100)
 const last=c.ledger.findLast(m=>m[6])
 const primary='<article class="income20"><small>CONTRATO · TEMPORADA '+season()+'</small><h2>'+number20(pct)+' % del gasto</h2>'+
 '<p>Global inicial '+ovr(series[i][0][0])+' → '+ovr(stats[i].o)+' actual</p>'+
 '<p>7 % del mayor gasto de la división <b>'+cash20(solidarity)+'</b></p>'+
 '<p>Patrocinador principal <b>'+cash20(sponsor)+'</b></p><p>Mantenimiento <b>'+cash20(-expense)+'</b></p>'+
 '<p>Antes de entradas y premios, con DT <b>'+signed20(net-Math.round(coachValue22(c.dt.k)*.005))+'</b></p></article>'
 const stadium='<article class="income20"><small>ESTADIO · ID FIFA '+teams[i][3]+'</small><h2>'+venueName20(i)+'</h2><small>'+venueSource20(i)+'</small><h2>'+number20(seats)+' localidades</h2>'+
 '<p>Entrada de la '+div(i)+'ª división <b>'+cash20(price)+'</b></p><p>Asistencia base con racha <b>'+occupancy+' %</b></p>'+
 '<progress value="'+occupancy+'" max="100" aria-label="Ocupación estimada"></progress>'+
 '<p>Recaudación local estimada en liga <b>'+cash20(Math.round(seats*occupancy/100)*price)+'</b></p>'+
 '<small>El rival y la importancia del partido pueden cambiar esta estimación.</small>'+
 (last?'<p>Último reparto · '+number20(last[6][0])+' asistentes · '+cash20(last[3])+'</p>':'')+'</article>'
 return '<div class="money20"><div class="cards financeCards292">'+[['Saldo disponible',cash20(c.cash)],['Valor del plantel',cash20(books.values[i])],['Plantel por partido',cash20(expense)],['DT por partido',cash20(Math.round(coachValue22(c.dt.k)*.005))]].map(([k,v])=>'<div class=card><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div>'+
 (pro().v24?finanzas24(i):'')+(state.year23?taxPanel23(i):'')+(c.cash<0?'<article class=loss>Saldo negativo. Podés vender, pero no asumir nuevos gastos de pases.</article>':'')+
 '<div class="pair20">'+primary+stadium+'</div>'+editClubLink(i)+(pro().v210?infrastructurePanel210(i):'')+expansionCard(i)+(pro().v210?creditPanel210(i):'')+financeLedger(i)+
 '<details><summary>Estadios · Exportar o actualizar capacidades</summary><p>Descargá la tabla y editá la columna capacidad. Se admite un TSV completo o parcial con id_club_fifa y capacidad entera. La corrección se aplica a los partidos futuros sin tocar el saldo.</p>'+
 tag20('Descargar TSV','exportSeats()')+' <label>Actualizar desde TSV <input type=file accept=".tsv,text/tab-separated-values" onchange="importSeats(this)"></label></details>'+
 '<details><summary>Cómo se liquidan los partidos</summary><p>La cuota parte del 40 % cada temporada. Cada punto de global permanente ganado o perdido suma o resta un punto porcentual. Se agrega el 7 % del gasto más alto de la división. En cada torneo se cobra y se paga mantenimiento al disputar un partido. Los descansos quedan fuera y los aplazados se liquidan al resolverse.</p>'+
 '<p>La asistencia parte del 70 % y se limita al 20–100 %. Influyen los clásicos, los primeros cuatro, la lucha por el título, el ascenso y la permanencia, las fases decisivas y las rachas. Una goleada en contra o perder un clásico resta 10 puntos en la fecha siguiente. Cada cinco partidos sin ganar restan 5 puntos adicionales.</p>'+
 '<p>El local recibe el 100 % en liga, 60 % en Copa y 70 % en Favoritos, Alternativa y Campeones. El visitante recibe el resto. En finales neutrales se divide por mitades. En Copa, Favoritos, Alternativa y Campeones la entrada cuesta al menos 25 €. Si el estadio elegido tiene menos de 15.000 localidades registradas se alquila uno temporal de 15.000; se deduce de la recaudación el 25 % (menos de 5.000), 20 % (5.000 a 9.999) o 15 % (10.000 a 14.999), y se mantiene el reparto. El alquiler figura por separado en los movimientos de ambos clubes. En liga no cambia ni el aforo ni el precio habitual.</p></details>'+
 '<details><summary>Patrocinio deportivo · Objetivo inicial '+initial+'º</summary><p>Plantel de referencia actual en la división · '+cash20(books.max[div(i)])+'. El importe definitivo se calcula al renovar, antes de los vencimientos.</p>'+
 '<p>Campeón 6 % · Ascenso del 2º al 5º 4 % · Demás ascensos 3 % · Otros puestos del 2º al 5º en primera 1 %.</p><p>'+(goal?'Si terminás '+goal+'º o mejor se suma un 2 %.':'El primer puesto inicial no se puede superar.')+' En Favoritos, Alternativa y Campeones se paga un cuarto de las tasas equivalentes. En Favoritos cuentan los grupos y el título reemplaza el premio de clasificación.</p>'+
 '<p>Copa · Cuartos 0,10 %, semifinal 0,15 %, final 0,20 % y título 0,40 %. Cada hito se paga sobre el plantel más caro del mundo.</p><p>En LUF 2.7, por vencer a un rival de 10 a menos de 20 puntos superior se cobra el 50 % del gasto propio del plantel por partido; desde 20, el 100 %. Se conservan los méritos por empatar, marcar y defender ante grandes rivales. Las incorporaciones de +5/+10/+15 puntos premian 5/10/15 % del valor previo del jugador, hasta cinco gastos de plantel por partido y sujeto al límite anual. Las condiciones de contratación no se relajan.</p><p>Patrocinio deportivo cobrado · '+cash20(c.sport22)+' de '+cash20(sportsLimit22)+' por temporada, sumando todos los torneos y primas por mérito.</p></details>'+
 '<details><summary>Premios por resultado y tarifas</summary><p>Victorias ante el top 4 (+75 %), en clásicos (+50 %) y por goleada (+30 %). Ante un rival superior en 4, 8 o 12 puntos se suma el 50 %, 100 % o 200 %. Favoritos, Alternativa y Campeones pagan la mitad.</p>'+
 table('Div.|Entrada|Victoria local|Victoria visitante|Empate visitante|Local en Favoritos, Alternativa o Campeones',ticketRates.map((price,d)=>row20(d+1,cash20(price),...[1,1.4,.4,.5].map(x=>cash20(basePay(d+1)*x)))).join(''))+
 table('Copa Universal|Premio por victoria',labels.map((l,c)=>row20(l,cash20(cupPay(c)))).join(''))+'</details></div>'
}
let chance20=''
const rangeFields251=[['age','Edad',1,''],['o','Global',0.01,99],['v','Valor (€)',1,'']]
let ranges251=rangeFields251.map(()=>['',''])
function insideRanges251(p,ranges=ranges251){
 return rangeFields251.every(([k],n)=>{
  const [lo,hi]=ranges[n],v=p[k]
  return (lo===''||v>=Number(lo))&&(hi===''||v<=Number(hi))
 })
}
function rangeInputs251(){
 return '<div class="range251">'+rangeFields251.map(([k,title,step,max],n)=>
  '<fieldset><legend>'+title+'</legend>'+['Mínimo','Máximo'].map((label,m)=>'<label>'+label+'<input type="number" inputmode="'+(step===1?'numeric':'decimal')+'" aria-label="'+title+' '+label.toLowerCase()+'" id="range251-'+n+'-'+m+'" min="0" step="'+step+'" '+(max!==''?'max="'+max+'" ':'')+'placeholder="Sin límite" value="'+esc(ranges251[n][m])+'"></label>').join('')+'</fieldset>').join('')+'</div>'
}
function clearSearch251(){
 filter20='';category20='Todos';chance20='';ranges251=rangeFields251.map(()=>['','']);page20=0;order20.search=['Global',-1];render()
}
function playerClub251(k){
 const i=P()[k].i
 if(i<0)return
 box.close()
 openClub(i,{k,origin:view,selected,priorView,directionTab:directionTab29})
}
function returnPlayer251(){
 const back=playerBack251
 if(!back)return
 playerBack251=null
 if(back.origin===11){view=11;selected=back.selected;priorView=back.priorView;render()}
 else go(back.origin,back.directionTab)
 profile20(back.k)
}
const transferBands20={'':'Cualquier posibilidad',likely:'70 % o más',upto:'Hasta 70 %',possible:'Con posibilidades'}
function findPlayers20(){
 filter20=$('find20').value
 const category=$('statusFilter20').value
 if(category!==category20)order20.search=['Revelaciones','Contra gigantes'].includes(category)?null:['Global',-1]
 const band=$('chanceFilter20').value
 if(chance20!==band&&band)order20.search=['Fichaje',-1]
 ranges251=rangeFields251.map((_,n)=>[0,1].map(m=>$('range251-'+n+'-'+m)?.value??''))
 chance20=band;category20=category;page20=0
 render()
}
function inBand20(chance){
 return !chance20||chance!=null&&chance>0&&(chance20==='likely'?chance>=70:chance20==='upto'?chance<=70:true)
}
function search20(){
 const cat=['Todos','Libres','Último año de contrato','Seguimiento','Piden salir','Revelaciones','Contra gigantes','Con interés','Con propuestas','Transferibles','Intransferibles',...(pro().v283?['Insatisfechos','Precontratos disponibles','Precontratos firmados']:[])]
 const q=fold(filter20),role=q.toUpperCase()
 const position=Object.hasOwn(attack,role)
 let a=eligiblePlayers28().filter(p=>position?p.pos===role||p.extra.includes(role):!q||fold([playerName(p.k),positions20(p),pro().v24?nacional24(p.k):"",fichas[p.k][6],fichas[p.k][0],currentClub20(p)].join(' ')).includes(q))
 a=a.filter(p=>insideRanges251(p))
 if(category20===cat[1])a=a.filter(p=>p.i<0)
 if(category20===cat[2])a=a.filter(p=>p.i>=0&&p.years===1)
 if(category20===cat[3])a=a.filter(p=>tracked27(p))
 if(category20===cat[4])a=a.filter(p=>p.request)
 if(category20===cat[5])a=a.filter(p=>p.apps>=5).sort((p,r)=>(mark20(r)-r.o/30)-(mark20(p)-p.o/30))
 if(category20===cat[6])a=a.filter(p=>p.giant>0).sort((p,r)=>r.giant-p.giant)
 if(category20===cat[7])a=a.filter(p=>p.interest22?.length)
 if(category20===cat[9])a=a.filter(p=>p.sale23===1)
 if(category20===cat[10])a=a.filter(p=>p.sale23===-1)
 if(category20==='Insatisfechos')a=a.filter(p=>p.i>=0&&satisfaction283(p)<40)
 if(category20==='Precontratos disponibles')a=a.filter(p=>!preReason283(focus20,p))
 if(category20==='Precontratos firmados')a=a.filter(preLocked283)
 if(category20===cat[8]){
  const sent=new Set([...pro().offers,...pro().early].map(o=>o.k))
  a=a.filter(p=>sent.has(p.k))
 }
 let assess
 const memo=new Map(),scout={get(k){
  if(!memo.has(k)){
   assess??=scoutingContext(focus20)
   memo.set(k,assess(P()[k]))
  }
  return memo.get(k)
 }}
 if(chance20)a=a.filter(p=>inBand20(scout.get(p.k).chance))
 page20=clamp(page20,0,Math.max(0,Math.ceil(a.length/60)-1))
 const club=C(focus20),invalidRange=ranges251.some(([lo,hi])=>lo!==''&&hi!==''&&Number(lo)>Number(hi))
 return '<form class="bar filters20" onsubmit="findPlayers20();return false"><label>Buscar<input type="search" id="find20" placeholder="Jugador, club, posición, país o ID" value="'+esc(filter20)+'"></label>'+
 '<label>Situación<select id="statusFilter20" onchange="findPlayers20()">'+cat.map(x=>op20(x,x,category20===x)).join('')+'</select></label>'+
 '<label>Posibilidad de fichaje<select id="chanceFilter20" onchange="findPlayers20()">'+Object.entries(transferBands20).map(([v,n])=>op20(v,n,chance20===v)).join('')+'</select></label>'+rangeInputs251()+'<button class="go">Buscar</button><button type="button" onclick="clearSearch251()">Limpiar filtros</button></form>'+
 (invalidRange?'<p class="loss">Revisá los intervalos. El mínimo no puede superar al máximo.</p>':'')+
 '<p><strong>'+place20(focus20)+'</strong> · Global '+ovr(stats[focus20].o)+' · '+cash20(club.cash)+' · '+club.ids.length+' jugadores</p>'+
 '<details class="marketHelp20"><summary>'+(windowOpen()?'Mercado abierto · Estimación para una compra directa':'Mercado cerrado · Proyección con un cupo disponible')+'</summary>'+
 '<p>Se calcula el pase al precio sugerido según su rol en el club vendedor (valor de referencia en partidas clásicas), más la prima mínima del 15 %. Para un libre se usa la prima mínima del 20 %. En ambos casos se incluye un año del contrato al 5 %. Se revisan presupuesto, puestos protegidos, rivalidad y exigencias del vendedor. '+(pro().v26?'El porcentaje estima la aceptación del jugador: titularidad 35 %, global relativo 25 %, contrato y prima 15 %, falta de oportunidades 10 %, división 5 %, proyecto deportivo 5 % y edad 5 %. No hay veto por división ni por diferencia de global.':'El interés depende del global, la posición que hace falta, la división, la clasificación, el avance en Copa y los resultados ante rivales fuertes.')+'</p>'+
 '<p>El porcentaje indica el interés del jugador, condicionado a la aceptación del club vendedor. La estimación puede cambiar con el importe o un intercambio. Fuera de mercado se supone una vacante y los límites de operaciones renovados. En LUF 2.7, si falta cupo, el porcentaje con asterisco es una estimación condicional para buscar objetivos futuros. No autoriza fichajes ahora. La oferta real debe respetar todos los cupos.</p></details>'+
 (a.length?pager20(a.length)+list20(a,false,scout):'<article>Sin coincidencias. Probá otra situación o cambiá la posibilidad de fichaje.</article>')
}
let leadersPage20=0,leadersTournament20='',leadersDivision20=0,leadersClub20=false,leadersMine211=false
const tournamentNames20={'':'Todas las competiciones',L:'Liga Universal',K:'Copa Universal',F:'Campeonato de Favoritos',C:'Liga de Campeones',A:'Copa Alternativa Universal'}
function splitLine20(p,competition,d){
 if(!competition)return p
 const lines=competition==='L'&&!d?Object.entries(p.splits).filter(([key])=>key.startsWith('L')).map(([,values])=>values):[p.splits[competition+(competition==='L'?d:'')]].filter(Boolean)
 if(!lines.length)return null
 const [apps,min,g,a,tenths,y,r,cs]=lines.length===1?lines[0]:lines.reduce((u,v)=>u.map((n,k)=>n+v[k]))
 const ideal=(p.honours||[]).filter(([s,code])=>s===season()&&(competition==='L'&&!d?code.startsWith('L'):code.split('-')[0]===competition+(competition==='L'?d:''))).length
 return {k:p.k,i:p.i,pos:p.pos,apps,min,g,a,y,r,cs,ideal,marks:tenths/10}
}
function coverage20(){
 const {prior,mixed}=pro().statCoverage
 if(!prior)return ''
 return '<p class="coverage20">Se conservaron los totales de la temporada. '+(mixed?'El desglose por torneo y las vallas invictas se cuentan desde la actualización.':'Se recuperó el desglose de Liga. Las vallas invictas se cuentan desde la actualización.')+'</p>'
}
function playerLeaders20(){
 const cup=leadersTournament20,d=leadersDivision20
 const filtered=P().filter(p=>(p.apps||pro().v24&&lun24().players[p.k])&&(!leadersClub20||p.i===focus20)&&(!leadersMine211||pro().mis24.includes(p.i))).map(p=>pro().v24?rendimiento25(p,cup,d):splitLine20(p,cup,d)).filter(p=>p?.apps)
 const [metric]=order20.leaders
 const useKeepers=metric==='Valla invicta'
 const cols=[['Pos.',p=>p.pos,null,1],['Jugador',p=>playerName(p.k),(p,n)=>'<small>'+(n+1)+'</small> '+who(p.k),1],...numbers20.filter(c=>c[0]===metric),...(pro().v24?[['Global',p=>P()[p.k].o],['País',p=>nacional24(p.k),null,1],['Goles / 90',p=>p.min?dec(90*p.g/p.min):0],['Asist. / 90',p=>p.min?dec(90*p.a/p.min):0]]:[]),['Club actual',currentClub20,null,1],...numbers20.filter(c=>c[0]!==metric)]
 const leaders=ordered20(useKeepers?filtered.filter(p=>p.pos==='POR'):filtered,cols,'leaders')
 leadersPage20=clamp(leadersPage20,0,Math.max(0,Math.ceil(leaders.length/60)-1))
 const n=leadersPage20*60
 const choices=[['Goles','Goleadores'],['Asist.','Asistentes'],['Valla invicta','Vallas invictas'],['Nota','Mejor nota media'],['Once ideal','Once ideal'],['Min','Minutos'],['TA','Amarillas'],['TR','Rojas']]
 const tabs=choices.map(([key,title])=>tag20(title,"order20.leaders=['"+key+"',-1];leadersPage20=0;render()",metric===key?'on':'')).join('')
 return '<div class="bar filters20"><label>Competición<select id="competition20" onchange="leadersTournament20=this.value;leadersPage20=0;render()">'+
 Object.entries(pro().v24?{...tournamentNames20,"":"Todos los clubes","*":"Clubes y selecciones",N:"Liga Universal de Naciones"}:tournamentNames20).map(([k,name])=>op20(k,name,cup===k)).join('')+'</select></label>'+
 (cup==='L'?'<label>División<select id="division20" onchange="leadersDivision20=+this.value;leadersPage20=0;render()">'+op20(0,'Todas las divisiones',!d)+Array.from({length:13},(_,k)=>op20(k+1,(k+1)+'ª división',d===k+1)).join('')+'</select></label>':'')+
 '<label class="onlyClub20"><input type="checkbox" '+(leadersClub20?'checked':'')+' onchange="leadersClub20=this.checked;if(this.checked)leadersMine211=false;leadersPage20=0;render()"> Plantel actual de '+place20(focus20)+'</label>'+(pro().v24?'<label><input type="checkbox" aria-label="Estadísticas de Mis clubes" '+(leadersMine211?'checked':'')+' onchange="leadersMine211=this.checked;if(this.checked)leadersClub20=false;leadersPage20=0;render()"> Mis clubes</label>':'')+'</div>'+
 '<p>Temporada '+season()+' · Partidos cerrados, incluidos los aplazados al resolverse. Cada jugador conserva sus números aunque cambie de club.</p>'+
 '<div class="bar leaderTabs20">'+tabs+'</div>'+coverage20()+
 (useKeepers?'<p>Una valla invicta por partido si el arquero juega 60 minutos o más y su equipo termina sin recibir goles. Los penales de desempate quedan fuera.</p>':'')+
 (leaders.length?pager20(leaders.length,true)+playerGrid20('leaders',cols,leaders.slice(n,n+60),n):'<article>No hay actuaciones registradas para esta selección.</article>')
}
function technical20(i,s){
 const youth=ids.map(h=>[h,dec(sum(squad(h).filter(p=>p.age<=23).map(p=>p.change)))]).sort((a,b)=>b[1]-a[1])
 const role=need(i)
 const label={POR:'arquero',LD:'lateral derecho',LI:'lateral izquierdo',DFC:'defensor central',MC:'mediocampista central',MCO:'mediocampista ofensivo',MD:'volante derecho',MI:'volante izquierdo',DC:'delantero centro'}
 const lines=[['Contratos en su último año',s.filter(p=>p.years===1)],['Piden salir',s.filter(p=>p.request)],['Lesionados',s.filter(p=>p.hurt)]]
 const opening=Math.floor(pro().j/30)*30
 return '<article class="technical20"><small>'+place20(i)+' · DT '+coach20(i)+'</small><h2>Prioridad de contratación · '+role+' · '+label[role]+'</h2><p>'+
 (role==='POR'?'Solo tenés un arquero. La prioridad es conseguir un suplente.':'Es el puesto de campo más débil del once ideal por global, descontando las penalizaciones por jugar fuera de posición. El once del partido también tiene en cuenta la forma, la energía y las bajas.')+
 '</p>'+tag20('Buscar refuerzo','searchRole20(\''+role+'\')','go')+'</article>'+
 lines.map(([name,list])=>list.length?'<details><summary>'+name+' · '+list.length+'</summary>'+list.map(p=>'<p>'+who(p.k)+' · '+p.pos+' · Global '+number20(p.o)+(p.hurt?' · '+p.hurt+(state.year23?' días de baja':' partido(s) de baja'):'')+'</p>').join('')+'</details>':'<p>'+name+' · 0</p>').join('')+
 '<h2>Desarrollo juvenil · Última apertura</h2><p>Se suman los cambios de global de los jugadores de hasta 23 años del plantel actual en la última apertura de mercado. Por ejemplo, dos mejoras de 0,30 y una baja de 0,10 dan +0,50.</p>'+
 (opening?'<p>Jornada '+opening+' · '+place20(i)+' · '+number20(youth.find(a=>a[0]===i)[1])+' puntos</p>'+table('Puesto|Club|Evolución hasta 23 años',youth.map(([k,v],n)=>row20(n+1,club(k),number20(v))).join('')):'<article>El primer informe de evolución de esta temporada aparece al cerrar la jornada 30.</article>')
}
function searchRole20(role){
 filter20=role;category20='Todos';chance20='likely';ranges251=rangeFields251.map(()=>['','']);order20.search=['Global',-1];page20=0;go(29)
}
// Navegación de club: no altera el club seleccionado ni los filtros de búsqueda.
function clubTabs29(i,active){
 const link=(n,label)=>'<button type="button" class="clubTab29 '+(n===active?'selected29':'')+'" '+(n===active?'aria-current="page"':'')+' onclick="'+(n===11?'openClub('+i+')':'focus20='+i+';go('+n+')')+'">'+label+'</button>'
 const primary=[[11,active===11?'Ficha del club':'← Ficha del club'],[26,'Plantel'],[30,pro().v24?'Dirección':'Informe técnico'],[28,'Finanzas'],[33,'Entrenadores']]
 const secondary=[[29,'Jugadores'],[32,'Objetivos y comparador'],[34,'Liberados'],[31,'Estadísticas']]
 return '<div class="clubTabs29" role="navigation" aria-label="Secciones del club"><div class="clubPrimary29">'+primary.map(([n,label])=>link(n,label)).join('')+'</div><div class="clubSecondary29">'+secondary.map(([n,label])=>link(n,label)).join('')+'</div></div>'
}
function marketNotice29(){
 const open=windowOpen(),last=open&&(special()?pro().j>=pro().grace22-1:marketDay()>=4)
 const description=open?(special()?(pro().v24?'Inicial hasta J4':'Ajuste inicial hasta J'+pro().grace22):'Jornada de mercado '+marketDay()+' de 4'):(nextWindow()?'Próxima apertura J'+nextWindow():'Sin más ventanas esta temporada')
 return '<div class="marketNotice29"><button type="button" class="'+(open?(last?'last29':'open29'):'closed29')+'" onclick="go(27)"><strong>'+(open?'Mercado abierto':'Mercado cerrado')+'</strong><span> · '+description+(last?' · Última jornada':'')+' →</span></button></div>'
}
let rosterFilter292='all',rosterQuery292='',rosterRole292=''
function rosterView292(i,roster){
 const filtered=roster.filter(p=>(!rosterRole292||natural(p,rosterRole292))&&(!rosterQuery292||fold(playerName(p.k)+' '+fichas[p.k][0]).includes(fold(rosterQuery292)))&&
 (rosterFilter292==='all'||rosterFilter292==='available'&&!p.hurt&&!Object.values(p.ban||{}).some(Boolean)||rosterFilter292==='injured'&&p.hurt||rosterFilter292==='suspended'&&Object.values(p.ban||{}).some(Boolean)||rosterFilter292==='transferable'&&p.sale23===1))
 const filters='<div class="bar rosterFilters292"><label>Jugador<input type="search" id="rosterName292" aria-label="Filtrar plantel por nombre" value="'+esc(rosterQuery292)+'" oninput="rosterQuery292=this.value;const at=this.selectionStart;render();const input=document.getElementById(&quot;rosterName292&quot;);input.focus();input.setSelectionRange(at,at)" placeholder="Nombre o ID"></label>'+
 '<label>Posición natural<select aria-label="Filtrar plantel por posición" onchange="rosterRole292=this.value;render()">'+op20('','Todas',!rosterRole292)+[...new Set(positions)].map(r=>op20(r,r,r===rosterRole292)).join('')+'</select></label>'+
 '<label>Estado<select aria-label="Filtrar plantel por estado" onchange="rosterFilter292=this.value;render()">'+Object.entries({all:'Todos',available:'Sin lesión ni suspensión registrada',injured:'Lesionados',suspended:'Con suspensión registrada',transferable:'Transferibles'}).map(([k,name])=>op20(k,name,k===rosterFilter292)).join('')+'</select></label>'+
 tag20('Limpiar filtros','rosterFilter292=&quot;all&quot;;rosterRole292=rosterQuery292=&quot;&quot;;render()','plain29')+'</div>'
 return '<div class="rosterHead292"><h2>Plantel · '+roster.length+'</h2><small>'+filtered.length+' de '+roster.length+' jugadores</small></div>'+filters+coverage20()+(filtered.length?list20(filtered,true):'<p>Sin jugadores para esta selección.</p>')
}
function proView(){
 const i=focus20
 const bar='<div class="pro20 clubHeader29"><div class="clubIdentity29">'+crest(i)+'<div><h2>'+place20(i)+'</h2><small>División '+div(i)+' · Global '+ovr(stats[i].o)+'</small></div></div><select data-club-picker="id" aria-label="Club seleccionado" onchange="focus20=+this.value;page20=leadersPage20=ledgerPage=0;render()">'+[...new Set([...state.fav,...seedOrder])].map(k=>op20(k,(fav(k)?'★ ':'')+nameOf(k),i===k)).join('')+'</select>'+
 clubTabs29(i,view)+'</div>'
 if(pro().v24&&view===27)return central25()
 if(pro().v24&&view===30)return bar+gestion25(i)
 if(view===33)return bar+panelStaff22(i)
 if(view===34)return bar+released22(i)
 if(view===27)return bar+(typeof squadExtras23==='function'?squadExtras23(i):'')+roster22(i)+marketPanel(i)
 if(view===28)return bar+finance20(i)
 if(view===29)return bar+search20()
 if(view===30)return bar+technical20(i,squad(i))
 if(view===31)return bar+playerLeaders20()
 if(view===32)return bar+targetsPanel(i)
 const s=squad(i),xi=bestEleven22(i)
 const pitch=[[10],[9,7,8],[5,6],[2,3,4,1],[0]].map(line=>'<div>'+line.map(n=>{
  const k=xi[n]
  return '<span class="pitchPlayer292"><small>'+positions[n]+'</small>'+(k==null?'Vacante':who(k)+'<strong class="global20" title="Global general">'+number20(P()[k].o)+'</strong>')+'</span>'
 }).join('')+'</div>').join('')
 return bar+'<div class="squadOverview292"><div><h2>Once principal · 4-2-3-1</h2><div class="pitch20 squadPitch292" aria-label="Once principal">'+pitch+'</div>'+starters22(i,xi)+'</div><div class="squadStatus292"><h2>Estado del plantel</h2><div class="squadCount292"><div><small>Jugadores</small><strong>'+s.length+(pro().v24?' / 35':'')+'</strong></div><div><small>Lesionados</small><strong>'+s.filter(p=>p.hurt).length+'</strong></div></div>'+(typeof squadExtras23==='function'?squadExtras23(i):'')+roster22(i)+(pro().v26?fitnessReport28(i):'')+(pro().v283?peoplePanel283(i):'')+(pro().v24?clubCallups211(i):'')+'</div></div>'+rosterView292(i,s)+matchSheets20(i)
}
// Cada jugador tiene un único intervalo en cancha. Ordenar el ingreso,
// sus jugadas y la salida permite cargar los cambios al final del formulario.
function sequenceFifa21(xi,entries){
 const starters=new Set(),on=new Map(),off=new Map(),yellows=new Map()
 const fail=(row,msg)=>{throw Object.assign(new Error(msg),{row:row?.index})}
 for(const k of xi)if(k!==null){
  if(starters.has(k))fail(null,playerName(k)+' aparece dos veces en el once titular.')
  starters.add(k)
 }
 const rows=entries.map(([type,k,m,b],index)=>({type,k,m,b,index,before:new Set(),limit:m??90}))
 const leave=row=>{
  if(off.has(row.k))fail(row,playerName(row.k)+' no puede salir dos veces ni ser sustituido si fue expulsado.')
  off.set(row.k,row)
 }
 for(const row of rows){
  const {type,k,m,b}=row
  if(m!=null&&(!Number.isInteger(m)||m<1||m>90))fail(row,'Ingresá un minuto del 1 al 90 o dejalo vacío.')
  if(type==='sub'){
   if(on.size>=7)fail(row,'El máximo es de siete cambios por equipo.')
   if(b==null)fail(row,'Elegí quién entra por '+playerName(k)+'.')
   if(k===b||starters.has(b)||on.has(b))fail(row,playerName(b)+' ya figura como titular o en otro ingreso.')
   if((P()[k].pos==='POR')!==(P()[b].pos==='POR'))fail(row,'Un arquero solo puede cambiarse por otro arquero.')
   on.set(b,row);leave(row)
  }else if(b!=null&&(type!=='gol'||k===b))fail(row,'Revisá la asistencia de '+playerName(b)+'. El goleador y el asistente deben ser distintos.')
  if(type==='lesión'&&P()[k].pos==='POR')fail(row,'Los arqueros no se lesionan.')
  if(type==='roja')leave(row)
  if(type==='amarilla'){
   const first=yellows.get(k)
   if(!first)yellows.set(k,row)
   else{
    const [early,late]=(first.m??0)>(m??90)?[row,first]:[first,row]
    late.before.add(early);leave(late)
   }
  }
 }
 for(const row of rows){
  const involved=row.type==='gol'&&row.b!=null?[row.k,row.b]:[row.k]
  for(const k of involved){
   const entry=on.get(k),exit=off.get(k),name=playerName(k)
   if(!entry&&!starters.has(k))fail(row,name+' es suplente. Agregá su ingreso o revisá el once titular.')
   if(entry){
    if(row.m!=null&&entry.m!=null&&row.m<entry.m)fail(row,name+' entra en el minuto '+entry.m+' y figura en el '+row.m+'. Revisá los minutos.')
    row.before.add(entry)
   }
   if(exit&&exit!==row){
    if(row.m!=null&&exit.m!=null&&row.m>exit.m)fail(row,name+' sale en el minuto '+exit.m+' y figura en el '+row.m+'. Revisá los minutos.')
    exit.before.add(row)
   }
  }
 }
 // Resolver primero las dependencias. Al empatar los minutos se conserva
 // este orden, incluso si se cargó el gol del suplente antes de su ingreso.
 const order=[]
 function visit(row){
  if(row.done)return
  if(row.pending)fail(row,'Revisá los cambios. '+playerName(row.k)+(row.b!=null?' y '+playerName(row.b):'')+' no pueden participar en esa jugada con esos cambios.')
  row.pending=true
  for(const prev of row.before)visit(prev)
  row.done=true;order.push(row)
 }
 rows.forEach(visit)
 // Los minutos escritos son fijos. Propagar sus límites hacia atrás
 // antes de estimar los que quedaron en blanco.
 for(let z=order.length-1;z>=0;z--){
  const row=order[z]
  for(const prev of row.before){
   if(prev.m!=null&&prev.m>row.limit)fail(prev,'El minuto '+prev.m+' de '+playerName(prev.k)+' es incompatible con otra jugada del minuto '+row.limit+'. Revisá los cambios.')
   prev.limit=Math.min(prev.limit,row.limit)
  }
 }
 let changes=0
 order.forEach((row,z)=>{
  const start=Math.max(0,...Array.from(row.before,prev=>prev.time))
  const target=row.type==='sub'?60+4*changes++:Math.round(90*(z+1)/(order.length+1))
  row.time=row.m??Math.min(row.limit,Math.max(start+1,target))
 })
 const minutes=rows.map(row=>row.time)
 const events=order.sort((a,b)=>a.time-b.time).map(row=>[row.type,row.k,row.time,row.b])
 return {events,minutes}
}

// El detalle solo se abre al registrar un partido manual de FIFA.
function detailsFor(key,x,y){
 const form=$('form'),t=key[0]==='L'&&dates[+key.split('-')[1]].c>=0?'K':key[0]
 const former=pro().details[key]
 const stored=former?.map((side,n)=>{
  if(!side)return null
  const i=n?y:x
  const eligible=k=>k==null||P()[k]?.i===i&&!P()[k].hurt&&!P()[k].ban[t]
  return side.xi.every(eligible)&&side.events.every(e=>eligible(e[1])&&eligible(e[3]))?side:null
 })
 const sets=[x,y].map((i,n)=>{
  const all=C(i).ids.filter(k=>!P()[k].hurt&&!P()[k].ban[t])
  const xi=stored?.[n]?.xi||lineup(i,t)
  return {all,xi,i}
 })
 const area=document.createElement('details'),notice=document.createElement('div')
 area.className='match20'
 area.innerHTML='<summary>Alineaciones y acontecimientos de FIFA</summary>'+
  (stored?.some((a,n)=>!a&&former[n])?'<p class="loss">Cambió la convocatoria. Revisá la alineación y las jugadas del equipo afectado antes de guardar.</p>':'')+
  '<p>El minuto es opcional. Si lo dejás vacío, ≈ indica el minuto estimado. Podés cargar los cambios al final. Los goles que falten se simulan.</p>'+
  sets.map(({i,all,xi},n)=>'<details><summary>'+place20(i)+' <span id="sum'+n+'"></span></summary>'+
   (pro().v24?bajas24(i,t):'')+'<div class="xi20">'+positions.map((r,z)=>'<label>'+r+' <select class="sel'+n+'">'+(xi[z]===null?'<option value="">Vacante</option>':'')+pick20(all.filter(k=>(P()[k].pos==='POR')===(z===0)||z===0&&!all.some(q=>P()[q].pos==='POR')),xi[z],r)+'</select></label>').join('')+'</div>'+
   (pro().v26?'<details><summary>Rendimiento destacado opcional</summary><p>Registrá intervenciones defensivas y paradas destacadas, no el total. +0,75 cada una (máximo conjunto +3,00).</p><div class="bar"><select id="metricPlayer'+n+'">'+pick20(all,xi[0])+'</select><label>Intervenciones defensivas <input id="duel'+n+'" type="number" min="0" max="100" value="0"></label><label>Paradas destacadas <input id="save'+n+'" type="number" min="0" max="100" value="0"></label><button type="button" id="addMetric'+n+'">Registrar</button></div><div id="metrics26-'+n+'"></div></details>':'')+'<div id="ev'+n+'"></div><p class="count21" id="count'+n+'"></p><button type="button" id="add'+n+'">+ Acontecimiento</button>'+
   '<p><label><input type="checkbox" id="fix'+n+'" '+(stored?.[n]?.fixed?'checked':'')+'> Completé cambios, tarjetas y lesiones</label></p></details>').join('')
 notice.className='issues21';notice.tabIndex=-1;notice.hidden=true
 notice.setAttribute('aria-live','polite')
 form.insertBefore(notice,form.querySelector('button.go').closest('p')||form.querySelector('button.go'))
 form.append(area)
 const metrics26=sets.map((_,n)=>({...stored?.[n]?.metrics26}))
 sets.forEach(({all,xi},n)=>{
  if(pro().v26){
   const display=()=>{$('metrics26-'+n).innerHTML=Object.entries(metrics26[n]).map(([k,v])=>'<p>'+esc(playerName(+k))+' · '+v[0]+' intervenciones · '+v[1]+' paradas</p>').join('')||'Sin datos';$('metricPlayer'+n).onchange=()=>{const v=metrics26[n][+$('metricPlayer'+n).value]||[0,0];$('duel'+n).value=v[0];$('save'+n).value=v[1]}}
   $('addMetric'+n).onclick=()=>{const k=+$('metricPlayer'+n).value,p=P()[k],a=+$('duel'+n).value,b=+$('save'+n).value;if(![a,b].every(v=>Number.isInteger(v)&&v>=0&&v<=100)||a&&!['LD','LI','DFC','MC','MCO','MI','MD'].includes(p.pos)||b&&p.pos!=='POR')return alert('Intervenciones para defensores y mediocampistas; paradas para arqueros.');if(a||b)metrics26[n][k]=[a,b];else delete metrics26[n][k];display();review()};display()
  }
  const add=([type,k,m,b]=['gol',xi[10]??xi.find(v=>v!=null),null,null])=>{
   const line=document.createElement('div')
   line.className='entry20'
   line.innerHTML='<label>Jugada<select>'+['gol',...(type==='penal'?['penal']:[]),'autogol','amarilla','roja','lesión','sub'].map(a=>op20(a,a==='sub'?'Cambio':a,a===type)).join('')+'</select></label>'+
    '<label>Minuto<input aria-label="Minuto" type="number" inputmode="numeric" min="1" max="90" placeholder="Auto" value="'+(m??'')+'"></label>'+
    '<label><span></span><select>'+pick20(all,k)+'</select></label>'+
    '<label><span></span><select><option value="">Elegir</option>'+pick20(all,b)+'</select></label>'+
    '<button type="button" aria-label="Quitar acontecimiento">×</button><small hidden></small>'
   const [kind,actor,other]=line.querySelectorAll('select')
   function labels(){
    const sub=kind.value==='sub',goal=kind.value==='gol'
    actor.parentElement.firstChild.textContent=sub?'Sale':goal?'Goleador':'Jugador'
    other.parentElement.firstChild.textContent=sub?'Entra':'Asistencia'
    other.options[0].textContent=sub?'Elegí suplente':'Sin asistencia'
    other.parentElement.hidden=other.disabled=!sub&&!goal
   }
   labels()
   kind.oninput=()=>{other.value='';labels()}
   line.querySelector('button').onclick=()=>{line.remove();review()}
   $('ev'+n).append(line)
  }
  $('add'+n).onclick=()=>{add();review()}
  for(const e of stored?.[n]?.events||[])add(e)
 })
 function review(){
  const errors=[],data=sets.map(({i},n)=>{
   const xi=Array.from(form.querySelectorAll('.sel'+n),el=>el.value===''?null:+el.value)
   const lines=[...$('ev'+n).children]
   const entries=lines.map(line=>{
    const [type,min,p,q]=line.querySelectorAll('select,input')
    min.placeholder='Auto'
    line.classList.remove('invalid21')
    line.querySelector('small').hidden=true
    return [type.value,+p.value,min.value===''?null:+min.value,q.disabled||q.value===''?null:+q.value]
   })
   let events=entries
   try{
    const resolved=sequenceFifa21(xi,entries)
    events=resolved.events
    lines.forEach((line,z)=>{if(entries[z][2]==null)line.querySelector('input').placeholder='≈'+resolved.minutes[z]})
   }catch(err){
    const line=lines[err.row]
    const msg=nameOf(i)+(line?' · Jugada '+(err.row+1):'')+' · '+err.message
    if(line){
     line.classList.add('invalid21')
     const hint=line.querySelector('small')
     hint.textContent=msg;hint.hidden=false
    }
    errors.push({msg,target:line||$('ev'+n).previousElementSibling})
   }
   if(pro().v26){for(const k of Object.keys(metrics26[n]))if(!xi.includes(+k)&&!events.some(e=>e[0]==='sub'&&e[3]===+k))errors.push({msg:playerName(+k)+' no participó. Revisá sus intervenciones/paradas.',target:$('metricPlayer'+n)})}
   return {xi,events,fixed:$('fix'+n).checked,own:0,...(pro().v26&&Object.keys(metrics26[n]).length?{metrics26:metrics26[n]}:{})}
  })
  for(const n of [0,1]){
   const side=data[n],score=$('n'+n),name=nameOf(sets[n].i)
   side.own=data[1-n].events.filter(e=>e[0]==='autogol').length
   const goals=side.own+side.events.filter(e=>e[0]==='gol'||e[0]==='penal').length
   const extra=score.value!==''&&goals>+score.value
   const count=goals+(score.value===''?'':' de '+score.value)+' goles'
   $('sum'+n).textContent=' · '+count
   $('count'+n).textContent=name+' · '+count+(side.own?' · '+side.own+' en contra del rival':'')+(extra?' · Revisá el marcador':'')
   for(const el of [$('count'+n),$('sum'+n)])el.classList.toggle('loss',extra)
   if(extra)errors.push({msg:name+' · Sumaste '+goals+' goles y el marcador indica '+score.value+'. Revisá las jugadas o corregí el resultado.',target:score})
  }
  notice.hidden=!errors.length
  notice.replaceChildren()
  for(const {msg,target} of errors){
   const link=document.createElement('button')
   link.type='button';link.textContent=msg
   link.onclick=()=>{
    if(area.contains(target)){area.open=true;target.closest('details').open=true}
    target.scrollIntoView({block:'center'})
    if(target=== $('n0')||target===$('n1'))target.focus({preventScroll:true})
   }
   notice.append(link)
  }
  return errors.length?null:data
 }
 if(pro().v26)fifaControls26(form,key,x,y,stored)
 form.addEventListener('input',review)
 form.addEventListener('invalid',e=>{
  if(area.contains(e.target)){area.open=true;e.target.closest('details').open=true}
 },true)
 review()
 const submit=form.onsubmit
 form.onsubmit=e=>{
  e.preventDefault()
  const data=review()
  if(!data){
   notice.focus({preventScroll:true});notice.scrollIntoView({block:'center'})
   return
  }
  if($('pen')&&+$('n0').value===+$('n1').value&&!$('pen').value)return alert('Elegí el ganador por penales.')
  if(pro().v26&&$('mode26')?.value==='difference'){const original=retrieveOriginal26(key,matchScore26(key));if(original&&handicap26(original).some((v,n)=>+$('n'+n).value<v))return alert('Incluí la ventaja inicial en el marcador final.')}
  pro().details[key]=data
  submit.call(form,e)
 }
}

function trainingCard(p){
 if(p.i<0)return '<p>Los jugadores libres pueden entrenar cuando los contrate un club.</p>'
 const q=trainingQuote(p)
 return '<div class="investment20"><small>ENTRENAMIENTO INDIVIDUAL · '+place20(p.i)+'</small>'+
  '<h3>Global '+number20(p.o)+(q.target<=p.cap?' → '+number20(q.target):'')+' · Potencial '+p.cap+'</h3>'+
  '<p>Saldo del club <b>'+cash20(C(p.i).cash)+'</b></p>'+
  (pro().training22.some(a=>a[0]===p.k)?'<p>Programado al cierre · '+cash20(q.price)+'</p>'+tag20('Cancelar entrenamiento','cancelTraining22('+p.k+')'):q.blocked?'<p>'+q.blocked+'.</p>':tag20('Programar +1 · '+cash20(q.price),'buyTraining('+p.k+')','go'))+
  '<details><summary>Tarifas por global alcanzado</summary><p>'+trainingSteps22.map(([n,v])=>'Hasta '+n+' · '+cash20(v)).join('<br>')+'</p>Se aplica un punto al próximo cierre, si todavía hay saldo y no se supera el potencial. El costo queda registrado en Finanzas.</details></div>'
}
function cancelTraining22(k){
 pro().training22=pro().training22.filter(a=>a[0]!==k)
 change20();profile20(k)
}
function buyTraining(k){
 const p=P()[k],q=trainingQuote(p)
 if(q.blocked)return alert(q.blocked)
 if(!confirm('¿Programar para el próximo cierre el entrenamiento de '+playerName(k)+' de '+number20(p.o)+' a '+number20(q.target)+' por '+cash20(q.price)+'? '+nameOf(p.i)+' quedará con '+cash20(C(p.i).cash-q.price)+'.'))return
 if(!queueTraining22(k))return alert('No se pudo registrar el entrenamiento.')
 save();refreshed();profile20(k)
}
function setVenueMode(i,mode){
 C(i).venueMode=mode
 change20()
}
function orderExpansion(i,index){
 const plan=plan22(i,constructionPlans[index])
 if(!mayBuild(i,constructionPlans[index]))return alert('Revisá el saldo, el aforo máximo y las obras en curso.')
 if(!confirm('¿Invertir '+cash20(plan.cost)+' en '+number20(plan.seats)+' localidades para '+nameOf(i)+'? Durante '+plan.days+(pro().v24?' días':' jornadas de Liga Universal')+' el aforo bajará al 90 %. Saldo restante de '+cash20(C(i).cash-plan.cost)+'.'))return
 if(beginWork(i,index))change20()
}
function expansionCard(i){
 const c=C(i),work=c.work,cap=venue(i),automatic=managedVenue(i),last=c.homeCrowds||[]
 const status=pro().v210&&infraBusy210(i)&&!work?'Ampliación patrocinada en curso':work?'Obra en curso':cap>=maxVenue?'Aforo máximo alcanzado':'Ampliar estadio'
 let h='<div class="investment20"><div class="bar"><h3>'+status+'</h3><label>Gestión de obras <select onchange="setVenueMode('+i+',this.value)">'+op20('manual','Manual',!automatic)+op20('auto','Automática',automatic)+'</select></label></div>'
 if(work){
  const plan=constructionPlans[work.index]
  h+='<p>'+number20(openSeats(i))+' localidades disponibles durante las obras · '+number20(cap+plan.seats)+' al finalizar</p>'+
   '<progress aria-label="Avance de la obra" value="'+(plan.days-work.left)+'" max="'+plan.days+'"></progress>'+
   '<p>Quedan '+work.left+' de '+plan.days+(pro().v24?' días':' jornadas de Liga Universal')+'. Ya se pagaron '+cash20(work.cost??plan.cost)+'.</p>'
 }else if(cap<maxVenue&&(!pro().v210||!infraBusy210(i))){
  h+='<p>'+(pro().v24?'El precio depende de la entrada de tu división, el aforo actual y la proporción de la ampliación.':'El precio depende de división, global y aforo actual.')+' Una obra por vez · Aforo temporal del 90 % · Máximo de 120.000</p><div class="plans20">'+constructionPlans.map((plan,index)=>{
   const disabled=!mayBuild(i,plan);plan=plan22(i,plan)
   return '<button '+(disabled?'disabled':'onclick="orderExpansion('+i+','+index+')"')+'><strong>+'+number20(plan.seats)+'</strong><small>'+plan.days+(pro().v24?' días':' jornadas')+'</small><b>'+cash20(plan.cost)+'</b><small>'+(cap+plan.seats>maxVenue?'Excede 120.000':disabled?'Falta saldo':'Iniciar obra')+'</small></button>'
  }).join('')+'</div>'
 }
 if(automatic)h+='<p>La gestión automática necesita al menos 85 % de ocupación media en las últimas cinco localías de liga. Conserva el 75 % del saldo y al menos diez partidos de mantenimiento. Promedio actual · '+(last.length?number20(dec(avg(last)))+' %':'Sin datos')+' ('+last.length+'/5).</p>'
 return h+'</div>'
}

const edition20=y=>y===26?'FC 26':'FIFA 19'
const venueName20=i=>esc(C(i).venueName||nombresSedes26[teams[i][3]]||venueData(i)[1].replace(/^_/,''))
function venueSource20(i){
 const [capacity,name,y]=venueData(i)
 return (C(i).venueName?'Nombre editado':nombresSedes26[teams[i][3]]?'Estadio histórico de referencia':edition20(y))+(capacity!==venue(i)?' · Aforo de la partida':'')
}
function coach20(i){
 const c=C(i),k=c.dt.k
 return esc(c.coachName||coachName22(k))+' <small>· Global del DT '+coachRating22(k)+' · Presión '+c.dt.run+'/9</small>'
}
function clubData20(i){
 return '<p>DT · '+coach20(i)+' '+tag20('Entrenadores','focus20='+i+';go(33)')+'</p><p>'+venueName20(i)+' · '+number20(venue(i))+' localidades<br><small>'+venueSource20(i)+'</small></p>'+editClubLink(i,false)
}
function byTournament20(p){
 const rows=Object.entries(tournamentNames20).map(([t,name])=>{
  const r=splitLine20(p,t,0)
  return r?.apps?row20(name,r.apps,r.min,r.g,r.a,p.pos==='POR'?r.cs:'—',r.y,r.r,average20(r),r.ideal||0):''
 }).join('')
 const l=pro().v24?lun24():null,n=l?.pais[p.k],r=l?rendimiento25(p,'N',0):null
 const national=n>=0?row20(nationLabel211(n)+' · Liga Universal de Naciones',r?.apps??0,r?.min??0,r?.g??0,r?.a??0,p.pos==='POR'?(r?.cs??0):'—',r?.y??0,r?.r??0,r?average20(r):'—','—'):''
 return (rows||national?table('Competición|PJ|Min|Goles|Asist.|Valla invicta|TA|TR|Nota|Once ideal',rows+national)+coverage20():'<p>Sin partidos disputados.</p>')
}
// Los archivos de Naciones se enlazan por temporada; una copia antigua puede
// empezar a tener Naciones después de haber disputado temporadas de clubes.
function careerRows211(p){
 const l=pro().v24?lun24():null,history=l?.history||[],first=season()-history.length
 const nationals=new Map(history.map((h,j)=>[h.season??first+j,h.players]))
 if(l&&yr()) nationals.set(season(),l.players)
 const nation=l?.pais[p.k]
 const clubRows=[...pro().archives.map(a=>a[p.k]),[p.i,p.o,p.apps,p.min,p.g,p.a,average20(p)]]
 return clubRows.map((row,j)=>{
  if(!row)return '' // Las altas no tienen temporadas anteriores ficticias.
  const [i,...a]=row
  const year=j+1,stats=nation>=0?nationals.get(year):null
  const clubRow=row20(year,place20(i),...a)
  if(!stats)return clubRow
  const [apps,min,g,ass,marks]=stats[p.k]||[0,0,0,0,0]
  return clubRow+row20(year,nationLabel211(nation),'—',apps,min,g,ass,apps?(marks/100/apps).toFixed(2):'—')
 }).join('')
}

// Los selectores largos conservan su valor y su evento change originales.
function initClubPickers251(root){
 if(typeof document.createElement!=='function'||!root?.querySelectorAll)return
 for(const select of root.querySelectorAll('select[data-club-picker]')){
  if(select.parentNode?.classList.contains('clubPicker251'))continue
  const all=Array.from(select.options,opt=>{
   const v=opt.value,agenda=select.dataset.clubPicker==='agenda'
   const id=agenda?(/^t\d+$/.test(v)?Number(v.slice(1)):-1):(/^\d+$/.test(v)?Number(v):-1)
   return {opt:opt.cloneNode(true),v,id:ids.includes(id)?id:-1}
  })
  const wrapper=document.createElement('div');wrapper.className='clubPicker251'
  const tools=document.createElement('div');tools.className='clubFilter251'
  const input=document.createElement('input')
  input.type='search';input.placeholder='Escribí el nombre del club…';input.autocomplete='off'
  input.setAttribute('aria-label','Buscar club · '+(select.getAttribute('aria-label')||'Rival principal'))
  const label=document.createElement('label'),cb=document.createElement('input')
  cb.type='checkbox'
  label.append(cb,' ★ Favoritos')
  const count=document.createElement('small');count.setAttribute('aria-live','polite')
  const choices=document.createElement('div');choices.className='clubMatches251';choices.hidden=true
  select.before(wrapper);wrapper.append(tools,select,count,choices);tools.append(input,label)
  let matches=all
  function choose(v){
   select.value=v
   select.dispatchEvent(new Event('change',{bubbles:true}))
   if(select.isConnected){input.value='';cb.checked=false;refresh()}
  }
  function refresh(){
   const q=fold(input.value.replace(/★/g,''))
   const current=select.value
   matches=all.filter(a=>{
    if(cb.checked&&!(a.id>=0&&fav(a.id)))return false
    if(!q)return true
    const label=fold(a.opt.textContent.replace(/★/g,''))
    const haystack=label+(a.id>=0?' '+fold(country(a.id)):'')
    return q.split(/\s+/).every(token=>haystack.includes(token))
   })
   const keep=all.find(a=>a.v===current&&!matches.includes(a))
   const shown=keep?[keep,...matches]:matches
   select.replaceChildren(...shown.map(a=>a.opt.cloneNode(true)))
   select.value=current
   count.textContent=q||cb.checked?matches.length+' coincidencia'+(matches.length===1?'':'s')+(keep?' · Selección anterior conservada':''):''
   choices.replaceChildren()
   choices.hidden=!q||!matches.length
   if(!choices.hidden)for(const a of matches.slice(0,8)){
    const b=document.createElement('button');b.type='button'
    b.textContent=a.opt.textContent
    b.addEventListener('click',()=>choose(a.v))
    choices.append(b)
   }
  }
  input.addEventListener('input',refresh);cb.addEventListener('change',refresh)
  input.addEventListener('keydown',e=>{
   if(e.key==='Enter'){
    e.preventDefault()
    if(matches.length===1)choose(matches[0].v)
    else if(matches.length)select.focus()
   }
   if(e.key==='ArrowDown'){e.preventDefault();select.focus()}
  })
  select.addEventListener('change',()=>{if(select.isConnected){input.value='';cb.checked=false;refresh()}})
  refresh()
 }
}
