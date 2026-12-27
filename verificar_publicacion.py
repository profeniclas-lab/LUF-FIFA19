"""Comprobar el despliegue real, no solo el archivo de entrada de la versión 1."""
import argparse
import re
import subprocess
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
TARGET = 'https://profeniclas-lab.github.io/LUF-FIFA19/'
ENTRY = 'v2/index.html'


def resources(html):
    paths = re.findall(r'<script\s+src=["\']([^"\']+)["\']', html)
    paths += re.findall(r'<link\s+rel=["\']stylesheet["\']\s+href=["\']([^"\']+)["\']', html)
    return list(dict.fromkeys(['index.html', 'v1/index.html', ENTRY] + [
        'v2/' + p for p in paths if not urlsplit(p).scheme and not p.startswith(('/', '//'))
    ]))


def download(path, stamp):
    url = TARGET + path + ('&' if '?' in path else '?') + 'luf_audit=' + stamp
    return subprocess.check_output(
        ['curl', '--fail', '--silent', '--show-error', '--location', '--max-time', '18', url],
        stderr=subprocess.STDOUT,
    )


def verify(strict, attempts=18, pause=10):
    expected = (ROOT / ENTRY).read_text(encoding='utf-8')
    for attempt in range(attempts):
        stamp = str(time.time_ns())
        try:
            html = expected if strict else download(ENTRY, stamp).decode('utf-8')
            paths = resources(html)

            def check(path):
                try:
                    data = download(path, stamp)
                    local = ROOT / urlsplit(path).path
                    return path, bool(data) and (not strict or data == local.read_bytes())
                except (subprocess.CalledProcessError, OSError):
                    return path, False

            with ThreadPoolExecutor(max_workers=8) as pool:
                checks = list(pool.map(check, paths))
            missing = [p for p, ok in checks if not ok]
            print(f'Intento {attempt + 1}: {len(paths)-len(missing)}/{len(paths)} recursos', flush=True)
            if not missing:
                print('Publicación idéntica al commit' if strict else 'Aplicación pública disponible (rama de validación; no exige publicar sus cambios)', flush=True)
                return True
            print('Pendientes o distintos:', ', '.join(missing), flush=True)
        except (subprocess.CalledProcessError, UnicodeError, OSError) as exc:
            print(f'No se pudo leer el sitio: {exc}', flush=True)
        if attempt + 1 < attempts:
            time.sleep(pause)
    return False


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--branch', required=True)
    parser.add_argument('--attempts', type=int, default=18)
    args = parser.parse_args()
    raise SystemExit(0 if verify(args.branch == 'main', args.attempts) else 1)
