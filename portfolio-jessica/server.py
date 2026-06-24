import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse
from pathlib import Path

ROOT = Path(__file__).resolve().parent

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == '/':
            path = ROOT / 'index.html'
        elif parsed.path == '/portfolio':
            path = ROOT / 'portfolio.html'
        elif parsed.path == '/contact':
            path = ROOT / 'contact.html'
        else:
            path = ROOT / parsed.path.lstrip('/')

        if path.exists() and path.is_file():
            content_type = 'text/html; charset=utf-8' if path.suffix == '.html' else 'application/octet-stream'
            self.send_response(200)
            self.send_header('Content-Type', content_type)
            self.end_headers()
            self.wfile.write(path.read_bytes())
        else:
            self.send_response(404)
            self.end_headers()

    def do_POST(self):
        if self.path != '/api/contact':
            self.send_response(404)
            self.end_headers()
            return

        length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(length).decode('utf-8')
        data = json.loads(body)

        self.send_response(200)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.end_headers()
        self.wfile.write(json.dumps({'ok': True, 'message': f"Mensagem recebida de {data.get('name', 'alguém')}"}).encode('utf-8'))

    def log_message(self, format, *args):
        return

if __name__ == '__main__':
    server = HTTPServer(('0.0.0.0', 8000), Handler)
    print('Servidor rodando em http://localhost:8000')
    server.serve_forever()
