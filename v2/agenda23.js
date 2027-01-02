// Vista común para las cinco competiciones y los descansos.
pages[35]='Copa Alternativa Universal'
let agendaDay23=0,agendaFilter23='*',agendaQuery23='',subscription23=null,noticeQuery23=''
function navigation23(nav){
 const active=!!(yr()||state.setup23),name=active?'Calendario y Partidos':'Partidos'
 if(nav.active23===active&&nav.mod24===!!pro()?.v24&&nav.innerHTML)return;nav.active23=active;nav.mod24=!!pro()?.v24
 pages[0]=name
 pages[30]=pro()?.v24?'Dirección del club':'Informes técnicos'
 pages[39]='Premios individuales'
 menuGroups[5][1]=pro()?.v26?[10,5,8,39]:[10,5,8]
 pages[38]='Finanzas globales'
 menuGroups[2][1]=pro()?.v24?[27,29,31,38,33,34,26,30,28,32]:[26,27,33,34,28,29,30,31,32]
 if(pro()?.v26)menuGroups[2][1].push(41,42)
 menuGroups[0][1]=active?[18,0,20,23,4]:[18,0,20,23,1,19,9,4]
 menuGroups[1][1]=active?[1,3,21,35,22]:[21,3,22]
 if(pro()?.v24){menuGroups[0][1].splice(1,0,37);menuGroups[1][1].push(36)}
 nav.innerHTML=''
}
const dateLabel23=n=>date22(n)+' · '+dayName23(n)
function saveFav23(){
 const data=JSON.stringify({format:'LUF-PREFERENCIAS-2',fifa:state.fav.map(i=>teams[i][3]),misClubes:(pro().mis24||[]).map(i=>teams[i][3])})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}))
 a.download='LUF-favoritos-y-mis-clubes.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
async function importFav23(input){
 try{
  const obj=JSON.parse(await input.files[0].text())
  const {fav:stars,mine}=decodeClubPrefs28(obj)
  if(!confirm('¿Restaurar '+stars.length+' favoritos'+(mine===null?' (Mis clubes no cambia)':' y '+mine.length+' clubes administrados')+'? La inscripción en curso se conserva.'))return
  state.fav=stars;if(mine!==null)pro().mis24=mine;chosen23=null;change20()
 }catch{alert('Lista inválida. Elegí un JSON de favoritos o un backup de LUF.')}
 finally{input.value=''}
}
function decodeClubPrefs28(obj){
 const modern=obj.format==='LUF-PREFERENCIAS-2',old=obj.format==='LUF-FAVORITOS-1'
 const byId=a=>Array.isArray(a)?a.map(id=>fifaIndex.get(String(id))):null
 const stars=modern||old?byId(obj.fifa):obj.fav
 const mine=modern?byId(obj.misClubes):obj.pro?.mis24??null
 const valid=a=>Array.isArray(a)&&a.every(i=>ids.includes(i))&&new Set(a).size===a.length
 if(!valid(stars)||modern&&mine===null||mine!==null&&!valid(mine))throw Error('Preferencias inválidas')
 return {fav:stars.slice(),mine:mine===null?null:mine.slice()}
}
function prefs23(){
 return '<article class="prefs23"><h2>Preferencias y partida nueva</h2><p>'+state.fav.length+' favoritos personales · '+(pro().mis24||[]).length+' Mis clubes. Ambas listas son independientes.</p><div class="bar">'+tag20('Exportar favoritos y Mis clubes','saveFav23()','go')+'<label>Importar preferencias o backup <input type="file" accept=".json" onchange="importFav23(this)"></label></div><p>Descargá tus preferencias y una copia completa antes de reiniciar. Se conservan automáticamente favoritos, Mis clubes, escudos, colores, rivalidades y seguimiento de noticias. Se restablecen planteles, saldos, competiciones e historial.</p>'+tag20('Reiniciar conservando favoritos y Mis clubes','restart23()')+'</article>'
}
async function restart23(){
 if(working23||stale||!storageReady)return
 if(!confirm('¿Descargar una copia completa antes de reiniciar? Se conservarán '+state.fav.length+' favoritos y '+(pro().mis24||[]).length+' Mis clubes.'))return
 backup()
 if(!confirm('Comprobá que se descargó el JSON. ¿Reiniciar resultados, planteles y economía en Temporada 1 ahora? Cancelar conserva todo.'))return
 working23=true
 const prev=state
 try{
  await writeQueue
  if(stale)throw Error()
  const fresh={version:7,seed:Date.now()>>>0,fav:[],days:[],scores:{},setup23:true}
  state=fresh;migrate20(prev);resetView23();init();resetFavCup();initializePro();pro().mis24=(prev.pro.mis24||[]).slice()
  for(const i of ids)for(const k of ['auto','accept','venueMode','principal','venueName','coachName']){
   const v=prev.pro.clubs[i][k];if(v!=null)C(i)[k]=v
  }
  for(const i of ids)if(C(i).coachName)bench22().alias[C(i).dt.k]=C(i).coachName
  if(typeof ensureRivals211==='function'){state.rivalRegistry211=nextRivals211(prev.rivalRegistry211);ensureRivals211()}
  refreshRivals()
  if(state.fav.join()!==prev.fav.join()||pro().mis24.join()!==(prev.pro.mis24||[]).join()||!await save())throw Error()
  subscription23=null;agendaDay23=0;comparison21=[null,null];tradePlayer27=null;go(18)
 }catch{restore(prev);render();alert('No se completó el reinicio. Conservá la copia anterior.')}
 finally{working23=false}
}
function pickerRows23(list,selected,method){
 return list.sort((a,b)=>nameOf(a).localeCompare(nameOf(b),'es')).map(i=>'<label><input type="checkbox" value="'+i+'" '+(selected.has(i)?'checked':'')+' onchange="'+method+'(this)">'+esc(nameOf(i))+'</label>').join('')
}
function enrollPanel23(){
 if(!chosen23)chosen23=new Set(state.fav.slice(0,200))
 chosen23=new Set([...chosen23].filter(fav))
 return '<section class="pitch"><small>TEMPORADA '+season()+' · INSCRIPCIÓN</small><h2>Organizá los 365 días</h2><p>Elegí entre 16 y 200 favoritos. Los demás clubes ingresan automáticamente en la Copa Alternativa. La selección se mantiene toda la temporada.</p><div class="bar">'+tag20('Elegir clubes ★','go(17)')+tag20('Importar favoritos','go(16)')+'</div></section>'+
 '<article><div class="bar"><b id="count23">'+chosen23.size+' / 200</b>'+tag20('Hasta 200','chosen23=new Set(state.fav.slice(0,200));render()')+tag20('Limpiar','chosen23.clear();render()')+'<input type="search" placeholder="Buscar club" oninput="filterPicker23(this)"></div><div class="picker23">'+pickerRows23(state.fav.slice(),chosen23,'pickEntry23')+'</div><div class="bar">'+tag20('Sortear y comenzar','start23(false)','go')+tag20('Jugar sin Favoritos','start23(true)')+'</div></article>'
}
function filterPicker23(input){
 for(const row of input.closest('article').querySelectorAll('.picker23 label'))row.hidden=!fold(row.textContent).includes(fold(input.value))
}
function pickEntry23(el){
 if(el.checked&&chosen23.size>=200){el.checked=false;return alert('Máximo de 200 inscritos. Tu lista personal no tiene ese límite.')}
 if(el.checked)chosen23.add(+el.value);else chosen23.delete(+el.value)
 $('count23').textContent=chosen23.size+' / 200'
}
function start23(skip){
 const a=skip?[]:[...chosen23]
 if(!skip&&a.length<16)return alert('Se requieren al menos 16 inscritos.')
 if(!confirm('¿Confirmar '+a.length+' en Favoritos y '+(651-a.length)+' en Alternativa para toda la temporada?'))return
 enroll23(a);agendaDay23=0;agendaFilter23='*';agendaQuery23='';save();go(0)
}
function watches23(){
 return '<details class="notice23" ontoggle="if(this.open)loadNews23()"><summary>Configurar noticias · '+(state.watch||state.fav).length+' clubes</summary><article><p>Elegí qué resultados recibir. Los resúmenes de competición quedan disponibles.</p><div class="bar">'+tag20('Mis favoritos','setNews23(state.fav)')+tag20('Todos','setNews23(ids)')+tag20('Ninguno','setNews23([])')+'<input type="search" placeholder="Buscar club" oninput="filterPicker23(this)"></div><div class="picker23" id="newsPick23"></div>'+tag20('Guardar selección','state.watch=[...subscription23];change20()','go')+' <span id="newsCount23"></span></article></details>'
}
function loadNews23(){setNews23(state.watch||state.fav)}
function setNews23(list){
 subscription23=new Set(list)
 $('newsPick23').innerHTML=pickerRows23(ids.slice(),subscription23,'pickNews23')
 $('newsCount23').textContent=subscription23.size+' seleccionados'
 filterPicker23($('newsPick23').closest('article').querySelector('input[type=search]'))
}
function pickNews23(el){
 if(el.checked)subscription23.add(+el.value);else subscription23.delete(+el.value)
 $('newsCount23').textContent=subscription23.size+' seleccionados'
}
function home23(){
 const h=yr()
 return '<section class="pitch"><small>CALENDARIO · DÍA '+h.day+' DE 365</small><h2>'+dateLabel23(h.day)+'</h2><progress max="365" value="'+h.day+'"></progress><div class="bar">'+tag20('Calendario y Partidos','go(0)','go')+tag20('Ver pendientes','go(23)')+'</div></section>'+
 summaryCards([['Liga Universal',pro().j+' / 102'],['Inscritos en Favoritos',state.tour?.groups.flat().length||0],['Copa Alternativa',alt23.groups.flat().length]])+
 '<h2>Próximas fechas</h2><div class="homeDates29">'+plan23.slice(h.day+1,h.day+7).map((_,i)=>tag20(dateLabel23(h.day+1+i),'go(0);browse23('+(h.day+1+i)+')','plain29')).join(' ')+'</div>'+
 (pro().v26?mineAlerts28():'')+'<h2>Últimos resultados de tus clubes</h2>'+newsUI(10)
}
function browse23(n){
 if(!yr()||n<0||n>365)return
 agendaDay23=n===yr().day?0:n;render()
}
function findSlot23(kind,d){
 return plan23.findIndex((_,n)=>n&&fixtures23(n).some(a=>a.kind===kind&&a.d===d))
}
function agenda23(){
 if(!yr())return enrollPanel23()
 const h=yr(),day=agendaDay23||h.day,sport=plan23[h.day].kind==="N"||fixtures23(h.day).length||reservations23(h.day).length
 const steps=['Preparación de la fecha',sport?'Simulación':'Procesar descanso','Cierre de la fecha',h.day===365?'Renovar temporada':'Avanzar al próximo día']
 const phase='<div class="calendarPhase292" aria-label="Instancias del día">'+['Preparación',sport?'Simulación':'Descanso','Cierre',h.day===365?'Renovación':'Avance'].map((label,n)=>'<span class="'+(n<h.phase?'done292':n===h.phase?'current292':'')+'" '+(n===h.phase?'aria-current="step"':'')+'>'+ (n<h.phase?'✓ ':'')+label+'</span>').join('')+'</div>'
 return '<div class="advance23"><div><small>DÍA '+h.day+' / 365 · '+date22(h.day)+'</small><b>'+dayName23(h.day)+'</b></div>'+
 (day===h.day?'<button class="go" id="advance23" onclick="advance23()">'+steps[h.phase]+' →</button>':tag20('Volver al día actual','browse23(0)','go'))+'</div>'+(day===h.day?phase:'')+
 '<div class="bar calendarFilters292"><button aria-label="Día anterior" '+(day<=1?'disabled':'')+' onclick="browse23('+(day-1)+')">←</button><select aria-label="Fecha del calendario" id="agendaDay23" onchange="browse23(+this.value)">'+plan23.slice(1).map((_,k)=>op20(k+1,dateLabel23(k+1)+(k+1===h.day?' · Hoy':''),k+1===day)).join('')+'</select><button aria-label="Día siguiente" '+(day>=365?'disabled':'')+' onclick="browse23('+(day+1)+')">→</button>'+
 (plan23[day].kind==='N'?'':'<select data-club-picker="agenda" aria-label="Filtro de equipos" onchange="agendaFilter23=this.value;filterGames23()">'+[['*','Todos los clubes'],['fav','Mis favoritos'],['both','Entre favoritos'],['res','Reservados'],...Array.from({length:13},(_,i)=>[String(i+1),'División '+(i+1)]),...state.fav.map(i=>['t'+i,nameOf(i)])].map(([id,s])=>op20(id,s,id===agendaFilter23)).join('')+'</select>')+
 '<input type="search" aria-label="Buscar club o rival" placeholder="Buscar club o selección" value="'+esc(agendaQuery23)+'" oninput="agendaQuery23=this.value;filterGames23()"></div><div id="games23">'+today23(day)+'</div>'
}
function filterGames23(){$('games23').innerHTML=today23(agendaDay23||yr().day)}
function include23(x,y,res){
 const f=agendaFilter23,q=fold(agendaQuery23)
 if(q&&!matchesName20(x,y,q))return false
 return f==='*'||f==='res'&&res||f==='fav'&&(fav(x)||fav(y))||f==='both'&&fav(x)&&fav(y)||f==='t'+x||f==='t'+y||+f===div(x)||+f===div(y)
}
function today23(day=yr().day){
 if(plan23[day].kind==="N")return partidosN24(day)
 const h=yr(),today=day===h.day&&h.phase!==3,past=day<h.day||day===h.day&&!today
 const parts=fixtures23(day)
 let html=''
 if(!parts.length){
  const due=reservations23(day)
  if(past){
   const reports=allReports.filter((a,k)=>pro().dates22[k]===day)
   if(reports.length)return reports.map(a=>'<article>'+esc(a.label)+' · '+a.rows.map(bulletin).join('')+'</article>').join('')
  }
  if(!due.length)return '<article><h2>'+dateLabel23(day)+'</h2>Recuperación física y de lesiones. '+(pro().v26?'Cada avance permite responder negociaciones si el mercado está abierto.':'Un momento de negociación si hay mercado.')+'</article>'
  return '<h2>Aplazados · '+date22(day)+'</h2>'+table('Origen|Local|Resultado|Visitante',due.map(([id,r])=>{
   const [kind,d]=id.split('-'),s=h.late[id]
   return row20(label13(kind,+d),club(r.x),today?tag20(s?s[0]+' – '+s[1]:'Cargar','lateForm23(&quot;'+id+'&quot;)'):'Programado',club(r.y))
  }).join(''))
 }
 for(const {kind,d} of parts){
  const league=kind==='L',auto=kind==='A',c=kind==='F'?cupFav:alt23
  html+='<h2>'+label13(kind,d)+'</h2>'
  if(league&&dates[d].c>=0&&d>state.days.length){html+='<p>Se sorteará al completar la fecha anterior.</p>';continue}
  const a=games23(kind,d)
  if(!a){html+='<p>Cruces por definir al completar la fase anterior.</p>';continue}
  const scores=past?(league?pastScores(d):kind==='C'?state.crown.days[d][1]:auto?h.alt.results[d]:state.tour.days[d][1]):!today?{}:league?state.scores:kind==='C'?state.crown?.scores||{}:auto?h.alt.scores||{}:state.tour.scores
  const rows=a.map(([x,y,g],k)=>{
   const id=kind+'-'+d+'-'+k,held=h.res[id],r=scores[k]??(past&&!league&&!auto?(kind==='C'?crown:c).events[d]?.find(e=>e.k===k)?.r:null)
   if(!include23(x,y,!!held))return ''
   const score=r?r[0]+' – '+r[1]:held?'Reservado':today&&!auto?'Cargar':'—'
   const btn=today&&!auto?tag20(score,(league?'edit':kind==='C'?'editCrown':'tfEdit')+'('+k+')','edit'):score
   const canHold=!auto&&!past&&!r?.[2]
   return row20(g==null?div(x)+'ª':String.fromCharCode(65+g),star(x)+club(x),btn+(r?.[3]!=null?'<br>Pen. '+nameOf(r[3]):''),club(y)+star(y),
    (r?r[2]?'FIFA':'Simulado':auto?'Automático':held?'Aplazado · '+date22(held.when):'')+
    (canHold?' '+tag20(held?'Quitar reserva':'Reservar','hold23(&quot;'+kind+'&quot;,'+d+','+k+')','book'):''))
  }).join('')
  html+=table('D / G|Local|Resultado|Visitante|Estado',rows)
 }
 return html
}
function pending23(){
 const list=Object.entries(yr().res).sort((a,b)=>a[1].when-b[1].when)
 return '<h2>Reservas y aplazados</h2><p>Hasta tres por club. Los partidos se juegan desde el calendario en la fecha asignada.</p>'+table('Partido|Local|Visitante|Recuperación',list.map(([id,{x,y,when}])=>{
  const [kind,d]=id.split('-')
  return row20(label13(kind,+d),club(x),club(y),tag20(date22(when),'go(0);browse23('+when+')'))
 }).join(''))
}
function lateForm23(id){
 const h=yr(),{x,y,when}=h.res[id],p=pending13.find(a=>a.id===id),r=h.late[id]||['','']
 if(!p||h.day!==when||h.phase===3)return
 const ko=out23(p.kind,p.d)>=0
 box.innerHTML='<form id="form"><h2>'+label13(p.kind,p.d)+'</h2>'+[x,y].map((i,n)=>'<label>'+esc(nameOf(i))+'<input required type=number min=0 max=999 id="n'+n+'" value="'+r[n]+'"></label>').join('')+(ko?'<select id="pen"><option value="">Si empatan, ganador por penales</option>'+[x,y].map(i=>op20(i,nameOf(i),r[3]===i)).join('')+'</select>':'')+'<button class="go">Guardar resultado</button>'+tag20('Cancelar','box.close()').replace('<button','<button type="button"')+'</form>'
 $('form').onsubmit=e=>{
  e.preventDefault()
  const a=+$('n0').value,b=+$('n1').value
  if(ko&&a===b&&!$('pen').value)return alert('Elegí quién avanzó por penales.')
  h.late[id]=[a,b,1,ko&&a===b?+$('pen').value:null]
  box.close();change20()
 }
 detailsFor(id,x,y);box.showModal()
}
async function advance23(){
 if(working23||stale||!storageReady)return
 working23=true
 const b=$('advance23');if(b)b.disabled=true
 try{
  if(yr().phase===2&&!confirm('¿Cerrar el '+date22(yr().day)+' y confirmar los cambios?'))return
  const next=yr().phase===3&&yr().day===365
  if(!step23())return
  if(!next){
   agendaDay23=0;render()
   if(!await save())alert('No se confirmó el guardado. Revisá el aviso antes de seguir.')
  }
 }catch(error){
  console.error(error)
  const saved=await readLarge()
  if(saved)restore(saved)
  render();alert('No se pudo completar la fecha. Se volvió al último guardado. '+error.message)
 }finally{working23=false;if(b)b.disabled=false}
}
function champTable23(){
 const c=champions()
 if(!c)return '<article>Las 13 fechas de Campeones son descansos en la Temporada 1.</article>'
 return '<article>'+c.events.length+' de 13 jornadas · '+(c.events.length===13&&!countC()?'Campeón · '+club(champOrder()[0]):'Una rueda entre los campeones de la temporada anterior')+'</article>'+table('#|Club|PJ|G|E|P|GF|GC|Pts',champOrder().map((i,n)=>{
  const s=c.table[i];return row20(n+1,club(i),s.g,s.w+s.b,s.e,s.h+s.l,s.f,s.a,s.p)
 }).join(''))
}
function knockView23(c){
 return c.games.slice(c.length).map((row,n)=>'<details><summary>'+['Octavos','Cuartos','Semifinal','Final'][n]+'</summary>'+table('Club|Marcador|Club',row.map(([x,y],k)=>{
  const r=c.events[c.length+n]?.find(e=>e.k===k)?.r
  return row20(club(x),r?r[0]+' – '+r[1]+(r[3]!=null?' · Pen. '+esc(nameOf(r[3])):''):'Programado',club(y))
 }).join(''))+'</details>').join('')
}
function favTable23(){
 if(!state.tour)return '<article>No se inscribieron favoritos esta temporada. Los clubes juegan la Copa Alternativa.</article>'
 const groups=state.tour.groups
 return '<article>'+groups.flat().length+' participantes · '+groups.length+' grupo(s) · Avanzan '+16/groups.length+' por grupo. '+(cupFav.winner!=null?'Campeón · '+club(cupFav.winner):'')+'</article>'+knockView23(cupFav)+groups.map((_,g)=>tfTable(g)).join('')
}
function altTable23(){
 if(!yr())return '<article>La Copa Alternativa se sortea al confirmar las inscripciones del calendario anual.</article>'
 const c=alt23,qualified=qualifiers23()
 return '<article>'+c.groups.flat().length+' clubes · '+c.groups.length+' grupos por bombos de global · Resultados automáticos. Avanzan los primeros y los '+(16-c.groups.length)+' mejores segundos por puntos por partido. '+(c.winner!=null?'Campeón · '+club(c.winner):'')+'</article>'+knockView23(c)+c.groups.map((g,n)=>'<details><summary>Grupo '+String.fromCharCode(65+n)+' · '+g.length+' clubes</summary>'+table('#|Club|PJ|G|E|P|DG|Pts|Pts/PJ',orderAlt23(n).map((i,k)=>{
  const s=c.table[i]
  return row20(k+1,(s.g&&qualified.includes(i)?'<b class="up">● </b>':'')+club(i),s.g,s.w+s.b,s.e,s.l+s.h,s.f-s.a,s.p,s.g?(s.p/s.g).toFixed(2):'—')
 }).join(''))+'</details>').join('')
}
function rules23(){
 return '<details><summary>Reglas del calendario anual</summary><p>El global permanente determina las sorpresas. La fuerza simulada incluye al entrenador según la diferencia con su propio club. Desde 2, 5 y 10 puntos aporta ±0,25, ±0,50 y ±1 respectivamente.</p>'+
 table('Diferencia|Gana el débil · global débil / fuerte|Ánimo débil / fuerte|Empate · global débil / fuerte|Ánimo débil / fuerte',
 [['Menos de 4','0 / 0','+5 / −5','0 / 0','0 / 0'],['4 a 7,99','+0,50 / −0,25','+10 / −8','+0,10 / −0,05','+3 / −2'],['8 a 11,99','+1 / −0,50','+18 / −15','+0,25 / −0,10','+6 / −4'],['Desde 12','+2 / −1','+30 / −25','+0,50 / −0,25','+10 / −7']].map(a=>row20(...a)).join(''))+
 '<h3>Ánimo del débil al perder</h3>'+table('Margen|20,01 a 30|Más de 30',[['1 o 2','+5','+10'],['3 sin marcar','−5','0'],['3 marcando','+5','+10'],['4 sin marcar','−10','−5'],['4 marcando','0','0'],['Desde 5','Normal','Normal']].map(a=>row20(...a)).join(''))+
 '<p>Si pierde por uno o dos ante más de 20 puntos de desventaja se reconoce la defensa al recibir hasta dos y el ataque al marcar. Mínimo 45 minutos con nota 6,5. Hasta 0,10 por partido y 1 por mercado. MC suma 0,06 en defensa y 0,04 en ataque.</p><p>Las lesiones se recuperan cada día. Las sanciones se cumplen al jugar en el mismo torneo. Los descansos permiten recuperar partidos y procesar una negociación. Solo las jornadas de Liga mueven el mercado.</p></details>'
}
function next23(list){
 const pending=new Set(list),map=new Map(),h=yr()
 const take=(day,label,x,y,neutral=false)=>{
  if(pending.delete(x))map.set(x,{day,label,rival:y,local:true,neutral})
  if(pending.delete(y))map.set(y,{day,label,rival:x,local:false,neutral})
 }
 for(let day=h.day+Number(h.phase===3);day<=365&&pending.size;day++){
  for(const [,r] of reservations23(day))take(day,'Aplazado',r.x,r.y)
  for(const {kind,d} of fixtures23(day)){
   if(kind==='L'&&dates[d].c>=0&&d>state.days.length)continue
   const matches=games23(kind,d)||[]
   matches.forEach(([x,y],k)=>{
    if(!h.res[kind+'-'+d+'-'+k])take(day,label13(kind,d),x,y,out23(kind,d)===9)
   })
  }
 }
 return map
}
function upcoming23(i,m){
 return '<div><small>'+date22(m.day)+' · '+m.label+' · '+(m.neutral?'Neutral':m.local?'Local':'Visitante')+'</small><br>'+club(m.rival)+'</div>'+tag20('Ver →','agendaFilter23=&quot;t'+i+'&quot;;agendaQuery23=&quot;&quot;;go(0);browse23('+m.day+')','book')
}
