"""Lantern cat. Reuse Sora's rig and animation channels, rebuild mesh streams."""
from pathlib import Path
import numpy as np, json,struct
from numpy import sin,cos,pi,sqrt
b=Path('SoraTouch.glb').read_bytes()
l=struct.unpack_from('<I',b,12)[0]
g=json.loads(b[20:20+l]);raw=b[28+l:]
A=g['accessors'];V=g['bufferViews']
chunks=[raw[v['byteOffset']:v['byteOffset']+v['byteLength']] for v in V]
def read(i):return np.frombuffer(chunks[i],'<f4').reshape(-1,3).astype(float)
def put(i,d):
 a=A[i];d=np.asarray(d,{5126:'<f4',5123:'<u2',5121:'u1'}[a['componentType']])
 assert np.isfinite(d).all()
 chunks[i]=d.tobytes();a['count']=len(d)
 if 'min' in a or a['type']=='VEC3':
  a.update(min=d.min(0).reshape(-1).tolist(),max=d.max(0).reshape(-1).tolist())
def rgb(s):return np.array(list(bytes.fromhex(s)))/255
def mix(a,b,v):return rgb(a)+(rgb(b)-rgb(a))*np.clip(v,0,1)[...,None]
def unit(x):return x/np.maximum(np.linalg.norm(x,axis=-1,keepdims=True),1e-10)
def grid(m,n):
 i=np.arange(m*n).reshape(m,n);j=np.roll(i,-1,1)
 return np.stack([i[:-1],i[1:],j[:-1],j[:-1],i[1:],j[1:]],-1).reshape(-1,3)
def geo(p,c,reverse=False):
 m,n=p.shape[:2];p=p.reshape(-1,3);f=grid(m,n)
 if reverse:f=f[:,::-1]
 if isinstance(c,str):c=rgb(c)
 return p,f,np.broadcast_to(c.reshape(-1,3),p.shape)
def ell(o,r,c,m=22,n=40):
 t,a=np.meshgrid(np.linspace(-pi/2,pi/2,m),np.arange(n)*2*pi/n,indexing='ij')
 return geo(o+np.stack([cos(t)*cos(a),sin(t),cos(t)*sin(a)],-1)*r,c)
def tube(points,r,c,n=10):
 p=np.array(points);d=unit(np.gradient(p,axis=0));u=[unit(np.cross(d[0],np.eye(3)[np.argmin(abs(d[0]))]))]
 for v in d[1:]:u.append(unit(u[-1]-v*np.dot(v,u[-1])))
 u=np.array(u);w=np.cross(d,u);a=2*pi*np.arange(n)/n
 q=p[:,None,:]+np.broadcast_to(r,(len(p),))[:,None,None]*(u[:,None,:]*cos(a)[None,:,None]+w[:,None,:]*sin(a)[None,:,None])
 return geo(q,c,True)
def join(*items):
 p=[];f=[];c=[];k=0
 for x,y,z in items:p.append(x);f.append(y+k);c.append(z);k+=len(x)
 return np.vstack(p),np.vstack(f),np.vstack(c)
def mesh(i,name,obj,joint=None,targets=None):
 p,f,c=obj;assert len(p)<65536
 M=g['meshes'][i];M['name']=g['nodes'][i]['name']=name+str(i)
 pr=M['primitives'][0];a=pr['attributes']
 n=np.zeros_like(p);d,e,h=p[f].transpose(1,0,2);norm=np.cross(e-d,h-d)
 for col in f.T:np.add.at(n,col,norm)
 n=unit(n);n[np.linalg.norm(n,axis=1)<.1]=[0,1,0]
 put(a['POSITION'],p*.1);put(a['NORMAL'],n);put(a['COLOR_0'],c**2.2);put(pr['indices'],f.ravel())
 if joint is not None:
  J=np.zeros((len(p),4));W=J.copy();J[:,0]=joint;W[:,0]=1
  put(a['JOINTS_0'],J);put(a['WEIGHTS_0'],W)
 if targets:
  for t,q in zip(pr['targets'],targets):put(t['POSITION'],(q-p)*.1)
# Rounded pear body, heavier short paws and a long, slender curling tail.
for i in range(14):
 m=g['meshes'][i];pr=m['primitives'][0]
 p=read(pr['attributes']['POSITION'])*10;f=np.frombuffer(chunks[pr['indices']],'<u2').reshape(-1,3).astype(int)
 x,y,z=p.T
 if i==0:
  x*=1.08+.12*cos((y-.7)*2.8);z[:]=-.15+(z+.15)*1.07
 if i==1:
  rings=p.reshape(51,26,3);mid=rings.mean(1,keepdims=True)
  rings[:]=mid+(rings-mid)*.62
  y[:]-=.09*sin(pi*(np.arange(len(x))//26)/50)
 if i in (2,8):x*=1.02
 if i in (3,9,5,11):
  x[:]=x.mean()+(x-x.mean())*1.09;y[:]=.01+(y-.01)*1.23
 if i in (4,10):
  x[:]=x.mean()+(x-x.mean())*.91
  z[:]+=.025
 if i in (6,7,12,13):y[:]*=1.2
 c=mix('171929','544953',.15+.37*y+.16*z)
 if i==1:c=mix('161727','464050',.27+.22*x+.28*z)
 if i in (6,7,12,13):c=np.tile(rgb('17141e'),(len(p),1))
 mesh(i,m['name'].rstrip('0123456789'),(p,f,c))
# Head, chin and two continuous ear shells
def facez(x,y):return .282+.85*sqrt(np.maximum(.001,1-(x/.963)**2-((y-2.51)/.849)**2))+.057*np.exp(-(x/.26)**2-((y-2.14)/.21)**2)
t,a=np.meshgrid(np.linspace(-pi/2,pi/2,90),np.arange(152)*pi/76,indexing='ij')
x=.963*cos(t)*cos(a);y=2.51+.849*sin(t);z=.282+.85*cos(t)*sin(a)
z+=.057*np.exp(-(x/.26)**2-((y-2.14)/.21)**2)*(sin(a)>0)
c=mix('211e2c','68595d',.41+.46*sin(t)-.14*cos(a))
mesh(15,'Face',geo(np.stack([x,y,z],-1),c),5)
for s,k,j in [(-1,16,6),(1,27,16)]:
 t,a=np.meshgrid(np.linspace(0,1,29),np.arange(56)*pi/28,indexing='ij')
 w=(1-t)**.67
 x=s*(.57+.448*t+.24*w*cos(a));y=2.956+(.507-.066*s)*t-.323*w*cos(a)
 z=.235-.196*t+.251*w*sin(a)
 c=mix('3f3543','80696a',.38+.55*t-.22*cos(a))
 mesh(k,'Ear',geo(np.stack([x,y,z],-1),c,s>0),j)
 def ear(u,v):
  w=(1-u)**.67
  return np.stack([s*(.57+.448*u+.24*w*v),2.956+(.507-.066*s)*u-.323*w*v,.235-.196*u+.251*w*sqrt(1-v*v)+.009],-1)
 u,v=np.meshgrid(np.linspace(.17,.90,28),np.arange(40)*2*pi/40,indexing='ij')
 v=.69*cos(v)*np.sin((u-.17)/.73*pi)**.48
 mesh(k+1,'Petal',geo(ear(u,v),mix('64743e','ced575',.46-.54*v+.14*u)),j)
 for d in [0,1]:
  u=np.linspace(.285,.80,19)
  mesh(k+2+d,'Silk',tube(ear(u,(.48-d*.18)*np.sin((u-.17)/.73*pi)**.48),.018*np.sin(np.linspace(0,pi,19)), 'ede5c3'),j)
# Oversized ivory eyes, chocolate irises, two catchlights. Independent blink and gaze targets.
for s,k in [(-1,20),(1,31)]:
 def eye(blink=0,dx=0,dy=0):
  parts=[]
  for n,(cx,cy,rx,ry,col) in enumerate([(0,0,.377,.465,'ffffef'),(-s*.035,.051,.235,.282,'423335'),(-s*.034,.079,.166,.199,'2a2127'),(.061-s*.034,.157,.079,.085,'fff8df'),(-.091-s*.034,-.042,.024,.026,'e7c8a2')]):
   t,a=np.meshgrid(np.linspace(0,1,18),np.arange(64)*pi/32,indexing='ij')
   X=cx+rx*t*cos(a)+(dx*.11 if n else 0);Y=cy+ry*t*sin(a)+(dy*.113 if n else 0)
   x=s*.405+X;y=2.608+Y*(1-blink)+blink*(.037-.095*(X/.37)**2)
   depth=.018+.097*(1-(X/.372)**2-(Y/.462)**2)+n*.005
   z=facez(x,y)+depth*(1-blink)-.014*blink
   c=mix('d8bf9f','fffdf4',.65+1.12*Y) if not n else (mix('87634a','392d33',.5+2.1*Y) if n==1 else col)
   parts.append(geo(np.stack([x,y,z],-1),c))
  return join(*parts)
 mesh(k,'Iris',eye(),5,[eye(1)[0],eye(dx=1)[0],eye(dy=1)[0]])
 def lid(b):
  t=np.linspace(-1,1,44);x=.405*s+.347*t;y=2.608+(1-b)*.457*sqrt(1-t*t)+b*(.037-.095*t*t)
  return tube(np.stack([x,y,facez(x,y)+.022],-1),(.008+.015*b)*np.sin(np.linspace(0,pi,len(x)))**.45,'191620')
 mesh(k+1,'Lash',lid(0),5,[lid(1)[0]])
 t=np.linspace(0,1,20);x=s*.081*t;y=2.15-.018*sin(t*pi)+.012*t
 mesh(k+2,'Smile',tube(np.stack([x,y,facez(x,y)+.008],-1),.007,'181421'),5)
mesh(38,'Nose',ell([0,2.238,1.135],[.052,.038,.033],'345465'),5)

# Short flared travelling cape with lined lapels and vermilion piping
def cape(t,a):
 r=.565+.458*t+.041*sin(7*a)*t*t
 return np.stack([r*sin(a),1.954-.813*t+.041*cos(6*a)*t,.103+r*cos(a)*(.952-.186*t*np.maximum(cos(a),0)**2)],-1)
def limit(t):return .078+.56*t
t,u=np.meshgrid(np.linspace(0,1,36),np.arange(166)*2*pi/166,indexing='ij')
a=limit(t)+(pi-limit(t))*(1-cos(u))
p=cape(t,a)
# True open seam with a narrow turned inner surface
d=np.stack([sin(a),np.zeros_like(t),cos(a)],-1)
p-=.033*d*(sin(u)<0)[:,:,None]
c=mix('211d28','504039',.4+.3*cos(5*a)+.17*t)
c[sin(u)<0]=rgb('bb9985')
mesh(14,'Mantle',geo(p,c,True),3)
red='c63819';gold='ffbc59'
for s,k in [(-1,23),(1,34)]:
 t,u=np.meshgrid(np.linspace(.018,.99,30),np.arange(20)*pi/10,indexing='ij')
 a=s*(limit(t)+.084*(1+cos(u)))
 p=cape(t,a)+np.stack([sin(a),np.zeros_like(a),cos(a)],-1)*(.018+.007*sin(u))[:,:,None]
 mesh(k,'Lapel',geo(p,mix('b89b8b','fff2da',.52+.42*cos(u))),3)
 t=np.linspace(.015,.993,39)
 lines=[tube(cape(t,s*(limit(t)+.17)),.022,red),tube(cape(t,s*limit(t)),.013,'732818')]
 a=s*np.linspace(.64,pi,80)
 lines.append(tube(cape(np.full_like(a,.961),a),.024,red))
 for v in np.linspace(.24,.92,6):
  t=np.linspace(v-.038,v+.037,5);lines.append(tube(cape(t,s*(limit(t)+np.linspace(.095,.244,5)))+[0,0,.024],.013,'da4a23'))
 mesh(k+1,'Piping',join(*lines),3)
# Collar clasp, loops and knotted cords
t=np.linspace(0,2*pi,44)
clasp=[ell([0,1.781,.824],[.084,.077,.048],gold),ell([0,1.781,.861],[.046,.048,.03],'942518')]
for s in [-1,1]:
 for d in [-1,1]:
  x=s*(.106+.085*cos(t));y=1.78+d*(.057+.047*cos(t))+.055*sin(t)
  clasp.append(tube(np.stack([x,y,.83+.014*sin(2*t)],-1),.018,'db3a22'))
 u=np.linspace(0,1,18)
 clasp.append(tube(np.stack([s*(.054+.095*u),1.76-.247*u,.82+.064*u],-1),.017,red))
 clasp.append(ell([s*.148,1.52,.882],[.029,.036,.026],gold))
mesh(25,'Knot',join(*clasp),3)
# A silk cord slopes down the right temple
a=np.linspace(-.57,1.81,72)
p=np.stack([.67+.293*sin(a),2.52+.831*cos(a),.31+.205*sin(a)],-1)
x=p[:,0];y=p[:,1]
p[:,2]=np.where(((x/.963)**2+((y-2.51)/.849)**2)<1,facez(x,y)+.016,p[:,2])
mesh(26,'Cord',tube(p,.027,'d6411b'),5)
mesh(36,'Charm',join(ell([.998,2.29,.53],[.068,.071,.063],gold),ell([1.035,2.18,.53],[.092,.116,.043],'99632e'),tube(np.array([[1.036,2.26,.58],[1.097,2.18,.58],[1.036,2.10,.58],[.975,2.18,.58],[1.036,2.26,.58]]),.013,'ffda88')),5)
t=np.linspace(0,1,17)
mesh(37,'Tassel',join(ell([1.07,2.034,.52],[.05,.056,.047],red),*[tube(np.stack([1.067+.112*t+.017*d*t,2.089-.321*t+.011*d*t,.526+.015*sin(4*t+d)],-1),.016*(1-.48*t),['a72c15','f4732c','d04618'][d%3]) for d in range(-3,4)]),5)
out=bytearray()
for v,chunk in zip(V,chunks):
 v.update(byteOffset=len(out),byteLength=len(chunk));out.extend(chunk);out.extend(bytes(-len(out)%4))
g['buffers'][0]['byteLength']=len(out)
g['asset']['generator']='Sora | Lantern'
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
Path('Lantern.glb').write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(out),len(j),b'JSON')+j+struct.pack('<I4s',len(out),b'BIN\0')+out)
