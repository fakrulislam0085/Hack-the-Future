# local voice (Kokoro, no cloud).  python src/voice.py [voice] [speed]
import sys,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
v=sys.argv[1] if len(sys.argv)>1 else"am_michael";sp=float(sys.argv[2]) if len(sys.argv)>2 else 1.05
d=os.path.expanduser("~/.cache/hyperframes/tts/");k=Kokoro(d+"models/kokoro-v1.0.onnx",d+"voices/voices-v1.0.bin")
for i,l in enumerate(open("vo/lines.txt",encoding="utf8").read().split("\n")):
    if not l.strip(): continue
    xs=[]
    for part in l.split("|"):          # "|" = short fixed pause instead of the voice's own long one
        x,r=k.create(part.strip(),voice=v,speed=sp,lang="en-gb" if v[0]=="b" else "en-us");x=resample_poly(x,48000//r,1);a=np.where(np.abs(x)>.006)[0];xs+=[x[max(0,a[0]-480):a[-1]+1400],np.zeros(8600)]
    x=np.concatenate(xs[:-1]);sf.write(f"vo/t{i+1}.wav",x,48000);print(i+1,round(len(x)/48000,2),l)
