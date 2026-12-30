"""UI and save restoration for the two new financial systems."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':850})
    page.set_default_timeout(30000);errors=[]
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.on('dialog',lambda d:d.accept())
    page.route('https://**',lambda route:route.abort())
    page.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    page.wait_for_function('storageReady && !pendingSaves')
    fixture=page.evaluate("""async()=>{
     state.fav=ids.slice(0,32);enroll23(state.fav);state.badges??={};state.colors??={};
     const i=ids.find(i=>squad(i).some(p=>p.age<=35&&covered210(squad(i).filter(q=>q!==p))));
     pro().mis24=[i];focus20=i; C(i).auto=false;C(i).cash=100000000;
     for(const p of squad(i)){p.years=3;p.next22=season()+1;p.window22=0;p.joinLeague210=-10}
     await save();go(28);
     return {i,cash:C(i).cash,fav:state.fav.slice()}
    }""")
    assert page.get_by_role('heading',name='Ampliación patrocinada').count()==1
    assert page.get_by_role('heading',name='Crédito con garantía deportiva').count()==1
    assert page.locator('select[aria-label="Jugador en garantía"] option:enabled').count()>1
    page.locator('select[aria-label="Plazo del crédito"]').select_option('10')
    page.locator('#creditAmount210').fill('1000')
    assert '1.030' in page.locator('#creditPreview210').inner_text() or '1,030' in page.locator('#creditPreview210').inner_text()
    page.get_by_role('button',name='Solicitar crédito',exact=True).click()
    page.wait_for_function('!pendingSaves')
    assert page.evaluate('openCredits210(focus20).length===1')
    assert page.evaluate('C(focus20).cash')==fixture['cash']+1000
    snapshot=page.evaluate('JSON.stringify(state)')
    page.reload();page.wait_for_function('storageReady && !pendingSaves')
    import json
    assert json.loads(page.evaluate('JSON.stringify(state)'))==json.loads(snapshot)
    page.evaluate(f'focus20={fixture["i"]};go(28)')
    assert page.get_by_text('Subastas bancarias · 0 jugadores').count()==1
    assert page.evaluate('pledged210(P()[openCredits210(focus20)[0].k])')
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    print('OK · LUF 2.10: finanzas, solicitud real, presupuesto, garantía, guardado y móvil',flush=True)
    browser.close()
