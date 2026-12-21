const cash20=v=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(v)
let focus20=seedOrder[0],mode20='plantel',filter20='',page20=0,category20='Todos',record20=null
const tag20=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>'
const op20=(n,v,active)=>'<option value="'+n+'" '+(active?'selected':'')+'>'+esc(String(v))+'</option>'
const pick20=(items,active)=>items.map(k=>op20(k,playerName(k)+' · '+P()[k].pos+' '+Math.round(P()[k].o),k===active)).join('')
const row20=(...args)=>'<tr>'+args.map(a=>'<td>'+a+'</td>').join('')+'</tr>'
const change20=()=>{save();render()}
const proLink=i=>tag20('Plantel · '+C(i).ids.length,'focus20='+i+';go(26)','go')+tag20('Finanzas','focus20='+i+';go(28)')
function proNews(){return pro().news.length?'<details class="pro20"><summary>Mercado y jugadores · '+esc(pro().news[0])+'</summary>'+pro().news.slice(1,30).map(s=>'<p>'+esc(s)+'</p>').join('')+'</details>':''}
function migrate20(old){
 validateExtra(old)
 if(!Array.isArray(old.fav)||!old.fav.every(i=>ids.includes(i)))throw Error()
 state.fav=[...new Set(old.fav)]
 for(const k of ['watch','colors','badges'])if(old[k])state[k]=old[k]
 state.rivals=Object.fromEntries(Object.entries(old.rivals||{}).map(([k,v])=>[k,[[0,v.at(-1)[1]]]]))
}
async function welcome(){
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
function profile20(k){
 const p=P()[k]
 box.innerHTML='<small>FIFA '+fichas[k][0]+' · '+esc(fichas[k][6])+' · '+p.age+' años</small><h2>'+esc(playerName(k))+'</h2><p>'+place20(p.i)+' · '+[p.pos,...p.extra].join(' / ')+' · '+cash20(p.v)+'</p><article>Global '+p.o+' · Potencial '+p.cap+' · '+(p.peak?(season()*3+Math.floor(pro().j/30)-p.peak>6?'Declive':'Apogeo'):'Desarrollo')+'<p>Ánimo '+Math.round(p.m)+' · Energía '+p.energy+' · '+(p.i<0?'Libre':p.years+' temporada(s) de contrato')+'</p>Últimas notas · '+(p.last.join(' / ')||'Sin actuaciones')+'<p>'+p.giant+' actuaciones destacadas ante rivales superiores</p>'+Object.entries(p.learn).map(([r,l])=>esc(r)+' · '+l[0]+' min · '+(l[1]/l[0]).toFixed(2)).join('<br>')+'</article>'+
 trainingCard(p)+tag20(pro().tracked.includes(k)?'Dejar de seguir':'★ Seguir jugador','track20('+k+')')+
 (windowOpen()&&p.i!==focus20?tag20('Ofertar desde '+place20(focus20),'bid20('+k+')','go'):'')+
 '<h3>Temporada '+season()+' · Rendimiento por torneo</h3>'+byTournament20(p)+'<h3>Trayectoria</h3>'+table('T|Club|OVR|PJ|Min|G|A|Nota',[...pro().archives.map(a=>a[k]),[p.i,p.o,p.apps,p.min,p.g,p.a,average20(p)]].map(([i,...a],n)=>row20(n+1,place20(i),...a)).join(''))+
 '<h3>Movimientos</h3>'+pro().deals.filter(d=>d[2]===k).map(([s,j,k,i,h,v])=>'<p>T'+s+' J'+j+' · '+place20(i)+' → '+place20(h)+' · '+cash20(v)+'</p>').join('')+tag20('Cerrar','box.close()')
 if(!box.open)box.showModal()
}
function track20(k){
 const u=pro();u.tracked=u.tracked.includes(k)?u.tracked.filter(i=>i!==k):[...u.tracked,k];change20();profile20(k)
}
function bid20(k){
 const i=focus20,p=P()[k]
 box.innerHTML='<h2>'+esc(playerName(k))+'</h2><p>'+place20(p.i)+' → '+place20(i)+'</p><p>Saldo '+cash20(C(i).cash)+' · Valor '+cash20(p.v)+'</p>'+
 (p.i<0?'Prima · '+cash20(fee(p)):'<label>Importe en euros <input id=bid type=number value="'+p.v+'"></label><p>Para recibir dinero en un intercambio usá un importe negativo.</p><select id=swap><option value="">Sin intercambio</option>'+pick20(C(i).ids)+'</select>')+
 '<p>La respuesta es definitiva. No hay contraofertas.</p>'+tag20('Enviar propuesta','send20('+k+')','go')+tag20('Cancelar','box.close()')
}
function send20(k){
 if(!offer(focus20,k,Number($('bid')?.value||0),$('swap')?.value?+$('swap').value:null))return alert('Revisá saldo, cupos, puestos protegidos o una propuesta ya realizada.')
 box.close();save();go(27)
}
// Ordenar la lista completa antes de recortar la página visible.
const order20={squad:null,search:['Global',-1],leaders:['Goles',-1]}
const collator20=new Intl.Collator('es',{sensitivity:'base',numeric:true})
const positions20=p=>[p.pos,...p.extra].join(' / ')
const status20=p=>p.hurt?'Lesión · '+p.hurt:Object.values(p.ban).some(Boolean)?'Suspensión '+Object.keys(p.ban).filter(t=>p.ban[t]).join('/'):(p.request?'Pide salir':'Disponible')
const currentClub20=p=>p.i<0?'Libre':nameOf(p.i)
const mark20=p=>p.apps?p.marks/p.apps:null
const nameColumn20=['Jugador',p=>playerName(p.k),p=>who(p.k),1]
const numbers20=[
 ['PJ',p=>p.apps],['Min',p=>p.min],['Goles',p=>p.g],['Asist.',p=>p.a],
 ['Valla invicta',p=>p.pos==='POR'?p.cs:null],['TA',p=>p.y],['TR',p=>p.r],['Nota',mark20,average20]
]
function contractCell20(p){
 if(p.i<0)return 'Libre'
 if(p.years!==1||view!==26)return p.years===1?'Último año':p.years+' temporadas'
 return '1 año <select aria-label="Renovación de '+esc(playerName(p.k))+'" onchange="renew20('+p.k+',this.value)">'+['Auto','Renovar','Liberar'].map((s,n)=>op20(n,s,p.renew===[undefined,true,false][n])).join('')+'</select>'
}
function playerColumns20(scout){
 return [['Pos.',positions20,null,1],nameColumn20,...(scout?[
  ['Fichaje',p=>scout.get(p.k).chance,p=>{
   const {chance,reason}=scout.get(p.k)
   return (chance===null?'—':'<strong class="'+(chance>=70?'profit20':'')+'">'+chance+' %</strong>')+'<small>'+esc(reason)+'</small>'
  }]]:[]),
  ['Club',currentClub20,null,1],['Edad',p=>p.age],['Global',p=>p.o],['Cambio',p=>p.change],['Pot.',p=>p.cap],
  ['Ánimo',p=>p.m,p=>Math.round(p.m)],['Energía',p=>p.energy],...numbers20,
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
 return '<section id="grid20" class="playerGrid20" tabindex="0" aria-label="Tabla de jugadores"><table><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table></section>'
}
function list20(list,team=false,scout=null){
 const id=team?'squad':'search',cols=playerColumns20(scout)
 const a=ordered20(list,cols,id)
 return playerGrid20(id,cols,team?a:a.slice(page20*60,page20*60+60))
}
function pager20(total,leaders=false){
 const name=leaders?'leadersPage20':'page20',page=leaders?leadersPage20:page20,count=Math.max(1,Math.ceil(total/60))
 return '<div class="bar pager20"><span>'+number20(total)+' jugadores · Página '+(page+1)+' de '+count+'</span>'+
 '<button '+(!page?'disabled':'')+' onclick="'+name+'--;render()">← Anterior</button><button '+(page+1>=count?'disabled':'')+' onclick="'+name+'++;render()">Siguiente →</button></div>'
}
function renew20(k,v){P()[k].renew=[undefined,true,false][+v];save()}
function settings20(i){
 return row20(club(i),cash20(C(i).cash),need(i),...['auto','accept'].map(a=>'<select onchange="C('+i+').'+a+'=this.value===\'1\';save()">'+op20(1,'Automático',C(i)[a])+op20(0,'Manual',!C(i)[a])+'</select>'))
}
function answer20(n,v){const o=pro().offers[n];decide(o,v,true);change20()}
function marketPanel(i){
 const u=pro(),c=C(i),clubs=[...new Set([i,...state.fav])]
 const offers=incoming=>table('Comprador|Vendedor|Jugador|Intercambio|Importe|Estado',u.offers.map((o,n)=>{
  if(!clubs.includes(incoming?o.from:o.to))return ''
  return row20(place20(o.to),place20(o.from),who(o.k),o.swap==null?'—':who(o.swap),cash20(o.cost),o.status==='Pendiente'&&incoming?tag20('Aceptar','answer20('+n+',true)','go')+tag20('Rechazar','answer20('+n+',false)'):o.status)
 }).join(''))
 return '<article><b>'+(windowOpen()?'Día '+marketDay()+' de 4':'Mercado cerrado')+'</b> · Aperturas al cierre de J30, J60 y J90. Las respuestas automáticas se procesan al cerrar la jornada de liga.<p>'+c.buy+'/3 incorporaciones · '+c.sell+'/3 salidas · '+c.ids.length+' jugadores · Prioridad '+need(i)+'</p>'+tag20('Buscar refuerzo','go(29)','go')+tag20('Exportar cambios TSV','export20()')+'</article>'+
 '<h2>Propuestas recibidas · Favoritos y club seleccionado</h2>'+offers(true)+'<h2>Propuestas enviadas</h2>'+offers(false)+
 '<h2>Delegación</h2>'+['auto','accept'].map((a,n)=>tag20((n?'Respuestas':'Ofertas')+' automáticas para favoritos','bulk20('+n+',true)')+tag20('Manuales','bulk20('+n+',false)')).join('')+
 table('Club|Saldo|Prioridad|Ofertas|Respuestas',clubs.map(settings20).join(''))+
 '<h2>Movimientos del club</h2>'+table('T|J|Jugador|Desde|Hacia|Importe',u.deals.filter(d=>d[3]===i||d[4]===i).reverse().map(([s,j,k,a,b,v])=>row20(s,j,who(k),place20(a),place20(b),cash20(v))).join(''))
}
function bulk20(n,b){for(const i of state.fav)C(i)[n?'accept':'auto']=b;change20()}
function export20(){
 const txt=['id_jugador_fifa\tnombre\tid_club_original\tid_club_actual\toverall_original\toverall_luf\toverall_entero',...P().filter(p=>p.o!==fichas[p.k][2]||p.i!==fichas[p.k][3]).map(p=>{
 const [id,n,o,i]=fichas[p.k];return [id,n,teams[i]?.[3],teams[p.i]?.[3],o,p.o,Math.round(p.o)].join('\t')
 })].join('\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/tab-separated-values'}));a.download='LUF-cambios-T'+season()+'-J'+pro().j+'.tsv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
const number20=x=>x.toLocaleString('es-AR')
const financeTypes={principal:'Patrocinador principal',entradas:'Entradas',premio:'Premios por partido',deportivo:'Patrocinador deportivo',plantel:'Mantenimiento',obra:'Obras de estadio',entreno:'Entrenamiento',otros:'Mercado y anteriores'}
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
  if(modified.some(k=>C(fifaIndex.get(k)).work))throw Error('Esperá a que termine la obra del estadio que querés actualizar.')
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
 const year=ledgerYear||season(),all=C(i).ledger.filter(m=>m[0]===year),rows=all.filter(m=>!ledgerFilter||(m[5]||'otros')===ledgerFilter).reverse()
 const lastPage=Math.max(0,Math.ceil(rows.length/50)-1)
 ledgerPage=clamp(ledgerPage,0,lastPage)
 const byType=Object.entries(financeTypes).map(([key,name])=>[name,sum(all.filter(m=>(m[5]||'otros')===key).map(m=>m[3]))])
 const total=sum(all.map(m=>m[3]))
 return '<div class="bar"><h2>Historial financiero</h2><select aria-label="Temporada" onchange="ledgerYear=+this.value;ledgerPage=0;render()">'+Array.from({length:season()},(_,s)=>op20(season()-s,'Temporada '+(season()-s),year===season()-s)).join('')+'</select></div>'+
 '<div class="parts20">'+byType.map(([key,n])=>'<div><small>'+key+'</small>'+signed20(n)+'</div>').join('')+'<div><small>Balance de temporada</small>'+signed20(total)+'</div></div>'+
 '<div class="bar"><select aria-label="Tipo de movimiento" onchange="ledgerFilter=this.value;ledgerPage=0;render()">'+op20('','Todos los movimientos',!ledgerFilter)+Object.entries(financeTypes).map(([k,n])=>op20(k,n,k===ledgerFilter)).join('')+'</select>'+
 (lastPage?tag20('←','ledgerPage--;render()')+' Página '+(ledgerPage+1)+' de '+(lastPage+1)+tag20('→','ledgerPage++;render()'):'')+'</div>'+
 (rows.length?table('J. de liga|Concepto y partido|Movimiento|Saldo',rows.slice(ledgerPage*50,ledgerPage*50+50).map(([s,j,l,v,w,type,gate])=>row20(j,esc(l)+(gate?'<br><small>'+number20(gate[0])+' / '+number20(gate[1])+' · '+number20(gate[3])+' % · '+cash20(gate[2])+' por entrada</small>':''),signed20(v),cash20(w))).join('')):'<article>Todavía no hay movimientos para esta selección.</article>')
}
function finance20(i){
 const c=C(i),books=valueSnapshot(),{pct,expense,solidarity,sponsor,net}=contract(i,books),{initial,goal}=sportTarget(i)
 const price=ticketRates[div(i)-1],seats=openSeats(i),form=formAttendance(fanState[i]),occupancy=clamp(70+form,20,100)
 const last=c.ledger.findLast(m=>m[6])
 const primary='<article class="income20"><small>CONTRATO · TEMPORADA '+season()+'</small><h2>'+number20(pct)+' % del gasto</h2>'+
 '<p>Global inicial '+ovr(series[i][0][0])+' → '+ovr(stats[i].o)+' actual</p>'+
 '<p>7 % del mayor gasto de la división <b>'+cash20(solidarity)+'</b></p>'+
 '<p>Patrocinador principal <b>'+cash20(sponsor)+'</b></p><p>Mantenimiento <b>'+cash20(-expense)+'</b></p>'+
 '<p>Antes de entradas y premios <b>'+signed20(net)+'</b></p></article>'
 const stadium='<article class="income20"><small>ESTADIO · ID FIFA '+teams[i][3]+'</small><h2>'+venueName20(i)+'</h2><small>'+venueSource20(i)+'</small><h2>'+number20(seats)+' localidades</h2>'+
 '<p>Entrada de la '+div(i)+'ª división <b>'+cash20(price)+'</b></p><p>Asistencia base con racha <b>'+occupancy+' %</b></p>'+
 '<progress value="'+occupancy+'" max="100" aria-label="Ocupación estimada"></progress>'+
 '<p>Recaudación local estimada en liga <b>'+cash20(Math.round(seats*occupancy/100)*price)+'</b></p>'+
 '<small>El rival y la importancia del partido pueden cambiar esta estimación.</small>'+
 (last?'<p>Último reparto · '+number20(last[6][0])+' asistentes · '+cash20(last[3])+'</p>':'')+'</article>'
 return '<div class="money20"><div class=cards>'+[['Saldo disponible',cash20(c.cash)],['Valor del plantel',cash20(books.values[i])],['Gasto por partido',cash20(expense)]].map(([k,v])=>'<div class=card><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div>'+
 (c.cash<0?'<article class=loss>Saldo negativo. Podés vender, pero no asumir nuevos gastos de pases.</article>':'')+
 '<div class="pair20">'+primary+stadium+'</div>'+expansionCard(i)+
 '<details><summary>Estadios · Exportar o actualizar capacidades</summary><p>Descargá la tabla y editá la columna capacidad. Se admite un TSV completo o parcial con id_club_fifa y capacidad entera. La corrección se aplica a los partidos futuros sin tocar el saldo.</p>'+
 tag20('Descargar TSV','exportSeats()')+' <label>Actualizar desde TSV <input type=file accept=".tsv,text/tab-separated-values" onchange="importSeats(this)"></label></details>'+
 '<details><summary>Cómo se liquidan los partidos</summary><p>La cuota parte del 40 % cada temporada. Cada punto de global permanente ganado o perdido suma o resta un punto porcentual. Se agrega el 7 % del gasto más alto de la división. En cada torneo se cobra y se paga mantenimiento al disputar un partido. Los descansos quedan fuera y los aplazados se liquidan al resolverse.</p>'+
 '<p>La asistencia parte del 70 % y se limita al 20–100 %. Influyen los clásicos, los primeros cuatro, la lucha por el título, el ascenso y la permanencia, las fases decisivas y las rachas. Una goleada en contra o perder un clásico resta 10 puntos en la fecha siguiente. Cada cinco partidos sin ganar restan 5 puntos adicionales.</p>'+
 '<p>El local recibe el 100 % en liga, 60 % en Copa y 70 % en Favoritos y Campeones. El visitante recibe el resto. En finales neutrales se divide por mitades.</p></details>'+
 '<details><summary>Patrocinio deportivo · Objetivo inicial '+initial+'º</summary><p>Plantel de referencia actual en la división · '+cash20(books.max[div(i)])+'. El importe definitivo se calcula al renovar, antes de los vencimientos.</p>'+
 '<p>Campeón 60 % · Ascenso del 2º al 5º 40 % · Demás ascensos 30 % · Otros puestos del 2º al 5º en primera 10 %.</p><p>'+(goal?'Si terminás '+goal+'º o mejor se suma un 20 %.':'El primer puesto inicial no se puede superar.')+' En Favoritos y Campeones se paga un cuarto de las tasas equivalentes. En Favoritos cuentan los grupos y el título reemplaza el premio de clasificación.</p>'+
 '<p>Copa · Cuartos 0,5 %, semifinal 0,75 %, final 1 % y título 2 %. Cada hito se paga al alcanzarlo sobre el plantel más caro del mundo.</p></details>'+
 '<details><summary>Premios por resultado y tarifas</summary><p>Victorias ante el top 4 (+75 %), en clásicos (+50 %) y por goleada (+30 %). Ante un rival superior en 4, 8 o 12 puntos se suma el 50 %, 100 % o 200 %. Favoritos y Campeones pagan la mitad.</p>'+
 table('Div.|Entrada|Victoria local|Victoria visitante|Empate visitante|Local en Favoritos o Campeones',ticketRates.map((price,d)=>row20(d+1,cash20(price),...[1,1.4,.4,.5].map(x=>cash20(basePay(d+1)*x)))).join(''))+
 table('Copa Universal|Premio por victoria',labels.map((l,c)=>row20(l,cash20(cupPay(c)))).join(''))+'</details>'+financeLedger(i)+'</div>'
}
let chance20=''
const transferBands20={'':'Cualquier posibilidad',likely:'70 % o más',upto:'Hasta 70 %',possible:'Con posibilidades'}
function findPlayers20(){
 filter20=$('find20').value
 const category=$('statusFilter20').value
 if(category!==category20)order20.search=['Revelaciones','Contra gigantes'].includes(category)?null:['Global',-1]
 const band=$('chanceFilter20').value
 if(chance20!==band&&band)order20.search=['Fichaje',-1]
 chance20=band;category20=category;page20=0
 render()
}
function inBand20(chance){
 return !chance20||chance!=null&&chance>0&&(chance20==='likely'?chance>=70:chance20==='upto'?chance<=70:true)
}
function search20(){
 const cat=['Todos','Libres','Último año de contrato','Seguimiento','Piden salir','Revelaciones','Contra gigantes']
 const q=fold(filter20),role=q.toUpperCase()
 const position=Object.hasOwn(attack,role)
 let a=P().filter(p=>position?p.pos===role||p.extra.includes(role):!q||fold([playerName(p.k),positions20(p),fichas[p.k][6],fichas[p.k][0],currentClub20(p)].join(' ')).includes(q))
 if(category20===cat[1])a=a.filter(p=>p.i<0)
 if(category20===cat[2])a=a.filter(p=>p.i>=0&&p.years===1)
 if(category20===cat[3])a=a.filter(p=>pro().tracked.includes(p.k))
 if(category20===cat[4])a=a.filter(p=>p.request)
 if(category20===cat[5])a=a.filter(p=>p.apps>=5).sort((p,r)=>(mark20(r)-r.o/30)-(mark20(p)-p.o/30))
 if(category20===cat[6])a=a.filter(p=>p.giant>0).sort((p,r)=>r.giant-p.giant)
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
 const club=C(focus20)
 return '<form class="bar filters20" onsubmit="findPlayers20();return false"><label>Buscar<input type="search" id="find20" placeholder="Jugador, club, posición, país o ID" value="'+esc(filter20)+'"></label>'+
 '<label>Situación<select id="statusFilter20" onchange="findPlayers20()">'+cat.map(x=>op20(x,x,category20===x)).join('')+'</select></label>'+
 '<label>Posibilidad de fichaje<select id="chanceFilter20" onchange="findPlayers20()">'+Object.entries(transferBands20).map(([v,n])=>op20(v,n,chance20===v)).join('')+'</select></label><button class="go">Buscar</button></form>'+
 '<p><strong>'+place20(focus20)+'</strong> · Global '+ovr(stats[focus20].o)+' · '+cash20(club.cash)+' · '+club.ids.length+' jugadores</p>'+
 '<details class="marketHelp20"><summary>'+(windowOpen()?'Mercado abierto · Estimación para una compra directa':'Mercado cerrado · Proyección con un cupo disponible')+'</summary>'+
 '<p>Se simula una oferta por el valor del jugador o la prima de un libre. Se revisan presupuesto, puestos protegidos, rivalidad y exigencias del vendedor. El interés depende del global, la posición que hace falta, la división, la clasificación, el avance en Copa y los resultados ante rivales fuertes.</p>'+
 '<p>Si el vendedor responde a mano, el porcentaje indica el interés del jugador si el club acepta. La estimación puede cambiar con el importe o un intercambio. Fuera de mercado se supone una vacante y los límites de operaciones renovados. La oferta real debe respetar todos los cupos.</p></details>'+
 (a.length?pager20(a.length)+list20(a,false,scout):'<article>Sin coincidencias. Probá otra situación o cambiá la posibilidad de fichaje.</article>')
}
let leadersPage20=0,leadersTournament20='',leadersDivision20=0,leadersClub20=false
const tournamentNames20={'':'Todas las competiciones',L:'Liga Universal',K:'Copa Universal',F:'Campeonato de Favoritos',C:'Liga de Campeones'}
function splitLine20(p,competition,d){
 if(!competition)return p
 const lines=competition==='L'&&!d?Object.entries(p.splits).filter(([key])=>key.startsWith('L')).map(([,values])=>values):[p.splits[competition+(competition==='L'?d:'')]].filter(Boolean)
 if(!lines.length)return null
 const [apps,min,g,a,tenths,y,r,cs]=lines.length===1?lines[0]:lines.reduce((u,v)=>u.map((n,k)=>n+v[k]))
 return {k:p.k,i:p.i,pos:p.pos,apps,min,g,a,y,r,cs,marks:tenths/10}
}
function coverage20(){
 const {prior,mixed}=pro().statCoverage
 if(!prior)return ''
 return '<p class="coverage20">Se conservaron los totales de la temporada. '+(mixed?'El desglose por torneo y las vallas invictas se cuentan desde la actualización.':'Se recuperó el desglose de Liga. Las vallas invictas se cuentan desde la actualización.')+'</p>'
}
function playerLeaders20(){
 const cup=leadersTournament20,d=leadersDivision20
 const filtered=P().filter(p=>p.apps&&(!leadersClub20||p.i===focus20)).map(p=>splitLine20(p,cup,d)).filter(Boolean)
 const [metric]=order20.leaders
 const useKeepers=metric==='Valla invicta'
 const cols=[['Pos.',p=>p.pos,null,1],['Jugador',p=>playerName(p.k),(p,n)=>'<small>'+(n+1)+'</small> '+who(p.k),1],...numbers20.filter(c=>c[0]===metric),['Club actual',currentClub20,null,1],...numbers20.filter(c=>c[0]!==metric)]
 const leaders=ordered20(useKeepers?filtered.filter(p=>p.pos==='POR'):filtered,cols,'leaders')
 leadersPage20=clamp(leadersPage20,0,Math.max(0,Math.ceil(leaders.length/60)-1))
 const n=leadersPage20*60
 const choices=[['Goles','Goleadores'],['Asist.','Asistentes'],['Valla invicta','Vallas invictas'],['Nota','Mejor nota media'],['Min','Minutos'],['TA','Amarillas'],['TR','Rojas']]
 const tabs=choices.map(([key,title])=>tag20(title,"order20.leaders=['"+key+"',-1];leadersPage20=0;render()",metric===key?'on':'')).join('')
 return '<div class="bar filters20"><label>Competición<select id="competition20" onchange="leadersTournament20=this.value;leadersPage20=0;render()">'+
 Object.entries(tournamentNames20).map(([k,name])=>op20(k,name,cup===k)).join('')+'</select></label>'+
 (cup==='L'?'<label>División<select id="division20" onchange="leadersDivision20=+this.value;leadersPage20=0;render()">'+op20(0,'Todas las divisiones',!d)+Array.from({length:13},(_,k)=>op20(k+1,(k+1)+'ª división',d===k+1)).join('')+'</select></label>':'')+
 '<label class="onlyClub20"><input type="checkbox" '+(leadersClub20?'checked':'')+' onchange="leadersClub20=this.checked;leadersPage20=0;render()"> Plantel actual de '+place20(focus20)+'</label></div>'+
 '<p>Temporada '+season()+' · Partidos cerrados, incluidos los aplazados al resolverse. Cada jugador conserva sus números aunque cambie de club.</p>'+
 '<div class="bar leaderTabs20">'+tabs+'</div>'+coverage20()+
 (useKeepers?'<p>Una valla invicta por partido si el arquero juega 60 minutos o más y su equipo termina sin recibir goles. Los penales de desempate quedan fuera.</p>':'')+
 (leaders.length?pager20(leaders.length,true)+playerGrid20('leaders',cols,leaders.slice(n,n+60),n):'<article>No hay actuaciones registradas para esta selección.</article>')
}
function matchSheets20(i){
 const sheets=pro().logs.filter(x=>x[2]===i).slice(0,10)
 const result=sheets.map(([key,side,team,rows])=>{
  const [kind,date,slot]=key.split('-'),d=+date,k=+slot
  const game=kind==='L'?events[d]?.find(e=>e.k===k):kind==='F'?log13.findLast(e=>e.label===label13(kind,d)&&e.k===k&&e[side?'y':'x']===i):crown?.events[d]?.find(e=>e.k===k)
  const score=game?' · '+place20(game.x)+' '+game.r[0]+'–'+game.r[1]+' '+place20(game.y):''
  return '<details><summary>'+label13(kind,d)+score+'</summary>'+table('Jugador|Min|Nota|G|A|TA|TR|Lesión',rows.map(([k,...a])=>row20(who(k),...a)).join(''))+'</details>'
 }).join('')
 return '<h2>Actas recientes de Favoritos y FIFA</h2><p>Hasta 10 de este club entre las 300 últimas actas de equipo de la temporada. Se guardan para tus favoritos y para los partidos con ficha manual de FIFA en los cuatro torneos.</p>'+
 (result||'<article>Sin actas recientes para este club.</article>')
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
 lines.map(([name,list])=>list.length?'<details><summary>'+name+' · '+list.length+'</summary>'+list.map(p=>'<p>'+who(p.k)+' · '+p.pos+' · Global '+number20(p.o)+(p.hurt?' · '+p.hurt+' partido(s) de baja':'')+'</p>').join('')+'</details>':'<p>'+name+' · 0</p>').join('')+
 '<h2>Desarrollo juvenil · Última apertura</h2><p>Se suman los cambios de global de los jugadores de hasta 23 años del plantel actual en la última apertura de mercado. Por ejemplo, dos mejoras de 0,30 y una baja de 0,10 dan +0,50.</p>'+
 (opening?'<p>Jornada '+opening+' · '+place20(i)+' · '+number20(youth.find(a=>a[0]===i)[1])+' puntos</p>'+table('Puesto|Club|Evolución hasta 23 años',youth.map(([k,v],n)=>row20(n+1,club(k),number20(v))).join('')):'<article>El primer informe de evolución de esta temporada aparece al cerrar la jornada 30.</article>')
}
function searchRole20(role){
 filter20=role;category20='Todos';chance20='';order20.search=['Fichaje',-1];page20=0;go(29)
}
function proView(){
 const i=focus20
 const bar='<div class="bar pro20">'+crest(i)+'<select aria-label="Club seleccionado" onchange="focus20=+this.value;page20=leadersPage20=ledgerPage=0;render()">'+[...new Set([...state.fav,...seedOrder])].map(k=>op20(k,(fav(k)?'★ ':'')+nameOf(k),i===k)).join('')+'</select>'+
 tag20('← Ficha del club','openClub('+i+')','clubReturn20')+
 [26,27,28,29,30,31].map(n=>tag20(pages[n],'go('+n+')',n===view?'on':'')).join('')+'</div>'
 if(view===27)return bar+marketPanel(i)
 if(view===28)return bar+finance20(i)
 if(view===29)return bar+search20()
 if(view===30)return bar+technical20(i,squad(i))
 if(view===31)return bar+playerLeaders20()
 const s=squad(i),xi=lineup(i,'L')
 const pitch=[[10],[9,7,8],[5,6],[2,3,4,1],[0]].map(line=>'<div>'+line.map(n=>{
  const k=xi[n]
  return '<span><small>'+positions[n]+'</small>'+(k==null?'Vacante':who(k)+'<strong class="global20" title="Global">'+number20(P()[k].o)+'</strong>')+'</span>'
 }).join('')+'</div>').join('')
 return bar+'<p>Elegí un jugador para ver su ficha o entrenarlo por un punto de global.</p><h2>Once de liga · 4-2-3-1</h2><div class="pitch20">'+pitch+'</div><h2>Plantel · '+s.length+'</h2><p>Tocá un encabezado para ordenar. Volvé a tocarlo para invertir el orden.</p>'+coverage20()+list20(s,true)+matchSheets20(i)
}
// El detalle solo se abre al registrar un partido manual de FIFA.
function detailsFor(key,x,y){
 const form=$('form'),t=key[0]==='L'&&dates[+key.split('-')[1]].c>=0?'K':key[0]
 const stored=pro().details[key],old=pro().frozen[key]
 const sets=[x,y].map((i,n)=>{
  const all=old?.[n]?.ids||C(i).ids.filter(k=>!P()[k].hurt&&!P()[k].ban[t])
  const xi=stored?.[n]?.xi||old?.[n]?.xi||lineup(i,t)
  return {all,xi,i}
 })
 const area=document.createElement('details')
 area.className='match20'
 area.innerHTML='<summary>Alineaciones y acontecimientos de FIFA</summary><p>Lo que dejes sin completar se simula. En cada gol podés elegir al asistente. Para un cambio elegí primero al que sale.</p>'+sets.map(({i,all,xi},n)=>'<details><summary>'+place20(i)+'</summary><div class=xi20>'+positions.map((r,z)=>'<label>'+r+' <select class="sel'+n+'">'+(xi[z]===null?'<option value="">Vacante</option>':'')+pick20(all.filter(k=>(P()[k].pos==='POR')===(z===0)),xi[z])+'</select></label>').join('')+'</div><div id="ev'+n+'"></div><button type=button id="add'+n+'">+ Acontecimiento</button><p><label><input type=checkbox id="fix'+n+'" '+(stored?.[n]?.fixed?'checked':'')+'> Completé cambios, tarjetas y lesiones</label></p></details>').join('')
 form.append(area)
 sets.forEach(({all},n)=>{
  const add=([type,k,m,b]=['gol',sets[n].xi[10]??sets[n].xi[0],1,null])=>{
   const line=document.createElement('div');line.className='entry20'
   line.innerHTML='<select>'+['gol','penal','autogol','amarilla','roja','lesión','sub'].map(a=>op20(a,a==='sub'?'Cambio':a,a===type)).join('')+'</select><input aria-label="Minuto" type=number min=1 max=90 required value="'+m+'"><select>'+pick20(all,k)+'</select><select><option value="">Asistente / entra</option>'+pick20(all,b)+'</select><button type=button>×</button>'
   line.lastChild.onclick=()=>line.remove();$('ev'+n).append(line)
  }
  $('add'+n).onclick=()=>add()
  for(const e of stored?.[n]?.events||[])add(e)
 })
 const submit=form.onsubmit
 form.onsubmit=e=>{
  e.preventDefault()
  try{
   const data=sets.map(({all},n)=>{
    const xi=Array.from(form.querySelectorAll('.sel'+n),el=>el.value===''?null:+el.value)
    const active=new Set(xi.filter(k=>k!==null)),used=new Set(active)
    if(active.size!==xi.filter(k=>k!==null).length)throw Error('Hay titulares repetidos.')
    const events=[...$('ev'+n).children].map(el=>{const [type,min,p,q]=el.children;return [type.value,+p.value,+min.value,q.value===''?null:+q.value]}).sort((a,b)=>a[2]-b[2])
    let subs=0;const yellow=new Set()
    for(const [type,k,m,b] of events){
     if(!active.has(k))throw Error('Revisá quién estaba en cancha en el minuto '+m)
     if(type==='sub'){
      if(++subs>7||b==null||used.has(b)||(P()[k].pos==='POR')!==(P()[b].pos==='POR'))throw Error('Sustitución inválida o límite de siete superado.')
      active.delete(k);active.add(b);used.add(b)
     }else if(b!=null&&(type!=='gol'||k===b||!active.has(b)))throw Error('Revisá el asistente.')
     if(type==='lesión'&&P()[k].pos==='POR')throw Error('Los arqueros no se lesionan.')
     if(type==='roja')active.delete(k)
     if(type==='amarilla'){if(yellow.has(k))active.delete(k);yellow.add(k)}
    }
    return {xi,events,fixed:$('fix'+n).checked,own:0}
   })
   for(const n of [0,1]){
    data[n].own=data[1-n].events.filter(e=>e[0]==='autogol').length
    if(data[n].own+data[n].events.filter(e=>['gol','penal'].includes(e[0])).length>+$('n'+n).value)throw Error('Los goles registrados superan el marcador.')
   }
   if($('pen')&&$('n0').value===$('n1').value&&!$('pen').value)return alert('Elegí el ganador por penales.')
   pro().details[key]=data
  }catch(err){return alert(err.message)}
  submit.call(form,e)
 }
}

function trainingCard(p){
 if(p.i<0)return '<p>Los jugadores libres pueden entrenar cuando los contrate un club.</p>'
 const q=trainingQuote(p)
 return '<div class="investment20"><small>ENTRENAMIENTO INDIVIDUAL · '+place20(p.i)+'</small>'+
  '<h3>Global '+number20(p.o)+(q.target<=p.cap?' → '+number20(q.target):'')+' · Potencial '+p.cap+'</h3>'+
  '<p>Saldo del club <b>'+cash20(C(p.i).cash)+'</b></p>'+
  (q.blocked?'<p>'+q.blocked+'.</p>':tag20('Entrenar +1 · '+cash20(q.price),'buyTraining('+p.k+')','go'))+
  '<details><summary>Tarifas por global alcanzado</summary><p>Hasta 69 · €250.000<br>70–79 · €500.000<br>80–89 · €750.000<br>90–99 · €1.000.000</p>Se aplica un punto completo de inmediato, sin superar el potencial. El costo se registra en Finanzas.</details></div>'
}
function buyTraining(k){
 const p=P()[k],q=trainingQuote(p)
 if(q.blocked)return alert(q.blocked)
 if(!confirm('¿Entrenar a '+playerName(k)+' de '+number20(p.o)+' a '+number20(q.target)+' por '+cash20(q.price)+'? '+nameOf(p.i)+' quedará con '+cash20(C(p.i).cash-q.price)+'.'))return
 if(!trainPlayer(k))return alert('No se pudo registrar el entrenamiento.')
 save();refreshed();profile20(k)
}
function setVenueMode(i,mode){
 C(i).venueMode=mode
 change20()
}
function orderExpansion(i,index){
 const plan=constructionPlans[index]
 if(!mayBuild(i,plan))return alert('Revisá el saldo, el aforo máximo y las obras en curso.')
 if(!confirm('¿Invertir '+cash20(plan.cost)+' en '+number20(plan.seats)+' localidades para '+nameOf(i)+'? Durante '+plan.days+' jornadas de Liga Universal el aforo bajará al 90 %. Saldo restante de '+cash20(C(i).cash-plan.cost)+'.'))return
 if(beginWork(i,index))change20()
}
function expansionCard(i){
 const c=C(i),work=c.work,cap=venue(i),automatic=managedVenue(i),last=c.homeCrowds||[]
 const status=work?'Obra en curso':cap>=maxVenue?'Aforo máximo alcanzado':'Ampliar estadio'
 let h='<div class="investment20"><div class="bar"><h3>'+status+'</h3><label>Gestión de obras <select onchange="setVenueMode('+i+',this.value)">'+op20('manual','Manual',!automatic)+op20('auto','Automática',automatic)+'</select></label></div>'
 if(work){
  const plan=constructionPlans[work.index]
  h+='<p>'+number20(openSeats(i))+' localidades disponibles durante las obras · '+number20(cap+plan.seats)+' al finalizar</p>'+
   '<progress aria-label="Avance de la obra" value="'+(plan.days-work.left)+'" max="'+plan.days+'"></progress>'+
   '<p>Quedan '+work.left+' de '+plan.days+' jornadas de Liga Universal. Ya se pagaron '+cash20(plan.cost)+'.</p>'
 }else if(cap<maxVenue){
  h+='<p>Una obra por vez · Aforo temporal del 90 % · Máximo de 120.000</p><div class="plans20">'+constructionPlans.map((plan,index)=>{
   const disabled=!mayBuild(i,plan)
   return '<button '+(disabled?'disabled':'onclick="orderExpansion('+i+','+index+')"')+'><strong>+'+number20(plan.seats)+'</strong><small>'+plan.days+' jornadas</small><b>'+cash20(plan.cost)+'</b><small>'+(cap+plan.seats>maxVenue?'Excede 120.000':disabled?'Falta saldo':'Iniciar obra')+'</small></button>'
  }).join('')+'</div>'
 }
 if(automatic)h+='<p>La gestión automática necesita al menos 85 % de ocupación media en las últimas cinco localías de liga. Conserva el 75 % del saldo y al menos diez partidos de mantenimiento. Promedio actual · '+(last.length?number20(dec(avg(last)))+' %':'Sin datos')+' ('+last.length+'/5).</p>'
 return h+'</div>'
}

const edition20=y=>y===26?'FC 26':'FIFA 19'
const venueName20=i=>esc(venueData(i)[1].replace(/^_/,''))
function venueSource20(i){
 const [capacity,name,y]=venueData(i)
 return edition20(y)+(name.startsWith('_')?' · Estadio genérico del juego':'')+(capacity!==venue(i)?' · Aforo de la partida':'')
}
function coach20(i){
 const [,,,coach,year]=venueData(i)
 return coach?esc(coach)+' <small>· '+edition20(year)+'</small>':'Sin dato en las bases'
}
function clubData20(i){
 return '<p>DT · '+coach20(i)+'</p><p>'+venueName20(i)+' · '+number20(venue(i))+' localidades<br><small>'+venueSource20(i)+'</small></p>'
}
function byTournament20(p){
 const rows=Object.entries(tournamentNames20).map(([t,name])=>{
  const r=splitLine20(p,t,0)
  return r?.apps?row20(name,r.apps,r.min,r.g,r.a,p.pos==='POR'?r.cs:'—',r.y,r.r,average20(r)):''
 }).join('')
 return (rows?table('Competición|PJ|Min|Goles|Asist.|Valla invicta|TA|TR|Nota',rows)+coverage20():'<p>Sin partidos disputados.</p>')
}
