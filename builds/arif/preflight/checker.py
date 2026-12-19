"""Preflight checker: plays a robot plan in simulation and says if it is safe, and why.
Geometry and fixed rules decide. No language model is used in this file.
Robot: KUKA LBR iisy 11 R1300 model (kuka_robot_descriptions, Apache-2.0) in MuJoCo.
The hand, table, object, gripper and the rules below are our own examples, not from a safety standard."""
import math, os, threading, time
import numpy as np, mujoco

HERE = os.path.dirname(os.path.abspath(__file__))
NEAR, VMAX = 0.20, 0.25   # within 20 cm of a hand, at most 0.25 m/s
TOUCH = 0.05              # never closer than 5 cm to a hand, at any speed
OBJ = 0.02                # never closer than 2 cm to an object
JOINT_SPEED = 200         # degrees per second: the lowest joint speed limit in the robot model
LIM = np.radians([(-185,185),(-230,50),(-150,150),(-180,180),(-110,110),(-220,220)])
START, FL0 = np.array([.50,-.50]), 0.28   # pick place, flange height (carried box is 1 cm above the table)
HAND0, OBJ_SIZE = (.735,.02), (.06,.06,.10)   # object: 12 x 12 x 20 cm
DEFAULT = dict(to=[.50,.50], lift=.091, pull=0., T=2.0)

W = np.array([.86,.05,.055])
def _f(y0,y1,y2,x1,x2,r): return [((.775,y0,.048),(x1,y1,.050),r),((x1,y1,.050),(x2,y2,.018),r*.92)]
HAND = _f(-.005,-.018,-.026,.728,.692,.0105)+_f(.018,.012,.009,.716,.676,.011)+_f(.041,.040,.041,.718,.680,.0108)+_f(.062,.068,.073,.733,.702,.0095)
HAND += [((.85,.018,.048),(.805,-.032,.036),.0145),((.805,-.032,.036),(.768,-.048,.022),.012)]
HAND += [(tuple(W),(.780,y,.044),.0195) for y in (.002,.020,.040,.056)]+[(tuple(W),(1.02,.075,.075),.029)]
HAND += [((1.00,.072,.074),(1.42,.16,.13),.043)]
ease = lambda u: u**3*(10-15*u+6*u*u)

class Checker:
    def __init__(s):
        s.lock = threading.Lock()
        sp = mujoco.MjSpec.from_file(os.path.join(HERE,"model","iisy11.urdf")); G = mujoco.mjtGeom
        def geom(b,name,t,**k):
            g = b.add_geom(); g.name, g.type = name, t
            for a,v in k.items(): setattr(g,a,v)
        wb = sp.worldbody
        geom(wb,"table",G.mjGEOM_BOX,size=[.62,.80,.02],pos=[.42,0,-.021])
        geom(wb,"object",G.mjGEOM_BOX,size=list(OBJ_SIZE),pos=[0,9,OBJ_SIZE[2]])
        for i,(a,b,r) in enumerate(HAND): geom(wb,f"hand{i}",G.mjGEOM_CAPSULE,fromto=[*a,*b],size=[r,0,0])
        tb = sp.body("tool0")
        for nm,sz,ps in [("adapter",[.037,.037,.0185],[0,0,.0185]),("grip",[.036,.031,.0435],[0,0,.0805]),("fingers",[.026,.011,.0225],[0,0,.1465]),("box",[.05,.05,.05],[0,0,.22])]: geom(tb,nm,G.mjGEOM_BOX,size=sz,pos=ps)
        s.m = m = sp.compile(); s.d = mujoco.MjData(m); s.tool = m.body("tool0").id
        s.drawn = [m.body(n).id for n in ('base_link','link_1','link_2','link_3','link_4','link_5','link_6','tool0')]   # the parts the screen draws
        s.robot = [g for g in range(m.ngeom) if m.geom_bodyid[g]>0]; s.hand = [m.geom(f"hand{i}").id for i in range(len(HAND))]
        s.table, s.obj = m.geom("table").id, m.geom("object").id; s.hand_pos = m.geom_pos[s.hand].copy()
        for s.sg in (-1,1):
            q,err = s._ik(s._point(DEFAULT,0),np.radians([45.,-60,100,0,50,0]),300)
            if err<1e-3 and abs(q[5])<.2: s.q0 = q; break
        else: raise RuntimeError("no start pose")

    def _ik(s,p,q,n=60):
        m,d = s.m,s.d; q = q.copy()
        for _ in range(n):
            d.qpos[:] = q; mujoco.mj_kinematics(m,d); mujoco.mj_comPos(m,d)
            jp,jr = np.zeros((3,m.nv)),np.zeros((3,m.nv)); mujoco.mj_jacBody(m,d,jp,jr,s.tool)
            e1 = p-d.xpos[s.tool]; a = math.atan2(p[1],p[0]); c,n_ = s.sg*math.cos(a),s.sg*math.sin(a)
            Re = np.column_stack([[c,n_,0],[n_,-c,0],[0,0,-1]])@d.xmat[s.tool].reshape(3,3).T
            e2 = .5*np.array([Re[2,1]-Re[1,2],Re[0,2]-Re[2,0],Re[1,0]-Re[0,1]])
            if np.linalg.norm(e1)<1e-5 and np.linalg.norm(e2)<1e-4: break
            J = np.vstack([jp,jr]); q = np.clip(q+J.T@np.linalg.solve(J@J.T+1e-5*np.eye(6),np.r_[e1,e2]),LIM[:,0],LIM[:,1])
        return q,np.linalg.norm(e1)+np.linalg.norm(e2)

    @staticmethod
    def _point(pl,t):
        """Where the gripper is at time t: a turn from start to goal, lifted and pulled in on the way."""
        A,B = START,np.array(pl["to"]); u = ease(min(1,max(0,t/pl["T"]))); a0,a1 = math.atan2(A[1],A[0]),math.atan2(B[1],B[0])
        th = a0+(a1-a0)*u; k = math.sin(math.pi*u); kk = min(1,k*2.2); r = np.hypot(*A)*(1-u)+np.hypot(*B)*u-pl["pull"]*k
        return np.array([r*math.cos(th),r*math.sin(th),FL0+pl["lift"]*(1-(1-kk)**2)])

    def _scene(s,hand,obj):
        s.m.geom_pos[s.hand] = s.hand_pos+([hand[0]-HAND0[0],hand[1]-HAND0[1],0] if hand else [9,0,0])   # hand None: nobody at the table
        s.m.geom_pos[s.obj] = [obj[0],obj[1],OBJ_SIZE[2]] if obj else [0,9,OBJ_SIZE[2]]

    def _run(s,pl,hand,obj,N=120,keep=False,stop=False):
        s._scene(hand,obj); m,d = s.m,s.d; q = s.q0.copy(); prev = None; ft = np.zeros(6); dt = pl["T"]/N
        contact = None; near = dict(table=(9.,),object=(9.,),hand=(9.,)); bad = {}; frames = []; vpeak = 0.
        def flag(k,i,**x): bad.setdefault(k,dict(i=i,**x))
        for i in range(N+1):
            t = i*dt; q,err = s._ik(s._point(pl,t),q); h = 1e-3
            v = float(np.linalg.norm(s._point(pl,min(pl["T"],t+h))-s._point(pl,max(0,t-h)))/(min(pl["T"],t+h)-max(0,t-h))); vpeak = max(vpeak,v)
            if err>2e-3:   # the arm can't get there: nothing after this point means anything
                bad["joints"] = dict(i=i,kind="reach")
                if keep: frames.append(frames[-1] if frames else [[round(float(z),5) for z in (*d.xpos[b],*d.xquat[b])] for b in s.drawn])
                break
            lim = (q<=LIM[:,0]+1e-6)|(q>=LIM[:,1]-1e-6)
            if lim.any(): flag("joints",i,kind="limit",joint=int(np.argmax(lim))+1)
            if prev is not None:
                w = np.degrees(np.abs(q-prev))/dt
                if w.max()>JOINT_SPEED: flag("joints",i,kind="speed",joint=int(np.argmax(w))+1)
            prev = q.copy()
            def gap(name,others,skip=0):
                best = (9.,None,None)
                for g in s.robot:
                    if m.geom_bodyid[g]<=skip: continue
                    for o in others:
                        x = mujoco.mj_geomDistance(m,d,g,o,min(.6,best[0]) if best[0]<9 else .6,ft)
                        if x<best[0]: best = (float(x),ft[:3].tolist(),ft[3:].tolist())
                if best[0]<near[name][0]: near[name] = (*best,i,v)
                return best[0]
            if gap("table",[s.table],1)<=0: flag("table",i)
            if obj:
                x = gap("object",[s.obj])
                if x<OBJ: flag("object",i)
                if x<=0: contact = i if contact is None else contact
            x = gap("hand",s.hand) if hand else 9.
            if x<TOUCH: flag("hand",i,kind="close")
            elif x<NEAR and v>VMAX: flag("hand",i,kind="fast")
            if keep: frames.append([[round(float(z),5) for z in (*d.xpos[b],*d.xquat[b])] for b in s.drawn])
            if stop and bad: break
        out = dict(no_hand=not hand,contact=contact,safe=not bad,bad=bad,vpeak=round(vpeak,3),plan=pl)
        out["near"] = {k:dict(cm=round(n[0]*100,1),p=n[1],q=n[2],i=n[3],v=round(n[4],2)) for k,n in near.items() if len(n)>1}
        if keep: out["frames"] = frames; out["path"] = [[round(float(z),4) for z in s._point(pl,i*dt)-[0,0,.22]] for i in range(N+1)]
        return out

    @staticmethod
    def why(r):
        """One plain sentence per problem. Fixed templates, so the words always match the numbers."""
        n,b,o = r["near"],r["bad"],[]
        if "table" in b: o.append("It hits the table.")
        if "joints" in b:
            j = b["joints"]; o.append({"reach":"The arm can't reach that far.","limit":f"Joint {j.get('joint')} goes past its limit.","speed":f"Joint {j.get('joint')} has to turn too fast."}[j["kind"]])
        if "object" in b: c = n["object"]["cm"]; o.append("It hits the object." if c<=0 else f"It passes only {c:.0f} cm from the object.")
        if "hand" in b:
            h = n["hand"]; c = h["cm"]; o.append("It hits your hand." if c<=0 else f"It passes {c:.0f} cm from your hand"+(", too fast." if h["v"]>VMAX else ". That is too close."))
        if o: return o
        if r.get("no_hand"): return ["It stays clear of the table"+(" and the object." if "object" in n else "."),"The camera sees no hand."]
        c = n.get("hand",{}).get("cm",60); slow = c<NEAR*100
        return [f"It slows down and stays {int(c)} cm from your hand." if slow else f"It stays at least {int(min(c,60))} cm from your hand."]

    def check(s,plan,hand=HAND0,obj=None):
        with s.lock:
            t = time.perf_counter(); r = s._run({**DEFAULT,**plan},hand,obj,keep=True); r["ms"] = round((time.perf_counter()-t)*1000); r["why"] = s.why(r); return r

    def fix(s,plan,hand=HAND0,obj=None):
        """Try small changes to the way between start and goal, cheapest first, until one passes the full check."""
        with s.lock:
            t = time.perf_counter(); pl = {**DEFAULT,**plan}; n = 0
            base = max(pl["lift"],.03); cand = sorted((math.hypot(2*l,k),l,k) for l in range(0,31,2) for k in range(-4,41,2))
            rounds = [(1,cand)]+[(x,[c for c in cand if c[1]%6==0 and c[2]%4==0]) for x in (2.5,5)]
            for slow,cs in rounds:
                for _,l,k in cs:
                    p = dict(pl,lift=round(base+l*.01,3),pull=round(max(pl["pull"],0)+k*.01,3),T=pl["T"]*slow); n += 1
                    if not s._run(p,hand,obj,24,stop=True)["safe"]: continue
                    r = s._run(p,hand,obj,keep=True)
                    if r["safe"]: r.update(found=True,tries=n,ms=round((time.perf_counter()-t)*1000),why=s.why(r)); return r
            return dict(found=False,safe=False,tries=n,ms=round((time.perf_counter()-t)*1000),why=["No safe path found. Move your hand or the object."])
