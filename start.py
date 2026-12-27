from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os, webbrowser
os.chdir(Path(__file__).resolve().parent)
with ThreadingHTTPServer(('127.0.0.1',8731),SimpleHTTPRequestHandler) as server:
    print('Open http://127.0.0.1:8731 in Chrome or Chromium. Press Ctrl+C to quit.')
    webbrowser.open('http://127.0.0.1:8731')
    try: server.serve_forever()
    except KeyboardInterrupt: pass
