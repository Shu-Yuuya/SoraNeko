process.chdir(require('path').resolve(__dirname,'..','dist'))
require('fs').mkdirSync('CatWork',{recursive:true})
const fs=require('fs'),s=fs.readFileSync('SoraLantern.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(s)
const NodeFilter={SHOW_TEXT:4},state={},localStorage={getItem:n=>state[n],setItem:(n,v)=>state[n]=v}
let heart={style:{}},rub={style:{},setPointerCapture(){}},follow={}
let stub=new Proxy({},{get:()=>()=>true})
let events={},nodes=[]
class AC{
 constructor(){this.currentTime=0;this.state='running'}
 createGain(){return {gain:{setTargetAtTime(v){this.value=v},cancelScheduledValues(){}},connect(){},disconnect(){}}}
 createBufferSource(){let n={playbackRate:{},connect(){},start(){},stop(){this.stopped=true}};nodes.push(n);return n}
 createBuffer(c,n,r){let data=Array.from({length:c},()=>new Float32Array(n));return {duration:n/r,numberOfChannels:c,sampleRate:r,getChannelData:i=>data[i]}}
 suspend(){this.state='suspended';return Promise.resolve()}
 resume(){this.state='running';return Promise.resolve()}
}
let dom={},document={addEventListener:(e,f)=>{let prev=events[e];events[e]=()=>{prev?.();f()}},getElementById:id=>dom[id]??=( {style:{},setPointerCapture(){},value:'58',setAttribute(){},classList:{toggle(){}},getContext:()=>stub})};let c={style:{},getContext:()=>stub,clientWidth:800,clientHeight:600},skel={getContext:()=>({})},pad={style:{}},devicePixelRatio=1,save={},outline={},motion={},auto={},skeleton={},seek={},window={AudioContext:AC},requestAnimationFrame=()=>{}
Object.assign(document,{documentElement:{},body:{},createTreeWalker:()=>({nextNode:()=>false}),querySelectorAll:()=>[]})
eval(s.replace('pose(0)\nlet lines', 'pose(0)\nlet lines').replace('onresize=draw;',`

function shot(k){fs.writeFileSync('CatWork/frame'+k+'.bin',Buffer.concat(meshes.flatMap(m=>[Buffer.from(m.P.buffer),Buffer.from(m.N.buffer)])))}
setLang('ja');if(tr('后空翻')!=='バク宙'||translateText('摸摸头')!=='頭をなでる'||!scoreText(3).includes('3 回'))throw Error('ja')
setLang('zh');if(translateText('あごをなでる')!=='挠下巴'||!translateText('前足の近くでじゃらしてね · キャッチ 3 回').includes('3 次'))throw Error('zh')

setLang('ja');check(tr('灯笼猫')==='提灯ねこ','breed translation');setLang('zh')
for(const k of [1,2,0,2,1]){
 breedSelect.value=String(k);breedSelect.onchange()
 let file=fs.readFileSync('../assets/models/'+breedNames[k])
 check(Buffer.from(breedFiles[k]).equals(file),'export')
 check(Buffer.from(bytes.subarray(start)).equals(file.subarray(28+file.readUInt32LE(12))),'model')
 check(meshes.every(m=>m.P.every(Number.isFinite)),'pose');check(state['sora-breed']===String(k),'persistence')
}
console.log('switch OK')
events.pointerdown();callBtn.onclick();ac.currentTime=.45;advance(.04);pose(0);draw()
if(openMouth<.3)throw Error('mouth')
muteBtn.onclick();if(master.gain.value!==0)throw Error('mute')
muteBtn.onclick();document.hidden=true;events.visibilitychange();if(ac.state!=='suspended')throw Error('background')
document.hidden=false;events.visibilitychange()
reset(0)
const press={button:0,isPrimary:true,pointerId:1},scratchBtn=$('scratch')
function check(cond,msg){if(!cond)throw Error(msg)}
function run(t){for(let i=0;i<t;i++){ac.currentTime+=.025;tick(ac.currentTime*1000)}}

function batch(ms){
 clearCalls(.08)
 for(let i=0;i<8;i++){
  if(i<2)callBtn.onclick()
  else if(i<4)$('shake').onclick()
  else if(i%2)rub.onclick()
  else scratchBtn.onclick()
  if(i<7)ac.currentTime+=ms/1000
 }
 check(calls.length===8&&!calls.some(v=>v.src.stopped),'lost event')
 console.log(ms,calls.map(v=>v.id),calls.map(v=>+(v.start-calls[0].start).toFixed(3)))
 fs.writeFileSync('CatWork/burst'+ms+'.json',JSON.stringify(calls.map(v=>[v.id,v.start,v.duck])))
 $('nap').onclick();check(!calls.length,'nap queue');wake();clearCalls(.03)
}
batch(80);batch(115);ac.currentTime+=1;last=ac.currentTime*1000
rub.onpointerdown(press);let old=voice;check(old.id==='head'&&!old.src.loop&&!bed,'head')
rub.onpointerup();rub.onclick({detail:1});check(old===voice,'double')
run(6);scratchBtn.onpointerdown(press);check(!old.src.stopped&&voice.id==='chin'&&!voice.src.loop,'switch')
old=voice;run(26);check(openMouth>.1,'mouth');run(104);check(voice===old&&elapsed===1.25&&!bed&&openMouth<.001,'held')
scratchBtn.onpointerup();run(30);rub.onclick({detail:0});run(9);check(voice.id==='head'&&!bed,'keyboard')
run(100);check(!bed,'finish')
run(32);console.log('sync tests passed');reset(0);c.setPointerCapture=()=>{}
function hit([clientX,clientY]){c.onpointerdown({clientX,clientY});c.onlostpointercapture()}
function steps(n){for(let k=0;k<n;k++){ac.currentTime+=.025;advance(.025);if(elapsed<2.4)elapsed+=.025;pose(0);paint()}}
hit(headPoint());check(voice.id==="head","canvas");hit(pawPoint(-1));steps(14);shot(0);if(side!==-1)throw Error('side')
steps(40);hit(pawPoint(1));steps(14);shot(40)
hit(project(5,0,-.065,.66));steps(32);shot(80);if(voice.id!=='chin'||bed||chin<.9)throw Error('chin')
$('nap').onclick();steps(45);shot(22);if(bedName!=='sleep'||sleepMix<.99)throw Error('nap')
$('toy').onclick();let [cx,cy,r]=headPoint();steer({clientX:cx+.39*r,clientY:cy+1.8*r});steps(50);console.log('hits',count)
steps(60);if(count!==1)throw Error('toy')
$('toy').onclick();steps(42)
for(let [w,h] of [[375,812],[360,640],[844,390],[1366,768]]){c.clientWidth=w;c.clientHeight=h;draw();console.log(w,h,pawPoint(1),headPoint())}
ac.currentTime+=3;callBtn.onclick();for(let id of Object.keys(bank)){if(!isFinite(buffer(id).duration))throw Error(id)};console.log(Object.keys(cache),nodes.length,bedName);function snap(n){
 let obj=placeHand()
 fs.writeFileSync('CatWork/new'+n+'.bin',Buffer.concat(meshes.flatMap(m=>[Buffer.from(m.P.buffer),Buffer.from(m.N.buffer)])))
 if(obj)fs.writeFileSync('CatWork/hand'+n+'.bin',Buffer.concat([Buffer.from(obj.out.buffer),Buffer.from(obj.F.slice().buffer)]))
 console.log(n,a,z,Math.min(...meshes.map(m=>Math.min(...m.P.filter((_,k)=>k%3===1)))))
}
musicBtn.onclick();check(goal===0,'music off');musicBtn.onclick();check(goal>0,'music on')
for(let breed=0;breed<3;breed++){
 switchBreed(breed);reset(1.57);let countBefore=nodes.length
 $('feed').onclick();run(55)
 check(feeding&&nodes.length===countBefore&&tray.total===0,'wait for player')
 function offer(){const [x,y]=mouthPoint();c.onpointermove({clientX:x,clientY:y})}
 offer();run(16)
 check(tray.total===1&&nodes.length===countBefore+1&&spoon.ready,'first bite')
 c.onpointermove({clientX:80,clientY:200});run(63)
 check(tray.total===1&&spoon.out.every(Number.isFinite),'stop when away')
 offer();run(63)
 check(tray.total===3&&nodes.length===countBefore+4,'finish one serving')
 check(tray.track.gain.gain.value===.92&&voice.id==='head','soft meal')
 check(voice.start>=tray.track.start+tray.track.duration+.11,'no overlap')
 run(76);check(nodes.length===countBefore+4,'exactly one meow');check(tray.n===0&&tray.total===3,'refill')
 $('feed').onclick()
 check(!feeding&&a===1.57&&!$('feed').disabled,'restored')
 $('feed').onclick();$('toy').onclick();check(!feeding&&game,'switch toy');$('toy').onclick()
}
console.log('snack tests passed')
for(let i=0;i<9;i++){
 const b=buffer('lick'+i)
 check(b.sampleRate===44100&&b.numberOfChannels===2&&Math.max(...levels['lick'+i])>.3,'stereo')
}
setLang('zh');run(100);rub.onclick();run(4);check(tip.textContent.includes('呼噜'),'pet status')
run(105);feedBtn.onclick();run(20);setLang('ja');run(3)
check(tip.textContent.includes('スプーン'),'ja bubble')
feedBtn.onclick();$('nap').onclick();run(9);$('nap').onclick();check(!sleeping,'wake')
console.log('bubble and stereo passed')
switchBreed(0);reset(-.43);rub.onclick();run(20);snap(0);scratchBtn.onclick();run(23);snap(1)
setLang('ja');flipButton.onclick();if(!tip.textContent.includes('見てて'))throw Error('status')
run(8);snap(2);switchBreed(2);run(18);snap(3);run(12);snap(4);run(11);snap(5);run(16);snap(6);run(23);snap(7)
if(a!==-.43||z!==1||flipButton.disabled||ft<2.1)throw Error('land')
onresize=draw;`))

