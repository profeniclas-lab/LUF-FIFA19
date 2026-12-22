const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['sedes.js','motor.js','mercado.js','economia.js','panel.js','registro.js','direccion.js','banco22.js','tecnicos22.js','temporada22.js'].map(read)].join('\n')
const elements={},context={assert,console,URL,document:{getElementById:id=>elements[id]??={showModal(){},close(){}}},localStorage:{getItem:()=>null},confirm:()=>true}
vm.runInNewContext(code+'\n'+`
let seed=25421
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
state.seed=seed
init();initializePro();save=()=>persist13();backup=()=>{}
assert.equal(P().length,25508)
assert.equal(basePay(13),200000)
assert.equal(basePay(1),708141)
assert.equal(cupPay(9),2000000)
assert.equal(group(1).length,51)
assert.equal(new Set(fichas.map(a=>a[0])).size,25508)
assert.equal(P().filter(p=>p.i===-1).length,7124)
assert.equal(ids.filter(i=>excess22(i)>0).length,492)
migrate20({fav:ids.slice(0,117),days:[]})
tfStart()
const free=P().find(p=>p.i===-1&&p.o===76)
function verify(){
 validatePro(pro())
 const a=JSON.stringify(stats),b=JSON.stringify(pro())
 restore(JSON.parse(JSON.stringify(state)))
 assert.ok(a===JSON.stringify(stats),'Reproducción de estadísticas')
 assert.ok(b===JSON.stringify(pro()),'Restauración sin cobros ni evolución duplicados')
 for(let page=26;page<=34;page++)go(page)
}
const outsider={...free,period:[0,0,0,0]}
for(let j of [30,60,90])evolve(outsider,0,j)
assert.equal(outsider.o,75.75)
for(const d of ids.slice(1,13))assert.ok(Math.abs(.9*basePay(d)-basePay(d+1))<=1)
for(let year=1;year<=2;year++){
 if(year>1)tfStart()
 tfClose()
 const first=pairs(0)[0][0]
 const debits=()=>C(first).ledger.filter(m=>m[5]==='plantel').length
 const previousCharges=debits()
 while(state.days.length<112){
  if(champDue()){simulateCrown(true);continue}
  const t=state.days.length,{c,j}=dates[t]
  const day=pairs(t).map(([x,y])=>sim(x,y,c))
  if(t===0)day[0]=null
  apply(t,day);state.days.push(day)
  if(t===0){
   assert.equal(debits(),previousCharges)
   const charges=C(first).ledger.length
   completeLate('L-0-0',[0,1,1,null])
   assert.ok(C(first).ledger.length>=charges+2)
   assert.equal(debits(),previousCharges+1)
  }
  if(c>=0)continue
  if(year===1&&j===3)assert.ok(pro().deals.some(m=>m[4]===-1)&&ids.every(i=>excess22(i)===0))
  if(year===1&&j===30&&free.i<0)assert.equal(free.o,76)
  if(j===32&&year===1)assert.ok(ids.every(i=>squad(i).filter(p=>p.pos==="POR").length<=2 || C(i).ids.length===18))
  if(j===32||j===34||j===94){
   assert.ok(ids.every(i=>C(i).ids.length>=18&&!excess22(i)&&C(i).sell<=3&&C(i).buy<=3))
   assert.ok(ids.every(i=>squad(i).some(p=>p.pos==='POR')))
  }
  if(j===32||j===102){
   verify()
   console.log('Temporada',year,'J',j,'saldo negativo',ids.filter(i=>C(i).cash<0).length,'movimientos',pro().deals.length)
  }
 }
 while(champions()&&crown.events.length<13)simulateCrown(true)
 startSeason()
 assert.equal(season(),year+1)
 assert.equal(pro().j,0)
 verify()
}
console.log("OK")
`,context)
