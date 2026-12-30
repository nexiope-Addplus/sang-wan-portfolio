'use strict';
const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q));
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const looks=[
 {name:"Suede & stone",pos:78,colors:['#63351e','#f9f4e7','#cec1a7'],pins:[[.809,.412],[.723,.547],[.778,.834]],tags:['Suede jacket','Ivory tee','Pleated trousers']},
 {name:"Soft tailoring",pos:75,colors:['#202335','#c4ad8f','#494747'],pins:[[.776,.443],[.69,.528],[.685,.887]],tags:['Navy blazer','Sand polo','Grey trousers']},
 {name:"Off-duty denim",pos:69,colors:['#819db2','#222120','#393735'],pins:[[.781,.441],[.664,.546],[.709,.834]],tags:['Denim jacket','Black tee','Black jeans']}
];
const tiers=['Essential','Elevated','Luxury'];
const advice=['A relaxed everyday take with easy-care fabrics and simple cuts.','Closer to the reference, with richer textures and more structure.','Investment pieces with premium fabrics and distinctive finishing.'];
// Each column is a family of related looks. The rows are outerwear, top and trousers.
const catalog=[
 [
 [['Canvas jacket',49],['Cotton blazer',69],['Denim shirt',39]],
 [['Pocket tee',15],['Cotton polo',24],['Black crew tee',12]],
 [['Stone chinos',35],['Grey chinos',46],['Straight jeans',34]]
 ],
 [
 [['Suede jacket',159],['Tailored blazer',179],['Trucker jacket',109]],
 [['Ivory tee',35],['Knit polo',69],['Heavyweight tee',39]],
 [['Pleated trousers',85],['Wool trousers',101],['Black jeans',81]]
 ],
 [
 [['Suede blouson',695],['Wool blazer',649],['Leather-trim denim',459]],
 [['Silk-blend tee',110],['Cashmere polo',235],['Mercerised tee',120]],
 [['Linen trousers',245],['Flannel trousers',286],['Selvedge jeans',216]]
 ]
];
let look=0,openPin=0,tier=1,match=[0,0,0],photo=null,palette,choice=null,scanId=0,edited=false;
const money=n=>'$'+n.toLocaleString('en-US');
const cut=(t,r,c)=>'<span class="cut t'+t+'" style="--row:'+r*50+'%;--col:'+c*50+'%" aria-hidden="true"></span>';
const swatches=arr=>arr.map((c,i)=>'<b style="background:'+c+';animation-delay:'+i*.12+'s"></b>').join('');
const total=t=>match.reduce((sum,c,r)=>sum+catalog[t][r][c][1],0);
const dialog=$('dialog'), file=$('#file'), visual=$('#visual'), small=()=>matchMedia('(max-width:740px)').matches;
const localServer=/^(127\.0\.0\.1|localhost)$/.test(location.hostname)&&location.port==='4347';
const key='strata-pilot-v1';
function retrieve(){try{return JSON.parse(localStorage.getItem(key))||{counts:{},signups:[]}}catch{return {counts:{},signups:[]}}}
function send(body){return fetch('/event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:true}).then(r=>{if(!r.ok)throw Error();return r.json()})}
function track(event){
 if(localServer){send({event}).catch(()=>{});return}
 try{let data=retrieve();data.counts[event]=(data.counts[event]||0)+1;localStorage.setItem(key,JSON.stringify(data))}catch{}
}
track('views');
function modal(title,top,body){
 $('#content').innerHTML='<div class="eyebrow">'+top+'</div><h2 id="modalName">'+title+'</h2>'+body;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
$('.x').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog && (e.clientX<dialog.getBoundingClientRect().left||e.clientX>dialog.getBoundingClientRect().right||e.clientY<dialog.getBoundingClientRect().top||e.clientY>dialog.getBoundingClientRect().bottom))dialog.close()};
dialog.onclose=()=>{scanId++;dialog.classList.remove('studio');$('#content').replaceChildren()};
function place(){
 const w=visual.clientWidth,h=visual.clientHeight,iw=Math.max(w,h*1817/866),ih=iw*866/1817;
 const offset=(iw-w)*parseFloat(getComputedStyle(visual.firstElementChild).objectPosition)/100;
 const coords=looks[look].pins.map(([x,y])=>[x*iw-offset,y*ih]);
 if(small()){
   coords[0][0]=(look===0?.608:look===1?.588:.574)*iw-offset;
   coords[0][1]=.396*ih;
   coords[0][0]=Math.max(coords[0][0],Math.min(w*.48,168));
 }
 all('.pin').forEach((b,i)=>{b.style.left=coords[i][0]+'px';b.style.top=coords[i][1]+'px'});
 let tip=$('.chip');if(!tip)return;
 const [x,y]=coords[openPin],size=tip.offsetWidth,margin=small()?10:w*.022;
 const right=small()?x<size+22:x+size+margin+19<w;
 const l=right?Math.min(w-size-margin,x+w*.04):Math.max(margin,x-size-w*.04);
 tip.classList.toggle('reverse',right);
 tip.style.left=l+'px';tip.style.top=y+'px';
 tip.style.setProperty('--span',Math.max(0,(right?l-x:x-l-size)-15)+'px');
}
function showPin(i){
 $('.chip')?.remove();
 openPin=i;
 all('.pin').forEach((b,n)=>b.setAttribute('aria-expanded',n===i));
 if(i>=0){
  const title=looks[look].tags[i],price=catalog[1][i][look][1];
  $('#pins').insertAdjacentHTML('beforeend','<button class="chip">'+cut(1,i,look)+'<span>'+title+'<small>'+money(price)+' · Elevated</small></span>'+icon('ne')+'</button>');
  $('.chip').onclick=()=>{useExample(look);render();compare(i)};
 }
 place();
}
function setHero(n){
 look=(n+3)%3;
 all('#visual > img').forEach((im,i)=>im.classList.toggle('active',i===look));
 $('#number').textContent='0'+(look+1);
 $('.progress').style.setProperty('--pos',look*100+'%');
 $('#pins').innerHTML=looks[look].tags.map(tag=>'<button class="pin" aria-label="View '+tag+'"></button>').join('');
 all('.pin').forEach((b,i)=>{b.onclick=()=>showPin(i);b.onpointerenter=e=>{if(e.pointerType==='mouse'&&i!==openPin)showPin(i)}});
 showPin(0);
}
function useExample(n){edited=false;photo=null;match=[n,n,n];palette=looks[n].colors;tier=1;choice=null}
function slide(delta){setHero(look+delta);if(!photo){useExample(look);render()}}
$('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1);
let sx,sy;
visual.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
visual.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>55&&Math.abs(e.changedTouches[0].clientY-sy)<50)slide(Math.sign(-dx))});
new ResizeObserver(place).observe(visual);
document.fonts.ready.then(place);
function recolor(){
 all('#tiers button').forEach((b,i)=>b.setAttribute('aria-pressed',i===tier));
 $('#products').innerHTML=match.map((c,r)=>{
  const [title,price]=catalog[tier][r][c];
  return '<button class="product" aria-label="Compare '+title+', '+money(price)+'"><div class="flat">'+cut(tier,r,c)+icon('plus')+'</div><div class="cap"><strong>'+title+'</strong><span>'+money(price)+'</span></div></button>';
 }).join('');
 all('.product').forEach((b,r)=>b.onclick=()=>compare(r));
 $('#total').textContent=money(total(tier));
 $('#advice').textContent=advice[tier];
 $('#choose').innerHTML='Choose '+tiers[tier]+' '+icon('arrow');
 $('#pref').innerHTML=choice===null?'':tiers[choice]+' · '+money(total(choice))+' outfit selected <button type="button">Clear</button>';
 if($('#pref button'))$('#pref button').onclick=()=>{choice=null;$('#pref').replaceChildren()};
}
function select(t){tier=t;choice=null;track('tier_'+t);recolor()}
function render(){
 const ref=$('#ref');
 ref.src=photo||all('#visual > img')[look].src;
 ref.style.objectPosition=photo?'center':looks[look].pos+'% top';
 ref.style.objectFit=photo?'contain':'cover';
 $('#resultLabel').textContent=photo?'Your colour match':'The breakdown';
 $('#matches').textContent=photo?'Your outfit edit.':'Build the look.';
 $('#edition').textContent=photo?'Your photo':looks[look].name;
 $('#colors').innerHTML=swatches(palette);
 $('#remove').hidden=!photo;
 $('#refine').hidden=!photo;
 $('#disclaimer').textContent=(photo?(edited?'You adjusted this look. ':'Based on colours in your photo. '):'')+'Preview only. Sample pieces and illustrative prices in USD.';
 $('#tiers').innerHTML=tiers.map((s,i)=>'<button>'+s+' <span>'+money(total(i))+'</span></button>').join('');
 all('#tiers button').forEach((b,i)=>b.onclick=()=>select(i));recolor();
}
function compare(row){
 track('compare');
 const c=match[row];
 modal(['Outerwear','Tops','Trousers'][row],'Compare pieces',tiers.map((name,t)=>{
 const [title,p]=catalog[t][row][c];return '<button class="compare">'+cut(t,row,c)+'<span><small>'+name+'</small>'+title+'</span><strong>'+money(p)+'</strong>'+icon('arrow')+'</button>'}).join('')+'<p>Choose a piece to see the full outfit in that price tier.</p>');
 all('.compare').forEach((b,t)=>b.onclick=()=>{select(t);dialog.close();go()});
}
function go(){
 $('#matches').focus({preventScroll:true});
 $('#finder').scrollIntoView({block:'start'});
}
$('#choose').onclick=()=>{choice=tier;track('choose_'+tier);recolor()};
$('#remove').onclick=()=>{useExample(look);render()};
$('#edits').innerHTML=looks.map((l,i)=>'<button class="look"><div class="editorial"><img alt="" style="object-position:'+l.pos+'% top" src="'+all('#visual > img')[i].src+'"></div><div class="cap">'+l.name+icon('ne')+'</div></button>').join('');
setHero(0);useExample(0);render();

const asHex=rgb=>'#'+rgb.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
function analyse(img){
 const canvas=document.createElement('canvas');canvas.width=96;canvas.height=112;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#f4f1eb';ctx.fillRect(0,0,96,112);ctx.drawImage(img,0,0,96,112);
 const pix=ctx.getImageData(0,0,96,112).data;
 const zones=[[19,78,29,61],[39,57,37,66],[27,70,74,101]];
 const sampled=[],points=[];
 zones.forEach(([a,b,c,d],row)=>{
  const bins=new Map();
  for(let y=c;y<d;y++)for(let x=a;x<b;x++){
   if(row===0&&x>38&&x<58)continue;
   const k=4*(y*96+x),rgb=[pix[k],pix[k+1],pix[k+2]],bin=rgb.map(n=>n>>5).join();
   let p=bins.get(bin)||[0,0,0,0,0,0];
   let weight=(Math.min(...rgb)>240&&row===0)?.25:1;
   rgb.forEach((q,i)=>p[i]+=q*weight);p[3]+=weight;p[4]+=weight*x;p[5]+=weight*y;bins.set(bin,p);
  }
  function score(bin){
   const rgb=bin.slice(0,3).map(x=>x/bin[3]);
   if(row!==1)return bin[3];
   const contrast=Math.hypot(...rgb.map((v,i)=>v-sampled[0][i]))/100;
   return bin[3]*(.15+Math.min(1,contrast)**2);
  }
  const best=[...bins.values()].sort((a,b)=>score(b)-score(a))[0];
  let px=best[4]/best[3],py=best[5]/best[3],chosen,scoreMin=Infinity;
  for(let y=c;y<d;y++)for(let x=a;x<b;x++){
   if(row===0&&x>38&&x<58)continue;
   const k=(y*96+x)*4;
   const loss=(x-px)**2+(y-py)**2+[0,1,2].reduce((sum,i)=>sum+((pix[k+i]-best[i]/best[3])*.55)**2,0);
   if(loss<scoreMin){scoreMin=loss;chosen=[(x+.5)/96,(y+.5)/112]}
  }
  points.push(chosen);
  sampled.push(best.slice(0,3).map(n=>n/best[3]));
 });
 const columns=sampled.map(([r,g,b],i)=>{
   let v=(r+g+b)/3;
   if(i===0)return r-b>12?0:v<91?1:2;
   if(i===1)return v<110?2:v>194?0:1;
   return v>126?0:v<35||v<55&&sampled[0][2]>88?2:1;
 });
 let scale=Math.min(1,1200/Math.max(img.naturalWidth,img.naturalHeight));
 canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
 ctx.fillStyle='#f4f1eb';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
 return {pic:canvas.toDataURL('image/jpeg',.9),colors:sampled.map(asHex),columns,points};
}
const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)');
const tones=[
 ['Ink',23,23,25],['Charcoal',55,54,54],['Slate',91,98,103],['Pewter',137,140,141],['Silver',184,187,188],
 ['Ivory',248,242,228],['White',253,253,253],['Stone',214,200,180],['Sand',194,164,132],['Camel',170,116,65],
 ['Chestnut',118,66,36],['Espresso',73,40,24],['Cocoa',102,79,63],['Taupe',157,137,119],['Navy',30,36,60],
 ['Indigo',51,79,125],['Denim',113,147,172],['Sky',169,204,230],['Sage',150,167,145],['Olive',102,104,61],
 ['Forest',35,74,53],['Teal',36,123,128],['Cobalt',40,78,200],['Rose',207,132,143],['Blush',241,201,191],
 ['Wine',108,26,44],['Red',208,47,41],['Copper',193,96,41],['Ochre',210,167,49],['Plum',98,64,112],['Lilac',178,153,203]
];
function shade(hex){
 const channels=hex.slice(1).match(/../g).map(part=>parseInt(part,16));
 const distance=t=>channels.reduce((s,v,i)=>s+(v-t[i+1])**2,0);
 return tones.reduce((a,b)=>distance(a)<distance(b)?a:b)[0];
}
let sceneTimer;
function startScene(markup){
 dialog.classList.add('studio');
 $('#content').innerHTML=markup;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('.x').focus({preventScroll:true});
}
function scan(n,custom){
 const id=++scanId;
 const colors=custom?custom.colors:looks[n].colors;
 const names=['Outerwear','Top','Trousers'];
 const src=custom?custom.pic:all('#visual > img')[n].src;
 const parts=colors.map((color,i)=>'<li style="--t:'+i+';--tone:'+color+'"><b></b><span>'+names[i]+'</span><strong>'+shade(color)+'</strong>'+icon('tick')+'</li>').join('');
 const spots=colors.map((color,i)=>'<i class="spot" style="--t:'+i+';--tone:'+color+'"></i>').join('');
 startScene('<div class="process"><div class="frame"><div class="film"><img alt="Reference outfit">'+spots+'<div class="light"></div></div><span class="mark">STRATA</span></div>'+
 '<div class="reading"><div class="eyebrow">Colour study</div><h2 id="modalName">Reading your <i>palette.</i></h2>'+
 '<ol>'+parts+'</ol><div class="timeline"></div><div class="status"><span aria-live="polite">Sampling the photo</span><button>Skip '+icon('arrow')+'</button></div></div></div>');
 const img=$('.film img'),holder=$('.frame');
 img.src=src;
 if(!custom)img.style.objectPosition=looks[n].pos+'% top';
 else img.style.objectFit='contain';
 function position(){
  if(!img.naturalWidth||!holder.isConnected)return;
  const w=holder.clientWidth,h=holder.clientHeight;
  const factor=(custom?Math.min:Math.max)(w/img.naturalWidth,h/img.naturalHeight);
  const width=img.naturalWidth*factor,height=img.naturalHeight*factor;
  const coords=custom?custom.points:looks[n].pins;
  all('.spot').forEach((p,i)=>{
   let x=(w-width)*(custom?.5:looks[n].pos/100)+coords[i][0]*width;
   let y=(custom?(h-height)/2:0)+coords[i][1]*height;
   p.style.left=Math.min(w-18,Math.max(18,x))+'px';
   p.style.top=Math.min(h-18,Math.max(18,y))+'px';
  });
 }
 img.onload=position;
 if(img.complete)position();
 const obs=new ResizeObserver(position);obs.observe(holder);
 function stop(){obs.disconnect();clearTimeout(sceneTimer);dialog.removeEventListener('close',stop)}
 dialog.addEventListener('close',stop);
 function finish(){
  stop();
  if(id!==scanId||!dialog.open)return;
  if(custom){
   edited=false;photo=custom.pic;palette=colors;match=custom.columns;choice=null;tier=1;track('uploads');
  }else{setHero(n);useExample(n);track('examples')}
  render();reveal();
 }
 $('.status button').onclick=finish;
 if(reduceMotion.matches){finish();return}
 sceneTimer=setTimeout(()=>{
  if(id!==scanId||!dialog.open)return;
  $('.status span').textContent='Styling three budgets';
  sceneTimer=setTimeout(finish,1050);
 },1950);
}
function reveal(){
 const boards=tiers.map((name,t)=>{
  const pieces=match.map((c,r)=>cut(t,r,c)).join('');
  return '<button class="board" style="--t:'+t+'" aria-label="Explore '+name+' for '+money(total(t))+'"><span class="boardLabel"><span>0'+(t+1)+'</span>'+name+'</span><span class="outfit">'+pieces+'</span><span class="boardPrice">'+money(total(t))+'<span>'+icon('ne')+'</span></span></button>';
 }).join('');
 startScene('<div class="result"><div class="eyebrow">Your style edit</div><h2 id="modalName">One look. <i>Three budgets.</i></h2><div class="boards">'+boards+'</div><div class="hint"><span class="palette">'+swatches(palette)+'</span><span>Choose a look to explore the pieces.</span><small>Sample prices in USD</small></div></div>');
 all('.board').forEach((b,t)=>b.onclick=()=>{
  select(t);dialog.close();requestAnimationFrame(go);
 });
}
$('#overview').onclick=reveal;
all('.look').forEach((b,i)=>b.onclick=()=>scan(i));
$('[data-try]').onclick=()=>scan(look);
all('[data-upload]').forEach(b=>b.onclick=()=>file.click());
async function readPhoto(f){
 if(!f||dialog.open)return;
 const alert=message=>modal('Try another photo','Photo guide','<p>'+message+'</p><p>Use a JPG, PNG, WebP or AVIF up to 15 MB. A centred outfit with a visible top and trousers works best.</p>');
 if(!/^image\/(jpeg|png|webp|avif)$/.test(f.type)||f.size>15*1024*1024)return alert('We can’t use that file type or size.');
 const url=URL.createObjectURL(f);
 try{
  const img=new Image();img.src=url;await img.decode();
  if(Math.min(img.naturalWidth,img.naturalHeight)<40)return alert('That image is too small to compare.');
  scan(null,analyse(img));
 }catch{alert('We couldn’t open that photo.')}finally{URL.revokeObjectURL(url)}
}
file.onchange=()=>{readPhoto(file.files[0]);file.value=''};
document.addEventListener('paste',e=>{if(e.target.tagName!=='INPUT'&&e.clipboardData.files.length)readPhoto(e.clipboardData.files[0])});
document.addEventListener('dragover',e=>{e.preventDefault();if(e.dataTransfer.types.includes('Files')&&!dialog.open)$('#drop').hidden=false});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)$('#drop').hidden=true});
document.addEventListener('drop',e=>{e.preventDefault();$('#drop').hidden=true;readPhoto(e.dataTransfer.files[0])});
const menu=$('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.setAttribute('aria-expanded','false')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.setAttribute('aria-expanded','false')});
all('[data-how]').forEach(b=>b.onclick=()=>{
 modal('How it works','STRATA',['Upload, drop or paste a screenshot. Choose a clear outfit centred in the frame. Your photo stays in this tab.','We sample colours from three parts of the photo to style a look from our demo wardrobe. Tap any piece to compare alternatives.','Pick a budget and join the waitlist. Our premium personal stylist is coming soon.'].map((s,i)=>'<div class="step"><b>0'+(i+1)+'</b><p>'+s+'</p></div>').join('')+'<button class="pill">Try an example '+icon('arrow')+'</button>');
 $('#content .pill').onclick=()=>scan(look);
});
const storage=localServer?'on this computer in the local pilot server':'in this browser on this device';
$('#notice').textContent='Demo only. Your email stays '+storage+'. No emails are sent.';
$('#privacy').onclick=()=>modal('Privacy','Local preview','<p>Photos are processed in memory in this tab. Remove your photo or reload to clear the preview.</p><p>We count page views, completed previews, comparisons and budget selections. Joining saves your email and optional budget preference '+storage+'. No external analytics or mailing services are connected.</p>');
$('#email').oninput=()=>$('#email').setCustomValidity('');
$('#signup').onsubmit=async e=>{
 e.preventDefault();
 const email=$('#email').value.trim().toLowerCase(),button=$('#signup button[type=submit]');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){$('#email').setCustomValidity('Enter a valid email address.');$('#email').reportValidity();return}
 button.disabled=true;
 try{
  let duplicate;
  if(localServer)({duplicate}=await send({event:'signup',email,tier:choice}));
  else{
   const d=retrieve();
   duplicate=d.signups.some(x=>x.email===email);
   if(!duplicate){d.signups.push({email,tier:choice,at:new Date().toISOString()});localStorage.setItem(key,JSON.stringify(d))}
  }
  $('#signup').reset();$('#signup').hidden=true;
  $('#success').textContent=duplicate?'You’re already on the demo list.':'You’re on the demo list. Thanks for joining!';
 }catch{$('#success').textContent='Couldn’t save your signup. Please check local storage and try again.'}
 finally{button.disabled=false}
};
$('#refine').onclick=()=>{
 const pending=match.slice();
 modal('Fine-tune your edit','Your photo',['Outerwear','Top','Trousers'].map((name,r)=>'<section class="adjust"><span class="label">'+name+'</span><div>'+[0,1,2].map(c=>'<button aria-label="'+catalog[tier][r][c][0]+'" aria-pressed="'+(pending[r]===c)+'">'+cut(tier,r,c)+'</button>').join('')+'</div></section>').join('')+'<button class="pill">Update outfit '+icon('arrow')+'</button>');
 all('.adjust button').forEach((b,i)=>b.onclick=()=>{
  let r=Math.floor(i/3);pending[r]=i%3;
  [...b.parentNode.children].forEach(el=>el.setAttribute('aria-pressed',b===el));
 });
 $('#content .pill').onclick=()=>{match=pending;edited=true;choice=null;render();dialog.close();go()};
};
