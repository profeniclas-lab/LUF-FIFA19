const fs=require('fs'),vm=require('vm')
const code=fs.readFileSync(__dirname+'/v1/index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={},store={}
const context={console,URL,document:{getElementById:id=>elements[id]??={showModal(){},close(){}}},localStorage:{setItem:(k,v)=>store[k]=v,getItem:k=>store[k]},confirm:()=>true}
vm.runInNewContext(code+`
toggle(0);edit(0);$('n0').value='4';$('n1').value='0';$('form').onsubmit({preventDefault(){}})
allSim();closeDay();restore(JSON.parse(localStorage.getItem(key)))
if(state.days[0][0].join()!=='4,0,1,')throw Error('Manual')
console.log((()=>{
 function ok(c){if(!c)throw Error("Fallo")}
 let [x,y]=league(1)[0];ok(stats[x].p===5&&stats[y].p===0)
 let legs=new Set(),counts=ids.map(()=>0),cup=0,total=0
 for(let t=0;t<112;t++){
 let ps=pairs(t),c=dates[t].c
 ok(new Set(ps.flat()).size===2*ps.length)
 if(c<0)for(let [a,b] of ps){ok(div(a)===div(b));legs.add(a+'-'+b);counts[a]++;counts[b]++}
 else {cup+=ps.length;if(!c)ok(ps.flat().every(i=>i>=373))}
 total+=ps.length
 if(!t)continue
 let day=ps.map(([a,b])=>sim(a,b,c))
 if(c===0)day[0]=[1,1,1,ps[0][1]]
 apply(t,day);state.days.push(day)
 if(c===0)ok(winners[0]===ps[0][1])
 }
 ok(total===32600&&cup===650&&legs.size===31950&&champ!==null)
 ok(counts.every((n,i)=>n===stats[i].g&&n===(div(i)===1?100:98)))
 ok(stats.every(s=>s.p===5*s.b+4*s.w+2*s.e+s.l&&s.o>=40&&s.o<=99&&s.m>=0&&s.m<=100))
 let before=JSON.stringify([champ,stats]),json=JSON.stringify(state)
 restore(JSON.parse(json));ok(before===JSON.stringify([champ,stats]))
 for(let i=0;i<7;i++)go(i)
 for(let d=1;d<=13;d++)ok(rank(d).length===group(d).length)
 return [legs.size,cup,total,json.length]
})())`,context)
vm.runInNewContext(`
function assert(b,msg){if(!b)throw Error(msg)}
backup=()=>{}
let prior=division.slice(),first=rank(1)[0],second=rank(2)[0]
assert(!champions(),'sin campeones previos')
const old=stats;startSeason()
assert(season()===2&&stats[first].o===clamp(Math.round((old[first].o+1)*100)/100,40,99),'título')
assert(stats[second].o===clamp(Math.round((old[second].o+2)*100)/100,40,99),'ascenso campeón')
assert(ids.every(i=>stats[i].m===(old[i].m+50)/2),'ánimo')
for(let z=2;z<=4;z++){
 assert(ids.filter(i=>div(i)<prior[i]).length===240&&ids.filter(i=>div(i)>prior[i]).length===240,'movilidad')
 prior=division.slice()
 let [x,y]=pairs(0).find(([a,b])=>!level(a,b,0))
 let day=pairs(0).map(()=>[1,0,1,null])
 apply(0,day);let reference=stats[x].m;init()
 setDerby(x,y,3);apply(0,day);state.days.push(day)
 assert(stats[x].m===reference+6,'clásico')
 setDerby(x,y,0)
 for(let t=1;t<112;t++){
 let games=pairs(t),c=dates[t].c
 if(c===0)assert(games.flat().every(i=>cupOrder().indexOf(i)>=373),'preliminar')
 let results=games.map(([a,b])=>sim(a,b,c));apply(t,results);state.days.push(results)
 }
 let snapshot=JSON.stringify([champ,division,stats])
 restore(JSON.parse(JSON.stringify(state)))
 assert(JSON.stringify([champ,division,stats])===snapshot,'reconstrucción')
 for(let v=0;v<9;v++)go(v)
 console.log('Temporada',z,'OK',state.history.length,'archivadas')
 go(22)
assert(champions().clubs.length===13&&champions().plan.length===13,'campeones')
for(let j=0;j<13;j++)simulateCrown(true)
assert(crown.clubs.every(i=>crown.table[i].g===12)&&new Set(crown.plan.flat().map(([x,y])=>derbyKey(x,y))).size===78,'rueda')
var championSnapshot=JSON.stringify([stats,champOrder(),runs12])
restore(JSON.parse(JSON.stringify(state)))
assert(JSON.stringify([stats,champOrder(),runs12])===championSnapshot,'restaurar campeones')
startSeason()
}
`,context)
vm.runInNewContext(`
let match=pairs(0)[0],team=match[1]
state.scores[0]=[2,4,1,null,team];state.version=3
follow(team);closeDay()
assert(watching(team)&&!watching(match[0])===!fav(match[0]),'noticias')
assert(personal().some(row=>row[0]===team&&row[1]===4&&row[2]===2),'carrera')
assert(series[team].length===2,'gráfico')
let nowJSON=JSON.stringify(state)
restore(JSON.parse(nowJSON));assert(series[team].length===2,'gráfico restaurado')
for(let v=0;v<=10;v++)go(v)
openClub(team)
assert(app.innerHTML.includes('Trayectoria'),'ficha')
let archivedCount=0;eachGame(()=>archivedCount++)
assert(archivedCount===4*32600+325,'partidos históricos')
assert(totalStats().reduce((n,r)=>n+r.g,0)===2*(4*31950+325),'pj históricos')
assert(totalStats().reduce((n,r)=>n+r.titles,0)===52,'títulos de liga')
assert(totalStats().reduce((n,r)=>n+r.cups,0)===4,'títulos de copa')
assert(totalStats().reduce((n,r)=>n+r.d1,0)===4,'campeones primera')
for(let v=12;v<=16;v++)go(v)
mode=1;go(12)
assert(app.innerHTML.includes('Histórica'),'histórica')
let broken=JSON.parse(nowJSON);broken.history[0].games[0]=''
let rejected=false;try{restore(broken)}catch{rejected=true}
assert(rejected,'rechazo archivo dañado')
console.log('Archivo, ranking, récords, comparador y títulos OK')
let oldFormat={version:2,seed:12,fav:[0],days:[],scores:{0:[2,1,1,null]}}
restore(oldFormat);allSim();closeDay()
assert(personal()[0][0]===-1&&watching(0),'compatibilidad 0.2')
console.log('Carrera, noticias, ficha y compatibilidad OK')
`,context)
context.catalog=fs.readFileSync(__dirname+'/Escudos.csv','utf8').trim().split(/\r?\n/).slice(1).map(line=>line.split(';'))
vm.runInNewContext(`
assert(catalog.length===651 && Object.keys(fmCrests).length===651,'catálogo')
assert(new Set(catalog.map(r=>r[3])).size===651,'URL única')
assert(new Set(catalog.map(r=>r[2])).size===651,'ID único')
for(let [id,name,fm,link] of catalog){
 const i=ids.find(i=>String(teams[i][3])===id)
 assert(nameOf(i)===name&&fmOf(i)[0]===fm&&fmOf(i)[1]===link&&link.endsWith('/'+fm+'.png'),'ID '+id)
}
for(const [fifa,fm] of [[240,1687],[697,1907],[111139,2000152066],[111722,429]]){
 const img={src:fmCrests[fifa][1]},i=ids.find(i=>teams[i][3]===fifa)
 assert(img.src.endsWith('/'+fm+'.png'),'reparación')
 crestError(i,img);assert(img.src===originalCrest(i),'respaldo')
}
assert(!JSON.stringify(state).includes('i.postimg.cc'),'archivos livianos')
console.log('651 enlaces únicos y cuatro cruces reparados')
`,context)
vm.runInNewContext(`
restore({version:5,seed:19,days:[],fav:ids.slice(0,120),scores:{}})
go(18);go(19)
assert(app.innerHTML.includes('Entre favoritos'),'Calendario')
reserve(0,0);reserve(1,1);reserve(5,0)
assert(currentBookings()===1&&state.bookings.length===2,'reservas de liga')
allSim();assert(!state.scores[0],'protección')
restore(JSON.parse(JSON.stringify(state)));assert(booked(0,0)&&booked(1,1),'recarga')
let priorState=JSON.stringify(stats)
edit(0);$('n0').value='4';$('n1').value='0';$('side').value='';$('form').onsubmit({preventDefault(){}})
assert(!booked(0,0)&&booked(1,1),'baja de reserva')
let beforeClose=projected(),leaderOrder=rank(1,beforeClose.copy,[...events,beforeClose.extra])
assert(JSON.stringify(stats)===priorState&&beforeClose.copy[pairs(0)[0][0]].p===5,'provisional')
closeDay()
assert(ids.every(i=>beforeClose.copy[i].p===stats[i].p)&&rank(1).join()===leaderOrder.join(),'cierre')
assert(currentBookings()===1,'reserva futura')
reserve(1,1)
while(state.days.length<5)closeDay()
reserve(5,0);allSim();closeDay()
assert(!state.scores[0]&&state.days.length===5,'copa reservada')
reserve(5,0);closeDay()
assert(state.days.length===6&&positionChart(0).includes('Jornada 5'),'gráfico')
let historyFixture={order:ids.slice()}
setDerby(0,1,0);state.rivals["0-1"]=[[0,0]]
state.history=[historyFixture,historyFixture]
assert(derbyCandidates().some(o=>o.x===0&&o.y===1)&&level(0,1,6)===0,'detección')
setDerby(0,1,1);assert(level(0,1,5)===0&&level(0,1,6)===1,'activación')
console.log('120 favoritos, reservas, tablas, copa, posiciones y rivalidades OK')
`,context)
vm.runInNewContext(`
restore({version:7,seed:99,fav:ids.slice(),days:[],scores:{}})
function check8(ok,msg){if(!ok)throw Error(msg)}
check8(!forecast()&&!favCenter().includes('data-zone="up"'),'pretemporada')
const opening=pairs(0),[local8,away8]=opening[0],bye8=group(1).find(i=>!opening.flat().includes(i))
check8(nextGames([bye8]).get(bye8).t===1,'libre')
state.scores[0]=[4,0,1,null]
check8(ribbons(local8)==='—'&&ribbons(away8)==='—'&&nextGames([away8]).get(away8).t>0,'provisional')
favLive=false
check8(ribbons(local8)==='—','oficial')
let club8=group(2)[0]
function play8(){
 let t=events.length,day=pairs(t).map(([x,y])=>{
 let z=[1,0,1,1,-1][t]||0
 if(y===club8)z=-z
 if(dates[t].c>=0)return [1,0,0,null]
 return [1+z,1,0,null]
 })
 state.scores={};apply(t,day);state.days.push(day)
}
for(let i=0;i<5;i++)play8()
check8(ribbons(club8).replace(/<[^>]+>/g,'')==='G-E-G-G-P','orden')
let panel8=favCenter()
check8((panel8.match(/data-zone="up"/g)||[]).length===240&&(panel8.match(/data-zone="down"/g)||[]).length===240,'zonas')
check8(!zone(1,1,51)&&!zone(1,31,51)&&zone(1,32,51)==='down'&&!zone(13,50,50),'límites')
let pick8=pairs(5)[0][0],report8=forecast()
check8(nextGames([pick8]).get(pick8).t===5&&report8.includes('Jornada 5'),'copa')
while(events.length<10)play8()
check8(report8===forecast(),'corte congelado')
play8();check8(forecast().includes('Jornada 10'),'nuevo corte')
while(events.length<21)play8()
check8(dates[21].j===20&&nextGames([club8]).get(club8).t===22,'descanso programado')
clubColor(club8,'#aabbcc')
restore(JSON.parse(JSON.stringify(state)))
check8(clubPage(club8).includes('#aabbcc')&&seasonGoal(club8).includes('OBJETIVO'),'ficha')
while(events.length<112)play8()
check8(!forecast()&&!nextGames(ids).size,'fin')
console.log('Central, 651 clubes, zonas, descansos, copa, racha, objetivos, color y noticias OK')
`,context)
vm.runInNewContext(`
restore({version:7,seed:55,fav:[],days:[],scores:{}})
if(reminder())throw Error('Inicio')
for(let n=0;n<5;n++)play8()
if(!reminder().includes('Jornada 5'))throw Error('Recordatorio')
dismissReminder();play8()
if(reminder()||leagueDay()!==5)throw Error('Copa')
while(events.length<11)play8()
if(!reminder().includes('Jornada 10'))throw Error('Renovación')
const old9={id:'old',mimeType:'application/json',name:'LUF-T1-F10-2026-12-18T23:00:00.000Z.json',appProperties:{lufBackup:'1'}}
if(!belongsLUF(old9,[])||belongsLUF({...old9,name:'ESTUDO-INTEGRADO-geral-1.json'},[]))throw Error('Compatibilidad')
console.log('Recordatorios y copias anteriores OK')
`,context)
vm.runInNewContext(`
for(const [gap,v] of [[0,0],[6.999,0],[7,.1],[9.99,.1],[9.999,.1],[10,.25],[19.99,.25],[19.999,.25],[20,.5],[29.999,.5],[30,.75],[39.999,.75],[40,1],[50,1]]){
 check8(tfChange(gap,1,1)[0]===(gap<20?0:v),'escala anterior')
 check8(tfChange(gap,1)[1]===-v&&tfChange(gap,0)[1]===-v/2&&tfChange(-gap,0)[1]===v/2,'rival')
 check8(tfChange(gap,1)[0]===v&&tfChange(-gap,-1)[0]===-v&&tfChange(gap,-1)[0]===0&&tfChange(gap,0)[0]===v/2&&tfChange(-gap,0)[0]===-v/2,'ajustes')
}
for(const total of [99,100,101,103,108,121]){
 restore({version:7,seed:19,days:[],fav:ids.slice(0,total-1).concat(650),scores:{}})
 go(21);tfStart()
 if(total<100){check8(!state.tour,'mínimo');continue}
 const groups=state.tour.groups,fixture=cupFav.games.flat()
 check8(groups.flat().length===total&&new Set(groups.flat()).size===total&&Math.min(...groups.map(a=>a.length))>=25,'grupos')
 check8(new Set(fixture.map(([x,y])=>derbyKey(x,y))).size===groups.reduce((v,a)=>v+a.length*(a.length-1)/2,0),'fixture')
 const [x,y]=fixture[0]
 stats[x].o=50;stats[y].o=80
 state.tour.scores[0]=[0,0,1,null]
 tfSim();tfClose()
 check8(stats[x].o===50.375&&stats[y].o===79.625&&stats[x].p===0,'mitad exacta')
 restore(JSON.parse(JSON.stringify(state)))
 let before=JSON.stringify(state.tour.groups)
 toggle(50);check8(JSON.stringify(state.tour.groups)===before,'inscripción fija')
 while(state.tour.days.length<cupFav.length){
  if(state.tour.days.length===3){go(0);closeDay();go(21)}
  tfClose()
 }
 const top=tfNames.flatMap((_,i)=>tfOrder(i).slice(0,4)).sort()
 check8(top.length===16&&top.join()===cupFav.games.at(-1).flat().sort().join(),'octavos')
 for(let size of [8,4,2,1]){
  let games=cupFav.games.at(-1);check8(games.length===size,'llave')
  state.tour.scores[0]=[1,1,1,games[0][1]];tfClose()
 }
 const winner=cupFav.winner,copy=JSON.stringify(stats)
 check8(winner===cupFav.games.at(-1)[0][1]&&state.days.length===1,'final')
 restore(JSON.parse(JSON.stringify(state)))
 check8(winner===cupFav.winner&&JSON.stringify(stats)===copy,'recuperación')
}
console.log('Campeonato de Favoritos · grupos, ajustes, penales y restauración OK')
`,context)
vm.runInNewContext(`
restore({version:7,seed:40,fav:[0,4,18],days:[],scores:{}})
check8(Object.keys(classicNames).length===102&&level(0,1,0)===2,'102 clásicos')
check8(ids.every(i=>country(i)&&country(i)!=='Mundo')&&country(ids.find(i=>nameOf(i)==='FC Basel 1893'))==='Suiza','países')
openClub(0);stepClub(1,true);check8(selected===4,'flecha favorito')
stepClub(-1,true);check8(selected===0,'favorito previo')
stepClub(1,false);check8(selected===1,'flecha todos')
for(const z of [1,5,1,1,1,7])streak(0,z,true)
check8(stats[0].o===86.1&&runs12[0]===6,'seis triunfos')
for(const z of [-1,-1,0,-4,-1,-8])streak(0,z,true)
check8(stats[0].o===86.05&&runs12[0]===-3,'derrotas y empate')
const row12={x:3,y:5,r:[0,5,0,null],delta:-8}
check8(upset(row12)===8&&metrics([row12]).big===1,'sorpresa')
check8(daySummary([row12],'Final',[4]).includes('Récord de goles')&&!daySummary([row12],'Final',[3,6]).includes('Récord de goles'),'extremos')
allReports=[{label:'Final',rows:[row12],type:'cup'}]
check8(reports().includes(nameOf(5))&&!watching(5)&&reports().includes('Máxima goleada'),'boletín')
console.log('Clubes, navegación, rivalidades, rachas y resúmenes OK')
`,context)
vm.runInNewContext(`
restore({version:7,seed:81,fav:ids.slice(0,131),days:[],scores:{}})
const snapshot13=()=>JSON.stringify([stats,runs12,forms12,pending13,cupFav?.table,crown?.table,log13,journal])
function reload13(){
 persist13()
 const prior=snapshot13()
 restore(JSON.parse(JSON.stringify(state)))
 check8(prior===snapshot13(),'restaurar cronología')
}
go(0);reserve(0,0);closeDay()
const [lx,ly]=pairs(0)[0]
check8(!stats[lx].g&&pending13.length===1,'aplazar liga')
for(let i=0;i<3;i++)closeDay()
reload13()
const p13=stats[lx].p
completeLate('L-0-0',[5,0,1,null])
check8(stats[lx].p===p13+5&&pastScores(0)[0][0]===5&&log13.at(-1).late,'recuperado')
reload13()
go(21);tfStart();hold13('F',0);tfSim();tfClose()
const [fx,fy]=cupFav.games[0][0]
check8(!cupFav.table[fx].g&&pending13.length===1,'aplazar grupo')
const run13=runs12[fx],prev13=stats[fx].m,expected13=halfMood(fx,fy,1,stats[fy].o-stats[fx].o)
completeLate('F-0-0',[1,0,1,null])
check8(runs12[fx]===run13&&forms12[fx].at(-1)==='G'&&stats[fx].m===prev13+expected13,'forma y ánimo')
reload13()
for(const v of [23,24,25,4])go(v)
openClub(fx);check8(history13(fx).includes('Favoritos')&&upcoming13(fx).includes('Copa'),'club')
go(21)
while(state.tour.days.length<cupFav.length-1)tfClose()
hold13('F',0);tfClose();check8(!cupFav.games[cupFav.length],'no sortear')
reload13();completeLate(pending13[0].id,[0,0,1,null])
check8(cupFav.games[cupFav.length].length===8,'sortear playoff')
state.tour.scores[0]=[2,2,1,cupFav.games.at(-1)[0][0]];reload13()
while(cupFav.winner===null)tfClose()
reload13()
go(0);while(state.days.length<112)closeDay()
startSeason()
for(let j=0;j<8;j++){closeDay();if(dates[state.days.length]?.c>=0)closeDay()}
check8(champDue()&&view===22,'campeones intercalados')
hold13('C',0);simulateCrown(true);closeDay();reload13()
check8(pending13.length===1,'aplazar campeones')
completeLate('C-0-0',[2,2,1,null]);reload13()
check8(crown.table[crown.plan[0][0][0]].p===2,'puntos campeones')
console.log('Aplazados, recuperación, octavos, ánimo, rachas y Campeones OK')
`,context)

// Cada suite ejecuta los scripts de la versión publicada en un contexto nuevo.
for(const file of ['inicio.cjs','economia.cjs','inversiones.cjs','jugadores.cjs','temporada.cjs','control22.cjs','prueba.cjs','grupos23.cjs','anual23.cjs','control24.cjs','mejoras251.cjs','fase26.cjs','fase27.cjs','fase272.cjs','fase2721.cjs','fase2722.cjs','auditoria270.cjs','fase281.cjs','fase282.cjs','fase283.cjs','fifa_sync29.cjs','fase210.cjs','fase2101.cjs','migration212.cjs','fase213.cjs','anual24.cjs']){
 require('node:child_process').execFileSync(process.execPath,[__dirname+'/v2/'+file],{stdio:'inherit'})
}
