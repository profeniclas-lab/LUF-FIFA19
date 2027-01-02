"""Homologación de la interfaz y guardado local en un navegador limpio."""
import os, pathlib, threading, http.server, functools
from shutil import which
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/v2/index.html"
try:
    with sync_playwright() as p:
        opt={"headless":True}
        path=os.environ.get("CHROMIUM_PATH") or which("google-chrome") or which("chromium")
        if path: opt["executable_path"]=path
        browser=p.chromium.launch(**opt)
        page=browser.new_page(viewport={"width":1280,"height":900})
        errors=[]
        page.on("pageerror",lambda e: errors.append(str(e)))
        page.route("**/*",lambda route: route.continue_() if route.request.url.startswith(url.rsplit("/v2/",1)[0]) else route.abort())
        page.goto(url,wait_until="domcontentloaded")
        page.wait_for_function("typeof storageReady !== 'undefined' && storageReady",timeout=60000)
        page.evaluate("go(7)")
        page.get_by_text("362 activas · 651 / 651 clubes con rival",exact=True).wait_for()
        page.get_by_label("Tipo",exact=True).select_option("Real")
        assert page.get_by_text("20 rivalidades coincidentes.",exact=True).is_visible()
        page.get_by_label("Buscar rivalidad").fill("Watford")
        page.get_by_label("Buscar rivalidad").press("Tab")
        assert page.get_by_text("1 rivalidades coincidentes.",exact=True).is_visible()
        page.get_by_role("button",name="Desactivar",exact=True).click()
        assert page.get_by_text("0 rivalidades coincidentes.",exact=True).is_visible()
        page.get_by_label("Estado",exact=True).select_option("Desactivadas")
        page.get_by_role("button",name="Activar",exact=True).click()
        page.get_by_label("Estado",exact=True).select_option("Activas")
        assert page.get_by_text("1 rivalidades coincidentes.",exact=True).is_visible()
        page.get_by_role("button",name="Editar",exact=True).click()
        page.locator("#dl").select_option("3")
        page.get_by_role("button",name="Guardar",exact=True).click()
        assert page.evaluate("level(41,421,state.days.length)") == 3
        page.wait_for_function("pendingSaves===0",timeout=60000)
        page.reload(wait_until="domcontentloaded")
        page.wait_for_function("typeof storageReady !== 'undefined' && storageReady",timeout=60000)
        assert page.evaluate("level(41,421,state.days.length)") == 3
        page.evaluate("go(7)")
        assert page.get_by_text("362 activas · 651 / 651 clubes con rival",exact=True).is_visible()
        assert not errors, errors
        browser.close()
    print("OK · interfaz, filtros, edición, baja, reactivación y persistencia IndexedDB")
finally:
    server.shutdown()
