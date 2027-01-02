const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const original=JSON.parse(read('base.js').split('fichas=')[1])
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=212;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 save=()=>{persist13();return Promise.resolve(true)};backup=()=>{};render=()=>{};storageReady=true
 const parse=text=>text.replace(/(?:\r?\n)+$/,'').split(/\r?\n/).map(s=>s.split('\t'))
 const copy=x=>JSON.parse(JSON.stringify(x))
 const auditBefore=(before,n)=>{
  const after=copy(state)
  assert.equal(after.pro.players.length,n+996)
  assert(after.pro.players.slice(n).every(p=>p.i===-1&&p.years===0&&p.apps===0&&p.min===0&&p.g===0&&p.a===0))
  for(let k=n;k<after.pro.players.length;k++){
   const p=after.pro.players[k],f=fichas[k]
   assert.equal(p.k,k);assert.equal(p.o,f[2]);assert.equal(p.age,f[5]);assert.equal(p.cap,f[9]);assert.equal(p.v,f[7]);assert.equal(p.pos,f[4])
  }
  after.pro.players.length=n
  if(after.pro.lun24)after.pro.lun24.pais.length=n
  delete after.pro.catalog212
  // 2.10.3 activa rivalidades prospectivas también al importar respaldos.
  // El único delta adicional permitido es el índice de rival principal vigente.
  if(!before.rivals213&&after.rivals213){
   delete after.rivals213
   for(const [i,c] of after.pro.clubs.entries()){
    const old=before.pro.clubs[i]
    if(Object.hasOwn(old,'archRival'))c.archRival=old.archRival
    else delete c.archRival
   }
  }
  // Every existing field, including contracts, ledger, bookings, results,
  // selections, match reports, offers, statistics and favorites must match.
  assert.deepEqual(after,before)
 }
 const checkCatalog=()=>{
  assert.equal(replacements212.length,283);assert.equal(additions212.length,996);assert.equal(activeCount28,25334)
  assert.equal(replacements212.filter(r=>r[1]!==r[2]).length,251)
  const replaced=new Map(replacements212.map(r=>[r[0],r]))
  for(let k=0;k<oldActive212;k++){
   let expected=original[k].slice(),r=replaced.get(k)
   if(r){assert.equal(expected[0],r[1]);expected[0]=r[2];expected[1]=r[3]}
   assert.deepEqual(fichas[k],expected)
  }
  assert.equal(new Set(fichas.map(f=>f[0])).size,fichas.length)
  assert(additions212.every(f=>f[3]===-1&&f[8]==='libre'&&syncRoles29.has(f[4])&&f[9]>=f[2]))
 }
 checkCatalog()
 // Simulated old compact and legacy backups, including the historic excluded
 // records. New players are appended, not inserted; re-import is idempotent.
 for(const legacy of [false,true]){
  state={version:1,seed:212,fav:ids.slice(0,24),days:[],scores:{}}
  init();resetFavCup();initializePro(legacy)
  const n=legacy?oldFull212:oldActive212
  P().length=n;delete pro().catalog212
  state.setup23=true;enroll23(state.fav);pro().mis24=[0,650]
  persist13();const before=copy(state)
  restore(copy(before));auditBefore(before,n);checkCatalog()
  if(legacy)for(let k=oldActive212;k<oldFull212;k++)assert.deepEqual(fichas[k],original[k])
  const snapshot=JSON.stringify(state);restore(JSON.parse(snapshot));assert.equal(JSON.stringify(state),snapshot)
  const s=fifaSnapshot29();assert.equal(s.errorCount,0,s.errors.join('; '));assert.equal(s.counts.players,25334);assert.equal(s.counts.excluded,legacy?1170:0)
  assert.equal(new Set(parse(s.files.players).slice(1).map(r=>r[0])).size,25334)
  // Prior seasons have no artificial rows for a new player.
  pro().archives.push(Array(n).fill(null));assert(careerRows211(P()[n]).includes('Libre'));pro().archives.pop()
 }
 // Fresh game, no exclusions, no new automatic signings during setup.
 state={version:1,seed:212,fav:ids.slice(0,24),days:[],scores:{}}
 init();resetFavCup();initializePro();state.setup23=true;enroll23(state.fav)
 assert.equal(P().length,25334);assert(P().every(p=>fifaCompatible28(p.k)))
 assert(P().slice(oldActive212).every(p=>p.i===-1))
 assert.equal(fifaSnapshot29().errorCount,0)
 // Optional private fixtures: never checked into Git or printed.
 if(process.env.LUF_MIGRATION_INPUTS){
  const root=process.env.LUF_MIGRATION_INPUTS
  const before=JSON.parse(fs.readFileSync(path.join(root,'LUF2-T1-fecha-9.json'),'utf8'))
  const oldPlayers=parse(fs.readFileSync(path.join(root,'LUF_players_export(1).tsv'),'utf8').replace(/^\uFEFF/,''))
  const oldTeams=fs.readFileSync(path.join(root,'LUF_teams_export(1).tsv'),'utf8').replace(/^\uFEFF/,'')
  const expected=JSON.parse(fs.readFileSync(path.join(root,'expected212.json'),'utf8'))
  assert.deepEqual(replacements212,expected.replacements);assert.deepEqual(additions212,expected.additions)
  restore(copy(before));auditBefore(before,24338);checkCatalog()
  const s=fifaSnapshot29();assert.equal(s.errorCount,0,s.errors.join('; '))
  const rows=parse(s.files.players);assert.deepEqual(rows[0],oldPlayers[0])
  const idChanges=new Map(replacements212.map(r=>[String(r[1]),String(r[2])]))
  const oldRows=oldPlayers.slice(1).map(r=>[idChanges.get(r[0])||r[0],...r.slice(1)])
  assert.deepEqual(rows.slice(1,24339),oldRows)
  assert.deepEqual(parse(s.files.teams),parse(oldTeams))
  assert.deepEqual(rows.slice(1).map(r=>+r[0]).sort((a,b)=>a-b),expected.eligibleIds)
  assert(rows.slice(24339).every(r=>r[1]==='111592'))
  assert.equal(s.counts.assigned,18777);assert.equal(s.counts.free,6557)
  const snapshot=JSON.stringify(state);restore(JSON.parse(snapshot));assert.equal(JSON.stringify(state),snapshot)
  fs.writeFileSync(path.join(root,'migrated_players.tsv'),s.files.players);fs.writeFileSync(path.join(root,'migrated_teams.tsv'),s.files.teams)
  console.log('OK · Respaldo real: 24.338 registros previos intactos, 651 clubes idénticos, 18.777 con club, 6.557 libres, 996 altas, 283 identidades, TSV exactos y reimportación')
 }
 console.log('OK · Migración FIFA 19 Fase 2.1: 25.334 elegibles, versiones compacta/legacy, alta libre, historial, unicidad, nacionalidad, restauración idempotente')
}
new Function('assert','document','confirm','alert','fs','path','process','original',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)},fs,path,process,original)
