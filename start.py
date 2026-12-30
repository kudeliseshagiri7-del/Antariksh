"""Serve Antariksh on this computer and open the default browser."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser


PROJECT_ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
DEFAULT_PORT = 5173


def create_server():
    """Use an available port if another app is using the default port."""
    handler = partial(SimpleHTTPRequestHandler, directory=str(PROJECT_ROOT))

    try:
        return ThreadingHTTPServer((HOST, DEFAULT_PORT), handler)
    except OSError:
        return ThreadingHTTPServer((HOST, 0), handler)


def main():
    with create_server() as server:
        url = f"http://{HOST}:{server.server_port}/"
        print("Antariksh", url, "  Ctrl+C to stop", flush=True)
        webbrowser.open(url)

        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("Antariksh stopped.")


if __name__ == "__main__":
    main()
