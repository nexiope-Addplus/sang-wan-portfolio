const $=id=>document.getElementById(id),node=(tag,css='',html='')=>{const n=document.createElement(tag);n.className=css;n.innerHTML=html;return n}
const query=new URLSearchParams(location.search),n=cases.findIndex(g=>location.pathname.endsWith(g.slug+'.html')),g=cases[n],wrap=document.querySelector('main')
const capture=query.has('frame'),small=matchMedia('(prefers-reduced-motion: reduce)')
if(capture)document.documentElement.className='capture '+query.get('frame')
const intro=document.querySelector('nav')
if(n<0){location.replace('index.html')}else{
document.title=g.short+' | Sang Wan Seo'
wrap.className=g.slug
const titles=['Smart <br><em>thermometer</em>','Fonday <br><em>Skin Check</em>','Rehab <em>OS</em>']
const lines=['Turn the device and compare six finishes.','Follow a skin check from a selfie to a shopping cart.','Explore shoulder flexion from 0° to 180°.']
const actions=[
'<div class="dots" role="group" aria-label="Finish"></div><div class="note" id="color"></div><div class="drag"><input aria-label="Rotation" id="slide" type="range" min="0" max="71"><b id="bearing"></b></div>',
'<div class="tabs" id="choices"></div><p class="note" id="step"></p>',
'<div class="tabs"><button id="muscle" aria-pressed="true">Muscle</button><button id="bone" aria-pressed="false">Bone</button></div><div class="read"><strong id="degrees">120°</strong><input aria-label="Shoulder angle" id="slide" type="range" min="0" max="180" step="2" value="120"></div><div class="ref"><button class="lite" id="pin">Pin angle</button><span id="delta">Compare two positions</span></div>']
const visuals=['<img id="spin" class="spin" draggable="false" alt="Thermometer">','<div class="cell back"><img id="back" alt=""></div><div class="cell"><img id="front" alt=""></div>','<canvas class="anatomy" width="1050" height="1200" id="anatomy" aria-label="Draggable shoulder motion"></canvas>']
wrap.innerHTML='<div class="viewport"><div class="stage"><div class="left"><div class="eyebrow">'+g.label+'</div><h1>'+titles[n]+'</h1><p class="lede">'+lines[n]+'</p><div class="tools">'+actions[n]+'</div></div>'+visuals[n]+'<button class="resume" id="pause"></button></div></div>'
if(query.has('inline')){document.documentElement.className='inline';const report=()=>parent.postMessage({kind:'size',slug:g.slug,value:document.querySelector('.stage').offsetHeight},'*');new ResizeObserver(report).observe(document.querySelector('.stage'));report()}else if(!capture){
const info=node('section','story','<div><span class="mark">PROJECT BRIEF</span><h2>'+g.prompt+'</h2></div><div>'+[['My role',g.note],['Built',g.outcome],['Try it',g.proof],['Tested','Browser preview checked at 320, 390, 768 and 1440 pixels wide in Chrome.']].map(([label,val])=>'<div class="detail"><h3>'+label+'</h3><p>'+val+'</p></div>').join('')+'</div>')
wrap.append(info)
function section(media,label,title,body){
 wrap.append(node('section','extras','<figure>'+media+'</figure><div><span class="mark">'+label+'</span><h2>'+title+'</h2><p>'+body+'</p></div>'))
}
const reel=(id,poster)=>'<video muted playsinline controls loop preload="none" poster="'+g.asset+poster+'.jpg" data-src="'+g.asset+id+'.mp4" aria-label="'+id+' demonstration"></video>'
section(reel(g.video,g.poster),['ORIGINAL WEBGL BUILD','PRODUCT VIDEO','EXERCISE LIBRARY'][n],g.caption,g.desc2)
if(n===0){
 section(reel('clip','turn'),'PRODUCT FILM','A closer look at the mechanism','A 12-second sequence isolates the rotating head. The interactive viewer above uses 72 rendered angles per finish to keep the source design files private.')
 section(reel('ear','earcover'),'INTERFACE VISUALIZATION','From a teaching photo to a 3D view','This AI feature mockup maps image colors to points. It is an interface illustration only and makes no clinical prediction.</p><small>Photo by B. Welleschik, <a href="https://commons.wikimedia.org/wiki/File:Otitis_media_incipient.jpg">Otitis media incipient</a>. Cropped, resized and adapted into a 3D visualization under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</small><p>')
}
if(n===1)section('<div class="browser"><img loading="lazy" src="assets/fd/fd-en-hero1440.jpg" alt="Fonday desktop homepage"><img loading="lazy" src="assets/fd/fd-en-hero390.jpg" alt="Mobile layout"></div>','RESPONSIVE WEBSITE','One homepage for three audiences','A skincare studio needs a consultation tool. Brands want to explain their products. Shoppers want to try a skin check. I gave each a distinct route on desktop and mobile. These are English adaptations of the site. The walkthrough above uses recorded screens and never accesses the camera or processes orders.')
if(n===2)section('<img loading="lazy" src="assets/rehab/compare.jpg" alt="Two anatomy layers shown at the same shoulder angle">','INTERACTION DESIGN','Compare positions without losing the reference','Pin an angle in the demonstration, then drag the arm. The difference updates as you move. Switching anatomy layers preserves the angle. This portfolio control illustrates the interface without measuring a person.')
for(const v of document.querySelectorAll('video')){
 let stopped=false,system=false
 v.onpause=()=>{if(!system)stopped=true}
 v.onplay=()=>{stopped=false}
 new IntersectionObserver(([e])=>{
 if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!small.matches&&!stopped){system=false;v.play().catch(()=>{})}}
 else if(!v.paused){system=true;v.pause()}
 },{threshold:.15}).observe(v)
}
}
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
small.onchange=()=>{if(small.matches)stop()}
document.addEventListener('visibilitychange',sync)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(document.querySelector('.viewport'))
window.plates={}
const pending={}
function load(k){return pending[k]??=new Promise((ok,no)=>{const s=node('script');s.src=g.asset+(n===0?'orbit/':'frames/')+k+'.js';s.onload=ok;s.onerror=no;document.body.append(s)})}
function tabs(box,index){Array.from(box.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index))}
let tick
if(n===0){
const choices=[['Porcelain','#f5f5f4','#ececeb'],['Ivory','#f4dab0','#dacbb5'],['Rose','#eca1ad','#edd0d6'],['Mint','#80bea9','#ccdfd5'],['Sky','#6b9dd8','#c2d8f1'],['Graphite','#20242b','#252931']]
let idx=3,point,request=0
const dots=document.querySelector('.dots'),pic=$('spin')
async function turn(i,f){
 const id=++request;busy=true
 await load(i);if(request!==id)return
 idx=i;frame=(Math.round(f)%72+72)%72
 const [title,color,wall]=choices[i]
 pic.src=plates[i][frame];pic.alt=title+' thermometer, '+frame*5+' degrees'
 slide.value=frame;slide.setAttribute('aria-valuetext',frame*5+' degrees')
 $('bearing').textContent=frame*5+'°'
 $('color').textContent='0'+(i+1)+' / 06   ·   '+title
 const pane=document.querySelector('.viewport')
 pane.style.background=wall;pane.style.color=i===5?'#fff':'';pane.style.setProperty('--hi',i===5?'#cbf5e4':'#153f37')
 tabs(dots,i);busy=false
}
choices.forEach(([title,color],i)=>{const b=node('button');b.style.setProperty('--dot',color);b.setAttribute('aria-label',title);b.title=title;b.onclick=()=>turn(i,frame);dots.append(b)})
slide.oninput=()=>{stop();turn(idx,+slide.value)}
pic.onpointerdown=e=>{if(!e.isPrimary)return;stop();point=[e.clientX,frame];pic.setPointerCapture(e.pointerId)}
pic.onpointermove=e=>{if(point&&pic.hasPointerCapture(e.pointerId))turn(idx,point[1]-(e.clientX-point[0])*72/pic.clientWidth)}
pic.onlostpointercapture=()=>point=null
tick=()=>turn(idx,frame+1);window.draw=turn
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
tick=()=>display((frame+1)%4);window.draw=display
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
window.draw=pose
}
window.draw(...[[3,0],[2],['muscle',120]][n]).then(()=>{started=true;window.ready=true;sync()})
}
