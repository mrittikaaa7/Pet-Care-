"""PetCare single-owner server. Python 3.10+, no external dependencies."""
import argparse
import datetime
import getpass
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import time
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
DATA = Path(os.environ.get('PETCARE_DATA_DIR', ROOT / 'private')).resolve()
DB = DATA / 'petcare.sqlite3'
EMPTY = {'pets': [], 'appointments': [], 'records': []}
FILES = {'/': ('index.html', 'text/html; charset=utf-8'), '/index.html': ('index.html', 'text/html; charset=utf-8'), '/css/style.css': ('css/style.css', 'text/css; charset=utf-8'), '/js/app.js': ('js/app.js', 'text/javascript; charset=utf-8')}
SESSIONS = {}
FAILURES = {}
SECURE = False


def database():
    return sqlite3.connect(DB)


def password_hash(password, salt):
    return hashlib.pbkdf2_hmac('sha256', password.encode(), bytes.fromhex(salt), 600_000).hex()


def setup(reset=False):
    DATA.mkdir(mode=0o700, parents=True, exist_ok=True)
    with database() as db:
        db.execute('CREATE TABLE IF NOT EXISTS admin (id INTEGER PRIMARY KEY CHECK(id=1), name TEXT, email TEXT, salt TEXT, digest TEXT)')
        db.execute('CREATE TABLE IF NOT EXISTS content (id INTEGER PRIMARY KEY CHECK(id=1), payload TEXT, revision INTEGER)')
        exists = db.execute('SELECT id FROM admin').fetchone()
        if exists and not reset:
            raise SystemExit('Admin already exists. Use reset-admin to change credentials while the server is stopped.')
        if reset and not exists:
            raise SystemExit('No administrator exists. Run setup first.')
        name = input('Your admin name: ').strip()
        email = input('Your admin email address: ').strip().lower()
        if not name or len(name) > 100 or not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+', email) or len(email) > 254:
            raise SystemExit('Enter a valid name and email address.')
        password = getpass.getpass('Create a new website password (12+ characters): ')
        if len(password) < 12 or len(password) > 256 or password != getpass.getpass('Confirm password: '):
            raise SystemExit('Password must match and contain 12–256 characters.')
        salt = secrets.token_hex(32)
        db.execute('INSERT OR REPLACE INTO admin VALUES (1,?,?,?,?)', (name,email,salt,password_hash(password,salt)))
        db.execute('INSERT OR IGNORE INTO content VALUES (1,?,0)', (json.dumps(clean_data(json.loads((ROOT / 'seed-data.json').read_text(encoding='utf-8')))),))
    try: DB.chmod(0o600)
    except OSError: pass
    print('Administrator saved. Run: python server.py serve')


def admin():
    with database() as db:
        return db.execute('SELECT name,email,salt,digest FROM admin WHERE id=1').fetchone()


def snapshot():
    with database() as db:
        payload, revision = db.execute('SELECT payload,revision FROM content WHERE id=1').fetchone()
    return {'data': json.loads(payload), 'revision': revision}


def clean_data(data):
    fields = {'pets': 'id name species breed age weight microchip notes', 'appointments': 'id petId status title vet clinic date time notes', 'records': 'id petId category title date nextDue vet notes'}
    enums = {'species': ['Dog','Cat','Bird','Rabbit','Fish','Reptile','Other'], 'status': ['Upcoming','Completed','Cancelled'], 'category': ['Vaccination','Medication','Checkup','Weight & Nutrition']}
    if not isinstance(data, dict) or set(data) != set(fields): raise ValueError('Invalid data format.')
    result = {}
    for kind, keys in fields.items():
        rows = data[kind]
        if not isinstance(rows, list) or len(rows) > 5000: raise ValueError('Too many entries or invalid list.')
        seen = set()
        result[kind] = []
        for row in rows:
            if not isinstance(row, dict) or set(row) != set(keys.split()): raise ValueError('Invalid entry fields.')
            for key, value in row.items():
                if not isinstance(value, str) or len(value) > 5000: raise ValueError('Invalid field value.')
                if key in ('id','petId') and not re.fullmatch(r'[a-zA-Z0-9_-]{1,80}', value): raise ValueError('Invalid identifier.')
                if key in enums and value not in enums[key]: raise ValueError('Invalid selection.')
                if key in ('name','title') and not value.strip(): raise ValueError('Name or title is required.')
                if key in ('date','nextDue') and (value or key == 'date'):
                    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', value): raise ValueError('Invalid date.')
                    datetime.date.fromisoformat(value)
                if key == 'time' and not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d', value): raise ValueError('Invalid time.')
            if row['id'] in seen: raise ValueError('Duplicate identifier.')
            seen.add(row['id'])
            result[kind].append(row)
    pet_ids = {p['id'] for p in result['pets']}
    if any(r['petId'] not in pet_ids for k in ('appointments','records') for r in result[k]): raise ValueError('Unknown pet.')
    return result


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        # Do not log requests, email addresses, or sensitive data.
        pass

    def respond(self, status, content, kind='application/json; charset=utf-8', cookie=None):
        if not isinstance(content, bytes): content = json.dumps(content).encode()
        self.send_response(status)
        self.send_header('Content-Type', kind)
        self.send_header('Content-Length', str(len(content)))
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
        if cookie: self.send_header('Set-Cookie', cookie)
        self.end_headers()
        self.wfile.write(content)

    def error(self, status, message):
        self.respond(status, {'error': message})

    def token(self):
        try:
            cookie = SimpleCookie(self.headers.get('Cookie',''))
            return cookie['petcare_session'].value if 'petcare_session' in cookie else ''
        except Exception: return ''

    def authorized(self):
        now = time.time()
        for key, expiry in list(SESSIONS.items()):
            if expiry <= now: SESSIONS.pop(key, None)
        return self.token() in SESSIONS

    def cookie(self, token, max_age):
        return f'petcare_session={token}; Path=/; HttpOnly; SameSite=Strict; Max-Age={max_age}' + ('; Secure' if SECURE else '')

    def do_GET(self):
        path = urlsplit(self.path).path
        if path in FILES:
            filename, kind = FILES[path]
            return self.respond(200, (ROOT / filename).read_bytes(), kind)
        if path == '/api/session':
            if not self.authorized(): return self.respond(200, {'user': None})
            name,email,_,_ = admin()
            return self.respond(200, {'user': {'name':name,'email':email,'role':'admin'}, **snapshot()})
        if path == '/api/data':
            if not self.authorized(): return self.error(401,'Please sign in as administrator.')
            return self.respond(200,snapshot())
        return self.error(404,'Not found.')

    def do_POST(self):
        path = urlsplit(self.path).path
        origin = self.headers.get('Origin')
        # Custom header and JSON prevent cross-origin form submissions; no CORS is enabled.
        if (self.headers.get('X-PetCare') != '1' or self.headers.get_content_type() != 'application/json' or
            (origin and (urlsplit(origin).netloc != self.headers.get('Host') or urlsplit(origin).scheme not in ('http','https')))):
            return self.error(403,'Invalid request origin or format.')
        try:
            size = int(self.headers.get('Content-Length','0'))
            if not 0 < size <= 2_000_000: return self.error(413,'Request too large or empty.')
            body = json.loads(self.rfile.read(size))
            if not isinstance(body, dict): raise ValueError()
        except (ValueError, UnicodeError): return self.error(400,'Invalid request.')
        if path == '/api/login':
            now = time.time()
            key = self.client_address[0]
            for ip, entries in list(FAILURES.items()):
                active = [t for t in entries if now-t < 300]
                if active: FAILURES[ip] = active
                else: FAILURES.pop(ip,None)
            attempts = FAILURES.get(key, [])
            if len(attempts) >= 5: return self.error(429,'Too many attempts. Try again in five minutes.')
            name,email,salt,digest = admin()
            supplied = body.get('password','')
            address = body.get('email','')
            valid = isinstance(supplied,str) and len(supplied)<=256 and hmac.compare_digest(password_hash(supplied,salt),digest)
            if not valid or not isinstance(address,str) or address.strip().lower()!=email:
                FAILURES[key] = attempts + [now]
                return self.error(401,'Incorrect administrator email or password.')
            FAILURES.pop(key,None)
            SESSIONS.pop(self.token(),None)
            token = secrets.token_urlsafe(32)
            SESSIONS[token] = now + 8*3600
            return self.respond(200, {'user':{'name':name,'email':email,'role':'admin'}, **snapshot()}, cookie=self.cookie(token,8*3600))
        if path == '/api/logout':
            SESSIONS.pop(self.token(),None)
            return self.respond(200, {'ok':True},cookie=self.cookie('',0))
        if path == '/api/data':
            if not self.authorized(): return self.error(401,'Session expired. Sign in again.')
            try: data = clean_data(body.get('data'))
            except (ValueError,TypeError): return self.error(400,'Invalid pet, appointment or health record data.')
            revision = body.get('revision')
            if type(revision) is not int: return self.error(400,'Invalid revision.')
            with database() as db:
                result = db.execute('UPDATE content SET payload=?,revision=revision+1 WHERE id=1 AND revision=?',(json.dumps(data),revision))
                if result.rowcount != 1: return self.error(409,'Data changed in another tab. Reloaded latest records; please retry.')
            return self.respond(200, snapshot())
        return self.error(404,'Not found.')


def main():
    global SECURE
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=['setup','reset-admin','serve'])
    parser.add_argument('--host',default='127.0.0.1')
    parser.add_argument('--port',type=int,default=8000)
    parser.add_argument('--secure-cookie',action='store_true',help='Use behind an HTTPS reverse proxy.')
    args=parser.parse_args()
    if args.command != 'serve': return setup(args.command=='reset-admin')
    if not DB.exists() or not admin(): raise SystemExit('Run python server.py setup first.')
    SECURE=args.secure_cookie
    if args.host not in ('127.0.0.1','localhost') and not SECURE: raise SystemExit('Non-local listening requires --secure-cookie and an HTTPS reverse proxy.')
    server=HTTPServer((args.host,args.port),Handler)
    print(f'PetCare running at http://{args.host}:{args.port} (Ctrl+C to stop).',flush=True)
    try: server.serve_forever()
    except KeyboardInterrupt: pass
    finally: server.server_close()

if __name__=='__main__': main()
