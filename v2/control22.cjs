// Casos de cierre de la versión 2.2. El juego se ejecuta con su propio catálogo.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js'].map(read)]
const els={},doc={getElementById:id=>els[id]??={showModal(){},close(){}}}
function tests(){
 let seed=42
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro();save=()=>persist13()
 const madrid=fifaIndex.get('243'),crotone=fifaIndex.get('110734')
 assert.equal(P().find(p=>fichas[p.k][0]===226604).i,fifaIndex.get('112670'))
 assert.deepEqual(squad(crotone).filter(p=>p.pos==='POR').map(p=>p.o),[49,48])
 assert.equal(ids.filter(i=>squad(i).filter(p=>p.pos==='POR').length===2&&squad(i).some(p=>p.pos==='POR'&&fichas[p.k][3]===-1)).length,75)
 assert.ok(ids.every(i=>C(i).cash>=teamValue(i)*.15))
 assert.ok(ids.every(i=>new Set(bestEleven22(i)).size===11))
 assert.ok(bestEleven22(madrid).includes(0)&&lineup(madrid,'L').includes(0))
 assert.equal(ticketRates.length,13);assert.equal(ticketRates[12],4)
 assert.ok(plan22(madrid,constructionPlans[0]).cost>plan22(crotone,constructionPlans[0]).cost)
 assert.equal(annualFee22(35000000,3),5250000)
 assert.equal(cents22(64.1-60.1),4)
 assert.deepEqual([50,51,56,61,66,71,76,81,86,91,96].map(priceOfTraining),[25000,75000,125000,200000,500000,750000,1000000,1500000,2250000,3500000,5000000])
 assert.equal(brave22(0,2,20),null);assert.equal(brave22(0,2,20.01),1)
 assert.equal(brave22(1,5,30.01),0);assert.equal(brave22(1,5,30),null)
 const p={pos:'MCD'}
 for(let j=0;j<10;j++)credit22(p,1,2,21,90,7,'MC')
 assert.equal(p.merit22,.25)
 assert.equal(Object.keys(bench22().at).length,651)
 assert.ok(staff22.length>=23378)
 assert.ok(staff22.every((a,k)=>coachValue22(k)<=Math.max(1,bench22().ceiling)))
 const dt=C(madrid).dt,initial=seed,game=sim(madrid,0,-1)
 const a=coachRating22(dt.k)
 coachGame22(madrid,0,-1,-15,0)
 assert.equal(dt.run,2);assert.equal(coachRating22(dt.k),a-1)
 seed=initial;assert.deepEqual(sim(madrid,0,-1),game)
 for(let n=0;n<4;n++)coachGame22(madrid,0,0,0,0)
 assert.ok(dt.offers.length)
 for(let n=0;n<3;n++)coachGame22(madrid,0,0,0,0)
 assert.notEqual(C(madrid).dt.k,dt.k)
 assert.equal(C(madrid).dt.run,0)
 const training=P()[0],begin=training.o,balance=C(madrid).cash
 assert.ok(queueTraining22(0));assert.equal(queueTraining22(0),false)
 assert.equal(training.o,begin);assert.equal(balance,C(madrid).cash)
 const [x,y]=pairs(0)[0],k=lineup(x,'L')[10]
 const original=JSON.stringify(stats)
 allSim();assert.equal(JSON.stringify(stats),original);assert.equal(pro().day22,0)
 const gameDay=(t,hold=-1)=>{
  const day=pairs(t).map((_,n)=>n===hold?null:[1,0,0,null])
  apply(t,day);state.days.push(day);state.scores={}
 }
 gameDay(0)
 assert.equal(training.o,begin+1)
 assert.equal(squad(madrid).find(p=>p.k===0)?.o,begin+1)
 const id=pairs(1).findIndex(z=>z.includes(x))
 assert.ok(id>=0)
 P()[k].ban.L=1
 gameDay(1,id)
 assert.equal(P()[k].ban.L,1)
 assert.ok(!lineup(x,'L').includes(k))
 const apps=P()[k].apps
 gameDay(2)
 assert.equal(P()[k].apps,apps);assert.equal(P()[k].ban.L,0)
 assert.ok(ids.every(i=>!excess22(i)))
 assert.ok(pro().deals.find(r=>r[4]===-1))
 gameDay(3);assert.equal(pro().day22,4)
 completeLate('L-1-'+id,[0,0,1,null])
 assert.equal(pro().day22,5)
 gameDay(4);assert.equal(pro().day22,6)
 assert.deepEqual(pro().dates22,[1,2,3,4,5,6])
 assert.ok(P().every(p=>p.o===cents22(p.o)&&p.m===cents22(p.m)))
 assert.ok(stats.every(p=>p.o===cents22(p.o)&&p.m===cents22(p.m)))
 assert.ok(ids.every(i=>squad(i).filter(p=>p.pos==='POR').length>=2))
 assert.ok(pro().deals.length>0)
 persist13()
 const stat=JSON.stringify(stats),saveState=JSON.stringify(state)
 restore(JSON.parse(saveState))
 assert.equal(stat===JSON.stringify(stats),true)
 assert.equal(saveState===JSON.stringify(state),true)
 for(const view of [19,23,26,27,28,29,30,31,32,33,34])go(view)
 const c=C(madrid)
 for(const p of P().filter(p=>p.i<0).slice(0,26-c.ids.length))addFree22(p,madrid)
 const each=Math.round(Math.max(...squad(madrid).map(p=>p.v))*.05*2),before=c.cash
 penalty22();penalty22()
 assert.equal(c.cash,before-each*2)
 const freeGK=squad(crotone).filter(p=>p.pos==='POR').sort((a,b)=>a.o-b.o)[0]
 const xi=lineup(crotone,'L'),reserve=squad(crotone).find(p=>p.pos!=='POR'&&!xi.includes(p.k))
 if(!xi.includes(freeGK.k)&&reserve){
  freeGK.m=reserve.m=50;freeGK.idleGames22=reserve.idleGames22=0
  playTeam(crotone,'L',0,0,0,null,{xi,fixed:true})
  assert.equal(freeGK.m,49.8);assert.equal(reserve.m,49)
 }
 sports22(madrid,1e9,'Prueba',5);sports22(madrid,1e9,'Otra',5)
 assert.equal(c.sport22,80000000)
 console.log('OK · 2.2 · calendario, DT sin efecto, contrato, actas, cupos, multas, patrocinio y entrenamiento diferido')
}
new Function('assert','document','confirm',code.join('\n')+'\nreturn ('+tests.toString()+')()')(assert,doc,()=>true)
