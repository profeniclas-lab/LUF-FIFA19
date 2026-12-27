"""Regresión del bloqueo de escritura tras una recuperación fallida (IndexedDB aislado)."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'), args=['--no-sandbox'])
    p = b.new_page()
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda d: d.accept())
    p.route('https://**', lambda route: route.abort())
    p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
    p.wait_for_function('storageReady && !pendingSaves')
    good = p.evaluate("""async()=>{
        state.fav=ids.slice(0,160);enroll23(state.fav)
        step23();step23();step23();step23()
        if(!await save())throw Error('No se guardó la fixture')
        return JSON.stringify(state)
    }""")
    # La corrupción se inyecta únicamente en el navegador de pruebas.
    revision = p.evaluate("""async()=>{
        const db=await database()
        await new Promise((resolve,reject)=>{
            const tx=db.transaction('partidas','readwrite')
            tx.objectStore('partidas').put({data:'{',ids:[]},slot212)
            tx.oncomplete=resolve;tx.onerror=reject
        })
        return revision
    }""")
    status = """async()=>{
        const db=await database()
        return await new Promise(resolve=>{
            const store=db.transaction('partidas').objectStore('partidas')
            const a=store.get(slot212),r=store.get(revisionKey)
            a.onsuccess=()=>{r.onsuccess=()=>resolve([a.result.data,r.result])}
        })
    }"""
    p.reload()
    p.get_by_text('No se pudo recuperar el guardado local', exact=True).wait_for()
    assert p.evaluate('recoveryNeeded && !storageReady')
    assert p.evaluate('async()=>await save()') is False
    assert p.evaluate('async()=>await storeLarge("{}",{})') is False
    assert p.evaluate(status) == ['{', revision]
    p.evaluate('go(16)')
    assert p.get_by_role('button', name='Importar copia JSON', exact=True).is_visible()
    p.locator('#file').set_input_files({'name':'invalida.json','mimeType':'application/json','buffer':b'{"pro":null}'})
    p.wait_for_function('!file.value')
    assert p.evaluate('recoveryNeeded && !storageReady')
    assert p.evaluate(status) == ['{', revision]
    p.locator('#file').set_input_files({'name':'valida.json','mimeType':'application/json','buffer':good.encode()})
    p.wait_for_function('storageReady && !recoveryNeeded && !pendingSaves && !file.value')
    assert json.loads(p.evaluate('JSON.stringify(state)')) == json.loads(good)
    assert p.evaluate('revision') != revision
    p.reload()
    p.wait_for_function('storageReady && !pendingSaves')
    actual = json.loads(p.evaluate('JSON.stringify(state)'))
    expected = json.loads(good)
    actual.setdefault('badges', {}); expected.setdefault('badges', {})
    assert actual == expected
    # Si lo dañado es la estructura del registro (no solo el JSON), se
    # conserva también la revisión para que la recuperación explícita funcione.
    second_revision = p.evaluate('revision')
    p.evaluate("""async()=>{
        const db=await database()
        await new Promise((resolve,reject)=>{
            const tx=db.transaction('partidas','readwrite')
            tx.objectStore('partidas').put({data:'{}',ids:null},slot212)
            tx.oncomplete=resolve;tx.onerror=reject
        })
    }""")
    p.reload()
    p.get_by_text('No se pudo recuperar el guardado local', exact=True).wait_for()
    assert p.evaluate('recoveryNeeded && !storageReady')
    assert p.evaluate('revision') == second_revision
    assert p.evaluate('async()=>await save()') is False
    assert p.evaluate(status) == ['{}', second_revision]
    p.locator('#file').set_input_files({'name':'valida.json','mimeType':'application/json','buffer':good.encode()})
    p.wait_for_function('storageReady && !recoveryNeeded && !pendingSaves && !file.value')
    assert p.evaluate('revision') != second_revision
    assert json.loads(p.evaluate('JSON.stringify(state)')) == json.loads(good)
    assert not errors, errors
    print('OK · Auditoría 2.7: corrupción aislada, guardado bloqueado, importación inválida rechazada, importación válida y recarga idéntica')
    b.close()
