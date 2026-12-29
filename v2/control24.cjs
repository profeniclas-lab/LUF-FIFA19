const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js','calendario23.js','gestion23.js','agenda23.js','paises24.js','gestion24.js','naciones24.js','fase26.js'].map(read)]
const elements={},doc={getElementById:id=>elements[id]??={showModal(){},close(){}}}
function test(){
 let seed=134
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 state.seed=seed
 init();initializePro();save=()=>persist13();backup=()=>{};render=()=>{}
 state.fav=ids.slice(0,160);state.setup23=true
 enroll23(state.fav)
 assert.equal(ayuda24(1,0,30,0),60)
 assert.equal(ayuda24(1,0,20,0),50)
 assert.equal(ayuda24(1,1,20,0),40)
 assert.equal(ayuda24(0,3,20,0),30)
 assert.equal(ayuda24(2,7,21,0),25)
 assert.equal(ayuda24(1,0,-1,1),10)
 assert.equal(posicion24({pos:'MC',o:80,extra:[]},'DFC'),68)
 assert.equal(posicion24({pos:'DC',o:65,extra:[]},'DFC'),40)
 C(0).cash=-10000;C(0).debtBase26=-10000;debtStart26(0,0,1,0,30,1)
 assert.equal(C(0).cash,-10200)
 yr().day++;assert.equal(C(0).cash,-10200);assert.equal(C(0).deuda24.length,1)
 assert.ok(windowOpen())
 const x=1,targets=P().filter(p=>p.i<0&&p.pos==='MC'&&p.o<70&&fichas[p.k][8]==='libre').slice(0,16)
 C(x).cash=1e9
 for(let k=0;k<16;k++)assert.equal(offer(x,targets[k].k,0),k<15)
 const t=pro().offers[0];t.agreed23=true;decide(t,true,true)
 assert.equal(t.status,'Aceptada');assert.ok(P()[t.k].moved)
 assert.equal(offer(2,t.k,1e6),false)
 C(x).buy=4;assert.equal(possible(pro().offers[1]),false)
 for(const i of [0,1,2,3,4])assert.ok(lineup(i,'L').every(k=>k!=null))
 assert.ok(vistaN24().includes('España'));assert.ok(misClubes24().includes('Mis clubes'))
 assert.ok(central25().includes('Vendedor'));assert.ok(gestion25(x).includes('Cobertura de posiciones'));directionTab29='negotiations';assert.ok(gestion25(x).includes('Propuestas recibidas'));directionTab29='summary'
 assert.ok(mejora25(P()[C(2).ids[0]]).includes('Suplente'))
 money(x,100000,'Venta',1,'pases');money(x,-50000,'Pase',1,'pases')
 const a=caja25(x);assert.equal(a[11],sum(C(x).ledger.map(m=>m[3])))
 assert.ok(finanzas25().includes('Finanzas')||finanzas25().includes('Compras'))
 console.log('LUF 2.5 · deuda, matriz, propuestas, altas, selecciones y gestión OK')
}
new Function('assert','document','confirm','alert',code.join('\n')+'\nreturn ('+test.toString()+')()')(assert,doc,()=>true,s=>{throw Error(s)})
