"""Isolated Chromium: automatic in-place migration, fresh save, export, persistence."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
import csv, io, json, os
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'),args=['--no-sandbox'])
    p=b.new_page(accept_downloads=True)
    p.set_default_timeout(45000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('dialog',lambda d:d.accept())
    p.route('https://**',lambda route:route.abort())
    p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    p.wait_for_function('storageReady && !pendingSaves')
    assert p.evaluate('P().length===25334 && P().slice(24338).every(p=>p.i===-1)')
    # Prepare an old-version fixture in the same IndexedDB slot.
    p.evaluate("""async()=>{P().length=oldActive212;delete pro().catalog212;
      state.fav=ids.slice(0,24);enroll23(state.fav);pro().mis24=[0,650];state.badges??={};
      await save()}""")
    before=p.evaluate('JSON.stringify(state)')
    p.reload()
    p.wait_for_function('storageReady && !pendingSaves && !recoveryNeeded')
    assert p.evaluate('P().length===25334 && pro().catalog212==="compact"')
    after=p.evaluate('JSON.stringify(state)')
    old,new=json.loads(before),json.loads(after)
    new['pro']['players']=new['pro']['players'][:24338]
    new['pro']['lun24']['pais']=new['pro']['lun24']['pais'][:24338]
    del new['pro']['catalog212']
    assert new==old
    assert p.evaluate('(async()=> (await readLarge()).pro.catalog212==="compact")()')
    p.reload();p.wait_for_function('storageReady && !pendingSaves')
    assert p.evaluate('JSON.stringify(state)')==after
    # The real private backup is optional; never used by public CI.
    root=os.environ.get('LUF_MIGRATION_INPUTS')
    if root:
        p.locator('#file').set_input_files(str(Path(root)/'LUF2-T1-fecha-9.json'))
        p.wait_for_function('!pendingSaves && yr()?.day===27 && yr()?.phase===2 && P().length===25334')
        assert p.evaluate('fifaSnapshot29().counts.assigned===18777 && fifaSnapshot29().counts.free===6557')
        p.reload();p.wait_for_function('storageReady && !pendingSaves')
        assert p.evaluate('yr().day===27 && yr().phase===2 && P().length===25334')
        p.evaluate('go(16)')
        p.get_by_role('button',name='Exportar para FIFA 19',exact=True).click()
        with p.expect_download() as dl:
            p.get_by_role('button',name='LUF_players_export.tsv',exact=True).click()
        rows=list(csv.reader(io.StringIO(dl.value.path().read_text()),delimiter='\t'))
        assert len(rows)==25335 and len(set(row[0] for row in rows[1:]))==25334
    assert not errors,errors
    print('OK · Migración automática en Chromium, IndexedDB, reimportación y recarga sin reinicio')
    b.close()
