const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=134
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed
 init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true
 persist13()
 const saved=JSON.stringify(state)
 for(const n of [0,16,50,51,100,101,160,200]){
  state.fav=ids.slice(0,n);enroll23(state.fav)
  assert.equal(state.tour?.groups.length||0,n===0?0:n<=50?1:n<=100?2:4)
  assert.equal(alt23.groups.length,Math.ceil((651-n)/50))
  rebuilding=true;replayAt22=0
  for(let s=0;s<54;s++){
   const d=sideRound23(cupFav,s),a=sideRound23(alt23,s)
   if(d!=null)tfApply(d,cupFav.games[d].map(()=>[1,0,0,null]),3)
   if(a!=null)applyAlt23(alt23.games[a].map(()=>[1,0,0,null]))
  }
  rebuilding=false
  assert.ok(alt23.winner!=null)
  if(n)assert.ok(cupFav.winner!=null)
  console.log('OK · inscritos',n)
  restore(JSON.parse(saved))
 }
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
