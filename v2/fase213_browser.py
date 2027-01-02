"""Prueba de la actualización prospectiva en un IndexedDB aislado."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'),args=['--no-sandbox'])
    p=b.new_page()
    p.set_default_timeout(45000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('https://**',lambda route:route.abort())
    p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    p.wait_for_function('storageReady && !pendingSaves')
    assert p.title().startswith('LUF 2.10.3')
    # Convert a local test game into the exact previous save shape.
    p.evaluate("""async()=>{state.fav=ids.slice(0,32);enroll23(state.fav)
      delete state.rivals213;refreshRivals()
      while(!journal.includes('F')||!journal.includes('A'))step23()
      await save()}""")
    snapshot=p.evaluate('JSON.stringify([stats,series,fanState,P(),pro().clubs.map(c=>[c.cash,c.ledger,c.recent,c.historic]),state.days,state.tour,yr()])')
    p.reload();p.wait_for_function('storageReady && !pendingSaves && !recoveryNeeded')
    assert p.evaluate('JSON.stringify([stats,series,fanState,P(),pro().clubs.map(c=>[c.cash,c.ledger,c.recent,c.historic]),state.days,state.tour,yr()])')==snapshot
    assert p.evaluate('Object.keys(classicNames).every(k=>level(...k.split("-").map(Number),state.days.length)===3)')
    assert p.evaluate('(async()=>!!(await readLarge()).rivals213)()')
    p.evaluate('go(7)')
    assert p.get_by_text('Rivalidades activadas automáticamente',exact=True).is_visible()
    assert p.locator('table').get_by_text('Histórica · ±6',exact=True).count()>=102
    p.evaluate("""()=>{const [x,y]=group(13),d=dates.findIndex(v=>v.c===0)
      pro().stadiums[teams[x][3]]=6000;const q=gateFor(x,y,'K',d,ticketRates.map((_,i)=>rank(i+1)))
      if(q.cap!==15000||q.price!==25||q.rate!==.2)throw Error('alquiler')
      payMatch(x,0,y,'K',d,pro().j,valueSnapshot(),q);focus20=x;go(28)}""")
    assert p.get_by_text('Alquiler de estadio',exact=True).count()>0
    assert p.get_by_text('Cómo se liquidan los partidos',exact=True).is_visible()
    assert not errors, errors
    print('OK · Chromium: actualización automática, conservación de datos, historial, rivalidades y alquiler visible')
    b.close()
