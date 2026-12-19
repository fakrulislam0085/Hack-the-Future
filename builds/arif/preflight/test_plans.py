"""Runs the 10 test plans and prints an honest score.  python test_plans.py
We wrote the plans and the expected answers ourselves. Plan 10 is a fault we expect Preflight to miss."""
import json, os
from checker import Checker
def run(c):
    rows = []
    for p in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"plans.json"),encoding="utf-8")):
        r = c.check(p["plan"],p["hand"],p.get("object")); said = "safe" if r["safe"] else "not safe"; real = p["expect"]
        if p.get("hidden_object"): real = "safe" if c.check(p["plan"],p["hand"],p["hidden_object"])["safe"] else "not safe"
        kind = "right" if said==p["expect"] else ("missed" if p["expect"]=="not safe" else "false alarm")
        rows.append(dict(name=p["name"],note=p["note"],expect=p["expect"],said=said,why=r["why"][0],result=kind,label_ok=real==p["expect"],ms=r["ms"]))
    return rows
if __name__=="__main__":
    rows = run(Checker())
    for r in rows: print(f"{r['result']:<12}{r['name']:<9}{r['note']:<40} expected {r['expect']:<9} said {r['said']:<9} {r['why']}" + ("" if r["label_ok"] else "  LABEL WRONG"))
    n = lambda k: sum(r["result"]==k for r in rows); f = sum(r["expect"]=="not safe" for r in rows)
    print(f"\n{n('right')} of {len(rows)} right. Faults caught: {f-n('missed')} of {f}. Missed: {n('missed')}. False alarms: {n('false alarm')}.")
