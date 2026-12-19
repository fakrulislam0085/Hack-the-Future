"""Turn a plan (list of steps) into a KUKA KRL program that iiQWorks.Sim can import.
Step: {"move":"PTP","axes":[A1..A6]} or {"move":"PTP"|"LIN","xyz":[X,Y,Z],"abc":[A,B,C]}  (mm, degrees, flange in robot base). Optional "speed": % for PTP, m/s for LIN.
Usage: python write_krl.py plan.json OUT_FOLDER"""
import json, pathlib, sys
def krl(name, steps):
    L = ["&ACCESS RVP", "&REL 1", f"DEF {name}()", "BAS(#INITMOV, 0)", "$TOOL = {X 0,Y 0,Z 0,A 0,B 0,C 0}", "$BASE = {X 0,Y 0,Z 0,A 0,B 0,C 0}"]
    for s in steps:
        if s["move"] == "PTP":
            L.append(f"BAS(#VEL_PTP, {float(s.get('speed', 30))})")
            if "axes" in s: L.append("PTP {" + ",".join(f"A{i+1} {a}" for i, a in enumerate(s["axes"])) + "}"); continue
        else: L.append(f"$VEL.CP = {float(s.get('speed', 0.25))}")
        p = ",".join(f"{k} {v}" for k, v in zip("XYZABC", [*s["xyz"], *s.get("abc", [180, 0, 180])]))
        L.append(("PTP {" if s["move"] == "PTP" else "LIN {") + p + "}")
    return "\r\n".join(L + ["END", ""]), f"&ACCESS RVP\r\n&REL 1\r\nDEFDAT {name}\r\nENDDAT\r\n"
if __name__ == "__main__":
    p = json.load(open(sys.argv[1], encoding="utf8")); o = pathlib.Path(sys.argv[2]); o.mkdir(parents=True, exist_ok=True)
    for ext, t in zip((".src", ".dat"), krl(p["name"], p["steps"])): (o / (p["name"] + ext)).write_text(t, newline=""); print(o / (p["name"] + ext))
