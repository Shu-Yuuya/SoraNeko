import numpy as np, json,struct
from skimage.measure import marching_cubes
from pathlib import Path
for chin in [False,True]:
 name='ChinScratch' if chin else 'HeadPat'
 step=.017
 origin=np.array([-.62,-.65,-.59])
 x,y,z=np.ogrid[-.62:1.15:step,-.65:.8:step,-.59:.65:step]
 def ball(p,r):
  return (np.sqrt(sum(((v-c)/s)**2 for v,c,s in zip((x,y,z),p,r)))-1)*min(r)
 def sm(a,b,k):return np.minimum(a,b)-np.maximum(k-abs(a-b),0)**2/(4*k)
 def seg(a,b,r,s):
  d=np.subtract(b,a);t=np.clip(sum((v-u)*w for v,u,w in zip((x,y,z),a,d))/np.dot(d,d),0,1)
  return np.sqrt(sum((v-u-t*w)**2 for v,u,w in zip((x,y,z),a,d)))-r-t*(s-r)
 def finger(pts,r=.077):
  global f
  g=2
  for i in range(len(pts)-1):g=sm(g,seg(pts[i],pts[i+1],r-i*.004,r-(i+1)*.004),.014)
  f=sm(f,g,.023)
 if not chin:
  f=ball((.295,.173,0),(.348,.133,.314))
  for i,end in enumerate([-.255,-.41,-.456,-.39]):
   u=(i-1.5)*.15
   finger([(.18,.16,u*.84),(.006,.151,u),(end*.56,.113,u*1.065),(end,.037,u*1.08)],.081 if i else .07)
  finger([(.406,.142,.161),(.278,.103,.292),(.166,.043,.38),(.045,.003,.425)],.098)
  f=sm(f,seg((.38,.185,0),(.675,.28,0),.172,.154),.04)
  X=x-.666;Y=y-.27;q=.29
 else:
  f=ball((.403,-.295,.004),(.292,.183,.307))
  for i in range(3):
   u=-.22+i*.145
   finger([(.338,-.29,u),(.139,-.338,u),(.061,-.237,u),(.155,-.166,u)],.082)
  finger([(.307,-.289,.204),(.051,-.283,.22),(-.09,-.174,.207),(-.066,-.051,.199)],.085)
  finger([(.484,-.236,.167),(.383,-.155,.307),(.221,-.136,.337),(.126,-.174,.307)],.098)
  f=sm(f,seg((.5,-.297,0),(.71,-.31,0),.174,.153),.04)
  X=x-.723;Y=y+.31;q=-.08
 u=X*np.cos(q)+Y*np.sin(q);v=Y*np.cos(q)-X*np.sin(q)
 theta=np.arctan2(z,v)
 rad=np.sqrt((v*1.12)**2+z*z)
 cuff=np.sqrt(np.maximum(abs(u)-.097,0)**2+np.maximum(rad-.173-.006*np.cos(theta*22),0)**2)-.047
 f=np.minimum(f,cuff)
 P,F,N,_=marching_cubes(f,0,spacing=[step]*3,gradient_direction='ascent',allow_degenerate=False)
 P+=origin
 if (np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])*N[F[:,0]]).sum()<0:F=F[:,::-1]
 X,Y,Z=P.T;X=X-(.723 if chin else .666);Y=Y-(-.31 if chin else .27);U=X*np.cos(q)+Y*np.sin(q)
 C=np.tile([1.,.913,.799],(len(P),1));C[U>-.141]=[.22,.52,.56];C[(U>-.097)&(U<-.066)]=[.98,.71,.35]
 C[U>.107]=[.18,.412,.46]
 g=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[0])],nodes=[dict(name=name,mesh=0)],meshes=[dict(name=name,primitives=[dict(attributes=dict(POSITION=0,NORMAL=1,COLOR_0=2),indices=3,material=0)])],materials=[dict(pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.85))],accessors=[],bufferViews=[])
 buf=bytearray()
 for i,D in enumerate([P*.1,N,C**2.2,F.flatten()]):
  D=D.astype('<u2' if i==3 else '<f4')
  g['accessors'].append(dict(bufferView=i,type='SCALAR' if i==3 else 'VEC3',componentType=5123 if i==3 else 5126,count=len(D),**(dict(min=D.min(0).tolist(),max=D.max(0).tolist()) if not i else {})))
  g['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=D.nbytes))
  buf+=D.tobytes();buf+=bytes(-len(buf)%4)
 g['buffers']=[dict(byteLength=len(buf))]
 J=json.dumps(g).encode();J+=b' '*(-len(J)%4)
 Path(name+'.glb').write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(J)+len(buf),len(J),b'JSON')+J+struct.pack('<I4s',len(buf),b'BIN')+buf)
 print(name,len(P),len(F),N.min(),N.max())
