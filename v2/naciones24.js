// La nacionalidad deportiva se asigna una vez. La de origen siempre queda en fichas.
const lun24=()=>pro()?.lun24
const nNombre24=i=>paises24[i][0]
const nacional24=k=>lun24()?.pais[k]>=0?nNombre24(lun24().pais[k]):fichas[k][6]
const roles24=[...new Set(positions)]
const principal24=r=>r==='DFC'||r==='MC'?2:1
function nacionalizar24(){
 const pool=paises24.map(()=>Object.fromEntries(roles24.map(r=>[r,[]])))
 const aliases={'Côte d’Ivoire':'Costa de Marfil','Territorios Palestinos':'Palestina','RAE de Hong Kong (China)':'Hong Kong'}
 const pais=P().map((_,k)=>{const f=fichas[k]
  if(!['libre','club'].includes(f[8]))return -1
  const i=paises24.findIndex(a=>a[0]===(aliases[f[6]]||f[6]))
  if(i<0)throw Error('Nacionalidad desconocida '+f[6])
  pool[i][P()[k].pos].push(k);return i
 })
 const rest=[],orden=shuffle(pool.map((_,i)=>i),state.seed)
 for(const r of roles24){
  const need=[],free=[],min=5*principal24(r),cap=r==='POR'?8:12*principal24(r)
  for(const i of orden){
   const a=pool[i][r].sort((a,b)=>P()[b].o-P()[a].o||a-b)
   free.push(...a.slice(cap))
   for(let j=a.length;j<min;j++)need.push(i)
  }
  // Reservar primero las opciones más cercanas por debajo del global de referencia.
  free.sort((a,b)=>P()[a].o-P()[b].o)
  need.sort((a,b)=>paises24[a][1]-paises24[b][1])
  const missing=[]
  for(const i of need){
   const k=free.findLastIndex(k=>P()[k].o<=paises24[i][1])
   if(k<0)missing.push(i)
   else pais[free.splice(k,1)[0]]=i
  }
  for(const i of missing){
   if(!free.length)throw Error('Faltan jugadores de '+r)
   pais[free.shift()]=i
  }
  rest.push(...free)
 }
 const destinos=orden.filter(i=>!['ESP','ARG','BRA','FRA','GER','ENG','ITA'].includes(paises24[i][2]))
 let seed=state.seed
 for(const k of shuffle(rest,seed)){
  const eligible=destinos.filter(i=>paises24[i][1]>=P()[k].o+4)
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  if(eligible.length)pais[k]=eligible[Math.floor(seed/4294967296*eligible.length)]
 }
 return pais
}
function nuevaLun24(){
 const l=pro().lun24??={pais:nacionalizar24(),history:[],groups:[0,55,110,165].map((x,j)=>paises24.map((_,i)=>i).slice(x,j===3?211:x+55))}
 l.rounds=[];l.calls=[];l.scores={};l.players={};l.actas=[]
 l.table=paises24.map((p,i)=>({o:l.table?.[i].o??p[1],m:dec(((l.table?.[i].m??50)+50)/2),p:0,g:0,w:0,e:0,l:0,b:0,h:0,f:0,a:0}))
 planLun24();convocar24()
}
let jornadaLun24=[],paisPool24=[],selDiv24=0,selPais24=0
function planLun24(){
 const l=lun24()
 paisPool24=paises24.map(()=>[])
 l.pais.forEach((i,k)=>{if(i>=0)paisPool24[i].push(k)})
 const plan=l.groups.map((a,i)=>schedule(shuffle(a,state.seed+i)).slice(0,i===3?45:55))
 jornadaLun24=Array.from({length:55},(_,j)=>plan.flatMap(a=>a[j]||[]))
}
function validarLun24(){
 const l=lun24(),flat=l.groups.flat()
 if(l.pais.length!==P().length||l.groups.map(g=>g.length).join()!=='55,55,55,46'||new Set(flat).size!==211||flat.some(i=>!paises24[i])||
 l.pais.some((i,k)=>['libre','club'].includes(fichas[k][8])?!Number.isInteger(i)||!paises24[i]:i!==-1))throw Error('Selecciones inválidas')
 planLun24()
 for(const a of paisPool24)for(const r of roles24)if(a.filter(k=>P()[k].pos===r).length<5*principal24(r))throw Error('Nacionalidad incompleta')
 const h=yr(),n=plan23.slice(1,h.day+Number(h.phase===3)).filter(v=>v.kind==='N').length
 const calls=1+monthEnds23.filter(day=>day<h.day).length
 if(!Array.isArray(l.rounds)||l.rounds.length!==n||l.rounds.some((a,j)=>!Array.isArray(a)||a.length!==jornadaLun24[j].length||a.some(r=>!marcador24(r)))||
 !Array.isArray(l.calls)||l.calls.length!==calls||l.calls.some(c=>!Array.isArray(c)||c.length!==211||c.some((a,i)=>!Array.isArray(a)||a.length!==22||new Set(a).size!==22||a.some(k=>l.pais[k]!==i))))throw Error('Fecha internacional inválida')
 // Un marcador provisional inválido bloqueaba el cierre y un acta ausente
 // se aceptaba al cargar, pero fallaba al consultarla. No reconstruir datos.
 const open=plan23[h.day]?.kind==='N'&&h.phase!==3?jornadaLun24[plan23[h.day].d]:null
 if(!l.scores||typeof l.scores!=='object'||Array.isArray(l.scores)||Object.entries(l.scores).some(([k,r])=>String(+k)!==k||!Number.isInteger(+k)||!open?.[+k]||!marcador24(r)))throw Error('Marcador provisional de Naciones inválido')
 if(!Array.isArray(l.table)||l.table.length!==211||l.table.some(t=>!t||!Number.isFinite(t.o)||t.o<40||t.o>99||!Number.isFinite(t.m)||t.m<0||t.m>100)||
 !l.players||typeof l.players!=='object'||Array.isArray(l.players))throw Error('Estadísticas de Naciones inválidas')
 const naturalNumber=v=>Number.isSafeInteger(v)&&v>=0
 function validSide(rows,i){
  return Array.isArray(rows)&&rows.length<=22&&rows.every(r=>Array.isArray(r)&&[6,10].includes(r.length)&&
   Number.isInteger(r[0])&&l.pais[r[0]]===i&&Number.isInteger(r[1])&&r[1]>=0&&r[1]<=90&&naturalNumber(r[2])&&naturalNumber(r[3])&&
   Number.isFinite(r[4])&&r[4]>=1&&r[4]<=10&&positions.includes(r[5])&&
   (r.length===6||[0,1].includes(r[6])&&[0,1].includes(r[7])&&naturalNumber(r[8])&&naturalNumber(r[9])))&&
   new Set(rows.map(r=>r[0])).size===rows.length
 }
 if(!Array.isArray(l.actas)||l.actas.length!==n||l.actas.some((round,j)=>!Array.isArray(round)||round.length!==jornadaLun24[j].length||
  round.some((match,k)=>!Array.isArray(match)||match.length!==2||match.some((side,z)=>!validSide(side,jornadaLun24[j][k][z])))))throw Error('Acta de Naciones incompleta o inválida')
 validateNationNews211(l)
}
function llamar24(i){
 const sorted=paisPool24[i].map(k=>P()[k]).sort((a,b)=>Number(!!(a.hurt||a.ban.N))-Number(!!(b.hurt||b.ban.N))||efectivo24(b,b.pos)-efectivo24(a,a.pos)||a.k-b.k)
 const used=new Set()
 return positions.concat(positions).map(r=>{
  const p=sorted.find(p=>p.pos===r&&!used.has(p.k));used.add(p.k);return p.k
 })
}
function convocar24(){
 const l=lun24()
 l.calls.push(paises24.map((_,i)=>llamar24(i)))
 if(yr())recordNationNews211("call",l.calls.length-1,currentCalls211())
}
function equipoN24(i){
 const c=lun24().calls.at(-1)[i],list=c.map(k=>P()[k])
 // Los reemplazos por lesión o suspensión no alteran la convocatoria histórica.
 const active=p=>!p.hurt&&!p.ban.N
 const selected=list.filter(active),used=new Set(c)
 if(selected.length<22){
  for(const p of list.filter(p=>!active(p))){
   const q=paisPool24[i].map(k=>P()[k]).filter(q=>active(q)&&!used.has(q.k)&&q.pos===p.pos).sort((a,b)=>efectivo24(b,b.pos)-efectivo24(a,a.pos))[0]
   if(q){selected.push(q);used.add(q.k)}
  }
 }
 const xi=asignar24(selected,false,{},'N')
 const suplentes=selected.filter(p=>!xi.includes(p.k))
 return [xi,asignar24(suplentes,false,{},'N')]
}
const marcador24=r=>Array.isArray(r)&&r.length===3&&[0,1].includes(r[2])&&r.slice(0,2).every(n=>Number.isInteger(n)&&n>=0&&n<=999)
function fuerzaN24(i){
 const t=lun24().table[i],xi=equipoN24(i)[0]
 return .6*t.o+.4*sum(xi.map((k,n)=>k==null?0:efectivo24(P()[k],positions[n])))/11+mod(t.m)
}
function simN24(d){
 const l=lun24()
 jornadaLun24[d].forEach(([x,y],k)=>{
  if(l.scores[k])return
  const delta=clamp((fuerzaN24(x)-fuerzaN24(y)+1+(pro().v26?climate26(nNombre24(x),nNombre24(y),yr().day):0))*.044,-1.3,1.3)
  l.scores[k]=[poisson(1.32*Math.exp(delta)),poisson(1.32*Math.exp(-delta)),0]
 })
}
function jugarN24(i,f,a,delta){
 const l=lun24(),t=l.table[i], [xi,bench]=equipoN24(i),rows=[]
 for(const k of paisPool24[i])if(P()[k].ban.N)P()[k].ban.N--
 xi.forEach((k,n)=>{
  if(k==null)return
  const p=P()[k],q=bench[n],r=positions[n]
  const sub=q!=null&&(p.energy<76||Math.random()<(n===0?.1:.58))
  const m=sub?randomInt(45,80):90
  rows.push([k,m,0,0,0,r]);if(sub)rows.push([q,90-m,0,0,0,r])
 })
 for(let g=0;g<f&&rows.length;g++){
  const weights=rows.map(r=>r[1]*(attack[r[5]]+.01)**2)
  let x=Math.random()*sum(weights)
  const goal=rows.find((r,n)=>(x-=weights[n])<=0)||rows.at(-1);goal[2]++
  if(rows.length>1&&Math.random()<.7)pick(rows.filter(r=>r!==goal))[3]++
 }
 for(const b of rows){
  const [k,min,g,ass,,r]=b,p=P()[k],weight=attack[r]
  const modern=!!pro().v26
  // Las tarjetas del acta se sortean una sola vez, antes de evaluar.
  let red=0,yellow=0
  if(modern){red=Number(r!=='POR'&&Math.random()<.003);yellow=Number(Math.random()<.07)}
  const [duels,saves]=modern?highlights2722(r,min,f,a,delta):[0,0]
  const mark=b[4]=modern?rating2722({f,a,diff:delta,min,pos:p.pos,lost:penalty(p,r),g,ass,y:yellow,r:red,duels,saves}):
   dec(clamp(6.5+.35*Math.sign(f-a)+g*.8+ass*.45+(1-weight)*(a===0?.6:-a*.24)+Math.random()-.5,1,10))
  if(modern)b.push(yellow,red,duels,saves)
  const s=l.players[k]??=[0,0,0,0,0,0,0,0]
  s[0]++;s[1]+=min;s[2]+=g;s[3]+=ass;s[4]+=Math.round(mark*100)
  if(!a&&r==='POR'&&min>=60)s[5]++
  if(modern?red:r!=='POR'&&Math.random()<.003){p.ban.N=1;s[6]++}
  if(modern?yellow:Math.random()<.07){s[7]++;if(s[7]%5===0)p.ban.N=(p.ban.N||0)+1}
  if(r!=='POR'&&Math.random()<riesgo24(p)*min/90){p.hurt=randomInt(1,10);delete p.treated23;if(pro().v26)headline26(p,"Lesiones","se lesionó con "+nNombre24(i)+" · "+p.hurt+" días",p.hurt);else if(p.o>80)titular25(playerName(k)+" se lesiona con "+nNombre24(i)+" · "+p.hurt+" días")}
  p.energy=Math.max(0,p.energy-gasto24(r,min));p.m=dec(clamp(p.m+3*Math.sign(f-a)+mark-6.5,0,100))
  p.period[0]+=min/2;p.period[1]+=mark*min/2;p.period[2]+=.5
  if(mark>=7.5&&delta>=4)p.period[3]+=.5
  if(pro().v26&&(mark>=8.5||g>=2||ass>=2||tracked27(p)&&(mark>=8||g>=1||ass>=1)))headline26(p,"Selecciones","brilló con "+nNombre24(i)+" · "+g+" goles, "+ass+" asistencias · nota "+mark.toFixed(1),Math.max(0,delta)+g*3+ass*2)
  if(pro().v26){awardRow26('N',k,positions.indexOf(r),min,mark,delta,1,f>a?1:f===a?.5:0,i);const v=p.valuePeriod26??=[0,0,0,0];v[0]+=min/2;v[1]+=mark*min/2;v[2]+=.5}
 }
 addLeague(t,f,a)
 const tier=Math.min(3,Math.floor(Math.abs(delta)/4))
 const change=f===a?(delta>0?[0,.1,.25,.5]:[0,-.05,-.1,-.25])[tier]:(f-a)*delta>0?[0,.5,1,2][tier]*(delta>0?1:-.5):0
 t.o=dec(clamp(t.o+change,40,99))
 const inc=f===a?(delta>0?[0,3,6,10]:[0,-2,-4,-7])[tier]:(f-a)*delta>0?(delta>0?[5,10,18,30]:[-5,-8,-15,-25])[tier]:5*Math.sign(f-a)
 t.m=dec(clamp(50+.8*(t.m-50)+inc,0,100))
 return rows
}
function cerrarN24(d){
 const l=lun24(),results=[],actas=[]
 if(d!==l.rounds.length)throw Error('Orden internacional incorrecto')
 jornadaLun24[d].forEach(([x,y],k)=>{
  const r=l.scores[k]
  if(!marcador24(r))throw Error('Marcador internacional inválido')
  const delta=dec(l.table[y].o-l.table[x].o)
  results.push(r);actas.push([jugarN24(x,r[0],r[1],delta),jugarN24(y,r[1],r[0],-delta)])
 })
 l.rounds.push(results);l.actas.push(actas);l.scores={}
 recordNationNews211("match",d,nationPerformances211(d))
}
function rankingN24(g){
 const l=lun24(),members=l.groups[g].slice()
 if(!l.rounds.length)return members
 const records=l.rounds.map((matches,d)=>matches.map((r,k)=>({x:jornadaLun24[d][k][0],y:jornadaLun24[d][k][1],r})))
 return rank(0,l.table,records,members)
}
function renovarN24(){
 const l=lun24()
 if(l.rounds.length!==55)throw Error('Quedan fechas de Naciones')
 const final=l.groups.map((_,g)=>rankingN24(g))
 l.history.push({season:season(),final,table:l.table,players:l.players,rounds:l.rounds,seed:state.seed,groups:l.groups})
 l.groups=final.map((a,g)=>[...(g?final[g-1].slice(-15):[]),...a.slice(g?15:0,g<3?-15:undefined),...(g<3?final[g+1].slice(0,15):[])])
}
pages[36]='Liga Universal de Naciones';pages[37]='Mis clubes'
// La bandera 2 conserva la prioridad de las selecciones favoritas; ambas banderas (1 y 2) son jugables.
let fifaFilter24='all'
const availableFifa24=i=>paises24[i][3]>0
const fifaCount24=(x,y)=>Number(availableFifa24(x))+Number(availableFifa24(y))
const matchesFifa24=(x,y,f=fifaFilter24)=>f==='both'?fifaCount24(x,y)===2:f==='one'?fifaCount24(x,y)>=1:f==='none'?fifaCount24(x,y)===0:true
const fifaLabel24=(x,y)=>['Ninguna','Una','Ambas'][fifaCount24(x,y)]
const fifaOptions24=[['all','Todos los partidos'],['both','Ambas selecciones disponibles en FIFA 19'],['one','Al menos una selección disponible'],['none','Ninguna selección disponible']]
function fifaSelect24(scope){
 return '<label>Disponibilidad en FIFA 19 <select aria-label="Disponibilidad en FIFA 19" onchange="fifaFilter24=this.value;'+(scope==null?'filterGames23()':'document.getElementById(\'paisMatches24\').innerHTML=nationMatches24('+scope+')')+'">'+fifaOptions24.map(([v,label])=>op20(v,label,v===fifaFilter24)).join('')+'</select></label>'
}
function nationMatches24(i){
 const l=lun24(),rows=[]
 for(const [day,v] of plan23.entries()){
  if(v.kind!=='N')continue
  const k=jornadaLun24[v.d].findIndex(a=>a.includes(i));if(k<0)continue
  const [x,y]=jornadaLun24[v.d][k];if(!matchesFifa24(x,y))continue
  const r=l.rounds[v.d]?.[k]
  rows.push('<p>'+tag20(date22(day),'go(0);browse23('+day+')')+' '+esc(nNombre24(x))+' '+(r?r[0]+' – '+r[1]:'vs.')+' '+esc(nNombre24(y))+' · '+fifaLabel24(x,y)+'</p>')
 }
 return rows.length?'<p>'+rows.length+' partidos</p>'+rows.join(''):'<p>No hay partidos con este filtro.</p>'
}
const nationFlag24=i=>'<img loading="lazy" width="23" height="18" alt="" src="https://api.fifa.com/api/v3/picture/flags-sq-2/'+paises24[i][2]+'">'
const nationLabel211=i=>'<span class="nationLabel211">'+nationFlag24(i)+esc(nNombre24(i))+'</span>'
const paisLink24=i=>'<button class="pais24" onclick="abrirPais24('+i+')">'+nationFlag24(i)+' '+esc(nNombre24(i))+(paises24[i][3]===2?' ★':'')+'</button>'
function abrirPais24(i){
 selPais24=i;selDiv24=lun24().groups.findIndex(a=>a.includes(i));go(36)
}
function vistaN24(){
 if(!yr())return enrollPanel23()
 const l=lun24(),g=selDiv24,i=l.groups[g].includes(selPais24)?selPais24:l.groups[g][0],country=paises24[i]
 const next=plan23.findIndex(v=>v.kind==='N'&&v.d===l.rounds.length)
 const roster=l.calls.at(-1)[i],upcoming=next>=0?tag20('Próxima jornada · '+date22(next),'go(0);browse23('+next+')','go'):'Temporada completa'
 const rows=rankingN24(g).map((k,z)=>{
  const s=l.table[k],zone=g>0&&z<15?'up':g<3&&z>=l.groups[g].length-15?'down':''
  return row20('<b class="'+zone+'">'+(z+1)+'</b>',paisLink24(k),s.p,s.g,s.w+s.b,s.e,s.l+s.h,s.f,s.a,s.f-s.a,ovr(s.o),ovr(s.m))
 }).join('')
 const pool=paisPool24[i],pick=pool.slice().sort((a,b)=>Number(roster.includes(b))-Number(roster.includes(a))||P()[b].o-P()[a].o)
 const history=l.history.map((v,y)=>row20(y+1,...v.final.map(a=>nNombre24(a[0])))).join('')
 return '<section class="pitch"><small>LIGA UNIVERSAL DE NACIONES · '+l.rounds.length+' / 55</small><h2>'+esc(country[0])+'</h2><div class="bar"><select aria-label="Elegir selección" onchange="abrirPais24(+this.value)">'+paises24.map((a,k)=>op20(k,a[0],k===i)).sort((a,b)=>a.split('>')[1].localeCompare(b.split('>')[1],'es')).join('')+'</select>'+upcoming+'</div><p>'+pool.length+' elegibles · 22 convocados · '+(country[3]?'Disponible en FIFA 19 según tu lista':'Simulación o resultado manual')+'</p></section>'+
 '<details><summary>Convocatoria de '+monthNames23[l.calls.length-1]+' · '+esc(country[0])+'</summary>'+table('Pos.|Jugador|Global|Energía|PJ|G|A|Estado',roster.map(k=>filaN24(k)).join(''))+'</details>'+
 '<details><summary>Todos los elegibles · '+pool.length+'</summary>'+table('Pos.|Jugador|Global|Energía|PJ|G|A|Estado',pick.map(k=>filaN24(k)).join(''))+'</details>'+
 '<details><summary>Partidos de '+esc(country[0])+'</summary>'+fifaSelect24(i)+'<div id="paisMatches24">'+nationMatches24(i)+'</div></details>'+
 '<div class="bar">'+l.groups.map((a,n)=>tag20('División '+(n+1),'abrirPais24('+a[0]+')',g===n?'go':'')).join('')+'</div><p>15 ascensos y 15 descensos donde corresponda. ★ Selecciones que marcaste para FIFA.</p>'+
 table('Pos.|Selección|Pts|PJ|G|E|P|GF|GC|Dif.|Global|Ánimo',rows)+(history?'<h2>Campeones</h2>'+table('T|D1|D2|D3|D4',history):'')
}
function filaN24(k){
 const p=P()[k],s=lun24().players[k]||[]
 return row20(p.pos,who(k),p.o,p.energy,s[0]||0,s[2]||0,s[3]||0,p.hurt?'Lesión · '+p.hurt:p.ban.N?'Suspendido':p.i<0?'Libre':club(p.i))
}
function partidosN24(day){
 const d=plan23[day].d,l=lun24(),edit=day===yr().day&&yr().phase!==3
 const q=fold(agendaQuery23),a=jornadaLun24[d].map(([x,y],k)=>({x,y,k,div:l.groups.findIndex(a=>a.includes(x))+1}))
 const visible=a.filter(({x,y})=>matchesFifa24(x,y)&&(!q||fold(nNombre24(x)+' '+nNombre24(y)).includes(q))).sort((a,b)=>fifaCount24(b.x,b.y)-fifaCount24(a.x,a.y)||Math.max(paises24[b.x][3],paises24[b.y][3])-Math.max(paises24[a.x][3],paises24[a.y][3]))
 return '<article><b>Naciones · Jornada '+(d+1)+'</b> '+tag20('Clasificaciones','go(36)')+'<p>★ Selecciones preferidas. Los datos individuales se simulan al cierre.</p><div class="bar">'+fifaSelect24(null)+'</div><p>'+visible.length+' de '+a.length+' partidos</p></article>'+
 (visible.length?table('Div.|Local|Marcador|Visitante|Disponibilidad FIFA|Acta',visible.map(({x,y,k,div})=>{
  const r=l.rounds[d]?.[k]||(edit?l.scores[k]:null),s=r?r[0]+' – '+r[1]:'–'
  return row20(div,paisLink24(x),edit?tag20(s+' ✎','editarN24('+k+')',r?.[2]?'go':''):s,paisLink24(y),fifaLabel24(x,y),l.rounds[d]?tag20('Ver','actaN24('+d+','+k+')'):r?.[2]?'FIFA':'')
 }).join('')):'<article>No hay partidos con este filtro.</article>')
}
function editarN24(k){
 const h=yr(),v=plan23[h.day]
 if(v.kind!=='N'||h.phase===3)return
 const pair=jornadaLun24[v.d][k],r=lun24().scores[k]
 box.innerHTML='<h2>Naciones · '+date22(h.day)+'</h2>'+pair.map((i,n)=>'<p><label>'+nNombre24(i)+' <input type="number" id="golN24'+n+'" min="0" max="999" value="'+(r?.[n]??'')+'"></label></p><details><summary>Once propuesto</summary>'+equipoN24(i)[0].map((a,z)=>'<p>'+positions[z]+' · '+(a==null?'Vacante':esc(playerName(a))+' · '+efectivo24(P()[a],positions[z]))+'</p>').join('')+'</details>').join('')+tag20('Guardar resultado','guardarN24('+k+')','go')+tag20('Cancelar','box.close()')
 box.showModal()
}
function guardarN24(k){
 const r=[$('golN240').valueAsNumber,$('golN241').valueAsNumber,1]
 if(!marcador24(r))return alert('Ingresá dos cantidades de goles válidas.')
 const day=plan23[yr().day]
 if(yr().phase===3||day.kind!=='N'||!Number.isInteger(k)||!jornadaLun24[day.d]?.[k])return
 lun24().scores[k]=r;box.close();change20()
}
function actaN24(d,k){
 const l=lun24(),r=l.rounds[d][k]
 box.innerHTML='<h2>Jornada '+(d+1)+' · '+(r[2]?'FIFA':'Simulado')+'</h2>'+jornadaLun24[d][k].map((i,n)=>'<h3>'+nationLabel211(i)+' · '+r[n]+'</h3>'+table('Pos.|Jugador|Min|G|A|Nota|TA|TR|Intervenciones|Paradas',l.actas[d][k][n].map(([j,m,g,a,v,pos,y,red,duels,saves])=>row20(pos,esc(playerName(j)),m,g,a,v,y??'—',red??'—',duels??'—',saves??'—')).join(''))).join('')+tag20('Cerrar','box.close()')
 box.showModal()
}

// LUF 2.10.1. Lectura de convocatorias oficiales y noticias con instantáneas.
// No se modifican las convocatorias, actas, atributos ni el generador aleatorio.
function currentCalls211(clubs=pro()?.mis24||[]){
 const l=lun24(),last=l?.calls.at(-1)
 if(!yr()||!last)return []
 const mine=new Set(clubs),rows=[]
 last.forEach((keys,i)=>keys.forEach(k=>{
  const p=P()[k];if(mine.has(p.i))rows.push([k,p.i,i,p.pos,p.o])
 }))
 return rows.sort((a,b)=>nameOf(a[1]).localeCompare(nameOf(b[1]),'es')||b[4]-a[4]||a[0]-b[0])
}
function nationPerformances211(d){
 const l=lun24(),mine=new Set(pro().mis24),rows=new Map(),byNation=paises24.map(()=>[])
 for(const row of currentCalls211()){const data=[...row,null,null,null,null,null,null,null,null,null,null];rows.set(row[0],data);byNation[row[2]].push(data)}
 // Incluir sustitutos de emergencia aunque no estén en la lista mensual.
 jornadaLun24[d].forEach(([x,y],m)=>{
  const result=l.rounds[d][m]
  ;[x,y].forEach((i,side)=>{
   const rival=side?x:y
   for(const row of byNation[i]){row[5]=rival;row[6]=result[side];row[7]=result[1-side];row[8]=0;row[13]=m}
   for(const [k,min,g,a,mark,pos,ta,tr] of l.actas[d][m][side]){
    const p=P()[k];if(!mine.has(p.i))continue
    rows.set(k,[k,p.i,i,pos,p.o,rival,result[side],result[1-side],min,g,a,mark,ta??null,m,tr??null])
   }
  })
 })
 return [...rows.values()].sort((a,b)=>(b[11]??-1)-(a[11]??-1)||(b[8]??-1)-(a[8]??-1)||a[0]-b[0])
}
function recordNationNews211(kind,index,rows){
 const l=lun24()
 // No crear un registro retroactivo al cargar una copia anterior.
 const news=l.news211??=[]
 if(news.some(n=>n.s===season()&&n.kind===kind&&n.index===index))return
 news.unshift({s:season(),day:yr().day,kind,index,rows})
 // Mismo horizonte de 100 noticias que el resto de la aplicación.
 if(news.length>100)news.length=100
}
function validateNationNews211(l){
 if(l.news211===undefined)return
 const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b
 const validRow=(r,kind)=>{
  if(!Array.isArray(r)||!int(r[0],0,P().length-1)||!ids.includes(r[1])||!paises24[r[2]]||l.pais[r[0]]!==r[2]||!positions.includes(r[3])||!Number.isFinite(r[4])||r[4]<1||r[4]>99)return false
  if(kind==='call')return r.length===5
  if(r.length!==15)return false
  const [, ,i,,,rival,f,a,min,g,ass,mark,ta,m,tr]=r
  if(rival===null)return r.slice(5).every(v=>v===null)
  if(!paises24[rival]||rival===i||!int(f,0,999)||!int(a,0,999)||!int(min,0,90)||!int(m,0,105))return false
  if(min===0)return g===null&&ass===null&&mark===null&&ta===null&&tr==null
  return int(g,0,999)&&int(ass,0,999)&&Number.isFinite(mark)&&mark>=1&&mark<=10&&(ta===null||int(ta,0,1))&&(tr==null||int(tr,0,1))
 }
 const news=l.news211
 if(!Array.isArray(news)||news.length>100||news.some(n=>!n||!int(n.s,1,season())||!int(n.day,1,365)||!['call','match'].includes(n.kind)||!int(n.index,0,n.kind==='call'?11:54)||!Array.isArray(n.rows)||n.rows.length>P().length||n.rows.some(r=>!validRow(r,n.kind))||new Set(n.rows.map(r=>r[0])).size!==n.rows.length)||new Set(news.map(n=>[n.s,n.kind,n.index].join('/'))).size!==news.length)throw Error('Noticias de Naciones inválidas')
}
function callupTable211(rows){
 return rows.length?'<div class="nationTable211">'+table('Jugador|Club|Selección|Pos.|Global',rows.map(([k,i,n,pos,o])=>row20(playerNewsLink211(k),club(i),paisLink24(n),pos,ovr(o))).join(''))+'</div>':'<p>No hay jugadores de estos clubes en la convocatoria.</p>'
}
function performanceTable211(entry){
 const rows=entry.rows
 return rows.length?'<div class="nationTable211">'+table('Jugador|Club|Selección|Rival|Resultado|Pos.|Min|G|A|TA|TR|Nota',rows.map(([k,i,n,pos,o,rival,f,a,min,g,ass,mark,ta,m,tr])=>{
  const score=rival==null?'Descanso':f+' – '+a,active=entry.s===season()&&lun24().actas[entry.index]?.[m]
  return row20(playerNewsLink211(k),club(i),paisLink24(n),rival==null?'—':paisLink24(rival),active?tag20(score,'actaN24('+entry.index+','+m+')','newsScore211'):score,pos,min??'—',g??'—',ass??'—',ta??'—',tr??'—',mark==null?(min===0?'No jugó':'—'):'<strong>'+mark.toFixed(2)+'</strong>')
 }).join(''))+'</div>':'<p>No había jugadores de Mis clubes convocados o participantes en esta jornada.</p>'
}
function clubCallups211(i){
 if(!lun24())return ''
 const rows=currentCalls211([i])
 return '<details class="clubCallups211"><summary>Convocados a selecciones · '+(yr()?rows.length:'Pendiente')+'</summary>'+(yr()?callupTable211(rows):'<p>La convocatoria se realizará al iniciar el calendario de la temporada.</p>')+'</details>'
}
function mineCallups211(){
 if(!lun24())return ''
 const rows=currentCalls211(),n=lun24().calls.length
 return '<article class="mineCallups211"><h2>Convocados a selecciones · '+(yr()?rows.length:'Pendiente')+'</h2>'+(yr()?'<small>Convocatoria vigente · '+monthNames23[n-1]+' · Club actual</small>'+callupTable211(rows):'<p>La convocatoria se realizará al iniciar el calendario de la temporada.</p>')+'</article>'
}
let nationNewsPage211={call:0,match:0}
function newsNations211(){
 const news=lun24()?.news211||[]
 const section=(kind,title,draw)=>{
  const events=news.filter(n=>n.kind===kind)
  if(!events.length)return '<h2>'+title+'</h2>'+(kind==='call'?(yr()?'<p>Convocatoria vigente; clubes actuales (sin instantánea histórica previa a esta actualización).</p>'+callupTable211(currentCalls211()):'<p>La convocatoria se realizará al iniciar el calendario.</p>'):'<p>Las próximas fechas internacionales cerradas registrarán aquí las actuaciones de Mis clubes.</p>')
  const p=nationNewsPage211[kind]=clamp(nationNewsPage211[kind],0,events.length-1),entry=events[p]
  const choose='<label>'+ (kind==='call'?'Convocatoria':'Jornada')+' <select aria-label="'+title+'" onchange="nationNewsPage211[&quot;'+kind+'&quot;]=+this.value;render()">'+events.map((e,j)=>op20(j,'T'+e.s+' · '+date22(e.day)+' · '+(kind==='call'?monthNames23[e.index]:'Jornada '+(e.index+1)),p===j)).join('')+'</select></label>'
  return '<h2>'+title+'</h2><div class="bar">'+choose+'</div><small>'+entry.rows.length+' jugadores · clubes registrados al producirse la noticia</small>'+draw(entry)
 }
 return '<div class="nationNews211">'+section('call','Jugadores de Mis clubes convocados',e=>callupTable211(e.rows))+section('match','Rendimiento en la fecha de selecciones',performanceTable211)+'</div>'
}
