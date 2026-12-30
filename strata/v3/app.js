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
const localServer=/^(127\.0\.0\.1|localhost)$/.test(location.hostname)&&location.port==='4357';
const key='strata-pilot-v3';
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
dialog.onclose=()=>{scanId++;dialog.classList.remove('studio','productPage');$('#content').replaceChildren()};
const styleLabels=['Warm minimal','Tailored','Off-duty'];
let basis=[0,0,0],preference=-1,cap=0,preferredTier=1,displayMode='wear',returnView=false;
const uniform=()=>match.every(v=>v===match[0]);
const modelOf=m=>m[1]===m[2]?m[1]:m[0];
const resultStyle=()=>modelOf(match);
const recommendation=()=>{
 const options=tiers.map((_,i)=>i).filter(i=>total(i)<=cap);
 return cap?(options.at(-1)??0):1;
};
function chooseProfile(){
 match=preference<0?basis.slice():Array(3).fill(preference);
 edited=false;choice=null;preferredTier=recommendation();tier=preferredTier;
 displayMode=uniform()?'wear':'flat';
}
function explain(){
 if(cap && cap<total(0))return 'Closest option is '+money(total(0)-cap)+' over your '+money(cap)+' budget.';
 if(cap)return tiers[preferredTier]+' is the closest match within '+money(cap)+'.';
 return uniform()?'Choose a look to see each piece. Prices in USD.':'Custom mix. Model photos show the nearest styled outfit.';
}
const modelImage=(c,t)=>'<span aria-hidden="true" class="modelImage w'+c+' m'+t+'"></span>';
function buildCards(){
 const c=resultStyle();
 return tiers.map((s,t)=>{
  const flag=cap?(t===preferredTier&&total(t)<=cap?'Best fit':total(t)>cap?'Over budget':''):'';
  return '<button class="editCard" data-tier="'+t+'" style="--n:'+t+'" aria-label="Explore '+s+', '+money(total(t))+(flag?', '+flag:'')+'">'+
   '<span class="modelWrap">'+modelImage(c,t)+'<span class="outfit">'+match.map((col,r)=>cut(t,r,col)).join('')+'</span>'+(flag?'<span class="flag">'+flag+'</span>':'')+'</span>'+
   '<span class="lookInfo"><span>'+s+'</span><b>'+money(total(t))+'</b>'+icon('ne')+'</span></button>';
 }).join('');
}
const toggleMarkup=()=>'<button data-view="wear">On model</button><button data-view="flat">Pieces</button>';
function display(){
 all('.boardSet').forEach(b=>b.dataset.view=displayMode);
 all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===displayMode));
 all('.mixed').forEach(el=>el.hidden=uniform()||displayMode==='flat');
}
function wire(scope){
 scope.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{displayMode=b.dataset.view;display()});
 scope.querySelectorAll('.editCard').forEach(b=>b.onclick=()=>{select(+b.dataset.tier);if(dialog.open)dialog.close();requestAnimationFrame(go)});
 display();
}
function showStage(){
 $('.studioSwitch').innerHTML=styleLabels.map((s,i)=>'<button aria-pressed="'+(uniform()&&match[0]===i)+'">'+s+'</button>').join('');
 all('.studioSwitch button').forEach((b,i)=>b.onclick=()=>{
  if(!photo){setHero(i);basis=[i,i,i];palette=looks[i].colors}
  preference=i;chooseProfile();render();all('.studioSwitch button')[i].focus({preventScroll:true});
 });
 $('#atelier .viewSwitch').innerHTML=toggleMarkup();
 $('#runway').className='boardSet';
 $('#runway').innerHTML=buildCards();
 $('#why').innerHTML=explain()+(!uniform()&&cap?' <span class="mixed">Model photos show the nearest styled outfit.</span>':'');
 $('#atelier .tailor').innerHTML=(cap?'Budget '+money(cap):'Personalise my edit')+' '+icon('ne');
 wire($('#atelier'));
}
function reveal(){
 startScene('<div class="salon"><div class="eyebrow">Your style edit</div><h2 id="modalName">One look. <i>Three budgets.</i></h2><div class="salonTools"><button class="link tailor">Style &amp; budget '+icon('ne')+'</button><div class="viewSwitch">'+toggleMarkup()+'</div></div><div class="boardSet">'+buildCards()+'</div><div class="salonNote">'+explain()+(!uniform()&&cap?' <span class="mixed">Model photos show the nearest styled outfit.</span>':'')+'</div></div>');
 wire($('.salon'));$('.salon .tailor').onclick=()=>settings(true);
}
function settings(back=false){
 dialog.classList.remove('studio','productPage');
 let pending=preference;
 const styleButtons=['Match photo',...styleLabels].map((s,i)=>'<button type="button" aria-pressed="'+(i-1===pending)+'">'+(i?modelImage(i-1,1):'<img alt="">')+'<span>'+s+'</span></button>').join('');
 modal('Make it yours.','Personal styling','<form id="styling"><div class="label">Style direction</div><div class="choices">'+styleButtons+'</div><label for="spend" class="label">Outfit budget · USD</label><div class="amount"><span>$</span><input id="spend" placeholder="Any budget" type="number" inputmode="numeric" min="1" max="99999" step="1" value="'+(cap||'')+'"></div><div class="suggestions">'+[100,300,500,1200].map(n=>'<button type="button" data-spend="'+n+'">'+money(n)+'</button>').join('')+'<button type="button" data-spend="">Any</button></div><p id="fit" aria-live="polite"></p><button class="pill">Show my edit '+icon('arrow')+'</button></form>');
 const pic=$('.choices img');pic.src=photo||all('#visual > img')[look].src;pic.style.objectPosition=photo?'center':looks[look].pos+'% top';
 const budget=$('#spend');
 function review(){
  const cost=tiers.map((s,t)=>basis.reduce((sum,c,i)=>sum+catalog[t][i][pending<0?c:pending][1],0));
  const max=Number(budget.value);
  const best=cost.findLastIndex(p=>p<=max);
  $('#fit').textContent=!max?'Three options from '+money(cost[0])+' to '+money(cost[2])+'.':best<0?'This look starts at '+money(cost[0])+', '+money(cost[0]-max)+' over budget.':tiers[best]+' at '+money(cost[best])+' fits your budget.';
  all('[data-spend]').forEach(b=>b.setAttribute('aria-pressed',budget.value===b.dataset.spend));
 }
 all('.choices button').forEach((b,i)=>b.onclick=()=>{pending=i-1;all('.choices button').forEach(el=>el.setAttribute('aria-pressed',b===el));review()});
 all('[data-spend]').forEach(b=>b.onclick=()=>{budget.value=b.dataset.spend;review()});
 budget.oninput=review;review();
 $('#styling').onsubmit=e=>{e.preventDefault();preference=pending;cap=Number(budget.value);chooseProfile();render();if(back)reveal();else{dialog.close();$('#atelier').scrollIntoView({block:'start'})}};
}
all('[data-pref]').forEach(b=>b.onclick=()=>settings(false));
$('#enlarge').onclick=reveal;

// The editorial photos have individually traced seams in 900 x 429 coordinates.
const seamPaths=[
 ['M612 102L596 113Q549 126 538 140Q529 145 499 232L493 256L493 304Q488 340 510 391Q517 369 549 370L542 330L551 273L547 326L560 364L602 374L620 286L635 185Q636 150 612 102ZM675 104L692 122L738 144Q749 150 753 194L769 254L762 305L740 358L733 332L713 320L678 206Q675 175 675 104Z',
 'M625 131Q647 146 676 131L677 193L703 297L616 310L630 219Q642 164 625 131Z',
 'M561 365L602 374L613 323L644 324L708 312Q736 338 733 364L726 429H565Z'],
 ['M582 119L562 136Q514 154 506 167Q485 187 487 290L489 384L496 429H561L590 349Q609 268 582 119ZM640 120L659 139L712 161Q727 175 756 273Q762 307 734 385L721 364L701 343Q668 285 662 217L652 154Z',
 'M582 121L597 151L623 184L647 131L659 172L671 249Q675 274 697 329L589 352Q606 274 582 121Z',
 'M586 356L694 335L713 375L710 429H561Z'],
 ['M565 126L525 151Q488 164 486 202L469 291Q465 363 490 421L519 414L517 343L522 395L576 407L600 248Q612 179 565 126ZM623 121L639 136Q689 151 701 177L728 262Q734 304 709 357Q697 333 670 331L678 300L639 224Q629 182 640 168Z',
 'M578 151Q603 169 625 146L640 224L674 317L583 354L600 255Q612 198 578 151Z',
 'M523 399L576 407L584 355L672 320L661 346Q676 362 695 362V429H520Z']
];
function traceUpload(pix,colors){
 // Fit smooth, continuous seam lines using local colour distances and edge strength.
 const rgb=(x,y)=>{const i=4*(96*Math.max(0,Math.min(111,Math.round(y)))+Math.max(0,Math.min(95,Math.round(x))));return [pix[i],pix[i+1],pix[i+2]]};
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])*.577;
 const [coat,shirt,leg]=colors;
 function band(y,ref,xs){return xs.reduce((s,x)=>s+Math.min(115,distance(rgb(x,y),ref)),0)/xs.length}
 const centre=[41,44,47,50,53,56];
 const pick=(a,b,score)=>{
  let best=-Infinity,n=a;for(let i=a;i<=b;i++){let val=score(i);if(val>best){n=i;best=val}}
  return n;
 };
 const waist=pick(46,92,y=>{
  let above=band(y-4,shirt,centre),below=band(y+5,leg,centre);
  let edge=centre.reduce((v,x)=>v+distance(rgb(x,y-2),rgb(x,y+2)),0)/centre.length;
  return Math.min(edge,85)-above*.4-below*.37-Math.abs(69-y)*1.08;
 });
 const neck=pick(16,Math.min(40,waist-19),y=>{
  const before=band(y-2,shirt,centre),after=band(y+3,shirt,centre);
  return before*.58-after-Math.abs(y-waist*.4)*1.65;
 });
 const top=Math.max(11,neck-4);
 const hem=Math.min(105,waist+10);
 const foot=pick(Math.max(hem,94),111,y=>band(y+3,leg,centre)-band(y-3,leg,centre)+(y-94)*2.75);
 function line(side,kind,first,last){
  const range=kind===1?[4,21]:kind===2?[12,44]:[19,47];
  const [min,max]=range;
  const ref=[coat,shirt,leg][kind];
  const delta=kind===1?2.6:2.1;
  let scores=new Array(49).fill(0),history=[];
  for(let y=first;y<=last;y++){
   const next=new Array(49).fill(-Infinity),back=[];
   for(let j=min;j<=max;j++){
    const x=47.5+side*j;
    const a=rgb(x-side*delta,y),b=rgb(x+side*delta,y);
    const edge=distance(a,b),inside=distance(a,ref),outside=distance(b,ref);
    const prior=kind===1?7+5*(y-first)/(last-first):kind===2?22:35-Math.max(0,first+14-y)*1.45;
    const score=Math.min(90,edge)*.45+Math.min(70,outside)*.4-Math.min(90,inside)*.64-Math.abs(j-prior)*1.43-(kind===1?distance(b,coat)*.17:0);
    for(let k=Math.max(min,j-3);k<=Math.min(max,j+3);k++){
     const v=scores[k]+score-(k-j)**2*7;
     if(v>next[j]){back[j]=k;next[j]=v}
    }
   }
   scores=next;history.push(back);
  }
  let j=scores.indexOf(Math.max(...scores)),xs=[];
  for(let i=last-first;i>=0;i--){xs[i]=47.5+side*j;j=history[i][j]}
  return xs.map((x,i)=>[(x*2+(xs[i-1]??x)+(xs[i+1]??x)+(xs[i-2]??x)+(xs[i+2]??x))/6,i+first]).filter((_,i)=>i%3===0||i===xs.length-1);
 }
 function polygon(a){
  const pts=a.map(([x,y])=>[x*900/96,y*429/112]);
  const xy=p=>p.map(v=>v.toFixed(1)).join(' ');
  const mid=i=>xy(pts[i].map((v,k)=>(v+pts[(i+1)%pts.length][k])/2));
  return 'M'+mid(pts.length-1)+pts.map((p,i)=>'Q'+xy(p)+' '+mid(i)).join('')+'Z';
 }
 const left=line(-1,1,neck,waist),right=line(1,1,neck,waist);
 const jacket=[-1,1].map(dir=>{
  const edge=line(dir,0,top+5,hem);
  const core=dir===-1?left:right;
  const inner=core.at(-1)[0];
  return polygon([[48+dir*7,top],[48+dir*12,top+2],...edge,[inner+dir*3,hem-1],...core.slice().reverse()]);
 }).join('');
 return [jacket,polygon([...left,...right.slice().reverse()]),polygon([...line(-1,2,waist+1,foot),...line(1,2,waist+1,foot).reverse()])];
}
function seams(paths){return '<svg class="tracing" viewBox="0 0 900 429" preserveAspectRatio="none" aria-hidden="true">'+paths.map((p,i)=>'<path d="'+p+'" pathLength="1" fill="none" vector-effect="non-scaling-stroke" style="--t:'+i+'"/>').join('')+'</svg>'}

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
  $('.chip').onclick=()=>{detail(i,look,1,'piece')};
 }
 place();
}
$('#contactSheet').innerHTML=looks.map((l,i)=>'<button aria-label="Preview '+l.name+'"><img alt="" src="'+all('#visual > img')[i].src+'" style="object-position:'+l.pos+'% top"></button>').join('');
all('#contactSheet button').forEach((b,i)=>b.onclick=()=>slide(i-look));
function setHero(n){
 look=(n+3)%3;all('#contactSheet button').forEach((b,i)=>b.setAttribute('aria-pressed',i===look));
 all('#visual > img').forEach((im,i)=>im.classList.toggle('active',i===look));
 $('#number').textContent='0'+(look+1);
 $('.progress').style.setProperty('--pos',look*100+'%');
 $('#pins').innerHTML=looks[look].tags.map(tag=>'<button class="pin" aria-label="View '+tag+'"></button>').join('');
 all('.pin').forEach((b,i)=>{b.onclick=()=>showPin(i);b.onpointerenter=e=>{if(e.pointerType==='mouse'&&i!==openPin)showPin(i)}});
 showPin(0);
}
function useExample(n){photo=null;basis=[n,n,n];palette=looks[n].colors;chooseProfile()}
function slide(delta){setHero(look+delta);if(!photo){preference=-1;useExample(look);render()}}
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
 $('#advice').textContent=(cap&&total(tier)>cap?money(total(tier)-cap)+' over budget. ':'')+advice[tier];updateMaterial();
 $('#choose').innerHTML='Choose '+tiers[tier]+' '+icon('arrow');
 $('#pref').innerHTML=choice===null?'':tiers[choice]+' · '+money(total(choice))+' outfit selected <button type="button">Clear</button>';
 if($('#pref button'))$('#pref button').onclick=()=>{choice=null;$('#pref').replaceChildren()};
}
function select(t){tier=t;choice=null;track('tier_'+t);recolor()}
function render(){
 showStage();
 const ref=$('#ref');
 ref.src=photo||all('#visual > img')[look].src;
 ref.style.objectPosition=photo?'center':looks[look].pos+'% top';
 ref.style.objectFit=photo?'contain':'cover';
 $('#resultLabel').textContent=photo?'Your colour match':'The breakdown';
 $('#matches').textContent=photo?'Your outfit edit.':'The pieces.';
 $('#edition').textContent=photo?'Your photo':looks[look].name;
 $('#colors').innerHTML=swatches(palette);
 $('#remove').hidden=!photo;
 $('#refine').hidden=!photo;
 $('#disclaimer').textContent=(edited?'You adjusted this look. ':preference!==-1?'Styled for your '+styleLabels[preference].toLowerCase()+' preference. ':photo?'Based on colours in your photo. ':'')+'Preview only. Sample pieces and illustrative prices in USD.';
 $('#tiers').innerHTML=tiers.map((s,i)=>'<button>'+s+' <span>'+money(total(i))+'</span></button>').join('');
 all('#tiers button').forEach((b,i)=>b.onclick=()=>select(i));recolor();
}
const materials=[
 [['Cotton canvas','Washed cotton twill','Cotton chambray'],['Cotton jersey','Cotton piqué','Cotton jersey'],['Sand cotton twill','Grey cotton twill','Washed black denim']],
 [['Brushed suede','Navy wool suiting','Washed cotton denim'],['Ivory cotton jersey','Textured cotton knit','Heavy cotton jersey'],['Pleated cotton twill','Charcoal wool','Black denim']],
 [['Fine suede','Double-breasted wool','Denim & leather'],['Silk-blend jersey','Cashmere knit','Mercerised cotton'],['Natural linen','Wool flannel','Selvedge denim']]
];
const notes=[
 ['The short hem sits just above the hip, letting a lighter layer show through.','The lapel frames an open collar. Keep the waist clean with a tucked polo.','A structured collar and deep seams bring definition to a simple black base.'],
 ['An ivory crew neck catches the light under a darker jacket.','An open neckline softens a structured shoulder.','A dark, close neckline creates one continuous line with black trousers.'],
 ['An easy leg and pale finish balance a darker layer up top.','A pressed line through the leg adds length under a relaxed jacket.','A straight leg balances the volume of the outer layer.']
];
function updateMaterial(){
 const c=match[0],t=tier;
 $('.weave').dataset.fabric=t;
 $('.weave').style.setProperty('--col',c*50+'%');
 $('#weaveText').textContent=materials[t][0][c]+' · '+catalog[t][0][c][0]+' · '+money(catalog[t][0][c][1]);
 $('#weaveBtn').onclick=()=>detail(0,c,t,'fabric');
}
function compare(row){detail(row,match[row],tier,'piece')}
function detail(row,c,t,mode){
 track('compare');
 const [name,price]=catalog[t][row][c];
 const options=[0,1,2].map(k=>[k,c]).filter(([k])=>k!==t).concat([0,1,2].filter(v=>v!==c).map(v=>[t,v]));
 const alt=options.map(([k,v])=>'<button>'+cut(k,row,v)+'<span>'+catalog[k][row][v][0]+'</span><b>'+money(catalog[k][row][v][1])+'</b></button>').join('');
 dialog.classList.remove('studio');dialog.classList.add('productPage');
 $('#content').innerHTML='<div class="details"><div class="pieceStage"><div class="magnifier" role="button" tabindex="0" aria-pressed="false" aria-label="Zoom in or out">'+cut(t,row,c)+'<span class="fabric" data-fabric="'+t+'" style="--row:'+row*50+'%;--col:'+c*50+'%"></span><span class="zoomLabel">+ Zoom</span></div><div class="viewSwitch"><button data-mode="piece">Garment</button><button data-mode="fabric">Texture</button></div></div>'+
 '<div class="aboutPiece"><div class="eyebrow">'+tiers[t]+' · '+['Outerwear','Top','Trousers'][row]+'</div><h2 id="modalName">'+name+'</h2><strong>'+money(price)+'</strong><div class="cloth">'+materials[t][row][c]+'</div><p>'+notes[row][c]+'</p><div class="sectionLabel label">Compare similar pieces</div><div class="alternates">'+alt+'</div><button class="pill applyPiece"></button><small>Illustrative fabrics and prices. Selecting a different tier updates the entire look.</small></div></div>';
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 const lens=$('.magnifier'), apply=$('.applyPiece');
 apply.innerHTML=(t===tier&&match[row]===c?'View this outfit':'Use this piece')+' · '+money(match.reduce((sum,v,i)=>sum+catalog[t][i][i===row?c:v][1],0))+' '+icon('arrow');
 function zoom(val){lens.setAttribute('aria-pressed',val);$('.zoomLabel').textContent=val?'− Zoom out':'+ Zoom'}
 function switchTo(m){mode=m;lens.dataset.mode=m;zoom(false);all('[data-mode]').filter(b=>b.tagName==='BUTTON').forEach(b=>b.setAttribute('aria-pressed',m===b.dataset.mode))}
 function move(e){
  const {x,y,width,height}=lens.getBoundingClientRect();
  const clamp=v=>Math.max(0,Math.min(1,v))*100+'%';
  lens.style.setProperty('--origin',clamp((e.clientX-x)/width)+' '+clamp((e.clientY-y)/height));
 }
 let origin;
 lens.onpointerdown=e=>{origin=[e.clientX,e.clientY];move(e)};
 lens.onpointermove=e=>{if(lens.getAttribute('aria-pressed')==='true')move(e)};
 lens.onclick=e=>{if(!origin||Math.hypot(origin[0]-e.clientX,origin[1]-e.clientY)<10)zoom(lens.getAttribute('aria-pressed')!=='true')};
 lens.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();zoom(lens.getAttribute('aria-pressed')!=='true')}};
 all('.pieceStage button').forEach(b=>b.onclick=()=>switchTo(b.dataset.mode));switchTo(mode);
 all('.alternates button').forEach((b,i)=>b.onclick=()=>detail(row,options[i][1],options[i][0],mode));
 apply.onclick=()=>{
  if(match[row]!==c){match=match.slice();match[row]=c;edited=true;displayMode=uniform()?'wear':'flat'}
  preferredTier=recommendation();tier=t;choice=null;track('tier_'+t);render();dialog.close();requestAnimationFrame(go);
 };
}

function go(){
 $('#matches').focus({preventScroll:true});
 $('#finder').scrollIntoView({block:'start'});
}
$('#choose').onclick=()=>{choice=tier;track('choose_'+tier);recolor()};
$('#remove').onclick=()=>{preference=-1;useExample(look);render()};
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
 return {paths:traceUpload(pix,sampled),pic:canvas.toDataURL('image/jpeg',.9),colors:sampled.map(asHex),columns,points};
}
const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)');
const tones=[
 ['Ink',23,23,25],['Charcoal',55,54,54],['Slate',91,98,103],['Pewter',137,140,141],['Silver',184,187,188],
 ['Ivory',248,242,228],['White',253,253,253],['Stone',214,200,180],['Sand',194,164,132],['Camel',170,116,65],
 ['Chestnut',118,66,36],['Espresso',73,40,24],['Cocoa',102,79,63],['Taupe',157,137,119],['Navy',30,36,60],
 ['Indigo',51,79,125],['Denim',113,147,172],['Sky',169,204,230],['Sage',150,167,145],['Olive',102,104,61],
 ['Forest',35,74,53],['Teal',36,123,128],['Cobalt',40,78,200],['Rose',207,132,143],['Blush',241,183,181],['Oat',231,209,180],['Cream',239,224,207],
 ['Wine',108,26,44],['Red',208,47,41],['Copper',193,96,41],['Ochre',210,167,49],['Plum',98,64,112],['Lilac',178,153,203]
];
function shade(hex){
 const channels=hex.slice(1).match(/../g).map(part=>parseInt(part,16));
 const distance=t=>channels.reduce((s,v,i)=>s+(v-t[i+1])**2,0);
 return tones.reduce((a,b)=>distance(a)<distance(b)?a:b)[0];
}
let sceneTimer;
function startScene(markup){
 dialog.classList.remove('productPage');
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
 startScene('<div class="process"><div class="frame"><div class="film"><img alt="Reference outfit">'+seams(custom?custom.paths:seamPaths[n])+spots+'<div class="light"></div></div><span class="mark">STRATA</span></div>'+
 '<div class="reading"><div class="eyebrow">Outfit study</div><h2 id="modalName">Reading the <i>details.</i></h2>'+
 '<ol>'+parts+'</ol><div class="timeline"></div><div class="status"><span aria-live="polite">Tracing the layers</span><button>Skip '+icon('arrow')+'</button></div></div></div>');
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
  Object.assign($('.tracing').style,{width:width+'px',height:height+'px',left:(w-width)*(custom?.5:looks[n].pos/100)+'px',top:(custom?(h-height)/2:0)+'px'});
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
   photo=custom.pic;palette=colors;basis=custom.columns;chooseProfile();displayMode='wear';track('uploads');
  }else{setHero(n);preference=-1;useExample(n);track('examples')}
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
  const img=new Image();img.src=url;await img.decode();if(dialog.open)return;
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
 modal('How it works','STRATA',['Upload, drop or paste a screenshot. Choose a clear outfit centred in the frame. Your photo stays in this tab.','We estimate outlines and colours for three layers. Choose your style and budget, or adjust individual pieces. Outlines are approximate.','Pick a budget and join the waitlist. Our premium personal stylist is coming soon.'].map((s,i)=>'<div class="step"><b>0'+(i+1)+'</b><p>'+s+'</p></div>').join('')+'<button class="pill">Try an example '+icon('arrow')+'</button>');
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
 $('#content .pill').onclick=()=>{match=pending;edited=true;choice=null;preferredTier=recommendation();displayMode=uniform()?'wear':'flat';render();dialog.close();go()};
};

// Each stage moves only while on screen. Scrolling always stays native.
const atelier=$('#atelier'),material=$('#material'),hero=$('.hero');
const clamp01=x=>Math.max(0,Math.min(1,x));
let frameToken=0;
function syncScroll(){
 frameToken=0;
 const vh=innerHeight,still=reduceMotion.matches;
 const bounds=hero.getBoundingClientRect(),a=atelier.getBoundingClientRect(),b=material.getBoundingClientRect();
 const drift=still?0:clamp01(-bounds.top/bounds.height);
 if(bounds.bottom>-60){
  visual.style.transform=small()?'none':'translate3d(0,'+drift*9+'%,0) scale('+(1+drift*.057)+')';
  $('.intro').style.transform='translate3d(0,'+(-drift*46)+'px,0)';
  $('.intro').style.opacity=1-clamp01((drift-.34)/.46);
 }
 if(a.top<vh+100&&a.bottom>-100){
  const reveal=still?1:clamp01((vh-a.top)/Math.min(vh*.74,660));
  atelier.style.setProperty('--reveal',reveal.toFixed(4));
  all('#runway .editCard').forEach((el,i)=>{
   const p=clamp01((reveal-.09*i)*1.35);
   el.style.setProperty('--entry',Math.pow(1-p,2).toFixed(4));
  });
 }
 if(b.top<vh+100&&b.bottom>-100){
   const x=still?.5:clamp01((vh-b.top)/(vh+b.height));
   material.style.setProperty('--scroll',x.toFixed(4));
 }
}
function invalidate(){if(!frameToken)frameToken=requestAnimationFrame(syncScroll)}
addEventListener('scroll',invalidate,{passive:true});addEventListener('resize',invalidate);
reduceMotion.addEventListener('change',invalidate);syncScroll();
const arrival=new IntersectionObserver(changes=>changes.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');arrival.unobserve(e.target)}}),{threshold:.07});
all('#finder,#looks,#end').forEach(el=>{el.classList.add('enter');arrival.observe(el)});


// Align the comparison switch with the budget action on narrow screens.
const viewControl=$('#atelier .viewSwitch');
function dockControl(){const target=$(small()?'#atelier .sectionHead':'.atelierTools');if(viewControl.parentElement!==target)target.appendChild(viewControl)}
dockControl();matchMedia('(max-width:740px)').addEventListener('change',dockControl);
