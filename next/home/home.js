const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)')
// key: name, what it is, group, page (pages are written by pages.cjs)
const work={
  gifts:['Parcel','Custom gifts','Stores','work/parcel/'],
  homes:['AUREL','Real estate','Places','work/aurel/'],
  field:['Aeris','Field service','Apps','work/aeris/'],
  eyewear:['VELORÉ','Eyewear','Stores','work/velore/'],
  room:['ORMA','Furniture','Stores','work/orma/'],
  salon:['Le Salon','Restaurant','Places','work/le-salon/'],
  serum:['Lumière','Skincare','Stores','work/lumiere/'],
  rehab:['Rehab OS','Healthcare','Apps','work/rehab-os/'],
  strata:['STRATA','Menswear','Stores','work/strata/'],
  device:['Thermometer','Electronics','Products','work/thermometer/'],
  leather:['Parcel Leather','Personalisation','Products','work/parcel-leather/'],
  ward:['Hospital room','Simulator','Places','work/hospital-room/']
}
const films=[['Lumière','Skincare','serum-loop','lumiere/assets/Lumiere-Paris-30s.mp4','lumiere/assets/og.jpg'],['Rehab OS','Healthcare','rehab-cinema-loop','assets/collection/rehab-cinema.mp4','assets/collection/rehab-cinema.webp'],['VELORÉ','Eyewear','velore-loop','assets/collection/velore.mp4','assets/collection/velore.jpg'],['Thermometer','Electronics','thermometer-loop','assets/collection/thermometer.mp4','assets/collection/thermometer.jpg'],['Parcel','Leather goods','parcel-loop','assets/collection/parcel-demo.mp4','parcel/v2/media/0-main.webp'],['ORMA','Furniture','orma-loop','orma/media/orma30.mp4','orma/media/lido.webp']].map(f=>[f[0],f[1],f[2],'../'+f[3],'../'+f[4]])

// Cards play a recording of the site in use while they are on screen
const cap=(a,b)=>`<span class="cap"><span>${a}</span><span>${b}</span></span>`
$('.cards').innerHTML=Object.entries(work).map(([k,[n,t,g,u]])=>`<a class="card" data-group="${g}" href="${u}"><span class="pic"><img loading="lazy" src="home/clip/${k}.webp" width="960" height="600" alt="${n}, ${t.toLowerCase()}"><video muted loop playsinline preload="none" data-src="home/clip/${k}.mp4" aria-hidden="true"></video></span>${cap(n,t)}</a>`).join('')
$('.reels').innerHTML=films.map(([n,t,l,,p],i)=>`<button class="reel" data-film="${i}" aria-label="Play the ${n} film"><span class="pic"><img loading="lazy" src="${p}" alt=""><video muted loop playsinline preload="none" data-src="../assets/collection/${l}.mp4" aria-hidden="true"></video></span>${cap(n,t)}</button>`).join('')
const box=$('dialog'),player=box.querySelector('video'),seen=new Set()
const sync=v=>{
  if(!seen.has(v)||calm.matches||box.open||document.hidden)return v.pause()
  if(!v.src){v.src=v.dataset.src;v.addEventListener('playing',()=>v.classList.add('on'),{once:true})}
  v.play().catch(()=>{})
}
const all=()=>document.querySelectorAll('.pic video').forEach(sync)
const eye=new IntersectionObserver(list=>list.forEach(({target,isIntersecting})=>{seen[isIntersecting?'add':'delete'](target);sync(target)}),{threshold:.35})
document.querySelectorAll('.pic video').forEach(v=>eye.observe(v))
document.addEventListener('visibilitychange',all);calm.addEventListener('change',all)
$('.reels').onclick=e=>{const b=e.target.closest('[data-film]');if(!b)return;player.src=films[b.dataset.film][3];box.showModal();all();player.play().catch(()=>{})}
box.querySelector('button').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};box.onclose=()=>{player.pause();player.removeAttribute('src');player.load();all()}

const groups=['All',...new Set(Object.values(work).map(w=>w[2]))]
$('.pick').innerHTML=groups.map((g,i)=>`<button aria-pressed="${!i}">${g}</button>`).join('')
$('.pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;const show=()=>{document.querySelectorAll('.pick button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.card').forEach(c=>c.hidden=b.textContent!=='All'&&c.dataset.group!==b.textContent)};document.startViewTransition&&!calm.matches?document.startViewTransition(show):show()}

// Opening screen: an endless sheet of pictures from the work. Drag it, or let it drift.
const tiles=[
  // picture, width / height, project
  ['noir',1.011,'eyewear'],['bottles',1,'gifts'],['dining',1.479,'room'],['plan',0.987,'homes'],['serum',0.72,'serum'],['arm',0.876,'rehab'],
  ['card',1.159,'leather'],['pump',0.991,'field'],['jacket',0.693,'strata'],['villa',1.24,'homes'],['notebook',0.952,'gifts'],['teal',0.893,'eyewear'],
  ['chair',0.924,'room'],['salon',1.201,'salon'],['skin',1,'serum'],['rail',1.47,'strata'],['device',0.722,'device'],['roof',1.065,'homes'],
  ['board',1,'gifts'],['hinge',1.26,'eyewear'],['tumbler',0.68,'leather'],['sofa',1.581,'room'],['drop',0.952,'serum'],['arlo',0.998,'eyewear'],
  ['night',1.424,'homes'],['rust',1.141,'room']
]
const field=$('.field'),open=$('.open'),say=$('.say'),COLS=7,ROWS=4
let W=0,H=0,cw=0,ch=0,px=-420,py=230,vx=0,vy=0,hold=null,moved=0,on=true,last=0,born=0,clear={x:0,y:0}
const wrap=(v,n)=>((v%n)+n)%n,rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)}
const list=Array.from({length:COLS*ROWS},(_,i)=>{const [n,ratio,k]=tiles[i%tiles.length],el=document.createElement('a');el.href=work[k][3];el.tabIndex=-1;el.draggable=false;el.innerHTML=`<img src="home/tile/${n}.webp" alt="" draggable="false"><span>${work[k][0]}</span>`;field.append(el);return{el,ratio,c:i%COLS,r:i/COLS|0,a:rnd(i),b:rnd(i+50),s:.82+rnd(i+90)*.18}})
function size(){W=open.clientWidth;H=open.clientHeight;const small=W<700;cw=Math.max(small?196:262,(W+(small?190:330))/COLS);ch=Math.max(small?176:236,(H+(small?190:300))/ROWS)
  const box=say.getBoundingClientRect();clear={x:Math.min(box.width/2+(small?8:22+W*.02),W*.6),y:box.height/2+(small?26:12+H*.025)}
  for(const t of list){const m=Math.min(cw*.8,ch*.81)*t.s,w=t.ratio>1?m*Math.min(1.16,Math.sqrt(t.ratio)+.06):m*Math.sqrt(t.ratio),h=w/t.ratio;t.w=w;t.h=h;t.x=t.c*cw+(cw-w)*(.12+.76*t.a);t.y=t.r*ch+(ch-h)*(.1+.8*t.b)+(t.c%2?ch*.42:0);t.el.style.width=w+'px';t.el.style.height=h+'px'}draw()}
// Pictures part around the headline instead of passing behind it: each one is pushed out from the middle, and shrinks as it slips past.
function draw(){const gw=COLS*cw,gh=ROWS*ch,age=calm.matches?1e6:performance.now()-born
  for(const t of list){const x=wrap(t.x+px+cw,gw)-cw,y=wrap(t.y+py+ch,gh)-ch,A=clear.x+t.w*.34,B=clear.y+t.h*.34,ux=(x+t.w/2-W/2)/A,uy=(y+t.h/2-H/2)/B,r=Math.hypot(ux,uy)||.001,R=Math.sqrt(r*r+1),k=Math.min(1,Math.max(0,(age-t.a*700)/800)),e=1-Math.pow(1-k,3),s=Math.min(1,Math.pow(r/R,1.4)*1.14)
    t.el.style.transform=`translate3d(${(W/2+ux/r*R*A-t.w/2).toFixed(1)}px,${(H/2+uy/r*R*B-t.h/2).toFixed(1)}px,0) scale(${(s*(.7+.3*e)).toFixed(3)})`;t.el.style.opacity=(Math.min(1,Math.max(0,s*3.2-.5))*e).toFixed(3);t.el.style.pointerEvents=s>.4?'auto':'none'}}
function tick(now){if(!on)return;const dt=Math.min(40,now-last||16);last=now
  if(!hold){const drift=calm.matches?0:.016;px+=(vx-drift)*dt;py+=(vy-drift*.35)*dt;const f=Math.pow(.995,dt);vx*=f;vy*=f}
  draw();requestAnimationFrame(tick)}
field.addEventListener('pointerdown',e=>{if(e.button)return;hold={x:e.clientX,y:e.clientY,t:performance.now()};moved=0;vx=vy=0})
addEventListener('pointermove',e=>{if(!hold)return;const n=performance.now(),dx=e.clientX-hold.x,dy=e.pointerType==='touch'?0:e.clientY-hold.y,dt=Math.max(8,n-hold.t);moved+=Math.abs(dx)+Math.abs(dy);if(moved>5)field.classList.add('held');px+=dx;py+=dy;vx=vx*.5+dx/dt*.5;vy=vy*.5+dy/dt*.5;hold={x:e.clientX,y:e.clientY,t:n}})
const drop=()=>{if(!hold)return;if(performance.now()-hold.t>90)vx=vy=0;hold=null;setTimeout(()=>field.classList.remove('held'))};addEventListener('pointerup',drop);addEventListener('pointercancel',drop)
field.addEventListener('click',e=>{if(moved>5)e.preventDefault()})
new ResizeObserver(size).observe(open);document.fonts.ready.then(size)
new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was){last=0;requestAnimationFrame(tick)}}).observe(open)
born=performance.now();size();requestAnimationFrame(tick)

// A card grows into the recording on its project page, and back again
const mark=u=>{for(const c of document.querySelectorAll('.card')){const r=c.getBoundingClientRect();c.firstElementChild.style.viewTransitionName=c.href===u&&r.bottom>0&&r.top<innerHeight?'shot':''}}
addEventListener('pageswap',e=>mark(e.activation?.entry?.url))
addEventListener('pagereveal',e=>{if(!e.viewTransition)return;mark(window.navigation?.activation?.from?.url);e.viewTransition.finished.finally(()=>mark())})
