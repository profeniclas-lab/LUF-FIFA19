const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
async function test(){
 let seed=281;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro(true);save=()=>{persist13();return Promise.resolve(true)};backup=()=>{};render=()=>{};storageReady=true
 // A 2.7 save can still be read without changing indexes or silently resetting its data.
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 pro().mis24=[3,12,650];state.fav=state.fav.filter(i=>i!==650)
 assert.equal(P().length,25508)
 const first=state.fav.slice(),mine=pro().mis24.slice()
 const pref=decodeClubPrefs28({format:'LUF-PREFERENCIAS-2',fifa:first.map(i=>teams[i][3]),misClubes:mine.map(i=>teams[i][3])})
 assert.deepEqual(pref,{fav:first,mine})
 assert.equal(decodeClubPrefs28({format:'LUF-FAVORITOS-1',fifa:[teams[0][3]]}).mine,null)
 assert.deepEqual(decodeClubPrefs28(state).mine,mine)
 assert.throws(()=>decodeClubPrefs28({format:'LUF-PREFERENCIAS-2',fifa:[-999],misClubes:[]}))
 assert.throws(()=>decodeClubPrefs28({format:'LUF-PREFERENCIAS-2',fifa:[],misClubes:[teams[0][3],teams[0][3]]}))
 // Old accepted trades were counted in both buy counters; rejected records don't consume a quota.
 C(0).buy=4;C(1).buy=3
 delete C(0).swaps28;delete C(1).swaps28
 pro().offers=[{to:0,from:1,k:0,swap:1,status:'Aceptada'},{to:0,from:1,k:2,swap:3,status:'Rechazada'}]
 ensureMarket28()
 assert.deepEqual([quota28(0),quota28(0,true),quota28(1),quota28(1,true)],[3,1,2,1]);ensureMarket28()
 assert.deepEqual([quota28(0),quota28(0,true)],[3,1])
 pro().offers=[];await save();restore(JSON.parse(JSON.stringify(state)));assert.equal(P().length,25508)
 // Restart is explicit and keeps both preferences (including clubs not favourited).
 await restart23()
 assert(!yr()&&state.setup23);assert.deepEqual(state.fav,first);assert.deepEqual(pro().mis24,mine)
 assert.equal(P().length,24338);assert.equal(fichas.filter(f=>f[8]==='femenina').length,1112);assert.equal(fichas.filter(f=>f[8]==='especial').length,58)
 await save();restore(JSON.parse(JSON.stringify(state)));assert.deepEqual(pro().mis24,mine)
 enroll23(state.fav);assert.deepEqual(pro().mis24,mine);assert.equal(P().length,24338)
 assert.equal(lun24().pais.length,24338);assert.equal(lun24().pais.filter(i=>i>=0).length,24338)
 assert(ids.every(i=>C(i).ids.length>=18&&C(i).ids.length<=35&&quota28(i)===0&&quota28(i,true)===0))
 assert(P().every(p=>fifaCompatible28(p.k)));assert(!P()[24338])
 assert(misClubes24().includes(positionMine28(mine[0])));assert(misClubes24().includes(dayClub26(mine[0])))
 // Four direct signings plus four swaps, not eight of either type.
 const i=ids.find(i=>C(i).ids.length<=31&&squad(i).filter(p=>p.pos!=='POR'&&!p.moved).length>=10)
 C(i).cash=1e12
 for(let n=0;n<4;n++){
  const p=P().find(p=>p.i===-1&&!p.moved&&p.pos!=='POR'&&eligible(i,null,p))
  assert(offer(i,p.k,0));const o=pro().offers.at(-1);o.agreed23=true;decide(o,true,true);assert.equal(o.status,'Aceptada')
 }
 assert.equal(quota28(i),4);assert.equal(quota28(i,true),0)
 const free=P().find(p=>p.i<0&&!p.moved&&p.pos!=='POR')
 assert(!offer(i,free.k,0));assert(!eligible(i,null,free))
 for(let n=0;n<4;n++){
  let pair
  for(const q of squad(i).filter(p=>!p.moved&&p.pos!=='POR')){
   for(const j of ids){
    if(j===i||quota28(j,true)>=4)continue
    const p=squad(j).find(p=>!p.moved&&p.pos===q.pos&&eligible(i,q,p)&&eligible(j,p,q))
    if(p){pair=[p,q,j];break}
   }if(pair)break
  }
  assert(pair);const [p,q,j]=pair;C(j).cash=1e12;C(j).buy=4
  const before=quota28(j,true),terms=contractTerms27(p),other=contractTerms27(q)
  assert(offer(i,p.k,n%2?1000:-1000,q.k));const o=pro().offers.at(-1);o.agreed23=true;decide(o,true,true)
  assert.equal(o.status,'Aceptada');assert.equal(quota28(j,true),before+1);assert.equal(quota28(j),4)
  assert.deepEqual(contractTerms27(p),terms);assert.deepEqual(contractTerms27(q),other)
 }
 assert.equal(quota28(i),4);assert.equal(quota28(i,true),4)
 const q=squad(i).find(p=>!p.moved&&p.pos!=='POR'),j=ids.find(j=>j!==i&&squad(j).some(p=>!p.moved&&p.pos===q.pos&&eligible(j,p,q,true)&&eligible(i,q,p,true)))
 const p=squad(j).find(p=>!p.moved&&p.pos===q.pos&&eligible(j,p,q,true)&&eligible(i,q,p,true))
 assert(!offer(i,p.k,0,q.k));assert(!eligible(i,q,p));assert(eligible(i,q,p,true))
 assert(!offer(i,24338,0))
 // Validate the TSV exactly: current club, free agent, unique IDs, exact columns, no incompatible players.
 const rows=teamPlayerRows28(),txt=teamPlayerTSV28().trim().split(/\r?\n/)
 assert.equal(rows.length,24338);assert.equal(txt.shift(),'playerid\tteamid');assert.equal(new Set(rows.map(r=>r[0])).size,rows.length)
 assert(rows.every(([k,t],n)=>k===fichas[n][0]&&t===(P()[n].i<0?111592:teams[P()[n].i][3])))
 assert.equal(compareFifaLinks28(teamPlayerTSV28()).missing.length,0)
 const missing=compareFifaLinks28('teamid\tplayerid\tposition\n'+rows[0][1]+'\t'+rows[0][0]+'\t0')
 assert.equal(missing.missing.length,24337);assert.throws(()=>compareFifaLinks28('id\tname\n1\tX'))
 // Current match presentation must remain present at every phase.
 const c=games23('L',0)[0][0];pro().mis24.push(c);assert(misClubes24().includes('Pendiente de simulación'))
 assert(step23());assert(step23());assert(dayClub26(c).includes('Simulado provisional'));assert(misClubes24().includes(dayClub26(c)))
 assert(step23());assert(dayClub26(c).includes('Cerrado'));assert(misClubes24().includes(dayClub26(c)))
 assert(step23());assert(misClubes24().includes(dayClub26(c)))
 assert(fitnessReport28(c).includes('Global efectivo'));assert(mineAlerts28().includes('Avisos de Mis clubes'))
 await save();const frozen=JSON.stringify(state);restore(JSON.parse(frozen));assert.equal(JSON.stringify(state),frozen)
 // Market opening resets both quotas.
 marketStart(30);assert(ids.every(i=>quota28(i)===0&&quota28(i,true)===0))
 console.log('OK · Fase 1: 1.170 exclusiones, preferencias/reinicio, compatibilidad histórica, 4+4, TSV y estados de partido')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)}).catch(e=>{console.error(e);process.exitCode=1})
