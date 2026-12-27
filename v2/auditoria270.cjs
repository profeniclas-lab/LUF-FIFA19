const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=27030;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 // Integridad referencial de la base y las plantillas (no recatalogar jugadores).
 assert.equal(ids.length,651);assert.equal(new Set(teams.map(t=>t[3])).size,651)
 assert.equal(catalogo.length,651);assert.equal(new Set(catalogo.map(t=>t[5])).size,651)
 assert.equal(P().length,24338);assert.equal(new Set(fichas.map(t=>t[0])).size,25508)
 assert.equal(paises24.length,211);assert.equal(new Set(paises24.map(t=>t[2])).size,211)
 assert.equal(paises24.filter((_,i)=>availableFifa24(i)).length,46)
 const held=ids.flatMap(i=>C(i).ids)
 assert.equal(new Set(held).size,held.length)
 assert(P().every((p,k)=>p.k===k&&(p.i===-1?!held.includes(k):C(p.i).ids.includes(k))))
 assert(ids.every(i=>C(i).ids.length>=18&&C(i).ids.length<=35&&squad(i).filter(p=>p.pos==='POR').length<=3))
 assert.deepEqual(Array.from({length:13},(_,i)=>group(i+1).length),[51,...Array(12).fill(50)])
 assert.equal(jornadaLun24.flat().length,5490)
 assert.equal(new Set(jornadaLun24.flat().map(([x,y])=>[Math.min(x,y),Math.max(x,y)].join('-'))).size,5490)
 console.log('Base · 651 clubes, 24338 fichas activas,',held.length,'jugadores en planteles, 211 selecciones, 46 FIFA')
 const saveExact=()=>{persist13();return JSON.stringify(state)}
 // Restaurar marcador provisional de Naciones y detectar datos parciales.
 while(plan23[yr().day].kind!=='N')assert(step23())
 lun24().scores[0]=[2,1,1]
 let good=saveExact();restore(JSON.parse(good));assert.equal(saveExact(),good)
 let l=lun24();l.scores[0]=[-1,1,1];assert.throws(()=>validarLun24(),/Marcador provisional/)
 l.scores[0]=[2,1,1];l.scores[999]=[1,0,0];assert.throws(()=>validarLun24(),/Marcador provisional/);delete l.scores[999]
 const call=l.calls.pop();assert.throws(()=>validarLun24(),/Fecha internacional/);l.calls.push(call)
 assert.equal(saveExact(),good)
 while(yr().phase!==3)assert(step23())
 assert.equal(lun24().rounds.length,1)
 good=saveExact();restore(JSON.parse(good));assert.equal(saveExact(),good)
 l=lun24()
 const match=l.actas[0][0],row=match[0][0]
 assert.equal(row.length,10)
 const original=l.actas.pop();assert.throws(()=>validarLun24(),/Acta de Naciones/);l.actas.push(original)
 const copy=row.slice();row[4]=NaN;assert.throws(()=>validarLun24(),/Acta de Naciones/);row[4]=copy[4]
 row[8]=-1;assert.throws(()=>validarLun24(),/Acta de Naciones/);row[8]=copy[8]
 match[0].push(row);assert.throws(()=>validarLun24(),/Acta de Naciones/);match[0].pop()
 assert.equal(saveExact(),good)
 // Un acta antigua de seis columnas todavía se carga sin alterar información.
 l.actas[0][0]=match.map(side=>side.map(r=>r.slice(0,6)))
 const historical=saveExact();restore(JSON.parse(historical));assert.equal(saveExact(),historical)
 assert.deepEqual(lun24().rounds[0][0],[2,1,1])
 // Riesgo explícito de deuda: sin ingresos, gastos, ayuda ni refinanciación.
 const i=0,c=C(i);c.auto=false;c.cash=c.debtBase26=-1000000;c.refi26=null
 let exact=1000000n,matches=0
 while(Number.isSafeInteger(c.cash)&&matches<700){
  debtStart26(i,0,0,1,0,pro().j);debtEnd26(i)
  exact+=(exact*5n+50n)/100n;matches++
 }
 assert(!Number.isSafeInteger(c.cash));assert(exact>BigInt(Number.MAX_SAFE_INTEGER))
 assert.equal(precisionRisk270(i),2);assert(precisionWarning270().includes('Alerta de precisión contable'))
 console.log('Riesgo contable reproducible · deuda inicial 1000000, partidos',matches,'saldo JS',c.cash,'deuda entera de referencia',exact.toString())
 c.cash=c.debtBase26=-Math.floor(Number.MAX_SAFE_INTEGER*.95);assert.equal(precisionRisk270(i),1)
 // La prueba no altera el reglamento ni conserva esta deuda ficticia.
 restore(JSON.parse(historical));assert.equal(saveExact(),historical)
 console.log('OK · Auditoría 2.7.0: integridad, provisional inválido, actas mixtas, convocatorias, recuperación y riesgo de precisión')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
