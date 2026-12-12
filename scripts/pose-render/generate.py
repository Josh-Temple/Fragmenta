"""Regenerate the static plates from the local renderer."""
import json
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
out = root.parents[1] / 'atlas' / 'pose-plates'
out.mkdir(exist_ok=True)
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'),
                                 args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    page = browser.new_page()
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('!!window.renderPose')
    for n in range(1, 25):
        pair = {key: page.evaluate('([n,a])=>renderPose(n,a)', [n, alt])
                for alt, key in enumerate(['example', 'comparison'])}
        (out / f'P-{n:03}.json').write_text(json.dumps(pair) + '\n')
    browser.close()
    server.shutdown()
