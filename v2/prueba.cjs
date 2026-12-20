const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
const code=[read('base.js'),read('index.html').split('<script>')[1].split('</script>')[0],...['motor.js','mercado.js','panel.js'].map(read)].join('\n')
const elements={},context={assert,console,URL,document:{getElementById:id=>elements[id]??={showModal(){},close(){}}},localStorage:{getItem:()=>null},confirm:()=>true}
vm.runInNewContext(code+'\n'+`
init();initializePro();save=()=>{};backup=()=>{}
assert.equal(P().length,25508)
const nextDay=()=>{const t=state.days.length;let day=pairs(t).map(([x,y])=>sim(x,y,dates[t].c));apply(t,day);state.days.push(day)}
for(let j of [1,30,31,32,34,60,90,102]){
 while(pro().j<j)nextDay()
 console.log(j,pro().deals.length,pro().offers.length,Math.min(...ids.map(i=>C(i).ids.length)),Math.max(...ids.map(i=>C(i).ids.length)),ids.filter(i=>C(i).cash<0).length)
 validatePro(pro())
}
let a=JSON.stringify(stats);restore(JSON.parse(JSON.stringify(state)));console.log(a===JSON.stringify(stats),JSON.stringify(state).length)
startSeason()
console.log(season(),pro().j,champions().plan.length)
`,context)
