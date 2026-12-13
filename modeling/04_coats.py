from pathlib import Path
import numpy as np,json,base64,re,struct
from numpy import sin,cos,pi,exp
def rgb(h):return np.array(list(bytes.fromhex(h)))/255
def sat(t):return np.clip(t,0,1)
def mix(c,d,t):return c+(d-c)*sat(t)[:,None]
b=Path('SoraTouch.glb').read_bytes()
l=struct.unpack_from('<I',b,12)[0]
def view(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
 return np.frombuffer(buf,'<u2' if a['componentType']==5123 else '<f4',count=a['count']*(3 if a['type']=='VEC3' else 1),offset=v['byteOffset']).reshape(-1,3)
def color(h):return np.tile(rgb(h),(len(P),1))
cream=rgb('fff5df');orange=rgb('f39c4e');ginger=rgb('b95121');blue=rgb('7f91ad')
for bluecat,name in [(True,'BritishBlue'),(False,'AmericanTabby')]:
 g=json.loads(b[20:20+l]);buf=bytearray(b[28+l:])
 for i,m in enumerate(g['meshes']):
  pr=m['primitives'][0];a=pr['attributes'];V=view(a['POSITION']);N=view(a['NORMAL']);F=view(pr['indices']);K=view(a['COLOR_0'])
  P=V.astype(float)*10;C=K.astype(float)**(1/2.2)
  x,y,z=P.T;u=abs(x);side=np.sign(x.mean())
  if i==15:
   A=np.arange(len(x))%192*2*pi/192;h=np.arange(len(x))//192*pi/108-pi/2;v=sin(h);r=cos(h)**.85
   X=.964*r*cos(A)*(1-.105*v);Y=.82*v;Z=.818*r*sin(A)+.146*exp(-((v+.36)/.33)**2-(X/.37)**2)*(sin(A)>0)
   X+=(.144 if bluecat else .012)*cos(A)**5*r*(1-.4*v)
   Y-=(.05 if bluecat else .005)*cos(A)**6*r
   x[:]=X*.837*cos(.055)-Y*.867*sin(.055);y[:]=2.49+X*.837*sin(.055)+Y*.867*cos(.055);z[:]=Z*.88+.303
   U=abs(X);fr=sin(A)>0
   muzzle=np.hypot((U-.121)/.254,(v+.493)/.247)
   if bluecat:
    C=mix(rgb('71829f'),rgb('a2b1c9'),.33+.37*v+.14*sin(A))
    C=mix(C,rgb('c3ccdd'),(1.15-muzzle)*3*fr)
    C=mix(C,rgb('586983'),.21*exp(-((U-.4)/.27)**2-((v-.04)/.27)**2)*fr)
    C=mix(C,rgb('e1e3ed'),.5*exp(-((U-.43)/.14)**2-((v-.38)/.065)**2)*fr)
   else:
    C=mix(orange,rgb('ffcc76'),.21+.33*sin(A)-.26*v)
    band=np.maximum.reduce([(.067-abs(U-.114-.14*v))*45*sat((v-.29)*9),(.065-abs(U-.36-.27*v))*47*sat((v-.465)*8),(.05-abs(U-.197+.14*v))*36*sat((v-.55)*8)])
    stripe=np.maximum.reduce([.055-abs(v-(-.267+.30*(U-.59))),.053-abs(v-(-.455+.19*(U-.52))),.047-abs(v-(.22+.34*(U-.6)))])
    C=mix(C,ginger,np.maximum(band,40*stripe*sat((U-.59)*8))*fr)
    C=mix(C,ginger,(cos(13*A+.8*sin(6*v))-.55)*2.7*sat((v+.6)*3)*(~fr))
    blaze=np.maximum((.115-.35*v-U)*28,(-v-.63+.20*U)*26)
    C=mix(C,cream,np.maximum(blaze,(1.02-muzzle)*14)*fr)
  elif i==14:
   t=np.arange(len(x))//90*pi/28;angle=np.arange(len(x))%90*pi/45
   x[:]=(.728 if bluecat else .577)*sin(t)*cos(angle)
   y[:]=1.57-(.666 if bluecat else .563)*cos(t)
   z[:]=.178+(.678 if bluecat else .612)*sin(t)*sin(angle)
   C=mix(blue,rgb('b6c3d8'),.44*sin(angle)+.15) if bluecat else mix(orange,cream,(sin(angle)-.23)*8)
  elif i in (16,17,18,19,27,28,29,30):
   if bluecat:
    y[:]=2.875+(y-2.875)*.735
    x[:]=side*(.56+(u-.56)*.82)
   else:x[:]+=side*.045*sat((y-2.84)*2)
   if i in (16,27):C=mix(blue if bluecat else orange,rgb('475979') if bluecat else ginger,(y-2.8)*1.25)
   elif i in (17,28):C=mix(rgb('ffb7ae'),rgb('af6265'),(y-2.88)*1.35)
   else:C=color('c5d0e1' if bluecat else 'fff2d0')
  elif i in (20,31):
   R,G,B=C.T
   iris=(B-R>.10)&(G>R+.08)
   C[iris]=mix(rgb('aa5017') if bluecat else rgb('1b7758'),rgb('ffdf64') if bluecat else rgb('beef83'),(G[iris]-.39)*1.9)
  elif i==38:C=mix(rgb('422c45') if bluecat else rgb('aa4f4d'),rgb('765777') if bluecat else rgb('ff9990'),(y-2.24)*9)
  elif i==1:
   t=np.arange(len(x))//26/50
   cent=P.reshape(51,26,3).mean(1).repeat(26,0)
   P[:]=cent+(P-cent)*(.89 if bluecat else .68)
   y[:]-=(.04 if bluecat else .072)*sin(pi*t)
   C=mix(blue,rgb('566482'),t*.94) if bluecat else mix(orange,ginger,(cos(t*12*pi)-.39)*3)
   if not bluecat:C=mix(C,cream,(t-.888)*35)
  elif i<14:
   if i in (0,2,8):x[:]*=1.102 if bluecat else .957
   if bluecat:
    C=mix(rgb('6e819f'),rgb('9fadc1'),.27+.24*z+.18*y)
    if i in (6,7,12,13):C=color('465773')
   elif i in (3,5,9,11):C=color('fff5df')
   elif i in (6,7,12,13):C=color('b6805c')
   else:
    C=mix(orange,ginger,(cos(16*y+3*z+2*cos(7*x))-.43)*2.5)
    C=mix(C,cream,((.46-y)*17 if i in (4,10) else (z-.27-.52*abs(x))*10))
  if i==15:
   # short fur breaks and sculpted whisker pads
   w=sin(33*v+1.7*cos(4*A))*.55+sin(66*v-3*A)*.32+sin(95*v+4*A)*.13
   fluff=(.015 if bluecat else .032)*np.maximum(w,0)*cos(A)**8*exp(-((v+.36)/.36)**2)
   x[:]+=np.sign(X)*fluff
   y[:]-=fluff*.76
   z[:]+=(.015*exp(-((U-.198)/.11)**2-((v+.428)/.145)**2)-.009*exp(-((U-.39)/.15)**2-((v-.04)/.16)**2))*fr
   if bluecat:
    C=mix(rgb('52637f'),rgb('a5b6d0'),.42+.39*v+.245*sin(A))
    C=mix(C,rgb('c2cede'),.32*exp(-((U-.66)/.28)**2-((v+.32)/.18)**2)*fr)
    C=mix(C,rgb('d1d8e5'),.77*sat((1.2-muzzle+.033*w)*3.7)*fr)
    C=mix(C,rgb('485473'),.43*exp(-((U-.398)/.24)**2-((v-.058)/.23)**2)*fr)
    C=mix(C,rgb('e3ebf7'),.66*exp(-((U-.41)/.15)**2-((v-.39+.16*(U-.41))/.051)**2)*fr)
   else:
    C=mix(rgb('e67c35'),rgb('ffbf66'),.28+.48*sin(A)-.24*v)
    D=U+.006*sin(v*62+X*5)+.004*sin(v*113)
    band=np.maximum.reduce([(.018+.067*sat((v-.29)*3)-abs(D-.122-.14*v+.054*sin(7*v)))*43*sat((v-.301)*15),(.018+.059*sat((v-.42)*3)-abs(D-.33-.29*v+.038*sin(7*v)))*45*sat((v-.47)*12),(.041-abs(D-.16+.17*v))*42*sat((v-.54)*11)])
    stripe=np.maximum.reduce([(.041+.06*(U-.66))*sat((U-.55)*7)-abs(v+.253-.51*(D-.57)**2-.12*(D-.57)),.062*sat((U-.48)*5)-abs(v+.476-.19*(D-.52)),.043*sat((U-.55)*6)-abs(v-.19-.54*(D-.6))])
    C=mix(C,rgb('ad4625'),np.maximum(band,38*stripe)*fr)
    C=mix(C,ginger,(cos(13*A+.8*sin(6*v))-.55)*2.7*sat((v+.6)*3)*(~fr))
    C=mix(C,cream,np.maximum.reduce([(.088-.31*v-D)*40,(-v-.65+.20*D)*32,(1.07-muzzle+.026*w)*15])*fr)
    C=mix(C,cream,.85*exp(-((U-.42)/.175)**2-((v-.358+.22*(U-.41))/.05)**2)*fr)
   for cx,cy in [(.195,-.36),(.27,-.414),(.169,-.459)]:
    C=mix(C,rgb('514454'),.68*exp(-((U-cx)/.021)**2-((v-cy)/.024)**2)*fr)
   C+=.003*(sin(74*A+24*v)+.4*sin(125*X+19*v))[:,None]*r[:,None]
  if i==14:
   q=sin(t);h=cos(t)
   tuft=(.5+.5*cos(13*angle+1.7*h))**3*q**2*sat(h*2+.6)
   x[:]*=(.92+.09*h+.048*tuft)
   y[:]+=.13-.064*tuft+.095*q*cos(angle)**2
   z[:]+=(.026*tuft-.018)*sin(angle)
   C=mix(rgb('7286a6') if bluecat else orange,rgb('d3deed') if bluecat else cream,(.32+.4*sin(angle)+.17*h+.12*tuft) if bluecat else (sin(angle)-.16)*8)
   C*= (1-.19*sat(-h*1.6)-.055*(1-tuft))[:,None]
  if i in (20,31):
   t=np.arange(len(x))//96/48;ang=np.arange(len(x))%96*pi/48
   u1=t*cos(ang);v1=t*sin(ang)
   R=np.hypot((u1+.114)*1.24,(v1-.065)*.91)
   th=np.arctan2(v1-.065,u1+.114)
   C=mix(rgb('87380e') if bluecat else rgb('105653'),rgb('ffd26a') if bluecat else rgb('c6ee74'),.56-.78*v1+.056*sin(43*th)+.036*cos(69*th))
   C=mix(C,rgb('ffedac') if bluecat else rgb('e2ffc2'),.58*exp(-((R-.69)/.057)**2)*sat(-2*v1))
   C=mix(C,rgb('332535'),(R-.83)*16)
   C=mix(C,rgb('fff4de'),(R-.935)*30)
   C=mix(C,rgb('191625'),(.59-abs(u1+.119)*1.72-abs(v1-.04)**1.62)*35)
   C=mix(C,rgb('302333'),(t-.91+.031*v1)*26)
   C=mix(C,rgb('8a93bc'),.28*exp(-((v1-.37)/.18)**2)*sat((.9-t)*8))
   for cx,cy,rad in [(-.279,.332,.151),(-.083,.508,.053),(.241,-.42,.068)]:
    C=mix(C,rgb('ffffff'),(rad-np.hypot(u1*side-cx,v1-cy))*39+.41)
  if i in (17,28):
   C=mix(C,rgb('833d55'),.48*exp(-((u-.695)/.083)**2-((y-3.035)/.156)**2))
  if i in (18,19,29,30):
   z[:]+=.036;y[:]+=.045
  if i in (5,11,3,9):
   C=mix(C,rgb('bbcbe0') if bluecat else rgb('fffdfa'),.62*sat((z-.35)*2))
  if i==38:
   C=mix(C,rgb('fff3e9'),.6*exp(-((x+.023)/.027)**2-((y-2.274)/.013)**2))

  if np.max(abs(P-V*10))>.00001:
   V[:]=P*.1
   g['accessors'][a['POSITION']].update(min=V.min(0).tolist(),max=V.max(0).tolist())
   normals=np.zeros_like(P);A,B,D=P[F].transpose(1,0,2);faces=np.cross(B-A,D-A)
   for h in range(3):np.add.at(normals,F[:,h],faces)
   size=np.linalg.norm(normals,axis=1);good=size>1e-8;N[good]=normals[good]/size[good,None]
  K[:]=sat(C)**2.2
  if 'min' in g['accessors'][a['COLOR_0']]:g['accessors'][a['COLOR_0']].update(min=K.min(0).tolist(),max=K.max(0).tolist())
  assert np.isfinite(K).all() and np.isfinite(N).all()
 chunks=[bytes(buf[v['byteOffset']:v['byteOffset']+v['byteLength']]) for v in g['bufferViews']]
 def get(k):
  a=g['accessors'][k]
  return np.frombuffer(chunks[a['bufferView']],{5121:'u1',5123:'<u2',5126:'<f4'}[a['componentType']]).reshape(-1,4 if a['type']=='VEC4' else 3)
 def put(k,q):
  a=g['accessors'][k];q=q.astype(get(k).dtype)
  chunks[a['bufferView']]=q.tobytes();a['count']=q.size if a['type']=='SCALAR' else len(q)
  if 'min' in a:
   r=q.reshape(a['count'],-1);a.update(min=r.min(0).tolist(),max=r.max(0).tolist())
 for i in [0,1,2,3,4,5,8,9,10,11,14,16,17,18,19,27,28,29,30,38]:
  p=g['meshes'][i]['primitives'][0];a=p['attributes']
  P,N,C,J,W=[get(a[k]) for k in ('POSITION','NORMAL','COLOR_0','JOINTS_0','WEIGHTS_0')]
  F=get(p['indices'])
  edges,ix=np.unique(np.sort(F[:,[0,1,1,2,2,0]].reshape(-1,2),axis=1),axis=0,return_inverse=True)
  L,R=edges.T
  mid=lambda q:(q[L]+q[R])*.5
  delta=P[R]-P[L]
  dot=lambda a,b:(a*b).sum(1,keepdims=True)
  Q=mid(P)+(dot(delta,N[R])*N[R]-dot(delta,N[L])*N[L])*.125
  T=mid(N);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-8)
  P=np.vstack((P,Q));N=np.vstack((N,T));C=np.vstack((C,mid(C)))
  w=np.zeros((len(P),256),dtype='f')
  np.add.at(w,(np.arange(len(J))[:,None],J),W);w[len(J):]=mid(w)
  jj=np.argsort(-w,axis=1)[:,:4];ww=np.take_along_axis(w,jj,axis=1);ww/=ww.sum(1,keepdims=True)
  A,B,D=F.T;E,H,I=ix.reshape(-1,3).T+len(J)
  faces=np.stack([[A,E,I],[E,B,H],[I,H,D],[E,H,I]]).transpose(0,2,1).reshape(-1,3)
  assert np.isfinite(ww).all() and len(P)<65535
  x,y,z=P.T*10
  if not bluecat and i in (0,2,4,8,10,1):
   if i==1:
    t=np.r_[np.arange(len(J))//26/50,mid(np.arange(len(J))//26/50)]
    C=mix(orange,ginger,(cos(t*12*pi+.16*sin(y*16))-.26)*4)
    C=mix(C,cream,(t-.892)*49)
   else:
    arm=i in (4,10)
    phase=17*y+1.8*z+1.05*cos(8*x) if arm else 14*y+4*z+2.5*cos(6*x+2*z)
    C=mix(orange,ginger,(cos(phase+.12*sin(30*z))-.37)*3.3)
    C=mix(C,cream,(.475-y+.022*cos(18*x))*24 if arm else (z-.27-.52*abs(x))*10)
   C=sat(C)**2.2
  for k,q in zip(('POSITION','NORMAL','COLOR_0','JOINTS_0','WEIGHTS_0'),(P,N,C,jj,ww)):put(a[k],q)
  put(p['indices'],faces)
 buf=bytearray()
 for v,c in zip(g['bufferViews'],chunks):
  v.update(byteOffset=len(buf),byteLength=len(c));buf.extend(c);buf.extend(bytes(-len(buf)%4))
 g['buffers'][0]['byteLength']=len(buf)
 print(name,sum(g['accessors'][m['primitives'][0]['indices']]['count']//3 for m in g['meshes']))
 g['asset']['generator']='Sora '+name
 j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
 out=struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN')+buf
 Path(name+'Plus.glb').write_bytes(out)


