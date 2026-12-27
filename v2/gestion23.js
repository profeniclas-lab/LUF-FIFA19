// Fechas y saldos se confirman al cerrar el día. La vista previa usa la misma energía.
function coachBoost23(i){
 const d=cents22(coachRating22(C(i).dt.k)-stats[i].o),n=Math.abs(d)
 return Math.sign(d)*(n>=10?1:n>=5?.5:n>=2?.25:0)
}
function prepare23(){
 const h=yr(),playing=new Set()
 for(const {kind,d} of fixtures23(h.day))for(const [k,[x,y]] of games23(kind,d).entries()){
  if(!h.res[kind+'-'+d+'-'+k]){playing.add(x);playing.add(y)}
 }
 for(const [,r] of reservations23(h.day)){playing.add(r.x);playing.add(r.y)}
 h.ready=Object.fromEntries([...playing].map(i=>[i,true]))
}
const recharge23=p=>pro().v24?(yr().ready?.[p.i]||plan23[yr().day]?.kind==="N"&&lun24().calls.at(-1)?.[lun24().pais[p.k]]?.includes(p.k)?12:25):yr().ready&&!yr().ready[p.i]?30:13
function recover23(){
 const h=yr(),u=pro()
 u.day22=h.day;u.clock22++
 for(const p of P()){
  if(p.energy<100)p.energy=Math.min(100,p.energy+recharge23(p))
  if(p.hurt)p.oldHurt23=true
 }
}
function heal23(){
 for(const p of P()){
  if(p.oldHurt23){delete p.oldHurt23;p.hurt=Math.max(0,p.hurt-1)}
  if(!p.hurt){if(p.treated23)delete p.treated23;continue}
  if(p.i<0||p.hurt<8||p.treated23||fav(p.i))continue
  const c=C(p.i),backups=squad(p.i).filter(q=>q!==p&&!q.hurt&&(q.pos===p.pos||options20[p.pos]&&natural(q,p.pos)))
  if(p.o<stats[p.i].o-1||backups.some(q=>q.o>=p.o-1))continue
  const nextImportant=plan23.slice(hDay23()+1,hDay23()+1+p.hurt).some(a=>a.kind==='L'&&dates[a.d].c>=0)
  const tier=backups.length===0&&nextImportant?2:p.hurt>=13?1:0
  if(c.cash>teamValue(p.i)*.05+medicalFee23(p,tier)*5)treat23(p,tier)
 }
}
const hDay23=()=>yr().day
const treatments23=[['Especializado',20,.005],['Intensivo',35,.01],['Intervención avanzada',50,.02]]
const medicalFee23=(p,n)=>Math.round(p.v*treatments23[n][2])
const daysLeft23=(p,n)=>Math.ceil(p.hurt*(100-treatments23[n][1])/100)
function treat23(p,n){
 if(!treatments23[n]||p.i<0||p.hurt<8||p.treated23||C(p.i).cash<medicalFee23(p,n))return false
 money(p.i,-medicalFee23(p,n),treatments23[n][0]+' · '+playerName(p.k),pro().j,'medical23')
 p.treated23=true;p.hurt=daysLeft23(p,n)
 return true
}
function medicalCard23(p){
 if(!p.hurt)return ''
 const severity=p.hurt<4?'Leve':p.hurt<8?'Moderada':p.hurt<15?'Grave':p.hurt<=20?'Muy grave':'Prolongada'
 return '<article><h3>'+severity+' · '+p.hurt+' días de baja</h3>'+(p.treated23?'Tratamiento ya realizado':p.hurt<8||p.i<0?'Tratamiento disponible desde 8 días con club.':treatments23.map(([name,percent],n)=>tag20(name+' · −'+percent+' % · '+daysLeft23(p,n)+' días · '+cash20(medicalFee23(p,n)),'buyCare23('+p.k+','+n+')')).join(' '))+'</article>'
}
function buyCare23(k,n){
 const p=P()[k]
 if(!confirm('¿Pagar '+cash20(medicalFee23(p,n))+' para reducir la baja a '+daysLeft23(p,n)+' días? Solo un tratamiento por lesión.'))return
 if(!treat23(p,n))return alert('Revisá el saldo y la disponibilidad.')
 change20();profile20(k)
}
const monthEnds23=[31,59,90,120,151,181,212,243,273,304,334,365]
const monthNames23='Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(' ')
const emptyMonth23=()=>({games:0,wins:0,losses:0,shock:0,cup:0,clean:0,attack:0})
function challengeGame23(i,t,f,a,diff,win){
 const m=C(i).month23??=emptyMonth23()
 if(t==='L'){m.games++;m.wins+=Number(f>a);m.losses+=Number(f<a)}
 if(f>a&&diff>=10)m.shock++
 if(t==='K'&&win)m.cup++
 if(!a)m.clean++
 if(f>=3)m.attack++
}
function challenges23(m){
 return [
  ['Ganar el 50 % de la Liga',m.wins+' / '+m.games,m.games>0&&m.wins*2>=m.games],
  ['Liga invicto · mínimo 3',m.games+' PJ · '+m.losses+' P',m.games>=3&&!m.losses],
  ['Vencer a un rival 10 puntos superior',m.shock+' / 1',m.shock>0],
  ['Pasar de fase de Copa',m.cup+' / 1',m.cup>0],
  ['Vallas invictas',m.clean+' / 3',m.clean>=3],
  ['Partidos marcando 3 o más',m.attack+' / 3',m.attack>=3]
 ]
}
function monthly23(){
 heal23()
 const h=yr(),month=monthEnds23.indexOf(h.day)
 if(month<0||h.monthLog.includes(month))return
 for(const i of ids){
  const c=C(i),m=c.month23||emptyMonth23(),gross=Math.round(teamValue(i)/100)
  const pass=challenges23(m).filter(a=>a[2]).map(a=>a[0])
  const aid=div(i)>=5&&pass.length?Math.round(gross/2):0
  money(i,-gross,'Impuesto · '+monthNames23[month],pro().j,'tax23')
  money(i,aid,'Patrocinador comercial · '+monthNames23[month],pro().j,'grant23')
  c.monthly23.push([gross,aid,pass]);c.month23=emptyMonth23()
 }
 h.monthLog.push(month);h.month=month+2
}
function taxPanel23(i){
 const c=C(i),month=yr().month-1,m=c.month23||emptyMonth23(),tasks=challenges23(m)
 const tax=Math.round(teamValue(i)/100),aid=div(i)>=5&&tasks.some(a=>a[2])
 return '<details><summary>Impuesto y desafíos · '+(monthNames23[month]||'Año cerrado')+'</summary>'+
 (month<12?'<p>1 % estimado · '+cash20(tax)+' · '+(div(i)<5?'Sin cobertura en D1 a D4':aid?'Ayuda prevista · '+cash20(Math.round(tax/2)):'Un objetivo cubre el 50 % del mes')+'</p>'+table('Objetivo|Progreso|Estado',tasks.map(([t,p,ok])=>row20(t,p,ok?'✓ Cumplido':'Pendiente')).join('')):'')+
 (c.monthly23.length?table('Mes|Impuesto|Ayuda|Neto|Logros',c.monthly23.map(([gross,grant,pass],k)=>row20(monthNames23[k],cash20(gross),cash20(grant),cash20(gross-grant),esc(pass.join(' · ')))).join('')):'')+'</details>'
}
function saleCell23(p){
 return '<select aria-label="Transferencia de '+esc(playerName(p.k))+'" onchange="sale23('+p.k+',+this.value,this)">'+[[0,'Automático'],[1,'Transferible'],[-1,'Intransferible']].map(([n,t])=>op20(n,t,n===(p.sale23||0))).join('')+'</select>'
}
const protected23=i=>squad(i).filter(p=>p.sale23===-1).length
function sale23(k,v,el){
 const p=P()[k]
 if(v===-1&&(p.request||protected23(p.i)>=4)){
  el.value=p.sale23||0
  return alert(p.request?'Pidió salir y no puede bloquearse.':'Máximo cuatro intransferibles por club.')
 }
 p.sale23=v
 if(v===-1)for(const o of [...pro().offers,...pro().early])if(o.status==='Pendiente'&&(o.k===k||o.swap===k)){
  o.status='Rechazada';o.reason23='Intransferible'
 }
 const badge=$('locks23');if(badge)badge.textContent=protected23(p.i)+' / 4'
 save()
}
function squadExtras23(i){
 const injured=squad(i).filter(p=>p.hurt)
 return '<article>Intransferibles · <b id="locks23">'+protected23(i)+' / 4</b> · Última columna del plantel'+(yr()&&injured.length?'<h3>Servicio médico</h3>'+injured.map(p=>who(p.k)+' · '+p.hurt+' días').join(' · '):'')+'</article>'
}
function bidStatus23(o){
 if(pro().v26&&status26(o))return status26(o)
 const text=o.status==='Aceptada'?'Concretada':o.status!=='Pendiente'?o.status:o.stage23?['',o.from<0?'Pendiente · respuesta del jugador':'Aceptada por el club',o.swap==null?'Aceptada por el jugador':'Aceptada por ambos jugadores','Acordada · firma al cierre'][o.stage23]:o.approved?'Autorizada':'Pendiente'
 return text+(o.reason23?'<br>'+esc(o.reason23):'')
}
function marketTick23(close,fast=false){
 if(pro().v26)return marketTick26(close,fast)
 if(!windowOpen())return
 const pending=pro().offers.filter(o=>o.status==='Pendiente')
 pending.sort((a,b)=>bonusOf(b)-bonusOf(a)||attraction(b.to,P()[b.k])-attraction(a.to,P()[a.k]))
 for(const o of pending){
  if(o.status!=='Pendiente')continue
  const p=P()[o.k],q=P()[o.swap],i=o.to,j=o.from
  const reject=why=>{o.status='Rechazada';o.reason23=why}
  if(!possible(o)){reject(p.sale23===-1||q?.sale23===-1?'Intransferible':p.i!==j||p.moved?'Jugador no disponible':totalOf(o)>C(i).cash?'Presupuesto insuficiente':'Cupos, posiciones o intercambio no disponibles');continue}
  if(!o.stage23){
   if(j>=0&&!o.approved&&!C(j).accept)continue
   if(j>=0&&!o.approved&&o.cost+(q?.v||0)<p.v*sellerRatio(i,p,lineup(j,'L').includes(o.k),q)){reject('El club rechazó el importe');continue}
   o.stage23=1;if(j>=0&&!fast)continue
  }
  if(o.stage23===1){
   const wants=(a,t)=>a.o<=stats[t].o+10&&interestMargin(t,a)+randomInt(-9,12)>=0
   if(!wants(p,i)||q&&!wants(q,j)){reject('El jugador rechazó el destino');continue}
   o.stage23=2;if(!fast)continue
  }
  o.stage23=3
  if(close){
   o.agreed23=true
   decide(o,true,true)
   for(const r of pending)if(r!==o&&r.status==='Rechazada'&&!r.reason23)r.reason23='Otra operación concretada'
  }
 }
}
