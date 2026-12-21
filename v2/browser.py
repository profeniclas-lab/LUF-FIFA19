from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 p=b.new_page()
 errors=[]
 p.on('pageerror',lambda e:(print(e),errors.append(str(e))))
 p.on('dialog',lambda d:d.accept())
 p.route('https://**',lambda route:route.abort())
 p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 p.wait_for_selector('main h1')
 assert p.evaluate('P().length===25508 && ids.length===651')
 p.evaluate('state.fav=[1,2];go(26);go(27);go(28);go(29);go(30);go(0);edit(0)')
 p.fill('#n0','2');p.fill('#n1','1')
 p.click('.match20 > summary')
 p.locator('.match20 details summary').first.click()
 p.click('#add0')
 p.click('#form .go')
 assert p.evaluate('state.scores[0][0]===2')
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
 assert not errors,errors
 print('LUF 2.0 · Ficha FIFA, navegación y restauración verificadas')
 b.close()
