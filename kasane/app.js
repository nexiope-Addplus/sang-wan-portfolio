'use strict';
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const photos=window.teaImages||[0,1,2].map(i=>'media/'+i+'.webp');
const tins=photos.map((src,i)=>{const im=i?new Image():$('still');if(i)im.src=src;return im});
const loaded=Promise.all(tins.map(im=>im.decode()));
const portrait=matchMedia('(max-aspect-ratio:11/10),(max-width:730px) and (orientation:portrait)');
let selected=0,busy=false,scene,zoomOff=()=>{};
function layout(){
 const el=$('land'),ratio=el.clientWidth/el.clientHeight/(1672/941);
 const sx=Math.min(ratio,Math.max(1,ratio*.85)),sy=sx/ratio;
 const focus=portrait.matches?.50:.741;
 const left=sx>1?1-sx:Math.max(0,Math.min(1-sx,.677-sx*focus)),top=(1-sy)*.42;
 $('still').style.setProperty('--objx',sx<1?left*100/(1-sx)+'%':'100%');
 $('still').style.setProperty('--objy','42%');
 const style=document.querySelector('main').style;
 style.setProperty('--lensX',Math.min(94,(.812-left)*100/sx)+'%');
 style.setProperty('--lensY',(.655-top)*el.clientHeight/sy+'px');
 return [sx,sy,left,top];
}
new ResizeObserver(layout).observe($('land'));

const clamp=x=>Math.max(0,Math.min(1,x));
function lightStage(){
 const canvas=$('weather'),gl=canvas.getContext('webgl',{antialias:false,alpha:true,depth:false});
 if(!gl||reduce.matches)return;
 const program=gl.createProgram();
 function compile(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s)
 }
 compile(gl.VERTEX_SHADER,`attribute vec2 vertex;
 varying vec2 st;
 void main(){st=vec2(.5+.5*vertex.x,.5-.5*vertex.y);gl_Position=vec4(vertex,0.,1.);}`);
 compile(gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 st;
 uniform sampler2D a,b;
 uniform vec4 framing;
 uniform vec2 lamp;
 uniform vec4 lens;
 uniform float phase,dir;
 float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
 }
 float mist(vec2 v){
  vec2 p=floor(v),f=fract(v);f=f*f*(3.-2.*f);
  return mix(mix(hash(p),hash(p+vec2(1.,0.)),f.x),mix(hash(p+vec2(0.,1.)),hash(p+1.),f.x),f.y);
 }
 void main(){
  vec2 uv=framing.xy+st*framing.zw;
  vec2 delta=(uv-lens.xy)*vec2(1.777,1.);
  float dist=length(delta);
  float radius=lens.z*.165;
  float zoom=1.-smoothstep(radius-.004,radius,dist);
  uv=mix(uv,lens.xy+(uv-lens.xy)*.545,zoom);
  vec3 c=texture2D(a,uv).rgb;
  float glow=0.;
  if(phase>0.){
   vec2 m=uv*vec2(6.,5.)+vec2(phase*1.35,-phase);
   float field=mist(m)*.55+mist(m*2.22)*.28+mist(m*4.8)*.17;
   float distance=(phase-.5)*1.95+dir*(st.x-.5)*.88+.2*(st.y-.5)+(field-.5)*.54;
   float blend=smoothstep(-.18,.18,distance);
   c=mix(c,texture2D(b,uv).rgb,blend);
   glow=blend*(1.-blend);
   c=mix(c,vec3(1.,.97,.89),glow*.63);
  }
  float x=uv.x-.677;
  float mask=(1.-smoothstep(.157,.164,abs(x)))*smoothstep(.165,.181,uv.y-x*x)* (1.-smoothstep(.77,.79,uv.y+x*x*.66));
  float d=uv.x-lamp.x+.045*(uv.y-lamp.y);
  float beam=exp(-d*d*190.);
  float core=exp(-d*d*2200.);
  float foil=smoothstep(.28,.68,c.g*.85+c.r*.15);
  float shine=mask*(beam*.8+core*.24)*(1.-smoothstep(.05,.58,abs(uv.y-lamp.y)));
  c+=shine*(c*.27+vec3(1.,.91,.67)*(.056+foil*.33));
  float ring=1.-smoothstep(.001,.003,abs(dist-radius));
  c+=lens.z*(ring*.6+zoom*pow(clamp(dist/max(radius,.001),0.,1.),6.)*.08);
  gl_FragColor=vec4(c,1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const p=gl.getAttribLocation(program,'vertex');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 const loc=Object.fromEntries(['a','b','framing','lamp','lens','phase','dir'].map(n=>[n,gl.getUniformLocation(program,n)]));
 const textures=tins.map(img=>{
  const t=gl.createTexture(),T=gl.TEXTURE_2D;gl.bindTexture(T,t);
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(T,k,gl.CLAMP_TO_EDGE);
  for(const k of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(T,k,gl.LINEAR);
  gl.texImage2D(T,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);return t;
 });
 gl.uniform1i(loc.a,0);gl.uniform1i(loc.b,1);
 let width,height,sx,sy,left,top,tx=.548,ty=.41,x=.86,y=.5,from=selected,to=selected,t0=0,direction=1,raf;
 let zoom=0,mag=false,lx=.677,ly=.48,gx=lx,gy=ly;
 const glass=$('glass'),stage=document.querySelector('main');
 function magnify(value){
  mag=value;stage.classList.toggle('magnifying',mag);glass.setAttribute('aria-pressed',mag);
  glass.title=mag?'Close magnifier':'Magnify the tin';glass.setAttribute('aria-label',glass.title);
  draw()
 }
 zoomOff=()=>magnify(false);
 glass.hidden=false;
 glass.onclick=()=>{gx=.685;gy=.485;magnify(!mag)};
 function frame(now){
  canvas.classList.add('ready');
  zoom+=((mag?1:0)-zoom)*.19;lx+=(gx-lx)*.2;ly+=(gy-ly)*.2;
  gl.uniform4f(loc.lens,lx,ly,zoom,0);
  raf=0;
  const t=from===to?0:clamp((now-t0)/1040);
  x+=(tx-x)*.084;y+=(ty-y)*.084;
  gl.uniform2f(loc.lamp,x,y);gl.uniform1f(loc.phase,t);gl.uniform1f(loc.dir,direction);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,textures[from]);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,textures[to]);
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(t>=1)from=to;
  if(Math.abs(zoom-(mag?1:0))>.001||mag&&Math.abs(gx-lx)+Math.abs(gy-ly)>.0002||from!==to||Math.abs(tx-x)+Math.abs(ty-y)>.0003)draw();
 }
 function draw(){if(!raf)raf=requestAnimationFrame(frame)}
 function size(){
  width=canvas.clientWidth;height=canvas.clientHeight;
  const d=Math.min(devicePixelRatio,2100/width,1350/height);
  canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);gl.viewport(0,0,canvas.width,canvas.height);
  [sx,sy,left,top]=layout();
  gl.uniform4f(loc.framing,left,top,sx,sy);
  draw()
 }
 new ResizeObserver(size).observe(canvas);size();
 function point(e){
  const u=left+sx*e.clientX/width,v=top+sy*(e.clientY-canvas.getBoundingClientRect().top)/height;
  const over=u>.514&&u<.84&&v>.172&&v<.786;
  if(over){gx=u;gy=v;if(mag&&e.pointerType==='touch')gy=Math.max(.19,gy-.115)}
  stage.dataset.zoom=over;
  return over
 }
 let drag=null,moved=false;
 stage.addEventListener('pointerdown',e=>{
   drag=[e.clientX,e.clientY];moved=false;
 });
 stage.addEventListener('click',e=>{
  if(moved||e.target!==stage||busy||reduce.matches)return;
  if(point(e)){magnify(!mag)}else zoomOff()
 });
 window.addEventListener('keydown',e=>{if(e.key==='Escape')zoomOff()});
 stage.addEventListener('pointermove',e=>{
  if(e.buttons&&drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>8)moved=true;
  point(e);
  tx=.678+.186*Math.tanh((left+sx*(e.clientX/width)-.677)*6);
  ty=.22+.5*clamp(e.clientY/height);draw()
 });
 canvas.addEventListener('webglcontextlost',()=>{scene=null;stage.classList.remove('magnifying');canvas.hidden=true;glass.hidden=true});
 return (idx,sign)=>{from=to;to=idx;direction=sign;t0=performance.now();x=sign===1?.87:.5;tx=.567;draw()};
}
loaded.then(()=>{scene=lightStage()}).catch(err=>console.warn('Still photography mode',err));
const teas=[
 {name:'Uji Matcha',type:'Ceremonial grade',mass:30,price:38,place:'Uji, Kyoto',alt:'Pine-green matcha tin above the tea fields of Uji',note:'Stone-ground in Uji, Kyoto. A soft, velvety matcha with a deep umami finish.',flavour:'Sweet pea, cream, toasted almond',detail:'The youngest leaves are steamed and dried before the stems and veins are removed. Stone milling turns the remaining leaf into a fine powder that whisks into a cloud of green foam.',amount:2,water:70,temp:75,seconds:20,action:'Whisk',steps:['Warm a bowl, dry it and sift in the matcha.','Add a splash of warm water and smooth out any lumps. Pour in the rest.','Whisk in small, quick zigzags. Lift the whisk through the foam to finish.']},
 {name:'Kyoto Hojicha',type:'Slow roasted',mass:60,price:26,place:'Kyoto, Japan',alt:'Copper hojicha tin among maple leaves in Kyoto',note:'Roasted in Kyoto until the leaves turn amber. Warm notes of cocoa and caramel.',flavour:'Cacao, caramel, roasted chestnut',detail:'Heat changes the bright green leaves to a deep russet. The first pour brings out a nutty aroma, followed by a mellow sweetness that pairs well with dark chocolate.',amount:4,water:150,temp:90,seconds:45,action:'Steep',steps:['Place the roasted leaves in a warmed teapot.','Pour hot water over the leaves. Close the lid and start the timer.','Pour every drop into your cup to keep the leaves ready for a second infusion.']},
 {name:'Yame Gyokuro',type:'Shade grown',mass:50,price:54,place:'Yame, Fukuoka',alt:'Midnight-blue gyokuro tin on a river stone in Yame',note:'Shade-grown in Yame, Fukuoka. A silky green tea with a lingering sea-sweet finish.',flavour:'Nori, fresh herbs, honeydew',detail:'Weeks in the shade give these needle-shaped leaves their deep green colour. A small pot and cooler water draw out a concentrated, savoury first infusion.',amount:5,water:60,temp:55,seconds:120,action:'Steep',steps:['Place the leaves in a small, shallow teapot.','Let the water cool to 55°C. Pour slowly around the edge and start the timer.','Without shaking the pot, pour slowly into a small cup. Taste in sips.']}
];
const sheet=$('sheet'),inside=$('inside');
const nameHTML=t=>t.name.replace(/ (.+)$/,' <em>$1</em>');
const icon=n=>'<svg class="ic" aria-hidden="true"><use href="#'+n+'"/></svg>';
function update(){
 const t=teas[selected];
 document.body.dataset.idx=selected;
 $('tea').innerHTML=nameHTML(t);
 for(const k of ['type','note','place'])$(k).textContent=t[k];
 $('mass').textContent=t.mass+' g';$('num').textContent='0'+(selected+1);
 $('pos').style.transform='translateX('+selected*100+'%)';$('price').textContent='$'+t.price;
 $('still').src=photos[selected];$('still').alt=t.alt;
}
function change(i,sign=i>selected?1:-1){
 if(busy||i===selected)return;
 busy=true;zoomOff();
 selected=i;
 if(reduce.matches){$('weather').hidden=true;update();busy=false;return}
 if(scene){$('weather').hidden=false;scene(i,sign)}
 else $('still').animate([{opacity:1},{opacity:.1},{opacity:1}],{duration:780});
 const items=[...$('copy').children];
 items.forEach((node,j)=>node.animate([{opacity:1},{opacity:0,transform:'translateY('+(-14*sign)+'px)'}],{duration:250,delay:j*26,fill:'forwards'}));
 setTimeout(()=>{
  update();
  items.forEach((node,j)=>{
   node.getAnimations().forEach(a=>a.cancel());
   node.animate([{opacity:0,transform:'translateY('+sign*28+'px)'},{opacity:1,transform:'none'}],{duration:560,delay:j*55,fill:'backwards',easing:'cubic-bezier(.15,.75,.21,1)'})
  })
 },365);
 setTimeout(()=>busy=false,1060);
}
const step=d=>change((selected+d+3)%3,d);
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
window.addEventListener('keydown',e=>{
 if(sheet.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')step(e.key==='ArrowRight'?1:-1)
});
let wheel=0,last=0,start;
window.addEventListener('wheel',e=>{
 if(sheet.open||e.ctrlKey||e.metaKey||document.documentElement.scrollHeight>innerHeight+2)return;
 if(e.timeStamp-last>200)wheel=0;
 last=e.timeStamp;
 if(busy){wheel=Infinity;return}
 wheel+=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(isFinite(wheel)&&Math.abs(wheel)>42){step(Math.sign(wheel));wheel=Infinity}
},{passive:true});
const main=document.querySelector('main');
main.addEventListener('pointerdown',e=>{if(!main.classList.contains('magnifying')&&!e.target.closest('button'))start=e});
main.addEventListener('pointercancel',()=>start=null);
window.addEventListener('pointerup',e=>{
 if(!start)return;
 const dx=start.clientX-e.clientX,dy=start.clientY-e.clientY;start=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)step(Math.sign(dx));
});
let cart=[0,0,0];
try{const a=JSON.parse(localStorage.getItem('kasane-bag'));if(Array.isArray(a)&&a.length===3&&a.every(n=>Number.isSafeInteger(n)&&n>=0&&n<100))cart=a}catch{}
function count(){
 $('count').textContent=cart.reduce((v,n)=>v+n,0);
 document.querySelector('.cart').setAttribute('aria-label','Open bag, '+$('count').textContent+' tins');
 try{localStorage.setItem('kasane-bag',JSON.stringify(cart))}catch{}
}
count();
const addButton=t=>'<button class="solid" data-add>Add to bag<span class="dash"></span>$'+t.price+'</button>';
const pair=(a,b)=>'<div class="pair"><span>'+a+'</span><span>'+b+'</span></div>';
const nav=(name,label)=>'<button class="pair" data-open="'+name+'"><span class="big">'+label+'</span>'+icon('arr')+'</button>';
const thumb=i=>'<img alt="" src="'+photos[i]+'">';
const wide=i=>'<img class="wide" src="'+photos[i]+'" alt="'+teas[i].alt+'">';
const artwork=i=>`<svg class="brew-art" aria-hidden="true" viewBox="0 0 410 100" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
<path opacity=".25" d="M26 85h139m80 0h139M96 89h53m88 0h29"/>
<ellipse cx="205" cy="85" rx="56" ry="4" opacity=".12" fill="currentColor" stroke="none"/>
<path d="M161 43Q166 72 189 79l1 5q15 3 30 0l1-5q23-7 28-36M189 79q16 4 32 0"/>
<ellipse cx="205" cy="43" rx="44" ry="8"/>
<ellipse cx="205" cy="45" rx="37" ry="5.5" stroke="none" fill="${['#88964d','#a14a23','#9eaa55'][i]}"/>
<path d="M169 57q35 16 72 0m-69 5q33 14 66 0" opacity=".4"/>
<g class="vapour"><path d="M194 34c9-8-11-14-2-23M205 29c12-7-9-16 0-25M217 34c10-7-10-13 0-23"/></g>
<path stroke-width=".9" opacity=".55" d="M18 78q35-26 57-14t44 2t41 6M258 66q18-15 40-3t40 0t54 9M45 78q25-10 38-5t36-1M326 77q26-14 43-5"/></svg>`;
let activePanel='',brewIndex=0,interval,remaining,until;
const timeString=s=>[Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':');
function tick(){
 inside.classList.toggle("brewing",!!until);
 if(until)remaining=Math.max(0,Math.ceil((until-Date.now())/1000));
 $('clock').textContent=timeString(remaining);
 $('progress').value=teas[brewIndex].seconds-remaining;
 if(!remaining){inside.classList.remove('brewing');clearInterval(interval);until=0;$('timerLabel').textContent='Ready to serve';$('go').textContent='Repeat'}
}
function timer(){
 if(until){
  tick();inside.classList.remove('brewing');clearInterval(interval);until=0;if(remaining)$('go').textContent='Resume';
 }else{
  if(!remaining)remaining=teas[brewIndex].seconds;
  until=Date.now()+remaining*1000;$('go').textContent='Pause';
  $('timerLabel').textContent=teas[brewIndex].action+' timer';tick();interval=setInterval(tick,200)
 }
}
function panel(key,idx=selected,keep=false){
 inside.classList.remove('brewing');zoomOff();const t=teas[idx],scroll=inside.parentElement.scrollTop;
 clearInterval(interval);until=0;activePanel=key;
 let title,tag,body;
 if(key==='navigation'){
  title='Kasane';tag='Menu';body=nav('collection','Our teas')+nav('brew','Brewing guide')+nav('story','Our story')+nav('bag','Your bag')
 }else if(key==='collection'){
  title='Our <em>teas</em>';tag='The collection';
  body=teas.map((p,i)=>`<button class="line" data-i="${i}">${thumb(i)}<span><span class="big">${nameHTML(p)}</span><small class="muted">${p.type} &nbsp; · &nbsp; ${p.mass} g &nbsp; · &nbsp; $${p.price}</small></span>${icon('arr')}</button>`).join('')
 }else if(key==='detail'){
  title=nameHTML(t);tag='Tea 0'+(idx+1)+' / 03';
  body=wide(idx)+'<p>'+t.detail+'</p>'+pair('Origin',t.place)+pair('Tasting notes',t.flavour)+pair('Net weight',t.mass+' g')+nav('brew','Brewing guide')+addButton(t)
 }else if(key==='story'){
  title='Layers of <em>tea</em>';tag='Our story';
  body=wide(0)+'<p>We built Kasane around three moments in a day. A bowl of bright matcha at first light. Gyokuro, poured slowly in the afternoon. The warmth of roasted hojicha after dinner.</p><p>Look closely at the tins. Each line follows a ridge in the landscape, from the hills of Kyoto to the valleys of Yame.</p>'+nav('collection','Explore the collection')+'<p class="muted">A fictional tea house designed by Sang Wan Seo. The packaging and landscapes are AI-generated concept imagery. This store is a demonstration.</p>'
 }else if(key==='brew'){
  brewIndex=idx;remaining=t.seconds;title='Brewing <em>guide</em>';tag='One serving';
  body='<div class="modes">'+teas.map((p,i)=>`<button data-brew="${i}" aria-pressed="${i===idx}">${p.name.split(' ')[1]}</button>`).join('')+'</div>'+
   `<div class="facts"><span><small>Tea</small>${t.amount} g</span><span><small>Water</small>${t.water} ml</span><span><small>Heat</small>${t.temp}°C</span></div><ol>${t.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
   ${artwork(idx)}<div class="tag" id="timerLabel" aria-live="polite">${t.action} timer</div><div class="timer"><output id="clock" role="timer">${timeString(t.seconds)}</output><button class="solid" id="go">Start</button><button data-brew="${idx}">Reset</button></div><meter id="progress" min="0" max="${t.seconds}" value="0" aria-label="Elapsed time"></meter>`
 }else if(key==='bag'||key==='checkout'){
  const preview=key==='checkout';title=preview?'Review <em>order</em>':'Your <em>bag</em>';tag=preview?'Demo checkout':'Kasane';
  body=cart.map((n,i)=>{
   if(!n)return '';
   const p=teas[i];
   return `<div class="line">${thumb(i)}<section><h3>${p.name}</h3><span class="muted">${p.mass} g × ${n}</span>${preview?'':`<div class="qty"><button aria-label="Decrease ${p.name}" data-minus="${i}">−</button>${n}<button aria-label="Increase ${p.name}" data-plus="${i}" ${n>=99?'disabled':''}>+</button></div>`}</section><b>$${p.price*n}</b></div>`
  }).join('');
  if(body){
   const total=cart.reduce((v,n,i)=>v+n*teas[i].price,0);
   body+='<div class="summary">Subtotal <strong>$'+total+' USD</strong></div><p class="muted">Demo store. No payment or delivery will take place.</p>'+
   (preview?'<button class="solid" data-open="done">Complete demo order</button><button data-open="bag">Edit bag</button>':'<button class="solid" data-open="checkout">Preview checkout</button><button data-close>Continue exploring</button>');
  }else body='<p>Your bag is empty.</p>'+nav('collection','Find your tea')
 }else if(key==='done'){
  cart=[0,0,0];count();title='Thank <em>you.</em>';tag='Demo complete';body='<p>You’ve reached the end of the demo. No order was sent and no payment was taken.</p>'+nav('brew','Try a brewing ritual')+nav('collection','Explore the collection')
 }
 $('sheetLabel').textContent=tag;
 inside.innerHTML='<h2 id="panelTitle" tabindex="-1">'+title+'</h2>'+body;
 if(!sheet.open)sheet.showModal();
 if(!keep)$('panelTitle').focus({preventScroll:true});
 sheet.scrollTop=keep?scroll:0;
}
sheet.addEventListener('close',()=>{clearInterval(interval);until=0;activePanel=''});
$('close').onclick=()=>sheet.close();
sheet.addEventListener('click',e=>{if(e.clientX<sheet.getBoundingClientRect().left)sheet.close()});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 const d=btn.dataset;
 if(btn.id==='go')timer();
 if('close'in d)sheet.close();
 if('i'in d){sheet.close();change(+d.i)}
 if(d.open)panel(d.open);
 if('brew'in d)panel('brew',+d.brew);
 
 if('add'in d||'plus'in d||'minus'in d){
  const i=Number(d.plus??d.minus??selected);
  cart[i]=Math.max(0,Math.min(99,cart[i]+('minus'in d?-1:1)));
  count();panel('bag',selected,!('add'in d));
  $('announce').textContent=teas[i].name+' quantity '+cart[i];
  if(!('add'in d))inside.querySelector('[data-'+('minus'in d?'minus':'plus')+'="'+i+'"]')?.focus({preventScroll:true})
 }
});
let audio,level,enabled=false;
$('sound').onclick=async()=>{
 if(!audio){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC){$('soundText').textContent='Unavailable';return}
  audio=new AC();level=audio.createGain();level.gain.value=0;level.connect(audio.destination);
  // Filtered air, with a slow change of pressure.
  const buf=audio.createBuffer(2,audio.sampleRate*6,audio.sampleRate);
  for(let ch=0;ch<2;ch++){const data=buf.getChannelData(ch);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1}
  const wind=audio.createBufferSource(),f=audio.createBiquadFilter(),slow=audio.createOscillator(),amp=audio.createGain();
  wind.buffer=buf;wind.loop=true;f.frequency.value=610;slow.frequency.value=.14;amp.gain.value=215;
  slow.connect(amp).connect(f.frequency);wind.connect(f).connect(level);slow.start();wind.start()
 }
 await audio.resume();enabled=!enabled;
 level.gain.setTargetAtTime(enabled?.12:0,audio.currentTime,.3);
 $('sound').setAttribute('aria-pressed',enabled);$('soundText').textContent=enabled?'Sound on':'Sound off'
};

