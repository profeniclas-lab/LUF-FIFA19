const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){this.open=true},close(){this.open=false}}}
const test=function(){
 init();initializePro();save=()=>persist13()
 const i=seedOrder[0],fid=teams[i][3],k=lineup(i,'L',true)[10],p=P()[k],start=p.o,initial=stats[i].o
 state.fav=[i]
 assert.equal(priceOfTraining(69.99),500000)
 assert.equal(priceOfTraining(70),500000)
 assert.equal(priceOfTraining(79.99),1000000)
 assert.equal(priceOfTraining(80),1000000)
 assert.equal(priceOfTraining(89.99),2250000)
 assert.equal(priceOfTraining(90),2250000)
 assert.equal(trainPlayer(P().find(a=>a.i===-1).k),false)
 const balance=C(i).cash,quote=trainingQuote(p)
 C(i).cash=quote.price-1
 assert.equal(trainPlayer(k),false)
 C(i).cash=balance
 const cap=p.cap
 p.cap=start+.5
 assert.equal(trainPlayer(k),false)
 p.cap=start+1
 assert.equal(trainPlayer(k),true)
 assert.equal(p.o,start+1)
 assert.ok(p.peak>0)
 assert.equal(trainPlayer(k),false)
 assert.equal(C(i).cash,balance-quote.price)
 assert.ok(stats[i].o>initial)
 assert.equal(series[i][0][0],initial)
 const updated=stats[i].o
 persist13()
 restore(JSON.parse(JSON.stringify(state)))
 assert.equal(stats[i].o,updated)
 assert.equal(P()[k].o,start+1)
 assert.equal(C(i).cash,balance-quote.price)
 profile20(k)
 assert.ok(box.innerHTML.includes('ENTRENAMIENTO INDIVIDUAL'))
 assert.ok(box.innerHTML.includes('superaría su potencial'))
 pro().stadiums[fid]=85000
 let cost=C(i).cash
 assert.equal(managedVenue(i),false)
 C(i).homeCrowds=[95,97,99,95,94]
 progressVenues()
 assert.equal(C(i).work,undefined)
 assert.equal(beginWork(i,0),true)
 assert.equal(beginWork(i,1),false)
 assert.equal(C(i).cash,cost-plan22(i,constructionPlans[0]).cost)
 assert.equal(openSeats(i),76500)
 assert.equal(venue(i),85000)
 assert.equal(gateFor(i,seedOrder[1],'L',0,ticketRates.map((_,d)=>rank(d+1))).cap,76500)
 assert.ok(finance20(i).includes('Obra en curso'))
 for(let j=0;j<5;j++){
  const t=state.days.length
  apply(t,pairs(t).map(()=>[0,0,0,null]))
  state.days.push(pairs(t).map(()=>[0,0,0,null]))
  if(j===2){
   restore(JSON.parse(JSON.stringify(state)))
   assert.equal(C(i).work.left,2)
  }
 }
 assert.equal(C(i).work,undefined)
 assert.equal(openSeats(i),86000)
 assert.equal(C(i).ledger.filter(x=>x[5]==='obra').length,1)
 assert.equal(C(i).ledger.filter(x=>x[5]==='entreno').length,1)
 assert.ok(pro().news.some(s=>s.includes('inauguró')))
 pro().stadiums[fid]=120000
 assert.equal(beginWork(i,0),false)
 pro().stadiums[fid]=50000
 C(i).cash=plan22(i,constructionPlans[0]).cost-1
 assert.equal(beginWork(i,0),false)
 C(i).cash=300000000
 C(i).venueMode='auto'
 C(i).homeCrowds=[80,80,80,80,80]
 progressVenues()
 assert.equal(C(i).work,undefined)
 C(i).homeCrowds=[85,85,85,85,85]
 progressVenues()
 assert.ok(C(i).work)
 assert.ok(C(i).cash>=225000000)
 const left=C(i).work.left
 const t=state.days.length
 assert.equal(dates[t].c,0)
 const cup=pairs(t).map(()=>[1,0,0,null])
 apply(t,cup);state.days.push(cup)
 assert.equal(C(i).work.left,left)
 console.log('OK · entrenamiento, potencial, saldo, fuerza, obras, aforo, delegación, descansos de obra y restauración')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
