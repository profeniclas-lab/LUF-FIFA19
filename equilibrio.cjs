const fs=require('node:fs'),vm=require('node:vm')
const code=fs.readFileSync(__dirname+'/v1/index.html','utf8').split('<script>')[1].split('</script>')[0]
const ui={}
vm.runInNewContext(code+`
let rng=190651
Math.random=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/4294967296)
state.seed=190651
render=()=>{};save=()=>{};backup=()=>{}
console.log('Temporada,Partidos acumulados,Global mínimo,Global medio,Global máximo,Clubes con 99,Goles por partido,Empates %,Goleadas %,Caracteres JSON')
for(let n=1;n<=100;n++){
 let goals=0,ties=0,big=0,N=0
 for(let t=0;t<112;t++){
  let ps=pairs(t)
  if(new Set(ps.flat()).size!==2*ps.length)throw Error('Doble participación')
  let day=ps.map(([x,y])=>sim(x,y,dates[t].c))
  for(let [a,b] of day){N++;goals+=a+b;ties+=Number(a===b);big+=Number(Math.abs(a-b)>=4)}
  apply(t,day);state.days.push(day)
 }
 if(N!==32600||champ===null||stats.some((s,i)=>s.g!==(div(i)===1?100:98)||s.p!==5*s.b+4*s.w+2*s.e+s.l||!(s.o>=40&&s.o<=99&&s.m>=0&&s.m<=100)))throw Error('Invariante '+n)
 let o=stats.map(s=>s.o),prior=division.slice()
 if([1,10,25,50,100].includes(n))console.log([n,n*N,Math.min(...o),(o.reduce((a,b)=>a+b)/651).toFixed(2),Math.max(...o),o.filter(v=>v===99).length,(goals/N).toFixed(3),(100*ties/N).toFixed(2),(100*big/N).toFixed(2),JSON.stringify(state).length].join(','))
 if(champions())for(let j=0;j<13;j++)simulateCrown(true)
 startSeason()
 if(ids.filter(i=>division[i]>prior[i]).length!==240||ids.filter(i=>division[i]<prior[i]).length!==240)throw Error('Movilidad')
}
`,{console,document:{getElementById:id=>ui[id]??={}},localStorage:{getItem:()=>null},confirm:()=>true})
