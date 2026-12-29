"""Intercambios: navegación, saldo, cobertura y columnas fijas; partida aislada."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'), args=['--no-sandbox'])
    p = b.new_page(viewport={'width':1280,'height':850})
    p.set_default_timeout(30000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('https://**', lambda route: route.abort())
    p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    p.wait_for_function('storageReady && !pendingSaves')
    fixture = p.evaluate("""()=>{
      state.fav=ids.slice(0,16);enroll23(state.fav);pro().mis24=[0,650];
      const i=seedOrder[0], j=seedOrder[1];
      C(i).cash=2450000;C(j).cash=-123456;
      focus20=i;tradePlayer27=null;go(41);
      return {i,j};
    }""")
    i,j=fixture['i'],fixture['j']
    print('OK · página de intercambios abierta', flush=True)

    def verify_summary(club):
        expected = p.evaluate(f"""()=>{{
          const i={club};
          return {{balance:cash20(C(i).cash),cover:Object.fromEntries([...new Set(positions)].map(r=>{{
            const count=positions.filter(x=>x===r).length,n=squad(i).filter(q=>natural(q,r)).length;
            return [r,[n-2*count,n+'/'+(2*count),n<count?'Falta titular':n<count*2?'Falta relevo':n>2*count?'Excedente':'Cubierto']];
          }}))}};
        }}""")
        assert p.locator('.tradeBalance284 strong').inner_text()==expected['balance']
        for r,(delta,count,status) in expected['cover'].items():
            card=p.locator(f'.tradeRole284[data-role="{r}"]')
            assert card.locator('strong').inner_text()==('+' if delta>0 else '')+str(delta)
            assert card.locator('small').inner_text()==status+' · '+count
        assert p.locator('.tradeRole284').count()==len(expected['cover'])
        return expected

    before = verify_summary(i)
    assert p.locator('.tradeBalance284 strong').get_attribute('class')=='profit20'
    p.get_by_role('combobox', name='Club para intercambiar').select_option(str(j))
    verify_summary(j)
    assert p.locator('.tradeBalance284 strong').get_attribute('class')=='loss'
    # Button follows the current selection, not the club from which the view originally opened.
    p.get_by_role('button', name='Volver a Dirección del club').click()
    assert p.evaluate(f'view===30 && focus20==={j}')
    p.get_by_role('button', name='Buscar intercambios',exact=True).first.click()
    assert p.evaluate(f'view===41 && focus20==={j}')
    verify_summary(j)
    p.get_by_role('combobox', name='Club para intercambiar').select_option(str(i))
    verify_summary(i)
    # Compare the identical natural-coverage counts displayed in Dirección.
    p.get_by_role('button', name='Volver a Dirección del club').click()
    assert p.evaluate(f'view===30 && focus20==={i}')
    # Read the actual rendered cells, without nested locator/ARIA matching
    # (the shared table helper uses implicit tbody rather than a thead).
    counts=p.evaluate("""()=>{
      const table=[...document.querySelectorAll('main table')].find(t=>
        [...t.rows[0]?.cells||[]].some(c=>c.textContent.trim()==='Cobertura natural'));
      if(!table)return null;
      return Object.fromEntries([...table.rows].slice(1).map(r=>
        [r.cells[0].textContent.trim(),r.cells[1].textContent.trim().split(' · ').at(-1)]));
    }""")
    assert counts=={r:count for r,(_,count,_) in before['cover'].items()}, (counts,before['cover'])
    p.get_by_role('button', name='Buscar intercambios',exact=True).first.click()
    # Find a real, eligible exchange with candidates; the search alone must not create offers.
    selected=p.evaluate("""()=>{
      const i=focus20, q=squad(i).filter(p=>p.pos!=='POR'&&!p.moved&&p.sale23!==-1)
        .sort((a,b)=>b.o-a.o)[0];
      if(!q)return null;
      for(const r of [q.pos,...roles26.filter(r=>r!==q.pos)]){
        const results=exchangeCandidates27(i,q,r,'either');
        if(results.slice(0,20).some(x=>x.candidates.length))return [q.k,r];
      }
      return null;
    }""")
    assert selected
    p.get_by_role('combobox',name='Jugador que ofrezco').select_option(str(selected[0]))
    p.get_by_role('combobox',name='Puesto que busco').select_option(selected[1])
    p.get_by_role('combobox',name='Coincidencia de intercambio').select_option('either')
    assert p.locator('.tradeGrid284').count()>0
    check="""()=>{
      const grids=[...document.querySelectorAll('.tradeGrid284')];
      return grids.length>0 && grids.every(g=>{
        const rows=[g.querySelector('thead tr'),g.querySelector('tbody tr')];
        if(!rows.every(Boolean)||g.scrollWidth<=g.clientWidth)return false;
        const left=()=>rows.map(r=>[...r.cells].slice(0,3).map(c=>c.getBoundingClientRect().left));
        g.scrollLeft=0;const a=left();g.scrollLeft=g.scrollWidth;const c=left();
        return g.scrollLeft>40 && rows[0].cells[0].textContent==='Jugador'
          && rows[0].cells[1].textContent==='Global'
          && a.every((r,n)=>Math.abs(r[0]-c[n][0])<2&&Math.abs(r[1]-c[n][1])<2&&r[2]-c[n][2]>40);
      });
    }"""
    # Desktop and mobile: the first two columns are stationary, all remaining columns move.
    # At desktop width a very short table could fit; force a narrow desktop pane if needed.
    p.set_viewport_size({'width':1050,'height':850})
    assert p.evaluate(check), 'Las columnas no se mantienen fijas en escritorio'
    p.set_viewport_size({'width':390,'height':844})
    assert p.evaluate(check), 'Las columnas no se mantienen fijas en móvil'
    assert p.evaluate(f'focus20==={i} && C({i}).cash===2450000 && C({j}).cash===-123456 && !pro().offers.length && !pro().early.length && pro().mis24.join()==="0,650" && yr().day===1')
    assert not errors, errors
    print('OK · Fase 2.8.4: saldo positivo/negativo, cambio de club, regreso a Dirección, cobertura compartida y columnas fijas en escritorio y móvil', flush=True)
    b.close()
