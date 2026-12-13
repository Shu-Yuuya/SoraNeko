import numpy as np,json,struct,base64
from scipy.interpolate import PchipInterpolator as spline
from numpy import sin,cos,pi,exp,sqrt
def rgb(s):return np.array(list(bytes.fromhex(s)))/255.
def mix(a,b,t):return a+(b-a)*np.clip(t,0,1)
milk,cream,tan,cocoa,ink,pink=map(rgb,['fff6e4','efd4b3','c18f77','674554','251c32','ed9295'])
parts=[]
def mesh(name,P,F,C):
 P=np.array(P); F=np.array(F);C=np.broadcast_to(C,P.shape)
 N=np.zeros_like(P);a,b,c=P[F].transpose(1,0,2);n=np.cross(b-a,c-a)
 for i in range(3):np.add.at(N,F[:,i],n)
 F=F[np.linalg.norm(n,axis=1)>1e-11]
 N[np.linalg.norm(N,axis=1)<1e-10]=[0,1,0]
 N/=np.maximum(np.linalg.norm(N,axis=1)[:,None],1e-10)
 parts.append((name,P,N,C,F))
def grid(name,fn,m=16,n=32,flip=False):
 P=[];C=[];F=[]
 for i in range(m+1):
  for j in range(n):
   p,c=fn(i/m,j*2*pi/n);P.append(p);C.append(c)
   if i<m:
    a=i*n+j;b=i*n+(j+1)%n
    F.extend([[a,a+n,b],[b,a+n,b+n]])
 mesh(name,P,np.array(F)[:,::-1] if flip else F,C)
def ball(name,pos,r,col,m=14,n=24):
 def fn(t,a):
  h=t*pi-pi/2;p=np.array(pos)+np.array(r)*[cos(h)*cos(a),sin(h),cos(h)*sin(a)]
  return p,col(*p) if callable(col) else col
 grid(name,fn,m,n)
def loft(name,rows,col,m=22,n=32):
 f=spline(np.arange(len(rows)),rows)
 def fun(t,a):
  x,y,z,w,d=f(t*(len(rows)-1));p=[x+w*cos(a),y,z+d*sin(a)]
  return p,col(*p) if callable(col) else col
 grid(name,fun,m,n)
def strand(name,rows,col,m=16,n=10,axis=(0,0,1)):
 f=spline(np.arange(len(rows)),rows);df=f.derivative()
 def fn(t,a):
  u=t*(len(rows)-1);p=f(u);v=df(u)[:3]
  if np.linalg.norm(v)<1e-7:v=f(min(len(rows)-1,u+.001))[:3]-f(max(0,u-.001))[:3]
  v=v/np.linalg.norm(v);w=np.cross(v,axis);w/=np.linalg.norm(w);d=np.cross(w,v)
  return p[:3]+p[3]*(w*cos(a)+d*sin(a)),col(t) if callable(col) else col
 grid(name,fn,m,n)

milk,cream,tan,cocoa,ink=map(rgb,['fff4d9','ffdfa8','c99867','684936','2c2024'])
loft('Body',[(0,.055,-.32,0,0),(0,.14,-.34,.54,.65),(0,.6,-.31,.735,.86),(0,1,-.23,.68,.76),(0,1.52,.04,.535,.55),(0,1.99,.16,.48,.45),(0,2.25,.15,0,0)],lambda x,y,z:mix(cream,tan,.06+.24*(-z)+.10*(1-y)),30,42)
strand('Plume',[(0,.38,-.88,0),(.65,.33,-1,.18),(1.14,.28,-.63,.246),(1.33,.305,.02,.313),(1.24,.32,.73,.33),(.98,.27,1.17,.25),(.64,.23,1.29,.15),(.439,.348,1.28,0)],lambda t:mix(mix(cocoa,rgb('855839'),t),cream,(t-.77)*13),50,26,(0,1,0))
for s in (-1,1):
 ball('Haunch',[s*.554,.545,-.18],[.461,.589,.584],lambda x,y,z:mix(tan,cream,y*.8+.44))
 ball('Hind sock',[s*.669,.177,.35],[.269,.159,.395],milk)
 loft('Foreleg',[(s*.29,.09,.66,0,0),(s*.29,.23,.64,.192,.18),(s*.304,.53,.574,.158,.167),(s*.328,1,.442,.21,.24),(s*.29,1.43,.23,.238,.25),(s*.27,1.66,.18,0,0)],lambda x,y,z:mix(milk,mix(cocoa,tan,y*.36),38*(y-.31+.018*sin(x*62))),24,22)
 ball('Mitten',[s*.293,.177,.788],[.236,.171,.288],milk)
 for j in [-1,1]:
  strand('Toe',[(s*.293+j*.066,.085,1.016,0),(s*.293+j*.066,.165,1.065,.009),(s*.293+j*.062,.235,1.055,0)],tan,6,6)

def bib(t,a):
 rows=[(.58,0,.60,0),(.81,.328,.44,.385),(1.04,.558,.32,.56),(1.27,.683,.25,.678),(1.54,.795,.19,.734),(1.76,.796,.15,.704),(2.05,.66,.14,.53),(2.27,0,.15,0)]
 k=min(int(t*7),6);u=t*7-k
 y,w,z,d=np.array(rows[k])*(1-u)+np.array(rows[k+1])*u
 tooth=(1-abs((a*9/(2*pi)+.5+.5*(k%2))%1*2-1))**2
 tip=tooth*max(0,1-u) if 1<=k<=5 else 0
 if k<5:tip+=u*(1-abs((a*9/(2*pi)+.5+.5*((k+1)%2))%1*2-1))**2
 return [(w+.083*tip)*cos(a),y-.11*tip,z+(d+.035*tip)*sin(a)],mix(cream,milk,.23+.4*sin(a)+.16*tip)
grid('Mantle',bib,28,90)
Y=2.36;Z=.22
def puff(v):
 return np.interp(v,[-1,-.81,-.66,-.535,-.42,-.29,-.205,-.08,1],[0,.01,.125,.01,.173,.033,.111,0,0])
def head(t,a):
 v=sin((t-.5)*pi);r=max(0,1-v*v)**.425
 x=.964*r*cos(a)*(1-.105*v);y=Y+.82*v;z=Z+.818*r*sin(a)
 if z>Z:z+=.146*exp(-((v+.36)/.33)**2-(x/.37)**2)
 x+=puff(v)*cos(a)**11*np.clip(.76+3*sin(a),0,1)
 u=abs(x)
 edge=.57-.21*(u/.8)**4-.12*u+.028*cos(28*u)+.014*sin(111*x)
 low=-.70+.44*u+.03*sin(23*u)+.02*sin(90*u)
 mask=min(edge-v,v-low,sin(a)-.42+.035*cos(73*v))
 coat=mix(mix(cream,milk,.16),mix(cocoa,rgb('523a2d'),.48*exp(-((v+.42)/.32)**2-(x/.36)**2)),mask*48+.5)
 return [x,y,z],coat
grid('Face',head,108,192)
def front(x,y):
 v=(y-Y)/.82;r=(1-v*v)**.425
 return Z+.818*r*sqrt(max(0,1-(x/(.964*r*(1-.105*v)))**2))+.146*exp(-((v+.36)/.33)**2-(x/.37)**2)
for s in (-1,1):
 loft('Ear',[(s*.55,2.59,.16,0,0),(s*.576,2.78,.155,.374,.245),(s*.655,3.048,.129,.286,.202),(s*.784,3.408,.108,.123,.112),(s*.828,3.524,.09,.051,.058),(s*.836,3.55,.09,0,0)],lambda x,y,z:mix(tan,cocoa,(y-2.74)*2.3),12,14)
 loft('Petal',[(s*.63,2.842,.32,0,0),(s*.66,2.96,.316,.195,.062),(s*.745,3.18,.28,.121,.043),(s*.811,3.435,.199,0,0)],lambda x,y,z:mix(rgb('ae7554'),rgb('402820'),(y-2.95)*2),12,12)
 for i in range(2):
  strand('Ear silk',[(s*.52,2.8,.39,0),(s*(.565+i*.09),2.93,.4,.076),(s*(.621+i*.134),3.109-i*.079,.384,0)],milk,5,5)

 def eye(t,a):
  u=t*cos(a);v=t*sin(a);x=s*(.391+.216*u);y=2.385+.175*v*(1-.32*u*u)+.023*u-.011*u*u
  z=front(x,y)+.006+.061*(1-t*t)
  R=sqrt(((u+.114)*1.24)**2+((v-.065)*.91)**2)
  c=mix(rgb('47869d'),rgb('89e9ef'),.68-.75*v)
  c=mix(c,ink,(R-.858)*30)
  c=mix(c,rgb('fffaf0'),(R-.939)*30)
  c=mix(c,ink,(.54-abs(u+.119)*2.05-abs(v-.04)**1.5)*35)
  c=mix(c,ink,(t-.907+.031*v)*25)
  if (u+.292*s)**2+(v-.329)**2<.021 or (u-.193*s)**2+(v+.442)**2<.004:c=rgb('ffffff')
  return [x,y,z],c
 grid('Iris',eye,48,96,s<0)
 def line(name,pts,col,offset=.004):
  strand(name,[(s*x,y,front(x,y)+offset,w) for x,y,w in pts],col,24,8)

 line('Lash',[(.176,2.35,0),(.236,2.478,.012),(.346,2.546,.019),(.45,2.56,.021),(.555,2.493,.016),(.602,2.431,.012),(.658,2.45,0)],ink,.009)
 line('Smile',[(0,2.06,.011),(.008,2.009,.013),(.082,1.967,.013),(.177,1.984,.009),(.217,2.013,0)],ink,.009)
 for i in range(4):
  strand('Whisker',[(s*.242,2.09-i*.026,front(.242,2.09-i*.026)+.012,.003),(s*.63,2.129-i*.076,1.114,.004),(s*(1.24-i*.054),2.17-i*.157,.913,0)],milk,16,6)
loft('Nose',[(0,2.046,1.137,0,0),(0,2.091,1.141,.06,.046),(0,2.134,1.143,.092,.043),(0,2.158,1.135,0,0)],lambda x,y,z:mix(ink,rgb('423136'),(y-2.05)*10),12,16)


for name,P,N,C,F in parts:
 if name in ['Face','Ear','Petal','Ear silk','Iris','Lash','Smile','Whisker','Nose']:
  P[:]= (P-[0,2.36,.22])*[.837,.867,.88]+[0,2.49,.303]
  a=.055
  P[:,0:2]=(P[:,0:2]-[0,2.49])@[[cos(a),sin(a)],[-sin(a),cos(a)]]+[0,2.49]
  N[:,0:2]=N[:,0:2]@[[cos(a),sin(a)],[-sin(a),cos(a)]]
 if name=='Face':
  f=(abs(P[:,0])>.655)&(P[:,1]<2.49)
  N[f]=.17*N[f]+.83*(P[f]-[0,2.49,.303])
  N[f]/=np.linalg.norm(N[f],axis=1)[:,None]
 if name=='Mantle':
  P[:,1]+=.14
  N[:]=.42*N+.58*(P-[0,1.68,.21])
  N[:]/=np.linalg.norm(N,axis=1)[:,None]
 assert np.isfinite(N).all() and len(P)<65536
g=dict(asset=dict(version='2.0',generator='Sora Studio'),scene=0,scenes=[dict(nodes=[])],nodes=[],meshes=[],accessors=[],bufferViews=[],materials=[dict(doubleSided=True,pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.85))])
buf=bytearray()
def acc(v,k):
 a=np.array(v,dtype='<u2' if k=='SCALAR' else '<f4');i=len(g['accessors'])
 g['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=a.nbytes))
 g['accessors'].append(dict(bufferView=i,componentType=5123 if k=='SCALAR' else 5126,count=len(a),type=k,**(dict(min=a.min(0).tolist(),max=a.max(0).tolist()) if k=='VEC3' else {})))
 buf.extend(a.tobytes());buf.extend(bytes(-len(buf)%4));return i
for i,(name,P,N,C,F) in enumerate(parts):
 name+=str(i);g['scenes'][0]['nodes'].append(i);g['nodes'].append(dict(name=name,mesh=i))
 g['meshes'].append(dict(name=name,primitives=[dict(attributes=dict(POSITION=acc(P*.1,'VEC3'),NORMAL=acc(N,'VEC3'),COLOR_0=acc(C**2.2,'VEC3')),indices=acc(F.flatten(),'SCALAR'),material=0)]))
g['buffers']=[dict(byteLength=len(buf))]
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
b=struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN')+buf
open('Sora.glb','wb').write(b)
