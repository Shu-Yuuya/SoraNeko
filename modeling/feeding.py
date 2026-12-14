# Run from project root with Cat eating noisily (Wikimedia MP3 transcode)
# decoded as stereo 44100 Hz PCM16 meal.wav. Requires scipy and numpy.
import numpy as np
from scipy.io import wavfile as wf
from scipy.signal import resample_poly,butter,sosfiltfilt
sr,y=wf.read('meal.wav')
x=resample_poly(y.mean(axis=1),80,147)
x=sosfiltfilt(butter(3,[210,8900],fs=24000,btype='bandpass',output='sos'),x)
clips=[]
for i,t in enumerate([6.57,7.99,10.18,11.04,22.19,24.14]):
 a=x[round(t*24000):round(t*24000)+14880].copy()
 a*=np.minimum(1,np.minimum(np.arange(len(a))/600,np.arange(len(a))[::-1]/1700))**2
 a=np.tanh(.20*a/np.sqrt(np.mean(a*a)))*.87
 print(i, np.argmax(np.abs(a))/24000, ''.join(' .:+=%!#'[int(v)] for v in np.clip(16*np.sqrt((a.reshape(31,-1)**2).mean(1)),0,7)))
 wf.write('assets/audio/lick%d.wav'%i,24000,np.int16(a*32767))
 clips.extend([a,np.zeros(3800)])
wf.write('SoraEating.wav',24000,np.int16(np.concatenate(clips)*32767))
