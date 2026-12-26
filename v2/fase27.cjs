const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=270;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 assert.equal(pages[26],'Planteles');assert.equal(pages[40],'Rendimiento de clubes')
 const i=0,j=1,k=squad(i)[0].k,player=P()[k],list=C(i).ids.slice().reverse(),before=list.slice()
 const options=(html)=>[...html.matchAll(/<option value="(\d+)"/g)].map(x=>+x[1])
 const expected=list.slice().sort((a,b)=>P()[b].o-P()[a].o||a-b)
 for(const pos of [undefined,'DFC']){const html=pick20(list,k,pos);assert.deepEqual(options(html),expected);assert(html.includes('value="'+k+'" selected'));assert(html.includes('Global'))}
 assert.deepEqual(list,before)
 const c=C(i);c.venueName='Estadio prueba';c.archRival=j
 assert(clubData20(i).includes('Global del DT'));assert(clubData20(i).includes('Estadio prueba'));assert(clubData20(i).includes(nameOf(j)))
 assert(!clubData20(i).includes('Editar estadio y rival'));assert(editClubLink(i).includes('Editar estadio y rival'))
 const start=c.cash;money(i,-123,'Movimiento de prueba');assert.equal(c.ledger.at(-1)[8],yr().day);assert.equal(c.cash,start-123)
 c.ledger.push([season(),0,'Movimiento de prueba anterior',0,c.cash,'otros'])
 const html=financeLedger(i);assert(html.includes('<th>Fecha</th>')&&html.includes(date22(yr().day))&&html.includes('sin fecha'))
 assert(!tracked27(player));miClub24(i,true);assert(tracked27(player));assert(!pro().tracked.includes(k))
 headline26(player,'Lesiones','Lesión comunicada');headline26(player,'Lesiones','Lesión comunicada')
 assert.equal(pro().v26.feed.Seguimiento.filter(n=>n.k===k&&n.text==='Lesión comunicada').length,1)
 section26='Seguimiento';assert(newsPlayers26().includes('Lesión comunicada'))
 // Probar incorporación/salida sin cambiar los índices ni la partida real.
 const prior=player.i;player.i=j;assert(!tracked27(player));assert(tracked27(player,i));player.i=i;assert(tracked27(player));player.i=prior
 pro().tracked.push(k);miClub24(i,false);assert(tracked27(player));pro().tracked=[];assert(!tracked27(player))
 // Partidos con goleadas, normales y penales en todos los ámbitos.
 const savedLog=log13;log13=[
  {x:i,y:j,r:[4,0,0,null],type:'league'},
  {x:i,y:j,r:[2,1,0,null],type:'cup'},
  {x:i,y:j,r:[1,1,0,i],type:'playoff'},
  {x:i,y:j,r:[0,1,0,null],type:'alt'},
  {x:i,y:j,r:[0,4,0,null],type:'champions'},
  {x:i,y:j,r:[3,0,0,null],type:'altko'},
  {x:i,y:j,r:[0,0,0,null],type:'groups'},
 ]
 const p=performance27().rows[i];assert.deepEqual([p.pj,p.vg,p.vn,p.e,p.dn,p.dg,p.points],[7,1,2,2,1,1,18]);assert.equal(p.pct,100*18/35)
 assert.equal(performance27(season(),'favorites').rows[i].e,2)
 assert.equal(performance27(season(),'alternative').rows[i].pj,2)
 const archive=archivePerformance27();validatePerformance27(archive)
 assert.throws(()=>validatePerformance27({...archive,champions:[]}));assert.deepEqual(archive.favorites[i],[0,0,2,0,0])
 const currentHistory=state.history;state.history=[{performance27:archive}]
 assert.equal(performance27(1,'favorites').rows[i].e,2);assert.equal(performance27(1,'favorites').partial.length,0)
 assert(performance27(1,'league').partial.length);delete state.history[0].performance27;assert(performance27(1,'favorites').partial.length)
 state.history=currentHistory
 performanceFav27=true;assert(performancePanel27().includes('160 clubes'));performanceFav27=false
 performanceMine27=true;assert(performancePanel27().includes('0 clubes'));performanceMine27=false
 assert(performancePanel27().includes('651 clubes'));assert(performancePanel27().includes('% Puntos'))
 log13=savedLog;delete c.venueName;refreshRivals()
 // Cierre real: no sumar resultados provisionales; los movimientos nuevos tienen fecha.
 assert.equal(performance27().rows.reduce((n,r)=>n+r.pj,0),0)
 assert(step23());assert(step23());assert.equal(performance27().rows.reduce((n,r)=>n+r.pj,0),0)
 assert(step23());const results=performance27().rows;assert.equal(results.reduce((n,r)=>n+r.pj,0),2*log13.length)
 assert.equal(results.reduce((n,r)=>n+r.g,0),results.reduce((n,r)=>n+r.p,0))
 const snapshot=JSON.stringify(state);restore(JSON.parse(snapshot));assert.equal(JSON.stringify(state),snapshot)
 assert.deepEqual(performance27().rows,results)
 assert.equal(P()[k].k,k)
 console.log('OK · LUF 2.7 Fase 1: selectores, DT, ficha, fecha, seguimiento, rendimiento, penales, filtros, restauración')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
