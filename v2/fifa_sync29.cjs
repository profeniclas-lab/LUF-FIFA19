const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=29;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{};storageReady=true
 state.fav=ids.slice(0,24);state.setup23=true;enroll23(state.fav);pro().mis24=[0,650]
 const parse=text=>text.slice(0,-2).split('\r\n').map(s=>s.split('\t'))
 const snap=()=>JSON.stringify(state)
 const initial=snap()
 let s=fifaSnapshot29()
 assert.equal(s.errorCount,0,JSON.stringify(s.errors));assert.equal(snap(),initial)
 assert.equal(s.counts.clubs,651);assert.equal(s.counts.players,25334)
 assert.equal(s.counts.assigned+s.counts.free,25334);assert.equal(s.counts.excluded,0)
 assert(!s.files.lineups);assert.equal(s.counts.lineups,0)
 const players=parse(s.files.players),clubs=parse(s.files.teams)
 assert.deepEqual(players.shift(),['playerid','teamid','overallrating','position1','position2'])
 assert.deepEqual(clubs.shift(),['teamid','teamname','overallrating'])
 assert.equal(players.length,25334);assert.equal(clubs.length,651)
 assert.equal(new Set(players.map(r=>r[0])).size,25334);assert.equal(new Set(clubs.map(r=>r[0])).size,651)
 assert(players.every((r,k)=>r.length===5&&+r[0]===fichas[k][0]&&+r[1]===(P()[k].i===-1?111592:teams[P()[k].i][3])&&+r[2]===P()[k].o&&r[3]===P()[k].pos&&r[4]===''))
 assert(clubs.every((r,k)=>r.length===3&&+r[0]===teams[ids[k]][3]&&r[1]===nameOf(ids[k])&&+r[2]===stats[ids[k]].o))
 // A transferred player, an agent, injury, suspension, precision and multiple learned positions.
 const i=0,j=1,p=squad(i).find(p=>p.pos==='DFC'),f=P().find(p=>p.i===-1),q=squad(j).find(p=>p.pos==='POR')
 C(i).ids=C(i).ids.filter(k=>k!==p.k);C(j).ids.push(p.k);p.i=j
 p.o=78.125;p.hurt=5;p.ban.L=3;p.extra=['MC','LI'];f.o=66.375;stats[j].o=84.123
 C(j).pins22={0:q.k,3:p.k}
 const before=snap();s=fifaSnapshot29();assert.equal(snap(),before);assert.equal(s.errorCount,0,JSON.stringify(s.errors))
 const rows=parse(s.files.players),tm=parse(s.files.teams),xi=parse(s.files.lineups)
 assert.deepEqual(rows[p.k+1],[String(fichas[p.k][0]),String(teams[j][3]),'78.125','DFC','MC'])
 assert.deepEqual(rows[f.k+1],[String(fichas[f.k][0]),'111592','66.375',f.pos,''])
 assert.equal(tm[j+1][2],'84.123')
 assert.deepEqual(xi,[['teamid','playerid','position','lineup_order'],[String(teams[j][3]),String(fichas[q.k][0]),'POR','1'],[String(teams[j][3]),String(fichas[p.k][0]),'DFC','4']])
 assert.equal(s.counts.manualClubs,1);assert.equal(s.counts.completeClubs,0);assert.equal(s.counts.secondaryExtra,1)
 const pinned=bestEleven22(j);C(j).pins22=Object.fromEntries(pinned.map((k,n)=>[n,k]))
 s=fifaSnapshot29();assert.equal(s.counts.completeClubs,1);assert.equal(s.counts.lineups,11)
 // A stale pin is not invented or reassigned; valid exports remain available.
 C(j).pins22={0:q.k,3:p.k,4:p.k,5:squad(i)[0].k}
 s=fifaSnapshot29();assert.equal(s.errorCount,0);assert.equal(s.counts.invalidPins,3);assert.equal(s.counts.lineups,1)
 C(j).pins22={}
 function invalid(apply,revert){
  apply();const bad=fifaSnapshot29();assert(bad.errorCount>0);assert.deepEqual(bad.files,{});revert()
 }
 const old=fichas[p.k][0],oldTeam=teams[j][3],oldO=p.o,oldPos=p.pos
 invalid(()=>{fichas[p.k][0]=fichas[f.k][0]},()=>{fichas[p.k][0]=old})
 invalid(()=>{teams[j][3]=teams[i][3]},()=>{teams[j][3]=oldTeam})
 invalid(()=>{p.o=NaN},()=>{p.o=oldO})
 invalid(()=>{p.pos='XX'},()=>{p.pos=oldPos})
 invalid(()=>{C(j).ids.push(p.k)},()=>{C(j).ids.pop()})
 invalid(()=>{p.i=-2},()=>{p.i=j})
 invalid(()=>{C(j).ids=C(j).ids.filter(k=>k!==p.k)},()=>{C(j).ids.push(p.k)})
 assert.equal(fifaSnapshot29().errorCount,0)
 // Legacy catalog: only historically compatible active records; no deletion.
 initializePro(true)
 const legacy=snap(),oldData=fifaSnapshot29()
 assert.equal(oldData.counts.excluded,1170);assert.equal(oldData.counts.players,25334)
 assert.equal(oldData.errorCount,0,JSON.stringify(oldData.errors));assert.equal(snap(),legacy)
 // Old LUF positional aliases map exactly to the nine positions without mutation.
 const alias=P().find(x=>x.pos==='MC');alias.pos='MCD';alias.extra=['MCD','EI','ED']
 const a=fifaSnapshot29();assert.equal(a.errorCount,0);assert.equal(parse(a.files.players)[alias.k+1][3],'MC');assert.equal(parse(a.files.players)[alias.k+1][4],'MI')
 console.log('OK · FIFA 19 SYNC: 651 clubes, 25334 jugadores, IDs, decimales, libres, lesiones, posiciones, titulares persistentes, validación y legacy')
 console.log('Base de prueba · '+JSON.stringify(oldData.counts))
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
