const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=260
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed
 init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 assert(active26())
 assert.equal(climate26('Noruega','Brasil',1),3)
 assert.equal(climate26('Finlandia','España',60-1),2)
 assert.equal(climate26('Suecia','Inglaterra',340),1)
 assert.equal(climate26('Noruega','Finlandia',1),0)
 assert.equal(climate26('Islandia','Portugal',190),0)
 assert.equal(climate26('Arabia Saudita','Noruega',190),3)
 assert.equal(climate26('Ecuador','Finlandia',1),2)
 assert.equal(climate26('Rusia','Brasil',2),3)
 assert.equal(climate26('Brasil','Rusia',200),2)
 assert.equal(climate26('Rusia','Brasil',2,true),0)
 assert(paises24.every(([n])=>paises24.every(([m])=>climate26(n,m,1)>=0&&climate26(n,m,1)<=3)))
 // Marcadores con la fecha y el cierre correcto, incluida una reserva.
 const [x,y]=pairs(0)[0],z=pairs(0)[1][0]
 miClub24(z,true);assert(dayClub26(z).includes('Pendiente de simulación'))
 hold23('L',0,0);const prev=JSON.stringify(stats),cash=C(z).cash
 step23();step23()
 assert.equal(yr().phase,2);assert.equal(JSON.stringify(stats),prev);assert.equal(C(z).cash,cash)
 assert(dayClub26(z).includes('Simulado provisional'))
 const raw=JSON.stringify(state);restore(JSON.parse(raw));assert.equal(JSON.stringify(state),raw)
 const original=pro().v26.original['L-0-1'].slice(),hand=handicap26(original)
 state.scores[1]=[hand[0]+2,hand[1]+1,1,null,z]
 pro().v26.manual['L-0-1']={club:z,mode:'difference',original,final:state.scores[1].slice(0,2)}
 assert(dayClub26(z).includes('Manual provisional'));assert.deepEqual(pro().v26.original['L-0-1'],original)
 assert(step23());assert(dayClub26(z).includes('Cerrado'));assert.equal(personal26().filter(a=>a[0]===z).length,1)
 assert(pending13.some(a=>a.x===x&&a.y===y))
 assert(Object.keys(pro().v26.award).some(k=>k.startsWith('L')))
 assert(!pro().v26.original['L-0-1'])
 {
 // Solo lectura, instantáneas por torneo y once sin duplicados.
 const phase2=JSON.stringify(state),ranking=tableAwards26(null,'*')
 assert.ok(ranking.count>100 && awardsPanel26().includes('BALÓN DE ORO'))
 assert.equal(new Set(ranking.eleven.map(x=>x[1]?.k)).size,11)
 assert.equal(ranking.eleven.filter(x=>x[1]).length,11)
 assert.equal(ids.filter(i=>venueData(i)[1].startsWith('_')&&!nombresSedes26[teams[i][3]]).length,0)
 assert.equal(venueName20(470),'Glanford Park');assert.equal(venueName20(421),'Kenilworth Road')
 const suggestions=proposals26()
 assert(!suggestions.some(([x,y])=>x===470&&y===620))
 assert.equal(level(470,620,state.days.length),2)
 assert.equal(JSON.stringify(state),phase2)
 const [u,v]=Object.entries(state.rivals213).find(([k,r])=>r.levels.at(-1)[1]===1.5)[0].split('-').map(Number)
 setDerby(u,v,1.5);assert.equal(level(u,v,state.days.length),1.5)
 assert(!proposals26().some(([x,y])=>derbyKey(x,y)===derbyKey(u,v)))
 const starPlayer=P()[ranking.prizes[0][1].k]
 for(let j=0;j<2;j++)headline26(starPlayer,'Contratos','prueba de renovación',80)
 assert.equal(pro().v26.feed.Contratos.filter(n=>n.text==='prueba de renovación').length,1)
 archiveAwards26();const past=pro().v26.awardHistory.at(-1)
 assert.deepEqual(tableAwards26(past,'*'),ranking)
 persist13();restore(JSON.parse(JSON.stringify(state)))
 assert.equal(level(u,v,state.days.length),1.5)
 restore(JSON.parse(phase2))
 console.log('OK · Fase 2: once, premios, archivo, sedes, titulares y rivalidades')
 }
 // Migración a partir de una estructura anterior, con saldo y estadísticas intactos.
 persist13();const old=JSON.parse(JSON.stringify(state));delete old.pro.v26
 const ledger=JSON.stringify(old.pro.clubs.map(c=>c.ledger)),scores=JSON.stringify(old.days),before=old.pro.clubs.map(c=>c.cash)
 restore(old)
 assert(active26());assert.equal(JSON.stringify(state.days),scores)
 assert.deepEqual(pro().clubs.map(c=>c.cash),before);assert.equal(JSON.stringify(pro().clubs.map(c=>c.ledger)),ledger)
 // La multa es el primer movimiento, no el gasto de la plantilla.
 const i=ids.find(i=>nameOf(i).includes('Luton'))
 C(i).cash=-14282;C(i).debtBase26=-14282
 let len=C(i).ledger.length
 debtStart26(i,0,0,1,0,pro().j)
 assert.equal(C(i).ledger[len][3],-714);assert.equal(C(i).cash,-14996);assert.equal(C(i).ledger[len][5],'multa24')
 C(i).cash=-259434;C(i).debtBase26=-259434;len=C(i).ledger.length
 debtStart26(i,0,1,0,30,pro().j)
 assert.equal(C(i).ledger[len][3],-12972);assert.equal(C(i).ledger[len+1][3],7783)
 C(i).cash=-1000;C(i).debtBase26=-8000;len=C(i).ledger.length
 debtStart26(i,0,0,4,0,pro().j);assert.equal(C(i).ledger[len][3],-50)
 C(i).cash=100;len=C(i).ledger.length;debtStart26(i,0,0,4,0,pro().j);assert.equal(C(i).ledger.length,len)
 const principal=Math.ceil(teamValue(i)*.5);C(i).cash=-principal;C(i).refiYear26=0;delete C(i).refi26
 assert(refinance26(i));assert.equal(C(i).cash,0);assert.equal(C(i).refi26.left,Math.round(principal*1.1))
 const payment=Math.round(C(i).refi26.left/100);debtStart26(i,0,0,0,0,pro().j);assert.equal(C(i).refi26.matches,99);assert.equal(C(i).cash,0);assert.equal(C(i).refi26.due,payment);C(i).cash=payment;repay26(i);assert.equal(C(i).cash,0);assert.equal(C(i).refi26.due,0)
 // Precio de reserva, vendedor único y segunda propuesta del comprador.
 const to=1;C(to).cash=1e9;C(to).buy=0;pro().offers=[]
 const p=P().find(p=>p.i>=0&&p.i!==to&&p.o<70&&p.o>=60&&p.rol24===0&&!p.moved&&eligible(p.i,p,null)&&eligible(to,null,p))
 assert(p);p.sale23=0;p.years=3;p.request=false;C(p.i).cash=10000000
 assert(priceRatio26(to,p,null)>=.50)
 assert(offer(to,p.k,Math.round(p.v*.2)))
 const o=pro().offers[0],price=Math.round(p.v*sellerRatio(to,p,false,null))
 C(p.i).accept=true;C(to).auto=false
 marketTick23(false);assert.equal(o.counter26,price)
 assert(!counter26(o,price+1));assert(counterReply26(o,price));assert(!counterReply26(o,price))
 const initialOwner=p.i;p.request=true
 marketTick23(false);assert.equal(o.stage23,1)
 // El universo ampliado cambia la secuencia de sorteos del mercado. Aislar
 // la rama de aceptación para verificar las etapas, no un resultado aleatorio.
 assert(playerBid282(o).chance>0)
 const rng=Math.random;Math.random=()=>0
 try{marketTick23(false)}finally{Math.random=rng}
 assert.equal(o.stage23,2);assert.equal(p.i,initialOwner)
 marketTick23(true);assert.equal(o.status,'Aceptada');assert.equal(p.i,to)
 concretadas26=true;assert(central25().includes('Solo concretadas'));assert(central25().includes('Comprador|')===false)
 // Distintos futbolistas cubren cada puesto. Una contratación pendiente cuenta.
 const sc=ids.find(i=>nameOf(i).includes('Scunthorpe')),cover=cover26(sc)
 assert.equal(new Set(cover.fill.filter(Boolean).map(p=>p.k)).size,cover.fill.filter(Boolean).length)
 const first=roleNeeds26(sc)[0];assert(first.priority>=0)
 assert.equal(releaseFee26({v:1000000,years:3}),150000)
 const beforePrice=p.v;p.formIndex26=1;p.expiryDiscount26=0;p.valuePeriod26=[900,900*8,10,0];p.available26=10;p.age=21;p.years=3
 valuation26(p,30);assert.equal(p.formIndex26,1.08)
 p.formIndex26=1.29;p.valuePeriod26=[900,900*8,10,0];p.available26=10;valuation26(p,30);assert.equal(p.formIndex26,1.3)
 p.formIndex26=.71;p.years=1;p.valuePeriod26=[900,900*5,10,0];valuation26(p,60);assert.equal(p.formIndex26,.7)
 assert(beforePrice>0)
 const ranking=Array.from({length:13},(_,k)=>rank(k+1)),j=ids.find(j=>j!==sc&&stats[j].o>=stats[sc].o+20)
 if(j!=null)assert.equal(attendance26(sc,j,ranking,-1,0,'L'),100)
 assert.equal(attendance26(sc,1,ranking,9,0,'K'),100)
 assert(ids.every(i=>C(i).board26?.rank>=1))
 persist13();const snap=JSON.stringify(state);restore(JSON.parse(snap));assert.equal(JSON.stringify(state),snap)
 console.log('OK · LUF 2.6: clima, resultado provisional, reserva, migración, deuda, refinanciación, negociación, cobertura, valor, aforo y directiva')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
