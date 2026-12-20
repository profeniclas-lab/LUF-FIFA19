const cash20=v=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(v)
let focus20=seedOrder[0],mode20='plantel',filter20='',page20=0,category20='Todos',record20=null
const tag20=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>'
const op20=(n,v,active)=>'<option value="'+n+'" '+(active?'selected':'')+'>'+esc(String(v))+'</option>'
const pick20=(items,active)=>items.map(k=>op20(k,playerName(k)+' · '+P()[k].pos+' '+Math.round(P()[k].o),k===active)).join('')
const row20=(...args)=>'<tr>'+args.map(a=>'<td>'+a+'</td>').join('')+'</tr>'
const change20=()=>{save();render()}
const proLink=i=>tag20('Plantel · '+C(i).ids.length,'focus20='+i+';go(26)','go')+tag20('Finanzas','focus20='+i+';go(28)')
function proNews(){return pro().news.length?'<details class="pro20"><summary>Mercado y jugadores · '+esc(pro().news[0])+'</summary>'+pro().news.slice(1,30).map(s=>'<p>'+esc(s)+'</p>').join('')+'</details>':''}
function migrate20(old){
 validateExtra(old)
 if(!Array.isArray(old.fav)||!old.fav.every(i=>ids.includes(i)))throw Error()
 state.fav=[...new Set(old.fav)]
 for(const k of ['watch','colors','badges'])if(old[k])state[k]=old[k]
 state.rivals=Object.fromEntries(Object.entries(old.rivals||{}).map(([k,v])=>[k,[[0,v.at(-1)[1]]]]))
}
async function welcome(){
 const old='luf19-season1-v1',raw=localStorage.getItem(old)
 initializePro()
 if(raw){
  const legacy=raw==='LUF-DB'?await readLarge(old):JSON.parse(raw)
  committed={}
  if(confirm('Detectamos una partida LUF 1.4. ¿Copiar sus favoritos, escudos, colores y rivalidades a una nueva Temporada 1? Cancelar inicia sin preferencias. Tu partida anterior se conserva.'))migrate20(legacy)
 }
 await save()
 return false
}
function migrationPanel(){return '<article><h2>Preferencias de LUF 1.4</h2><p>Usá una copia anterior para traer favoritos, colores, escudos y rivalidades. La partida deportiva sigue intacta.</p><input type=file accept=".json" onchange="importPrefs(this)"></article>'}
async function importPrefs(el){
 try{const old=JSON.parse(await el.files[0].text());if(confirm('¿Importar preferencias anteriores?')){migrate20(old);change20()}}catch{alert('Copia incompatible')}
}
const who=k=>tag20(esc(playerName(k)),'profile20('+k+')','club')
const place20=i=>i<0?'Libre':esc(nameOf(i))
const average20=p=>p.apps?(p.marks/p.apps).toFixed(2):'—'
function profile20(k){
 const p=P()[k]
 box.innerHTML='<small>FIFA '+fichas[k][0]+' · '+esc(fichas[k][6])+' · '+p.age+' años</small><h2>'+esc(playerName(k))+'</h2><p>'+place20(p.i)+' · '+[p.pos,...p.extra].join(' / ')+' · '+cash20(p.v)+'</p><article>Global '+p.o+' · Potencial '+p.cap+' · '+(p.peak?(season()*3+Math.floor(pro().j/30)-p.peak>6?'Declive':'Apogeo'):'Desarrollo')+'<p>Ánimo '+Math.round(p.m)+' · Energía '+p.energy+' · '+(p.i<0?'Libre':p.years+' temporada(s) de contrato')+'</p>Últimas notas · '+(p.last.join(' / ')||'Sin actuaciones')+'<p>'+p.giant+' actuaciones destacadas ante rivales superiores</p>'+Object.entries(p.learn).map(([r,l])=>esc(r)+' · '+l[0]+' min · '+(l[1]/l[0]).toFixed(2)).join('<br>')+'</article>'+
 tag20(pro().tracked.includes(k)?'Dejar de seguir':'★ Seguir jugador','track20('+k+')')+
 (windowOpen()&&p.i!==focus20?tag20('Ofertar desde '+place20(focus20),'bid20('+k+')','go'):'')+
 '<h3>Trayectoria</h3>'+table('T|Club|OVR|PJ|Min|G|A|Nota',[...pro().archives.map(a=>a[k]),[p.i,p.o,p.apps,p.min,p.g,p.a,average20(p)]].map(([i,...a],n)=>row20(n+1,place20(i),...a)).join(''))+
 '<h3>Movimientos</h3>'+pro().deals.filter(d=>d[2]===k).map(([s,j,k,i,h,v])=>'<p>T'+s+' J'+j+' · '+place20(i)+' → '+place20(h)+' · '+cash20(v)+'</p>').join('')+tag20('Cerrar','box.close()')
 if(!box.open)box.showModal()
}
function track20(k){
 const u=pro();u.tracked=u.tracked.includes(k)?u.tracked.filter(i=>i!==k):[...u.tracked,k];change20();profile20(k)
}
function bid20(k){
 const i=focus20,p=P()[k]
 box.innerHTML='<h2>'+esc(playerName(k))+'</h2><p>'+place20(p.i)+' → '+place20(i)+'</p><p>Saldo '+cash20(C(i).cash)+' · Valor '+cash20(p.v)+'</p>'+
 (p.i<0?'Prima · '+cash20(fee(p)):'<label>Importe en euros <input id=bid type=number value="'+p.v+'"></label><p>Para recibir dinero en un intercambio usá un importe negativo.</p><select id=swap><option value="">Sin intercambio</option>'+pick20(C(i).ids)+'</select>')+
 '<p>La respuesta es definitiva. No hay contraofertas.</p>'+tag20('Enviar propuesta','send20('+k+')','go')+tag20('Cancelar','box.close()')
}
function send20(k){
 if(!offer(focus20,k,Number($('bid')?.value||0),$('swap')?.value?+$('swap').value:null))return alert('Revisá saldo, cupos, puestos protegidos o una propuesta ya realizada.')
 box.close();save();go(27)
}
function list20(list,team=false){
 return table('Posición|Jugador|Club|Edad|Global|Cambio|Pot.|Ánimo|Energía|PJ|Min|G|A|TA|TR|Nota|Estado|Valor|Contrato',list.map(p=>row20([p.pos,...p.extra].join('/'),who(p.k),place20(p.i),p.age,p.o,p.change,p.cap,Math.round(p.m),p.energy,p.apps,p.min,p.g,p.a,p.y,p.r,average20(p),p.hurt?'Lesión · '+p.hurt:Object.values(p.ban).some(Boolean)?'Suspensión '+Object.keys(p.ban).filter(t=>p.ban[t]).join('/'):(p.request?'Pide salir':'Disponible'),cash20(p.v),team&&p.years===1?'<select onchange="renew20('+p.k+',this.value)">'+['Auto','Renovar','Liberar'].map((s,n)=>op20(n,s,p.renew===[undefined,true,false][n])).join('')+'</select>':p.years)).join(''))
}
function renew20(k,v){P()[k].renew=[undefined,true,false][+v];save()}
function settings20(i){
 return row20(club(i),cash20(C(i).cash),need(i),...['auto','accept'].map(a=>'<select onchange="C('+i+').'+a+'=this.value===\'1\';save()">'+op20(1,'Automático',C(i)[a])+op20(0,'Manual',!C(i)[a])+'</select>'))
}
function answer20(n,v){const o=pro().offers[n];decide(o,v,true);change20()}
function marketPanel(i){
 const u=pro(),c=C(i),clubs=[...new Set([i,...state.fav])]
 const offers=incoming=>table('Comprador|Vendedor|Jugador|Intercambio|Importe|Estado',u.offers.map((o,n)=>{
  if(!clubs.includes(incoming?o.from:o.to))return ''
  return row20(place20(o.to),place20(o.from),who(o.k),o.swap==null?'—':who(o.swap),cash20(o.cost),o.status==='Pendiente'&&incoming?tag20('Aceptar','answer20('+n+',true)','go')+tag20('Rechazar','answer20('+n+',false)'):o.status)
 }).join(''))
 return '<article><b>'+(windowOpen()?'Día '+marketDay()+' de 4':'Mercado cerrado')+'</b> · Aperturas al cierre de J30, J60 y J90. Las respuestas automáticas se procesan al cerrar la jornada de liga.<p>'+c.buy+'/3 incorporaciones · '+c.sell+'/3 salidas · '+c.ids.length+' jugadores · Prioridad '+need(i)+'</p>'+tag20('Buscar refuerzo','go(29)','go')+tag20('Exportar cambios TSV','export20()')+'</article>'+
 '<h2>Propuestas recibidas · Favoritos y club seleccionado</h2>'+offers(true)+'<h2>Propuestas enviadas</h2>'+offers(false)+
 '<h2>Delegación</h2>'+['auto','accept'].map((a,n)=>tag20((n?'Respuestas':'Ofertas')+' automáticas para favoritos','bulk20('+n+',true)')+tag20('Manuales','bulk20('+n+',false)')).join('')+
 table('Club|Saldo|Prioridad|Ofertas|Respuestas',clubs.map(settings20).join(''))+
 '<h2>Movimientos del club</h2>'+table('T|J|Jugador|Desde|Hacia|Importe',u.deals.filter(d=>d[3]===i||d[4]===i).reverse().map(([s,j,k,a,b,v])=>row20(s,j,who(k),place20(a),place20(b),cash20(v))).join(''))
}
function bulk20(n,b){for(const i of state.fav)C(i)[n?'accept':'auto']=b;change20()}
function export20(){
 const txt=['id_jugador_fifa\tnombre\tid_club_original\tid_club_actual\toverall_original\toverall_luf\toverall_entero',...P().filter(p=>p.o!==fichas[p.k][2]||p.i!==fichas[p.k][3]).map(p=>{
 const [id,n,o,i]=fichas[p.k];return [id,n,teams[i]?.[3],teams[p.i]?.[3],o,p.o,Math.round(p.o)].join('\t')
 })].join('\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/tab-separated-values'}));a.download='LUF-cambios-T'+season()+'-J'+pro().j+'.tsv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function finance20(i){
 const c=C(i),b=basePay(div(i))
 return '<div class=cards>'+[['Saldo',cash20(c.cash)],['Valor del plantel',cash20(teamValue(i))],['Próximo gasto',cash20(teamValue(i)*.005)]].map(([k,v])=>'<div class=card><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div>'+
 (c.cash<0?'<article class=loss>Saldo negativo. Podés vender, pero no asumir nuevos gastos de pases.</article>':'')+
 '<p>Presupuesto inicial '+cash20(catalogo[i][2])+' · Un cargo por jornada de Liga Universal, también en descansos. Favoritos paga el 50 %.</p>'+
 '<details><summary>Premios por división y fase</summary><p>Los importes disminuyen un 10 % por división. La fecha de liga genera un único gasto y los resultados aplazados se pagan al registrarlos.</p><p>Bonificaciones acumulables por vencer a un rival del top 4 (+75 %), ganar un clásico (+50 %) o golear (+30 %). Ante un rival superior en 4, 8 o 12 puntos se suma el 50 %, 100 % o 200 %.</p>'+
 table('Div.|Local|Visitante|Empate visitante|Favoritos local',Array.from({length:13},(_,d)=>row20(d+1,...[1,1.4,.4,.5].map(x=>cash20(basePay(d+1)*x)))).join(''))+
 table('Copa Universal|Premio por victoria',labels.map((l,c)=>row20(l,cash20(cupPay(c)))).join(''))+'</details><h2>Historial financiero</h2>'+
 table('Temporada|Jornada|Concepto|Movimiento|Saldo',c.ledger.slice().reverse().map(([s,j,l,v,w])=>row20(s,j,esc(l),cash20(v),cash20(w))).join(''))
}
function search20(){
 let a=P().filter(p=>[playerName(p.k),p.pos,fichas[p.k][6],fichas[p.k][0]].join(' ').toLowerCase().includes(filter20.toLowerCase()))
 const cat=['Todos','Libres','Seguimiento','Piden salir','Revelaciones','Contra gigantes']
 if(category20===cat[1])a=a.filter(p=>p.i<0)
 if(category20===cat[2])a=a.filter(p=>pro().tracked.includes(p.k))
 if(category20===cat[3])a=a.filter(p=>p.request)
 if(category20===cat[4])a=a.filter(p=>p.apps>=5)
 const val=p=>category20===cat[4]?p.marks/p.apps-p.o/30:category20===cat[5]?p.giant:p.o
 a.sort((x,y)=>val(y)-val(x));page20=Math.min(page20,Math.max(0,Math.ceil(a.length/60)-1))
 return '<form class=bar onsubmit="filter20=$(\'find20\').value;page20=0;render();return false"><input id=find20 placeholder="Jugador, posición, país o ID" value="'+esc(filter20)+'"><button>Buscar</button><select onchange="category20=this.value;page20=0;render()">'+cat.map(x=>op20(x,x,category20===x)).join('')+'</select></form><p>'+a.length+' jugadores · Página '+(page20+1)+' · '+tag20('←','page20=Math.max(0,page20-1);render()')+tag20('→','page20++;render()')+'</p>'+list20(a.slice(page20*60,page20*60+60))
}
function proView(){
 const i=focus20,s=squad(i),xi=lineup(i,'L')
 const bar='<div class="bar pro20">'+crest(i)+'<select onchange="focus20=+this.value;render()">'+[...new Set([...state.fav,...seedOrder])].map(k=>op20(k,(fav(k)?'★ ':'')+nameOf(k),i===k)).join('')+'</select>'+[26,27,28,29,30].map(n=>tag20(pages[n],'go('+n+')',n===view?'on':'')).join('')+'</div>'
 if(view===27)return bar+marketPanel(i)
 if(view===28)return bar+finance20(i)
 if(view===29)return bar+search20()
 if(view===30){
 const youth=ids.map(h=>[h,sum(squad(h).filter(p=>p.age<=23).map(p=>p.change))]).sort((a,b)=>b[1]-a[1])
 return bar+'<article><h2>'+place20(i)+'</h2>Prioridad de contratación · '+need(i)+'<p>'+s.filter(p=>p.years===1).length+' contratos por vencer · '+s.filter(p=>p.request).length+' solicitudes de salida · '+s.filter(p=>p.hurt).length+' lesionados</p></article><h2>Desarrollo juvenil · última apertura</h2>'+table('Puesto|Club|Evolución hasta 23 años',youth.map(([k,v],n)=>row20(n+1,club(k),dec(v))).join(''))
 }
 return bar+'<h2>Once de liga · 4-2-3-1</h2><div class=pitch20>'+[ [10],[9,7,8],[5,6],[2,3,4,1],[0] ].map(line=>'<div>'+line.map(n=>'<span><small>'+positions[n]+'</small>'+(xi[n]==null?'Vacante':who(xi[n]))+'</span>').join('')+'</div>').join('')+'</div><h2>Plantel · '+s.length+'</h2>'+list20(s,true)+'<h2>Actas recientes de Favoritos y FIFA</h2>'+pro().logs.filter(x=>x[2]===i).slice(0,10).map(([key,n,i,rows])=>'<details><summary>'+label13(key[0],+key.split('-')[1])+'</summary>'+table('Jugador|Min|Nota|G|A|TA|TR|Lesión',rows.map(([k,...a])=>row20(who(k),...a)).join(''))+'</details>').join('')
}
// El detalle solo se abre al registrar un partido manual de FIFA.
function detailsFor(key,x,y){
 const form=$('form'),t=key[0]==='L'&&dates[+key.split('-')[1]].c>=0?'K':key[0]
 const stored=pro().details[key],old=pro().frozen[key]
 const sets=[x,y].map((i,n)=>{
  const all=old?.[n]?.ids||C(i).ids.filter(k=>!P()[k].hurt&&!P()[k].ban[t])
  const xi=stored?.[n]?.xi||old?.[n]?.xi||lineup(i,t)
  return {all,xi,i}
 })
 const area=document.createElement('details')
 area.className='match20'
 area.innerHTML='<summary>Alineaciones y acontecimientos de FIFA</summary><p>Lo que dejes sin completar se simula. En cada gol podés elegir al asistente. Para un cambio elegí primero al que sale.</p>'+sets.map(({i,all,xi},n)=>'<details><summary>'+place20(i)+'</summary><div class=xi20>'+positions.map((r,z)=>'<label>'+r+' <select class="sel'+n+'">'+(xi[z]===null?'<option value="">Vacante</option>':'')+pick20(all.filter(k=>(P()[k].pos==='POR')===(z===0)),xi[z])+'</select></label>').join('')+'</div><div id="ev'+n+'"></div><button type=button id="add'+n+'">+ Acontecimiento</button><p><label><input type=checkbox id="fix'+n+'" '+(stored?.[n]?.fixed?'checked':'')+'> Completé cambios, tarjetas y lesiones</label></p></details>').join('')
 form.append(area)
 sets.forEach(({all},n)=>{
  const add=([type,k,m,b]=['gol',sets[n].xi[10]??sets[n].xi[0],1,null])=>{
   const line=document.createElement('div');line.className='entry20'
   line.innerHTML='<select>'+['gol','penal','autogol','amarilla','roja','lesión','sub'].map(a=>op20(a,a==='sub'?'Cambio':a,a===type)).join('')+'</select><input aria-label="Minuto" type=number min=1 max=90 required value="'+m+'"><select>'+pick20(all,k)+'</select><select><option value="">Asistente / entra</option>'+pick20(all,b)+'</select><button type=button>×</button>'
   line.lastChild.onclick=()=>line.remove();$('ev'+n).append(line)
  }
  $('add'+n).onclick=()=>add()
  for(const e of stored?.[n]?.events||[])add(e)
 })
 const submit=form.onsubmit
 form.onsubmit=e=>{
  e.preventDefault()
  try{
   const data=sets.map(({all},n)=>{
    const xi=Array.from(form.querySelectorAll('.sel'+n),el=>el.value===''?null:+el.value)
    const active=new Set(xi.filter(k=>k!==null)),used=new Set(active)
    if(active.size!==xi.filter(k=>k!==null).length)throw Error('Hay titulares repetidos.')
    const events=[...$('ev'+n).children].map(el=>{const [type,min,p,q]=el.children;return [type.value,+p.value,+min.value,q.value===''?null:+q.value]}).sort((a,b)=>a[2]-b[2])
    let subs=0;const yellow=new Set()
    for(const [type,k,m,b] of events){
     if(!active.has(k))throw Error('Revisá quién estaba en cancha en el minuto '+m)
     if(type==='sub'){
      if(++subs>7||b==null||used.has(b)||(P()[k].pos==='POR')!==(P()[b].pos==='POR'))throw Error('Sustitución inválida o límite de siete superado.')
      active.delete(k);active.add(b);used.add(b)
     }else if(b!=null&&(type!=='gol'||k===b||!active.has(b)))throw Error('Revisá el asistente.')
     if(type==='lesión'&&P()[k].pos==='POR')throw Error('Los arqueros no se lesionan.')
     if(type==='roja')active.delete(k)
     if(type==='amarilla'){if(yellow.has(k))active.delete(k);yellow.add(k)}
    }
    return {xi,events,fixed:$('fix'+n).checked,own:0}
   })
   for(const n of [0,1]){
    data[n].own=data[1-n].events.filter(e=>e[0]==='autogol').length
    if(data[n].own+data[n].events.filter(e=>['gol','penal'].includes(e[0])).length>+$('n'+n).value)throw Error('Los goles registrados superan el marcador.')
   }
   if($('pen')&&$('n0').value===$('n1').value&&!$('pen').value)return alert('Elegí el ganador por penales.')
   pro().details[key]=data
  }catch(err){return alert(err.message)}
  submit.call(form,e)
 }
}
