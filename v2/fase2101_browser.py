"""News and real international records; no reset or data changes on viewing."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':850})
    page.set_default_timeout(30000);errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.route('https://**',lambda route:route.abort())
    page.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    page.wait_for_function('storageReady && !pendingSaves')
    fixture=page.evaluate("""async()=>{
      state.fav=ids.slice(0,32);enroll23(state.fav);state.badges??={};
      const k=lun24().calls.at(-1).flat().find(k=>P()[k].i>=0);
      const i=P()[k].i;state.badges[i]='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=';pro().mis24=[i];state.fav=[...new Set([...state.fav,i])];
      delete lun24().news211;
      recordNationNews211('call',0,currentCalls211());
      while(!lun24().rounds.length)step23();
      headline26(P()[k],'Contratos','Contrato de prueba',100)
      headline26(P()[k],'Lesiones','Lesión de prueba',100)
      await save();go(37);
      return {i,k,n:lun24().pais[k],calls:currentCalls211().length,performances:lun24().news211.find(e=>e.kind==='match').rows.length}
    }""")
    page.wait_for_function('!pendingSaves')
    saved=json.loads(page.evaluate('JSON.stringify(state)'))
    assert fixture['calls']>0 and fixture['performances']>0
    assert page.locator('.mineCallups211 table tr').count()==fixture['calls']+1
    flag=page.locator('.mineCallups211 img[src*="api.fifa.com/api/v3/picture/flags-sq-2/"]').first.get_attribute('src')
    assert flag
    page.locator('.mineCallups211 .playerNewsLink211').first.click()
    assert page.locator('dialog[open]').count()==1
    assert page.locator('dialog .nationLabel211').count()==2
    assert page.locator('dialog .nationLabel211 img').first.get_attribute('src').startswith('https://api.fifa.com/api/v3/picture/flags-sq-2/')
    page.locator('dialog').get_by_role('button',name='Cerrar',exact=True).click()
    page.evaluate('go(4,"nations")')
    assert page.get_by_role('heading',name='Jugadores de Mis clubes convocados').count()==1
    assert page.get_by_role('heading',name='Rendimiento en la fecha de selecciones').count()==1
    assert page.locator('.nationNews211 table').count()==2
    assert page.locator('.nationNews211 table').last.locator('tr').count()==fixture['performances']+1
    if page.locator('.nationNews211 .newsScore211').count():
        page.locator('.nationNews211 .newsScore211').first.click()
        assert page.locator('dialog[open] table').count()==2
        page.locator('dialog').get_by_role('button',name='Cerrar',exact=True).click()
    page.locator('.newsTabs292').get_by_role('button',name='Noticias de jugadores').click()
    assert page.locator('.newsFilters292').count()==0
    assert page.locator('.playerStory211').count()>0
    name=page.locator('.playerStory211 .playerNewsLink211').first
    assert name.evaluate("e=>getComputedStyle(e).borderTopWidth==='0px' && getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)'")
    page.locator('.newsTabs292').get_by_role('button',name='Resultados seguidos').click()
    score=page.locator('.resultNews292 .newsScore211').first
    assert score.is_visible();score.click()
    assert page.locator('dialog[open] .actaTitle211 .badge').count()==2
    assert page.locator('dialog details[open] table').count()==2
    page.locator('dialog').get_by_role('button',name='Cerrar',exact=True).click()
    page.evaluate(f'focus20={fixture["i"]};go(26)')
    assert page.locator('.clubCallups211').count()==1
    assert page.get_by_role('combobox',name='Filtrar plantel por estado').locator('option').count()==5
    page.evaluate('go(31)')
    assert page.get_by_label('Estadísticas de Mis clubes',exact=True).count()==1
    page.get_by_label('Estadísticas de Mis clubes',exact=True).check()
    page.locator('#competition20').select_option('N')
    page.evaluate('go(37)')
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.evaluate('go(4,"nations")')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    assert json.loads(page.evaluate('JSON.stringify(state)'))==saved
    page.reload();page.wait_for_function('storageReady && !pendingSaves')
    assert json.loads(page.evaluate('JSON.stringify(state)'))==saved
    print('OK · LUF 2.10.1: banderas, Mis clubes, perfil, noticia, acta, filtros, móvil y recarga',flush=True)
    browser.close()
