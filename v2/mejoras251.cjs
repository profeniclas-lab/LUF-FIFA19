const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){this.open=true},close(){this.open=false}}}
function test(){
 let seed=251
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed
 init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 // Los tres intervalos son inclusivos, acumulables y opcionales.
 const filter=[['18','25'],['68.25','79.50'],['100000','5000000']]
 assert(insideRanges251({age:18,o:68.25,v:100000},filter))
 assert(insideRanges251({age:25,o:79.5,v:5000000},filter))
 for(const p of [{age:17,o:73,v:1e6},{age:26,o:73,v:1e6},{age:24,o:68.24,v:1e6},{age:24,o:79.51,v:1e6},{age:24,o:73,v:99999},{age:24,o:73,v:5000001}])assert(!insideRanges251(p,filter))
 assert(insideRanges251({age:30,o:91,v:9e7},[['',''],['',''],['','']]))
 ranges251=filter
 assert(search20().includes('range251-2-1'))
 // Se fija el consentimiento para probar el calendario, no el interés deportivo (probado en fase282).
 const rng= Math.random; Math.random=()=>0
 // Los libres saltan al segundo estado. No cambian plantel ni saldo antes de cierre.
 const i=1
 C(i).cash=1000000000
 const p=P().find(p=>p.i<0&&p.pos==='MC'&&p.o>=55&&p.o<65&&fichas[p.k][8]==='libre'&&!p.moved)
 assert(p&&offer(i,p.k,0))
 const o=pro().offers[0],before=C(i).cash,cost=totalOf(o)
 marketTick23(false)
 assert.equal(o.stage23,2);assert.equal(o.status,'Pendiente')
 assert(bidStatus23(o).includes('Aceptada por el jugador'))
 assert.equal(p.i,-1);assert.equal(C(i).cash,before)
 marketTick23(true)
 assert.equal(o.status,'Aceptada');assert.equal(p.i,i);assert.equal(C(i).cash,before-cost)
 // Una oferta libre guardada en el antiguo estado 1 sigue a la decisión.
 const b=P().find(p=>p.i<0&&p.pos==='MC'&&p.o>=55&&p.o<65&&fichas[p.k][8]==='libre'&&!p.moved)
 assert(offer(i,b.k,0));const prior=pro().offers.at(-1);prior.stage23=1
 assert(!bidStatus23(prior).includes('Aceptada por el club'))
 marketTick23(false);assert.equal(prior.stage23,2)
 marketTick23(true);assert.equal(prior.status,'Aceptada')
 // Las negociaciones con vendedor conservan las etapas. Autorización manual.
 const q=P().find(p=>p.i>=0&&p.i!==i&&p.pos==='MC'&&p.o>55&&p.o<70&&!p.moved&&eligible(p.i,p,null))
 assert(q&&offer(i,q.k,Math.round(q.v*2)))
 const clubOffer=pro().offers.at(-1)
 C(q.i).accept=false;marketTick23(false);assert(!clubOffer.stage23)
 clubOffer.approved=true;marketTick23(false);assert.equal(clubOffer.stage23,1)
 marketTick23(false);assert.equal(clubOffer.stage23,2)
 marketTick23(true);assert.equal(clubOffer.status,'Aceptada');assert.equal(q.i,i)
 Math.random=rng
 // Precios con las escalas aprobadas, conservación de obras ya pagadas y límite.
 const sc=ids.find(i=>nameOf(i).includes('Scunthorpe')),fid=teams[sc][3],original=venue(sc)
 assert.equal(div(sc),13)
 pro().stadiums[fid]=10000
 assert.equal(plan22(sc,constructionPlans[0]).cost,100000)
 assert.equal(plan22(sc,constructionPlans[1]).cost,300000)
 pro().stadiums[fid]=20000;assert.equal(plan22(sc,constructionPlans[0]).cost,110000)
 pro().stadiums[fid]=40000;assert.equal(plan22(sc,constructionPlans[2]).cost,660000)
 pro().stadiums[fid]=10000
 C(sc).cash=1000000
 const costBefore=C(sc).cash
 assert(beginWork(sc,0));assert.equal(C(sc).cash,costBefore-100000)
 C(sc).work.cost=800000 // obra previamente contratada en 2.5
 persist13();const snapshot=JSON.parse(JSON.stringify(state))
 const bal=C(sc).cash
 restore(snapshot);assert.equal(C(sc).work.cost,800000);assert.equal(C(sc).work.left,5)
 for(let n=0;n<5;n++)progressVenues()
 assert.equal(venue(sc),11000);assert(!C(sc).work);assert.equal(C(sc).cash,bal)
 pro().stadiums[fid]=120000;assert(!mayBuild(sc,constructionPlans[0]))
 console.log('LUF 2.5.1 · filtros, libre sin vendedor, negociación con club, tarifas y obra previa OK',original)
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
