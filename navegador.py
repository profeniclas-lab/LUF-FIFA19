from playwright.sync_api import sync_playwright
from pathlib import Path
from shutil import which
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'),args=['--no-sandbox'])
 p=b.new_page();p.set_default_timeout(6000);errors=[]
 p.on('pageerror',lambda e:(print(e),errors.append(str(e))))
 p.on('dialog',lambda d:d.accept())
 p.route('https://fifastatic.fifaindex.com/**',lambda route:route.abort())
 import base64
 small=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=')
 p.route('https://i.postimg.cc/**',lambda route:route.fulfill(status=200,content_type='image/png',body=small))
 p.goto(Path(__file__).with_name('v1').joinpath('index.html').resolve().as_uri())
 assert p.evaluate("""()=>{
 const keys=[...document.querySelectorAll('aside [data-page]')].map(b=>+b.dataset.page)
 return keys.length===25 && new Set(keys).size===25 && pages.every((s,i)=>!s||keys.includes(i))
 }""")
 p.set_viewport_size({'width':1280,'height':720})
 p.click('#nav [data-page="6"]')
 assert p.evaluate("""()=>{
 const nav=document.getElementById('nav'), pos=nav.scrollTop
 render()
 return view===6 && pos>0 && nav.scrollTop===pos && document.querySelector('#backupLink button').getBoundingClientRect().bottom<=innerHeight
 }""")
 p.click('#backupLink button')
 assert p.evaluate('view===16')
 p.set_viewport_size({'width':390,'height':844})
 assert p.locator('#nav button:visible').count()==4
 p.click('#menuButton')
 assert p.locator('#nav button:visible').count()==24
 p.click('#nav [data-page="25"]')
 assert p.evaluate("view===25 && document.querySelector('#menuButton').getAttribute('aria-expanded')==='false'")
 p.click('#menuButton');p.keyboard.press('Escape')
 assert p.locator('#nav button:visible').count()==4
 p.click('#nav [data-page="18"]')
 p.set_viewport_size({'width':1280,'height':800})
 p.click('.pitch .go')
 p.locator('.star').first.click()
 p.locator('table .book').first.click()
 p.reload()
 p.click('.pitch .go')
 assert p.evaluate('currentBookings()===1')
 assert p.locator('#pendingCount').inner_text()=='1'
 p.click('header button')
 assert p.evaluate('!state.scores[0]')
 p.evaluate('go(23)')
 assert 'Reservado' in p.locator('main').inner_text()
 p.evaluate("go(0)")
 p.locator('.edit').first.click()
 p.fill('#n0','4');p.fill('#n1','0');p.click('#form .go')
 p.evaluate("go(1)")
 assert 'Provisional' in p.locator('main').inner_text()
 p.click('#provisional')
 assert 'Oficial' in p.locator('main').inner_text()
 p.evaluate('go(0)')
 p.click('header button');p.click('header .go')
 p.reload()
 assert p.evaluate('state.days[0][0].join()')=='4,0,1,'
 p.evaluate('go(1)')
 p.set_viewport_size({'width':390,'height':844})
 assert p.evaluate("""()=>{
 const el=document.querySelector('.pin section'),cells=[...el.querySelectorAll('tr:nth-child(2) td')].slice(0,4)
 const xs=()=>cells.map(td=>td.getBoundingClientRect().left)
 const before=xs();el.scrollLeft=260
 return el.scrollLeft>90&&xs().every((v,i)=>i===3?v<before[i]-80:Math.abs(v-before[i])<2)
 }""")
 p.evaluate('go(4)')
 assert p.locator('#newsDiv').count()==1
 p.select_option('#newsDiv','3')
 assert 'División 3 · Jornada 1' in p.locator('main').inner_text()
 p.set_viewport_size({'width':1280,'height':800})
 p.evaluate('go(2)');p.fill('#find','Barcelona');assert p.locator('td.left').count()>=1
 p.locator('td.left .club').first.click()
 assert p.locator('.duo svg').count()==2
 p.locator('.hero button').last.click()
 p.evaluate("go(9)")
 assert p.locator('.hero').count()==5
 p.set_viewport_size({'width':390,'height':844})
 assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
 p.locator('.hero .go').first.click()
 p.select_option('#side',index=1)
 p.fill('#n0','3');p.fill('#n1','1');p.click('#form .go')
 p.reload()
 p.click('.pitch .go')
 p.click('header .go')
 p.evaluate('go(10)')
 assert '1 con equipo elegido' in p.locator('main').inner_text()
 assert p.evaluate("personal().length===2&&personal()[0][0]===-1&&personal()[1][0]>=0&&personal()[1][1]===3&&personal()[1][2]===1")
 p.evaluate("state.days.pop();state.steps.pop();state.scores={};restore(state);go(0)")
 print(p.evaluate(''' ()=>{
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
 }'''))
 p.evaluate("backup=()=>{};startSeason();go(15)")
 assert p.locator('main tbody tr').count()>=3
 p.evaluate("go(13)")
 assert p.locator('main table').first.locator('tr').count()==14
 p.evaluate("go(12);mode=1;render()")
 assert p.locator('main .club').count()==50
 p.evaluate("go(14)")
 assert '32.600' in p.locator('main').inner_text() or '32600' in p.locator('main').inner_text()
 p.evaluate("""()=>{
 window.google={accounts:{oauth2:{initTokenClient:cfg=>{
 if(cfg.client_id!==driveClient||!cfg.scope.endsWith('/drive.file')||cfg.include_granted_scopes)throw Error('OAuth')
 return {requestAccessToken:()=>cfg.callback({access_token:'simulado',expires_in:3600})}
 }}}}
 go(16)
 }""")
 p.click('#connectGoogle')
 p.evaluate("""async()=>{
   let orig=window.fetch,folder,meta,body,created=0,prior=JSON.stringify(state)
   try{
     window.fetch=async(url,opt)=>{
       if(!opt.headers.Authorization.includes('simulado'))throw Error('Auth')
       const response=x=>({ok:true,json:async()=>x})
       if(opt.method==='POST'&&url.startsWith(driveAPI)){
        folder={...JSON.parse(opt.body),id:'folder'};created++
        return response(folder)
       }
       if(opt.method==='POST'){
        meta={...JSON.parse(opt.body),id:'test'}
        return {ok:true,headers:{get:()=> 'https://www.googleapis.com/upload/drive/v3/files?upload_id=prueba'}}
       }
       if(opt.method==='PUT'){body=await opt.body.text();return response(meta)}
       if(url.includes('alt=media'))return response(JSON.parse(body))
       if(url.includes('/test?'))return response(meta)
       if(new URL(url).searchParams.get('q').includes('lufFolder'))return response({files:folder?[folder]:[]})
       return response({files:[meta,{...meta,id:'study',appProperties:{estudo:'1'}},{...meta,id:'other',parents:['outside']}]})
     }
     await runDrive(uploadDrive);await runDrive(uploadDrive)
     if(created!==1||folder.name!==driveFolder||meta.parents[0]!=='folder'||body!==prior)throw Error('Upload')
     await runDrive(listDrive)
     if(driveFiles.length!==1||driveFiles[0].id!=='test')throw Error('Filtro')
     state.fav=[]
     await runDrive(()=>recoverDrive(driveFiles[0]))
     if(JSON.stringify(state)!==prior||view!==18)throw Error('Recuperación')
     go(16);await runDrive(listDrive)
     body='{}'
     await runDrive(()=>recoverDrive(driveFiles[0]))
     if(JSON.stringify(state)!==prior||view!==16)throw Error('Rechazo')
     large=true;await save()
     if(localStorage.getItem(key)!=='LUF-DB'||JSON.stringify(localStorage).includes('simulado'))throw Error('IndexedDB')
   }finally{window.fetch=orig}
 }""")
 assert p.locator('#driveList button').count()==1
 p.get_by_role('button',name='Desconectar',exact=True).click()
 assert p.evaluate('!driveToken && !driveFiles.length')
 p.reload()
 p.wait_for_selector('.pitch .go')
 assert p.evaluate("season()===2&&state.history[0].games.length===112")
 p.evaluate("openClub(0)")
 p.locator('details summary').click()
 import base64
 p.locator('details input').set_input_files({'name':'crest.png','mimeType':'image/png','buffer':base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=')})
 p.wait_for_function("state.badges?.[0]?.startsWith('data:image/png')")
 p.wait_for_function('pendingSaves===0')
 # Volver a la lista en pleno desplazamiento y marcar cien clubes consecutivos.
 p.set_viewport_size({'width':1280,'height':800})
 p.evaluate("go(2)")
 p.evaluate("""()=>{
 const s=document.querySelector('main section');s.scrollTop=5000
 const y=s.scrollTop,tab=s.querySelectorAll('.star')
 if(y<=0)throw Error('Falta desplazamiento')
 for(let i=100;i<200;i++)tab[i].click()
 if(document.querySelector('main section')!==s||s.scrollTop!==y||!tab[150].classList.contains('on'))throw Error('Salto de lista')
 }""")
 p.wait_for_function('pendingSaves===0',timeout=30000)
 p.get_by_role('button',name='Mis favoritos',exact=True).click()
 assert p.locator('.favRow[data-id]').count()==101
 p.locator('.favRow .club').first.click()
 assert 'País ·' in p.locator('.hero').inner_text()
 first=p.evaluate('selected')
 p.keyboard.press('ArrowRight')
 assert p.evaluate('fav(selected)') and p.evaluate('selected')!=first
 p.keyboard.press('ArrowLeft')
 assert p.evaluate('selected')==first
 p.keyboard.press('ArrowDown')
 assert p.evaluate('selected')!=first
 p.keyboard.press('ArrowUp')
 assert p.evaluate('selected')==first
 p.evaluate('go(20)')
 p.fill('#favSearch','zzzzzzzzzz')
 assert p.locator('#favEmpty').is_visible()
 p.fill('#favSearch','')
 p.set_viewport_size({'width':390,'height':844})
 assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && centerRows.scrollWidth<=centerRows.clientWidth+1")
 p.locator('.favRow .rival .book').first.click()
 assert p.evaluate('view===19 && calClub>=0')
 assert p.locator('table .edit').count()==1
 p.set_viewport_size({'width':1280,'height':800})
 p.evaluate("go(18)")
 p.evaluate("go(19)")
 assert p.locator('#teamPick option').count()==102
 p.select_option('#dayPick','1')
 p.locator('table .book').first.click()
 p.wait_for_function('pendingSaves===0')
 assert p.evaluate('state.bookings.length===1')
 p.get_by_role('button',name='Escudos',exact=True).click()
 assert p.locator('.badgeRow').count()==651
 p.get_by_role('button',name='Ver galería').click()
 assert p.locator('#albumRows.gallery').count()==1
 p.fill('#albumSearch','1687')
 assert p.locator('.badgeRow').count()==1
 assert p.locator('.badgeRow img').get_attribute('src')=='https://i.postimg.cc/KY9SvMTw/1687.png'
 p.fill('#albumSearch','barcelona')
 assert p.locator('#badgeRow0').count()==1
 p.fill('#albumSearch','')
 p.get_by_role('button',name='Ver lista').click()
 p.click('#favOnly')
 assert p.locator('.badgeRow').count()==101
 p.click('#favOnly')
 p.evaluate("""()=>{
 let el=document.getElementById('albumRows'),row=el.children[180];el.scrollTop=row.offsetTop-el.firstElementChild.offsetTop
 window.oldTop=el.scrollTop;window.target=+row.id.slice(8)
 row.querySelector('.star').click()
 if(el.scrollTop!==oldTop||!oldTop)throw Error('Scroll de escudos')
 }""")
 import struct,zlib,random
 def chunk(kind,data):
  return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data))
 gen=random.Random(19)
 raw=b''.join(b'\0'+gen.randbytes(512*4) for _ in range(512))
 png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',512,512,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b'')
 assert 120000<len(png)<2097152
 target=p.evaluate('window.target')
 p.locator('#badgeRow%d input'%target).set_input_files({'name':'987654.png','mimeType':'image/png','buffer':png})
 p.wait_for_function("state.badges?.[window.target] && pendingSaves===0")
 assert p.evaluate("document.getElementById('albumRows').scrollTop===window.oldTop")
 assert p.evaluate("state.badges[window.target].split(',')[1]")==base64.b64encode(png).decode()
 p.reload();p.wait_for_selector('.pitch .go')
 assert p.evaluate("state.fav.length")>=100
 p.evaluate("go(17)")
 p.select_option('#albumFilter','custom')
 assert p.locator('.badgeRow').count()==2
 p.locator('#badgeRow%d .zoom'%target).click()
 p.wait_for_function("document.querySelector('.preview img')?.naturalWidth===512")
 assert p.evaluate("document.querySelector('.preview img').naturalHeight===512")
 p.click('.preview button')
 p.evaluate('restore(JSON.parse(JSON.stringify(state)));go(17)')
 p.locator('#badgeRow%d .removeBadge'%target).click()
 p.wait_for_function('pendingSaves===0')
 p.reload();p.wait_for_selector('.pitch .go')
 assert p.evaluate('Object.keys(state.badges).length===1 && !!state.badges[0]')
 print('OK · scroll de Clubes y Escudos, favoritos, PNG 512x512, persistencia y reemplazo')
 p.evaluate("go(17)")
 p.fill('#albumSearch','1708')
 assert p.locator('#badgeRow0 img').get_attribute('src').startswith('blob:')
 p.locator('#nav').get_by_role('button',name='Campeonato de Favoritos',exact=True).click()
 p.click('#startTF')
 assert p.evaluate('state.tour.groups.flat().length===state.fav.length')
 p.locator('.tfScore').first.click()
 p.fill('#n0','2');p.fill('#n1','1');p.click('#form .go')
 p.click('#simTF')
 assert p.evaluate("state.tour.scores[0].join()==='2,1,1,'")
 p.click('#closeTF')
 p.wait_for_function('pendingSaves===0')
 p.reload();p.wait_for_selector('.pitch .go')
 p.evaluate('go(21)')
 assert p.evaluate('state.tour.days.length===1 && state.tour.days[0][1][0][2]===1')
 p.select_option('#tfRound','0')
 assert p.locator('.tfScore').count()==0
 print('Favoritos · inscripción, resultado manual, simulación y recarga OK')
 p.evaluate('go(21);tfRound=-1;render()')
 p.locator('table .book').first.click()
 p.click('#closeTF')
 p.evaluate('go(23)')
 p.get_by_role('button',name='Jugar',exact=True).first.click()
 p.fill('#n0','3');p.fill('#n1','0');p.click('#form .go')
 assert p.evaluate('pending13.length===0')
 p.evaluate('go(24);go(25);go(4)')
 assert 'Favoritos' in p.locator('main').inner_text()
 assert not errors,errors
 print('OK')
 b.close()

# Prueba independiente de la nueva versión en la rama de validación.
import subprocess, sys
subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "browser.py")], check=True)
subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "auditoria_browser.py")], check=True)

subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "fase281_browser.py")], check=True)

subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "fase284_browser.py")], check=True)

subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "fase290_browser.py")], check=True)

subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "fase2902_browser.py")], check=True)

subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "fifa_sync29_browser.py")], check=True)

subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "fase210_browser.py")], check=True)

subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "fase2101_browser.py")], check=True)

subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "migration212_browser.py")], check=True)
subprocess.run([sys.executable, str(Path(__file__).with_name("v2") / "fase213_browser.py")], check=True)
