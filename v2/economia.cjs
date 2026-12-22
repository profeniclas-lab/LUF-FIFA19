const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
const tests=async function(){
 state.seed=1724
 init();initializePro()
 save=()=>persist13()
 const a=ids.find(i=>nameOf(i)==='Real Madrid'),b=ids.find(i=>nameOf(i)==='Al Nassr'),fid=teams[a][3]
 const books=valueSnapshot(),q=contract(a,books)
 assert.equal(q.pct,40)
 assert.equal(q.sponsor,2481295)
 assert.equal(contract(b,books).sponsor,738515)
 const biggest=squad(a)[0]
 biggest.v+=10000000
 assert.equal(contract(b,valueSnapshot()).solidarity,373054.5)
 biggest.v-=10000000
 award(a,-.5,17)
 assert.equal(contract(a,books).pct,39.5)
 award(a,.5,-17)
 assert.deepEqual(ticketRates,[68,52,41,33,28,24,20,17,15,12,9,6,4])
 const ranks=ticketRates.map((_,d)=>rank(d+1))
 pro().stadiums[fid]=85000
 assert.equal(gateFor(a,b,'L',0,ranks).total,4046000)
 const projection=gateFor(a,b,'K',dates.findIndex(v=>v.c===7),ranks)
 assert.equal(projection.percent,90)
 assert.equal(projection.receipts[0],Math.round(projection.total*.6))
 const final=gateFor(a,b,'K',dates.findIndex(v=>v.c===9),ranks)
 assert.equal(Math.abs(final.receipts[0]-final.receipts[1])<=1,true)
 for(let n=1;n<=10;n++){
  recordFans({x:a,y:b,r:[0,1],t:0})
  if(n===3)assert.equal(formAttendance(fanState[a]),-8)
  if(n===5)assert.equal(formAttendance(fanState[a]),-20)
 }
 assert.equal(formAttendance(fanState[a]),-25)
 recordFans({x:a,y:b,r:[0,5],t:0})
 assert.equal(formAttendance(fanState[a]),-35)
 assert.equal(gateFor(a,b,'L',0,ranks).percent,35)
 recordFans({x:a,y:b,r:[1,0],t:0})
 assert.equal(formAttendance(fanState[a]),0)
 resetFans()
 const input='id_club_fifa\tcapacidad\n'+fid+'\t92000'
 for(const bad of [input+'\n'+fid+'\t1',input+'\n123456789\t32',input+'x',input+'\n1\t0'])assert.throws(()=>parseCapacityTSV(bad))
 const all=Object.keys(pro().stadiums)
 assert.equal(all.length,651)
 const day=pairs(0).map(()=>[0,1,1,null])
 day[0]=null
 apply(0,day);state.days.push(day)
 const home=pairs(0)[1][0],first=pairs(0)[0][0]
 const original=JSON.stringify(C(home).ledger)
 const gate=C(home).ledger.find(m=>m[5]==='entradas')
 assert.equal(gate[6][1],venue(home))
 const statsBefore=JSON.stringify(stats)
 await importSeats({files:[{text:async()=>input+'\n'+(teams[home][3]===fid?teams[b][3]:teams[home][3])+'\t63000'}]})
 assert.equal(venue(a),92000)
 assert.equal(JSON.stringify(stats),statsBefore)
 assert.equal(JSON.stringify(C(home).ledger),original)
 const saved=JSON.parse(JSON.stringify(state))
 restore(saved)
 assert.equal(venue(a),92000)
 assert.equal(JSON.stringify(C(home).ledger),original)
 const old=JSON.parse(JSON.stringify(state))
 delete old.pro.stadiums
 old.pro.clubs[first].ledger.push([1,1,'Plantel · 0,5 %',-50,0])
 restore(old)
 assert.ok(venue(first)>0)
 completeLate('L-0-0',[0,1,1,null])
 assert.equal(C(first).ledger.filter(m=>m[2].startsWith('Plantel')).length,1)
 assert.equal(C(first).ledger.filter(m=>m[5]==='principal').length,1)
 console.log('OK · importación parcial, historial, aplazados anteriores y pagos por partido')
 assert.equal(awardRate(1,true,true),6)
 assert.equal(awardRate(5,true,false),4)
 assert.equal(awardRate(6,true,false),3)
 assert.equal(awardRate(20,true,false),3)
 assert.equal(awardRate(21,true,false),0)
 assert.equal(awardRate(2,false,false),1)
 assert.equal(sportTarget(a).goal,null)
 assert.equal(sportTarget(seedOrder[1]).goal,1)
 assert.equal(sportTarget(seedOrder[9]).goal,7)
 const before=C(a).cash
 for(let cup=0;cup<10;cup++)cupSponsor(a,cup,books.world,50)
 assert.equal(C(a).cash-before,8974895)
 const compare=kind=>{const start=C(a).ledger.length
  roundBegin(kind,0,[[a,b]],[[1,0,0,null]])
  const matches=C(a).ledger.slice(start)
  return matches.find(m=>m[5]==='premio')[3]
 }
 state.fav=ids.slice(0,120)
 tfStart()
 const regular=compare('L')
 for(const kind of ['F','C'])assert.ok(Math.abs(compare(kind)*2-regular)<=1)
 console.log('OK · patrocinio, asistencia, Copa acumulativa y escala de premios')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+tests.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)}).catch(e=>{console.error(e);process.exitCode=1})
