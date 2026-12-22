"""Local no-store serving for controlled transport A/B, not production."""
import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('root');p.add_argument('--port',type=int,default=3188);a=p.parse_args()
    ThreadingHTTPServer(('127.0.0.1',a.port),partial(Handler,directory=a.root)).serve_forever()
