const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=2101;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro(true);save=()=>persist13();backup=()=>{};render=()=>{};state.fav=ids.slice(0,32);state.setup23=true;enroll23(state.fav)
 const l=lun24()
 // Abrir la versión anterior no introduce noticias retroactivas ni cambia el guardado.
 delete l.news211;persist13();const previous=JSON.stringify(state)
 restore(JSON.parse(previous));assert.equal(JSON.stringify(state),previous)
 assert(!lun24().news211)
 const player=lun24().calls.at(-1).flat().map(k=>P()[k]).find(p=>p.i>=0)
 const i=player.i,k=player.k,n=lun24().pais[k]
 pro().mis24=[i]
 const preRead=JSON.stringify(state),seedRead=seed
 assert(currentCalls211().some(a=>a[0]===k))
 assert(mineCallups211().includes('api.fifa.com/api/v3/picture/flags-sq-2/'))
 assert(byTournament20(player).includes(nNombre24(n)))
 assert(careerRows211(player).includes(nNombre24(n)))
 assert(newsNations211().includes('sin instantánea histórica'))
 assert(clubCallups211(i).includes('Convocados a selecciones'))
 assert.equal(JSON.stringify(state),preRead);assert.equal(seed,seedRead)
 // La convocatoria y la fecha se toman del motor, no de alineaciones inventadas.
 recordNationNews211('call',0,currentCalls211())
 const call=lun24().news211[0]
 assert(call.rows.some(r=>r[0]===k&&r[1]===i))
 const before=JSON.stringify(call)
 recordNationNews211('call',0,currentCalls211())
 assert.equal(lun24().news211.length,1)
 // Avanzar el calendario real hasta la primera fecha internacional.
 let ownershipAtClose
 while(!lun24().rounds.length){ownershipAtClose=P().map(p=>p.i);assert(step23())}
 const news=lun24().news211,entry=news.find(e=>e.kind==='match')
 assert(entry&&entry.index===0)
 const actual=new Map()
 lun24().actas[0].forEach((m,j)=>m.forEach((rows,side)=>rows.forEach(r=>{
  // Las firmas posteriores al acta no cambian la instantánea publicada.
  if(ownershipAtClose[r[0]]===i)actual.set(r[0],{r,j,side})
 })))
 assert(actual.size>0)
 for(const [key,{r,j,side}] of actual){
  const item=entry.rows.find(a=>a[0]===key)
  assert(item);assert.deepEqual(item.slice(8,13),[r[1],r[2],r[3],r[4],r[6]??null])
  assert.equal(item[14],r[7]??null);assert.equal(item[13],j);assert.equal(item[6],lun24().rounds[0][j][side])
 }
 for(const row of entry.rows)if(!actual.has(row[0]))assert(row[8]===0||row[8]===null)
 assert.equal(JSON.stringify(call),before)
 assert(newsNations211().includes('Rendimiento en la fecha de selecciones'))
 assert(performanceTable211(entry).includes('actaN24('))
 assert(byTournament20(P()[actual.keys().next().value]).includes('Liga Universal de Naciones'))
 const key=actual.keys().next().value,p=P()[key]
 const stored=JSON.stringify(entry)
 // Una transferencia o cambio de Mis clubes no cambia las noticias publicadas.
 const clubBefore=p.i;p.i=ids.find(j=>j!==i);pro().mis24=[]
 assert.equal(JSON.stringify(entry),stored);assert(performanceTable211(entry).includes(place20(i)))
 p.i=clubBefore;pro().mis24=[i]
 // Noticias mezcladas sin duplicar entradas ni consumir azar del simulador.
 headline26(p,'Lesiones','Lesión de prueba 211',20);headline26(p,'Contratos','Contrato de prueba 211',20)
 const feed=playerNewsMix211(),keys=feed.map(n=>JSON.stringify([n.s,n.d,n.k,n.type,n.text]))
 assert.equal(new Set(keys).size,keys.length)
 const randomBefore=seed
 assert.deepEqual(playerNewsMix211(),feed);assert.equal(seed,randomBefore)
 assert(!newsPlayers26().includes('newsFilters292'))
 assert(newsPlayers26().includes('playerNewsLink211'))
 // Un acta de la misma fecha, rival y marcador se abre directamente.
 const e=log13.find(x=>x.x===i||x.y===i)||log13[0],idx=log13.indexOf(e)
 assert(newsScore211(e,idx).includes('openNewsActa211('+idx+')'))
 openNewsActa211(idx);assert(box.innerHTML.includes('actaTitle211')&&box.innerHTML.includes('<details open>'))
 const saved=JSON.stringify(entry)
 persist13();const snapshot=JSON.stringify(state)
 restore(JSON.parse(snapshot));assert.equal(JSON.stringify(state),snapshot);assert.equal(JSON.stringify(lun24().news211.find(n=>n.kind==='match')),saved)
 // Agregar una temporada histórica con estadísticas registradas, sin reconstruir OVR.
 const data=lun24().players[key],originalHistory=state.history,arch=pro().archives
 state.history=[{}];pro().archives=[P().map(a=>[a.i,a.o,a.apps,a.min,a.g,a.a,average20(a)])]
 lun24().history.push({season:1,players:{[key]:data}})
 const html=careerRows211(P()[key])
 assert.equal((html.match(/nationLabel211/g)||[]).length,2)
 // Entre temporadas el objeto nacional todavía contiene el año cerrado.
 // No presentarlo como estadísticas o convocatoria de la nueva temporada.
 const yearCalendar=state.year23;delete state.year23
 assert.equal(currentCalls211().length,0)
 assert(mineCallups211().includes('Pendiente'))
 assert.equal(rendimiento25(P()[key],'N',0),null)
 assert.equal((careerRows211(P()[key]).match(/nationLabel211/g)||[]).length,1)
 state.year23=yearCalendar
 state.history=originalHistory;pro().archives=arch;lun24().history.pop()
 console.log('OK · LUF 2.10.1: copia anterior idéntica, convocatoria, actas reales, suplentes, estadísticas, noticias, historia y restauración')
}
new Function('assert','document','localStorage','confirm','alert',code.join('\n')+'\n('+test.toString()+')()')(assert,doc,{getItem:()=>null,setItem(){}},()=>true,()=>{})
