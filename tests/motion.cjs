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
 createBuffer(c,n,r){return {duration:n/r,getChannelData:()=>new Float32Array(n)}}
 suspend(){this.state='suspended';return Promise.resolve()}
 resume(){this.state='running';return Promise.resolve()}
}
let dom={},document={addEventListener:(e,f)=>{let prev=events[e];events[e]=()=>{prev?.();f()}},getElementById:id=>dom[id]??=( {style:{},setPointerCapture(){},value:'58',setAttribute(){},classList:{toggle(){}},getContext:()=>stub})};let c={getContext:()=>stub,clientWidth:800,clientHeight:600},skel={getContext:()=>({})},pad={style:{}},devicePixelRatio=1,save={},outline={},motion={},auto={},skeleton={},seek={},window={AudioContext:AC},requestAnimationFrame=()=>{}
Object.assign(document,{documentElement:{},body:{},createTreeWalker:()=>({nextNode:()=>false}),querySelectorAll:()=>[]})
eval(s.replace('pose(0)\nlet lines', 'pose(0)\nlet lines').replace('onresize=draw;',`



for(let breed of [0,1,2]){
 switchBreed(breed)
 reset(-.43);flipButton.onclick()
 let before=null,low=1,high=0,maxZ=0,checkpoints=[]
 for(let i=0;i<=126;i++){
  if(i)updateFlip(1/60)
  pose(i/60)
  let min=1,top=-1
  for(const m of meshes)for(let j=0;j<m.P.length;j+=3){
   let y=m.P[j+1]
   min=Math.min(min,y)
   let v=(10*y-1.746)*Math.cos(h)-((10*m.P[j]-.1)*Math.sin(a)+(10*m.P[j+2]-.12)*Math.cos(a))*Math.sin(h)
   top=Math.max(top,v*z*.37)
  }
  low=Math.min(low,min);high=Math.max(high,top)
  let center=[7,11].map(k=>world[1][k]*.32+world[3][k]*.4+world[5][k]*.28)
  if(before)maxZ=Math.max(maxZ,Math.abs(center[1]-before[1]))
  before=center
  if(breed===0&&i%4===0)console.log(ft.toFixed(2),min.toFixed(3),center.map(v=>v.toFixed(3)).join(' '))
 }

 console.log('breed',breed,'floor',low,'screen peak',high,'max dz',maxZ)
 updateFlip(.01)
 if(!Number.isFinite(low)||low<-.001||high>.99||ft<duration)throw Error('pose')
}
onresize=draw;`))
