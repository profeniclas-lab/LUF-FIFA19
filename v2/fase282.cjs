const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=282;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro(true);save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 assert.deepEqual(Object.values(playerWeights282),[35,25,15,10,5,5,5])
 assert.deepEqual(Object.values(clubWeights282),[35,25,25,10,5])
 assert.equal(sum(Object.values(playerWeights282)),100);assert.equal(sum(Object.values(clubWeights282)),100)
 const first=group(1)[0],second=group(2)[0],eight=group(8)[0],last=group(13)[0]
 // Fixture deportiva: mismo jugador de 65, suplente en D1, titular en D13.
 const player={...squad(first).find(p=>p.pos==='DC'),pos:'DC',extra:[],o:65,cap:72,age:24,v:1e6,i:first,rol24:0,request:false}
 const mock=(k,o,pos='DC')=>({...player,k,o,pos,extra:[]})
 const ctx=marketContext282();ctx.standings=[]
 for(const i of [second,eight,last]){stats[i].o=65;ctx.standings[i]=20;ctx.rosters.set(i,[mock(50000,61)])}
 const p2=playerAssessment282(second,player,{context:ctx}),p13=playerAssessment282(last,player,{context:ctx})
 assert.equal(p13.fit.label,'Titular probable');assert(p13.chance>=70);assert(p2.chance-p13.chance<=5)
 ctx.rosters.set(second,[mock(50000,75),mock(50001,73),mock(50002,71)])
 assert(playerAssessment282(second,player,{context:ctx}).chance<p13.chance)
 // D8 entrega 65 como relevo necesario; D2 entrega un excedente de 69, titular en D8.
 const q={...player,i:eight,pos:'DFC',o:65,v:1e6,rol24:0,k:60000}
 const p={...player,i:second,pos:'DC',o:69,v:2e6,rol24:0,k:60001}
 ctx.rosters.set(eight,[q,mock(50001,64,'DFC'),mock(50002,63,'DC')])
 ctx.rosters.set(second,[p,mock(50003,68,'DFC'),mock(50004,67,'DFC'),mock(50005,74),mock(50006,72)])
 const buyer=clubAssessment282(eight,p,q,1e6,ctx),seller=clubAssessment282(second,q,p,-1e6,ctx)
 const actual1=playerAssessment282(eight,p,{out:q,carry:true,context:ctx}),actual2=playerAssessment282(second,q,{out:p,carry:true,context:ctx})
 assert(buyer.chance>=70&&seller.chance>=70&&actual1.chance>=70&&actual2.chance>=60)
 assert(seller.chance>clubAssessment282(second,q,p,0,ctx).chance)
 assert(buyer.chance>clubAssessment282(eight,p,q,2e6,ctx).chance)
 console.log('Caso D1→D13:',p13.chance+' %; intercambio D8/D2:',buyer.chance,seller.chance,actual1.chance,actual2.chance)
 // Código real: consulta y sorteo idénticos sin consumo de azar; sin veto +10.
 const i=ids.find(i=>C(i).ids.length<35),f=P().find(p=>p.i<0&&p.pos!=='POR'&&!p.moved)
 C(i).cash=1e12;const prior=f.o;f.o=stats[i].o+15
 const before=seed,raw=JSON.stringify(state),assess=scoutingContext(i)(f)
 assert(assess.chance>0);assert.equal(assess.chance,playerAssessment282(i,f).chance);assert.equal(seed,before);assert.equal(JSON.stringify(state),raw)
 C(i).buy=4;assert.equal(scoutingContext(i)(f).chance,assess.chance);assert(scoutingContext(i)(f).blockedNow);assert(!offer(i,f.k,0));C(i).buy=0;f.o=prior
 // Negociación de verdad: evalúa al vendedor y a ambos jugadores, sólo firma al cierre.
 let pair
 for(const a of group(8))for(const b of group(2)){
  if(pair)break
  for(const y of squad(a).filter(p=>p.pos!=='POR')){const x=squad(b).find(p=>p.pos===y.pos&&eligible(a,y,p)&&eligible(b,p,y));if(x){pair=[a,b,x,y];break}}
 }
 assert(pair);const [a,b,x,y]=pair
 C(a).cash=C(b).cash=1e12;C(a).auto=false;C(b).accept=true
 const terms=[contractTerms27(x),contractTerms27(y)],cost=x.v-y.v
 assert(offer(a,x.k,cost,y.k));const o=pro().offers.at(-1)
 let rolls=[0,0,.999999];const random=Math.random;Math.random=()=>rolls.shift()??0
 marketTick26(false);assert.equal(o.stage23,1)
 marketTick26(false);assert.equal(o.status,'Rechazada');assert(o.reason23.includes(playerName(y.k)))
 assert.equal(x.i,b);assert.equal(y.i,a)
 pro().offers.splice(pro().offers.indexOf(o),1)
 // Paying the counterproposal is not a shortcut around the seller's sporting decision.
 assert(offer(a,x.k,cost-200000,y.k));const counter=pro().offers.at(-1)
 Math.random=()=>.999999;marketTick26(false);assert.equal(counter.counter26,cost)
 assert(counterReply26(counter,cost));assert(!counter.approved)
 marketTick26(false);assert.equal(counter.status,'Rechazada');assert.equal(x.i,b)
 pro().offers.splice(pro().offers.indexOf(counter),1)
 assert(offer(a,x.k,cost,y.k));const yes=pro().offers.at(-1)
 Math.random=()=>0
 marketTick26(false);assert.equal(yes.stage23,1)
 marketTick26(false);assert.equal(yes.stage23,2)
 marketTick26(false);assert.equal(yes.stage23,3);assert.equal(x.i,b)
 marketTick26(true);assert.equal(yes.status,'Aceptada');assert.equal(x.i,a);assert.equal(y.i,b)
 assert.deepEqual([contractTerms27(x),contractTerms27(y)],terms)
 assert.equal(quota28(a,true),1);assert.equal(quota28(b,true),1);assert.equal(quota28(a),0);assert.equal(quota28(b),0)
 Math.random=random
 persist13();const frozen=JSON.stringify(state);restore(JSON.parse(frozen));assert.equal(JSON.stringify(state),frozen)
 console.log('OK · ponderaciones, divisiones, compensación, 4 decisiones, sin veto, consulta, etapas, contrato, cupos y guardado')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
