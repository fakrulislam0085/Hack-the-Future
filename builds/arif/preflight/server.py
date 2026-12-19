"""Preflight: local web app.  python server.py  ->  http://localhost:8010
Nothing leaves this computer. Every check is saved as one line in records/checks.jsonl."""
import hashlib, json, os, sys, time, webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from checker import Checker, HERE, START, HAND0, OBJ_SIZE, NEAR
import test_plans
C = Checker(); LOG = os.path.join(HERE,"records","checks.jsonl"); os.makedirs(os.path.dirname(LOG),exist_ok=True); SAFE = {}
key = lambda plan,hand,obj: hashlib.sha256(json.dumps([plan,hand,obj],sort_keys=True).encode()).hexdigest()[:16]
def save(**x):
    with open(LOG,"a",encoding="utf-8") as f: f.write(json.dumps(dict(time=time.strftime("%Y-%m-%d %H:%M:%S"),**x))+"\n")
def xy(v,lo,hi):
    if v is None: return None
    a,b = float(v[0]),float(v[1])
    if not (lo[0]<=a<=hi[0] and lo[1]<=b<=hi[1]): raise ValueError("position outside the table")
    return [round(a,3),round(b,3)]
def scene(b):
    p = b.get("plan") or {}; pl = {k:round(float(p[k]),3) for k in ("lift","pull","T") if k in p}
    if "to" in p: pl["to"] = xy(p["to"],(.2,-.7),(.8,.7))
    if not .3<=pl.get("T",2)<=60 or not -.3<=pl.get("lift",0)<=.8 or not -1<=pl.get("pull",0)<=.6: raise ValueError("plan outside the limits")
    hand = None if "hand" in b and b["hand"] is None else xy(b.get("hand") or HAND0,(.3,-.9),(1.3,.9))   # null: the camera sees no hand
    return pl, hand, xy(b.get("object"),(.2,-.8),(1.1,.8))
def api(path,b):
    if path=="/api/tests": return dict(rows=test_plans.run(C))
    if path=="/api/plans": return dict(plans=json.load(open(os.path.join(HERE,"plans.json"),encoding="utf-8")))
    if path=="/api/log":
        try: L = [json.loads(x) for x in open(LOG,encoding="utf-8")]
        except FileNotFoundError: L = []
        return dict(count=len(L),last=L[-8:][::-1])
    pl,hand,obj = scene(b)
    if path=="/api/approve":     # the yes only counts for exactly this plan, hand and object, right after a safe check
        k = key(pl,hand,obj); ok = SAFE.pop(k,0)>time.time()-120; save(event="approved" if ok else "refused",plan=pl,hand=hand,object=obj); return dict(ok=ok)
    r = C.check(pl,hand,obj) if path=="/api/check" else C.fix(pl,hand,obj) if path=="/api/fix" else None
    if r is None: return None
    if b.get("after"): return r      # only used to show where a missed object was hit: not a new answer, not saved
    SAFE.clear()
    if r["safe"]: SAFE[key({k:r["plan"][k] for k in ("lift","pull","T","to")},hand,obj)] = time.time()
    save(event=path[5:],plan=r.get("plan",pl),hand=hand,object=obj,safe=r["safe"],why=r["why"],closest_cm={k:v["cm"] for k,v in r.get("near",{}).items()},tries=r.get("tries"),ms=r["ms"]); return r
class H(SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=os.path.join(HERE,"web"),**k)
    def log_message(s,*a): pass
    def end_headers(s): s.send_header("Cache-Control","no-store"); super().end_headers()
    def out(s,code,x):
        d = json.dumps(x).encode(); s.send_response(code); s.send_header("Content-Type","application/json"); s.send_header("Content-Length",str(len(d))); s.end_headers(); s.wfile.write(d)
    def do_POST(s):
        try:
            if not (s.headers.get("Content-Type") or "").startswith("application/json"): return s.out(415,dict(error="send JSON"))
            r = api(s.path,json.loads(s.rfile.read(min(int(s.headers.get("Content-Length") or 0),100000)) or b"{}")); s.out(200 if r is not None else 404,r or dict(error="not found"))
        except (ValueError,TypeError,KeyError,IndexError) as e: s.out(400,dict(error=str(e)))
        except Exception as e: s.out(500,dict(error=type(e).__name__))
if __name__=="__main__":
    port = int(os.environ.get("PORT",8010)); print(f"Preflight is running: http://localhost:{port}   (Ctrl+C to stop)")
    if "--no-browser" not in sys.argv: webbrowser.open(f"http://localhost:{port}")
    ThreadingHTTPServer(("127.0.0.1",port),H).serve_forever()
