const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=2722
 const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 Math.random=rng
 const base={f:0,a:0,diff:0,min:90,pos:'MC'}
 const rate=(params={},noise=0)=>rating2722({...base,...params},noise)
 assert.equal(rate({min:0}),6.6)
 assert.equal(rate({min:0},-.4),6.2);assert.equal(rate({min:0},.4),7)
 assert.equal(rate({min:0,g:1}),8.1);assert.equal(rate({min:0,ass:1}),7.4)
 assert.equal(rate({min:0,y:1}),6.4);assert.equal(rate({min:0,r:1}),5.1)
 assert.equal(rate({min:0,lost:3}),6.5);assert.equal(rate({min:0,lost:6}),6.4);assert.equal(rate({min:0,lost:1.5}),6.6)
 assert.equal(rate({min:0,duels:1}),7.4);assert.equal(rate({min:0,saves:1}),7.4)
 assert.equal(rate({min:0,duels:3,saves:10}),9.6)
 assert.equal(rate({min:0,g:100}),10);assert.equal(rate({min:0,r:100}),1)
 assert.equal(rate({f:0,a:999,min:90,pos:'POR',g:1}),1)
 // El mismo marcador se evalúa igual independientemente del ánimo o los penales.
 for(const [f,a,expected] of [[5,1,1],[4,1,.5],[1,0,.5],[1,1,0],[1,4,-.5],[1,5,-1]])assert.equal(resultRating2722(f,a),expected)
 const thresholds=[7,10,20,30,40],weak=[[.5,.25,.1],[1,.5,.25],[1.5,1.25,1],[2,1.75,1.25],[2.5,2.25,1.5]],strong=[[-.25,-.5],[-.5,-.75],[-.75,-1],[-1,-1.5],[-1.25,-2]]
 for(const [i,d] of thresholds.entries()){
  for(const gap of [d,d+.01]){
   assert.deepEqual([meritRating2722(1,0,gap),meritRating2722(1,1,gap),meritRating2722(0,3,gap)],weak[i])
   assert.equal(meritRating2722(0,4,gap),0)
   assert.deepEqual([meritRating2722(1,1,-gap),meritRating2722(0,4,-gap)],strong[i])
   assert.equal(meritRating2722(1,0,-gap),0)
  }
  assert.equal(meritRating2722(1,0,d-.01),i?weak[i-1][0]:0)
  assert.equal(meritRating2722(0,1,1-d-.99),i?strong[i-1][1]:0)
 }
 assert.equal(collectiveRating2722(0,0,'POR'),1)
 assert.equal(collectiveRating2722(0,3,'POR'),-.96)
 for(const [f,a,diff,floor] of [[1,0,0,6.7],[4,0,0,7],[3,3,20,7],[0,3,20,6.7]]){
  for(const min of [45,60,90])assert.equal(floorRating2722(f,a,diff,min),floor)
  assert.equal(floorRating2722(f,a,diff,44),0)
 }
 assert.equal(floorRating2722(0,3,19.99,90),0);assert.equal(floorRating2722(0,4,40,90),0)
 assert.equal(rate({pos:'POR',f:4,a:3,min:45},-.4),6.7)
 assert.equal(rate({pos:'POR',f:4,a:3,min:45,y:1,r:1},-.4),5)
 assert.equal(rate({pos:'POR',f:4,a:3,min:45,saves:1},-.4),7.5)
 assert.equal(rate({pos:'POR',f:4,a:3,min:44},-.4),5.9)
 assert.equal(rate({pos:'POR',f:0,a:1,min:30}),6.2)
 assert.equal(rate({pos:'POR',f:0,a:1,min:60}),5.8)
 assert.equal(rate({pos:'POR',f:0,a:1,min:90}),5.8)
 assert.equal(rate({pos:'POR',f:0,a:3,diff:20,min:90},-.4),6.7)
 assert.equal(rate({f:1,a:1,diff:25,pos:'POR',m:0}),rate({f:1,a:1,diff:25,pos:'POR',m:100}))
 assert.deepEqual(highlights2722('POR',90,0,1,20,[0,12]),[0,12])
 assert.deepEqual(highlights2722('POR',90,0,1,20,[0,0]),[0,0])
 assert.deepEqual(highlights2722('POR',90,0,1,20,null,false),[0,0])
 Math.random=()=>0
 assert.deepEqual(highlights2722('POR',90,0,1,20),[0,3])
 assert.deepEqual(highlights2722('DFC',90,0,1,20),[3,0])
 assert.deepEqual(highlights2722('DC',90,0,1,20),[0,0])
 assert.deepEqual(highlights2722('POR',0,0,1,20),[0,0])
 Math.random=rng
 // Comparación pareada: mismos goles, minutos, diferencia, tarjetas y percentil de azar.
 const counts={}
 for(let n=0;n<100000;n++){
  const pos=positions[n%11],diff=Math.round((rng()+rng()-1)*45),min=n%4===0?randomInt(5,44):n%4===1?randomInt(45,89):90
  const f=poisson(1.32*Math.exp(-diff*.035)),a=poisson(1.32*Math.exp(diff*.035))
  const g=pos!=='POR'&&f&&rng()<attack[pos]*.25?1:0,ass=pos!=='POR'&&f&&rng()<attack[pos]*.2?1:0
  const y=+(rng()<.083),r=+(rng()<.003),lost=rng()<.05?9:0,m=100*rng(),noise=rng()*.8-.4
  const [duels,saves]=highlights2722(pos,min,f,a,diff),impact=collectiveRating2722(f,a,pos)
  const old=clamp(Math.round((6.2+Math.sign(f-a)*.35+impact+g*.85+ass*.5-r*1.8-y*.22+clamp(diff/24,-.4,.7)+(m-50)/130-lost*.1+noise*2)*10)/10,1,10)
  const next=rating2722({pos,diff,min,f,a,g,ass,y,r,lost,duels,saves},noise)
  const c=counts[pos]??=[0,0,0,0,0,0,0];c[0]++;c[1]+=old;c[2]+=next;c[3]+=+(old===10);c[4]+=+(next===10);c[5]+=+(old>=7.5);c[6]+=+(next>=7.5)
 }
 console.log('Comparación pareada · puesto, n, media anterior/nueva, % nota 10 anterior/nueva, % >=7.5 anterior/nueva')
 for(const [pos,[n,a,b,c,d,e,f]] of Object.entries(counts))console.log(pos,n,...[a/n,b/n,c/n*100,d/n*100,e/n*100,f/n*100].map(x=>x.toFixed(2)))
 const all=Object.values(counts).reduce((a,b)=>a.map((v,j)=>v+b[j]),Array(7).fill(0))
 console.log('TOTAL',all[0],...all.slice(1).map((v,j)=>(v/all[0]*(j>=2?100:1)).toFixed(2)))
 // Integración: acta manual, acciones simuladas, tarjetas internacionales y persistencia.
 state.seed=2722;init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 const i=ids[0],xi=lineup(i,'L'),k=xi[0],def=xi[3],scorer=xi[10]
 const inputs=[[k,0,2],[def,2,0]],metrics26=Object.fromEntries(inputs.map(([j,d,s])=>[j,[d,s]]))
 const manual={xi,events:[['gol',scorer,30,def],['amarilla',def,45],['roja',def,60]],fixed:true,metrics26}
 const orig=rating2722 // función única usada en los dos motores
 const seen=[]
 rating2722=(arg,noise)=>{const mark=orig(arg,0);seen.push([arg,mark]);return mark}
 const rows=playTeam(i,'L',1,0,20,null,manual,'L-0-0',0)
 assert.equal(rows.length,xi.filter(k=>k!=null).length)
 assert.deepEqual(rows.find(r=>r[0]===k).slice(9),[0,2])
 assert.deepEqual(rows.find(r=>r[0]===def).slice(9),[2,0])
 assert.equal(rows.find(r=>r[0]===def)[1],60)
 for(const [j,row] of rows.entries()){const [arg,mark]=seen[j];assert.equal(row[2],mark);assert.deepEqual(row.slice(3,7),[arg.g,arg.ass,arg.y,arg.r]);assert.equal(P()[row[0]].last.at(-1),mark)}
 assert(rows.filter(r=>![k,def].includes(r[0])).every(r=>r[9]===0&&r[10]===0))
 const j=pairs(0)[0].find(j=>j!==i)??ids[1]
 registerSide(i,j,'L-0-0',0,[1,0,1,null],rows)
 const sheet=C(i).recent[0],legacy=sheet.slice();legacy[9]=rows.map(r=>r.slice(0,9).join(',')).join('|')
 C(i).recent.push(legacy)
 assert(sheetDetails(i,sheet).includes('Intervenciones')&&sheetDetails(i,legacy).includes('—'))
 seen.length=0
 const national=jugarN24(0,1,2,20)
 for(const [j,[k,min,g,ass,mark,pos,y,r,duels,saves]] of national.entries()){
  const [arg,v]=seen[j];assert.equal(mark,v);assert.deepEqual([arg.min,arg.g,arg.ass,arg.y,arg.r,arg.duels,arg.saves],[min,g,ass,y,r,duels,saves])
  assert.equal(lun24().players[k][4],Math.round(mark*100))
 }
 rating2722=orig
 persist13();const snapshot=JSON.stringify(state)
 restore(JSON.parse(snapshot));persist13();assert.equal(JSON.stringify(state),snapshot)
 console.log('OK · Fase 2.2: fórmula, umbrales, pisos, minutos, acciones, actas de ambos motores y guardado exacto')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
