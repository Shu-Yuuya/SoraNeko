"""Run in project root. Decode Freesound 753525 HQ preview as stereo PCM16 753525.wav first."""
from scipy.io.wavfile import read,write
from scipy.signal import butter,sosfiltfilt
import numpy as np
from scipy.ndimage import maximum_filter1d,gaussian_filter1d
sr,y=read('753525.wav')
assert sr==44100 and y.shape[1]==2
x=sosfiltfilt(butter(2,85,fs=sr,btype='highpass',output='sos'),y.astype(float)/32768,axis=0)
preview=[]
for i,(start,end) in enumerate([(1.128,1.688),(7.087,7.731),(23.92,24.413),(2.081,2.639),(27.93,28.615),(25.194,25.842),(3.315,3.952),(29.962,30.639),(8.94,9.556)]):
 q=x[round(start*sr):round(end*sr)].copy()
 t=np.arange(len(q))/sr
 fade=lambda t:np.sin(np.clip(t,0,1)*np.pi/2)**2
 q*= (fade(t/.029)*fade((t[-1]-t)/.052))[:,None]
 # Attenuate only isolated high transients. Shared lookahead preserves stereo balance.
 peak=maximum_filter1d(np.max(abs(q),axis=1),1103)
 threshold=7*np.sqrt(np.mean(q*q))
 gain=np.minimum(1,threshold/np.maximum(peak,1e-7))**.77
 q*=gaussian_filter1d(gain,99)[:,None]
 q*=min(.092/np.sqrt(np.mean(q*q)),.92/np.max(np.abs(q)))
 v=np.int16(q*32767)
 write('assets/audio/lick%d.wav'%i,sr,v)
 preview.extend([v,np.zeros((10584,2),np.int16)])
 print(i,round(20*np.log10(np.sqrt(np.mean(q*q))),2),round(np.max(np.abs(q)),2),round(t[np.argmax(np.max(abs(q),axis=1))],2))
write('SoraTasting.wav',sr,np.concatenate(preview))
