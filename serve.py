import http.server
import socketserver
import os
import mimetypes

PORT = 8080

class CleanHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Enable CORS and caching headers for local testing
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def translate_path(self, path):
        # First translate using standard SimpleHTTPRequestHandler
        full_path = super().translate_path(path)
        # If it's a directory, SimpleHTTPRequestHandler looks for index.html automatically.
        # If it's a path without extension and not a directory, check if path/index.html or path.html exists
        if not os.path.exists(full_path):
            if os.path.exists(full_path + '.html'):
                return full_path + '.html'
            if os.path.exists(os.path.join(full_path, 'index.html')):
                return os.path.join(full_path, 'index.html')
        return full_path

if __name__ == '__main__':
    # Ensure current directory is root
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    print(f"Starting Seattle Staged To Sell clone preview server at http://localhost:{PORT}")
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), CleanHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
