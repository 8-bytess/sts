import http.server
import socketserver
import os
import mimetypes

PORT = 8080

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        dist_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dist')
        super().__init__(*args, directory=dist_dir, **kwargs)

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def do_GET(self):
        # Strip query strings and hash
        clean_path = self.path.split('?')[0].split('#')[0]
        dist_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dist')
        local_file = os.path.join(dist_dir, clean_path.lstrip('/'))

        # If it's a real file that exists, serve it normally
        if os.path.isfile(local_file):
            return super().do_GET()

        # If it doesn't exist, fallback to dist/index.html for React Router SPA
        self.path = '/index.html'
        return super().do_GET()

if __name__ == '__main__':
    base_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(base_dir)
    print(f"Starting Seattle Staged To Sell React SPA Server at http://localhost:{PORT}")
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), SPAHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
