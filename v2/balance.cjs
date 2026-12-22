// Ejecución reproducible sin interfaz. Simula también el playoff de Favoritos.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const parts=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
const simulation=`
let seed=25421
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
state.seed=seed
init();initializePro()
save=()=>persist13()
backup=()=>{}
render=()=>{}
state.fav=seedOrder.filter((_,i)=>i%5===0)
const initial=P().length
for(let year=1;year<=5;year++){
 const before=ids.map(i=>C(i).cash)
 tfStart()
 while(state.days.length<112){
  if(champDue()){simulateCrown(true);continue}
  const t=state.days.length,c=dates[t].c
  if(c<0&&dates[t].j%2===0&&cupFav.winner==null)tfClose()
  const day=pairs(t).map(([x,y])=>sim(x,y,c))
  apply(t,day);state.days.push(day)
 }
 while(champions()&&crown.events.length<13)simulateCrown(true)
 assert.notEqual(cupFav.winner,null)
 const played=ids.map(()=>0)
 for(const {x,y} of log13){played[x]++;played[y]++}
 const matches=log13.length,negative=ids.filter(i=>C(i).cash<0).length
 startSeason()
 assert.equal(P().length,initial)
 validatePro(pro())
 for(const i of ids){
  const c=C(i),rows=c.ledger.filter(m=>m[0]===year)
  assert.equal(c.cash,before[i]+sum(rows.map(m=>m[3])))
  assert.equal(sum(rows.filter(m=>m[5]==='principal').map(m=>m[7]||1)),played[i])
  assert.equal(sum(rows.filter(m=>m[5]==='plantel').map(m=>m[7]||1)),played[i])
  assert.equal(contract(i,{values:{[i]:0},max:Array(14).fill(0)}).pct,40)
 }
 const balances=ids.map(i=>C(i).cash).sort((x,y)=>x-y)
 console.log(JSON.stringify({year,matches,negative,after:balances.filter(v=>v<0).length,median:balances[325],max:balances[650],min:balances[0]}))
}
`
new Function('assert','document','confirm',parts.join('\n')+'\n'+simulation)(assert,doc,()=>true)
