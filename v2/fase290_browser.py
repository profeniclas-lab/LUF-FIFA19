"""Fase 1: presentación y navegación; ninguna acción deportiva ni reinicio."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':850})
    page.set_default_timeout(30000)
    errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.route('https://**',lambda route:route.abort())
    page.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    page.wait_for_function('storageReady && !pendingSaves')
    page.evaluate("""async()=>{
      state.fav=ids.slice(0,32);enroll23(state.fav);
      const [a,b]=games23('L',0)[0];
      pro().mis24=[a,b,650].filter((i,n,all)=>all.indexOf(i)===n);
      C(a).cash=1234567;C(b).cash=-12345;
      state.badges??={};state.badges[a]='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=';
      focus20=a;await save();go(30);
      window.fixture29={a,b,mine:pro().mis24.slice(),fav:state.fav.slice(),badge:state.badges[a],day:yr().day,phase:yr().phase,cash:C(a).cash};
    }""")
    f=page.evaluate('window.fixture29')
    a,b=f['a'],f['b']
    page.wait_for_function('!pendingSaves')
    initial=page.evaluate('JSON.stringify(state)')
    assert page.title().startswith('LUF 2.10.3')
    market=page.locator('.marketNotice29 button')
    assert 'Mercado abierto' in market.inner_text()
    assert market.evaluate("e=>getComputedStyle(e).borderTopWidth==='0px'&&getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)'")
    assert market.evaluate("e=>Math.abs((e.getBoundingClientRect().left+e.getBoundingClientRect().right)/2-(e.parentElement.getBoundingClientRect().left+e.parentElement.getBoundingClientRect().right)/2)<2")
    assert page.locator('.clubTabs29 button[aria-current=page]').inner_text()=='Dirección'
    assert page.locator('.clubHeader29 .badge img').evaluate("e=>getComputedStyle(e).backgroundColor==='rgba(0, 0, 0, 0)'&&getComputedStyle(e).borderRadius==='0px'")
    assert page.locator('.directionTabs29 button').count()==5
    def cover():
        return page.evaluate("""()=>{
          const row=document.querySelector('.tradeRoles284'),items=[...row.children],ys=items.map(e=>e.getBoundingClientRect().top);
          return {count:items.length,roles:items.map(e=>e.dataset.role),same:ys.every(y=>Math.abs(y-ys[0])<1),
           fits:row.scrollWidth<=row.clientWidth+1,scroll:row.scrollWidth>row.clientWidth,
           overflow:document.documentElement.scrollWidth>innerWidth};
        }""")
    expected=page.evaluate('[...new Set(positions)]')
    c=cover()
    assert c['roles']==expected and c['same'] and c['fits'] and not c['overflow'],c
    page.locator('.tradeRole284').first.click()
    assert page.locator('#coverageDetail29').get_attribute('open') is not None
    assert page.locator('#coverageDetail29 table tr[data-position]').count()==len(expected)
    for title,marker in [('Negociaciones','Propuestas recibidas'),('Refuerzos','Buscar refuerzos'),('Administración','Rotación y administración'),('Historial','Movimientos de la temporada')]:
        page.locator('.directionTabs29').get_by_role('button',name=title,exact=True).click()
        assert marker in page.locator('.directionPanel29').inner_text()
    page.locator('.directionTabs29').get_by_role('button',name='Resumen',exact=True).click()
    page.locator('.directionPanel29').get_by_role('button',name='Buscar intercambios',exact=True).click()
    assert page.evaluate('view===41 && focus20===window.fixture29.a')
    assert cover()['same']
    page.get_by_role('button',name='Volver a Dirección del club').click()
    page.locator('.clubTabs29').get_by_role('button',name='Plantel',exact=True).click()
    assert page.evaluate('view===26 && focus20===window.fixture29.a')
    page.locator('.clubTabs29').get_by_role('button',name='Finanzas',exact=True).click()
    assert page.evaluate('view===28 && focus20===window.fixture29.a')
    page.locator('.clubTabs29').get_by_role('button',name='Ficha del club').click()
    assert page.evaluate('view===11 && selected===window.fixture29.a')
    page.evaluate('go(37)')
    assert page.locator('.mineCard29').count()==len(f['mine'])
    assert page.locator(f'.mineCard29[data-mine="{a}"] .matchTeams29 .badge').count()>=2
    assert 'Pendiente de simulación' in page.locator(f'.mineCard29[data-mine="{a}"]').inner_text()
    page.get_by_role('combobox',name='Orden de Mis clubes').select_option('balance')
    expected_ids=page.evaluate('pro().mis24.slice().sort((a,b)=>C(b).cash-C(a).cash||nameOf(a).localeCompare(nameOf(b),"es")).join()')
    assert page.locator('.mineCard29').evaluate_all('els=>els.map(e=>e.dataset.mine).join()')==expected_ids
    page.get_by_role('button',name='Tabla',exact=True).click()
    assert page.locator('.mineTable29 tr[data-mine]').count()==len(f['mine'])
    assert page.locator('.mineTable29 tr[data-mine]').evaluate_all('els=>els.map(e=>e.dataset.mine).join()')==expected_ids
    page.get_by_role('button',name='Tarjetas',exact=True).click()
    page.locator('.mineCard29 .mineDetails29 summary').first.click()
    assert page.locator('.mineCard29 .mineDetails29[open]').count()==1
    page.evaluate('go(18)')
    assert page.locator('.homeDates29 button').count()==6
    assert page.locator('.homeAlerts29 article').count()<=5
    assert page.locator('.homeResults29 article').count()<=10
    page.get_by_role('button',name='Ver todas las noticias de resultados').click()
    assert page.evaluate('view===4')
    # No changed match scores, standings, roster, preferences, market, or persist schema after UI navigation.
    assert page.evaluate('JSON.stringify(state)')==initial
    page.evaluate('go(18)')
    group=page.locator('#nav .navGroup[aria-label="Dirección deportiva"]')
    group.locator('.navToggle29').click()
    assert group.locator('.navItems29').is_hidden()
    group.locator('.navToggle29').click()
    assert group.locator('.navItems29').is_visible()
    assert page.locator('#backupLink button').is_visible()
    # Mobile: horizontal scrolling is confined to the row, never the document.
    page.set_viewport_size({'width':390,'height':844})
    assert page.locator('#nav [data-page]:visible').count()==4
    page.locator('#menuButton').click()
    assert page.locator('#backupLink button').is_visible()
    page.keyboard.press('Escape')
    page.evaluate('focus20=window.fixture29.a;go(30)')
    c=cover()
    assert c['same'] and c['scroll'] and not c['overflow'],c
    page.evaluate('go(37)')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.evaluate('go(0)')
    assert page.locator('#games23 table .badge').count()>=2
    # Market state presentation uses the existing engine, without writing fixture mutations.
    page.evaluate('pro().j=33;go(30)')
    assert 'Última jornada' in page.locator('.marketNotice29 .last29').inner_text()
    page.evaluate('pro().j=34;render()')
    assert 'Mercado cerrado' in page.locator('.marketNotice29 .closed29').inner_text()
    # Reload persisted fixture: no reset or migration triggered by interface views.
    page.reload();page.wait_for_function('storageReady && !pendingSaves')
    assert page.evaluate('JSON.stringify(state)')==initial
    # Independent sporting fixture: summaries must truncate only the presentation,
    # never the underlying result history or the full news page.
    page.evaluate('step23();step23();step23();go(18)')
    assert page.locator('.homeResults29 article').count()==10
    page.get_by_role('button',name='Ver todas las noticias de resultados').click()
    assert page.evaluate("Math.min(100,log13.filter(e=>watching(e.x)||watching(e.y)).length)")>10
    assert page.evaluate("newsUI().match(/<article>/g).length")>10
    assert not errors,errors
    print('OK · LUF 2.9.0 F1: aviso de mercado, navegación, coberturas en línea, Mis clubes, noticias resumidas, móvil y guardado íntegro',flush=True)
    browser.close()
