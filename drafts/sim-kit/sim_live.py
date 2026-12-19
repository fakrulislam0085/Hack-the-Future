"""Read the KUKA iiQWorks.Sim robot live (read-only), using KUKA's documented "Shared process image" v1.x.
In Sim: select robot > PROGRAM > Simulation configuration > Execution Mode > switch on "Shared process image".
Usage: python sim_live.py [seconds] [out.csv]"""
import ctypes as C, csv, glob, json, math, os, struct, sys, time
from ctypes import wintypes as W
k = C.WinDLL("kernel32", use_last_error=True)
k.OpenFileMappingW.restype = W.HANDLE; k.OpenFileMappingW.argtypes = [W.DWORD, W.BOOL, W.LPCWSTR]
k.MapViewOfFile.restype = C.c_void_p; k.MapViewOfFile.argtypes = [W.HANDLE, W.DWORD, W.DWORD, W.DWORD, C.c_size_t]
ROOT = os.path.expandvars(r"%LocalAppData%\KUKA\iiQWorks.Sim\ProcessImage")
STATE = {0: "stopped", 1: "running", 2: "paused"}

def find():
    out = []
    for f in glob.glob(ROOT + r"\*\*.json"):
        if f.endswith(("session.json", "segments.json")): continue
        try: os.rename(os.path.dirname(f) + r"\session.lock", os.path.dirname(f) + r"\session.lock"); locked = False
        except OSError: locked = True
        d = json.load(open(f, encoding="utf8"))
        if locked: out.append(d)
    return out

class Robot:
    def __init__(s, d):
        s.name = d["robotName"]; n = d["sharedMemorySize"]
        h = k.OpenFileMappingW(4, False, d["sharedMemoryName"])
        if not h: raise OSError(f"cannot open shared memory ({C.get_last_error()})")
        s.p = k.MapViewOfFile(h, 4, 0, 0, n)
        if not s.p: raise OSError("cannot map shared memory")
        if s.u(0, "I") != 0x4950534B or s.u(4, "H") != 1: raise ValueError("unknown format")
        s.ring, s.size, s.count = s.u(88, "I"), s.u(92, "I"), s.u(96, "I")
    def u(s, off, f): return struct.unpack("<" + f, C.string_at(s.p + off, struct.calcsize(f)))[0]
    def read(s):
        for _ in range(20):
            if s.u(64, "I") != 1: raise RuntimeError("image closed, reconnect")
            n = s.u(128, "Q")
            if not n: return None
            at = s.p + s.ring + (n % s.count) * s.size
            b = C.string_at(at, 2752)
            if struct.unpack_from("<Q", b)[0] == 2 * n == struct.unpack("<Q", C.string_at(at, 8))[0]: break
        else: return None
        st, = struct.unpack_from("<I", b, 48); v, = struct.unpack_from("<Q", b, 56)
        return dict(n=n, state=STATE.get(st, st), t=struct.unpack_from("<d", b, 72)[0],
                    axes=struct.unpack_from("<6d", b, 96) if v & 1 else None,
                    xyzabc=struct.unpack_from("<6d", b, 192) if v & 2 else None,
                    base=struct.unpack_from("<6d", b, 240) if v & 4 else None,
                    tool=struct.unpack_from("<6d", b, 288) if v & 8 else None)

if __name__ == "__main__":
    ds = find()
    if not ds: sys.exit("No live robot found. Is the switch on and the cell open?")
    r = Robot(ds[0]); print("connected:", r.name)
    end = time.time() + float(sys.argv[1] if len(sys.argv) > 1 else 5); last = -1; shown = 0; rows = []
    while time.time() < end:
        x = r.read()
        if x and x["n"] != last:
            last = x["n"]
            if x["axes"]: rows.append([round(x["t"], 4), *x["axes"], *(x["xyzabc"] or [math.nan] * 6)])
            if time.time() - shown > .5:
                shown = time.time(); print(x["state"], f"t={x['t']:.2f}s", "axes", x["axes"] and [round(a, 1) for a in x["axes"]], "xyz", x["xyzabc"] and [round(a) for a in x["xyzabc"][:3]])
        time.sleep(.004)
    print(len(rows), "samples")
    if len(sys.argv) > 2:
        w = csv.writer(open(sys.argv[2], "w", newline="")); w.writerow("t A1 A2 A3 A4 A5 A6 X Y Z A B C".split()); w.writerows(rows)
