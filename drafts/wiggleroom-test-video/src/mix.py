# voice + self-made music + effects -> assets/raw.wav (48 kHz stereo, 30 s). Every test run is one tick; a crash is a low one.
import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;N=SR*30;t=np.arange(N)/SR;rng=np.random.default_rng(11)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=SR,output='sos'),x);hp=lambda x,f:sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
def rd(p):
    x,r=sf.read(p,always_2d=True);assert r==SR,(p,r);return np.repeat(x,2,1) if x.shape[1]==1 else x[:,:2]
def put(b,x,at,g=1.):
    i=int(at*SR);n=min(len(x),N-i)
    if n>0:b[i:i+n]+=x[:n]*g
VO=[.5,3.7,8.05,12.9,14.5,20.4,25.95];vo=np.zeros((N,2))
for k,a in enumerate(VO):
    r=rd(f'vo/t{k+1}.wav');x=hp(r.T,80).T;x=x/np.sqrt((x[np.abs(x)>.01]**2).mean())*.115;put(vo,np.tanh(x*1.4)/1.4*1.1,a);print(k+1,a,'->',round(a+len(r)/SR,2))
f=lambda m:440*2**((m-69)/12);bed=np.zeros((N,2))
def pluck(m,g,at,pan=0.,dec=5.):          # marimba-like: sine + 4th partial
    n=int(1.1*SR);tt=np.arange(n)/SR;x=(np.sin(2*np.pi*f(m)*tt)+.28*np.sin(2*np.pi*f(m)*3.93*tt)*np.exp(-tt*22))*np.exp(-tt*dec)*np.clip(tt/.002,0,1);put(bed,np.stack([x*(1-pan),x*(1+pan)],1),at,g)
def sub(m,a,b,g):
    n=int((b-a)*SR);tt=np.arange(n)/SR;x=(np.sin(2*np.pi*f(m)*tt)+.35*np.sin(4*np.pi*f(m)*tt))*np.clip(tt/.3,0,1)*np.clip((b-a-tt)/.4,0,1);put(bed,np.repeat(x[:,None],2,1),a,g)
# 120 bpm figure in A minor; opens to C major when the answer is found; silence at the crash
B=.25
def fig(a,b,notes,g):
    k=0
    while a+k*B<b-.01:pluck(notes[k%len(notes)],g*(1 if k%4==0 else .62),a+k*B,.35*(-1)**k);k+=1
fig(.0,3.5,[69,76,72,76,81,76,72,76],.030);sub(45,0,3.6,.035)
fig(3.5,7.1,[69,75,72,75,78,75,72,75],.033);sub(39,3.5,7.2,.045)
fig(8.1,12.85,[57,69,64,69,60,72,64,69],.042);sub(41,8,10.6,.045);sub(43,10.4,12.9,.05)
sub(45,12.9,14.5,.05)
fig(14.5,20.5,[72,79,76,79,84,79,76,79],.034);sub(48,14.4,17.6,.045);sub(53,17.4,20.6,.045)
fig(20.5,26,[65,72,69,72,76,72,69,72],.034);sub(41,20.4,23.3,.045);sub(43,23.2,26.1,.05)
for m,d in((60,0),(67,.03),(72,.06),(76,.09),(84,.12)):pluck(m,.06,26.05+d,0,1.6)
sub(48,26,30,.05)
env=lp(np.abs(vo).max(1),6);bed*=(1/(1+11*np.clip(env,0,None)))[:,None]
fx=np.zeros((N,2));S=lambda n:rd(f'sfx/{n}.wav')
for n,a,g in[('servo',.3,.07),('ok',1.8,.22),('whoosh',3.3,.12),('click',4.8,.25),('whoosh',4.8,.12),('servo',5.5,.09),('hit',7.17,.55),('down',7.3,.2),('whoosh',7.95,.2),('land',12.9,.35),('whoosh',14.25,.16),('shim',14.6,.16),('ding',16.35,.2),('tick',18.75,.2),('whoosh',20.15,.12),('whoosh',25.8,.16),('sting',26.05,.2)]:put(fx,S(n),a,g)
D=json.load(open('src/scene-data.json'))['tries'];T0,T1=8.7,12.6;tk=np.zeros((N,2))
def blip(fr,dec,n=.05):
    tt=np.arange(int(n*SR))/SR;return np.sin(2*np.pi*fr*tt)*np.exp(-tt*dec)*np.clip(tt/.0008,0,1)
hi,lo=blip(2100,160),blip(170,45,.12)*1.6+blip(900,200,.12)*.4
for i,x in enumerate(D):
    a=T0+(T1-T0)*(i/len(D))**(1/1.9);p=.6*np.sin(i*2.4);s=lo if x[3]<=0 else hi;put(tk,np.stack([s*(1-p),s*(1+p)],1),a,(.05 if x[3]<=0 else .028)*(1.5-.8*i/len(D)))
fx+=tk
ir=rng.standard_normal((int(.45*SR),2))*np.exp(-np.arange(int(.45*SR))/SR*12)[:,None];ir/=np.sqrt((ir**2).sum());wet=np.stack([fftconvolve(hp(fx[:,c]+.2*vo[:,c]+.5*bed[:,c],250),ir[:,c])[:N]for c in(0,1)],1)
m=vo+bed*1.5+fx+wet*.16;m*=np.clip((30-t)/.35,0,1)[:,None];m=np.tanh(m/np.abs(m).max()*1.15);sf.write('assets/raw.wav',m*.8,SR,subtype='PCM_24')
