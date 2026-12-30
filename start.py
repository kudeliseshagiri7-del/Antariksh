from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial
import webbrowser

handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).resolve().parent))
try:
    server = ThreadingHTTPServer(("127.0.0.1", 5173), handler)
except OSError:
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
with server:
    url = f"http://127.0.0.1:{server.server_port}/"
    print("Antariksh", url, "  Ctrl+C to stop", flush=True)
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
