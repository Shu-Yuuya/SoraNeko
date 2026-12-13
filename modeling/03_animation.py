import numpy as np,struct,base64,json,re
from pathlib import Path
from scipy.spatial.transform import Rotation
b=Path('SoraRig.glb').read_bytes()
l=struct.unpack_from('<I',b,12)[0]
g=json.loads(b[20:20+l]);buf=bytearray(b[28+l:])
def add(val,kind,byte=False):
 a=np.asarray(val,dtype='u1' if byte else '<f4')
 i=len(g['accessors']);v=len(g['bufferViews'])
 g['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=a.nbytes))
 g['accessors'].append(dict(bufferView=v,componentType=5121 if byte else 5126,count=len(a),type=kind))
 if kind=='SCALAR':g['accessors'][i].update(min=[float(a.min())],max=[float(a.max())])
 buf.extend(a.tobytes());buf.extend(bytes(-len(buf)%4));return i
def read(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
 return np.frombuffer(bytes(buf[v['byteOffset']:v['byteOffset']+v['byteLength']]),'<f4').reshape(-1,3)
def delta(d):
 i=add(d,'VEC3');a=np.array(d,dtype='f4')
 g['accessors'][i].update(min=a.min(0).tolist(),max=a.max(0).tolist())
 return dict(POSITION=i)
def track(anim,node,path,ti,output):
 anim['channels'].append(dict(sampler=len(anim['samplers']),target=dict(node=node,path=path)))
 anim['samplers'].append(dict(input=ti,output=output,interpolation='LINEAR'))
idle=g['animations'][0];pet=dict(name='Sora_Pet',channels=[],samplers=[]);g['animations'].append(pet)
t=np.linspace(0,8,161);pt=np.linspace(0,2.4,49)
ti=add(t,'SCALAR');pi=add(pt,'SCALAR')
ease=lambda u:np.clip(u,0,1)**2*(3-2*np.clip(u,0,1))
happy=ease(pt/.35)*ease((2.4-pt)/.65)
shut=ease(pt/.2)*ease((2.4-pt)/.45)
blink=sum(ease((t-c+.1)/.1)*ease((c+.15-t)/.15) for c in [1.1,4.05,4.4,7.25])
for i in (20,21,31,32):
 m=g['meshes'][i];p=m['primitives'][0];P=read(p['attributes']['POSITION'])*10
 a=.055;R=np.array([[np.cos(a),np.sin(a),0],[-np.sin(a),np.cos(a),0],[0,0,1]])
 scale=np.array([.837,.867,.88]);Q=(P-[0,2.49,.303])@R.T/scale+[0,2.36,.22]
 x,y,z=Q.T;u=(abs(x)-.391)/.216
 def front(x,y):
  v=(y-2.36)/.82;r=(1-v*v)**.425
  return .22+.818*r*np.sqrt(1-(x/(.964*r*(1-.105*v)))**2)+.146*np.exp(-((v+.36)/.33)**2-(x/.37)**2)
 arc=2.414-.062*u*u+.015*u
 lash=i in (21,32)
 if lash:
  cy=y.reshape(-1,8).mean(1).repeat(8);cz=z.reshape(-1,8).mean(1).repeat(8)
  closed=np.stack([x,arc+y-cy,front(x,arc)+.015+z-cz],1)
 else:
  closed=np.stack([x,arc,front(x,arc)-.034],1)
 p['targets']=[delta(((closed-Q)*scale@R)*.1)]
 names=['Blink']
 if not lash:
  f=1-(np.arange(len(x))//96/48)**2
  for dx,dy in [(.086*f,0*f),(0*f,.067*f)]:
   dz=front(x+dx,y+dy)-front(x,y)
   p['targets'].append(delta((np.stack([dx,dy,dz],1)*scale@R)*.1))
  names+=['LookX','LookY']
 m['extras']=dict(targetNames=names);m['weights']=[0]*len(names)
 for anim,idx,values in [(idle,ti,blink),(pet,pi,shut)]:
  W=np.zeros((len(values),len(names)));W[:,0]=values
  track(anim,i,'weights',idx,add(W.flatten(),'SCALAR'))
for idx in g['skins'][0]['joints']:
 name=g['nodes'][idx]['name']
 if name=='Head':angles=[-14+3*np.sin(pt*7),3*np.sin(pt*5),9*np.sin(pt*4)]
 elif name=='Neck':angles=[-5,0,0]
 elif name.startswith('Ear'):angles=[-14,0,(-1 if name.endswith('L') else 1)*(17+4*np.sin(pt*8))]
 elif name in ['Tail05','Tail06','Tail07']:angles=[0,5*np.sin(pt*6),-11]
 else:continue
 q=Rotation.from_euler('xyz',np.stack(np.broadcast_arrays(*angles,pt)[:3],1)*happy[:,None],degrees=True).as_quat()
 track(pet,idx,'rotation',pi,add(q,'VEC4'))
g['asset']['generator']='Sora Rig';g['buffers'][0]['byteLength']=len(buf)
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
out=struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN')+buf
Path('SoraTouch.glb').write_bytes(out)
