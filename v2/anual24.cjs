const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=134
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed
 init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true
 function check(){
  persist13()
  const json=JSON.stringify(state),before=JSON.stringify(stats)
  restore(JSON.parse(json))
  assert.ok(before===JSON.stringify(stats),'global y ánimo en día '+yr().day)
  assert.ok(json===JSON.stringify(state),'guardado en día '+yr().day)
 }
 for(let t=1;t<=5;t++){
  enroll23(state.fav)
  assert.equal(lun24().pais.filter(i=>i>=0).length,25334)
  assert.equal(paisPool24.length,211)
  assert.equal(jornadaLun24.flat().length,5490)
  assert.equal(new Set(jornadaLun24.flat().map(([x,y])=>[Math.min(x,y),Math.max(x,y)].join('-'))).size,5490)
  assert.equal(plan23.filter(a=>a.kind==='N').length,55)
  assert.ok(ids.every(i=>C(i).ids.length<=35&&C(i).ids.length>=18&&squad(i).filter(p=>p.pos==='POR').length<=3))
  assert.equal(alt23.groups.length,10)
  assert.equal(cupFav.length,39)
  assert.equal(alt23.length,49)
  assert.equal(plan23.filter(v=>v.kind==='C').length,13)
  check()
  for(let n=1;n<=365;n++){
   const h=yr(),parts=fixtures23(n),x=parts[0]
   if(t===1&&x&&(x.kind==='L'&&(x.d===0||dates[x.d].c>=0)||x.kind==='F'&&(x.d===0||x.d>=39)||x.kind==='C'&&x.d===0))hold23(x.kind,x.d,0)
   const j=pro().j,prev=JSON.stringify(stats)
   if(plan23[n].kind==='N'&&plan23[n].d===0)lun24().scores[0]=[6,2,1]
   assert.ok(step23());assert.ok(step23())
   assert.equal(j,pro().j);assert.ok(prev===JSON.stringify(stats))
   if([1,2,35,177,313].includes(n))check()
   assert.ok(step23())
   assert.equal(yr().phase,3)
   assert(ids.every(i=>quota28(i)<=4&&quota28(i,true)<=4),'Cupos independientes en día '+n)
   if(n%50===0||n===365)console.log(t,n,pro().j,pending13.length,Math.min(...ids.map(i=>C(i).ids.length)))
   if(n%100===0||n===365||pending13.length&&n<40)check()
   if(n<365)assert.ok(step23())
  }
  assert.equal(pro().j,102);assert.equal(yr().monthLog.length,12)
  assert.ok(ids.every(i=>Number.isSafeInteger(C(i).cash)&&(!C(i).refi26||Number.isSafeInteger(C(i).refi26.left))))
  assert.equal(pending13.length,0);assert.ok(alt23.winner!=null&&cupFav.winner!=null&&champ!=null)
  assert.equal(log13.filter(a=>a.type==='cup').length,650)
  assert.ok(ids.every(i=>C(i).monthly23.length===12))
  assert.equal(crown?.events.length||0,t>1?13:0)
  const l=lun24(),before=l.groups.map(a=>a.slice())
  assert.equal(l.calls.length,12);assert.equal(l.rounds.length,55)
  assert.deepEqual(l.rounds[0][0],[6,2,1])
  assert.ok(l.groups.every((g,d)=>g.every(i=>l.table[i].g===(d===3?45:54))))
  const moved=pro().deals.filter(r=>r[0]===t&&r[4]>=0).map(r=>r[2])
  assert.equal(new Set(moved).size,moved.length)
  for(const group of [0,30,60,90]){
   const counts=new Map()
   for(const o of pro().mov24.concat(pro().offers).filter(o=>o.ventana24===group))counts.set(o.to,(counts.get(o.to)||0)+1)
   assert.ok(Math.max(...counts.values())<=15)
  }
  console.log('Deuda · clubes al cierre, mínimo, multas, tamaño JSON',ids.filter(i=>C(i).cash<0).length,Math.min(...ids.map(i=>C(i).cash)),sum(ids.map(i=>C(i).deuda24.length)),JSON.stringify(state).length)
  const players=P().filter(p=>p.apps),notes=sum(players.map(p=>p.marks)),apps=sum(players.map(p=>p.apps))
  console.log('Evaluación · temporada, media clubes, media Naciones, global medio, jugadores en 99, valor medio, fichajes',
   t,(notes/apps).toFixed(2),(sum(Object.values(l.players).map(a=>a[4]))/100/sum(Object.values(l.players).map(a=>a[0]))).toFixed(2),
   avg(players.map(p=>p.o)).toFixed(2),players.filter(p=>p.o===99).length,Math.round(avg(players.map(p=>p.v))),moved.length)
  const podium=tableAwards26(null,'*').prizes.map(x=>x[1]?.k)
  assert.ok(podium.every(Number.isInteger))
  const universal=performance27(t)
  assert.equal(universal.rows.reduce((n,r)=>n+r.pj,0),2*log13.length)
  assert.equal(universal.rows.reduce((n,r)=>n+r.g,0),universal.rows.reduce((n,r)=>n+r.p,0))
  for(const row of performance27(t,'league').rows)assert.equal(row.points,stats[row.i].p)
  startSeason();assert.equal(season(),t+1)
  assert(ids.every(i=>C(i).infra210.history.filter(a=>a.s===t).length===1),'Un registro de infraestructura por club y temporada')
  validate210()
  assert.deepEqual(performance27(t),universal)
  persist13();const after=JSON.stringify(state);restore(JSON.parse(after));assert.equal(JSON.stringify(state),after)
  assert.deepEqual(performance27(t),universal)
  const archived=pro().v26.awardHistory.at(-1)
  assert.equal(archived.season,t)
  assert.deepEqual(tableAwards26(archived,'*').prizes.map(x=>x[1]?.k),podium)
  for(let g=0;g<3;g++){
   assert.equal(l.groups[g].filter(i=>before[g+1].includes(i)).length,15)
   assert.equal(l.groups[g+1].filter(i=>before[g].includes(i)).length,15)
  }
 }
 console.log('OK · calendario anual, grupos, recuperación, impuestos y playoffs')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
