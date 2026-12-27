const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=272;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed;init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true;enroll23(state.fav)
 assert.equal(pages[41],'Buscar intercambios')
 const first=seedOrder[0]
 const pair=()=>{
  for(const i of seedOrder.slice(0,35)){
   if(quota28(i,true)>=4)continue
   for(const j of seedOrder.slice(0,35)){
    if(i===j||quota28(j,true)>=4)continue
    for(const q of squad(i).filter(p=>!p.moved&&p.pos!=='POR'&&p.sale23!==-1))for(const p of squad(j).filter(p=>!p.moved&&p.pos===q.pos&&p.sale23!==-1)){
     if(p.o>stats[i].o+10||q.o>stats[j].o+10||pro().offers.some(o=>o.to===i&&o.k===p.k))continue
     if(eligible(i,q,p)&&eligible(j,p,q))return [i,j,p,q]
    }
   }
  }
  throw Error('Sin par de intercambio')
 }
 // Tres signos de compensación: contratos, gastos, valor y cupos.
 for(const cost of [100000,0,-100000]){
  const [i,j,p,q]=pair();C(i).cash=C(j).cash=1e9
  p.years=2;p.window22=3;p.next22=season()+1
  q.years=1;q.window22=1;q.next22=season()+1
  const pt=contractTerms27(p),qt=contractTerms27(q),pv=p.v,qv=q.v
  const before=[C(i).cash,C(j).cash],sizes=[C(i).ids.length,C(j).ids.length],highs=[quota28(i,true),quota28(j,true)],reward=[signingReward27(i,p),signingReward27(j,q)]
  assert(offer(i,p.k,cost,q.k,null,3))
  const o=pro().offers.at(-1)
  assert(swapCarry27(o));assert.deepEqual(o.terms27,pt);assert.deepEqual(o.otherTerms27,qt)
  assert.equal(totalOf(o),cost);assert.equal(sellerNet(o),cost)
  const current=p.years;p.years=3;assert(!possible(o));p.years=current;assert(possible(o))
  upgradeRecord()
  const len=[C(i).ledger.length,C(j).ledger.length]
  o.agreed23=true;decide(o,true,true);assert.equal(o.status,'Aceptada');assert.equal(p.i,i);assert.equal(q.i,j)
  assert.deepEqual(contractTerms27(p),pt);assert.deepEqual(contractTerms27(q),qt);assert.deepEqual([p.v,q.v],[pv,qv]);assert.deepEqual(pro().deals.slice(-2).map(d=>d[8]),[pt,qt])
  assert.deepEqual([C(i).ids.length,C(j).ids.length],sizes);assert.deepEqual([quota28(i,true),quota28(j,true)],highs.map(n=>n+1))
  assert.deepEqual([C(i).cash,C(j).cash],[before[0]-cost+reward[0],before[1]+cost+reward[1]])
  assert(![...C(i).ledger.slice(len[0]),...C(j).ledger.slice(len[1])].some(r=>r[5]==='contrato'||r[5]==='primas'))
  const after=[C(i).cash,C(j).cash];decide(o,true,true);assert.deepEqual([C(i).cash,C(j).cash],after)
  assert(!offer(i,p.k,0,q.k))
 }
 // Restaurar con los contratos heredados y operaciones aprobadas.
 persist13();let raw=JSON.stringify(state);restore(JSON.parse(raw));assert.equal(JSON.stringify(state),raw)
 // Negociación: la compensación cambia el importe neto y el incentivo del vendedor.
 {
  const [i,j,p,q]=pair();C(i).cash=C(j).cash=1e9;assert(offer(i,p.k,-10000,q.k))
  const o=pro().offers.at(-1);assert(counter26(o,25000));assert(counterReply26(o,25000));assert(o.approved)
  assert.equal(totalOf(o),25000);assert(!counterReply26(o,30000));assert(possible(o))
  o.status='Rechazada'
 }
 // Reglas antiguas: conservar primas y años de una propuesta ya registrada.
 {
  const [i,j,p,q]=pair();C(i).cash=C(j).cash=1e9
  const v26=pro().v26;delete pro().v26;assert(offer(i,p.k,0,q.k,null,2));pro().v26=v26
  const o=pro().offers.at(-1);assert(!swapCarry27(o));assert.equal(o.otherBonus,fee(q,20));assert.equal(o.contract22,annualFee22(p.v,2))
  upgradeRecord();o.status='Rechazada'
 }
 // Cuotas: estimación condicional sin autorizar ofertas nuevas.
 const to=ids.find(i=>C(i).ids.length<35&&C(i).buy===0)
 C(to).cash=1e9
 const f=P().find(p=>p.i<0&&p.pos!=='POR'&&!p.moved&&scoutingContext(to)(p).chance>=70)
 assert(f)
 let look=scoutingContext(to),prev=look(f);C(to).buy=4
 let conditional=look(f);assert.equal(conditional.chance,prev.chance);assert(conditional.blockedNow);assert.match(conditional.reason,/límite de compras\/libres/)
 assert(!offer(to,f.k,0))
 C(to).buy=0;focus20=to;toggleTarget27(f.k);assert(C(to).targets.includes(f.k));assert(targetsPanel(to).includes(playerName(f.k)))
 const savedIds=C(to).ids.slice(),extra=P().filter(p=>p.i<0&&p.k!==f.k&&p.pos!=='POR').slice(0,35-savedIds.length)
 C(to).ids.push(...extra.map(p=>p.k));extra.forEach(p=>p.i=to)
 conditional=scoutingContext(to)(f);assert(conditional.chance>=70&&conditional.blockedNow);assert.match(conditional.reason,/plantel completo/)
 assert(!offer(to,f.k,0));C(to).ids=savedIds;extra.forEach(p=>p.i=-1)
 searchRole20('DC');assert.equal(chance20,'likely');assert.equal(filter20,'DC');assert.deepEqual(order20.search,['Global',-1]);assert.equal(view,29)
 assert(search20().includes('70 % o más'))
 // Premios: límites exactos, distinción de bonus de victoria y por incorporación.
 for(const [gap,expect] of [[9.99,0],[10,500],[19.99,500],[20,1000],[30,1000]])assert.equal(upsetReward27(gap,1000),expect)
 const r=first,c=C(r),priorSport=c.sport22,sportsStart=c.ledger.length
 c.sport22=0;surprise22(r,1,10,1,0,0,1000);assert.equal(c.ledger.at(-1)[3],500)
 let n=c.ledger.length;surprise22(r,1,20,4,3,0,1000);assert.deepEqual(c.ledger.slice(n).map(r=>r[3]),[1000,Math.round(basePay(div(r))*.25)])
 n=c.ledger.length;surprise22(r,1,20,1,1,0,1000);assert.equal(c.ledger.slice(n).length,1);assert(!c.ledger.at(-1)[2].includes('Victoria'))
 const ovr=stats[r].o,cap=5*Math.round(teamValue(r)*.005)
 for(const [gap,rate] of [[4.99,0],[5,.05],[9.99,.05],[10,.10],[14.99,.10],[15,.15]])assert.equal(signingReward27(r,{o:ovr+gap,v:1000000}),Math.min(Math.round(1000000*rate),cap))
 assert.equal(signingReward27(r,{o:ovr+15,v:1e10}),cap)
 c.sport22=sportsLimit22-10;surprise22(r,1,20,4,3,0,1000);assert.equal(c.ledger.at(-1)[3],10);assert.equal(c.sport22,sportsLimit22)
 // Reponer saldo y libro de la fixture de premios, no borrar datos ajenos.
 c.cash-=sum(c.ledger.slice(sportsStart).map(x=>x[3]));c.ledger.splice(sportsStart);c.sport22=priorSport
 // Firma directa: el premio utiliza el valor previo, no el revalorizado.
 const buy=ids.find(i=>C(i).ids.length<35&&C(i).buy<4),free=P().find(p=>p.i===-1&&p.pos!=='POR'&&!p.moved)
 const oldO=free.o;free.o=dec(stats[buy].o+5);C(buy).cash=1e9
 assert(offer(buy,free.k,0));const bid=pro().offers.at(-1),bonus=signingReward27(buy,free),cash=C(buy).cash,total=totalOf(bid)
 bid.agreed23=true;decide(bid,true,true);assert.equal(bid.status,'Aceptada');assert.equal(C(buy).cash,cash-total+bonus)
 assert(C(buy).ledger.some(x=>x[2].includes('Incorporación destacada')&&x[3]===bonus))
 // Buscador: determinista, filtros coherentes y objetivos que no lanzan ofertas.
 const qq=squad(to).find(p=>p.pos==='DFC'&&!p.moved&&p.sale23!==-1);assert(qq)
 focus20=to;tradePlayer27=qq.k;tradeRole27='DC'
 raw=JSON.stringify(state);const all=exchangeCandidates27(to,qq,'DC','either'),both=exchangeCandidates27(to,qq,'DC','both')
 assert(all.length);assert.deepEqual(both.map(x=>x.i),all.filter(x=>x.want&&x.excess).map(x=>x.i))
 assert(all.every(x=>x.want||x.excess));assert(all.every(x=>x.candidates.every(c=>natural(c.p,'DC')&&c.difference===c.p.v-qq.v)))
 assert.equal(JSON.stringify(state),raw)
 assert(tradeFinder27(to).includes('Puesto que busco'));assert(tradeFinder27(to).includes('Contrato:'))
 console.log('OK · LUF 2.7 Fase 2 · contratos heredados, compensaciones, contraofertas, cupos, objetivos, búsqueda, premios, límites y restauración')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
