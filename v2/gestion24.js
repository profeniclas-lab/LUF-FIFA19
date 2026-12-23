// Reglamento 2.4. Se activa al inscribir la primera temporada de una partida nueva.
const normal24=r=>({MCD:'MC',EI:'MI',ED:'MD'})[r]||r
const campos24=['MI','MD','DC','MCO','MC','LI','LD','DFC']
const matriz24=[
 [100,90,50,55,55,75,65,40],[90,100,50,55,55,65,75,40],
 [75,75,100,90,65,40,40,40],[65,65,75,100,90,55,55,40],
 [65,65,40,75,100,55,55,85],[75,65,50,55,65,100,90,65],
 [65,75,50,55,65,90,100,65],[40,40,40,55,85,75,75,100]]
function posicion24(p,r){
 if(p.pos===r||p.extra.includes(r))return p.o
 if(p.pos==='POR'||r==='POR')return 0
 return Math.max(40,p.o*matriz24[campos24.indexOf(r)][campos24.indexOf(p.pos)]/100)
}
const fisico24=e=>e>=90?1:e>=80?.97:e>=70?.92:e>=60?.85:e>=50?.75:e>=40?.65:.5
function efectivo24(p,r){
 const base=posicion24(p,r)
 if(!base)return 0
 return dec(clamp(base*fisico24(fitEnergy23(p))+(p.m-50)*.06+(p.last.length?avg(p.last)-6.5:0),1,99))
}
const riesgo24=p=>.004+(100-p.energy)*.00012+(p.energy<60?.014:0)+Math.max(0,p.age-32)*.0002
function gasto24(r,min){
 const [a,b]=({POR:[5,8],DFC:[13,17],LD:[20,25],LI:[20,25],MC:[19,24],MI:[21,26],MD:[21,26],MCO:[17,22],DC:[16,21]})[r]
 return Math.round(randomInt(a,b)*min/90)
}
const nivel24=['Reserva','Promesa','Suplente','Rotación','Titular','Estrella']
function jerarquia24(i){
 const xi=bestEleven22(i,false),list=squad(i).sort((a,b)=>b.o-a.o)
 let sub=0
 for(const p of list)p.rol24=xi.includes(p.k)?(p.o>=stats[i].o+3?5:4):sub++<7?3:p.age<=23?1:sub<=14?2:0
}
function asignar24(list,ideal,pins,t,prioridad=1){
 const rows=list.slice()
 while(rows.length<11)rows.push({k:null})
 const scored=positions.map((r,z)=>rows.map(p=>{
  if(p.k===null)return 0
  if((r==='POR')!==(p.pos==='POR'))return -5000
  if(pins[z]===p.k&&(ideal||fitEnergy23(p)>=55))return 10000
  if(ideal)return posicion24(p,r)
  const rotation=t==='N'?0:prioridad===0?(p.rol24>=4?-7:3):prioridad===2&&p.rol24>=4?2:0
  return efectivo24(p,r)+rotation
 }))
 return resolver24(rows,scored.map(a=>a.map(v=>-v))).map((k,n)=>k!=null&&((positions[n]==='POR')===(P()[k].pos==='POR'))?k:null)
}
function prioridad24(i,t){
 const c=C(i),p=c.priority24?.[t]??(t==='L'||t==='K'||t==='C'?2:1)
 if(p===2||!yr())return p
 const next=plan23.slice(yr().day+1,yr().day+3)
 return next.some(v=>v.kind==='L'&&(c.priority24?.[dates[v.d].c>=0?'K':'L']??2)>p)?0:p
}
function fitness24(i,t){
 const xi=lineup(i,t),base=bestEleven22(i,false)
 return clamp(sum(xi.map((k,n)=>(k==null?0:efectivo24(P()[k],positions[n]))-(base[n]==null?0:posicion24(P()[base[n]],positions[n]))))/11,-26,5)
}
function animo24(p,d){
 const before=p.emocion24||0,after=clamp(before+d,-10,10)
 p.m=dec(clamp(p.m+after-before,0,100));p.emocion24=after
}
function llegada24(p,i,out){
 const others=squad(i).filter(a=>a!==out),same=others.filter(a=>a.pos===p.pos).sort((a,b)=>b.o-a.o)
 const seats=principal24(p.pos),starter=same.length<seats||p.o>same[seats-1].o
 if(same.length>seats)same.forEach((a,n)=>{
  if(n>=seats)animo24(a,starter?-5:-3)
  else if(p.o>a.o)animo24(a,-5)
 })
 if(starter)for(const a of others)if(a.pos!==p.pos)animo24(a,3)
 p.m=50;animo24(p,5)
}
function renovacion24(){
 for(const p of P()){p.moved=false;delete p.emocion24}
 for(const i of ids){const c=C(i);c.buy=c.sell=0;c.inicial24=c.cash;c.deuda24=[];c.ayuda24=0;c.impuesto24=0}
 pro().grace22=4;pro().standings=ids.map(i=>group(div(i)).indexOf(i)+1)
 if(season()>1)expire22(0)
 for(const i of ids)jerarquia24(i)
}
function inicio24(){
 const u=pro()
 if(!u.v24){
  u.v24=1;u.mis24=[];u.mov24=[];u.history24=[]
  for(const p of P()){
   p.pos=normal24(p.pos);p.extra=[...new Set(p.extra.map(normal24))].filter(r=>r!==p.pos)
   delete p.review22;delete p.cut22
   if(p.i>=0)p.window22=p.years===1?0:1
  }
  for(const i of ids){
   const c=C(i);delete c.extraKeeper22
   const porteros=squad(i).filter(p=>p.pos==='POR').sort((a,b)=>b.o-a.o)
   for(const p of porteros.slice(3))discard(p)
  }
  for(const i of ids){
   const c=C(i)
   while(c.ids.length<18){
    const p=P().filter(a=>a.i<0&&a.pos!=='POR'&&fichas[a.k][8]==='libre').sort((a,b)=>a.v-b.v)[0]
    addFree22(p,i);p.window22=0
    money(i,-fee(p)-annualFee22(p.v),'Regularización · '+playerName(p.k),0,'contrato')
    u.deals.push([season(),0,p.k,-1,i,0]);p.moved=true
   }
   c.cash=Math.max(c.cash,Math.ceil(teamValue(i)*.15))
  }
 }
 renovacion24()
 for(const [y,j,k,,to] of u.deals)if(y===season()&&!j&&to>=0)P()[k].moved=true
 nuevaLun24()
}
function ayuda24(f,a,d,visita){
 if(f>a)return d>=30?60:d>=20?50:d>=12?40:visita&&d>=0?25:10
 if(f===a)return d>=20?40:d>=12?30:visita?10:0
 return d>=20?(a-f<=3?30:f>=2?25:0):0
}
function multa24(){
 for(const i of ids){
  const c=C(i),rate=c.ayuda24;c.ayuda24=0
  if(c.cash>=0)continue
  const fine=Math.round(-c.cash*.05),aid=Math.round(fine*rate/100)
  c.deuda24.push([yr().day,fine,aid])
  money(i,-fine,'Multa diaria · '+date22(yr().day),pro().j,'multa24')
  money(i,aid,'Ayuda deportiva · '+rate+' %',pro().j,'ayuda24')
 }
}
function cierre24(){
 const u=pro(),balances=[]
 for(const i of ids){
  const c=C(i),tax=Math.round(Math.max(0,c.cash-c.inicial24)*.2)
  c.impuesto24=tax;money(i,-tax,'Impuesto anual a las ganancias',u.j,'ganancias24')
  balances.push([c.inicial24,c.cash,tax,c.deuda24])
 }
 u.history24.push({balances,offers:u.mov24.concat(u.offers),season:season()});u.mov24=[]
 renovarN24()
}
function estado24(i){
 const c=C(i),v=teamValue(i),risk=-c.cash/v
 return risk>=.30?'Recuperación económica':risk>=.15?'Gastos restringidos':risk>=.05?'Priorizar ventas':risk>0?'Saldo negativo':'Saldo positivo'
}
function misClubes24(){
 const mine=pro().mis24
 return '<article><h2>Mis clubes · '+mine.length+'</h2><p>Elegí los que querés administrar. Las estrellas y las inscripciones se conservan por separado.</p><div class="bar"><select id="agregar24">'+[...new Set([...state.fav,...ids])].filter(i=>!mine.includes(i)).map(i=>op20(i,(fav(i)?'★ ':'')+nameOf(i),false)).join('')+'</select>'+tag20('Agregar','miClub24(+document.getElementById(&quot;agregar24&quot;).value,true)','go')+'</div></article>'+mine.map(i=>'<article><h2>'+club(i)+'</h2>'+proLink(i)+tag20('Mercado','focus20='+i+';go(27)')+tag20('Quitar de Mis clubes','miClub24('+i+',false)')+prioridades24(i)+'</article>').join('')
}
function miClub24(i,add){
 const u=pro()
 if(add&&ids.includes(i)&&!u.mis24.includes(i))u.mis24.push(i)
 if(!add)u.mis24=u.mis24.filter(k=>k!==i)
 change20()
}
function prioridades24(i){
 const c=C(i)
 return '<details><summary>Rotación y administración · '+c.ids.length+' / 35</summary><p>'+estado24(i)+' · '+cash20(c.cash)+'</p><div class="bar">'+Object.entries({L:'Liga',K:'Copa',F:'Favoritos',A:'Alternativa',C:'Campeones'}).map(([k,v])=>'<label>'+v+' <select onchange="priorizar24('+i+',\''+k+'\',+this.value)">'+['Baja','Media','Alta'].map((s,n)=>op20(n,s,n===(c.priority24?.[k]??(['L','K','C'].includes(k)?2:1)))).join('')+'</select></label>').join('')+'</div>'+table('Club|Saldo|Prioridad|Ofertar|Responder',settings20(i))+'</details>'
}
function priorizar24(i,k,n){(C(i).priority24??={})[k]=n;save()}
function resolver24(rows,costs){
 const n=11,m=rows.length
 const u=Array(n+1).fill(0),v=Array(m+1).fill(0),pos=Array(m+1).fill(0),link=Array(m+1).fill(0)
 for(let a=1;a<=n;a++){
  pos[0]=a
  const min=Array(m+1).fill(Infinity),seen=new Set()
  let j=0
  do{
   seen.add(j)
   const row=pos[j]
   let step=Infinity,k=0
   for(let b=1;b<=m;b++)if(!seen.has(b)){
    const value=costs[row-1][b-1]-u[row]-v[b]
    if(value<min[b]){min[b]=value;link[b]=j}
    if(min[b]<step){step=min[b];k=b}
   }
   for(let b=0;b<=m;b++)if(seen.has(b)){u[pos[b]]+=step;v[b]-=step}else min[b]-=step
   j=k
  }while(pos[j])
  do{const k=link[j];pos[j]=pos[k];j=k}while(j)
 }
 const xi=Array(n).fill(null)
 for(let j=1;j<=m;j++)if(pos[j])xi[pos[j]-1]=rows[j-1].k
 return xi
}
function origen24(k){
 const l=lun24(),i=l.pais[k],s=l.players[k]
 const origin=fichas[k][6],name=nacional24(k)
 return esc(name)+(i>=0&&origin!==name?' · Origen '+esc(origin):'')+(i<0?' · Sin selección':s?' · Internacional '+s[0]+' PJ, '+s[2]+' G, '+s[3]+' A':'')
}
function bajas24(i,t){
 const a=squad(i).filter(p=>p.hurt||p.ban[t])
 return '<p>Once recomendado según energía, posición, ánimo y forma.</p>'+(a.length?'<p class="loss">Bajas · '+a.map(p=>esc(playerName(p.k))+' ('+(p.hurt?p.hurt+' días de lesión':p.ban[t]+' de suspensión')+')').join(' · ')+'</p>':'')
}
function finanzas24(i){
 const c=C(i)
 return '<article><b>'+estado24(i)+'</b> · Inicio '+cash20(c.inicial24)+'<p>Multas diarias '+cash20(sum(c.deuda24.map(a=>a[1])))+' · Cubierto '+cash20(sum(c.deuda24.map(a=>a[2])))+'</p><p>Impuesto estimado al renovar · '+cash20(Math.max(0,Math.round((c.cash-c.inicial24)*.2)))+'</p></article>'
}
function reglas24(){
 return '<article><h2>Temporada 2.4</h2><p>18 a 35 futbolistas, máximo tres arqueros. Hasta cuatro altas y quince propuestas por ventana. Cada jugador puede cambiar una vez de club por temporada. Ventanas de inicio hasta J4 y después de J30, J60 y J90 durante cuatro jornadas. Las obras y los entrenamientos avanzan por día.</p><p>El saldo negativo genera una multa diaria del 5 %. El mejor beneficio del partido cubre hasta el 60 %. Al renovar se descuenta un 20 % de la ganancia anual.</p><p>Naciones · 211 selecciones, 55 fechas y 15 ascensos y descensos entre divisiones. Se convocan 22 al comenzar cada mes. El desgaste se comparte con el club y las sanciones se cumplen por torneo.</p></article>'
}
