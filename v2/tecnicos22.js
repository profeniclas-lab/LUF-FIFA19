// El sorteo y los precios tienen su propio generador. Consultar el mercado no
// consume aleatoriedad del motor de partidos. Solo se guardan fichas modificadas.
function noise22(seed,k){
 let x=Math.imul(seed^(k+1),0x9e3779b1)
 x=Math.imul(x^(x>>>16),0x85ebca6b)
 x=Math.imul(x^(x>>>13),0xc2b2ae35)
 return ((x^(x>>>16))>>>0)/4294967296
}
const bench22=()=>pro().staff22
const coachDay22=()=>pro().clock22
function coachName22(k){return bench22().alias[k]||staff22[k][0]}
function coachRating22(k){
 const b=bench22(),rec=b.changes[k],start=rec?.rating??staff22[k][1]
 if(pro().v283){
  if(b.at[k]!=null)return clamp(start,55,100)
  const elapsed=Math.max(0,coachDay22()-(rec?.left??coachDay22()))
  return clamp(dec(start-Math.min(5,Math.floor(Math.max(0,elapsed-30)/30)*.5)),55,100)
 }
 if(b.at[k]!=null)return start
 // Cada dos días se pierde un punto. El piso personal evita que se igualen todos los libres.
 return Math.max(Math.min(start,Math.max(1,staff22[k][1]-10)),start-Math.floor((coachDay22()-(rec?.left||0))/2))
}
function coachValue22(k){
 const b=bench22()
 return Math.max(1000,Math.round(b.ceiling*(.20+.80*noise22(b.seed,k))*Math.pow(coachRating22(k)/100,4)/1000)*1000)
}
function initStaff22(){
 const ceiling=Math.floor(Math.max(...P().map(p=>p.v))*.2/1000)*1000
 const b=pro().staff22={seed:state.seed,at:{},changes:{},alias:{},ceiling,history:[]}
 function set(i,k,src){
  const c=C(i)
  b.at[k]=i;c.dt={k,run:0,wins:0,years:1+Math.floor(noise22(b.seed+1,k)*3),src}
  if(c.coachName||src<=1)b.alias[k]=c.coachName||venueData(i)[3]
 }
 for(const i of ids)if(initialStaff22[i])set(i,...initialStaff22[i])
 for(const i of ids)if(!C(i).dt){
  const a=coachesFor22(i,3)
  set(i,a[Math.floor(noise22(b.seed+2,i)*a.length)],3)
 }
}
let coachBuckets22,coachBuckets283,coachBucketDay283=-1,coachBucketState283=null
function coachesFor22(i,n=3,exclude=-1){
 if(!coachBuckets22){
  coachBuckets22=Array.from({length:101},()=>[])
  staff22.forEach((a,k)=>coachBuckets22[a[1]].push(k))
 }
 const b=bench22(),goal=Math.round(stats[i].o),list=[]
 if(pro().v283&&(coachBucketState283!==b||coachBucketDay283!==coachDay22())){
  coachBuckets283=Array.from({length:101},()=>[]);coachBucketState283=b;coachBucketDay283=coachDay22()
  staff22.forEach((_,k)=>coachBuckets283[Math.round(coachRating22(k))].push(k))
 }
 const buckets=pro().v283?coachBuckets283:coachBuckets22
 // Los candidatos libres pueden haber perdido hasta diez puntos.
 for(let offset=0;offset<=100;offset++){
  const rate=pro().v283?clamp(goal,55,100):goal+Math.min(10,Math.floor(coachDay22()/2))
  for(const band of offset?[rate+offset,rate-offset]:[rate]){
   const a=buckets[band]
   if(!a)continue
   const first=Math.floor(noise22(b.seed+coachDay22()+i*211,band)*a.length)
   for(let j=0;j<a.length&&list.length<n*3;j++){
    const k=a[(first+j)%a.length]
    if(b.at[k]==null&&k!==exclude)list.push(k)
   }
  }
  if(list.length>=n)break
 }
 return list.sort((a,d)=>Math.abs(coachRating22(a)-goal)-Math.abs(coachRating22(d)-goal)).slice(0,n)
}
function hireCoach22(i,k,reason,years=1){
 const b=bench22(),c=C(i),old=c.dt.k
 if(!staff22[k]||b.at[k]!=null||![1,2,3].includes(years))return false
 const fee=Math.round(coachValue22(k)*.05*years)
 if(reason==='Elección manual'&&fee>c.cash)return false
 const rating=coachRating22(k)
 b.changes[old]={rating:coachRating22(old),left:coachDay22()}
 delete b.at[old]
 b.changes[k]={rating};b.at[k]=i
 c.dt={k,run:0,wins:0,years,src:4}
 if(pro().v283)c.coh283.coachSince=time283()
 delete c.coachName
 money(i,-fee,'Contrato DT · '+coachName22(k)+' · '+years+' año(s)',pro().j,'tecnicos')
 b.history.push([season(),pro().day22,i,old,k,reason,fee])
 if(fav(i))note20(nameOf(i)+' · '+reason+' · '+coachName22(k)+' reemplaza a '+coachName22(old))
 return true
}
function coachGame22(i,j,delta,gap,t,kind){
 const b=bench22(),dt=C(i).dt,k=dt.k
 const expensive=delta<0&&(gap<=-12||level(i,j,t)>0||C(i).archRival===j)
 if(pro().v283){
  const merit=coachPerformance283(i,delta,gap,kind)
  if(kind==='F')return
  dt.run=delta>0?0:merit?dt.run:dt.run+(expensive?2:1)
  dt.wins=delta>0?dt.wins+1:0
 }else{
  dt.run=delta>0?0:dt.run+(expensive?2:1)
  dt.wins=delta>0?dt.wins+1:0
  if(delta<0)b.changes[k]={rating:Math.max(1,coachRating22(k)-1)}
  if(dt.wins&&dt.wins%3===0)b.changes[k]={rating:Math.min(100,coachRating22(k)+1)}
 }
 if(dt.run<(pro().v26&&dt.run===5&&boardPressure26(i)?5:6))delete dt.offers
 else if(!dt.offers||dt.offers.some(q=>b.at[q]!=null))dt.offers=coachesFor22(i)
 if(dt.run>=9){
  const next=dt.choice?.[0],selected=dt.offers.find(q=>b.at[q]==null)
  if(next!=null&&hireCoach22(i,next,'Elección manual',dt.choice[1]))return
  hireCoach22(i,selected??coachesFor22(i,1)[0],'Despido por racha')
 }
}
function coachClose22(){
 for(const i of ids){
  const dt=C(i).dt
  if(dt.choice){
   const [k,y]=dt.choice
   if(!hireCoach22(i,k,'Elección manual',y))note20(nameOf(i)+' · El DT dejó de estar disponible o falta saldo.')
   delete dt.choice
  }
 }
}
function coachRenew22(){
 for(const i of ids){
  const dt=C(i).dt
  if(--dt.years>0)continue
  const value=Math.round(coachValue22(dt.k)*.05)
  if(dt.run>=6||C(i).cash<value)hireCoach22(i,coachesFor22(i,1)[0],'Fin de contrato')
  else{dt.years=1;money(i,-value,'Renovación DT · '+coachName22(dt.k),pro().j,'tecnicos')}
 }
}
let coachQuery22='',coachPage22=0
function chooseCoach22(i,k){
 const dt=C(i).dt
 if(k<0){delete dt.choice;change20();return}
 const years=+$('coachYears22').value,price=Math.round(coachValue22(k)*.05*years)
 if(bench22().at[k]!=null||!staff22[k]||price>C(i).cash)return alert('Revisá el saldo o la disponibilidad.')
 if(!confirm('¿Contratar a '+coachName22(k)+' al próximo cierre por '+cash20(price)+'? Reemplazará al DT actual.'))return
 dt.choice=[k,years];change20()
}
function panelStaff22(i){
 const dt=C(i).dt,{k,choice}=dt,b=bench22(),rating=coachRating22(k)
 const action=q=>tag20('Elegir','chooseCoach22('+i+','+q+')','go')
 const renderRows=a=>table('Técnico|Global|Valor|Por año|Acción',a.map(q=>row20(esc(coachName22(q)),coachRating22(q),cash20(coachValue22(q)),cash20(Math.round(coachValue22(q)*.05)),action(q))).join(''))
 const query=fold(coachQuery22),free=[]
 for(let q=0;q<staff22.length;q++)if(b.at[q]==null&&(!query||fold(coachName22(q)).includes(query)))free.push(q)
 free.sort((a,d)=>coachRating22(d)-coachRating22(a)||a-d)
 coachPage22=clamp(coachPage22,0,Math.max(0,Math.ceil(free.length/40)-1))
 const page=coachPage22,offers=(dt.offers||[]).filter(q=>b.at[q]==null)
 return '<article class="dt22"><small>'+place20(i)+' · '+['DT original','DT original · nivel estimado','DT de FM21 del club','Asignación por nivel','Contratación'][dt.src]+'</small><h2>'+esc(coachName22(k))+' · '+rating+'</h2><div class="parts20">'+[['Presión',dt.run+' / 9'],['Contrato',dt.years+' año(s)'],['Valor',cash20(coachValue22(k))],['Costo por partido',cash20(Math.round(coachValue22(k)*.005))]].map(([h,v])=>'<div><small>'+h+'</small><strong>'+v+'</strong></div>').join('')+'</div><p>'+(state.year23?'Aporte del DT a la fuerza efectiva · '+coachBoost23(i).toFixed(2):'Entrenador sin efecto en modo clásico.')+' El club tiene '+cash20(C(i).cash)+'.</p></article>'+
 (pro().v283?'<details><summary>Evaluación del DT · cambio reciente '+ovr(dt.last283||0)+'</summary>'+coachRules283()+'<p>El valor económico varía con el global a la cuarta potencia; las tarifas de contrato y mantenimiento se conservan.</p></details>':'<details><summary>Contratos, nivel y despidos</summary><p>Una derrota resta un punto de global. Tres victorias consecutivas recuperan uno. Un empate o derrota aumenta la presión en uno. Perder un clásico o ante un rival al menos 12 puntos inferior suma dos en total. Ganar borra la presión. Se cuentan los 90 minutos en todos los torneos.</p><p>Al llegar a 6 aparecen candidatos y a 9 se reemplaza al DT. Los libres pierden un punto por cada dos días hasta diez por debajo de su nivel de referencia. Se paga 5 % por año al firmar y 0,5 % por partido. Al vencimiento se renueva por un año salvo presión alta o falta de saldo.</p></details>')+
 (choice?'<article>Al cierre · '+esc(coachName22(choice[0]))+' · '+choice[1]+' año(s) '+tag20('Cancelar','chooseCoach22('+i+',-1)')+'</article>':'')+
 '<div class="bar"><label>Duración <select id="coachYears22"><option value="1">1 año</option><option value="2">2 años</option><option value="3">3 años</option></select></label></div>'+
 (dt.run>=6?'<h2>Se ofrecen al club</h2>'+renderRows(offers.length?offers:coachesFor22(i)):'')+
 '<details><summary>Historial de entrenadores del club</summary>'+table('T|Día|Sale|Llega|Motivo|Costo',b.history.filter(r=>r[2]===i).reverse().map(([s,d,,x,y,r,v])=>row20(s,d,esc(coachName22(x)),esc(coachName22(y)),esc(r),cash20(v))).join(''))+'</details>'+
 '<h2>Entrenadores libres · '+number20(free.length)+'</h2><form class="bar" onsubmit="coachQuery22=this.elements.busqueda.value;coachPage22=0;render();return false"><input name="busqueda" aria-label="Nombre del entrenador" placeholder="Buscar entrenador" value="'+esc(coachQuery22)+'"><button class="go">Buscar</button></form>'+
 '<div class="bar">'+(page?tag20('←','coachPage22--;render()'):'')+' Página '+(page+1)+' de '+Math.max(1,Math.ceil(free.length/40))+(free.length>(page+1)*40?tag20('→','coachPage22++;render()'):'')+'</div>'+renderRows(free.slice(page*40,page*40+40))
}
