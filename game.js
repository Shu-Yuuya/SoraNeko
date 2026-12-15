
const jp={"拖动空白处旋转":"背景をドラッグして回転","收起勺子":"スプーンをしまう","投喂":"おやつ","三文鱼来啦！":"サーモンだよ！","吃光啦，喵～":"ごちそうさま、にゃ～","♫ 音乐":"♫ 音楽","♫ 音乐关":"♫ 音楽オフ","音乐音量":"音楽の音量","猫咪品种":"猫種","伯曼猫":"バーマン","小黑猫":"黒ねこちゃん","橘白美短":"茶白アメショ","后空翻":"バク宙","起飞！":"ジャンプ！","看好了，只翻一次！":"見ててね、一回だけだよ！","稳稳落地！":"着地成功！","叫小空": "ソラを呼ぶ", "静音": "ミュート", "小空的音量": "ソラの音量", "摸摸头": "頭をなでる", "挠下巴": "あごをなでる", "击掌": "ハイタッチ", "逗猫棒": "猫じゃらし", "打个盹": "お昼寝", "设置与来源": "設定・クレジット", "动画进度": "アニメーションの再生位置", "关闭跟随": "視線追従をオフ", "暂停动作": "一時停止", "显示骨架": "ボーンを表示", "正面": "正面", "侧面": "横から", "复位": "視点を戻す", "关闭描边": "輪郭線をオフ", "自动旋转": "自動回転", "导出基础 GLB": "基本モデルを保存（GLB）", "实录来源 · Wikimedia Commons": "録音素材 · Wikimedia Commons", "摸头采用 Dan Crosby 的短叫，挠下巴采用 Tobias Puderer 的长叫。猫叫经剪辑、滤波、重采样及音量调整，录音改编沿用": "頭をなでたときの短い鳴き声は Dan Crosby、あごをかいたときの長い鳴き声は Tobias Puderer による録音です。鳴き声は切り出し、フィルター処理、リサンプリング、音量調整を行いました。加工後の音源にも同じライセンスを適用しています。", "· Mysid，公有领域。仅在打盹时播放，经过滤波与交叉淡化处理。": "· Mysid（パブリックドメイン）。フィルター処理とクロスフェードを施し、お昼寝のときだけ再生します。", "Sora · 静态预览": "Sora · 静止画プレビュー", "开启跟随": "視線追従をオン", "开启声音": "音をオン", "音频不可用": "音声を再生できません", "小空听到你啦": "ソラが気づいたよ", "轻点小空，叫醒它": "ソラをタップして起こそう", "摸头、挠下巴或碰前爪 · 拖动空白处旋转": "頭・あご・前足にタッチ · 背景をドラッグして回転", "收起逗猫棒": "猫じゃらしをしまう", "啪！和小空击掌了": "ソラとハイタッチ！", "小空抬起了下巴…": "ソラがあごを上げたよ", "叫醒小空": "ソラを起こす", "播放动作": "再生", "隐藏骨架": "ボーンを隠す", "开启描边": "輪郭線をオン", "暂停": "回転を止める", "小空陪伴 · Sora": "ソラといっしょ · Sora", "小空": "ソラ"},rev=new Map(Object.entries(jp).map(([a,b])=>[b,a]))
let lang=(navigator.language||'').startsWith('ja')?'ja':'zh'
try{let n=localStorage.getItem('sora-lang');if(n==='ja'||n==='zh')lang=n}catch{}
function tr(key){return lang==='ja'?(jp[key]||key):key}
function scoreText(n){return lang==='ja'?'前足の近くでじゃらしてね · キャッチ '+n+' 回':'移动绒球到前爪附近 · 已抓到 '+n+' 次'}
function translateText(v){
 let core=v.trim(),key=rev.get(core)||core
 if(/^移动绒球到前爪附近|^前足の近くでじゃらしてね/.test(core))return scoreText(core.match(/[0-9]+/)[0])
 return Object.hasOwn(jp,key)?v.replace(core,tr(key)):v
}
function setLang(n){
 lang=n;document.documentElement.lang=n==='ja'?'ja':'zh-CN'
 let walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(walker.nextNode()){
 let t=walker.currentNode;if(t.parentElement.tagName==='SCRIPT')continue
 let v=translateText(t.nodeValue);if(v!==t.nodeValue)t.nodeValue=v
 }
 document.title=tr('小空陪伴 · Sora')
 for(let e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',translateText(e.getAttribute('aria-label')))
 for(let l of ['zh','ja']){let b=document.getElementById(l+'Btn');b.setAttribute('aria-pressed',String(n===l));b.onclick=()=>setLang(l)}
 try{localStorage.setItem('sora-lang',n)}catch{}
}
setLang(lang)

let bytes=soraData['models/SoraTouch.glb'],len=new DataView(bytes.buffer).getUint32(12,true),j=JSON.parse(new TextDecoder().decode(bytes.slice(20,20+len))),start=len+28;
const breedFiles=[bytes,...[soraData['models/Lantern.glb'], soraData['models/AmericanTabbyPlus.glb']]]
const breedNames=['SoraTouch.glb','Lantern.glb','AmericanTabbyPlus.glb']
const breedSelect=document.getElementById('breed')
let breedIndex=0
save.onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([breedFiles[breedIndex]],{type:'model/gltf-binary'}));a.download=breedNames[breedIndex];a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
let gl=c.getContext('webgl',{antialias:true});
if(!gl){breedSelect.hidden=true;document.getElementById('audioBar').remove();document.querySelectorAll('footer button').forEach(b=>b.remove());c.style.background='center / contain no-repeat url(assets/preview.png)';document.querySelector('header').innerText=tr("Sora · 静态预览");document.querySelectorAll('details button:not(#save),#pad,#seek').forEach(e=>e.remove())}else{
let p=gl.createProgram();
function sh(t,s){let a=gl.createShader(t);gl.shaderSource(a,s);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a));gl.attachShader(p,a)}
sh(gl.VERTEX_SHADER,`attribute vec3 pos,n,col;uniform vec4 rot;uniform float edge,flatColor,fineCoat;uniform vec2 size;varying vec3 color;
vec3 turn(vec3 v){float z=v.x*rot.y+v.z*rot.x;return vec3(v.x*rot.x-v.z*rot.y,v.y*rot.z-z*rot.w,z*rot.z+v.y*rot.w);}
void main(){vec3 q=turn(pos*10.-vec3(.1,1.746,.12));gl_Position=vec4(q.xy*size,-q.z*.18,1.);vec3 N=turn(n);float L=dot(N,vec3(-.48,.78,.405));gl_Position.xyz+=edge*N*vec3(.013*size,-.00234);color=pow(col,vec3(.45455));
if(flatColor<.5){if(fineCoat>.5){color*=mix(vec3(.70,.645,.658),vec3(1.,.997,.985),smoothstep(-.135,.165,L));}else color*=L>.015?vec3(1.,.997,.985):vec3(.695,.627,.631);if(N.z<(fineCoat>1.5?.15:.28)&&L>.09)color=mix(color,vec3(1.,.957,.851),fineCoat>1.5?.36:.71);}
if(edge>.5)color=vec3(.173,.125,.141);}
`)
sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}');gl.linkProgram(p);gl.useProgram(p);gl.enable(gl.DEPTH_TEST);
for(let t of [gl.ARRAY_BUFFER,gl.ELEMENT_ARRAY_BUFFER]){gl.bindBuffer(t,gl.createBuffer());gl.bufferData(t,bytes.subarray(start),gl.DYNAMIC_DRAW)}
let loc=['pos','n','col'].map(x=>gl.getAttribLocation(p,x)),offset=i=>j.bufferViews[i].byteOffset;
let a=-.43,h=.125,z=1,spin=false,drag=false,x,y;
const skin=j.skins[0],bones=skin.joints.map(i=>j.nodes[i]),parents=bones.map((_,i)=>bones.findIndex(n=>n.children?.includes(skin.joints[i]))),anim=j.animations[0]
function data(i){let a=j.accessors[i],v=j.bufferViews[a.bufferView],T=a.componentType==5121?Uint8Array:Float32Array;return new T(bytes.buffer,start+v.byteOffset,v.byteLength/T.BYTES_PER_ELEMENT)}
const inv=data(skin.inverseBindMatrices),tracks=bones.map((n,i)=>{let ch=anim.channels.find(q=>q.target.node==skin.joints[i]);return ch?data(anim.samplers[ch.sampler].output):null})
let meshes,eyes
let world=[],playing=true,visibleRig=false,time=0,last=0
let elapsed=3,lookX=0,lookY=0,tx=0,ty=0,aim=false,stroking=false,followOn=true
const petAnim=j.animations[1],petMap=bones.map((_,i)=>{let ch=petAnim.channels.find(q=>q.target.node==skin.joints[i]);return ch?data(petAnim.samplers[ch.sampler].output):null})
function bindCoat(){
meshes=j.meshes.map(m=>{let A=m.primitives[0].attributes;return {pos:data(A.POSITION),norm:data(A.NORMAL),J:data(A.JOINTS_0),W:data(A.WEIGHTS_0),po:offset(A.POSITION),no:offset(A.NORMAL),P:new Float32Array(data(A.POSITION).length),N:new Float32Array(data(A.NORMAL).length)}})
eyes=[20,21,31,32].map(i=>({m:meshes[i],base:meshes[i].pos,targets:j.meshes[i].primitives[0].targets.map(x=>data(x.POSITION))}))
eyes.forEach(e=>e.m.pos=e.base.slice())
}
bindCoat()
function weights(anim){let c=anim.channels.find(c=>c.target.node==21);return data(anim.samplers[c.sampler].output)}
const idleBlink=weights(anim),petBlink=weights(petAnim)
const clamp=v=>Math.max(0,Math.min(1,v))
function sample(arr,t){let k=Math.floor(t*20),u=t*20-k;return arr[k]*(1-u)+(arr[k+1]||0)*u}
function express(t){
 let blink=Math.max(sample(idleBlink,t),elapsed<2.4?sample(petBlink,elapsed):0)
 blink=Math.max(blink,sleepMix,bliss,.52*bob);let dx=(lookX-.13*Math.sin(t*Math.PI/4)*Math.abs(lookX))*(1-blink),dy=lookY*(1-blink)
 for(let {m,base,targets:T} of eyes){
 for(let k=0;k<base.length;k++)m.pos[k]=base[k]+blink*T[0][k]+(T.length>1?dx*T[1][k]+dy*T[2][k]:0)
 // Follow the convex eye surface during partial blinks and diagonal gaze.
 if(breedIndex===1&&T.length>1){
  const side=Math.sign(base[0])
  for(let k=0;k<base.length;k+=3){
   const X=m.pos[k]*10,Y=m.pos[k+1]*10,U=X-side*.405
   const V=base[k+1]*10-2.608+dy*T[2][k+1]*10
   const surface=.282+.85*Math.sqrt(Math.max(.001,1-(X/.963)**2-((Y-2.51)/.849)**2))+.057*Math.exp(-((X/.26)**2)-((Y-2.14)/.21)**2)
   m.pos[k+2]=.1*(surface+(.018+.097*(1-(U/.372)**2-(V/.462)**2)+.005*Math.floor(k/(3*18*64)))*(1-blink)-.014*blink)
  }
 }
 }
}
function headPoint(){
 let M=world[5],X=M[3]*10-.1+.4*M[1],Y=M[7]*10-1.746+.4*M[5],Z=M[11]*10-.12+.4*M[9]
 let w=c.clientWidth,v=c.clientHeight,r=Math.min(w*.53,v*(v<550?.323:.37))*z*(1-pull)*.5
 return [w/2+r*(X*Math.cos(a)-Z*Math.sin(a)),v/2-r*(Y*Math.cos(h)-(X*Math.sin(a)+Z*Math.cos(a))*Math.sin(h)),r]
}
function pet(){gesture=under?1:0;handTime=0;unlock();elapsed=0;syncTouch();talk(under?'chin':'head');toggle(false);aim=false;heart.hidden=false}
rub.onclick=pet
follow.onclick=()=>{followOn=!followOn;follow.textContent=followOn?tr("关闭跟随"):tr("开启跟随")}
function pointer(e){
 let [cx,cy,r]=headPoint(),dx=(e.clientX-cx)/r,dy=(cy-e.clientY)/r
 let len=Math.max(1,Math.hypot(dx,dy))
 tx=.68*dx/len*Math.cos(a);ty=.72*dy/len;aim=true
 return (dx/.84)**2+(dy/.76)**2<1
}

const $=id=>document.getElementById(id), tip=$('tip'),fx=$('fx'),ctx=fx.getContext('2d')
const bank={lick6:soraData['audio/lick6.wav'],lick7:soraData['audio/lick7.wav'],lick8:soraData['audio/lick8.wav'],lick3:soraData['audio/lick3.wav'],lick4:soraData['audio/lick4.wav'],lick5:soraData['audio/lick5.wav'],music:soraData['audio/window-seat.wav'],lick0:soraData['audio/lick0.wav'],lick1:soraData['audio/lick1.wav'],lick2:soraData['audio/lick2.wav'],"hello": soraData['audio/hello.wav'], "wake": soraData['audio/wake.wav'], "paw": soraData['audio/paw.wav'], "play": soraData['audio/play.wav'], "hello2": soraData['audio/hello2.wav'], "caught": soraData['audio/caught.wav'], "purr": soraData['audio/purr.wav'], "head": soraData['audio/head.wav'], "chin": soraData['audio/chin.wav']}
const levels={"hello":[0.123,0.192,0.212,0.205,0.224,0.261,0.145,0.267,0.593,0.84,0.997,1.0,0.954,1.0,0.968,0.859,0.82,0.776,0.763,0.756,0.744,0.767,0.89,1.0,0.894,0.67,0.526,0.482,0.474,0.446,0.392,0.313,0.259,0.224,0.122,0.048,0.006],"wake":[0.069,0.102,0.141,0.222,0.284,0.881,1.0,1.0,1.0,0.988,0.942,0.958,0.982,1.0,0.982,0.977,0.983,0.936,0.873,0.812,0.779,0.783,0.801,0.834,0.852,0.864,0.785,0.665,0.625,0.581,0.57,0.541,0.504,0.457,0.418,0.406,0.359,0.26,0.2,0.089,0.07,0.052,0.024,0.004],"paw":[0.149,0.266,0.317,0.393,0.364,0.356,0.286,0.592,0.494,0.73,0.958,1.0,1.0,1.0,0.992,0.884,0.828,0.677,0.619,0.605,0.582,0.409,0.337,0.299,0.254,0.175,0.089,0.025,0.003],"play":[0.111,0.159,0.16,0.165,0.161,0.175,0.2,0.398,0.44,0.441,0.542,0.692,0.853,0.983,1.0,1.0,0.977,1.0,0.998,0.859,0.713,0.738,0.752,0.76,0.801,0.82,0.699,0.507,0.406,0.282,0.221,0.21,0.28,0.117,0.049,0.025,0.007],"hello2":[0.132,0.186,0.193,0.215,0.252,0.256,0.221,0.697,0.791,0.851,0.888,0.901,0.937,1.0,1.0,0.976,1.0,0.869,0.757,0.752,0.756,0.737,0.605,0.479,0.434,0.323,0.189,0.168,0.14,0.175,0.097,0.018],"caught":[0.101,0.264,0.16,0.27,0.541,0.802,0.925,0.968,0.944,0.941,0.883,0.852,0.874,0.859,0.901,1.0,1.0,1.0,0.866,0.613,0.365,0.269,0.217,0.236,0.206,0.163,0.074,0.0],"head":[0,0,0,0.07,0.414,0.8,0.925,0.968,0.944,0.941,0.883,0.852,0.874,0.859,0.901,1.0,1.0,1.0,0.866,0.613,0.365,0.269,0.217,0.236,0.206,0.163,0.074,0.0],"chin":[0.069,0.102,0.141,0.222,0.284,0.881,1.0,1.0,1.0,0.988,0.942,0.958,0.982,1.0,0.982,0.977,0.983,0.936,0.873,0.812,0.779,0.783,0.801,0.834,0.852,0.864,0.785,0.665,0.625,0.581,0.57,0.541,0.504,0.457,0.418,0.406,0.359,0.26,0.2,0.089,0.07,0.052,0.024,0.004]}
const muteBtn=$('muteBtn'),volume=$('volume'),callBtn=$('callBtn')
let ac,master,muted=false,cache={},bed=null,bedName='',voice=null,seq=0,callAge=4,openMouth=0
try{let pref=JSON.parse(localStorage.getItem('sora-voice-v1'));if(pref){muted=pref.muted;volume.value=pref.volume}}catch{}
const musicBtn=$('musicBtn'),musicVol=$('musicVol')
let musicOn=true,music=null,goal=-1,feeding=false,mealTime=0,lean=0,bob=0,bliss=0
try{
 const cfg=JSON.parse(localStorage.getItem('sora-song'))
 if(cfg){musicOn=cfg.on;musicVol.value=cfg.volume}
}catch{}
function musicUI(){
 musicBtn.textContent=tr(musicOn?'♫ 音乐':'♫ 音乐关')
 musicBtn.setAttribute('aria-pressed',String(musicOn))
 musicBtn.classList.toggle('on',musicOn)
 musicVol.setAttribute('aria-valuetext',musicVol.value+'%')
 try{localStorage.setItem('sora-song',JSON.stringify({on:musicOn,volume:musicVol.value}))}catch{}
}
let pendingMusic=false,retryMusic=0
function loadMusic(){
 if(bank.music||pendingMusic||!musicOn||Date.now()<retryMusic)return
 pendingMusic=true
 getAsset('audio/window-seat.wav').then(data=>{bank.music=data;mixMusic()})
 .catch(e=>{retryMusic=Date.now()+5000;console.warn(e)})
 .finally(()=>pendingMusic=false)
}
requestAnimationFrame(()=>requestAnimationFrame(loadMusic))
function mixMusic(){
 if(!ac)return
 if(!bank.music){loadMusic();return}
 const quiet=(feeding&&(tray.age<.72||tray.dwell>0))||calls.some(c=>c.start+c.duration>ac.currentTime)
 const target=musicOn&&!muted&&!document.hidden?musicVol.value*.0048*(quiet?.32:1):0
 if(target&&!music){
  music=ac.createGain();music.gain.value=0;music.connect(ac.destination)
  const song=ac.createBufferSource()
  song.buffer=buffer('music');song.loop=true;song.connect(music);song.start()
 }
 if(music&&goal!==target){
  music.gain.setTargetAtTime(target,ac.currentTime,target<goal?.048:.43);goal=target
 }
}
musicUI()
musicBtn.onclick=()=>{musicOn=!musicOn;musicUI();unlock()}
musicVol.oninput=()=>{musicUI();unlock()}

function level(){
 if(music)mixMusic()
 let off=muted||+volume.value===0
 audioUI()
 volume.setAttribute('aria-valuetext',volume.value+'%')
 if(master&&off)clearCalls(.04);if(master)master.gain.setTargetAtTime(off||document.hidden?0:.78*volume.value/100,ac.currentTime,.025)
 try{localStorage.setItem('sora-voice-v1',JSON.stringify({muted,volume:volume.value}))}catch{}
}
function audioReady(){
 return ac?.state==='running'&&!muted&&+volume.value>0
}
function audioUI(){
 const ready=audioReady()
 muteBtn.textContent=tr(ready?'静音':'开启声音')
 muteBtn.setAttribute('aria-pressed',String(!ready))
 muteBtn.classList.toggle('on',!ready)
}
function unlock(){
 if(document.hidden)return
 // Ask WebKit for a media playback session on a user gesture.
 try{
  if(!muted&&navigator.audioSession&&navigator.audioSession.type!=='playback')
   navigator.audioSession.type='playback'
 }catch{}
 if(!ac||ac.state==='closed'){
  const A=window.AudioContext||window.webkitAudioContext
  if(!A){muteBtn.textContent=tr("音频不可用");return}
  try{
   if(ac){music=null;goal=-1;bed=null;bedName='';voice=null;calls.length=0}
   ac=new A();master=ac.createGain();master.gain.value=0;master.connect(ac.destination)
   ac.onstatechange=audioUI
   level()
  }catch{ac=null;muteBtn.textContent=tr("音频不可用");return}
 }
 if(ac.state==='suspended'||ac.state==='interrupted'){
  try{ac.resume().then(audioUI,audioUI)}catch{audioUI()}
 }
 mixMusic();audioUI()
}
function activateAudio(e){
 if(e?.target===muteBtn||audioReady())return
 unlock()
}
for(const event of ['pointerdown','pointerup','touchend','click','keydown'])
 document.addEventListener(event,activateAudio,{capture:true,passive:true})
function restoreAudio(){
 if(ac&&!document.hidden){unlock();level()}
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){restoreAudio();return}
 level()
 if(ac){clearCalls(.04);if(ac.state==='running')ac.suspend().catch(()=>{})}
})
window.addEventListener?.('pageshow',restoreAudio)
window.addEventListener?.('focus',restoreAudio)
level()
muteBtn.onclick=()=>{
 muted=audioReady()
 if(!+volume.value){volume.value=55;muted=false}
 unlock();level()
}
volume.oninput=()=>{muted=false;unlock();level()}

function buffer(id){
 if(!cache[id]){
 const s=bank[id],stereo=id.startsWith('lick'),channels=stereo?2:1
 const frames=s.length/(2*channels),buf=ac.createBuffer(channels,frames,stereo?44100:24000)
 for(let ch=0;ch<channels;ch++){
  const d=buf.getChannelData(ch)
  for(let i=0,k=ch*2;i<frames;i++,k+=channels*2){
   const v=s[k]+256*s[k+1]
   d[i]=(v>32767?v-65536:v)/32768
  }
 }
 if(stereo){
  const l=buf.getChannelData(0),r=buf.getChannelData(1),curve=[]
  for(let i=0;i<frames;i+=882){
   let sum=0
   for(let j=i;j<Math.min(frames,i+882);j++)sum+=l[j]*l[j]+r[j]*r[j]
   curve.push(Math.min(1,Math.sqrt(sum/1764)*10))
  }
  levels[id]=curve
 }
 cache[id]=buf
 }
 return cache[id]
}
function sound(id,repeat=false,delay=0,rate=1){
 let src=ac.createBufferSource(),gain=ac.createGain(),start=ac.currentTime+delay
 src.buffer=buffer(id);src.loop=repeat;src.playbackRate.value=rate;src.connect(gain);gain.connect(master)
 gain.gain.value=repeat?0:1
 if(repeat)gain.gain.setTargetAtTime(sleeping?.38:1,start,sleeping?.18:.028)
 src.onended=()=>{src.disconnect();gain.disconnect()}
 src.start(start)
 return {id,src,gain,start,duration:src.buffer.duration/rate}
}
function fadeOut(track,seconds){
 if(!track||track.start+track.duration<ac.currentTime&&!track.src.loop)return
 let now=ac.currentTime
 if(track.gain.gain.cancelAndHoldAtTime)track.gain.gain.cancelAndHoldAtTime(now);else track.gain.gain.cancelScheduledValues(now);track.gain.gain.setTargetAtTime(0,now,seconds/5)
 try{track.src.stop(now+seconds)}catch{}
}
const calls=[]
function clearCalls(seconds){
 if(!ac)return
 for(let call of calls){
  if(call.start>ac.currentTime){call.src.stop(ac.currentTime);continue}
  fadeOut(call,seconds)
 }
 calls.length=0;voice=null
}
function pruneCalls(now){
 for(let i=calls.length-1;i>=0;i--)if(calls[i].start+calls[i].duration<=now)calls.splice(i,1)
}
function talk(id,delay=0){
 if(!ac||document.hidden)return
 if(voice&&voice.silent&&!muted&&+volume.value>0)clearCalls(.02)
 let now=ac.currentTime
 pruneCalls(now)
 let prev=calls[calls.length-1],at=now+delay
 if(prev){
  let spacing=prev.start>now+.18 ? Math.min(.41,prev.duration*.405) : Math.min(.6,prev.duration*.56)
  at=Math.max(at,prev.start+spacing)
 }
 let next=sound(id,false,Math.max(0,at-now),1)
 if(muted||+volume.value===0){next.silent=true;next.gain.gain.value=0}
 if(prev&&next.start<prev.start+prev.duration){
  let join=next.start+.045
  prev.duck=join
  if(!prev.silent)prev.gain.gain.setTargetAtTime(.17,join,.052)
 }
 calls.push(next);voice=next
}
function syncTouch(){
 if(!ac)return
 const desired=sleeping?'sleep':''
 if(desired===bedName)return
 fadeOut(bed,.12);bedName=desired;bed=sleeping?sound('purr',true):null
}
function ambience(dt){
 callAge+=dt
 if(!ac)return
 syncTouch()
 let m=0
 let now=ac.currentTime
 pruneCalls(now)
 for(let call of calls){
  let u=(now-call.start)/call.duration
  if(u<0||u>=1)continue
  let curve=levels[call.id],f=u*curve.length,k=Math.floor(f)
  let scale=call.duck!=null&&now>call.duck ? .17+.83*Math.exp(-(now-call.duck)/.052):1
  m=Math.max(m,scale*(curve[k]*(1-(f-k))+(curve[k+1]||0)*(f-k))*Math.min(1,u*12,(1-u)*10))
 }
 openMouth+=(m-openMouth)*Math.min(1,dt*21)
}
callBtn.onclick=()=>{
 unlock();let asleep=sleeping;toyMode(false);callAge=0
 if(!asleep)talk(seq++%2?'hello2':'hello',.12)
 tip.textContent=tr("小空听到你啦")
}
const lipsBuffer=gl.createBuffer()
function lips(){
 if(openMouth<.015)return
 let M=world[5],arr=[],rot=.055
 function vertex(x,y,light){
 if(breedIndex===1){
  const X=.84*x,Y=2.15+.83*(y-1.999),Z=.282+.85*Math.sqrt(1-(X/.963)**2-((Y-2.51)/.849)**2)+.057*Math.exp(-((X/.26)**2)-((Y-2.14)/.21)**2)+.015
  for(let i=0;i<12;i+=4)arr.push(.1*(M[i]*X+M[i+1]*(Y-2.12)+M[i+2]*(Z-.254))+M[i+3])
  arr.push(0,0,1,...(light?[.94,.27,.23]:[.018,.006,.012]));return
 }
 let v=(y-2.36)/.82,r=Math.pow(1-v*v,.425)
 let z=.818*r*Math.sqrt(1-(x/(.964*r*(1-.105*v)))**2)+.146*Math.exp(-(((v+.36)/.33)**2)-(x/.37)**2)+.012
 let X=.837*x,Y=.867*(y-2.36),xx=.1*(X*Math.cos(rot)-Y*Math.sin(rot)),yy=.1*(.37+X*Math.sin(rot)+Y*Math.cos(rot)),zz=.1*(.049+.88*z)
 for(let i=0;i<12;i+=4)arr.push(M[i]*xx+M[i+1]*yy+M[i+2]*zz+M[i+3])
 arr.push(0,0,1,...(light?[.79,.152,.16]:[.053,.011,.019]))
 }
 for(let n=0;n<=32;n++){
 let u=n/16-1,x=.095*u,top=1.969+.035*(1-Math.abs(u))**2
 let bot=top-(.153+.025*(1-Math.abs(u)))*openMouth*Math.sqrt(1-u*u)
 for(let k=0;k<=5;k++){
 let f=k/5;vertex(x,top+(bot-top)*f,k===4&&Math.abs(u)<.74)
 }}
 let old=gl.getParameter(gl.ARRAY_BUFFER_BINDING)
 gl.bindBuffer(gl.ARRAY_BUFFER,lipsBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.DYNAMIC_DRAW)
 loc.forEach((l,k)=>gl.vertexAttribPointer(l,3,gl.FLOAT,false,36,k*12))
 gl.uniform1f(gl.getUniformLocation(p,'flatColor'),1)
 for(let n=0;n<32;n++){
 for(let k=0;k<5;k++){
 let i=n*6+k;lipIdx.set([i,i+1,i+6,i+6,i+1,i+7],(n*5+k)*6)
 }}
 let el=gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,lipE);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,lipIdx,gl.STATIC_DRAW)
 gl.drawElements(gl.TRIANGLES,lipIdx.length,gl.UNSIGNED_SHORT,0)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,el);gl.bindBuffer(gl.ARRAY_BUFFER,old)
}
const lipIdx=new Uint16Array(960),lipE=gl.createBuffer()

let game=false,sleeping=false,sleepMix=0,chin=0,under=false,pawAge=2,side=1,count=0,clock=0,focus=0,grabbed=false
let ball={x:0,y:0,vx:0,vy:0},target={x:0,y:0},stars=[],lastHit=-2
const ease=v=>clamp(v)**2*(3-2*clamp(v))
const lift=()=>ease(pawAge/.28)*ease((1.08-pawAge)/.46)
function project(i,dx=0,dy=0,dz=0){
 let m=world[i],X=m[3]*10-.1+dx*m[0]+dy*m[1]+dz*m[2],Y=m[7]*10-1.746+dx*m[4]+dy*m[5]+dz*m[6],Z=m[11]*10-.12+dx*m[8]+dy*m[9]+dz*m[10]
 let w=c.clientWidth,v=c.clientHeight,r=Math.min(w*.53,v*(v<550?.323:.37))*z*(1-pull)*.5
 return [w/2+r*(X*Math.cos(a)-Z*Math.sin(a)),v/2-r*(Y*Math.cos(h)-(X*Math.sin(a)+Z*Math.cos(a))*Math.sin(h)),r]
}
const index=n=>bones.findIndex(b=>b.name===n)
const pawPoint=s=>project(index(s>0?'FrontPaw.L':'FrontPaw.R'),0,0,.09)
function pick(e){
 function dist([x,y,r],w,h){return Math.hypot((x-e.clientX)/(r*w),(y-e.clientY)/(r*h))}
 if(Math.cos(a)>.18){
 for(let s of [-1,1])if(dist(pawPoint(s),.31,.32)<1)return s
 if(dist(project(5,0,-.065,.66),.52,.235)<1)return 'chin'
 }
 return dist(headPoint(),breedIndex===1?.96:.84,breedIndex===1?.85:.78)<1?'head':null
}
let pull=0,ft=9,oldA=0,oldH=0,oldZ=1,handTime=0,gesture=0
const flipButton=$('flip')
const hands=[soraData['models/HeadPat.glb'],soraData['models/ChinScratch.glb']].map(encoded=>{
 let bytes=encoded,len=new DataView(bytes.buffer).getUint32(12,true),g=JSON.parse(new TextDecoder().decode(bytes.slice(20,20+len)))
 function read(i){let b=g.bufferViews[i],T=i===3?Uint16Array:Float32Array;return new T(bytes.buffer,28+len+b.byteOffset,b.byteLength/T.BYTES_PER_ELEMENT)}
 let P=read(0),N=read(1),C=read(2),F=read(3),vbo=gl.createBuffer(),ibo=gl.createBuffer(),out=new Float32Array(P.length*3)
 for(let i=0;i<C.length;i+=3)out.set(C.subarray(i,i+3),i*3+6)
 return {P,N,C,F,vbo,ibo,out,bytes}
})
function placeHand(){
 if(elapsed>=2.4||ft<duration)return null
 let H=world[5],isChin=gesture===1,obj=hands[gesture],{P,N,out}=obj
 let enter=ease(elapsed/.285)*ease((2.4-elapsed)/.38)
 if(enter<.005)return null
 let wave=Math.sin(handTime*(isChin?13:5.4)),pitch=isChin?.06*wave:.055*wave
 let yaw=isChin?-1.03:-1.09,C=Math.cos(yaw),S=Math.sin(yaw),A=Math.cos(pitch),B=Math.sin(pitch)
 let basis=[C*A,-C*B,S,B,A,0,-S*A,S*B,C]
 if(!isChin){
 let angle=.38+.075*wave
 for(let i of [0,3,6]){
 let p=basis[i+1],q=basis[i+2]
 basis[i+1]=p*Math.cos(angle)+q*Math.sin(angle)
 basis[i+2]=q*Math.cos(angle)-p*Math.sin(angle)
 }}
 let dx=isChin?.068:-.045+.086*wave,dy=isChin?-.216+.018*wave:1.007-.018*wave,dz=isChin?.509:.208-.083*wave
 if(isChin){dx-=S*.199;dz-=C*.199}
 if(breedIndex===1)dy+=isChin?-.09:.131
 dx+=(1-enter)*.9;dy+=(isChin?-1:1)*.62*(1-enter);dz+=.55*(1-enter)
 let scale=.28+.72*enter
 for(let r=0;r<3;r++){
  let i=r*4,L=H[i],M=H[i+1],D=H[i+2],off=H[i+3]+.1*(dx*L+dy*M+dz*D)
  let b0=L*basis[0]+M*basis[3]+D*basis[6],b1=L*basis[1]+M*basis[4]+D*basis[7],b2=L*basis[2]+M*basis[5]+D*basis[8]
  for(let k=0;k<P.length;k+=3){
   out[3*k+r]=off+scale*(P[k]*b0+P[k+1]*b1+P[k+2]*b2)
   out[3*k+r+3]=N[k]*b0+N[k+1]*b1+N[k+2]*b2
  }
 }
 return obj
}
function drawHand(){
 if(feeding)drawSnack();else drawProp(placeHand())
}
function drawProp(obj){
 if(!obj)return
 let {vbo,ibo,out,F}=obj,prev=gl.getParameter(gl.ARRAY_BUFFER_BINDING),ix=gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING)
 gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,out,gl.DYNAMIC_DRAW)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);if(!obj.ready){gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,F,gl.STATIC_DRAW);obj.ready=true}
 loc.forEach((l,k)=>gl.vertexAttribPointer(l,3,gl.FLOAT,false,36,k*12))
 gl.uniform1f(gl.getUniformLocation(p,'flatColor'),0)
 for(let edge of lines?[1,0]:[0]){
 if(edge){gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT)}else gl.disable(gl.CULL_FACE)
 gl.uniform1f(gl.getUniformLocation(p,'edge'),edge)
 gl.drawElements(gl.TRIANGLES,F.length,gl.UNSIGNED_SHORT,0)
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,prev);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix)
}
// A ceramic spoon and three separate salmon bites. Keep GPU buffers across meals.
function snackMesh(parts){
 const data=[],idx=[],cols=24
 for(const [x,y,z,u,v,w,color] of parts){
  const start=data.length/9
  for(let j=0;j<=12;j++){
   const t=(j/12-.5)*Math.PI
   for(let i=0;i<cols;i++){
    const a=2*Math.PI*i/cols,X=Math.cos(t)*Math.cos(a),Y=Math.sin(t),Z=Math.cos(t)*Math.sin(a)
    const r=Math.hypot(X/u,Y/v,Z/w)
    data.push(x+u*X,y+v*Y,z+w*Z,X/u/r,Y/v/r,Z/w/r,...color)
    const k=start+j*cols+i,l=start+j*cols+(i+1)%cols
    if(j<12)idx.push(k,k+cols,l,l,k+cols,l+cols)
   }
  }
 }
 return {vbo:gl.createBuffer(),ibo:gl.createBuffer(),out:new Float32Array(data),base:new Float32Array(data),F:new Uint16Array(idx)}
}
const glaze=[.12,.53,.54],milk=[1,.91,.73]
const spoon=snackMesh([[0,-.046,0,.32,.087,.267,glaze],[0,-.014,0,.29,.069,.24,milk],
 [.76,-.042,0,.565,.043,.076,glaze],[1.23,-.042,0,.16,.054,.11,glaze],
 [1.22,.012,0,.042,.008,.047,milk],...[0,1,-1].map(i=>[1.29-.02*Math.abs(i),.009,.046*i,.019,.009,.017,milk])])
const morsel=()=>snackMesh([[0,0,0,.096,.08,.09,[1,.211,.086]],[-.02,.02,0,.021,.064,.088,[1,.66,.37]]])
const food=Array.from({length:3},morsel)
const feedBtn=$('feed')
let tray,mealView,mealSpin,clipIndex=0
function mouthPoint(){return breedIndex===1?project(5,0,.03,.856):project(5,.02,.035,.84)}
function parkSpoon(){
 const [x,y,r]=mouthPoint()
 tray.x=tray.gx=Math.min(c.clientWidth-.4*r,x+1.16*r)
 tray.y=tray.gy=y+.61*r
 tray.input=false;tray.dwell=0;tray.contact=null
}
function steerFood(e){
 const [x,y,r]=mouthPoint()
 tray.gx=e.clientX;tray.gy=e.clientY-(e.pointerType==='touch'?Math.min(44,.39*r):0)
 tray.input=true
}
function mealUI(on){
 document.querySelectorAll('#auto,#motion,#seek,details button[onclick]').forEach(b=>b.disabled=on)
 feedBtn.textContent=tr(on?'收起勺子':'投喂')
 feedBtn.classList.toggle('on',on);feedBtn.setAttribute('aria-pressed',String(on))
 c.style.cursor=on?'crosshair':'grab'
}
function finishMeal(){
 if(!feeding)return
 feeding=false;aim=false;focus=tx=ty=openMouth=bob=lean=bliss=0
 if(tray.track&&ac)fadeOut(tray.track,.09)
 ;[a,h,z]=mealView;toggle(mealSpin);mealUI(false);help();pose(time);draw()
}
feedBtn.onclick=()=>{
 if(feeding){finishMeal();return}
 if(ft<duration)return
 unlock();mealSpin=spin;mealView=[a,h,z];toyMode(false);endPet();toggle(false)
 clearCalls(.08);pawAge=3;chin=0;callAge=4;drag=aim=false;focus=openMouth=0
 a=0;h=.11;z=1.05;pose(time)
 tray={n:0,total:0,age:5,track:null,dock:0,near:0}
 feeding=true;mealTime=0;parkSpoon();mealUI(true);refreshBubble();draw()
}
document.addEventListener('keydown',e=>{if(e?.key==='Escape')finishMeal()})
function bite(){
 tray.n++;tray.total++;tray.age=0;tray.dwell=0
 if(ac&&ac.state==='running'){
  tray.track=sound('lick'+clipIndex)
  tray.track.gain.gain.value=.782
  // One soft meow per full spoon, after the final chewing sample.
  if(tray.n===3){
   talk('head',tray.track.duration+.12)
   if(voice&&!voice.silent)voice.gain.gain.value=.76
  }
  clipIndex=(clipIndex+1)%9
 }
}
function updateMeal(dt){
 if(!feeding||document.hidden)return
 mealTime+=dt
 tray.age+=dt
 if(tray.track&&ac?.state==='running')tray.age=Math.max(0,ac.currentTime-tray.track.start)
 const t=tray.age
 if(tray.n===3&&t>1.64){
  tray.n=0;tray.track=null;parkSpoon();mealTime=0
 }
 const [x,y,r]=mouthPoint(),k=1-Math.exp(-dt*19)
 tray.x+=(tray.gx-tray.x)*k;tray.y+=(tray.gy-tray.y)*k
 const dist=Math.hypot(tray.x-x,tray.y-y)/r
 const goalDist=Math.hypot(tray.gx-x,tray.gy-y)/r
 // Keep the contact point stable as the animated muzzle dips toward the spoon.
 if(!tray.input||tray.n===3)tray.contact=null
 else if(tray.contact){
  const away=Math.hypot(tray.gx-tray.contact.x,tray.gy-tray.contact.y)/r
  if(away>.61&&goalDist>.52)tray.contact=null
 }else if(dist<.46&&goalDist<.49)tray.contact={x,y}
 const close=!!tray.contact
 tray.near+=(ease((1.03-dist)/.71)-tray.near)*k
 const lock=close||t<.22
 tray.dock+=((lock?1:0)-tray.dock)*k
 pointer({clientX:tray.x,clientY:tray.y})
 const follow=1-Math.exp(-dt*14)
 tray.lookX=((tray.lookX||0)*(1-follow)+tx*(1-.87*tray.near)*follow)
 tray.lookY=((tray.lookY||0)*(1-follow)+ty*(1-.83*tray.near)*follow)
 tx=tray.lookX;ty=tray.lookY
 focus+=(.78-focus)*k
 if(close&&t>.72&&sleepMix<.17&&mealTime>.3){
  tray.dwell+=dt
  if(tray.dwell>=.19)bite()
 }else tray.dwell=0
 const u=tray.age
 lean=.52*tray.near+.38*tray.dock
 bliss=tray.n===3?ease((u-.42)/.3)*ease((1.51-u)/.45):0
 bob=ease((u+.07)/.2)*ease((.38-u)/.26)+.42*ease((u-.32)/.13)*ease((.68-u)/.23)
 if(tray.n!==3||u<.6)openMouth=.83*Math.max(ease(tray.dwell/.19),ease((.165-u)/.12))+.32*ease((u-.28)/.115)*ease((.535-u)/.14)
 const curve=tray.track&&levels[tray.track.id]
 if(curve&&u<.68){
  const i=Math.floor(u*50),f=u*50-i
  const pulse=(curve[i]||0)*(1-f)+(curve[i+1]||0)*f
  openMouth=Math.min(.96,openMouth+.26*pulse)
  bob+=.13*pulse
 }
}
function mealFeedback(){
 const [x,y,r]=mouthPoint(),u=tray.age
 ctx.save()
 if(tray.input&&tray.n<3&&u>.72&&tray.near>.08){
  ctx.globalAlpha=.68*tray.near;ctx.beginPath();ctx.arc(x,y,r*.38,0,Math.PI*2)
  ctx.strokeStyle='#fff7e4';ctx.lineWidth=2;ctx.stroke()
  ctx.beginPath();ctx.arc(x,y,r*.38,-1.57,-1.57+6.28*tray.dwell/.19)
  ctx.strokeStyle='#ff985c';ctx.lineWidth=4;ctx.stroke()
 }
 if(u<.86){
  ctx.globalAlpha=ease(u/.13)*ease((.86-u)/.35);ctx.fillStyle='#ec6679'
  ctx.font='bold '+Math.max(18,r*.26)+'px Georgia'
  ctx.fillText('♥',x+r*(.67+.14*u),y-r*(.35+.82*u))
 }
 ctx.restore()
}
function drawSnack(){
 const [x,y,r]=mouthPoint(),H=world[5],u=tray.age
 const enter=ease(mealTime/.24)*(tray.n===3?ease((1.58-u)/.49):1)
 if(enter<=0)return
 // Invert the orthographic camera on a plane just in front of the muzzle.
 const pos=[0,4,8].map(i=>H[i+3]+(breedIndex===1?H[i+1]*.003+H[i+2]*.0856:H[i]*.002+H[i+1]*.0035+H[i+2]*.084))
 const free=1-tray.dock
 const depth=.023+.028*free
 pos[0]+=.1*(tray.x-x)/r*free
 pos[1]+=(.1*(y-tray.y)/r*free+depth*Math.sin(h))/Math.cos(h)-.016+ .005*bob
 pos[2]+=depth
 const sign=1-2*ease((tray.x/c.clientWidth-.71)/.15)
 const yaw=(1-sign)*1.57+sign*.55
 function place(obj,x,y,z,size){
  const {out,base}=obj
  for(let k=0;k<out.length;k+=9){
   for(let j=k;j<=k+3;j+=3){
    const X=base[j],Y=base[j+1],Z=base[j+2],U=.966*X+.259*Y
    out[j]=Math.cos(yaw)*U-Math.sin(yaw)*Z;out[j+1]=-.259*X+.966*Y;out[j+2]=Math.sin(yaw)*U+Math.cos(yaw)*Z
   }
   out[k]=pos[0]+.1*enter*(x+out[k]*size)
   out[k+1]=pos[1]+.1*enter*(y+out[k+1]*size)
   out[k+2]=pos[2]+.1*enter*(z+out[k+2]*size)
  }
  drawProp(obj)
 }
 place(spoon,0,0,0,1)

 food.forEach((obj,i)=>{
  const active=i===tray.n-1
  const lift=active?ease(u/.14):i===tray.n?ease(tray.dwell/.19)*.35:0
  const left=active?ease((.17-u)/.12):Number(i>=tray.n)
  if(left>0)place(obj,[0,-.106,.105][i]*(1-lift),[.127,.122,.085][i]+.04*lift,(i?.078:-.086)*(1-lift)-.19*lift,left)
 })
}
const takeoff=.48, touchdown=1.32, duration=2.1
function flipState(t){
 const ramp=(l,r)=>ease((t-l)/(r-l))
 const wave=(l,m,r)=>ramp(l,m)*(1-ramp(m,r))
 const u=clamp((t-takeoff)/(touchdown-takeoff)),arc=4*u*(1-u)
 const prep=wave(.02,.315,.485),launch=wave(.315,.48,.70)
 const tuck=ramp(.54,.825)*(1-ramp(1.012,1.277))
 const reach=wave(1.04,1.291,1.428),landing=wave(touchdown,1.445,1.765)
 const settle=wave(1.49,1.716,2.025)
 // Integrate a smooth angular speed profile. Rotation is fastest in the tuck.
 const tau=2*Math.PI, phase=u-.46*Math.sin(tau*u)/tau
 const angle=-(tau-.30)*phase-.16*ramp(.38,takeoff)-.14*ramp(touchdown,1.40)
 const wide=ramp(0,.51)*(1-ramp(1.395,2.1))
 return {u,arc,prep,launch,tuck,reach,landing,settle,angle,wide,
  brace:prep+.91*landing,drive:wave(.32,.507,.705),spot:wave(.955,1.208,1.447),
  active:ramp(0,.265)*(1-ramp(1.565,2.1)),t}
}
let flight=null,restoreSpin=false
function flyRoot(f){
 const C=Math.cos(f.angle),S=Math.sin(f.angle)
 return [1,0,0,0,0,C,-S,0,0,S,C,0]
}
// Locate a mass proxy from the pelvis, torso and skull. Solve its trajectory
// independently of the rotations so changes of pose do not shift the orbit.
function placeFlight(f,mat){
 const center=k=>world[1][k]*.32+world[3][k]*.4+world[5][k]*.28
 const cy=center(7),cz=center(11)
 const air=ease(f.u/.05)*ease((1-f.u)/.05)
 const height=.145-.012*f.u+.235*f.arc
 const back=-.008*f.u*(1-ease((f.t-1.48)/.56))
 const dz=back+(.002-cz)*ease(f.u/.18)*ease((1-f.u)/.18)+(-.136*Math.sin(f.angle)+.002*(1-Math.cos(f.angle)))*(1-ease(f.u/.18)*ease((1-f.u)/.18))+.003*f.brace
 let floor=Infinity
 for(const i of [0,1,2,3,4,5,6,7,8,9,10,11,12,13]){
  const {pos,J,W}=meshes[i]
  for(let k=0,j=0;k<pos.length;k+=3,j+=4){
   let y=0
   for(let l=j;l<j+4;l++){
    if(!W[l])continue
    const m=mat[J[l]]
    y+=W[l]*(m[4]*pos[k]+m[5]*pos[k+1]+m[6]*pos[k+2]+m[7])
   }
   if(y<floor)floor=y
  }
 }
 const ground=.00045-floor
 const dy=ground*ease(f.t/.075)*ease((duration-f.t)/.18)+Math.max(0,height-cy-ground)*air
 for(const list of [world,mat])for(const m of list){m[7]+=dy;m[11]+=dz}
 f.back=back
}
function flipJoint(n,f){
 const {brace:b,launch:k,tuck:q,reach:r,landing:l,drive:d,spot:p,settle:s,arc,t}=f
 let x=0,y=0,z=0
 const sign=n.endsWith('.L')?1:-1
 if(n==='Spine')x=18*b-7*k+15*q+4*r-3*s
 if(n==='Chest')x=6*b-4*k+10*q+4*r
 if(n==='Neck')x=-7*b-7*d+11*q-11*p+3*l
 if(n==='Head')x=-4*b-8*d+11*q-18*p+7*l-3*s
 if(n.startsWith('Shoulder')){x=15*b-36*d-14*q-18*r;z=sign*(5*b+6*r)}
 if(n.startsWith('Elbow'))x=-55*b-15*d-84*q-7*r
 if(n.startsWith('Wrist'))x=13*b+27*d+83*q+14*r
 if(n.startsWith('FrontPaw'))x=6*b+14*d+28*q+9*r
 if(n.startsWith('Thigh')){x=1*b+31*k-28*q+6*r;z=sign*(3*b-7*q)}
 if(n.startsWith('Knee'))x=-4*b-27*k+62*q+4*r
 if(n.startsWith('Hock'))x=3*b-4*k-22*q-8*r
 if(n.startsWith('HindPaw'))x=3*k+10*q-3*r
 if(n.startsWith('Ear.')){x=-9*arc;z=sign*(14*arc+6*b)}
 if(n.startsWith('Tail')){
  const i=Number(n.slice(4)),v=t-.026*i
  const sweep=ease((v-.23)/.33)*(1-ease((v-1.15)/.54))
  const flick=ease((v-1.23)/.20)*(1-ease((v-1.43)/.42))
  if(i===0){z=16*sweep+8*flick;x=8*sweep;y=22*sweep}
  if(i===1)y=13*sweep
  if(i>=2&&i<=5){x=-6*sweep-4*flick; y=-5*q}
  if(i>=5)z=-9*sweep-7*flick
 }
 const part=n.split('.')[0]
 if(['Shoulder','Elbow','Wrist','FrontPaw'].includes(part)){
  const lock=ease(t/.11)*(1-ease((t-.32)/.14))+ease((t-1.25)/.16)*(1-ease((t-1.70)/.25))
  if(lock>0){
   f.support??=supportLeg(f)
   x+=(f.support[part]*180/Math.PI-x)*lock
   z*=1-lock
  }
 }
 return [x,y,z]
}

// In the stance phase solve the two foreleg segments in the sagittal plane.
// Keep the wrist over its resting contact point as the chest folds forward.
function supportLeg(f){
 const m=world[3], pitch=Math.atan2(m[9],m[5])
 const y=m[7]+.004*m[5]+.017*m[6],z=m[11]+.004*m[9]+.017*m[10]
 const dy=y-.0344,dz=.0623-z
 const A=Math.hypot(.053,.0221),B=Math.hypot(.0576,.0172)
 const d=Math.min(A+B,Math.max(.016,Math.hypot(dy,dz)))
 const bend=Math.acos(Math.max(-1,Math.min(1,(d*d-A*A-B*B)/(2*A*B))))
 const dir=Math.atan2(dz,dy)-Math.atan2(B*Math.sin(bend),A+B*Math.cos(bend))
 const upper=Math.atan2(.0221,.053)-dir,lower=Math.atan2(.0172,.0576)-dir-bend
 return {Shoulder:upper-pitch,Elbow:lower-upper,Wrist:-lower,FrontPaw:0}
}
function flipUI(on){
 document.querySelectorAll('footer button,#callBtn,#auto,#motion,#seek,details button[onclick]').forEach(b=>b.disabled=on)
 flipButton.textContent=tr(on?'起飞！':'后空翻')
}
flipButton.onclick=()=>{
 finishMeal()
 if(feeding||ft<duration)return
 restoreSpin=spin;toyMode(false);wake();endPet();toggle(false);pawAge=3;chin=0;callAge=4;drag=false;focus=0;aim=false
 oldA=a;oldH=h;oldZ=z;ft=0;flipUI(true)
 tip.textContent=tr('看好了，只翻一次！')
}
function updateFlip(dt){
 if(ft>=duration)return
 let was=ft;ft=Math.min(duration,ft+dt)
 let {wide,arc}=flipState(ft)
 let target=Math.sin(oldA)>0?1.22:-1.22
 a=oldA+Math.atan2(Math.sin(target-oldA),Math.cos(target-oldA))*wide
 h=oldH*(1-wide)+.074*wide;z=oldZ*(1-wide)+.594*wide
 pad.style.opacity=String(1-.69*arc)
 if(was<touchdown&&ft>=touchdown){talk('paw');tip.textContent=tr('稳稳落地！')}
 if(ft>=duration){a=oldA;h=oldH;z=oldZ;flipUI(false);toggle(restoreSpin);help()}
}

function animateBone(n){
 let rx=0,ry=0,rz=0,L=lift(),S=sleepMix
 if(n==='Head'){
 rx=17*S-4*chin+1*chin*Math.sin(clock*9)+focus*(-ty*23)
 ry=focus*tx*33
 rz=8*S+L*side*5+9*ease(callAge/.32)*ease((1.6-callAge)/.62);rx-=openMouth*3
 }
 if(n==='Neck')rx=S*(3+1.5*Math.sin(clock*2.5))-1*chin
 if(n.startsWith('Ear.'))rx=11*ease(callAge/.14)*ease((.7-callAge)/.48);if(n.startsWith('Ear.'))rz=(n.endsWith('L')?-1:1)*(S*16+L*7)
 if(n.endsWith(side>0?'.L':'.R')){
 if(n.startsWith('Shoulder')){rx=-14*L;rz=side*L*10}
 if(n.startsWith('Elbow'))rx=-58*L
 if(n.startsWith('Wrist'))rx=(16+9*Math.sin(pawAge*15))*L
 }
 if(n==='Tail06'||n==='Tail07')ry=5*L*Math.sin(clock*8)
 if(feeding){
  if(n==='Head'){rx+=11*lean+5*bob-8*bliss;rz-=5*bliss}
  if(n==='Neck')rx+=4*lean
  if(n.startsWith('Ear.'))rz+=(n.endsWith('L')?1:-1)*(5*bob+9*bliss)
 }
 if(flight){
 const v=flipJoint(n,flight),blend=1-flight.active
 return [rx*blend+v[0],ry*blend+v[1],rz*blend+v[2]]
 }
 return [rx,ry,rz]
}
function combine(q,angles){
 for(let i=0;i<3;i++){
 if(!angles[i])continue
 let [x,y,z,w]=q,v=angles[i]*Math.PI/360,C=Math.cos(v),S=Math.sin(v)
 let p=i===0?[w,z,-y,-x]:i===1?[-z,w,x,-y]:[y,-x,w,-z]
 q=q.map((k,j)=>k*C+p[j]*S)
 }
 return q
}
function help(){if(feeding||ft<duration)return;tip.textContent=game?scoreText(count):sleeping?tr("轻点小空，叫醒它"):tr("摸头、挠下巴或碰前爪 · 拖动空白处旋转")}
function wake(){if(sleeping){sleeping=false;syncTouch();talk('wake',.075)}$('nap').textContent=tr("打个盹");help()}
function endPet(){aim=false;elapsed=3;syncTouch();heart.hidden=true;stroking=false;under=false}
function toyMode(on){
 finishMeal()
 game=on;toggle(false);wake();endPet();aim=false;stars=[];grabbed=false
 $('toy').textContent=on?tr("收起逗猫棒"):tr("逗猫棒");$('toy').classList.toggle('on',on)
 if(on){
 talk('play');reset(0);count=0;lastHit=-2
 let [X,Y,R]=headPoint();target.x=X+.95*R;target.y=Y+.66*R
 ball={...target,vx:0,vy:0}
 }
 help()
}
function paw(s){
 if(pawAge<1.08){if(!game)talk('paw',.055);return}
 toggle(false);wake();endPet();side=s;pawAge=0;grabbed=false
 if(!game&&ac){talk('paw',.11)}
 if(!game)tip.textContent=tr("啪！和小空击掌了")
}
function scratch(){toyMode(false);under=true;pet();tip.textContent=tr("小空抬起了下巴…")}
$('scratch').onclick=scratch
$('shake').onclick=()=>{toyMode(false);paw(-side)}
$('toy').onclick=()=>toyMode(!game)
$('nap').onclick=()=>{if(sleeping){wake();return}toyMode(false);sleeping=true;clearCalls(.14);$('nap').textContent=tr("叫醒小空");help()}
rub.onclick=()=>{toyMode(false);pet()}
function releaseTouch(){
 if(stroking&&elapsed>=.42&&elapsed<1.86)elapsed=1.86
 stroking=false
}
function bindPet(button,action){
 button.style.touchAction='none'
 button.onpointerdown=e=>{
  if(ft<duration||e.isPrimary===false||e.button!==0)return
  button.setPointerCapture(e.pointerId);action();stroking=true
 }
 button.onpointerup=button.onlostpointercapture=button.onpointercancel=releaseTouch
 button.onclick=e=>{if(!e||!e.detail)action()}
}
bindPet(rub,rub.onclick)
bindPet($('scratch'),scratch)
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseTouch();if(elapsed<2.4)endPet()}})
function steer(e){target.x=e.clientX;target.y=e.clientY}
function advance(dt){
 ambience(dt);if(callAge>=1.8&&callAge-dt<1.8)help();
 clock+=dt;pawAge+=dt
 if(!game&&!sleeping&&pawAge>=1.08&&pawAge-dt<1.08)help()
 sleepMix+=Math.min(1,dt*5)*(Number(sleeping)-sleepMix)
 chin+=Math.min(1,dt*8)*(Number(under&&elapsed<1.86)-chin)
 if(under&&elapsed>=2.4){under=false;help()}
 if(!feeding)focus+=Math.min(1,dt*6)*(Number(game)-focus)
 if(!game)return
 let [cx,cy,r]=headPoint()
 for(let axis of ['x','y']){
 let v='v'+axis
 ball[v]+=(target[axis]-ball[axis])*145*dt
 ball[v]*=Math.exp(-15*dt);ball[axis]+=ball[v]*dt
 }
 pointer({clientX:ball.x,clientY:ball.y})
 if(pawAge>=1.08&&clock-lastHit>1.1&&Math.abs(ball.x-cx)<r*.94&&ball.y>cy+r*.88&&ball.y<cy+r*2.48)paw(ball.x>cx?1:-1)
 let [px,py]=pawPoint(side)
 if(!grabbed&&pawAge>.045&&pawAge<.86&&Math.hypot(ball.x-px,ball.y-py)<.47*r){
 grabbed=true;if(ac){talk('caught',.06)}count++;lastHit=clock;help()
 target.x=cx+side*1.12*r;target.y=cy+.64*r;ball.vx=side*8*r;ball.vy=-11*r
 for(let k=0;k<10;k++)stars.push({x:ball.x,y:ball.y,t:clock,a:k*.628})
 }
}
function paint(){
 let d=Math.min(devicePixelRatio,2),w=c.clientWidth,v=c.clientHeight
 if(fx.width!==Math.round(w*d)||fx.height!==Math.round(v*d)){fx.width=Math.round(w*d);fx.height=Math.round(v*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,v)
 let [cx,cy,r]=headPoint()
 if(sleepMix>.02){
 ctx.fillStyle='#496582'
 for(let i=0;i<3;i++){let u=(clock*.52+i/3)%1;ctx.font='italic bold '+(15+14*u)+'px Georgia';ctx.globalAlpha=sleepMix*Math.sin(u*Math.PI);ctx.fillText('z',cx+r*(.65+.28*u),cy-r*(.52+.62*u))}
 ctx.globalAlpha=1
 }
 if(feeding){mealFeedback();return}
 if(!game)return
 let {x,y}=ball,B=Math.max(13,r*.145)
 ctx.beginPath();ctx.moveTo(w*.86,-4);ctx.quadraticCurveTo(target.x,y*.65,x,y);ctx.strokeStyle='#70544a';ctx.lineWidth=1.8;ctx.stroke()
 ctx.save();ctx.translate(x,y);ctx.rotate(clock*2+ball.vx*.003)
 ctx.beginPath();ctx.arc(0,0,B,0,7);ctx.fillStyle='#ec755a';ctx.fill();ctx.strokeStyle='#793f36';ctx.stroke();ctx.clip()
 for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(-B,k*B*.44);ctx.quadraticCurveTo(0,k*B*.44+B*.64,B,k*B*.44);ctx.strokeStyle='#ffd095';ctx.stroke()}
 ctx.restore()
 stars=stars.filter(s=>clock-s.t<.55)
 for(let s of stars){let u=(clock-s.t)/.55;ctx.fillStyle='#fff4bc';ctx.font=(1-u)*23+'px serif';ctx.fillText('✦',s.x+Math.cos(s.a)*r*u,s.y+Math.sin(s.a)*r*u)}
}
help()

function pose(t){
 flight=ft<duration?flipState(ft):null
 express(t);
 let f=Math.min(159,Math.floor(t*20)),alpha=t*20-f
 let mat=bones.map((b,i)=>{
 let tr=tracks[i],q=tr?[0,1,2,3].map(k=>tr[f*4+k]*(1-alpha)+tr[f*4+k+4]*alpha):[0,0,0,1],len=Math.hypot(...q),[X,Y,Z,W]=q.map(v=>v/len)
 let pt=petMap[i]
 if(pt&&elapsed<2.4){
 let k=Math.floor(elapsed*20),u=elapsed*20-k,beta=Math.min(clamp(elapsed/.27),clamp((2.4-elapsed)/.43))
 let v=q.map((val,l)=>val*(1-beta)+beta*((1-u)*pt[k*4+l]+u*pt[k*4+4+l]))
 let s=Math.hypot(...v);[X,Y,Z,W]=v.map(val=>val/s)
 }
 if(b.name==='Head'||b.name==='Neck'){
 let k=1-Math.max(sleepMix*.94,focus*.93,lean,bliss);X*=k;Y*=k;Z*=k;W=Math.sqrt(Math.max(0,1-X*X-Y*Y-Z*Z))
 }
 if(flight){
 const k=1-flight.active
 X*=k;Y*=k;Z*=k;W=Math.sqrt(Math.max(0,1-X*X-Y*Y-Z*Z))
 }
 ;[X,Y,Z,W]=combine([X,Y,Z,W],animateBone(b.name))
 let M=[1-2*(Y*Y+Z*Z),2*(X*Y-Z*W),2*(X*Z+Y*W),b.translation[0],2*(X*Y+Z*W),1-2*(X*X+Z*Z),2*(Y*Z-X*W),b.translation[1],2*(X*Z-Y*W),2*(Y*Z+X*W),1-2*(X*X+Y*Y),b.translation[2]]
 if(flight&&b.name==='Spine')M[7]-=.010*flight.brace
 if(flight&&b.name==='Chest')M[7]-=.011*flight.brace
 let parent=world[parents[i]]
 if(parent)M=M.map((_,k)=>{let l=k%4,r=k-l;return parent[r]*M[l]+parent[r+1]*M[l+4]+parent[r+2]*M[l+8]+(l==3?parent[r+3]:0)})
 if(i===0&&flight)M=flyRoot(flight);world[i]=M
 let A=M.slice(),c=i*16+12
 for(let r=0;r<12;r+=4)A[r+3]+=M[r]*inv[c]+M[r+1]*inv[c+1]+M[r+2]*inv[c+2]
 return A})
 if(flight)placeFlight(flight,mat)
 for(let {pos,norm,J,W,P,N,po,no} of meshes){
 P.fill(0);N.fill(0)
 for(let i=0,k=0;i<pos.length;i+=3,k+=4){
 for(let l=k;l<k+4;l++){
 let weight=W[l];if(!weight)continue
 let A=mat[J[l]]
 for(let r=0;r<3;r++){let d=r*4
 P[i+r]+=weight*(A[d]*pos[i]+A[d+1]*pos[i+1]+A[d+2]*pos[i+2]+A[d+3])
 N[i+r]+=weight*(A[d]*norm[i]+A[d+1]*norm[i+1]+A[d+2]*norm[i+2])}
 }}
 gl.bufferSubData(gl.ARRAY_BUFFER,po,P);gl.bufferSubData(gl.ARRAY_BUFFER,no,N)
 }
}
function overlay(w,v,r,d){
 let ctx=skel.getContext('2d');skel.width=w;skel.height=v;if(!visibleRig)return
 let pts=world.map(M=>{let X=M[3]*10-.1,Y=M[7]*10-1.746,Z=M[11]*10-.12;return [w/2+r*.5*(X*Math.cos(a)-Z*Math.sin(a)),v/2-r*.5*(Y*Math.cos(h)-(X*Math.sin(a)+Z*Math.cos(a))*Math.sin(h))]})
 ctx.lineCap='round'
 pts.forEach((pt,i)=>{if(!i)return;ctx.beginPath();ctx.moveTo(...pts[parents[i]]);ctx.lineTo(...pt);ctx.lineWidth=4.5*d;ctx.strokeStyle='#162337be';ctx.stroke();ctx.lineWidth=2.4*d;ctx.strokeStyle=bones[i].name.startsWith('Tail')?'#ffbd6c':'#49ecf2';ctx.stroke()})
 pts.forEach(pt=>{ctx.beginPath();ctx.arc(...pt,3.1*d,0,Math.PI*2);ctx.fillStyle='white';ctx.fill();ctx.lineWidth=1.3*d;ctx.strokeStyle='#27405c';ctx.stroke()})
}
function play(v){playing=v;motion.textContent=v?tr("暂停动作"):tr("播放动作")}
motion.onclick=()=>play(!playing)
skeleton.onclick=()=>{visibleRig=!visibleRig;skeleton.textContent=visibleRig?tr("隐藏骨架"):tr("显示骨架");draw()}
seek.oninput=()=>{play(false);time=+seek.value;pose(time);draw()}
pose(0)

let lines=true;outline.onclick=()=>{lines=!lines;outline.textContent=lines?tr("关闭描边"):tr("开启描边");draw()};window.reset=reset;
function draw(){let d=Math.min(devicePixelRatio,2),w=Math.round(c.clientWidth*d),v=Math.round(c.clientHeight*d);if(c.width!=w||c.height!=v){c.width=w;c.height=v}gl.viewport(0,0,w,v);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);let r=Math.min(w*.53,v*(v<550?.323:.37))*z*(1-pull);overlay(w,v,r,d);pad.style.top=(50+87*r/v)+'%';pad.style.left=(50-(flight?500*flight.back*Math.sin(a)*r/w:0))+"%";pad.style.width=(3.65-(flight?.arc||0)*.95)*r/d+'px';gl.uniform2f(gl.getUniformLocation(p,'size'),r/w,r/v);gl.uniform4f(gl.getUniformLocation(p,'rot'),Math.cos(a),Math.sin(a),Math.cos(h),Math.sin(h));for(let edge of lines?[1,0]:[0]){
if(edge){gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT)}else gl.disable(gl.CULL_FACE);
gl.uniform1f(gl.getUniformLocation(p,'edge'),edge);
for(let m of j.meshes){
if(edge&&!/^(Face|Ear[0-9]|Body|Mantle|Plume|Haunch|Foreleg|Mitten|Hind sock)/.test(m.name))continue;
gl.uniform1f(gl.getUniformLocation(p,'flatColor'),/^(Iris|Whisker|Lash|Smile)/.test(m.name)?1:0);
let f=m.primitives[0];[f.attributes.POSITION,f.attributes.NORMAL,f.attributes.COLOR_0].forEach((i,k)=>{gl.enableVertexAttribArray(loc[k]);gl.vertexAttribPointer(loc[k],3,gl.FLOAT,false,0,offset(i))});gl.drawElements(gl.TRIANGLES,j.accessors[f.indices].count,gl.UNSIGNED_SHORT,offset(f.indices))}}
lips();drawHand()}function toggle(b){spin=b;auto.textContent=b?tr("暂停"):tr("自动旋转")}
function reset(b){if(game&&b!==0)toyMode(false);toggle(false);a=b;h=.125;z=1;draw()}
auto.onclick=()=>{if(game)toyMode(false);toggle(!spin)};c.onpointerdown=e=>{
 if(ft<duration||e.isPrimary===false)return
 if(feeding){c.setPointerCapture(e.pointerId);steerFood(e);return}
 toggle(false);x=e.clientX;y=e.clientY;c.setPointerCapture(e.pointerId)
 if(game){steer(e);return}
 let zone=pick(e)
 if(sleeping){wake();return}
 if(typeof zone==='number'){paw(zone);return}
 if(zone==='chin')scratch()
 else if(zone==='head'){endPet();help();pet()}
 stroking=!!zone;drag=!zone
}
c.onpointermove=e=>{
 if(ft<duration||e.isPrimary===false)return
 if(feeding){steerFood(e);return}
 if(game){steer(e);return}if(stroking){return}
 if(drag){a-=(e.clientX-x)*.011;h=Math.max(-1,Math.min(1.4,h+(e.clientY-y)*.009));x=e.clientX;y=e.clientY;draw();aim=false}
 else {pointer(e);c.style.cursor=pick(e)?'pointer':'grab'}
}
c.onpointerup=c.onpointercancel=c.onlostpointercapture=()=>{drag=false;releaseTouch();aim=false}
function withdraw(e){
 aim=false
 if(feeding&&(!e||e.pointerType!=='touch'||e.type==='pointercancel'))parkSpoon()
}
c.onpointerleave=withdraw
c.onpointercancel=()=>{if(feeding)parkSpoon();drag=false;releaseTouch();aim=false}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&feeding)parkSpoon()})
c.onwheel=e=>{if(feeding||ft<duration)return;z=Math.max(.6,Math.min(2.6,z*Math.exp(-e.deltaY*.001)));draw()}
let wantedBreed=0
const breedRequests=new Map()
function switchBreed(index){
 if(!Number.isInteger(index)||index<0||index>=breedFiles.length)index=0
 breedSelect.value=String(index)
 wantedBreed=index
 const status=document.getElementById('breedStatus')
 status.hidden=true
 if(index===breedIndex)return
 const file=breedFiles[index]
 if(!file){
  status.hidden=false
  status.textContent=lang==='ja'?'猫を読み込み中…':'正在加载猫咪…'
  if(!breedRequests.has(index)){
   const path=index===1?'models/Lantern.glb':'models/AmericanTabbyPlus.glb'
   breedRequests.set(index,getAsset(path).then(data=>{
    if(new DataView(data.buffer).getUint32(0,true)!==0x46546c67)throw Error(path)
    breedFiles[index]=data
    if(wantedBreed===index)switchBreed(index)
   }).catch(e=>{
    console.warn(e)
    if(wantedBreed!==index)return
    breedSelect.value=String(wantedBreed=breedIndex)
    status.textContent=lang==='ja'?'もう一度選択してください':'加载失败，请重新选择'
    setTimeout(()=>{if(wantedBreed===breedIndex)status.hidden=true},3500)
   }).finally(()=>breedRequests.delete(index)))
  }
  return
 }
 bytes=file
 len=new DataView(file.buffer).getUint32(12,true)
 start=28+len
 j=JSON.parse(new TextDecoder().decode(file.subarray(20,20+len)))
 for(const target of [gl.ARRAY_BUFFER,gl.ELEMENT_ARRAY_BUFFER])gl.bufferData(target,file.subarray(start),gl.DYNAMIC_DRAW)
 bindCoat()
 gl.uniform1f(gl.getUniformLocation(p,'fineCoat'),index===1?2:index?1:0)
 breedIndex=index
 if(feeding){tray.contact=null;tray.dwell=0}
 pose(time);draw()
 try{localStorage.setItem('sora-breed',String(index))}catch{}
}
breedSelect.onchange=()=>switchBreed(Number(breedSelect.value))
let preferredBreed=0
try{preferredBreed=Number(localStorage.getItem('sora-breed'))}catch{}
switchBreed(preferredBreed)
// Read-only reactions. Advance the idle prompt after each interaction.
const bubble=$('bubble'),caption=$('caption')
let promptIndex=0,previousLine='',lastMode='idle'
const prompts=[
 ['想摸摸我的头吗？','頭をなでてくれる？'],
 ['下巴这里也拜托啦。','あごの下もお願い。'],
 ['来碰个爪吧！','ハイタッチしよう！'],
 ['有点想吃三文鱼了…','サーモン食べたいな…'],
 ['陪我追一会儿绒球吧！','ボールを追いかけたいな！']
]
function bubbleMode(){
 return ft<duration?'flip':feeding?'food':sleeping?'nap':game?'toy':elapsed<2.35?'pet':pawAge<1.08?'paw':callAge<1.65?'call':'idle'
}
function refreshBubble(){
 const mode=bubbleMode(),ja=lang==='ja'
 if(mode==='idle'&&lastMode!=='idle')promptIndex=(promptIndex+1)%prompts.length
 lastMode=mode
 const say=(zh,jp)=>ja?jp:zh
 let line=tip.textContent,title=say('小空','ソラ')
 if(mode==='idle'){
  line=prompts[promptIndex][+ja]
  title=say('小空想说','ソラのひとこと')
 }else if(mode==='pet'){
  line=gesture?say('嗯…就是这里。','ん〜、そこそこ。'):say('呼噜呼噜…好舒服。','ゴロゴロ…気持ちいい。')
 }else if(mode==='call'||mode==='paw'){
  line=mode==='call'?say('喵？你叫我呀？','にゃ？ 呼んだ？'):say('啪！碰到啦！','タッチ！')
 }else if(mode==='food'){
  title=say('已吃 '+tray.total+' 口',tray.total+' 口食べたよ')
  line=tray.n===3&&tray.age>=(tray.track?.duration??.62)?say('吃光啦，喵～','ごちそうさま！'):tray.age<.65?say('吧唧吧唧…','もぐもぐ…'):tray.dwell>0?say('让我闻闻…','くんくん…'):say('把勺子送到嘴边吧。','スプーンを口元へ。')
 }else if(mode==='nap'){
  line=say('呼…让我再睡一会儿。','すぅ…もう少しだけ。')
 }else if(mode==='toy'){
  title=say('抓到 '+count+' 次',count+' 回キャッチ')
  line=say('把绒球移到我爪边！','前足のそばで振ってね！')
 }
 $('rotateHint').hidden=mode!=='idle'
 const key=[title,line].join('|')
 if(previousLine===key&&tip.textContent===line)return
 previousLine=key
 caption.textContent=title;tip.textContent=line
 bubble.classList.toggle('satisfied',mode==='food'&&tray.n===3)
 if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  tip.animate?.([{opacity:.6,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:180})
}

refreshBubble()

onresize=draw;window.addEventListener?.("resize",()=>{if(feeding)parkSpoon()});draw()
function tick(now){
 let dt=Math.min(.09,(now-last)/1000)
 if(dt>=.016){
 last=now
 let flipping=ft<duration;updateFlip(dt);let active=elapsed<=2.4;handTime+=dt;pull=active&&ft>=duration?.095*ease(elapsed/.31)*ease((2.4-elapsed)/.39):0
 if(active)elapsed=stroking?Math.min(1.25,elapsed+dt):elapsed+dt
 advance(Math.min(.045,dt));let eating=feeding;updateMeal(dt);mixMusic();refreshBubble()
 if(playing){time=(time+dt)%8;seek.value=time}
 if(spin&&!game&&!flipping)a+=.52*dt
 let enabled=aim&&(followOn||game||feeding)&&!sleeping&&!spin&&elapsed>2.1,ex=(enabled?tx:0)-lookX,ey=(enabled?ty:0)-lookY
 lookX+=ex*(1-Math.exp(-dt*10));lookY+=ey*(1-Math.exp(-dt*10))
 paint();if(eating||flipping||callAge<1.72||openMouth>.001||sleeping||sleepMix>.001||game||focus>.001||pawAge<1.2||chin>.001||playing||spin||active||Math.abs(ex)+Math.abs(ey)>.0001){
 pose(time);draw()
 if(active){let [cx,cy,r]=headPoint();heart.style.left=(cx+r*.68)+'px';heart.style.top=(cy-r*(.73+.21*elapsed))+'px';heart.style.opacity=clamp((2.25-elapsed)*2);heart.hidden=elapsed>=2.35}
 }
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)

}