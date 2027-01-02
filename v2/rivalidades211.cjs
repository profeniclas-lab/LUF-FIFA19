const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js','rivalidades211.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=211;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,32);state.setup23=true;enroll23(state.fav)
 const entries=Object.entries(rivalCatalog211)
 assert.equal(entries.length,362)
 assert.equal(new Set(entries.flatMap(([k])=>k.split('-'))).size,651)
 assert(entries.every(([k,r])=>validRivalPair211(k)&&[1,1.5,2].includes(r.level)))
 assert.equal(entries.filter(([,r])=>r.category==='Histórica').length,101)
 assert.equal(entries.filter(([,r])=>r.category==='Real').length,20)
 assert.equal(entries.filter(([,r])=>r.category==='Artificial nacional').length,237)
 assert.equal(entries.filter(([,r])=>r.category==='Artificial internacional').length,4)
 assert(!rivalCatalog211['253-263']);assert(!rivalCatalog211['286-464'])
 assert.equal(rivalCatalog211['286-413'].name,'Clásico de Cuyo')
 assert.equal(rivalCatalog211['230-262'].name,'Paratico / Derby da Rebouças')
 assert.equal(rivalCatalog211['502-524'].category,'Artificial internacional')
 // Una partida anterior, con dos decisiones manuales y varios cierres reales.
 state.rivals={'0-1':[[0,0]],'1-78':[[0,3]]};refreshRivals()
 while(journal.length<4){assert(step23())}
 persist13()
 const old=JSON.parse(JSON.stringify(state)),priorStats=JSON.stringify(stats),priorFans=JSON.stringify(fanState),priorLog=JSON.stringify(log13)
 const priorPro=JSON.stringify(old.pro,(k,v)=>k==='archRival'?undefined:v)
 const date=old.days.length,step=old.steps.length
 restore(JSON.parse(JSON.stringify(old)))
 assert.equal(JSON.stringify(stats),priorStats)
 assert.equal(JSON.stringify(fanState),priorFans)
 assert.equal(JSON.stringify(log13),priorLog)
 assert.equal(JSON.stringify(state.pro,(k,v)=>k==='archRival'?undefined:v),priorPro)
 assert.deepEqual(state.rivalRegistry211,{version:1,fromDate:date,fromStep:step,edits:{}})
 assert.equal(level(0,1,date),0);assert.equal(level(1,78,date),3)
 assert.equal(level(253,263,date),0);assert.equal(level(286,464,date),0);assert.equal(level(286,413,date),2)
 const [candidate]=entries.filter(([k,r])=>r.category==='Artificial nacional'&&k!=='1-78')
 const [x,y]=candidate[0].split('-').map(Number)
 assert.equal(level(x,y,date),1.5);assert.equal(level(y,x,date),1.5)
 assert.equal(level(x,y,date-1),0)
 rebuilding=true;replayAt22=step-1;assert.equal(level(x,y,date),0)
 replayAt22=step;assert.equal(level(x,y,date),1.5);rebuilding=false
 const rankings=Array.from({length:13},(_,i)=>rank(i+1))
 assert.equal(matchInterest(x,y,rankings,-1,date,'L'),100)
 assert(rivalsUI211().includes('Artificial nacional'));assert(rivalsUI211().includes('Desactivar'))
 setRival211(x,y,0);assert.equal(level(x,y,date),0)
 setRival211(x,y,3);assert.equal(level(x,y,date),3);assert.equal(state.rivalRegistry211.edits[candidate[0]].length,1)
 assert.equal(level(x,y,date-1),0)
 setRival211(x,y,0);assert.equal(preferredRival211(x,y),3);setRival211(x,y,3)
 // Un cierre adicional y restauración conservan resultados, ánimo, aforo y la decisión previa.
 while(journal.length<step+2){assert(step23())}
 persist13()
 const snap=JSON.stringify(state),closed=JSON.stringify(stats),fans=JSON.stringify(fanState),log=JSON.stringify(log13)
 restore(JSON.parse(snap))
 assert.equal(JSON.stringify(state),snap);assert.equal(JSON.stringify(stats),closed);assert.equal(JSON.stringify(fanState),fans);assert.equal(JSON.stringify(log13),log)
 assert.equal(level(x,y,state.days.length),3)
 const next=nextRivals211();assert.deepEqual(next.edits[candidate[0]],[[0,0,3]])
 let bad=JSON.parse(snap);bad.rivalRegistry211.fromStep=9999
 assert.throws(()=>validateRivals211(bad))
 bad=JSON.parse(snap);bad.rivalRegistry211.edits['1-1']=[[date,step,1]];assert.throws(()=>validateRivals211(bad))
 console.log('OK · 362 pares, 651 clubes, migración prospectiva, bajas y cambios manuales, reciprocidad, aforo, cierre y restauración')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
