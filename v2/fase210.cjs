const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=210;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro(true);save=()=>persist13();backup=()=>{};render=()=>{};state.fav=ids.slice(0,24);state.setup23=true;enroll23(state.fav)
 pro().mis24=[0,650]
 const snapshot=()=>JSON.stringify([state.fav,pro().mis24,pro().clubs.map(c=>[c.cash,c.ids,c.ledger]),P().map(p=>[p.i,p.o,p.years]),state.year23])
 // Older save migrates without changing players, finances, calendar, favorites.
 delete pro().v210;for(const i of ids){delete C(i).infra210;delete C(i).credit210}
 persist13();const baseline=snapshot();restore(JSON.parse(JSON.stringify(state)));assert.equal(snapshot(),baseline);assert(active210())
 const prior=JSON.stringify(state);restore(JSON.parse(prior));assert.equal(JSON.stringify(state),prior)
 assert.deepEqual(infraRules210, [null,[20000,5000],[17500,5000],[15000,2500],[15000,2500],[12500,2500],[12500,2500],[10000,2500],[10000,2500],[7500,2500],[7500,2500],[5000,2500],[5000,2500]])
 assert.deepEqual([21,22,25,26,29,30,32,33,35,36].map(creditAge210),[.75,.8,.8,.7,.7,.55,.55,.4,.4,0])
 assert.deepEqual(Object.values(creditRates210),[3,5,8,12,18,25])
 const i=group(13)[0],x=group(2)[0],h=C(i).infra210
 pro().stadiums[teams[i][3]]=3400;pro().stadiums[teams[x][3]]=10000
 assert.equal(infrastructureQuote210(i).seats,1600);assert.equal(infrastructureQuote210(x).duration,30);assert.equal(infrastructureQuote210(group(1)[0]).seats,0)
 for(let n=0;n<10;n++)recordMerit210({x:i,y:x,r:[1,0],delta:20},'league')
 recordMerit210({x:i,y:x,r:[0,1],delta:20,t:dates.findIndex(d=>d.c===7)},'cup')
 recordCrowd210(i,91);recordCrowd210(i,93)
 assert.equal(h.merit.upsets,200);assert.equal(merit210(i).cup,75);assert.equal(merit210(i).run,25);assert.equal(merit210(i).crowd,30)
 const cash=C(i).cash;closeInfrastructure210();assert.equal(h.work.seats,1600);assert.equal(h.work.left,15);assert.equal(C(i).cash,cash);assert(!mayBuild(i,constructionPlans[0]))
 closeInfrastructure210();assert.equal(h.history.length,1)
 for(let n=0;n<14;n++)progressInfrastructure210()
 assert.equal(venue(i),3400);progressInfrastructure210();assert.equal(venue(i),5000);assert.equal(h.history[0].status,'Terminada');assert.equal(cash,C(i).cash)
 assert(infrastructurePanel210(i).includes('Ampliación patrocinada'))
 // Two simultaneous collateral positions must remain independently dispensable.
 pro().j=10
 const borrower=ids.find(i=>squad(i).filter(p=>p.age<=35&&covered210(squad(i).filter(q=>q!==p))).length>=3)
 C(borrower).cash=1e8;C(borrower).auto=false
 const choice=()=>squad(borrower).find(p=>!locked210(p)&&!creditQuote210(borrower,p,10).reason)
 for(const p of squad(borrower)){p.years=3;p.next22=season()+1;p.window22=0}
 const p=choice();assert(p,'guarantee available');const q=creditQuote210(borrower,p,10),principal=Math.min(q.cap,100000)
 const starting=C(borrower).cash
 assert(requestCredit210(borrower,p.k,principal,10));const a=openCredits210(borrower)[0]
 assert.equal(a.total,principal+Math.round(principal*.03));assert.equal(C(borrower).cash,starting+principal)
 p.hurt=3;assert(status20(p).includes('Lesión')&&status20(p).includes('En garantía'));p.hurt=0
 assert(pledged210(p));assert(!eligible(borrower,p,null,true));assert(!discard(p));assert(!offer(borrower,p.k,p.v));assert(!mayPlan(p));assert(!requestCredit210(borrower,p.k,principal,10))
 assert(creditPanel210(borrower).includes('Crédito con garantía'))
 const next=choice();assert(next);assert(requestCredit210(borrower,next.k,100,10));assert.equal(openCredits210(borrower).length,2)
 assert(!requestCredit210(borrower,choice()?.k,1,10))
 assert(payCredit210(openCredits210(borrower)[1],openCredits210(borrower)[1].left));assert(!pledged210(next))
 pro().j=11;loanTick210(a);assert.equal(a.paid,Math.floor(a.total/10));assert.equal(a.due,0)
 const paid=a.paid;assert(payCredit210(a,100));assert.equal(a.paid,paid+100)
 C(borrower).cash=0
 for(let j=12;j<=15;j++){pro().j=j;loanTick210(a);assert.equal(a.missed,j-11)}
 assert(costlyBlocked210(borrower));assert.equal(p.i,borrower)
 pro().j=16;loanTick210(a);assert.equal(a.status,'Subasta');assert.equal(p.i,-1);assert(bankHeld210(p))
 assert.equal(C(borrower).cash,0);assert(covered210(squad(borrower)))
 const freeExport=fifaSnapshot29();assert.equal(freeExport.errorCount,0);assert(freeExport.files.players.includes(fichas[p.k][0]+'\t111592\t'))
 assert(!eligible(ids.find(k=>k!==borrower),null,p,true))
 // Bank auction, no ordinary signing. Highest accepted price and surplus settle separately.
 pro().j=30
 const buyer=ids.find(i=>i!==borrower&&eligible(i,null,p,false,false,true));assert(buyer!=null)
 C(buyer).cash=1e10;C(buyer).auto=false
 const price=Math.max(bankMinimum210(a),a.left*2),available=C(buyer).cash
 assert(bankBid210(pro().v210.loans.indexOf(a),buyer,price,fee(p),1))
 assert(!bankBid210(pro().v210.loans.indexOf(a),buyer,price,fee(p),1))
 const bid=a.bids[0];Math.random=()=>0
 assert(bankSale210(a,bid));assert.equal(a.status,'Vendido');assert.equal(p.i,buyer);assert(!locked210(p));assert.equal(a.surplus,Math.floor(price*.95)-a.recovery)
 assert.equal(C(borrower).cash,a.surplus);assert(C(buyer).cash<available);assert.equal(C(buyer).buy,1)
 // Second auction: no automatic clubs and no bids, released after two windows.
 const other=ids.find(i=>i!==borrower&&i!==buyer&&squad(i).some(p=>p.age<=35&&covered210(squad(i).filter(q=>q!==p))))
 for(const j of ids)C(j).auto=false
 for(const q of squad(other)){q.years=3;q.next22=season()+1;q.window22=0}
 C(other).cash=1e8;const z=squad(other).find(p=>!creditQuote210(other,p,10).reason)
 assert(z&&requestCredit210(other,z.k,10000,10));const d=openCredits210(other)[0]
 C(other).cash=0;for(let j=31;j<=35;j++){pro().j=j;loanTick210(d)}
 assert.equal(d.status,'Subasta');assert.equal(bankMinimum210(d),Math.ceil(z.v*.7))
 pro().j=64;bankTick210(true);assert.equal(d.windows.length,1);assert(bankHeld210(z))
 pro().j=90;assert.equal(bankMinimum210(d),Math.ceil(z.v*.5))
 pro().j=94;bankTick210(true);assert.equal(d.status,'Liberado');assert(!locked210(z));assert.equal(z.i,-1)
 assert(!creditQuote210(other,squad(other)[0],10).reason.includes('Saldo')) // no hidden debt mutation
 // Five season ledger cycles without full sports simulation, testing year boundaries and idempotent awards.
 for(let s=2;s<=6;s++){
  state.history=Array.from({length:s-1},()=>({}));pro().j=0;startInfrastructure210()
  assert.equal(C(i).infra210.merit.s,s);assert.equal(C(i).infra210.merit.upsets,0)
  closeInfrastructure210();const count=C(i).infra210.history.length;closeInfrastructure210();assert.equal(C(i).infra210.history.length,count)
  pro().j=1;assert(leagueFinance210());assert(!leagueFinance210())
 }
 validate210()
 console.log('OK · LUF 2.10: migración, límites, puntos, obras, cuotas, impagos, garantía, subastas, FIFA, cinco ciclos anuales e idempotencia')
}
new Function('assert','document','localStorage','confirm','alert',code.join('\n')+'\n('+test.toString()+')()')(assert,doc,{getItem:()=>null,setItem(){}},()=>true,()=>{})
