"""PROOF OF CONNECTION, not the product: KUKA's simulator moves the robot, MuJoCo watches for collisions and closeness.
Run with the venv python: python live_check.py iisy11.urdf seconds"""
import sys, time, numpy as np, mujoco
from sim_live import find, Robot
TABLE = dict(pos=[.55, 0, .1], size=[.30, .45, .10])      # same box as in the simulator (metres)
HAND = dict(pos=[.75, .25, .28], r=.05)                    # invented hand position
NEAR, SLOW = .20, .25                                      # OUR demo rule, not a standard
sp = mujoco.MjSpec.from_file(sys.argv[1]); w = sp.worldbody
t = w.add_geom(); t.name = "table"; t.type = mujoco.mjtGeom.mjGEOM_BOX; t.pos = TABLE["pos"]; t.size = TABLE["size"]
h = w.add_geom(); h.name = "hand"; h.type = mujoco.mjtGeom.mjGEOM_SPHERE; h.pos = HAND["pos"]; h.size = [HAND["r"], 0, 0]
m = sp.compile(); d = mujoco.MjData(m); T, H, tool = m.geom("table").id, m.geom("hand").id, m.body("tool0").id
links = [g for g in range(m.ngeom) if g not in (T, H) and m.geom_bodyid[g] > 1 and m.geom_type[g] == mujoco.mjtGeom.mjGEOM_MESH]
def dist(a):  # closest robot part to geom a
    return min((mujoco.mj_geomDistance(m, d, g, a, 1.0, None), m.body(m.geom_bodyid[g]).name) for g in links)
r = Robot(find()[0]); end = time.time() + float(sys.argv[2]); last = None; seen = set(); n = 0; cost = []; mt = mh = (9, "")
while time.time() < end:
    x = r.read()
    if not x or not x["axes"] or (last and x["t"] <= last[0]): time.sleep(.003); continue
    s = time.perf_counter(); d.qpos[:] = np.radians(x["axes"]); mujoco.mj_forward(m, d); p = d.xpos[tool].copy()
    v = np.linalg.norm(p - last[1]) / (x["t"] - last[0]) if last else 0.0
    dt, dh = dist(T), dist(H); mt, mh = min(mt, dt), min(mh, dh); cost.append(time.perf_counter() - s); n += 1
    if dt[0] <= 0 and "t" not in seen: seen.add("t"); print(f"STOP t={x['t']:.2f}s  {dt[1]} hits the table")
    if dh[0] < NEAR and v > SLOW and "h" not in seen: seen.add("h"); print(f"STOP t={x['t']:.2f}s  {dh[1]} is {dh[0]*100:.0f} cm from the hand at {v:.2f} m/s")
    last = (x["t"], p)
print(f"{n} positions checked, {1e3*np.mean(cost):.1f} ms each (max {1e3*max(cost):.1f}) | closest to table {mt[0]*100:.1f} cm ({mt[1]}), to hand {mh[0]*100:.1f} cm ({mh[1]})" if n else "robot did not move")
print("VERDICT:", "NOT SAFE" if seen else "no problem found")
