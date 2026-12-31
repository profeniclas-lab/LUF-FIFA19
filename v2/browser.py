from pathlib import Path
from shutil import which
import json
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'),args=['--no-sandbox'])
 p=b.new_page()
 errors=[]
 p.on('pageerror',lambda e:(print(e),errors.append(str(e))))
 p.on('dialog',lambda d:d.accept())
 p.route('https://**',lambda route:route.abort())
 p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 p.wait_for_selector('main h1')
 assert p.evaluate('P().length===24338 && ids.length===651')
 p.evaluate('delete state.setup23;state.fav=[1,2];go(26);go(27);go(28);go(29);go(30);go(0);edit(0)')
 p.fill('#n0','2');p.fill('#n1','1')
 p.set_viewport_size({'width':390,'height':844})
 p.click('.match20 > summary')
 p.locator('.match20 details summary').first.click()
 # Registrar un gol del suplente antes de cargar su cambio, como en Hearts.
 starter,bench,who=p.evaluate("""() => {
  const xi=[...document.querySelectorAll('.sel0')].map(el=>+el.value)
  const k=C(pairs(0)[0][0]).ids.find(k=>!xi.includes(k)&&P()[k].pos!=='POR')
  return [String(xi[7]),String(k),playerName(k)]
 }""")
 p.click('#add0')
 rows=p.locator('#ev0 .entry20')
 rows.nth(0).locator('select').nth(1).select_option(bench)
 assert who in p.locator('.issues21').inner_text()
 p.click('#add0')
 fields=rows.nth(1).locator('select')
 fields.nth(0).select_option('sub')
 fields.nth(1).select_option(starter)
 fields.nth(2).select_option(bench)
 assert p.locator('.issues21').is_hidden()
 assert rows.nth(0).locator('input').get_attribute('placeholder').startswith('≈')
 rows.nth(0).locator('input').fill('12')
 rows.nth(1).locator('input').fill('62')
 p.click('#add0');p.click('#add0')
 p.click('#form .go')
 assert '3 de 2' in p.locator('#count0').inner_text()
 assert p.locator('.issues21 button').count()==2
 assert rows.count()==4 and p.evaluate('!state.scores[0] && !pro().details["L-0-0"]')
 p.locator('.issues21 button').first.click()
 assert who in rows.first.locator('small').inner_text()
 assert p.evaluate('box.scrollWidth<=box.clientWidth+1')
 rows.nth(0).locator('input').fill('')
 rows.last.locator('button').click()
 assert p.locator('.issues21').is_hidden()
 p.click('#form .go')
 assert p.evaluate('state.scores[0][0]===2')
 assert p.evaluate("""k=>{
  const ev=pro().details['L-0-0'][0].events
  return ev.length===3 && ev.find(e=>e[0]==='sub')[2]===62 && ev.find(e=>e[1]===+k)[2]>62
 }""",bench)
 p.set_viewport_size({'width':1280,'height':800})
 p.evaluate('closeDay()')
 p.wait_for_function('pendingSaves===0')
 a=p.evaluate('JSON.stringify(stats)')
 p.reload()
 p.wait_for_selector('main h1')
 assert p.evaluate('JSON.stringify(stats)')==a
 assert p.evaluate('pro().j===1 && state.fav.includes(1)')
 p.evaluate('go(28)')
 p.wait_for_selector('.money20')
 p.get_by_text('Estadios · Exportar o actualizar capacidades').click()
 fid=p.evaluate('teams[focus20][3]')
 p.locator('.money20 input[type=file]').set_input_files({'name':'estadios.tsv','mimeType':'text/tab-separated-values','buffer':f'id_club_fifa\tcapacidad\n{fid}\t72123'.encode()})
 p.wait_for_function('venue(focus20)===72123 && pendingSaves===0')
 p.reload()
 p.wait_for_selector('main h1')
 assert p.evaluate('venue(focus20)')==72123
 assert p.evaluate('JSON.stringify(stats)')==a
 # Comprobaciones sobre la copia de prueba creada por este navegador.
 p.evaluate('go(4)')
 assert p.locator('.best21 .club').count()==11
 assert p.locator('.news21 article').count()>=5
 p.select_option('#newsDiv','2')
 assert p.locator('.best21 .club').count()==11
 p.evaluate('go(28)')
 coach=p.evaluate('coachName22(C(focus20).dt.k)')
 p.get_by_text('Editar estadio y rival',exact=True).click()
 assert p.locator('#coach21').count()==0
 p.fill('#stadium21','Estadio de prueba')
 p.locator('#identity21 .clubFilter251 input[type=search]').fill('scunthorpe')
 p.locator('#identity21 .clubMatches251 button').click()
 assert p.evaluate("nameOf(+$('rival21').value)==='Scunthorpe United'")
 p.locator('#identity21 .go').click()
 assert 'Estadio de prueba' in p.locator('main').inner_text()
 p.evaluate('openClub(focus20)')
 assert p.evaluate('coachName22(C(focus20).dt.k)')==coach
 assert p.get_by_text('Editar estadio y rival',exact=True).count()==0
 assert 'Global del DT' in p.locator('main').inner_text()
 p.evaluate('go(32)')
 p.select_option('#compareList0',index=1)
 p.select_option('#compareList1',index=1)
 assert p.locator('.compareTable21').is_visible()
 p.set_viewport_size({'width':390,'height':844})
 p.evaluate('go(19)')
 assert p.locator('.agenda22 .days22 > div').count()==5
 p.evaluate('go(33)')
 assert p.locator('#coachYears22').is_visible()
 p.fill('input[name="busqueda"]','Ferguson')
 p.locator('form').filter(has=p.locator('[name=busqueda]')).get_by_text('Buscar',exact=True).click()
 assert 'Ferguson' in p.locator('main').inner_text()
 p.evaluate('go(34)')
 assert 'Liberados' in p.locator('main').inner_text()
 p.evaluate('go(26)')
 assert p.locator('.pitch20 .global20').count()==11
 p.evaluate('go(32)')
 assert p.locator('.compareTable21').is_visible()
 p.evaluate("profile20(P().find(p=>p.i>=0&&p.i!==focus20&&p.years===1).k)")
 p.locator('dialog button').filter(has_text='Ofertar desde').click()
 assert p.locator('#bonus21').is_visible()
 assert p.locator('#quote21').is_visible()
 p.select_option('#years22','3')
 assert 'Contrato · 3' in p.locator('#quote21').inner_text()
 p.locator('#offer21 button').filter(has_text='Cancelar').click()
 p.wait_for_function('pendingSaves===0')
 p.reload()
 p.wait_for_selector('main h1')
 assert p.evaluate("C(focus20).venueName==='Estadio de prueba'")
 assert p.evaluate('coachName22(C(focus20).dt.k)')==coach
 p.evaluate('openClub(focus20)')
 assert p.get_by_text('Editar estadio y rival',exact=True).count()==0
 assert 'Global del DT' in p.locator('main').inner_text()
 assert not errors,errors
 print('LUF 2.2 · Ficha FIFA, navegación y restauración verificadas')
 # Aislar estas pruebas. Las tres pestañas comparten un origen y un IndexedDB.
 ctx=b.new_context(viewport={'width':390,'height':844})
 root=Path(__file__).parent
 def serve(route):
  name=route.request.url.split('?')[0].split('/')[-1]
  if name and (root/name).is_file():route.fulfill(path=root/name)
  else:route.abort()
 ctx.route('**/*',lambda r:serve(r) if r.request.url.startswith('https://luf.test/') else r.abort())
 def tab():
  x=ctx.new_page()
  x.on('pageerror',lambda e:errors.append(str(e)))
  x.on('dialog',lambda d:d.accept())
  x.goto('https://luf.test/index.html')
  x.wait_for_selector('main h1')
  x.wait_for_function('storageReady && !pendingSaves')
  return x
 a=tab()
 # Recrear el formato 2.1.1 con una fecha y un escudo local.
 a.evaluate("""async()=>{
  delete state.setup23;closeDay();await writeQueue
  const db=await database()
  const tx=db.transaction('partidas','readwrite'),s=tx.objectStore('partidas')
  const {badges,...data}=state
  s.put({data:JSON.stringify(data),ids:['1']},key)
  s.put('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',key+'/badge/1')
  s.delete(slot212);s.delete(revisionKey)
  await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=reject})
  localStorage.setItem(key,'LUF-DB')
 }""")
 a.reload()
 a.wait_for_selector('main h1')
 assert a.evaluate("state.days.length===1 && !!state.badges[1] && !!revision")
 old=tab()
 quiet=tab()
 # Sin avisos entre pestañas debe funcionar el control atómico igualmente.
 quiet.evaluate('checkRevision=()=>{}')
 a.evaluate('closeDay()')
 a.wait_for_function('!pendingSaves')
 old.wait_for_selector('#conflict212[open]')
 old.keyboard.press('Escape')
 assert old.is_visible('#conflict212')
 assert old.evaluate('state.days.length===1 && save()===false')
 with old.expect_download() as dl:
  old.get_by_text('Exportar esta pestaña',exact=True).click()
 assert len(json.loads(dl.value.path().read_text())['days'])==1
 assert quiet.evaluate('!stale && state.days.length===1')
 quiet.evaluate('toggle(5); delete state.badges[1]; toggle(6)')
 quiet.wait_for_selector('#conflict212[open]')
 quiet.wait_for_function('pendingSaves===0')
 assert 'bloqueado' in quiet.locator('#status').text_content()
 with old.expect_navigation(wait_until='domcontentloaded'):
  old.get_by_text('Cargar partida actualizada',exact=True).click()
 old.wait_for_selector('main h1')
 assert old.evaluate('storageReady && !stale && state.days.length===2')
 assert old.evaluate("!fav(5) && !fav(6) && !!state.badges[1]")
 old.evaluate('toggle(7);toggle(8);toggle(9)')
 old.wait_for_function('!pendingSaves')
 a.wait_for_selector('#conflict212[open]')
 old.reload()
 old.wait_for_selector('main h1')
 assert old.evaluate("fav(7) && fav(8) && fav(9) && state.days.length===2 && !!state.badges[1]")
 # La versión protegida anterior también se importa aunque no exista el marcador de 2.1.1.
 old.evaluate('''async()=>{
  const db=await database(),tx=db.transaction('partidas','readwrite'),s=tx.objectStore('partidas')
  const {badges,...data}=state
  s.put({data:JSON.stringify(data),ids:['1']},previous22)
  s.put(badges[1],previous22+'/badge/1')
  s.delete(slot212);s.delete(revisionKey);localStorage.removeItem(key)
  await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=reject})
 }''')
 old.reload()
 old.wait_for_selector('main h1')
 old.wait_for_function('storageReady && !pendingSaves')
 assert old.evaluate('state.days.length===2 && fav(8) && !!state.badges[1] && !!revision')
 assert not errors,errors
 # El reinicio debe ser explícito y conservar las estrellas del usuario.
 old.evaluate("state.fav=ids.slice(0,160);state.watch=[4,7];save()")
 old.wait_for_function('!pendingSaves')
 with old.expect_download() as dl:
  old.evaluate('saveFav23()')
 favorite_file=dl.value.path()
 assert len(json.loads(favorite_file.read_text())['fifa'])==160
 with old.expect_download() as safety:
  old.evaluate('restart23()')
 assert len(json.loads(safety.value.path().read_text())['days'])==2
 assert old.evaluate("state.setup23 && state.fav.length===160 && state.watch.length===2 && state.badges[1] && ids.every(i=>C(i).cash>=teamValue(i)*.15)")
 old.evaluate('go(16);state.fav=[]')
 old.locator('.prefs23 input[type=file]').set_input_files(favorite_file)
 old.wait_for_function('state.fav.length===160 && !pendingSaves')
 old.evaluate('go(18)')
 old.get_by_text('Sortear y comenzar',exact=True).click()
 old.wait_for_selector('#advance23')
 assert old.evaluate("state.tour.groups.every(g=>g.length===40)&&alt23.groups.length===10")
 old.evaluate('miClub24(pairs(0)[1][0],true)')
 target=old.evaluate('pairs(0)[1][0]')
 old.evaluate('go(37)')
 assert 'Pendiente de simulación' in old.locator('main').inner_text()
 old.evaluate('go(0)')
 old.locator('#games23 .book').first.click()
 for step in range(1,4):
  old.wait_for_function('!pendingSaves && !working23')
  old.click('#advance23')
  old.wait_for_function('!pendingSaves && !working23')
  assert old.evaluate('yr().phase')==step
  assert old.evaluate('pro().j')==int(step==3)
  if step==2:
   old.evaluate('go(37)')
   assert 'Simulado provisional' in old.locator('main').inner_text()
   old.evaluate('openClub(%d)'%target)
   assert 'Simulado provisional' in old.locator('main').inner_text()
   old.evaluate('go(0);edit(1)')
   assert old.locator('#mode26').count()==1
   assert old.locator('#side').count()==1
   old.select_option('#mode26','difference')
   old.select_option('#side',str(target))
   hand=old.evaluate('handicap26(pro().v26.original["L-0-1"])')
   old.fill('#n0',str(hand[0]+2));old.fill('#n1',str(hand[1]+1))
   old.click('#form .go')
   assert old.evaluate('pro().v26.manual["L-0-1"].club===%d'%target)
   old.evaluate('go(37)')
   assert 'Manual provisional' in old.locator('main').inner_text()
   old.evaluate('go(0)')
  if step==3:
   old.evaluate('go(37)')
   assert 'Cerrado' in old.locator('main').inner_text()
   old.evaluate('go(0)')

 old.reload()
 old.wait_for_function('storageReady && !pendingSaves')
 assert old.evaluate('yr().phase===3 && pending13.length===1 && pro().j===1')
 old.evaluate('go(0)')
 old.click('#advance23')
 old.wait_for_function('!pendingSaves && !working23')
 assert old.evaluate('yr().day===2 && yr().phase===0')
 old.evaluate('go(26)')
 assert old.evaluate("""()=>{
 const row=document.querySelector('#grid20 tr'),grid=document.getElementById('grid20')
 const pos=()=>Array.from(row.children).slice(0,3).map(el=>el.getBoundingClientRect().left)
 const before=pos();grid.scrollLeft=900
 return row.children[2].textContent.includes('Global')&&row.children[row.children.length-2].textContent.includes('Transferible')&&row.lastChild.textContent.includes('Rescisión')&&pos().every((x,n)=>Math.abs(x-before[n])<2)
 }""")
 old.evaluate('searchRole20("DC")')
 assert old.locator('#chanceFilter20').input_value()=='likely'
 assert old.evaluate("order20.search[0]==='Global' && order20.search[1]===-1")
 old.evaluate('go(41)')
 assert old.locator('main h1').inner_text()=='Buscar intercambios'
 assert old.locator('select[aria-label="Coincidencia de intercambio"] option').count()==4
 # Preparar sólo una cotización, sin mover ni contratar a ningún futbolista.
 pair=old.evaluate("""()=>{
  for(const i of seedOrder.slice(0,30))for(const q of squad(i).filter(p=>!p.moved&&p.sale23!==-1&&p.pos!=='POR')){
   for(const j of seedOrder.slice(0,30))if(j!==i){
    const p=squad(j).find(p=>!p.moved&&p.sale23!==-1&&p.pos===q.pos&&eligible(i,q,p,true)&&eligible(j,p,q,true))
    if(p)return [i,q.k,p.k,q.pos]
   }
  }
  return null
 }""")
 assert pair
 old.evaluate(f'focus20={pair[0]};tradePlayer27={pair[1]};tradeRole27="{pair[3]}";go(41)')
 assert old.locator('select[aria-label="Jugador que ofrezco"]').input_value()==str(pair[1])
 old.locator('select[aria-label="Coincidencia de intercambio"]').select_option('both')
 assert old.locator('select[aria-label="Coincidencia de intercambio"]').input_value()=='both'
 old.evaluate(f'bid20({pair[2]},{pair[1]})')
 assert old.locator('#contractGroup27').is_hidden()
 assert old.locator('#bonusGroup21').is_hidden()
 assert 'Contratos vigentes' in old.locator('#quote21').inner_text()
 quote=old.locator('#quote21').inner_text()
 assert all(text in quote for text in ['Evaluación deportiva estimada','Tu club:','Otro club:','Titularidad','Necesidad','Valor económico','División'])
 assert old.evaluate('Object.values(playerWeights282).reduce((a,b)=>a+b)===100 && Object.values(clubWeights282).reduce((a,b)=>a+b)===100')
 old.locator('#bid').fill(str(old.evaluate(f'P()[{pair[2]}].v-P()[{pair[1]}].v+100000')))
 assert 'Compensación por diferencia de valores' in old.locator('#quote21').inner_text()

 old.locator('#offer21 button').filter(has_text='Cancelar').click()
 old.evaluate('go(40)')
 assert old.locator('main h1').inner_text()=='Rendimiento de clubes'
 assert old.locator('#performance27 tbody tr').count()==651
 assert old.evaluate("document.querySelector('#performance27 thead th:last-child').textContent.includes('% Puntos')")
 old.locator('select[aria-label="Competición"]').select_option('league')
 old.locator('select[aria-label="División"]').select_option('1')
 assert old.locator('#performance27 tbody tr').count()==51
 old.locator('select[aria-label="División"]').select_option('0')
 old.get_by_text('Solo favoritos',exact=True).click()
 assert old.locator('#performance27 tbody tr').count()==160
 old.get_by_text('Mostrar cantidades',exact=True).click()
 old.locator('#performance27 th').filter(has_text='PJ').click()
 assert old.locator('#performance27 th[aria-sort]').inner_text().startswith('PJ')
 old.evaluate('go(39)')
 assert old.locator('main h1').inner_text()=='Premios individuales'
 old.locator('[aria-label="Ámbito de premios"]').select_option('L1')
 assert old.locator('main h2').first.inner_text()=='División 1'
 old.evaluate('go(4)')
 sections=old.locator('main').inner_text()
 assert sections.index('Noticias de competiciones')<sections.index('Noticias de jugadores')
 old.locator('.newsTabs292').get_by_role('button',name='Noticias de jugadores',exact=True).click()
 assert old.locator('select[aria-label="Noticias de jugadores"]').count()==0
 assert old.locator('.newsFilters292').count()==0
 assert old.locator('.playerNews211').count()==1
 old.locator('.newsTabs292').get_by_role('button',name='Selecciones',exact=True).click()
 assert old.get_by_role('heading',name='Rendimiento en la fecha de selecciones').count()==1
 old.locator('.newsTabs292').get_by_role('button',name='Configurar noticias',exact=True).click()
 old.locator('.notice23 summary').click()
 old.locator('.notice23').get_by_text('Ninguno',exact=True).click()
 old.get_by_text('Guardar selección',exact=True).click()
 assert old.evaluate('state.watch.length===0 && state.fav.length===160')
 assert not errors,errors
 old.evaluate('go(36)')
 assert old.locator('.pais24').count()>=55
 old.evaluate('go(37);miClub24(1,true)')
 assert old.evaluate('pro().mis24.includes(1)')
 old.evaluate('go(38)')
 assert old.locator('.fija25 tr').count()==652
 old.evaluate('soloCaja25=true;render()')
 assert old.locator('.fija25 tr').count()==161
 old.evaluate('go(27)')
 assert old.locator('.fija25 th').first.inner_text()=='Jugador'
 old.evaluate('focus20=1;go(30)')
 old.get_by_role('button',name='Refuerzos',exact=True).click()
 assert old.locator('#find20').count()==1
 # Búsqueda combinada y navegación desde la ficha sin perder los filtros.
 old.evaluate('go(29)')
 chooser=old.locator('.pro20 .clubPicker251')
 chooser.locator('input[type=search]').fill('atletico madrid')
 assert chooser.locator('.clubMatches251 button').count()==1
 chooser.locator('.clubMatches251 button').click()
 assert old.evaluate('focus20===6')
 chooser.locator('input[type=checkbox]').check()
 assert chooser.locator('select option').count()==160
 chooser.locator('input[type=checkbox]').uncheck()
 chooser.locator('input[type=search]').fill('zzzzsincoincidencias')
 assert chooser.locator('select').input_value()=='6'
 assert chooser.locator('.clubMatches251 button').count()==0
 chooser.locator('input[type=search]').fill('')
 # El intervalo se verifica por separado de la probabilidad deportiva del nuevo motor.
 old.select_option('#chanceFilter20','')
 values=['18','25','65','75','100000','5000000']
 for n,val in enumerate(values):old.fill(f'#range251-{n//2}-{n%2}',val)
 old.locator('form.filters20').get_by_role('button',name='Buscar',exact=True).click()
 chosen=old.evaluate(r"""()=>{const ks=[...document.querySelectorAll('#grid20 tbody tr td:nth-child(2) button')].map(b=>Number(b.getAttribute('onclick').match(/profile20\((\d+)\)/)[1]))
 if(!ks.length||!ks.every(k=>P()[k].age>=18&&P()[k].age<=25&&P()[k].o>=65&&P()[k].o<=75&&P()[k].v>=100000&&P()[k].v<=5000000))throw Error('Intervalos incorrectos')
 const k=ks.find(k=>P()[k].i>=0);return [k,P()[k].i]}""")
 old.locator(f'#grid20 button[onclick="profile20({chosen[0]})"]').first.click()
 old.locator('dialog .playerClub251').click()
 assert old.evaluate('view===11 && selected===%d'%chosen[1])
 old.get_by_text('← Volver al jugador',exact=True).click()
 assert old.evaluate('view===29 && box.open')
 old.locator('dialog').get_by_text('Cerrar',exact=True).click()
 for n,val in enumerate(values):assert old.locator(f'#range251-{n//2}-{n%2}').input_value()==val
 old.get_by_text('Limpiar filtros',exact=True).click()
 assert old.evaluate("ranges251.every(r=>r.every(v=>v===''))")
 old.evaluate('go(7)')
 old.locator('.clubPicker251').filter(has=old.locator('#dx')).locator('input[type=search]').fill('scunthorpe')
 old.locator('.clubPicker251').filter(has=old.locator('#dx')).locator('.clubMatches251 button').click()
 assert old.evaluate("nameOf(+$('dx').value)==='Scunthorpe United'")
 old.evaluate('leadersTournament20="N";go(31)')
 old.evaluate('go(0);browse23(plan23.findIndex(a=>a.kind==="N"))')
 assert old.locator('#games23 .pais24').count()>=180
 # Disponibilidad según la lista del usuario, combinable con la búsqueda textual.
 filt=old.get_by_role('combobox',name='Disponibilidad en FIFA 19')
 for value in ('both','one','none','all'):
  filt.select_option(value)
  expected=old.evaluate('jornadaLun24[plan23[agendaDay23].d].filter(([x,y])=>matchesFifa24(x,y)).length')
  assert old.locator('#games23 .pais24').count()==2*expected
  assert filt.input_value()==value
 filt.select_option('both')
 old.get_by_role('searchbox',name='Buscar club o rival').fill('Estados Unidos')
 expected=old.evaluate("jornadaLun24[plan23[agendaDay23].d].filter(([x,y])=>matchesFifa24(x,y)&&[x,y].some(i=>paises24[i][2]==='USA')).length")
 assert old.locator('#games23 .pais24').count()==2*expected
 old.get_by_role('searchbox',name='Buscar club o rival').fill('')
 old.evaluate("abrirPais24(paises24.findIndex(p=>p[2]==='USA'))")
 assert 'Disponible en FIFA 19 según tu lista' in old.locator('main .pitch').inner_text()
 old.get_by_text('Partidos de Estados Unidos',exact=True).click()
 old.get_by_role('combobox',name='Disponibilidad en FIFA 19').select_option('none')
 assert 'No hay partidos' in old.locator('#paisMatches24').inner_text()
 old.get_by_role('combobox',name='Disponibilidad en FIFA 19').select_option('one')
 assert old.locator('#paisMatches24 button').count()>0
 old.get_by_role('combobox',name='Disponibilidad en FIFA 19').select_option('all')
 old.evaluate('go(0);browse23(0)')
 old.wait_for_function('!pendingSaves && !working23')
 # Dos clics mientras se guarda equivalen a un solo avance real.
 old.evaluate("""async()=>{window.ticks2721=0;const original=marketTick26;marketTick26=(...args)=>{if(windowOpen())window.ticks2721++;return original(...args)};await Promise.all([advance23(),advance23()])}""")
 assert old.evaluate('ticks2721===1 && yr().day===2 && yr().phase===1')
 prior=old.evaluate('JSON.stringify(pro().offers)')
 old.reload()
 old.wait_for_function('storageReady && !pendingSaves')
 assert old.evaluate('pro().mis24.includes(1) && state.fav.length===160 && lun24().calls.length===1')
 assert old.evaluate('yr().day===2 && yr().phase===1 && JSON.stringify(pro().offers)')==prior
 print('LUF 2.7.0 Fase 2.1 · filtros FIFA, doble clic protegido y negociación preservada al recargar')
 # Fase 2.2: reglamento visible sin tocar la partida; actas antiguas y nuevas.
 old.evaluate('go(6)')
 old.get_by_text('Evaluación individual · Fase 2.2',exact=True).click()
 assert 'Nota inicial 6,6' in old.locator('main').inner_text()
 assert 'máximo conjunto +3,00' in old.locator('main').inner_text()
 assert old.evaluate("""()=>{
  const i=0,k=C(i).ids[0],base=[season(),'L-0-0','Liga',0,1,0,0,null,0,[k,90,6.6,0,0,0,0,0,0].join(',')]
  const current=base.slice();current[9]+=',0,2'
  return sheetDetails(i,base).includes('Intervenciones')&&sheetDetails(i,base).includes('—')&&sheetDetails(i,current).includes('<td>2</td>')
 }""")
 print('LUF 2.7.0 Fase 2.2 · reglamento y actas compatibles')
 assert not errors,errors
 print('LUF 2.4 · Reinicio, 160 favoritos, avance por etapas, guardado, columnas fijas y noticias')
 ctx.close()
 print('LUF 2.2 · Migración, escudos, avisos, conflictos sin notificación, copia y recarga verificados')
 b.close()
