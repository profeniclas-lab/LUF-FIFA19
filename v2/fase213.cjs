const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=213;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 save=()=>persist13();backup=()=>{};render=()=>{}
 state.seed=seed;init();initializePro();state.fav=ids.slice(0,32);state.setup23=true;enroll23(state.fav)
 const copy=x=>JSON.parse(JSON.stringify(x)),serialize=x=>JSON.stringify(x)
 const sports=()=>serialize([stats,series,fanState,log13,runs12,forms12,pending13,events,cupFav?.table,alt23?.table])
 const created=Object.keys(state.rivals213)
 assert.equal(Object.keys(classicNames).length,102)
 assert(Object.keys(classicNames).every(k=>level(...k.split('-').map(Number),0)===3))
 assert(ids.every(i=>rivalKeys213().some(k=>k.split('-').map(Number).includes(i)&&level(...k.split('-').map(Number),0)>0)))
 assert.equal(proposals26().length,0)
 // Test exact gross, net, ticket, threshold, split and ledger for each competition.
 const x=group(13)[0],y=group(13)[1],ranks=ticketRates.map((_,d)=>rank(d+1)),initial=venue(x),originalWork=C(x).work
 for(const capacity of [4999,5000,9999,10000,14999,15000,16000]){
  pro().stadiums[teams[x][3]]=capacity
  const rate=capacity<5000?.25:capacity<10000?.20:capacity<15000?.15:0
  for(const kind of ['L','K','F','A','C']){
   const d=kind==='K'?dates.findIndex(v=>v.c===0):0,q=gateFor(x,y,kind,d,ranks)
   const expectedCap=kind!=='L'&&rate?15000:capacity
   assert.equal(q.cap,expectedCap)
   assert.equal(q.price,kind==='L'?4:25)
   assert.equal(q.total,q.crowd*q.price)
   const rent=kind==='L'?0:Math.round(q.total*rate)
   const share=kind==='L'?100:kind==='K'?60:70
   assert.equal(q.rental??0,rent);assert.equal(sum(q.receipts),q.total-rent)
   assert.equal(q.receipts[0],Math.round((q.total-rent)*share/100))
   if(rent){assert.equal(sum(q.rentShares),rent);assert.equal(sum(q.grossReceipts),q.total)}
   assert.equal(venue(x),capacity)
  }
 }
 pro().stadiums[teams[x][3]]=6000;pro().stadiums[teams[y][3]]=8000
 for(const [kind,d] of [['K',dates.findIndex(v=>v.c===9)],['F',cupFav.length+3],['A',alt23.length+3]]){
  const q=gateFor(x,y,kind,d,ranks)
  assert.equal(q.cap,15000);assert.equal(q.rate,.2)
  assert.equal(q.receipts[0],Math.round(q.net/2));assert.equal(sum(q.receipts),q.net)
 }
 const q=gateFor(x,y,'F',0,ranks),book=valueSnapshot()
 for(const [n,i,j] of [[0,x,y],[1,y,x]]){
  const before=C(i).ledger.length;payMatch(i,n,j,'F',0,0,book,q)
  const ledger=C(i).ledger.slice(before),entries=ledger.filter(m=>['entradas','alquiler213'].includes(m[5]))
  assert.equal(entries.length,2);assert.equal(sum(entries.map(m=>m[3])),q.receipts[n])
  assert.equal(entries[1][3],-q.rentShares[n]);assert.equal(entries[0][6][1],15000)
  assert(financeLedger(i).includes('Alquiler de estadio'))
 }
 // Works do not trigger rental if the registered venue is at least 15,000.
 pro().stadiums[teams[x][3]]=15000;C(x).work={}
 assert.equal(gateFor(x,y,'F',0,ranks).cap,13500)
 C(x).work=originalWork;pro().stadiums[teams[x][3]]=initial
 // A higher division's ticket remains unchanged.
 const top=group(1)[0];assert.equal(gateFor(top,y,'K',dates.findIndex(v=>v.c===0),ranks).price,68)
 console.log('OK · alquiler: 7 umbrales, 5 competiciones, 3 finales neutrales, reparto, registro separado, entrada mínima y obras')
 // Create an earlier-format game with actual completed rounds in L, F and A.
 delete state.rivals213;refreshRivals()
 while(!journal.includes('F')||!journal.includes('A'))assert(step23())
 persist13();const old=copy(state),oldSports=sports(),oldLog=copy(log13)
 restore(copy(old));assert.equal(sports(),oldSports)
 const migrated=copy(state),after=copy(state)
 assert(Object.keys(after.rivals213).length>=created.length-10)
 assert(Object.values(after.rivals213).every(r=>r.levels[0][0]===old.steps.length))
 delete after.rivals213
 for(const [i,c] of after.pro.clubs.entries())c.archRival=old.pro.clubs[i].archRival
 assert.deepEqual(after,old)
 assert.equal(serialize(log13),serialize(oldLog))
 const next=state.rivals213
 assert.equal(level(470,620,state.days.length),2)
 // Manual adjustments also take effect at the next closure, never in the past.
 setDerby(470,620,0);assert.equal(level(470,620,state.days.length),0)
 persist13();const beforeReload=serialize(state),oldReplay=sports()
 restore(JSON.parse(beforeReload));assert.equal(serialize(state),beforeReload);assert.equal(sports(),oldReplay)
 assert.equal(level(470,620,state.days.length),0)
 assert.equal(carryRivals213(state)['470-620'].levels[0][1],0)
 const count=journal.length
 while(journal.length===count)assert(step23())
 persist13();const future=serialize(state),futureSports=sports()
 restore(JSON.parse(future));assert.equal(serialize(state),future);assert.equal(sports(),futureSports)
 assert.equal(fifaSnapshot29().errorCount,0)
 console.log('OK · activación desde cierre '+old.steps.length+'; '+Object.keys(next).length+' rivalidades; partidas previas, ajustes, cierre futuro, recarga, progreso y exportación intactos')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\n('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
