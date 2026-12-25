#!/usr/bin/env python3
"""Gorayda AI ýükleme dolandyryjysy. Işletmek: python app.py  ->  http://localhost:8083"""
import json, os, re, shutil, subprocess, sys, threading, time, uuid
import urllib.error, urllib.parse, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = 8083
STATE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "yuklemeler.json")
DIR = os.path.expanduser("~/storage/downloads")
UA = {"User-Agent": "GoraydaDM/1.0", "Accept-Encoding": "identity"}
LOCK = threading.RLock()
JOBS, RUN, SAMPLES = {}, {}, {}


def save():
    with LOCK:
        with open(STATE + ".tmp", "w", encoding="utf-8") as f:
            json.dump(JOBS, f, ensure_ascii=False)
        os.replace(STATE + ".tmp", STATE)


def open_url(url, rng=None):
    h = dict(UA)
    if rng:
        h["Range"] = "bytes=%d-%d" % rng
    return urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=30)


def probe(url):
    """Ululygy, Range goldawyny, faýl adyny we üýtgeme belgisini anykla."""
    try:
        r = open_url(url, (0, 0))
    except urllib.error.HTTPError as e:
        if e.code != 416:
            raise
        r = open_url(url)
    with r:
        m = re.match(r"bytes 0-0/(\d+)", r.headers.get("Content-Range", ""))
        ranged = r.status == 206 and bool(m)
        size = int(m.group(1)) if ranged else int(r.headers.get("Content-Length") or 0)
        cd = r.headers.get("Content-Disposition", "")
        n = re.search(r'filename="?([^";]+)', cd)
        name = n.group(1) if n else urllib.parse.unquote(urllib.parse.urlparse(r.url).path.split("/")[-1])
        tag = r.headers.get("ETag") or r.headers.get("Last-Modified") or ""
    name = re.sub(r'[\\/:*?"<>|\x00-\x1f]', "_", name).strip(". ")[-120:] or "fayl"
    return size, ranged, name, tag


def free_name(name):
    base, ext = os.path.splitext(name)
    used = {j["name"] for j in JOBS.values()}
    i, new = 1, name
    while new in used or os.path.exists(os.path.join(DIR, new)) or os.path.exists(os.path.join(DIR, new + ".part")):
        new = "%s (%d)%s" % (base, i, ext)
        i += 1
    return new


def fetch_part(job, part, stop, errors):
    path = os.path.join(DIR, job["name"] + ".part")
    for attempt in range(4):
        try:
            start = part["start"] + part["done"]
            end = part["end"]
            if job["ranged"] and start > end:
                return
            with open_url(job["url"], (start, end) if job["ranged"] else None) as r:
                if job["ranged"] and r.status != 206:
                    raise OSError("serwer bölegi bermedi")
                with open(path, "r+b", buffering=0) as f:
                    f.seek(start)
                    while not stop.is_set():
                        chunk = r.read(65536)
                        if not chunk:
                            break
                        if job["ranged"]:
                            chunk = chunk[: end - part["start"] - part["done"] + 1]
                        view = memoryview(chunk)
                        while view:
                            view = view[f.write(view):]
                        part["done"] += len(chunk)
                        throttle(len(chunk), stop)
            if stop.is_set():
                return
            if job["size"] and part["done"] < end - part["start"] + 1:
                raise OSError("baglanyşyk üzüldi")
            return
        except Exception as e:
            if stop.is_set():
                return
            if attempt == 3:
                errors.append(str(e))
                stop.set()
                return
            if not job["ranged"]:
                part["done"] = 0
                with open(path, "wb"):
                    pass
            stop.wait(2 * (attempt + 1))


def kind_of(url):
    u = urllib.parse.urlparse(url)
    if u.scheme == "magnet" or u.path.lower().endswith(".torrent"):
        return "torrent"
    if u.scheme not in ("http", "https"):
        return None
    try:
        with open_url(url, (0, 0)) as r:
            return "video" if r.headers.get("Content-Type", "").startswith("text/html") else None
    except urllib.error.HTTPError:
        return "video"
    except Exception:
        return None


def add_ext(url, kind):
    if not os.path.isdir(DIR):
        raise ValueError("Downloads papkasy yok")
    with LOCK:
        jid = uuid.uuid4().hex[:8]
        JOBS[jid] = {"url": url, "kind": kind, "q": CFG.get("q", "720"), "name": kind + " " + jid, "size": 0, "ranged": True,
                     "tag": "", "parts": [], "status": "", "error": ""}
        start(jid)


def fmt(q):
    if q == "mp3":
        return ["-f", "ba/b", "-x", "--audio-format", "mp3"]
    q = q if q in ("360", "720", "1080") else "720"
    return ["-f", "bv*[height<=%s]+ba/b[height<=%s]/b" % (q, q)]


def ext_worker(jid, stop):
    job, last, code = JOBS[jid], "", 1
    lim = "%dK" % CFG["limit"] if CFG["limit"] else ""
    if job["kind"] == "video":
        c = [sys.executable, "-m", "yt_dlp", "--newline", "--progress", "--no-playlist", "--concurrent-fragments", "4", "--js-runtimes", "node",
             *fmt(job.get("q", "720")), "-P", DIR, "-o", "%(title).60s [%(id)s].%(ext)s",
             "--progress-template", "download:GDM|%(progress.downloaded_bytes)s|%(progress.total_bytes)s|%(progress.total_bytes_estimate)s|%(info.title).80s"]
        c += ["--limit-rate", lim] if lim else []
    else:
        c = ["aria2c", "--dir=" + DIR, "--seed-time=0", "--continue=true", "--summary-interval=1",
             "--follow-torrent=mem", "--file-allocation=none"]
        c += ["--max-overall-download-limit=" + lim] if lim else []
    units = {"B": 1, "KiB": 1024, "MiB": 1048576, "GiB": 1073741824}
    try:
        p = subprocess.Popen(c + ["--", job["url"]], stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                             text=True, errors="replace")
        threading.Thread(target=lambda: (stop.wait(), p.poll() is None and p.terminate()), daemon=True).start()
        saved = 0
        for line in p.stdout:
            line = line.strip()
            m = re.search(r"\[#\w+ ([\d.]+)(B|KiB|MiB|GiB)/([\d.]+)(B|KiB|MiB|GiB)\(\d+%\)", line)
            if line.startswith("GDM|"):
                v = line.split("|", 4)
                num = lambda x: int(float(x)) if x not in ("NA", "None", "") else 0
                job.update(name=v[4], size=num(v[2]) or num(v[3]), parts=[{"done": num(v[1])}])
            elif m:
                job.update(size=int(float(m[3]) * units[m[4]]), parts=[{"done": int(float(m[1]) * units[m[2]])}])
            elif line.startswith("FILE:"):
                job["name"] = os.path.basename(line[5:].strip())
            elif line and ("ERROR" in line or "error" in line.lower()):
                last = line
            if time.time() - saved > 1:
                saved = time.time()
                save()
        code = p.wait()
    except OSError as e:
        last = str(e)
    stopped = stop.is_set()
    stop.set()
    with LOCK:
        if job["status"] == "\u00fdatyryl\u00fdar":
            JOBS.pop(jid, None)
        elif not stopped:
            if code == 0:
                job.update(status="ta\u00fd\u00fdar", parts=[{"done": job["size"]}])
            else:
                job.update(status="\u00fdal\u0148y\u015flyk", error=last[-200:] or "gural yalnyslyk berdi")
        RUN.pop(jid, None)
        notify(jid)
        pump()


def worker(jid, stop):
    if JOBS[jid].get("kind"):
        return ext_worker(jid, stop)
    job, errors = JOBS[jid], []
    try:
        size, ranged, _, tag = probe(job["url"])
        path = os.path.join(DIR, job["name"] + ".part")
        changed = size != job["size"] or tag != job["tag"] or ranged != job["ranged"]
        if not job["parts"] or changed or not ranged or not os.path.exists(path):
            n = 8 if ranged and size >= 8 else 1
            step = size // n
            job.update(size=size, ranged=ranged, tag=tag, parts=[
                {"start": i * step, "end": size - 1 if i == n - 1 else (i + 1) * step - 1, "done": 0}
                for i in range(n)])
            if shutil.disk_usage(DIR).free < size:
                raise OSError("ýeterlik boş ýer ýok")
            with open(path, "wb") as f:
                f.truncate(size)
        ts = [threading.Thread(target=fetch_part, args=(job, p, stop, errors), daemon=True) for p in job["parts"]]
        for t in ts:
            t.start()
        while any(t.is_alive() for t in ts):
            time.sleep(1)
            save()
        if not errors and not stop.is_set():
            final = job["name"]
            if os.path.exists(os.path.join(DIR, final)):
                final = free_name(final)
            os.replace(path, os.path.join(DIR, final))
            job.update(name=final, status="taýýar")
            if not job["size"]:
                job["size"] = sum(p["done"] for p in job["parts"])
    except Exception as e:
        errors.append(str(e))
    with LOCK:
        if job["status"] == "ýatyrylýar":
            try:
                os.remove(os.path.join(DIR, job["name"] + ".part"))
            except OSError:
                pass
            JOBS.pop(jid, None)
        elif errors and job["status"] != "duruzyldy":
            job.update(status="ýalňyşlyk", error=errors[0])
        RUN.pop(jid, None)
        notify(jid)
        pump()


CFGFILE = os.path.join(os.path.dirname(STATE), "sazlama.json")
CFG = {"max": 2, "limit": 0}
if os.path.exists(CFGFILE):
    with open(CFGFILE) as f:
        CFG.update(json.load(f))
TLOCK, NEXT = threading.Lock(), [0.0]


def throttle(n, stop):
    if not CFG["limit"]:
        return
    with TLOCK:
        now = time.time()
        NEXT[0] = max(NEXT[0], now) + n / (CFG["limit"] * 1024)
        wait = NEXT[0] - now
    stop.wait(wait)


def cmd(*a):
    if shutil.which(a[0]):
        subprocess.Popen(a, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def notify(jid):
    j = JOBS.get(jid)
    if j and j["status"] in ("taýýar", "ýalňyşlyk"):
        cmd("termux-media-scan", "-r", DIR)
        cmd("termux-notification", "--id", jid, "--title", "Gorayda AI: " + j["status"], "--content", j["name"])


def pump():
    with LOCK:
        for jid, j in list(JOBS.items()):
            if len(RUN) >= CFG["max"]:
                break
            if j["status"] == "nobatda" and jid not in RUN:
                stop = RUN[jid] = threading.Event()
                j.update(status="ýüklenýär", error="")
                threading.Thread(target=worker, args=(jid, stop), daemon=True).start()
        cmd("termux-wake-lock" if RUN else "termux-wake-unlock")
        save()


def setcfg(d):
    CFG.update(max=min(5, max(1, int(d["max"]))), limit=max(0, int(d["limit"])))
    with open(CFGFILE, "w") as f:
        json.dump(CFG, f)
    pump()


def start(jid):
    with LOCK:
        JOBS[jid].update(status="nobatda", error="")
        pump()


def add(url):
    kind = kind_of(url)
    if kind:
        return add_ext(url, kind)
    if urllib.parse.urlparse(url).scheme not in ("http", "https"):
        raise ValueError("diňe http ýa-da https salgysy")
    if not os.path.isdir(DIR):
        raise ValueError("Downloads papkasy ýok: termux-setup-storage işlediň")
    size, ranged, name, tag = probe(url)
    with LOCK:
        jid = uuid.uuid4().hex[:8]
        JOBS[jid] = {"url": url, "name": free_name(name), "size": size, "ranged": ranged,
                     "tag": tag, "parts": [], "status": "", "error": ""}
        start(jid)


def action(jid, what):
    with LOCK:
        job = JOBS.get(jid)
        if not job:
            return
        if what == "pause" and job["status"] in ("ýüklenýär", "nobatda"):
            job["status"] = "duruzyldy"
            if jid in RUN:
                RUN[jid].set()
        elif what == "resume" and job["status"] in ("duruzyldy", "ýalňyşlyk"):
            start(jid)
        elif what == "cancel":
            if jid in RUN:
                job["status"] = "ýatyrylýar"
                RUN[jid].set()
            else:
                if job["status"] != "taýýar":
                    try:
                        os.remove(os.path.join(DIR, job["name"] + ".part"))
                    except OSError:
                        pass
                JOBS.pop(jid)
        save()


def listing():
    out, now = [], time.time()
    with LOCK:
        for jid, j in JOBS.items():
            done = sum(p["done"] for p in j["parts"])
            s = SAMPLES.setdefault(jid, [])
            s.append((now, done))
            del s[:-6]
            speed = max(0, (done - s[0][1]) / (now - s[0][0])) if now > s[0][0] and j["status"] == "ýüklenýär" else 0
            out.append({"id": jid, "name": j["name"], "status": j["status"], "error": j["error"],
                        "done": done, "size": j["size"], "speed": speed, "ranged": j["ranged"],
                        "eta": (j["size"] - done) / speed if speed and j["size"] else None})
    return out


PAGE = """<!doctype html><html lang="tk"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Gorayda AI | Ýüklemeler</title>
<style>body{background:#000;color:#eee;font:16px/1.55 sans-serif;margin:0 auto;max-width:640px;padding:16px}
h1{font-size:22px;color:#3d8bff}a{color:#5aa2ff}input,button{font:inherit;border-radius:8px;border:1px solid #1e6bff;padding:10px}
input{width:100%;box-sizing:border-box;background:#0a0a0a;color:#fff;margin-bottom:8px}button{background:#1e6bff;color:#fff;margin-right:6px}
.j{border-top:1px solid #222;padding:12px 0;overflow-wrap:anywhere}progress{width:100%;accent-color:#1e6bff}#m{color:#e0b050}select{font:inherit;background:#0a0a0a;color:#fff;border:1px solid #1e6bff;border-radius:8px;padding:10px}.j{background:#0a0a0a;border:1px solid #1d2b4a;border-radius:12px;padding:12px;margin-top:10px}.j b{display:block;margin-bottom:6px}.j button{padding:6px 12px;margin-top:8px}progress{height:10px}</style>
<a href="http://localhost:8082/index2.html">Gorayda AI-a dolan</a><h1>Ýüklemeler</h1>
<input id="u" type="url" placeholder="faýl, wideo sahypasy ýa-da magnet salgysy"><select id="q"><option value="360">360p (az internet)</option><option value="720" selected>720p</option><option value="1080">1080p</option><option value="mp3">Diňe ses (MP3)</option></select> <button id="a">Ýükle</button><p id="m"></p>Birwagtda ýükleme (1-5)<input id="x" type="number">Tizlik çägi, KB/s (0 = çäksiz)<input id="y" type="number"><button id="z">Sazlamany sakla</button><div id="l"></div>
<script>
const $=i=>document.getElementById(i),R={};
const size=b=>b>=1048576?(b/1048576).toFixed(1)+' MB':(b/1024).toFixed(0)+' KB';
const dur=s=>s==null?'-':(s>=3600?Math.floor(s/3600)+' sag ':'')+Math.floor(s%3600/60)+' min '+Math.floor(s%60)+' sek';
const post=(p,d)=>fetch(p,{method:'POST',headers:{'X-GDM':'1'},body:JSON.stringify(d)}).then(r=>r.json()).then(r=>{$('m').textContent=r.error||'';return r});
$('a').onclick=()=>{const u=$('u').value.trim();if(!u)return;$('m').textContent='Barlanýar...';post('/add',{url:u,q:$('q').value}).then(r=>{if(!r.error)$('u').value=''})};
function el(p,t){const e=document.createElement(t);p.appendChild(e);return e}
function row(id){const d=el($('l'),'div');d.className='j';const r={d,n:el(d,'b'),p:el(d,'progress'),t:el(d,'div')};r.p.max=100;
[['Duruz','pause'],['Dowam et','resume'],['Ýatyr','cancel']].forEach(([n,a])=>{const b=el(d,'button');b.textContent=n;b.onclick=()=>post('/action',{id,action:a});r[a]=b});return r}
async function tick(){try{const L=await(await fetch('/list')).json(),seen=new Set();
for(const j of L){seen.add(j.id);const r=R[j.id]||(R[j.id]=row(j.id)),pc=j.size?j.done*100/j.size:0;
r.n.textContent=j.name;r.p.value=pc;
r.t.textContent=j.status+', '+(j.size?pc.toFixed(1)+'% ('+size(j.done)+' / '+size(j.size)+')':size(j.done))+
(j.status=='ýüklenýär'?', '+size(j.speed)+'/s, galan: '+dur(j.eta):'')+(j.ranged?'':', dowam etdirilse başdan başlar')+(j.error?', '+j.error:'');
r.pause.hidden=!['ýüklenýär','nobatda'].includes(j.status);r.resume.hidden=!['duruzyldy','ýalňyşlyk'].includes(j.status);
r.cancel.textContent=j.status=='taýýar'?'Sanawdan aýyr':'Ýatyr'}
for(const id in R)if(!seen.has(id)){R[id].d.remove();delete R[id]}}catch(e){$('m').textContent='Serwer bilen baglanyşyk ýok'}
setTimeout(tick,1000)}
tick();
fetch('/cfg').then(r=>r.json()).then(c=>{$('x').value=c.max;$('y').value=c.limit});
$('z').onclick=()=>post('/set',{max:$('x').value,limit:$('y').value});
</script></html>"""


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, body, kind="application/json", code=200):
        data = body.encode() if isinstance(body, str) else json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", kind + "; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def local(self):
        return self.headers.get("Host") in ("localhost:%d" % PORT, "127.0.0.1:%d" % PORT)

    def do_GET(self):
        if not self.local():
            return self.send({}, code=403)
        if self.path == "/cfg":
            return self.send(CFG)
        if self.path == "/list":
            return self.send(listing())
        self.send(PAGE if os.path.exists(os.path.expanduser("~/promptlar/index2.html")) else PAGE.replace('<a href="http://localhost:8082/index2.html">Gorayda AI-a dolan</a>', ''), "text/html")

    def do_POST(self):
        if not self.local() or self.headers.get("X-GDM") != "1":
            return self.send({}, code=403)
        try:
            d = json.loads(self.rfile.read(int(self.headers.get("Content-Length") or 0)))
            if self.path == "/set":
                setcfg(d)
            elif self.path == "/add":
                CFG["q"] = d.get("q", "720")
                add(d["url"].strip())
            else:
                action(d["id"], d["action"])
            self.send({})
        except Exception as e:
            self.send({"error": str(e)})


def link_gorayda():
    """Gorayda AI baş sahypasyna 'Ýüklemeler' baglanyşygyny goş (ätiýaçlyk nusgasy bilen)."""
    page = os.path.expanduser("~/promptlar/index2.html")
    with open(page, encoding="utf-8") as f:
        h = f.read()
    if "gdm-link" in h or h.count("</body>") != 1:
        return print("SONUC BAGLAN: SORUN - eýýäm bar ýa-da </body> tapylmady")
    backup = os.path.expanduser("~/yedek/index2.html_gdm_oncesi")
    os.makedirs(os.path.dirname(backup), exist_ok=True)
    shutil.copy(page, backup)
    a = ('<a id="gdm-link" href="http://localhost:%d" style="position:fixed;top:8px;left:8px;z-index:50;'
         'background:#1e6bff;color:#fff;border-radius:8px;padding:6px 10px;text-decoration:none">Ýüklemeler</a>' % PORT)
    with open(page, "w", encoding="utf-8") as f:
        f.write(h.replace("</body>", a + "</body>"))
    print("SONUC BAGLAN: GECERLI")


def extras():
    """Paylas -> Termux we 'yukle' gysga buyrugy (bar bolsa uytgetmeyar)."""
    pre = os.environ.get("PREFIX")
    if not pre:
        return
    opener = "\n".join([
        "#!" + pre + "/bin/python",
        "import json, sys, urllib.request",
        "r = urllib.request.Request('http://localhost:8083/add', data=json.dumps({'url': sys.argv[1]}).encode(), headers={'X-GDM': '1'})",
        "try:",
        "    print(json.load(urllib.request.urlopen(r, timeout=40)).get('error') or 'Gosuldy')",
        "except OSError:",
        "    print('Ilki yukle isledin')",
        "input('Enter...')", ""])
    short = "#!%s/bin/sh\nexec python '%s' \"$@\"\n" % (pre, os.path.abspath(__file__))
    for path, text in ((os.path.expanduser("~/bin/termux-url-opener"), opener), (pre + "/bin/yukle", short)):
        if not os.path.exists(path):
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, "w") as f:
                f.write(text)
            os.chmod(path, 0o755)


if __name__ == "__main__":
    if "--baglan" in sys.argv:
        link_gorayda()
        sys.exit()
    if os.path.exists(STATE):
        with open(STATE, encoding="utf-8") as f:
            JOBS.update(json.load(f))
        for j in JOBS.values():
            if j["status"] in ("ýüklenýär", "ýatyrylýar", "nobatda"):
                j["status"] = "duruzyldy"
    extras()
    print("Gorayda AI ýüklemeler: http://localhost:%d" % PORT)
    ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
