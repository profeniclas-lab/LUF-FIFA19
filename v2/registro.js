// El archivo del club sobrevive al cambio de temporada. Las noticias se
// reconstruyen con las selecciones guardadas, nunca simulando otra vez.
function principalRival(i){
 if(Number.isInteger(C(i).principal))return C(i).principal
 const rivals=(typeof rivalKeys211==='function'?rivalKeys211():Object.keys({...classicNames,...state.rivals})).map(s=>s.split('-').map(Number))
  .filter(pair=>pair.includes(i)).map(pair=>pair.find(v=>v!==i))
 const score=j=>level(i,j,state.days.length)
 return rivals.filter(score).sort((x,y)=>score(y)-score(x)||series[y][0][0]-series[x][0][0]||catalogo[x][4]-catalogo[y][4])[0]??-1
}
function resetRecord(){
 const top=group(1).sort((x,y)=>series[y][0][0]-series[x][0][0]||catalogo[x][4]-catalogo[y][4]).slice(0,15)
 pro().record={top,days:{},open:{},runs:{},leaders:{},first:{}}
 refreshRivals()
}
function refreshRivals(){
 for(const i of ids)C(i).archRival=principalRival(i)
}
function sheetLabel(key){
 const [kind,d]=key.split('-')
 return (kind==='L'&&dates[+d].c<0?'Liga · ':'')+label13(kind,+d)
}
function registerSide(i,j,key,side,r,rows){
 const c=C(i),flag=Number(pro().record.top.includes(j))+2*Number(c.archRival===j)
 // Compactar el detalle de minutos, notas y acontecimientos en el guardado.
 const packed=rows.map(line=>line.join(',')).join('|')
 c.recent.unshift([season(),key,sheetLabel(key),side,j,r[side],r[1-side],r[3]??null,flag,packed])
 if(c.recent.length>20){
  const old=c.recent.pop()
  if(old[8])c.historic.unshift(old)
 }
}
function upgradeRecord(){
 const u=pro()
 for(const c of u.clubs){
  c.recent??=[];c.historic??=[];c.targets??=[]
  if(!Array.isArray(c.recent)||!Array.isArray(c.historic)||c.recent.length>20||
     !Array.isArray(c.targets)||c.targets.some(k=>!Number.isInteger(k)||!P()[k])||
     [c.coachName,c.venueName].some(v=>v!=null&&(typeof v!=='string'||v.length>90))||
     c.principal!=null&&!ids.includes(c.principal))throw Error('Ficha del club inválida')
  for(const a of [...c.recent,...c.historic]){
   if(!Array.isArray(a)||a.length!==10||![0,3,4,5,6,8].every(k=>Number.isSafeInteger(a[k]))||
      !teams[a[4]]||a[7]!=null&&!teams[a[7]]||typeof a[2]!=='string'||typeof a[9]!=='string'||!/^[0-9.,|]+$/.test(a[9]))throw Error('Acta inválida')
  }
 }
 u.early??=[]
 if(!Array.isArray(u.early))throw Error('Propuestas anticipadas inválidas')
 for(const o of [...u.early,...u.offers]){
  if(!u.clubs[o.to]||o.from!==-1&&!u.clubs[o.from]||!P()[o.k]||o.swap!=null&&!P()[o.swap]||
     !Number.isSafeInteger(o.cost)||!['Pendiente','Aceptada','Rechazada','Vencida'].includes(o.status))throw Error('Propuesta inválida')
  if(o.carry27!==undefined){
   const terms=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isSafeInteger)&&a[0]>=1&&a[0]<=3&&a[1]>=0&&a[1]<=3&&a[2]>=1
   if(o.carry27!==true||o.swap==null||o.from<0||!terms(o.terms27)||!terms(o.otherTerms27)||o.years22!==o.terms27[0]||
      o.bonus!==0||o.otherBonus!==0||o.contract22!==0||o.otherContract22!==0||!Number.isSafeInteger(o.reference)||!Number.isSafeInteger(o.otherReference))throw Error('Intercambio con contrato vigente inválido')
  }else if(o.bonus!=null){
   const rate=o.swap!=null?20:o.from<0?20:15
   const lo=Math.round(o.reference*rate/100),hi=Math.round(o.reference*rate*(o.swap!=null?1:2)/100)
   if(!Number.isSafeInteger(o.reference)||!Number.isSafeInteger(o.bonus)||o.bonus<lo||o.bonus>hi||
    o.swap!=null&&(!Number.isSafeInteger(o.otherReference)||o.otherBonus!==Math.round(o.otherReference*20/100)))throw Error('Prima inválida')
  }
 }
 if(u.record){
  const h=u.record
  if(!Array.isArray(h.top)||h.top.length!==15||new Set(h.top).size!==15||h.top.some(i=>!ids.includes(i)||div(i)!==1)||
   !h.days||!h.runs||!h.open||!h.first||!h.leaders)throw Error('Historial incompleto')
  const checkPage=page=>{
   if(!Array.isArray(page.rows)||page.rows.some(a=>!Array.isArray(a)||a.length!==15||!a.every(Number.isFinite)||!P()[a[0]]||!teams[a[1]]||!teams[a[9]])||
     !Array.isArray(page.xi)||page.xi.length!==11||!Array.isArray(page.picks)||page.picks.length!==10||
     page.picks.some(a=>!Array.isArray(a)||a.length>3||a.some(k=>!page.rows[k]))||page.xi.some(n=>n!==-1&&!page.rows[n]))throw Error('Selección inválida')
  }
  for(const page of Object.values(h.days)){
   checkPage(page)
   for(const g of page.groups||[])checkPage(g)
  }
  return
 }
 resetRecord()
 // Importar las actas que sí existen en el formato 2.0.2.
 for(const [key,n,i,rows] of [...u.logs].reverse()){
  const [kind,day,slot]=key.split('-')
  const e=kind==='L'?events[+day]?.find(x=>x.k===+slot):kind==='C'?crown?.events[+day]?.find(x=>x.k===+slot):
   log13.findLast(x=>x.label===sheetLabel(key)&&x.k===+slot&&x[n?'y':'x']===i)
  if(e)registerSide(i,e[n?'x':'y'],key,n,e.r,rows)
 }
 u.logs=[]
 for(const p of P())for(const [group,s] of Object.entries(p.splits)){
  if(s[2])updateLeader(group,p.k,s[2])
 }
}
function updateLeader(group,k,total){
 const leaders=pro().record.leaders,leadersNow=leaders[group]??=[0,[]]
 if(total>leadersNow[0])leaders[group]=[total,[k]]
 else if(total===leadersNow[0]&&!leadersNow[1].includes(k))leadersNow[1].push(k)
}
const eventScope=(t,i)=>t==='L'?'L'+div(i):t
const dayKey=(t,d,i)=>eventScope(t,i)+'-'+d
function beginSelections(t,d,games,scores){
 const batches=new Map(),record=pro().record
 games.forEach(([x,y],k)=>{
  const match=(t==='K'?'L':t)+'-'+d+'-'+k
  if(lateKey&&lateKey!==match)return
  const code=dayKey(t,d,x),scope=eventScope(t,x)
  if(!batches.has(code)){
   const batch=record.open[code]||{players:[],waiting:0,before:record.leaders[scope]?.[1].slice()||[],legacy:!!lateKey}
   batches.set(code,batch)
  }
  const batch=batches.get(code)
  if(!scores[k])batch.waiting++
  else if(lateKey)batch.waiting=Math.max(0,batch.waiting-1)
 })
 return batches
}
function recordPerformance(batch,t,i,j,rows,against,diff){
 const h=pro().record,group=eventScope(t,i)
 const runs=h.runs[group]??={},first=h.first[group]??={}
 for(const [k,min,mark,g,a,y,r,hurt,slot] of rows){
  const p=P()[k],clean=slot===0&&min>=60&&against===0
  const streak=g||clean?(runs[k]||[0,0]):[0,0]
  streak[0]=g?streak[0]+1:0;streak[1]=clean?streak[1]+1:0
  if(g||clean)runs[k]=streak
  else delete runs[k]
  const hat=g>=3&&!first[k]
  if(hat)first[k]=1
  if(g)updateLeader(group,k,p.splits[group][2])
  // Jugador, club, rol, nota, minutos, G, A, portería a cero, ventaja rival,
  // rival, global propio, baja de favorito, primer triplete y rachas.
  batch.players.push([k,i,slot,mark,min,g,a,+clean,dec(diff),j,p.o,fav(i)?hurt:0,+hat,streak[0],streak[1]])
 }
}
const bestGrade=(a,b)=>b[3]-a[3]||b[5]+b[6]-a[5]-a[6]||b[4]-a[4]||a[0]-b[0]
function selectIndividuals(rows,leaders){
 const ranked=rows.slice().sort(bestGrade)
 const top=(filter,by)=>ranked.filter(filter).sort(by?(a,b)=>by(b)-by(a)||bestGrade(a,b):bestGrade).slice(0,3)
 const picks=[
  top(v=>v[4]>=45),top(v=>v[5]>0,v=>v[5]),top(v=>v[6]>0,v=>v[6]),
  top(v=>v[7]),top(v=>v[3]>=7.5&&v[8]>=4,v=>v[3]+v[8]/20-v[10]/50),
  top(v=>v[12],v=>v[5]),top(v=>v[13]&&v[13]%5===0,v=>v[13]),
  top(v=>v[14]&&v[14]%5===0,v=>v[14]),top(v=>v[11]>=5,v=>v[11]),top(v=>leaders.includes(v[0])&&v[5]>0)
 ]
 const chosen=new Set()
 const eleven=positions.map(pos=>{
  const matches=v=>!chosen.has(v[0])&&positions[v[2]]===pos
  const best=ranked.find(v=>matches(v)&&v[4]>=45)||ranked.find(matches)
  if(best)chosen.add(best[0])
  return best||null
 })
 // Referenciar una sola fila por jugador en vez de repetirla en cada categoría.
 const selected=[...new Set([...eleven.filter(Boolean),...picks.flat()])]
 const index=v=>v?selected.indexOf(v):-1
 return {rows:selected,picks:picks.map(a=>a.map(index)),xi:eleven.map(index)}
}
function finishSelections(batches,t,d){
 const h=pro().record
 for(const [code,batch] of batches){
  const scope=code.split('-')[0]
  const leads=h.leaders[scope]||[0,[]]
  const newLeaders=leads[1].filter(k=>!batch.before.includes(k))
  const selection=selectIndividuals(batch.players,newLeaders)
  selection.goals=leads[0]
  if(t==='F'&&cupFav&&d<cupFav.length&&state.tour){
   selection.groups=state.tour.groups.map(g=>selectIndividuals(batch.players.filter(v=>g.includes(v[1])),newLeaders))
  }
  h.days[code]=selection
  if(batch.waiting){h.open[code]=batch;selection.waiting=batch.waiting;continue}
  delete h.open[code]
  if(batch.legacy){selection.partial=true;continue}
  for(const idx of selection.xi)if(idx>=0){
   const [k,team]=selection.rows[idx],p=P()[k]
   p.ideal=(p.ideal||0)+1
   p.idealWindow=(p.idealWindow||0)+1
   ;(p.honours??=[]).push([season(),code,team])
  }
 }
}

function editClubLink(i,editable=true){
 const r=C(i).archRival
 return '<p>Rival principal · '+(r>=0?place20(r):'Sin elegir')+'</p>'+ (editable?tag20('Editar estadio y rival','editIdentity('+i+')','clubReturn20'):'')
}
function editIdentity(i){
 const c=C(i),[capacity,name,year,coach]=venueData(i)
 const options=ids.filter(j=>j!==i).sort((a,b)=>level(i,b,state.days.length)-level(i,a,state.days.length)||collator20.compare(nameOf(a),nameOf(b)))
 box.innerHTML='<form id="identity21" class="form21"><small>'+place20(i)+'</small><h2>Datos del club</h2>'+
 '<label>Estadio<input maxlength="90" id="stadium21" value="'+esc(c.venueName||'')+'" placeholder="'+esc(nombresSedes26[teams[i][3]]||name.replace(/^_/,''))+'"></label>'+
 '<p>Dejá un nombre en blanco para recuperar el original. El aforo y las obras se conservan.</p>'+
 '<div><label for="rival21">Rival principal</label><select data-club-picker="id" id="rival21">'+op20(-1,'Automático · clásico de mayor intensidad',c.principal==null)+options.map(j=>op20(j,(level(i,j,state.days.length)?'★ ':'')+nameOf(j),c.principal===j)).join('')+'</select></div>'+
 '<p>En caso de empate se elige al rival de mayor global inicial. Tu selección sirve para archivar partidos, sin cambiar la intensidad de los clásicos.</p>'+
 '<div class="bar"><button class="go">Guardar cambios</button><button type="button" onclick="box.close()">Cancelar</button></div></form>'
 initClubPickers251(box)
 $('identity21').onsubmit=e=>{
  e.preventDefault()
  saveIdentity(i,null,$('stadium21').value,+$('rival21').value)
  box.close();change20()
 }
 if(!box.open)box.showModal()
}
function saveIdentity(i,coach,stadium,rival){
 const c=C(i)
 if(coach!=null&&!pro().v26){c.coachName=coach.trim().slice(0,90);bench22().alias[c.dt.k]=c.coachName}c.venueName=stadium.trim().slice(0,90)
 if(rival===-1)delete c.principal
 else if(ids.includes(rival)&&rival!==i)c.principal=rival
 c.archRival=principalRival(i)
 for(const sheet of c.recent)if(sheet[4]===c.archRival)sheet[8]|=2
}
// Una noticia solo puede citar un acta del mismo partido, temporada,
 // equipo, lado y marcador. Nunca se reconstruyen notas con globales actuales.
function newsSheet292(i,e,side){
 const kind=e.type==='league'||e.type==='cup'?'L':e.type==='champions'?'C':e.type?.startsWith('alt')?'A':e.type==='groups'||e.type==='playoff'?'F':null
 if(!kind||!Number.isInteger(e.date)||!Number.isInteger(e.k)||!pro()?.record)return null
 const key=kind+'-'+e.date+'-'+e.k,other=side?e.x:e.y,c=C(i)
 return [...(c.recent||[]),...(c.historic||[])].find(s=>s[0]===season()&&s[1]===key&&s[3]===side&&s[4]===other&&s[5]===e.r[side]&&s[6]===e.r[1-side]&&(s[7]??null)===(e.r[3]??null))||null
}
function newsMatchData292(e){
 const sheets=[newsSheet292(e.x,e,0),newsSheet292(e.y,e,1)]
 const rows=sheets.flatMap((s,n)=>s?.[9]?s[9].split('|').map(line=>line.split(',').map(Number)).filter(a=>a.length>=9&&P()[a[0]]&&Number.isFinite(a[2])&&a[1]>0).map(a=>({i:n?e.y:e.x,k:a[0],min:a[1],mark:a[2],g:a[3],a:a[4],duels:a[9]||0,saves:a[10]||0})):[])
 return {sheets,rows}
}
function newsMatchDetails292(e,compact=false){
 const {sheets,rows}=newsMatchData292(e)
 if(!rows.length)return ''
 const represented=new Set(rows.map(p=>p.i)),sides=represented.size,rank=rows.slice().sort((a,b)=>b.mark-a.mark||b.min-a.min||a.k-b.k)
 const player=p=>typeof playerNewsLink211==='function'?playerNewsLink211(p.k):who(p.k),best=rank.filter(p=>p.mark===rank[0].mark)
 const list=(players,metric,max=3)=>players.slice(0,max).map(p=>player(p)+' '+p[metric]).join(' · ')+(players.length>max?' · +'+(players.length-max)+' más':'')
 const sorted=key=>rows.filter(p=>p[key]>0).sort((a,b)=>b[key]-a[key]||b.mark-a.mark||a.k-b.k)
 const scorers=sorted('g'),assists=sorted('a'),saves=sorted('saves'),defenders=sorted('duels')
 const highest=best.slice(0,2).map(player).join(' · ')+(best.length>2?' · +'+(best.length-2)+' más':'')
 const summary='<div class="newsMatch292">'+(sides===1?'<small>Acta disponible de '+place20(represented.has(e.x)?e.x:e.y)+'</small>':'')+
 '<p><b>'+(sides===2?'Mejor nota':'Mejor nota disponible')+'</b> '+highest+' · <strong>'+ovr(rank[0].mark)+'</strong></p>'+
 (scorers.length?'<p><b>Goles</b> '+list(scorers,'g',compact?2:3)+'</p>':'')+
 (!compact&&(assists.length||saves.length||defenders.length)?'<p>'+[assists.length?'<b>Asistencias</b> '+list(assists,'a',2):'',saves.length?'<b>Paradas</b> '+list(saves,'saves',1):'',defenders.length?'<b>Intervenciones</b> '+list(defenders,'duels',1):''].filter(Boolean).join(' · ')+'</p>':'')+'</div>'
 return summary+(!compact?'<details class="newsActas292"><summary>Ver acta'+(sides===2?'s':'')+' del partido</summary>'+sheets.map((s,n)=>s&&represented.has(n?e.y:e.x)?'<h3>'+club(n?e.y:e.x)+'</h3>'+sheetDetails(n?e.y:e.x,s):'').join('')+'</details>':'')
}
function newsBulletin292(e,item){
 const match={...e,date:item.date,type:item.type}
 return '<div class="reportMatch292">'+bulletin(e,match)+newsMatchDetails292(match,true)+'</div>'
}

// El marcador conserva su presentación; la apertura usa el acta exacta ya guardada.
function newsScore211(e,n=log13.findIndex(m=>m.date===e.date&&m.k===e.k&&m.type===e.type&&m.x===e.x&&m.y===e.y&&m.r.join()===e.r.join())){
 const score=e.r[0]+' – '+e.r[1]
 return n>=0?'<button type="button" class="newsScore211" aria-label="Ver acta: '+esc(nameOf(e.x))+' '+score+' '+esc(nameOf(e.y))+'" onclick="openNewsActa211('+n+')">'+score+'</button>':'<b>'+score+'</b>'
}
function openNewsActa211(n){
 const e=log13[n];if(!e)return
 const {sheets}=newsMatchData292(e)
 const title='<h2 class="actaTitle211">'+crest(e.x)+esc(nameOf(e.x))+' <strong>'+e.r[0]+' – '+e.r[1]+'</strong> '+crest(e.y)+esc(nameOf(e.y))+'</h2>'
 const available=sheets.filter(s=>s?.[9]).length
 box.innerHTML='<small>'+esc(e.label||'Partido')+(e.r[2]?' · Manual':' · Simulado')+'</small>'+title+(e.r[3]!=null?'<p>Penales para '+place20(e.r[3])+'</p>':'')+
 (available?sheets.map((s,side)=>s?.[9]?'<h3>'+crest(side?e.y:e.x)+place20(side?e.y:e.x)+'</h3>'+sheetDetails(side?e.y:e.x,s).replace('<details>','<details open>'):'<p>Acta individual no conservada: '+place20(side?e.y:e.x)+'.</p>').join(''):'<p>No se conserva el acta individual de este partido. El resultado oficial permanece archivado.</p>')+tag20('Cerrar','box.close()')
 if(!box.open)box.showModal()
}
let sheetFilter21=0
function sheetDetails(i,sheet){
 const [s,key,label,side,j,f,a,pen,flag,packed]=sheet
 const team=k=>'<span class="sheetSide292">'+crest(k)+place20(k)+'</span>'
 const score=side?team(j)+' '+a+'–'+f+' '+team(i):team(i)+' '+f+'–'+a+' '+team(j)
 const rows=packed.split('|').map(line=>line.split(',').map(Number))
 const detail=table('Jugador|Puesto|Min|Nota|G|A|TA|TR|Lesión|Intervenciones|Paradas',rows.map(([k,m,n,g,ass,y,r,h,pos,duels,saves])=>row20(who(k),positions[pos]||P()[k].pos,m,number20(n),g,ass,y,r,h?h+' PJ':'—',duels??'—',saves??'—')).join(''))
 return '<details><summary>T'+Number(s)+' · '+esc(label)+' · '+score+(pen!=null?' · Penales para '+place20(pen):'')+
 (flag&1?' <small> · Top 15</small>':'')+(flag&2?' <small> · Rival principal</small>':'')+'</summary>'+detail+'</details>'
}
function matchSheets20(i){
 const c=C(i),archive=c.recent.filter(a=>a[8]).concat(c.historic),years=[...new Set(archive.map(s=>s[0]))]
 const selected=years.includes(sheetFilter21)?sheetFilter21:years[0]
 const renderSheets=rows=>rows.map(s=>sheetDetails(i,s)).join('')||'<p>Todavía no hay actas para esta selección.</p>'
 return '<h2>Actas recientes · '+c.recent.length+' / 20</h2><p>Últimos partidos cerrados del club en las cuatro competiciones, incluidos los recuperados.</p>'+
 '<details class="archive21"><summary>Histórico de actas importantes · '+archive.length+'</summary>'+
 '<p>Se conservan los cruces contra el rival principal y contra los 15 clubes de mayor global al comenzar la temporada en primera división.</p>'+
 '<details><summary>Top 15 · Temporada '+season()+'</summary>'+pro().record.top.map((j,n)=>'<p>'+(n+1)+' · '+place20(j)+' · '+ovr(series[j][0][0])+'</p>').join('')+'</details>'+
 (years.length?'<select aria-label="Temporada del histórico de actas" onchange="sheetFilter21=+this.value;render();document.querySelector(\'.archive21\').open=true">'+years.map(y=>op20(y,'Temporada '+y,y===selected)).join('')+'</select>':'')+
 renderSheets(archive.filter(s=>s[0]===selected))+'</details>'+renderSheets(c.recent)
}
function individualNews(item){
 const t=item.league?'L'+reportDivision:item.type==='cup'?'K':item.type==='champions'?'C':item.type.startsWith('alt')?'A':'F'
 const sheet=pro().record.days[t+'-'+item.date]
 if(!sheet)return item.rows.length?'<p>Sin detalle individual de esta fecha para la selección actual.</p>':''
 const picks=(item.type==='groups'&&reportGroup>=0?sheet.groups?.[reportGroup]:null)||sheet
 const labels=['Figuras','Goleadores','Asistentes','Arqueros invictos','Revelaciones ante rivales superiores','Primer triplete registrado','Racha goleadora','Racha sin recibir goles','Lesiones en tus favoritos','Nuevos líderes de goleo']
 const desc=(p,n)=>[
  p[4]+' min · '+p[5]+' G · '+p[6]+' A',p[5]+' goles',p[6]+' asistencias',p[4]+' min sin recibir goles',
  'Ante '+place20(p[9])+' (+'+number20(p[8])+' de global)',p[5]+' goles',p[13]+' partidos marcando',
  p[14]+' partidos · valla invicta',p[11]+' partidos de baja',sheet.goals+' goles en el torneo'
 ][n]
 const cards=picks.picks.map((indices,n)=>!indices.length&&n>=5?'':'<article><h3>'+labels[n]+'</h3>'+
 (indices.map((idx,z)=>{
  const p=picks.rows[idx]
  return '<div class="star21"><b>'+(z+1)+'</b><div>'+who(p[0])+'<small>'+crest(p[1])+place20(p[1])+' · '+desc(p,n)+'</small></div><strong>'+number20(p[3])+'</strong></div>'
 }).join('')||'<p>Sin actuaciones destacadas.</p>')+'</article>').join('')
 const xi=[[10],[9,7,8],[5,6],[2,3,4,1],[0]].map(line=>'<div>'+line.map(n=>{
  const p=sheet.rows[sheet.xi[n]]
  return '<span><small>'+positions[n]+'</small>'+(p?who(p[0])+'<small>'+place20(p[1])+'</small><strong class="global20">'+number20(p[3])+'</strong>':'—')+'</span>'
 }).join('')+'</div>').join('')
 const status=sheet.partial?'El registro anterior está incompleto. Esta selección parcial no suma distinciones.':sheet.waiting?'Selección provisional · '+sheet.waiting+' partido(s) pendiente(s). Las distinciones se asignan al completar la jornada.':'Elegido por nota en el puesto jugado, con prioridad desde los 45 minutos.'
 return '<h2>Destacados individuales · '+(item.league?'División '+reportDivision+' · ':'')+esc(item.label)+'</h2><div class="news21">'+cards+'</div>'+
 '<h2>Once ideal · '+(item.type==='groups'?'Todos los grupos · ':'')+'4-2-3-1</h2><p>'+status+'</p><div class="pitch20 best21">'+xi+'</div>'
}
function accoladePanel(p){
 const all=p.honours||[]
 if(!all.length)return '<p>Once ideal · Sin distinciones</p>'
 const list=all.slice().reverse().map(([s,code,i])=>{
  const [t,d]=code.split('-')
  const label=t.startsWith('L')?'División '+t.slice(1)+' · Jornada '+dates[d].j:t==='K'?title(+d):t==='C'?'Campeones · J'+(+d+1):(t==='A'?'Alternativa':'Favoritos')+' · Fecha '+(+d+1)
  return '<p>T'+s+' · '+label+' · '+place20(i)+'</p>'
 }).join('')
 return '<details><summary>Once ideal · '+(p.ideal||0)+' esta temporada · '+all.length+' en su carrera</summary><p>'+Number(p.idealWindow||0)+' desde la última apertura. Próxima bonificación de valor · +'+Math.min(10,p.idealWindow||0)+' %. Última apertura · +'+Math.min(10,p.lastWindow||0)+' %. Cada aparición aumenta el interés y suma un 1 % al valor en la próxima apertura, con un máximo del 10 %. El global no cambia por esta distinción.</p>'+list+'</details>'
}
