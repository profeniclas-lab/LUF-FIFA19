const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=2721;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 // Disponibilidad exacta según el TSV de 211 filas. Los identificadores y preferencias anteriores no cambian.
 const expected='ARG AUS BEL BOL BRA BUL CAN CHI CMR COL CZE DEN ECU EGY ENG ESP FIN FRA GER GRE HUN IND IRL ISL ITA MEX NED NIR NOR NZL PAR PER POL POR ROU RSA RUS SCO SUI SVN SWE TUR URU USA VEN WAL'.split(' ')
 assert.equal(paises24.length,211);assert.deepEqual(paises24.filter((p,i)=>availableFifa24(i)).map(p=>p[2]).sort(),expected)
 assert.deepEqual(paises24.filter(p=>p[3]===2).map(p=>p[2]).sort(),['CZE','ECU','MEX','NOR','RUS','SCO','WAL'])
 const snapshot=()=>{persist13();return JSON.stringify(state)}
 const initial=snapshot(),nDay=plan23.findIndex(x=>x.kind==='N'),nRound=jornadaLun24[plan23[nDay].d]
 for(const f of ['all','both','one','none']){
  fifaFilter24=f;agendaQuery23=''
  const html=partidosN24(nDay),matches=nRound.filter(([x,y])=>matchesFifa24(x,y,f))
  assert.equal((html.match(/class="pais24"/g)||[]).length,2*matches.length)
  assert(html.includes(matches.length+' de '+nRound.length+' partidos'))
  for(const [x,y] of matches){assert(f==='all'||f==='both'&&fifaCount24(x,y)===2||f==='one'&&fifaCount24(x,y)>=1||f==='none'&&fifaCount24(x,y)===0)}
  const usa=paises24.findIndex(p=>p[2]==='USA'),against=jornadaLun24.flat().filter(([x,y])=>[x,y].includes(usa)&&matchesFifa24(x,y,f))
  assert.equal((nationMatches24(usa).match(/browse23\(/g)||[]).length,against.length)
 }
 fifaFilter24='both';agendaQuery23='Estados Unidos'
 const matches=nRound.filter(([x,y])=>matchesFifa24(x,y)&&[x,y].some(i=>paises24[i][2]==='USA'))
 assert.equal((partidosN24(nDay).match(/class="pais24"/g)||[]).length,2*matches.length)
 agendaQuery23='';fifaFilter24='all';assert.equal(snapshot(),initial)
 // Una oportunidad por avance. Las ofertas de todos los clubes se procesan; la IA conserva las cuotas.
 for(const i of ids){C(i).auto=false;C(i).accept=true}
 const buyers=ids.filter(i=>C(i).ids.length<=30).slice(0,4)
 assert.equal(buyers.length,4);for(const i of buyers)money(i,1e9,'Saldo de prueba')
 function freeOffer(i){
  const p=P().find(p=>p.i<0&&!p.moved&&p.pos!=='POR'&&p.o<=stats[i].o&&eligible(i,null,p)&&!pro().offers.some(o=>o.k===p.k))
  assert(p);assert(offer(i,p.k,0));return pro().offers.at(-1)
 }
 const calls=[],tick=marketTick26
 marketTick26=(close,fast=false)=>{if(windowOpen())calls.push([yr().day,yr().phase,close,fast]);return tick(close,fast)}
 const advance=(expected,close)=>{
  const n=calls.length,clock=pro().clock22,phase=yr().phase
  assert(step23());assert.equal(calls.length-n,expected)
  if(expected)assert.deepEqual(calls.at(-1).slice(2),[close,false])
  assert.equal(pro().clock22,clock+Number(phase===2))
 }
 const reload=()=>{const old=snapshot();restore(JSON.parse(old));assert.equal(snapshot(),old)}
 const previousInterest=playerResponses282
 playerResponses282=()=> 'Jugador de prueba'
 let o=freeOffer(buyers[0]);advance(1,false);assert.equal(o.status,'Rechazada')
 playerResponses282=()=> ''
 // Tras el rechazo se puede ofertar por otro jugador sin cambiar de día.
 o=freeOffer(buyers[0]);advance(1,false);assert.equal(o.stage23,2);assert.equal(P()[o.k].i,-1)
 // Otra propuesta en fase de cierre permite comprobar la firma también en el siguiente avance.
 let second=freeOffer(buyers[1]);advance(1,true);assert.equal(o.status,'Aceptada');assert.equal(second.stage23,2)
 assert.equal(yr().day,1);assert.equal(yr().phase,3)
 const secondK=second.k;reload();second=pro().offers.find(o=>o.k===secondK)
 const deals=pro().deals.length;advance(1,true);assert.equal(second.status,'Aceptada');assert.equal(pro().deals.length,deals+1)
 assert.equal(P()[secondK].i,buyers[1]);assert.equal(second.firma24,1);assert.equal(yr().day,2)
 reload();assert.equal(pro().deals.length,deals+1);assert.equal(yr().phase,0)
 // Confirmar el ciclo en días sin partido y de Naciones, con el cierre de J4 intacto.
 const seen=new Set()
 while(windowOpen()){
  const h=yr(),before=h.phase;seen.add(plan23[h.day].kind)
  advance(1,before>=2)
 }
 assert.equal(pro().j,pro().grace22);assert(seen.has('R'));assert(seen.has('N'));assert(seen.has('L'))
 assert(!pro().offers.some(o=>o.status==='Pendiente'));assert(calls.every(c=>!c[3]))
 for(let n=0;n<4;n++)advance(0,false)
 reload()
 // Preofertas: apertura J30 sólo avanza una etapa, nunca una firma acelerada.
 pro().j=29
 const i=buyers[2]
 const p=P().find(p=>p.i>=0&&p.i!==i&&p.pos!=='POR'&&!p.moved&&p.o<=stats[i].o&&eligible(i,null,p)&&eligible(p.i,p,null))
 assert(p);p.sale23=1;assert(offer(i,p.k,p.v*2));const early=pro().early.at(-1);early.approved=true
 const n=calls.length;leagueEnd(30);assert.equal(calls.length,n+1);assert.equal(calls.at(-1)[3],false)
 assert.equal(early.stage23,1);assert.equal(early.status,'Pendiente');assert(windowOpen())
 playerResponses282=previousInterest
 console.log('OK · LUF 2.7 Fase 2.1: cuatro momentos, rechazos, firmas, ventana inicial, preofertas, restauración y 46 selecciones con filtros')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
