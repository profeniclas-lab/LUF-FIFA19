const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
const test=function(){
 state.seed=1023
 let seed=1023
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 init();initializePro();save=()=>persist13()
 const madrid=seedOrder[0],roster=squad(madrid)
 assert.equal(venue(madrid),81044)
 assert.equal(ids.filter(i=>venueData(i)[2]===26).length,468)
 assert.equal(ids.filter(i=>!!venueData(i)[3]).length,414)
 assert.equal(ids.filter(i=>venueData(i)[1].startsWith('_')).length,539)
 assert.ok(ids.every(i=>venue(i)===initialCapacity(i)&&validSeats(venue(i))))
 openClub(madrid)
 assert.ok(app.innerHTML.includes('Estadio Santiago Bernabéu')&&app.innerHTML.includes('Carlo Ancelotti'))
 go(26)
 assert.equal((app.innerHTML.match(/class="global20"/g)||[]).length,11)
 assert.ok(app.innerHTML.includes('← Ficha del club'))
 for(const [label] of playerColumns20()){
  sortBy20('squad',label,-1)
  assert.ok(app.innerHTML.includes('aria-sort="descending"'))
  sortBy20('squad',label,-1)
  assert.ok(app.innerHTML.includes('aria-sort="ascending"'))
 }
 for(const sign of [1,-1]){
  order20.search=['Valor',sign]
  const all=ordered20(P(),playerColumns20(),'search')
  assert.ok(all.every((p,i)=>!i||sign*(p.v-all[i-1].v)>=0))
 }
 go(28)
 assert.match(app.innerHTML,/7 % del mayor gasto/)
 go(29)
 assert.ok(app.innerHTML.includes('Último año de contrato'))
 category20='Último año de contrato'
 assert.ok(search20().includes(number20(P().filter(p=>p.i>=0&&p.years===1).length)+' jugadores'))
 const projected=scoutingContext(madrid)
 const free=P().find(p=>p.i<0&&p.pos!=='POR')
 assert.equal(projected(free).chance,100)
 assert.equal(projected(roster[0]).chance,null)
 const moneyBefore=C(madrid).cash
 C(madrid).cash=0
 assert.equal(projected(free).chance,0)
 C(madrid).cash=moneyBefore
 const before=seed
 for(const chance of ['likely','upto']){
  chance20=chance
  assert.equal(inBand20(70),true)
  assert.equal(inBand20(0),false)
  assert.equal(inBand20(71),chance==='likely')
  assert.equal(inBand20(69),chance==='upto')
 }
 chance20='likely';category20='Libres'
 assert.ok(search20().includes('Con prima'))
 assert.equal(seed,before)
 chance20=''
 go(30)
 assert.ok(app.innerHTML.includes('jornada 30'))
 go(0)
 const k=pairs(0).findIndex(([x])=>div(x)>1),[a,b]=pairs(0)[k]
 for(const club of [a,b]){
  matchQuery20(fold(nameOf(club)))
  assert.ok($('matchList20').innerHTML.includes('edit('+k+')'))
 }
 state.fav=[a]
 only=true;matchQuery20(nameOf(b))
 assert.ok($('matchList20').innerHTML.includes('data-match20="'+k+'"'))
 only=false
 const xi=lineup(a,'L'),scorer=xi[10],assist=xi[7],keeper=xi[0]
 pro().details['L-0-'+k]=[{xi,events:[['gol',scorer,10,assist]],fixed:true},null]
 const scores=pairs(0).map(()=>[0,0,0,null])
 scores[k]=[1,0,1,null]
 apply(0,scores);state.days.push(scores)
 go(5)
 matchQuery20(nameOf(b))
 assert.ok($('matchList20').innerHTML.includes('1 – 0'))
 assert.equal(splitLine20(P()[scorer],'L',div(a)).g,1)
 assert.equal(splitLine20(P()[assist],'L',0).a,1)
 assert.equal(P()[keeper].cs,1)
 assert.equal(splitLine20(P()[keeper],'L',0).cs,1)
 assert.ok(matchSheets20(a).includes('1–0'))
 const original=JSON.stringify(state),legacy=JSON.parse(original)
 delete legacy.pro.venueVersion
 delete legacy.pro.statCoverage
 for(const p of legacy.pro.players){delete p.splits;delete p.cs}
 legacy.pro.stadiums[243]=legacyCapacity(madrid)
 legacy.pro.stadiums[teams[a][3]]=91234
 restore(legacy)
 assert.equal(venue(madrid),81044)
 assert.equal(venue(a),91234)
 assert.equal(splitLine20(P()[scorer],'L',0).g,1)
 assert.equal(P()[keeper].cs,0)
 assert.ok(coverage20().includes('recuperó'))
 restore(JSON.parse(original))
 assert.equal(JSON.stringify(state),original)
 for(const t of ['F','K','C']){
  playTeam(a,t,1,0,0,null,{xi,events:[['gol',scorer,70,assist]],fixed:true},t+'-0-0',0)
  assert.equal(splitLine20(P()[scorer],t).g,1)
  assert.equal(splitLine20(P()[assist],t).a,1)
  assert.equal(splitLine20(P()[keeper],t).cs,1)
  leadersTournament20=t
  go(31)
  assert.ok(app.innerHTML.includes(esc(playerName(scorer))))
 }
 assert.equal(P()[scorer].g,4)
 assert.equal(P()[keeper].cs,4)
 leadersTournament20=''
 order20.leaders=['Valla invicta',-1]
 assert.ok(playerLeaders20().includes(esc(playerName(keeper))))
 const start=P()[keeper].cs
 const other=squad(a).find(p=>!xi.includes(p.k)&&p.pos==='POR')
 if(other){
  playTeam(a,'L',0,0,0,null,{xi,events:[['sub',keeper,59,other.k]],fixed:true},'L-0-2',0)
  assert.equal(P()[keeper].cs,start)
 }
 // Comparar el cálculo con cada uno de los 22 resultados posibles del motor.
 pro().j=30;pro().standings=[]
 for(let d=1;d<=13;d++)rank(d).forEach((i,k)=>pro().standings[i]=k+1)
 const buyer=ids.find(i=>C(i).ids.length<24)
 const lookup=scoutingContext(buyer)
 const x=P().find(p=>p.i!==buyer&&p.i>=0&&lookup(p).chance>0&&lookup(p).chance<100)
 assert.ok(x)
 const scoresOf=Array.from({length:22},(_,k)=>k-9+interestMargin(buyer,x))
 assert.equal(lookup(x).chance,Math.round(scoresOf.filter(v=>v>=0).length*100/22))
 C(buyer).buy=3
 assert.equal(lookup(x).chance,0)
 console.log('OK · fichajes, orden global, filtros por partido, plantel, sedes, migración y cuatro torneos')
}
new Function('assert','document','confirm',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true)
