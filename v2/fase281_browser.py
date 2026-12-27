"""Real browser: preferences, restart and FIFA links. Uses an isolated browser."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'), args=['--no-sandbox'])
    p = b.new_page(accept_downloads=True)
    p.set_default_timeout(20000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda d: d.accept())
    p.route('https://**', lambda route: route.abort())
    p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    p.wait_for_function('storageReady && !pendingSaves')
    # Build a legacy save in the isolated test browser; include a managed club not favourited.
    actual = p.evaluate("""async()=>{
        const stars=ids.slice(0,16),mine=[0,650];
        state.fav=stars;enroll23(stars);pro().mis24=mine;await save();go(16);
        return {fav:stars.map(i=>teams[i][3]),mine:mine.map(i=>teams[i][3])}
    }""")
    with p.expect_download() as d:
        p.get_by_role('button', name='Exportar favoritos y Mis clubes', exact=True).click()
    prefs = json.loads(d.value.path().read_text())
    assert prefs == {'format':'LUF-PREFERENCIAS-2','fifa':actual['fav'],'misClubes':actual['mine']}
    with p.expect_download() as d:
        p.get_by_role('button', name='Reiniciar conservando favoritos y Mis clubes', exact=True).click()
    backup = json.loads(d.value.path().read_text())
    assert backup['pro']['mis24'] == [0,650]
    p.wait_for_function('state.setup23 && !working23 && !pendingSaves')
    p.reload(); p.wait_for_function('storageReady && !pendingSaves')
    assert p.evaluate('state.fav.length===16 && pro().mis24.join()=== "0,650" && P().length===24338')
    p.get_by_role('button', name='Sortear y comenzar', exact=True).click()
    p.wait_for_function('yr()?.day===1 && !pendingSaves')
    p.evaluate('go(37)')
    assert p.get_by_text('Mis clubes · 2', exact=True).count() == 1
    assert 'División' in p.locator('main').inner_text()
    # Provisional and official result stays visible in the real UI.
    p.evaluate('pro().mis24=[games23("L",0)[0][0]];go(37)')
    assert 'Pendiente de simulación' in p.locator('main').inner_text()
    p.evaluate('step23();step23();go(37)')
    assert 'Simulado provisional' in p.locator('main').inner_text()
    p.evaluate('step23();go(37)')
    assert 'Cerrado' in p.locator('main').inner_text()
    p.evaluate('go(42)')
    with p.expect_download() as d:
        p.get_by_role('button', name='Descargar teamplayerlinks.tsv', exact=True).click()
    tsv = d.value.path().read_text().splitlines()
    assert d.value.suggested_filename == 'teamplayerlinks.tsv'
    assert tsv[0] == 'playerid\tteamid' and len(tsv)==24339
    assert all(len(row.split('\t'))==2 for row in tsv)
    assert len(set(row.split('\t')[0] for row in tsv[1:]))==24338
    assert any(row.endswith('\t111592') for row in tsv[1:])
    p.locator('input[onchange="checkFifaLinks28(this)"]').set_input_files({'name':'teamplayerlinks.txt','mimeType':'text/plain','buffer':('\ufeff'+'\r\n'.join(tsv)).encode('utf-16le')})
    p.get_by_text('24338 de 24338 IDs presentes', exact=False).wait_for()
    p.evaluate('go(16)')
    # Import only club selections, without changing the current day or result.
    p.locator('input[onchange="importFav23(this)"]').set_input_files({'name':'preferencias.json','mimeType':'application/json','buffer':json.dumps(prefs).encode()})
    p.wait_for_function('pro().mis24.join()==="0,650" && !pendingSaves')
    assert p.evaluate('yr().day===1 && yr().phase===3')
    p.reload();p.wait_for_function('storageReady && !pendingSaves')
    assert p.evaluate('pro().mis24.join()==="0,650" && state.fav.length===16')
    # Open the new locker-room and precontract UI without changing the persisted fixture.
    p.evaluate('focus20=0;go(26)')
    assert 'Satisfacción' in p.locator('main').inner_text()
    assert 'Cohesión' in p.locator('main').inner_text()
    candidate = p.evaluate("""()=>{
      pro().j=60;
      for(const i of ids){
        focus20=i;
        const q=P().find(p=>p.i>=0&&p.years===1&&!preReason283(i,p));
        if(q){profile20(q.k);return q.k;}
      }
      return null;
    }""")
    assert candidate is not None
    p.get_by_role('button', name='Proponer precontrato', exact=True).click()
    assert 'Pase 0' in p.locator('#preQuote283').inner_text()
    assert 'Interés del jugador' in p.locator('#preQuote283').inner_text()
    quote=p.locator('#preQuote283').inner_text()
    p.locator('#preYears283').select_option('3')
    assert p.locator('#preQuote283').inner_text()!=quote
    p.get_by_role('button',name='Cancelar',exact=True).click()
    p.reload();p.wait_for_function('storageReady && !pendingSaves')
    assert p.evaluate('yr().day===1 && yr().phase===3 && preRecords283().length===0')
    assert not errors, errors
    print('OK · navegador 2.8.1: exportar/importar preferencias, reinicio real, resultado provisional/cerrado y TSV')
    b.close()
