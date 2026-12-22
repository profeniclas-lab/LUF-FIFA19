const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){this.open=true},close(){this.open=false}}}
const test=function(){
 let seed=89339
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed
 init();initializePro();save=()=>persist13()
 const top=pro().record.top.slice(),games=pairs(0),[x,y]=games[0]
 assert.equal(top.length,15)
 assert.ok(top.every(i=>div(i)===1))
 assert.ok(top.every((i,n)=>!n||stats[top[n-1]].o>=stats[i].o))
 saveIdentity(x,'<DT>','Estadio "Norte"',y)
 assert.ok(coach20(x).includes('&lt;DT>'))
 assert.ok(venueName20(x).includes('&quot;'))
 const xi=lineup(x,'L'),scores=games.map(()=>[1,0,0,null])
 scores[0]=null
 scores[1]=[3,1,0,null]
 apply(0,scores);state.days.push(scores)
 assert.equal(C(x).recent.length,0)
 assert.equal(C(games[1][0]).recent.length,1)
 assert.equal(pro().record.days['L1-0'].waiting,1)
 assert.equal(sum(P().map(p=>p.ideal||0)),12*11)
 assert.ok(individualNews(allReports[0]).includes('Selección provisional'))
 function restoreSame(){
  persist13()
  const copy=JSON.stringify(state)
  restore(JSON.parse(copy))
  assert.equal(JSON.stringify(state)===copy,true,'Guardado estable')
 }
 restoreSame()
 pro().details['L-0-0']=[{xi,fixed:true,events:[['gol',xi[10],1,xi[7]],['gol',xi[10],30,xi[7]],['gol',xi[10],80,null]]},null]
 completeLate('L-0-0',[3,0,1,null])
 assert.equal(C(x).recent[0][8]&2,2)
 assert.ok(matchSheets20(x).includes('3–0'))
 assert.equal(sum(P().map(p=>p.ideal||0)),13*11)
 for(const s of Object.values(pro().record.days)){
  assert.equal(new Set(s.xi).size,11)
  assert.ok(s.picks.every(indices=>indices.length<=3))
  assert.ok(s.xi.every((j,n)=>positions[s.rows[j][2]]===positions[n]))
 }
 assert.ok(individualNews(allReports[0]).includes('Primer triplete'))
 assert.ok(individualNews(allReports.at(-1)).includes('Once ideal'))
 const before=pro().record.days['L1-0'].xi.map(idx=>pro().record.days['L1-0'].rows[idx][0])
 restoreSame()
 assert.ok(before.every(k=>P()[k].ideal===1&&P()[k].honours.length===1))
 const t=top.find(j=>j!==x)
 const simple=[[xi[0],90,7,0,0,0,0,0,0]]
 registerSide(x,t,'L-0-2',0,[0,1,0,null],simple)
 for(let i=0;i<21;i++)registerSide(x,seedOrder[612],'L-0-'+(i+3),1,[0,1,0,null],simple)
 assert.equal(C(x).recent.length,20)
 assert.equal(C(x).historic.length,2)
 assert.ok(C(x).historic.some(row=>row[8]&1))
 assert.ok(C(x).historic.some(row=>row[8]&2))
 focus20=x
 const guest=C(y).ids[1]
 targetPlayer(guest);box.close()
 assert.deepEqual(C(x).targets,[guest]);assert.equal(C(y).targets.length,0)
 comparison21=[guest,xi[0]]
 go(32)
 assert.ok(app.innerHTML.includes('Por desarrollar'))
 restoreSame()
 const probe={...P()[guest],idealWindow:14},global=probe.o
 openValuation(probe)
 assert.equal(probe.v,Math.round(intrinsicPrice(probe)*1.10))
 assert.equal(probe.o,global)
 assert.equal(probe.idealWindow,0)
 openValuation(probe)
 assert.equal(probe.v,intrinsicPrice(probe))
 pro().grace22=0;pro().offers=[]
 const candidates=ids.filter(i=>C(i).ids.length<24&&C(i).ids.length>18)
 const [a,b,c,d]=candidates
 for(const i of ids){C(i).auto=false;C(i).accept=false}
 for(const i of candidates){C(i).cash=200000000;stats[i].o=85}
 const from=seedOrder.at(-1)
 const early=squad(from).find(p=>p.pos!=='POR'&&eligible(from,p,null))
 early.years=1
 const start=C(a).cash,seller=C(from).cash
 assert.ok(offer(a,early.k,1000000))
 assert.equal(early.i,from)
 assert.equal(C(a).cash,start)
 assert.equal(pro().early.length,1)
 pro().early[0].approved=true
 const feeEarly=bonusOf(pro().early[0])+annualFee22(early.v)
 Math.random=()=>.999
 leagueEnd(30)
 assert.equal(early.i,a)
 assert.equal(C(a).cash,start-1000000-feeEarly)
 assert.equal(C(from).cash,seller+1000000)
 assert.equal(pro().offers[0].status,'Aceptada')
 assert.equal(pro().early.length,0)
 const free=P().find(p=>p.i===-1&&p.pos!=='POR')
 free.v=35000000
 assert.equal(offer(b,free.k,0,null,6999999),false)
 assert.equal(offer(b,free.k,0,null,14000001),false)
 assert.ok(offer(b,free.k,0,null,7000000))
 assert.ok(offer(c,free.k,0,null,14000000))
 settle()
 assert.equal(free.i,c)
 assert.equal(free.v,70000000)
 assert.equal(C(b).cash,200000000)
 assert.equal(C(c).cash,184250000)
 assert.equal(pro().offers.at(-2).status,'Rechazada')
 const player=squad(seedOrder.at(-2)).find(p=>p.pos!=='POR'&&eligible(p.i,p,null))
 player.v=35000000;player.request=true
 const origin=player.i,prev=C(origin).cash
 C(d).cash=45000000
 assert.equal(offer(d,player.k,35000000,null,10500000),false)
 C(d).cash=50000000
 assert.equal(offer(d,player.k,35000000,null,10500001),false)
 assert.equal(offer(d,player.k,35000000,null,5249999),false)
 assert.ok(offer(d,player.k,35000000,null,10500000))
 decide(pro().offers.at(-1),true,true)
 assert.equal(player.v,52500000)
 assert.equal(player.i,d)
 assert.equal(C(d).cash,2750000)
 assert.equal(C(origin).cash,prev+35000000)
 assert.equal(C(d).ledger.at(-1)[5],'primas')
 assert.deepEqual(swapPrices(40000000,20000000,10000000),[40000000,25000000])
 assert.deepEqual(swapPrices(20000000,40000000,-10000000),[25000000,40000000])
 const [one,two]=candidates.slice(5,7)
 const big=squad(one).find(p=>p.pos!=='POR'&&squad(two).some(q=>p.pos===q.pos))
 const small=squad(two).find(p=>p.pos===big.pos)
 big.v=40000000;small.v=20000000
 big.request=small.request=true
 C(two).cash=17999999
 assert.equal(offer(two,big.k,10000000,small.k),false)
 C(two).cash=200000000
 assert.ok(offer(two,big.k,10000000,small.k))
 decide(pro().offers.at(-1),true,true)
 assert.equal(big.i,two)
 assert.equal(small.i,one)
 assert.equal(C(two).cash,180000000)
 assert.equal(C(one).cash,205000000)
 assert.equal(big.v,40000000);assert.equal(small.v,25000000)
 assert.equal(C(two).ledger.findLast(m=>m[5]==='primas')[3],-8000000)
 assert.equal(C(one).ledger.findLast(m=>m[5]==='primas')[3],-4000000)
 console.log('OK · historial, aplazados, distinciones, edición, objetivos, comparador, preofertas, primas, competencia por libres e intercambios')
}
new Function('assert','document','confirm',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true)
