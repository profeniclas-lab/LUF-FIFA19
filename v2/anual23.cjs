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
 function check(){
  persist13()
  const json=JSON.stringify(state),before=JSON.stringify(stats)
  restore(JSON.parse(json))
  assert.ok(before===JSON.stringify(stats),'global y ánimo en día '+yr().day)
  assert.ok(json===JSON.stringify(state),'guardado en día '+yr().day)
 }
 for(let t=1;t<=2;t++){
  enroll23(state.fav)
  assert.equal(alt23.groups.length,10)
  assert.equal(cupFav.length,39)
  assert.equal(alt23.length,49)
  assert.equal(plan23.filter(v=>v.kind==='C').length,13)
  check()
  for(let n=1;n<=365;n++){
   const h=yr(),parts=fixtures23(n),x=parts[0]
   if(t===1&&x&&(x.kind==='L'&&(x.d===0||dates[x.d].c>=0)||x.kind==='F'&&(x.d===0||x.d>=39)||x.kind==='C'&&x.d===0))hold23(x.kind,x.d,0)
   const j=pro().j,prev=JSON.stringify(stats)
   assert.ok(step23());assert.ok(step23())
   assert.equal(j,pro().j);assert.ok(prev===JSON.stringify(stats))
   if([1,2,35,177,313].includes(n))check()
   assert.ok(step23())
   assert.equal(yr().phase,3)
   if(n%50===0||n===365)console.log(t,n,pro().j,pending13.length,Math.min(...ids.map(i=>C(i).ids.length)))
   if(n%100===0||n===365||pending13.length&&n<40)check()
   if(n<365)assert.ok(step23())
  }
  assert.equal(pro().j,102);assert.equal(yr().monthLog.length,12)
  assert.equal(pending13.length,0);assert.ok(alt23.winner!=null&&cupFav.winner!=null&&champ!=null)
  assert.equal(log13.filter(a=>a.type==='cup').length,650)
  assert.ok(ids.every(i=>C(i).monthly23.length===12))
  assert.equal(crown?.events.length||0,t>1?13:0)
  startSeason();assert.equal(season(),t+1)
 }
 console.log('OK · calendario anual, grupos, recuperación, impuestos y playoffs')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
