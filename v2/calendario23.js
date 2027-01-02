// Los 112 índices históricos se mantienen para que actas y backups sean compatibles.
let alt23=null,cupPairs23={},plan23=[],closing23=false,working23=false,chosen23=null
const yr=()=>state.year23
function resetView23(){
 alt23=null;cupPairs23={};plan23=[];chosen23=null;closing23=false
}
function draw23(list,n,seed){
 const pool=shuffle(list.slice(),seed).sort((a,b)=>stats[b].o-stats[a].o)
 const groups=Array.from({length:n},()=>[])
 for(let i=0;i<pool.length;i+=n){
  const pot=shuffle(pool.slice(i,i+n),seed+i+500)
  pot.forEach((v,j)=>groups[j].push(v))
 }
 return groups
}
function calendarPlan23(){
 // Cada octava jornada es seguida por Campeones. Alternar los torneos
 // complementarios en 54 huecos, separados de los cruces de Copa.
 const basic=[]
 dates.forEach(({j,c},d)=>{
  basic.push({kind:'L',d})
  if(c<0&&(j%8===0||j===102))basic.push({kind:'C',d:Math.ceil(j/8)-1})
 })
 const slots=[]
 let f=0
 basic.forEach((v,i)=>{
  slots.push(v)
  if(f<54&&Math.floor((i+1)*54/basic.length)>f)slots.push({kind:'B',d:f++})
 })
 plan23=Array.from({length:366},()=>({kind:'R'}))
 slots.forEach((v,i)=>{plan23[1+Math.floor(i*364/slots.length)]=v})
 if(pro().v24){
  const open=plan23.flatMap((a,n)=>n&&a.kind==='R'?[n]:[])
  for(let d=0;d<55;d++)plan23[open[Math.floor((d+.5)*open.length/55)]]={kind:'N',d}
 }
}
function buildAlt23(){
 const groups=yr().alt.groups,plans=groups.map(g=>schedule(g)),length=Math.max(...plans.map(g=>g.length))/2
 const games=Array.from({length},(_,d)=>plans.flatMap((a,g)=>d<a.length/2?a[d].map(pair=>[...pair,g]):[]))
 alt23={groups,length,games,events:[],winner:null,table:ids.map(()=>({p:0,g:0,w:0,b:0,e:0,l:0,h:0,f:0,a:0}))}
}
function enroll23(list){
 if(yr()||state.days.length||journal.length||!state.setup23||list.length>200||list.length&&list.length<16||
  list.some(i=>!fav(i))||new Set(list).size!==list.length)throw Error('Elegí de 16 a 200 favoritos.')
 const others=ids.filter(i=>!list.includes(i))
 if(list.length){
  state.tour={groups:draw23(list,list.length<=50?1:list.length<=100?2:4,state.seed+457),days:[],scores:{}}
  state.version=10
 }
 pro().chrono23=true;state.year23={day:1,phase:0,res:{},late:{},alt:{groups:draw23(others,Math.ceil(others.length/50),state.seed+757),results:[]},month:1,monthLog:[]}
 delete state.setup23
 if(typeof inicio24==='function'&&(pro().v24||season()===1))inicio24()
 resetView23();resetFavCup();restoreYear23()
 if(typeof ensure26==='function'&&pro().v24){if(pro().v26)newYear26();else ensure26();ensure283();ensure210();startInfrastructure210();ensureRivals213()}
 for(const i of ids){delete C(i).month23;C(i).monthly23=[]}
}
function restoreYear23(){
 const h=yr(),a=h.alt.groups,roster=a.flat().concat(state.tour?.groups.flat()||[])
 if(roster.length!==651||new Set(roster).size!==651||!roster.every(i=>ids.includes(i))||
    a.length!==Math.ceil(a.flat().length/50)||a.some(g=>g.length>50||!g.length)||
    !Number.isInteger(h.day)||h.day<1||h.day>365||![0,1,2,3].includes(h.phase))throw Error('Calendario anual inválido')
 calendarPlan23();buildAlt23()
}
function validateYear23(){
 if(pro().v24){
  validarLun24()
  if(!Array.isArray(pro().mis24)||pro().mis24.some(i=>!ids.includes(i))||ids.some(i=>squad(i).filter(p=>p.pos==='POR').length>3))throw Error('Plantilla o administración incompatible')
 }
 const h=yr(),last=h.day-Number(h.phase!==3),done=plan23.slice(1,last+1)
 if(last!==pro().day22||done.filter(v=>v.kind==='L').length!==state.days.length||
    alt23.events.length!==h.alt.results.length||alt23.events.length!==done.filter(v=>v.kind==='B'&&sideRound23(alt23,v.d)!=null).length||
    (cupFav&&state.tour.days.length!==done.filter(v=>v.kind==='B'&&sideRound23(cupFav,v.d)!=null).length)||
    (season()>1&&champions().events.length!==done.filter(v=>v.kind==='C').length)||
    pending13.some(p=>!h.res[p.id]||h.res[p.id].when<=last))throw Error('Fecha incompleta')
 for(const [id,r] of Object.entries(h.res)){
  if(!/^[LFC]-\d+-\d+$/.test(id)||!Number.isInteger(r.when)||r.when<=last||r.when>365||
    !ids.includes(r.x)||!ids.includes(r.y)||r.x===r.y)throw Error('Reserva incompatible')
 }
}
// Distribuir las rondas de grupos en 50 fechas incluso para una liga pequeña.
function sideRound23(c,s){
 if(!c)return null
 if(s>=50)return c.length+s-50
 const d=Math.floor(s*c.length/50)
 return Math.floor((s+1)*c.length/50)>d?d:null
}
function bracket23(qualified){
 if(qualified.length!==16||new Set(qualified).size!==16)throw Error('Cuadro de octavos incompleto')
 return Array.from({length:8},(_,i)=>[qualified[i],qualified[15-i]])
}
function win23(e){return e.r[0]===e.r[1]?e.r[3]:e.r[0]>e.r[1]?e.x:e.y}
function advanceBracket23(c,d){
 const wins=c.events[d].slice().sort((a,b)=>a.k-b.k).map(win23)
 if(wins.length===1)c.winner=wins[0]
 else c.games.push(wins.filter((_,i)=>i%2===0).map((x,i)=>[x,wins[i*2+1]]))
}
function orderAlt23(g){return rank(0,alt23.table,alt23.events,alt23.groups[g].slice())}
function qualifiers23(){
 const rows=alt23.groups.map((_,g)=>orderAlt23(g)),table=alt23.table
 const runners=rows.map(a=>a[1]).sort((x,y)=>{
  const a=table[x],b=table[y]
  for(const score of [s=>s.p,s=>s.w+s.b,s=>s.b,s=>s.f-s.a,s=>s.f,s=>-s.a]){
   const diff=score(b)*a.g-score(a)*b.g
   if(diff)return diff
  }
  return noise22(state.seed,x)-noise22(state.seed,y)
 })
 return rows.map(a=>a[0]).concat(runners.slice(0,16-rows.length))
}
const altTitle23=d=>d<alt23.length?'Grupos · J'+(d+1):['Octavos','Cuartos','Semifinal','Final'][d-alt23.length]
function applyAlt23(results){
 const c=alt23,d=c.events.length,games=c.games[d],group=d<c.length,rows=[]
 if(!Array.isArray(results)||results.length!==games?.length||results.some((r,k)=>!Array.isArray(r)||r.length!==4||r[2]!==0||
 !r.slice(0,2).every(v=>Number.isInteger(v)&&v>=0&&v<1000)||(!group&&r[0]===r[1]?!games[k].includes(r[3]):r[3]!=null)))throw Error('Resultados de Alternativa inválidos')
 markRound('A',d)
 if(!rebuilding)roundBegin('A',d,games,results)
 games.forEach(([x,y],k)=>{
  const r=results[k],[a,b,,pen]=r,delta=gap22(x,y)
  rows.push({x,y,k,r,delta})
  for(const [i,j,f,z,diff] of [[x,y,a,b,delta],[y,x,b,a,-delta]]){
   if(group)addLeague(c.table[i],f,z)
   updateClub22(i,j,f,z,diff,events.length,pen===i,true)
   series[i].push([stats[i].o,stats[i].m])
  }
 })
 c.events.push(rows)
 if(d===c.length-1)c.games.push(bracket23(qualifiers23()))
 if(!group)advanceBracket23(c,d)
 saveReport({date:d,rows,label:label13('A',d),type:group?'alt':'altko'})
}
function fixtures23(day){
 const {kind,d}=plan23[day],parts=[]
 if(kind==='L'||kind==='C'&&season()>1)parts.push({kind,d})
 if(kind==='B')for(const [kind,c] of [['F',cupFav],['A',alt23]]){
  const round=sideRound23(c,d)
  if(round!=null)parts.push({kind,d:round})
 }
 return parts
}
function dayName23(day){
 if(plan23[day]?.kind==='N')return 'Liga Universal de Naciones · J'+(plan23[day].d+1)
 const list=fixtures23(day).map(v=>label13(v.kind,v.d))
 if(!list.length&&reservations23(day).length)return 'Recuperación de aplazados'
 return list.join(' · ')||(plan23[day].kind==='C'?'Descanso · Campeones desde T2':'Descanso')
}
function reservations23(day){return Object.entries(yr().res).filter(([,r])=>r.when===day)}
function games23(kind,d){
 if(kind==='L')return pairs(d)
 if(kind==='C')return champions().plan[d]
 return (kind==='F'?cupFav:alt23).games[d]
}
const out23=(kind,d)=>kind==='L'?dates[d].c:kind==='F'&&d>=cupFav.length||kind==='A'&&d>=alt23.length?9:-1
const editable23=kind=>yr().phase<3&&fixtures23(yr().day).some(v=>v.kind===kind)
function freeDate23(kind,d,x,y){
 const start=findSlot23(kind,d)
 if(start<yr().day||start===yr().day&&yr().phase===3)return 0
 for(let day=start+1;day<=365;day++){
  const parts=fixtures23(day)
  if(parts.some(v=>kind==='L'&&dates[d].c>=0&&v.kind==='L'&&dates[v.d].c>=0||
     kind==='F'&&v.kind==='F'&&v.d>=cupFav.length))break
  if(plan23[day].kind!=="N"&&!parts.length&&!reservations23(day).some(([,r])=>[r.x,r.y].some(i=>i===x||i===y)))return day
 }
 return 0
}
function hold23(kind,d,k){
 const h=yr(),id=[kind,d,k].join('-'),[x,y]=games23(kind,d)[k]
 if(working23||kind==='A'||findSlot23(kind,d)<h.day+Number(h.phase===3))return
 if(pending13.some(p=>p.id===id))return
 if(h.res[id]){
  delete h.res[id]
  if(kind==='L')state.bookings=state.bookings.filter(a=>a!==d+':'+k)
  else if(kind==='F'?state.tour.days.length===d:crown.events.length===d)unhold(kind,k)
 }else{
  if([x,y].some(i=>Object.values(h.res).filter(a=>a.x===i||a.y===i).length>=3))return alert('Máximo de tres reservas por club, incluidos los aplazados.')
  const when=freeDate23(kind,d,x,y)
  if(!when)return alert('Sin descanso compatible antes de la siguiente fase o del fin de temporada. Jugá el encuentro en su fecha.')
  const scores=kind==='L'?state.scores:kind==='F'?state.tour.scores:crownScores().scores
  if(kind==='L'?state.days.length===d:kind==='F'?state.tour.days.length===d:crown.events.length===d){
   if(scores[k]&&(scores[k][2]||!confirm('¿Reservar y quitar el resultado simulado?')))return
   if(pro().v26&&scores[k])rememberSim26(id,scores[k],x,y,out23(kind,d)===9)
   delete scores[k]
  }
  h.res[id]={x,y,when}
  if(kind==='L')(state.bookings??=[]).push(d+':'+k)
  else if(kind==='F'?state.tour.days.length===d:crown.events.length===d)(state['held'+kind]??=[]).push(k)
 }
 if(h.phase===1||h.phase===2)prepare23()
 save();refreshed()
}
function validLate23(p,r){
 return out23(p.kind,p.d)>=0&&r[0]===r[1]?[p.x,p.y].includes(r[3]):r[3]===null
}
function scheduleScores23(simulate){
 if(simulate&&plan23[yr().day].kind==="N")simN24(plan23[yr().day].d)
 const h=yr()
 for(const {kind,d} of fixtures23(h.day)){
  const games=games23(kind,d),scores=kind==='L'?state.scores:kind==='C'?crownScores().scores:kind==='F'?state.tour.scores:(h.alt.scores??={})
  if(!games)throw Error('Faltan resultados de la fase anterior.')
  const values=games.map(([x,y],k)=>{
   if(h.res[kind+'-'+d+'-'+k])return null
   if(simulate&&scores[k]==null){
    const r=sim(x,y,out23(kind,d),kind)
    scores[k]=kind==='C'?r.slice(0,3):r
   }
   if(pro().v26&&simulate)rememberSim26(kind+'-'+d+'-'+k,scores[k],x,y,out23(kind,d)===9)
   return scores[k]
  })
  if(!simulate&&(values.includes(undefined)||!ready22(kind,d,games,values)))return false
 }
 for(const [id,{x,y}] of reservations23(h.day)){
  const p=pending13.find(a=>a.id===id)
  if(!p)throw Error('Reserva sin encuentro')
  if(simulate){h.late[id]??=sim(x,y,out23(p.kind,p.d),p.kind);if(pro().v26)rememberSim26(id,h.late[id],x,y,out23(p.kind,p.d)===9)}
  else if(!h.late[id]||!validLate23(p,h.late[id])||!keepDetail22(id,x,y,p.kind==='L'&&dates[p.d].c>=0?'K':p.kind))return false
 }
 return true
}
function commitGames23(){
 const h=yr()
 for(const {kind,d} of fixtures23(h.day)){
  const scores=kind==='L'?state.scores:kind==='C'?state.crown.scores:kind==='F'?state.tour.scores:h.alt.scores
  const values=games23(kind,d).map((_,k)=>scores[k]??null)
  if(kind==='L'){
   apply(d,values);state.days.push(values);state.scores={};state.bookings=(state.bookings||[]).filter(s=>!s.startsWith(d+':'))
  }else if(kind==='F'){
   tfApply(d,values,3);state.tour.days.push([state.days.length,values,3]);state.tour.scores={};state.heldF=[]
  }else if(kind==='C'){
   applyCrown(values);state.crown.days.push([state.tour?.days.length||0,values]);state.crown.scores={};state.heldC=[]
  }else{applyAlt23(values);h.alt.results.push(values);delete h.alt.scores}
 }
 for(const [id] of reservations23(h.day)){
  completeLate(id,h.late[id]);delete h.res[id];delete h.late[id]
 }
}
function step23(){
 const h=yr()
 if(h.phase===3){
  if(h.day===365)return startSeason()
  // El día ya está cerrado: una oportunidad más, sin repetir los procesos diarios.
  if(pro().v26)marketTick23(true)
  h.day++;h.phase=0;delete h.ready
  if(pro().v24&&monthEnds23.includes(h.day-1))convocar24()
 }else if(!h.phase){
  prepare23();h.phase=1
  if(pro().v26)marketTick23(false)
 }else if(h.phase===1){
  scheduleScores23(true)
  // Una respuesta por avance; las firmas esperan a que las actas estén cerradas.
  if(pro().v24||fixtures23(h.day).length||reservations23(h.day).length)marketTick23(false)
  h.phase=2
 }else{
  prepare23();if(!scheduleScores23(true)||!scheduleScores23(false))return false
  closing23=true
  try{
   const isLeague=fixtures23(h.day).some(v=>v.kind==='L'&&dates[v.d].c<0)
   const sport=fixtures23(h.day).length||reservations23(h.day).length
   recover23();commitGames23()
   if(plan23[h.day].kind==='N')cerrarN24(plan23[h.day].d)
   if(pro().v24)progressVenues()
   // leagueEnd procesa exactamente una oportunidad en la Liga (también al abrir/cerrar el mercado).
   if(!isLeague)marketTick23(true)
   if(sport||pro().v24)finish22(isLeague,true)
   else coachClose22()
   monthly23()
   if(pro().v24){if(isLeague){clasificacion25();if(pro().v26)boardNews26()}if(!pro().v26)multa24()}
   h.phase=3
  }finally{closing23=false}
 }
 if(pro().v283)tickPre283()
 return true
}
