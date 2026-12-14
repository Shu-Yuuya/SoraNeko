import numpy as np, wave
from pathlib import Path
from scipy.signal import butter,sosfilt
root=Path(__file__).resolve().parents[1]/'assets/audio'
rng=np.random.default_rng(221)
sr=24000
def save(name,x,p):
 with wave.open(str(root/(name+'.wav')),'wb') as f:
  f.setparams((1,2,sr,0,'NONE',''))
  f.writeframes(np.int16(x*p*32767/max(abs(x))).tobytes())
for i in range(3):
 t=np.arange(9000)/sr
 noise=lambda lo,hi:sosfilt(butter(2,[lo,hi],fs=sr,btype='band',output='sos'),rng.normal(size=len(t)))
 x=noise(650,3200)*np.exp(-((t-.065)/.031)**2)*.24
 for start,hz,amp,dec in [(.052,590,.31,.025),(.089,940,1,.019),(.105,1380,.46,.014),(.155,580,.24,.038),(.21,720,.16,.022)]:
  u=np.maximum(t-start-rng.uniform(-.004,.004),0)
  v=u/dec
  x+=amp*(1-np.exp(-u*1500))*np.exp(-v)*(np.sin(2*np.pi*hz*rng.uniform(.88,1.13)*(u+.83*dec*(1-np.exp(-v))))+.55*noise(900,4700))
 save('lick'+str(i),x,.79)
beat=60/72
song=np.zeros(sr*40)
def note(m,b,vol,d=1):
 t=np.arange(sr*5)/sr
 w=2*np.pi*440*2**((m-69)/12)*t
 tone=sum(a*np.sin(w*n*(1+.00011*n*n))*np.exp(-t*(.9+.63*n)/d) for n,a in enumerate([0,1,.29,.12,.052,.025]))
 tone+=.19*np.sin(w*1.002)*np.exp(-2*t/d)
 y=vol*tone*(1-np.exp(-t*125))*np.minimum(1,(5-t)*4)
 ix=(np.arange(len(t))+round(sr*b*beat))%len(song)
 song[ix]+=y
chords=[[41,57,60,64],[40,55,59,62],[38,53,57,60],[43,53,57,59],[36,52,55,59],[45,55,60,64],[38,53,57,60],[43,55,59,62],[41,57,60,64],[40,55,59,62],[45,55,60,64],[43,55,59,62],[41,57,60,64],[40,55,60,64],[38,53,57,60],[43,53,59,62]]
mel=[[72,76,79],[74,71],[69,72,76],[74],[67,71,72],[76,72],[69,65,69],[67],[72,76,81],[79,74],[76,72,69],[71,74],[72,69],[67,64,67],[69,72,74],[71,67]]
for i,(ch,line) in enumerate(zip(chords,mel)):
 for j,m in enumerate(ch):note(m,3*i+[0,1,1.52,2.03][j],.35 if j==0 else .2,1.35)
 for j,m in enumerate(line):note(m,3*i+[.03,1.55,2.08][j],.56 if j==0 else .39,1.07)
for lag in [.077,.133,.231,.351]:song+=.145*np.roll(song,int(sr*lag))
save('window-seat',song,.68)
