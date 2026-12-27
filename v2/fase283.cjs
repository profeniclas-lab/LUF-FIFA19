const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=283;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro(true);save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav);pro().mis24=[1,650]
 // Migración del guardado anterior, sin alterar las cinco áreas independientes.
 const u=pro(),i=ids[0],k=C(i).dt.k,b=bench22()
 delete u.v283;for(const c of u.clubs){delete c.coh283;delete c.pre283}for(const p of P()){delete p.sat283;delete p.usage283;delete p.join283}
 b.changes[k]={rating:42}
 persist13();const baseline=JSON.stringify([state.fav,u.mis24,u.clubs.map(c=>[c.ids,c.cash]),P().map(p=>[p.i,p.o,p.m,p.years,p.window22,p.next22]),state.year23])
 restore(JSON.parse(JSON.stringify(state)))
 assert(active283());assert.equal(coachRating22(k),55);assert(staff22.every((_,n)=>coachRating22(n)>=55&&coachRating22(n)<=100))
 assert.equal(JSON.stringify([state.fav,pro().mis24,pro().clubs.map(c=>[c.ids,c.cash]),P().map(p=>[p.i,p.o,p.m,p.years,p.window22,p.next22]),state.year23]),baseline)
 const gaps=[0,7,10,20,30,40],results=[4,1,0,-1,-4]
 assert.deepEqual(gaps.map(g=>results.map(d=>coachDelta283(d,g,'L'))),[[.25,.15,0,-.15,-.3],[.4,.25,.1,-.1,-.25],[.65,.5,.25,0,-.2],[1,.75,.5,.15,-.1],[1.25,1,.75,.25,0],[1.5,1.25,1,.35,0]])
 assert.deepEqual(gaps.map(g=>results.map(d=>coachDelta283(d,-g,'L'))),[[.25,.15,0,-.15,-.3],[.2,.1,-.1,-.25,-.45],[.15,.05,-.25,-.5,-.75],[.1,0,-.5,-.75,-1],[.05,0,-.75,-1,-1.25],[0,0,-1,-1.25,-1.5]])
 assert.equal(coachDelta283(4,40,'F'),.75);assert.equal(coachDelta283(-1,19.99,'L'),0)
 const free=staff22.findIndex((_,n)=>bench22().at[n]==null),clock=time283()
 bench22().changes[free]={rating:80,left:clock}
 for(const [days,rating] of [[0,80],[30,80],[60,79.5],[120,78.5],[360,75],[900,75]]){pro().clock22=clock+days;assert.equal(coachRating22(free),rating)}
 pro().clock22=clock;bench22().changes[k]={rating:70};const value=coachValue22(k)
 for(let n=0;n<3;n++)coachPerformance283(i,1,0,'L')
 assert.equal(coachRating22(k),70.70);assert(coachValue22(k)>=value)
 coachPerformance283(i,1,0,'L');coachPerformance283(i,0,0,'L');assert.equal(coachRating22(k),71.1)
 const beforePressure=C(i).dt.run;coachGame22(i,ids[1],-3,20,0,'L');assert.equal(C(i).dt.run,beforePressure);assert.equal(C(i).dt.loss283,0)
 const r=C(i).dt.win283;coachGame22(i,ids[1],4,20,0,'F');assert.equal(C(i).dt.win283,r)
 const before=coachRating22(k);coachAward283(i,2,'Fixture');coachAward283(i,2,'Fixture');assert.equal(coachRating22(k),dec(before+2))
 // Satisfacción independiente del ánimo y de partidos indisponibles.
 const p=squad(i)[0],out=squad(i)[1],m=p.m,priorOut=satisfaction283(out);p.rol24=5
 p.usage283=[];p.sat283=50
 const xi=bestEleven22(i,false)
 for(let n=0;n<14;n++)matchPeople283(i,[p],new Map(),xi)
 assert(p.sat283<20&&p.request);assert.equal(p.m,m);assert.equal(p.usage283.length,10);assert.equal(satisfaction283(out),priorOut)
 const c=C(i),h=c.coh283,hist=stats[i].o
 h.overlap=[1];h.moves=[];h.coachSince=clock-365;squad(i).forEach(p=>p.join283=clock-365)
 assert.equal(cohesion283(i),100);assert.equal(cohesionBoost283(100),1)
 h.overlap=[0];h.moves=squad(i).map(()=>clock);h.coachSince=clock;squad(i).forEach(p=>p.join283=clock)
 assert.equal(cohesion283(i),0);assert.equal(cohesionBoost283(0),-1);assert.equal(stats[i].o,hist)
 for(const [n,v] of [[24,-1],[25,-.5],[39,-.5],[40,0],[59,0],[60,.25],[74,.25],[75,.5],[89,.5],[90,1]])assert.equal(cohesionBoost283(n),v)
 assert(peoplePanel283(i).includes('Cohesión'))
 // Un precontrato sin pase: se conserva jugador, valor, contrato y caja hasta su vencimiento.
 const to=ids.find(i=>C(i).ids.length<32),from=ids.find(i=>i!==to&&squad(i).some(p=>p.pos!=='POR'&&eligible(i,p,null,true)&&eligible(to,null,p,true)))
 const q=squad(from).find(p=>p.pos!=='POR'&&eligible(from,p,null,true)&&eligible(to,null,p,true))
 C(to).cash=1e10;q.years=1;q.window22=3;q.next22=season();q.request=false;delete q.renew
 const cost=preMin283(q),oldClub=q.i,originalTerms=contractTerms27(q),oldCash=C(to).cash
 assert(!offerPre283(to,q.k,cost,2));pro().j=60
 assert(offerPre283(to,q.k,cost,2));const o=preRecords283().at(-1);assert.equal(o.win,0)
 assert(!offerPre283(to,q.k,cost,2));const rng=Math.random;Math.random=()=>0;tickPre283();Math.random=rng
 assert.equal(o.status,'Firmado');assert.equal(q.i,oldClub);assert.deepEqual(contractTerms27(q),originalTerms);assert.equal(C(to).cash,oldCash)
 assert(!offer(to,q.k,q.v));assert(!eligible(from,q,null,true));assert(!renewContract22(q,2))
 // Al vencer en J90 se conserva al jugador hasta la apertura siguiente, sin cobrar.
 pro().j=90;assert(preExpire283(q));assert.equal(q.window22,0);assert.equal(q.next22,2);assert.equal(q.i,from);assert.equal(C(to).cash,oldCash)
 // Comprobar una recarga de guardado firmado (la fixture restaura el día real).
 pro().j=0;persist13();const snapshot=JSON.stringify(state);restore(JSON.parse(snapshot));assert.equal(JSON.stringify(state),snapshot)
 assert(preLocked283(P()[q.k]));assert(prePanel283(to).includes('Firmado'))
 // Simular cambio de temporada exclusivamente para probar la transacción al vencimiento.
 state.history=[{}];pro().j=0;pro().grace22=4;C(to).buy=0;C(to).swaps28=0;const signed=P()[q.k],contract=preRecords283().at(-1),cash=C(to).cash
 assert.equal(preQuota283(to),1);assert(preExpire283(signed));assert.equal(signed.i,to);assert.equal(signed.years,2);assert.equal(signed.next22,3)
 assert.equal(contract.status,'Concretado');assert.equal(quota28(to),1);assert.equal(quota28(to,true),0);assert(!preLocked283(signed))
 assert.equal(pro().deals.at(-1)[5],0);assert(C(to).cash>=cash-contract.bonus-contract.contract)
 console.log('OK · Fase 2: migración, satisfacción/ánimo, disponibilidad, cohesión, 60 reglas DT, desempleo, rachas, valor, precontrato, cupos y guardado')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
