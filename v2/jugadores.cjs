const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js'].map(read)]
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
 pro().grace22=0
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

 // El usuario anota los goleadores antes que las sustituciones.
 const hearts=ids.find(i=>nameOf(i)==='Hearts')
 const player=name=>C(hearts).ids.find(k=>playerName(k)===name)
 const eleven=['Zander Clark','Michael Smith','Stephen Kingsley','Christophe Berra','Frankie Kent',
  'Cameron Devlin','Beni Baningime','Steven Naismith','Josh Ginnelly','Barrie McKay','Lawrence Shankland'].map(player)
 const [craig,stuart,kyle]=['Craig Halkett','Stuart Findlay','Kyle Lafferty'].map(player)
 assert.ok([...eleven,craig,stuart,kyle].every(Number.isInteger))
 const [keeperH,smith,kingsley,,,devlin,beni,steven,,,lawrence]=eleven
 const goals=[
  ['sub',smith,null,craig],['sub',kingsley,null,stuart],
  ['gol',steven,null,lawrence],['gol',steven,null,devlin],['gol',lawrence,null,steven],
  ['gol',kyle,null,lawrence],['gol',devlin,null,lawrence],
  ['sub',steven,null,kyle],['gol',kyle,null,beni]
 ]
 const order=entries=>sequenceFifa21(eleven,entries).events
 for(const input of [goals,goals.map(([t,k,,o])=>[t,k,1,o])]){
  const sorted=order(input),change=sorted.findIndex(e=>e[3]===kyle)
  assert.equal(sorted.filter(e=>e[0]==='gol').length,6)
  assert.ok(sorted.slice(0,change).every(e=>e[1]!==kyle))
  assert.ok(sorted.slice(change+1).every(e=>e[1]!==steven&&e[3]!==steven))
  assert.ok(sorted.every((e,n)=>e[2]>=1&&e[2]<=90&&(!n||e[2]>=sorted[n-1][2])))
  assert.deepEqual(order(sorted),sorted)
  if(input[0][2]===1)assert.ok(sorted.every(e=>e[2]===1))
 }
 const change=['sub',steven,60,kyle]
 assert.throws(()=>order([['gol',kyle,30,null],change]),/Kyle Lafferty.*60.*30/)
 assert.throws(()=>order([['gol',devlin,80,steven],change]),/Steven Naismith.*60.*80/)
 assert.throws(()=>order([['gol',kyle,60,steven],change]),/cambios/)
 assert.throws(()=>order([['gol',lawrence,30,kyle]]),/Kyle Lafferty.*suplente/)
 assert.throws(()=>order([['gol',steven,5,steven]]),/asistencia/)
 assert.throws(()=>order([['sub',keeperH,46,kyle]]),/arquero/)
 assert.throws(()=>order([['sub',steven,1,null]]),/quién entra/)
 assert.throws(()=>order([change,['sub',kyle,74,steven]]),/titular/)
 assert.throws(()=>order([['roja',devlin,44,null],['gol',lawrence,53,devlin]]),/Cameron Devlin/)
 assert.throws(()=>order([['amarilla',devlin,60,null],['amarilla',devlin,10,null],['gol',devlin,70,null]]),/Cameron Devlin/)
 assert.throws(()=>order([['gol',steven,91,null]]),/90/)
 const mixed=order([['gol',kyle,30,null],['sub',steven,null,kyle],['gol',beni,15,steven]])
 assert.ok(mixed[1][2]>=15&&mixed[1][2]<=30)
 const five=order(goals.filter(e=>e[1]!==devlin))
 const act=events=>playTeam(hearts,'L',events.filter(e=>e[0]==='gol').length,3,0,null,{xi:eleven,events,fixed:true})
 const log=act(five)
 assert.equal(sum(log.map(r=>r[3])),5)
 assert.equal(sum(log.map(r=>r[4])),5)
 assert.equal(log.find(r=>r[0]===kyle)[3],2)
 assert.equal(sum(log.map(r=>r[1])),990)
 const late=act(order([change,['sub',kyle,90,craig],['gol',craig,90,lawrence]]))
 assert.equal(late.find(r=>r[0]===kyle)[1],30)
 assert.equal(late.find(r=>r[0]===craig)[3],1)
 assert.equal(sum(late.map(r=>r[1])),990)
 console.log('OK · Hearts, cambios, asistencias, minutos automáticos, expulsiones y gol en el 90')
}
new Function('assert','document','confirm',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true)
