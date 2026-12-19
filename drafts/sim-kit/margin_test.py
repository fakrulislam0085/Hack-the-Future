"""Safe by how much?  Re-runs one recorded robot program against a box that stands a little wrong each time.
python margin_test.py iisy11.urdf example/kuka_main_run.csv [results.json]
Real: the joint angles (KUKA's own program "Main", recorded from iiQWorks.Sim) and KUKA's open iisy 11 R1300 model.
Invented for the demo: the box, where it stands and how wrong it can stand. The gripper (GRIP) is a simple
shape measured from our own clips of the arm at the event, so its size is an estimate. Simulation only."""
import sys, csv, json, numpy as np, mujoco
SIZE = (.08, .08, .15)          # half sizes: a box of 16 x 16 x 30 cm (invented)
GAP = .02                       # we stand the box where the closest the arm comes is 2 cm
TURN = np.radians(10)           # in real life the box may also be turned a little (np.radians(10) ~ .17 rad)
RUNS, LEVELS, SEED = 300, (1, 2, 3, 5), 0
rows = list(csv.DictReader(open(sys.argv[2])))
T = np.array([float(r["t"]) for r in rows]); ALL = np.radians([[float(r[f"A{i}"]) for i in range(1, 7)] for r in rows])
low = min(rows, key=lambda r: float(r["Z"])); lx, ly, lz = (float(low[c]) / 1000 for c in "XYZ")
Q = ALL
sp = mujoco.MjSpec.from_file(sys.argv[1]); g = sp.worldbody.add_geom(); g.name = "box"; g.type = mujoco.mjtGeom.mjGEOM_BOX
g.size = SIZE; g.pos = [.5, .3, .15]; g.quat = [.99, 0, 0, .141]   # not zero, or MuJoCo ignores later changes
# gripper under the flange, as simple boxes: (distance from flange, half sizes) in metres, estimated from video of the real arm
GRIP = [("adapter", .0185, (.037, .037, .0185)), ("gripper", .0805, (.036, .031, .0435)), ("fingers", .1465, (.026, .011, .0225))]
tb = sp.body("tool0")
for n, z, h in GRIP:
    q = tb.add_geom(); q.name = n; q.type = mujoco.mjtGeom.mjGEOM_BOX; q.size = h; q.pos = [0, 0, z]
m = sp.compile(); d = mujoco.MjData(m); B = m.geom("box").id
links = [i for i in range(m.ngeom) if i != B and m.geom_bodyid[i] > 1 and (m.geom_type[i] == mujoco.mjtGeom.mjGEOM_MESH or m.geom(i).name in [g[0] for g in GRIP])]
def clear(x, y, yaw=0., poses=None, first=False):
    """smallest distance arm to box over the whole run (metres, below 0 = inside) and where it happens"""
    m.geom_pos[B] = [x, y, SIZE[2]]; m.geom_quat[B] = [np.cos(yaw/2), 0, 0, np.sin(yaw/2)]; best = (9., -1, "")
    for k, q in enumerate(Q if poses is None else poses):
        d.qpos[:] = q; mujoco.mj_kinematics(m, d)
        for l in links:
            v = mujoco.mj_geomDistance(m, d, l, B, 1., None)
            if v < best[0]: best = (float(v), k, m.body(m.geom_bodyid[l]).name)
        if first and best[0] <= 0: break
    return best
y = ly + .05
while clear(lx, y)[0] < GAP: y += .002
if __name__ == "__main__":
    nom = clear(lx, y); print(f"{len(rows)} recorded positions. Box at x {lx*100:.1f} y {y*100:.1f} cm. Normal check: {nom[0]*100:.1f} cm free ({nom[2]})")
    assert clear(1.2, 1.2)[0] > .5 and abs(clear(lx, ly)[0]) < .2
    rng = np.random.default_rng(SEED); res = []
    for s in LEVELS:
        a, b, c = rng.uniform(-s/100, s/100, RUNS), rng.uniform(-s/100, s/100, RUNS), rng.uniform(-.17, .17, RUNS)
        v = [clear(lx+p, y+q, w)[0] for p, q, w in zip(a, b, c)]; n = sum(x <= 0 for x in v)
        res.append(dict(cm=s, runs=RUNS, crashes=n, tries=[[round(float(z), 5) for z in t] for t in zip(a, b, c, v)])); print(f"box up to {s} cm (and 10 deg) off: {n} of {RUNS} crash")
    # worst case instead of luck: every direction, every turn up to 10 deg, how far may the box move?
    yaws = np.linspace(-.17, .17, 9); dirs = np.linspace(0, 2*np.pi, 24, endpoint=False); room = 0.
    for r in np.arange(0, .031, .001):
        w = min(clear(lx+r*np.cos(t), y+r*np.sin(t), c)[0] for t in dirs for c in yaws)
        if r*1000 % 5 == 0 or w <= 0: print(f"  moved {r*100:.1f} cm the worst way: {w*100:.2f} cm left")
        if w <= 0: break
        room = float(r)
    say = np.floor(room*200 + 1e-9)/2; print(f"wiggle room: {room*100:.1f} cm, we say {say} cm (rounded down to half a cm)")
    push = [dict(cm=k/10, clear=clear(lx, y-k/1000)[0]) for k in range(0, 31, 5)]; print("straight at the arm:", ", ".join(f"{p['cm']} cm -> {p['clear']*100:.1f}" for p in push))
    if len(sys.argv) > 3:
        hit = clear(lx, y-.03, poses=ALL, first=True); near = nom; d.qpos[:] = ALL[near[1]]; mujoco.mj_kinematics(m, d)
        m.geom_pos[B] = [lx, y, SIZE[2]]; m.geom_quat[B] = [1, 0, 0, 0]; mujoco.mj_kinematics(m, d); ft = np.zeros(6)
        mujoco.mj_geomDistance(m, d, next(l for l in links if m.body(m.geom_bodyid[l]).name == near[2]), B, 1., ft)
        fr = []
        for q in ALL: d.qpos[:] = q; mujoco.mj_kinematics(m, d); fr.append([[round(float(z), 5) for z in (*d.xpos[b], *d.xquat[b])] for b in range(1, m.nbody)])
        json.dump(dict(box=dict(x=lx, y=y, half=SIZE), nominal=nom, levels=res, room=room, say=say, push=push, crash3=dict(frame=hit[1], part=hit[2]), near=dict(frame=near[1], part=near[2], clear=near[0], p=ft[:3].tolist(), q=ft[3:].tolist()), t=T.tolist(), bodies=[m.body(b).name for b in range(1, m.nbody)], frames=fr), open(sys.argv[3], "w"))
