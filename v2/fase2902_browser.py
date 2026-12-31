"""Phase 2: match news must be sourced from saved sheets; UI must not change state."""
from pathlib import Path
import json
from shutil import which
from playwright.sync_api import sync_playwright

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
      state.fav=ids.slice(0,40);enroll23(state.fav);
      const [a,b]=games23('L',0)[0];
      pro().mis24=[a,b];state.fav=[...new Set([...state.fav,a,b])];
      state.badges??={};state.badges[a]='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=';
      focus20=a;await save();step23();step23();step23();await save();
      window.fixture292={a,b};
      go(4)
    }""")
    page.wait_for_function('!pendingSaves')
    initial=page.evaluate('JSON.stringify(state)')
    assert page.locator('.newsTabs292 button').all_inner_texts()==[
        'Noticias de competiciones','Resultados seguidos','Noticias de jugadores','Selecciones','Mercado y movimientos','Configurar noticias']
    assert page.locator('.newsTabs292 [aria-current=page]').inner_text()=='Noticias de competiciones'
    assert page.locator('#newsDay').count()==1
    data=page.evaluate("""()=>{
      const {a,b}=fixture292;
      const e=log13.find(x=>x.type==='league'&&x.x===a&&x.y===b);
      if(!e)return null;
      window.match292=e;
      const key='L-'+e.date+'-'+e.k;
      const sheets=[a,b].map(i=>[...C(i).recent,...C(i).historic].find(s=>s[1]===key));
      const rows=sheets.flatMap(s=>s[9].split('|').map(l=>l.split(',').map(Number)).filter(r=>r[1]>0));
      const highest=Math.max(...rows.map(r=>r[2]));
      return {count:newsMatchData292(e).rows.length,sheetcount:newsMatchData292(e).sheets.filter(Boolean).length,highest,expected:rows.filter(r=>r[2]===highest).map(r=>playerName(r[0])),notes:rows.length,score:e.r.slice(0,2)};
    }""")
    assert data and data['sheetcount']==2 and data['count']==data['notes'] and data['count']>=22,data
    def tab(name): page.locator('.newsTabs292').get_by_role('button',name=name,exact=True).click()
    tab('Resultados seguidos')
    assert page.locator('.resultNews292 .newsMatch292').count()>0
    report=page.evaluate("""()=>{
      const h=document.createElement('div');h.innerHTML=newsMatchDetails292(match292);
      return {text:h.textContent,best:h.querySelector('.newsMatch292 strong').textContent,actas:h.querySelectorAll('.newsActas292>details').length,crests:h.querySelectorAll('.sheetSide292 .badge').length}
    }""")
    assert any(n in report['text'] for n in data['expected']),report
    assert report['best']==page.evaluate(f'ovr({data["highest"]})'),report
    assert report['actas']==2 and report['crests']==4,report
    assert page.locator('.resultNews292 article .badge').count()>=2
    details=page.locator('.newsActas292').first
    details.locator(':scope > summary').click()
    details.locator(':scope > details > summary').first.click()
    assert details.locator('table').first.is_visible()
    # Wrong date, opponent, result and missing historical sheet cannot create news.
    missing=page.evaluate("""()=>{
      const e=match292,c=C(e.y),old=[c.recent,c.historic];
      const wrong=[{...e,date:e.date+1},{...e,k:e.k+10000},{...e,r:[e.r[0]+1,...e.r.slice(1)]}]
         .every(x=>newsMatchDetails292(x)==='');
      c.recent=[];c.historic=[];
      const partial=newsMatchDetails292(e);
      [c.recent,c.historic]=old;
      const x=C(e.x),a=[x.recent,x.historic];x.recent=[];x.historic=[];c.recent=[];c.historic=[];
      const none=newsMatchDetails292(e)==='';
      [x.recent,x.historic]=a;[c.recent,c.historic]=old;
      return {wrong,none,partial:partial.includes('Mejor nota disponible')&&partial.includes('Acta disponible de')};
    }""")
    assert all(missing.values()),missing
    tab('Noticias de jugadores')
    assert page.locator('.newsFilters292').count()==0
    tab('Mercado y movimientos')
    assert page.get_by_role('button',name='Ir a la central de mercado').is_visible()
    tab('Configurar noticias')
    assert page.locator('#newsCount23').count()==1
    page.evaluate('go(18)')
    assert page.locator('.homeResults29 article').count()==10
    assert page.locator('.homeResults29 .newsActas292').count()==0
    page.get_by_role('button',name='Ver todas las noticias de resultados').click()
    assert page.locator('.newsTabs292 [aria-current=page]').inner_text()=='Resultados seguidos'
    page.evaluate('focus20=fixture292.a;go(26)')
    assert page.locator('.squadPitch292 .pitchPlayer292').count()==11
    total=page.evaluate('squad(fixture292.a).length')
    assert page.locator('#grid20 tbody tr').count()==total
    page.get_by_role('combobox',name='Filtrar plantel por posición').select_option('POR')
    expected=page.evaluate("squad(fixture292.a).filter(p=>natural(p,'POR')).length")
    assert page.locator('#grid20 tbody tr').count()==expected
    page.get_by_role('button',name='Limpiar filtros').click()
    name=page.evaluate('String(fichas[squad(fixture292.a)[0].k][0])')
    page.get_by_role('searchbox',name='Filtrar plantel por nombre').fill(name)
    assert page.locator('#grid20 tbody tr').count()>=1
    assert page.locator('#grid20 tbody tr').count()<total
    assert page.locator('#rosterName292').evaluate('e=>e===document.activeElement')
    page.get_by_role('button',name='Limpiar filtros').click()
    page.get_by_role('combobox',name='Filtrar plantel por estado').select_option('available')
    assert page.locator('#grid20 tbody tr').count()==page.evaluate('squad(fixture292.a).filter(p=>!p.hurt&&!Object.values(p.ban||{}).some(Boolean)).length')
    page.get_by_role('button',name='Limpiar filtros').click()
    assert page.locator('#grid20 tbody tr').count()==total
    page.get_by_role('button',name='Ordenar por Global',exact=True).click()
    page.evaluate('go(28)')
    assert page.locator('.financeCards292 .card').count()==4
    assert page.evaluate('cash20(C(fixture292.a).cash)') in page.locator('.financeCards292').inner_text()
    page.evaluate('go(33)')
    assert page.locator('.dt22').count()>=1
    page.evaluate('go(0)')
    assert page.locator('.calendarPhase292 span').count()==4
    assert page.locator('.calendarPhase292 [aria-current=step]').inner_text()=='Avance'
    assert page.locator('#games23 table .badge').count()>=2
    page.get_by_role('button',name='Día siguiente').click()
    assert page.locator('#advance23').count()==0
    page.get_by_role('button',name='Día anterior').click()
    assert page.locator('#advance23').count()==1
    assert page.evaluate('JSON.stringify(state)')==initial
    page.set_viewport_size({'width':390,'height':844})
    for v in (26,28,33,4,0):
        page.evaluate(f'go({v})')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),v
    page.reload();page.wait_for_function('storageReady && !pendingSaves')
    assert json.loads(page.evaluate('JSON.stringify(state)'))==json.loads(initial)
    assert not errors,errors
    print('OK · LUF 2.9.0 F2: noticias con actas reales, ausencia de datos, plantel, finanzas, DT, calendario, móvil y partida íntegra',flush=True)
    browser.close()
