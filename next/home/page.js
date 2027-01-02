// Project page: the recording plays while it is on screen, the film opens in place
const calm=matchMedia('(prefers-reduced-motion: reduce)'),v=document.querySelector('.play video'),box=document.querySelector('dialog')
let near=false
const sync=()=>{if(!near||calm.matches||document.hidden||(box&&box.open))return v.pause();if(!v.src){v.src=v.dataset.src;v.addEventListener('playing',()=>v.classList.add('on'),{once:true})}v.play().catch(()=>{})}
new IntersectionObserver(([e])=>{near=e.isIntersecting;sync()},{threshold:.2}).observe(v)
document.addEventListener('visibilitychange',sync);calm.addEventListener('change',sync)
if(box){const film=box.querySelector('video'),b=document.querySelector('[data-film]')
  b.onclick=()=>{film.src=b.dataset.film;box.showModal();sync();film.play().catch(()=>{})}
  box.querySelector('button').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};box.onclose=()=>{film.pause();film.removeAttribute('src');film.load();sync()}}
