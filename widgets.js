
window.plates={}
const casesJSON=JSON.parse(JSON.stringify(window.cases))
for(const host of document.querySelectorAll('[data-widget]')){
const local=host.attachShadow({mode:'open'}),wrap=document.createElement('div')
const style=document.createElement('link');style.rel='stylesheet';style.href='style.css'
const css=document.createElement('style');css.textContent='.viewport{border-radius:0}.stage{font-family:Arial, sans-serif} .stage .resume{position:absolute;right:3%;bottom:4%}'
local.append(style,css,wrap)
const cases=casesJSON,n=cases.findIndex(g=>g.slug===host.dataset.widget),g=cases[n],capture=false,small=matchMedia('(prefers-reduced-motion: reduce)')
const $=id=>local.getElementById(id),node=(t)=>document.createElement(t)
let draw
wrap.className=g.slug
const titles=['Smart <br><em>thermometer</em>','Fonday <br><em>Skin Check</em>','Rehab <em>OS</em>']
const lines=['Turn the device and compare six finishes.','Follow a skin check from a selfie to a shopping cart.','Explore shoulder flexion from 0° to 180°.']
const actions=[
'<div class="dots" role="group" aria-label="Finish"></div><div class="note" id="color"></div><div class="drag"><input aria-label="Rotation" id="slide" type="range" min="0" max="71"><b id="bearing"></b></div>',
'<div class="tabs" id="choices"></div><p class="note" id="step"></p>',
'<div class="tabs"><button id="muscle" aria-pressed="true">Muscle</button><button id="bone" aria-pressed="false">Bone</button></div><div class="read"><strong id="degrees">120°</strong><input aria-label="Shoulder angle" id="slide" type="range" min="0" max="180" step="2" value="120"></div><div class="ref"><button class="lite" id="pin">Pin angle</button><span id="delta">Compare two positions</span></div>']
const visuals=['<img id="spin" class="spin" draggable="false" alt="Thermometer">','<div class="cell back"><img id="back" alt=""></div><div class="cell"><img id="front" alt=""></div>','<canvas class="anatomy" width="1050" height="1200" id="anatomy" aria-label="Draggable shoulder motion"></canvas>']
wrap.innerHTML='<div class="viewport"><div class="stage"><div class="left"><div class="eyebrow">'+g.label+'</div><h1>'+titles[n]+'</h1><p class="lede">'+lines[n]+'</p><div class="tools">'+actions[n]+'</div></div>'+visuals[n]+'<button class="resume" id="pause"></button></div></div>'
const pause=$('pause'),slide=$('slide')
let running=!small.matches&&!capture,visible=false,timer=null,frame=0,started=false,busy=false
function sync(){
clearInterval(timer)
pause.classList.toggle('off',!running)
pause.setAttribute('aria-label',running?'Pause demo':'Play demo')
if(visible&&running&&!document.hidden&&started)timer=setInterval(()=>{if(!busy)tick()},[96,3200,66][n])
}
function stop(){running=false;sync()}
pause.onclick=()=>{running=!running;sync()}
small.addEventListener('change',()=>{if(small.matches)stop()})
document.addEventListener('visibilitychange',sync)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(local.querySelector('.viewport'))

const pending={}
function load(k){return pending[k]??=new Promise((ok,no)=>{const s=node('script');s.src=g.asset+(n===0?'orbit/':'frames/')+k+'.js';s.onload=ok;s.onerror=no;document.body.append(s)})}
function tabs(box,index){Array.from(box.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index))}
let tick
if(n===0){
const choices=[['Porcelain','#f5f5f4','#ececeb'],['Ivory','#f4dab0','#dacbb5'],['Rose','#eca1ad','#edd0d6'],['Mint','#80bea9','#ccdfd5'],['Sky','#6b9dd8','#c2d8f1'],['Graphite','#20242b','#252931']]
let idx=3,point,request=0
const dots=local.querySelector('.dots'),pic=$('spin')
async function turn(i,f){
 const id=++request;busy=true
 await load(i);if(request!==id)return
 idx=i;frame=(Math.round(f)%72+72)%72
 const [title,color,wall]=choices[i]
 pic.src=plates[i][frame];pic.alt=title+' thermometer, '+frame*5+' degrees'
 slide.value=frame;slide.setAttribute('aria-valuetext',frame*5+' degrees')
 $('bearing').textContent=frame*5+'°'
 $('color').textContent='0'+(i+1)+' / 06   ·   '+title
 const pane=local.querySelector('.viewport')
 pane.style.background=wall;pane.style.color=i===5?'#fff':'';pane.style.setProperty('--hi',i===5?'#cbf5e4':'#153f37')
 tabs(dots,i);busy=false
}
choices.forEach(([title,color],i)=>{const b=node('button');b.style.setProperty('--dot',color);b.setAttribute('aria-label',title);b.title=title;b.onclick=()=>turn(i,frame);dots.append(b)})
slide.oninput=()=>{stop();turn(idx,+slide.value)}
pic.onpointerdown=e=>{if(!e.isPrimary)return;stop();point=[e.clientX,frame];pic.setPointerCapture(e.pointerId)}
pic.onpointermove=e=>{if(point&&pic.hasPointerCapture(e.pointerId))turn(idx,point[1]-(e.clientX-point[0])*72/pic.clientWidth)}
pic.onlostpointercapture=()=>point=null
tick=()=>turn(idx,frame+1);draw=turn
}else if(n===1){
const stages=[['Selfie',1,4,'Frame the face for a sample scan.'],['Results',4,5,'Show the areas highlighted in the report.'],['Picks',5,6,'Match the report to product suggestions.'],['Cart',6,7,'Group items into a morning routine.']]
const choices=$('choices')
async function display(k){
 frame=k;const [lbl,a,b,txt]=stages[k];tabs(choices,k)
 $('step').textContent=txt
 for(const [id,key] of [['back',a],['front',b]]){
 const img=$(id);img.src=g.asset+'s'+key+'.webp';img.alt='Shopify example screen '+key
 if(!capture&&!small.matches)img.animate([{opacity:.45,translate:'0 15px'},{opacity:1,translate:'0 0'}],{duration:360})
 }
}
stages.forEach(([lbl],i)=>{const b=node('button','',lbl);b.onclick=()=>{stop();display(i)};choices.append(b)})
tick=()=>display((frame+1)%4);draw=display
}else{
const canvas=$('anatomy'),ctx=canvas.getContext('2d')
let pivot=[342,620],layer='muscle',angle=120,ref=null,request=0,direction=1
function plot(bitmap,track,value){
 const [x,y,z,w,ux,uy,tx,ty]=track
 const cx=x*1920-530,cy=y*1200,tipX=tx*1920-530,tipY=ty*1200
 pivot=[cx,cy]
 ctx.drawImage(bitmap,530,0,1050,1200,0,0,1050,1200)
 const angle=value*Math.PI/180,rad=202
 ctx.lineCap='round';ctx.lineWidth=5;ctx.strokeStyle='#faffffc9'
 ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx,cy+327);ctx.setLineDash([11,12]);ctx.stroke();ctx.setLineDash([])
 ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,rad,Math.PI/2,Math.PI/2-angle,true);ctx.closePath();ctx.fillStyle='#64f7ca2a';ctx.fill()
 ctx.beginPath();ctx.arc(cx,cy,rad,Math.PI/2,Math.PI/2-angle,true);ctx.strokeStyle='#7ff7ce';ctx.lineWidth=6;ctx.stroke()
 ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(tipX,tipY);ctx.stroke()
 for(const [x,y,r] of [[cx,cy,12],[tipX,tipY,24]]){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#07141a';ctx.fill();ctx.stroke()
 }
 ctx.beginPath();ctx.arc(tipX,tipY,10,0,Math.PI*2);ctx.fillStyle='#88ffdb';ctx.fill()
}

async function pose(kind,value){
 const id=++request;busy=true
 layer=kind;angle=Math.round(Math.min(180,Math.max(0,value))/2)*2
 await load(kind);if(request!==id)return
 const [data,track]=plates[kind][angle/2]
 const im=new Image();im.src='data:image/webp;base64,'+data;await im.decode();if(request!==id)return
 plot(im,track,angle);$('degrees').textContent=angle+'°';slide.value=angle;canvas.dataset.frame=kind+angle
 for(const name of ['muscle','bone'])$(name).setAttribute('aria-pressed',kind===name)
 if(ref!==null)$('delta').textContent=ref+'° pinned  ·  '+(angle-ref>0?'+':'')+(angle-ref)+'°'
 busy=false
}
for(const k of ['muscle','bone'])$(k).onclick=()=>{stop();pose(k,angle)}
$('pin').onclick=()=>{stop();ref=angle;pose(layer,angle)}
slide.oninput=()=>{stop();pose(layer,+slide.value)}
function drag(e){
const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1050/r.width-pivot[0],y=(e.clientY-r.top)*1200/r.height-pivot[1]
if(Math.hypot(x,y)>45)pose(layer,Math.atan2(Math.max(0,x),y)*180/Math.PI)
}
canvas.onpointerdown=e=>{if(!e.isPrimary)return;stop();canvas.setPointerCapture(e.pointerId);drag(e)}
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))drag(e)}
tick=()=>{if(angle>=158)direction=-1;if(angle<=22)direction=1;pose(layer,angle+2*direction)}
draw=pose
}
let initializing=false
function refreshWidget(){
 const r=host.getBoundingClientRect()
 visible=r.top<innerHeight && r.bottom>0 && r.width>0 && r.height>0
 if(!initializing && r.top<innerHeight+1100 && r.bottom> -1100){
   initializing=true
   draw(...[[3,0],[2],['muscle',120]][n]).then(()=>{started=true;host.dataset.ready="true";sync()}).catch(()=>{initializing=false})
 }
 sync()
}
new IntersectionObserver(refreshWidget,{rootMargin:'1100px'}).observe(host)
for(const event of ['load','pageshow','resize','scroll','focus'])window.addEventListener(event,refreshWidget,{passive:true})
requestAnimationFrame(refreshWidget)
}
