from pathlib import Path
import struct,base64,json,re
import numpy as np
from scipy.spatial.transform import Rotation
b=Path('Sora.glb').read_bytes()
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
nodes=g['nodes'];base=len(nodes);piv=[];ids={}
def bone(name,parent,x,y,z):
 k=len(piv);ids[name]=k;r=np.array([x,y,z])*.1;piv.append(r)
 if parent is not None:
  par=ids[parent];nodes[base+par].setdefault('children',[]).append(base+k);r=r-piv[par]
 nodes.append(dict(name=name,translation=r.tolist()))
bone('Root',None,0,0,0)
bone('Hips','Root',0,.54,-.45)
bone('Spine','Hips',0,.99,-.18)
bone('Chest','Spine',0,1.41,.06)
bone('Neck','Chest',0,1.84,.18)
bone('Head','Neck',0,2.12,.254)
for s,side in [(-1,'.R'),(1,'.L')]:
 bone('Ear'+side,'Head',s*.51,2.87+s*.028,.244)
 bone('EarTip'+side,'Ear'+side,s*.644,3.37+s*.038,.189)
 bone('Shoulder'+side,'Chest',s*.29,1.45,.23)
 bone('Elbow'+side,'Shoulder'+side,s*.327,.92,.451)
 bone('Wrist'+side,'Elbow'+side,s*.293,.344,.623)
 bone('FrontPaw'+side,'Wrist'+side,s*.293,.172,.782)
 bone('Thigh'+side,'Hips',s*.46,.703,-.445)
 bone('Knee'+side,'Thigh'+side,s*.642,.49,.138)
 bone('Hock'+side,'Knee'+side,s*.665,.183,-.015)
 bone('HindPaw'+side,'Hock'+side,s*.67,.169,.339)
tail=read(g['meshes'][1]['primitives'][0]['attributes']['POSITION']).reshape(51,26,3).mean(1)*10
rings=[0,7,14,21,28,35,42,47,50]
for i,r in enumerate(rings):bone('Tail%02d'%i,'Hips' if not i else 'Tail%02d'%(i-1),*tail[r])
mats=np.tile(np.eye(4),(len(piv),1,1));mats[:,3,:3]=-np.array(piv)
g['skins']=[dict(name='Sora seated rig',inverseBindMatrices=add(mats,'MAT4'),skeleton=base,joints=list(range(base,len(nodes))))]
g['scenes'][0]['nodes'].append(base)
for i,m in enumerate(g['meshes']):
 nodes[i]['skin']=0
 a=m['primitives'][0]['attributes'];P=read(a['POSITION'])*10;x,y,z=P.T
 if i in [1,2,8]:
  y[:]=np.maximum(y,0)+np.maximum(.09-abs(y),0)**2/.36
  v=g['bufferViews'][g['accessors'][a['POSITION']]['bufferView']]
  buf[v['byteOffset']:v['byteOffset']+v['byteLength']]=(P*.1).astype('<f4').tobytes()
  g['accessors'][a['POSITION']].update(min=(P*.1).min(0).tolist(),max=(P*.1).max(0).tolist())
 side='.R' if x.mean()<0 else '.L'
 J=np.zeros((len(x),4),int);W=np.zeros(J.shape);W[:,0]=1
 def chain(names,val,knots):
  t=np.interp(val,knots,np.arange(len(names)));k=np.minimum(t.astype(int),len(names)-2)
  f=t-k;f=f*f*(3-2*f)
  idx=np.array([ids[n] for n in names])
  J[:,0]=idx[k];J[:,1]=idx[k+1];W[:,0]=1-f;W[:,1]=f
 def rigid(name):J[:,0]=ids[name]
 if i==0:chain(['Hips','Spine','Chest','Neck'],y,[.64,1.16,1.62,2.23])
 elif i==1:chain(['Tail%02d'%k for k in range(len(rings))],np.arange(len(x))//26,rings)
 elif i in [2,8]:chain([n+side for n in ['Thigh','Knee','Hock']],z-.65*y,[-.78,-.07,.265])
 elif i in [3,9]:chain(['Hock'+side,'HindPaw'+side],z,[.042,.38])
 elif i in [4,10]:chain([n+side for n in ['Wrist','Elbow','Shoulder']],y,[.25,.72,1.19])
 elif i<14:rigid('FrontPaw'+side)
 elif i==14:chain(['Spine','Chest','Neck'],y,[.78,1.52,2.25])
 elif i in [16,17,18,19,27,28,29,30]:chain(['Head','Ear'+side,'EarTip'+side],y,[2.78,3.025,3.43])
 else:rigid('Head')
 assert np.allclose(W.sum(1),1) and W.min()>=0
 a.update(JOINTS_0=add(J,'VEC4',True),WEIGHTS_0=add(W,'VEC4'))
anim=dict(name='Sora_Idle',samplers=[],channels=[]);g['animations']=[anim]
t=np.linspace(0,8,161);u=t*np.pi/4;ti=add(t,'SCALAR')
def rot(name,x=0,y=0,z=0):
 q=Rotation.from_euler('xyz',np.stack(np.broadcast_arrays(x,y,z,0*t)[:3],1),degrees=True).as_quat();q[-1]=q[0]
 anim['channels'].append(dict(sampler=len(anim['samplers']),target=dict(node=base+ids[name],path='rotation')))
 anim['samplers'].append(dict(input=ti,output=add(q,'VEC4'),interpolation='LINEAR'))
breath=np.sin(2*u)
rot('Chest',-1.45*breath)
rot('Neck',1.45*breath,5*np.sin(u),1.8*np.sin(2*u))
rot('Head',3.5*np.sin(2*u),14*np.sin(u),-6*np.sin(u))
for s,side in [(-1,'.R'),(1,'.L')]:
 pulse=sum(np.exp(-((t-c)/w)**2) for c,w in [(1.45+s*.13,.14),(1.85+s*.13,.11),(5.51+s*.36,.21)])
 rot('Ear'+side,-11*pulse,s*10*pulse,-s*14*pulse)
 rot('EarTip'+side,-6*pulse)
 rot('Shoulder'+side,1.45*breath)
for k in range(2,8):
 rot('Tail%02d'%k,(-2 if k in (2,3) else 0)*(1-np.cos(u)),(1.8 if k<5 else 3.7)*np.sin(2*u-k*.35)*np.sin(u/2)**2,(-6 if k>=5 else 0)*(1-np.cos(u)))
g['asset']['generator']='Sora Rig';g['buffers'][0]['byteLength']=len(buf)
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
out=struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN')+buf
Path('SoraRig.glb').write_bytes(out)
print(len(piv),len(out),len(anim['channels']))
