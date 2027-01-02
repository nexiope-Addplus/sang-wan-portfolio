// The hero and inline previews share a single, user-initiated player.
;(() => {
 const paths={parcel:'parcel/v2/media/parcel.mp4',orma15:'orma/media/orma15.mp4',orma30:'orma/media/orma30.mp4',serum15:'lumiere/assets/Lumiere-Paris-15s.mp4',serum30:'lumiere/assets/Lumiere-Paris-30s.mp4'}
 const films = {
   aurel:'AUREL Residences · From floor plan to nightfall',
   parcel:'Parcel · Brand film','parcel-demo':'Parcel · Live engraving',
   orma15:'ORMA · Short cut',orma30:'ORMA · Furniture collection',
   serum15:'Lumière Paris · Serum short',serum30:'Lumière Paris · Skincare film',
   'rehab-cinema':'Rehab OS · Every degree matters','rehab-short':'Rehab OS · Short cut',
   velore: 'VELORÉ · Eyewear reveal',
   lumiere: 'Lumière Paris · Restaurant concept',
   narrated: 'Rehab OS · English narration',
   motion: 'Rehab OS · Music edit',
   original: 'Rehab OS · First cut',
   fonday: 'Fonday · Mobile walkthrough',
   rehab: 'Rehab OS · App launch',
   thermometer: 'Smart thermometer · Six finishes',
   grab: 'GrabnGoo · Quick Grab concept',
   trio: 'Three brand reels',
   'catalog-product': 'Product animation',
   'catalog-health': 'Healthcare prototype',
   'catalog-landing': 'Landing page',
   'catalog-saas': 'SaaS demo'
 }
 const root = 'assets/collection/'
 const screen = $('big')
 const open = (title, content) => {
   $('filmName').textContent = title
   modal.classList.add('screening')
   screen.replaceChildren(content)
   modal.showModal()
 }
 modal.addEventListener('close', () => modal.classList.remove('screening'))
 document.querySelectorAll('[data-play]').forEach(button => {
   button.addEventListener('click', () => {
     const id = button.dataset.play
     const film = document.createElement('video')
     film.controls = true
     film.playsInline = true
     film.src = paths[id] || root + id + '.mp4'
     film.setAttribute('aria-label', films[id])
     film.addEventListener('error', () => {
       const link = document.createElement('a')
       link.href = film.src
       link.textContent = 'Open the MP4 directly ↗'
       screen.replaceChildren(link)
     })
     open(films[id],film)
     film.play().catch(() => {}) // Native controls remain available if playback is blocked.
   })
 })
 document.querySelectorAll('[data-picture]').forEach(button => {
   button.onclick = () => {
     const pic = button.querySelector('img').cloneNode()
     pic.loading = 'eager'
     open(button.querySelector('strong').textContent, pic)
   }
 })

 document.querySelectorAll('.lightStudy').forEach(study => {
   const controls = study.querySelectorAll('[data-mode]')
   const roomLink = study.parentElement.querySelector('.visitRoom')
   controls.forEach(button => button.addEventListener('click', () => {
     const mode = button.dataset.mode
     study.dataset.light = mode
     controls.forEach(item => item.setAttribute('aria-pressed', item === button))
     study.querySelectorAll('img').forEach((img, index) => img.setAttribute('aria-hidden', index !== Number(mode === 'night')))
     if (roomLink) {
       const target = new URL(roomLink.href)
       if (mode === 'day') target.searchParams.set('light','day')
       else target.searchParams.delete('light')
       study.querySelector('a').href = roomLink.href = target.href
     }
   }))
 })

 const suiteButtons = [...document.querySelectorAll('#aurel [data-room]')]
 suiteButtons.forEach(button=>button.onclick=()=>{
   suiteButtons.forEach(item=>item.setAttribute('aria-pressed',item===button))
   const link=$('suiteImage'),img=link.querySelector('img')
   link.href=$('suiteEntry').href='aurel/#'+button.dataset.room
   const label=({plan:'Open floor plan',bedroom:'Enter at night'})[button.dataset.image]||'Enter '+button.textContent
   $('suiteEntry').textContent=label+' ↗'
   img.alt=label+' at AUREL Residences'
   img.src=root+'aurel-'+button.dataset.image+'.webp'
   if(!reduce.matches)img.animate([{opacity:.48},{opacity:1}],{duration:370})
 })
 // AUREL Cliffside: the plan button plays the flight, then rests on the plan it lands on
 const cliff=$('aurel-cliff'),cliffImg=cliff.querySelector('.scene img'),flight=cliff.querySelector('video')
 const cliffButtons=[...cliff.querySelectorAll('[data-cliff]')]
 const land=()=>{flight.pause();flight.classList.remove('on')}
 flight.addEventListener('ended',land)
 flight.addEventListener('error',land)
 cliffButtons.forEach(button=>button.onclick=async()=>{
   cliffButtons.forEach(item=>item.setAttribute('aria-pressed',item===button))
   land()
   const src=root+'cliff-'+button.dataset.cliff+'.webp',still=()=>{cliffImg.src=src;cliffImg.alt=button.dataset.alt}
   if(button.dataset.cliff==='plan'&&!reduce.matches){
     if(!flight.src)flight.src=flight.dataset.flight
     flight.currentTime=0
     try{
       await flight.play()
       if(button.getAttribute('aria-pressed')!=='true')return land()
       flight.classList.add('on')
       return still()
     }catch{land();if(button.getAttribute('aria-pressed')!=='true')return}
   }
   still()
   if(!reduce.matches)cliffImg.animate([{opacity:.48},{opacity:1}],{duration:370})
 })
 // ORMA Store: previews swap in place
 const shop=$('orma-store'),shopImg=shop.querySelector('.scene img'),shopButtons=[...shop.querySelectorAll('[data-shop]')]
 shopButtons.forEach(button=>button.onclick=()=>{
   shopButtons.forEach(item=>item.setAttribute('aria-pressed',item===button))
   shopImg.src=root+'store-'+button.dataset.shop+'.webp';shopImg.alt=button.dataset.alt
   if(!reduce.matches)shopImg.animate([{opacity:.48},{opacity:1}],{duration:370})
 })
 // Aeris Field Service: previews swap in place
 const field=$('aeris-field'),fieldImg=field.querySelector('.scene img'),fieldButtons=[...field.querySelectorAll('[data-field]')]
 fieldButtons.forEach(button=>button.onclick=()=>{
   fieldButtons.forEach(item=>item.setAttribute('aria-pressed',item===button))
   fieldImg.src=root+'field-'+button.dataset.field+'.webp';fieldImg.alt=button.dataset.alt
   if(!reduce.matches)fieldImg.animate([{opacity:.48},{opacity:1}],{duration:370})
 })
 // Parcel Made to Order: previews swap in place
 const works=$('parcel-works'),worksImg=works.querySelector('.scene img'),worksButtons=[...works.querySelectorAll('[data-works]')]
 worksButtons.forEach(button=>button.onclick=()=>{
   worksButtons.forEach(item=>item.setAttribute('aria-pressed',item===button))
   worksImg.src=root+'works-'+button.dataset.works+'.webp';worksImg.alt=button.dataset.alt
   if(!reduce.matches)worksImg.animate([{opacity:.48},{opacity:1}],{duration:370})
 })
 // name, field, text, button, link, film, film button, length, tone, lettering, ground colour
 const scenes = [
   ['Parcel','Personalised products  /  Live 3D','Type a name and watch it engraved on the product. Paste a team list and check forty at once.','Engrave a name','parcel-works/','','','','light','sans','#f2b8ae'],
   ['Aeris','Operations software  /  Working prototype','Drag a late job to another technician. Every arrival time updates, and so does the phone in the van.','Open the board','aeris-field/','','','','light','sans','#fcd02b'],
   ['ORMA Store','E-commerce  /  Room planner','Enter your room size, place the furniture at true scale and see the price before you order.','Visit the store','orma-store/','','','','light','sans','#c6bcb2'],
   ['AUREL','Cliffside residences  /  Virtual tour','Pick a home on a Mediterranean cliff. Fly into its floor plan, then step inside by day or evening.','Choose a residence','aurel-residences/','','','','dark','serif','#0b1322'],
   ['VELORÉ','E-commerce  /  Virtual try-on','An eyewear store where you can rotate the frames in 3D and try them on in your browser.','Explore store','velore/v2/','velore','Play reel','00:15','dark','serif','#1f0208'],
   ['Lumière','Beauty boutique  /  Product film','Turn the bottle in 3D, explore the texture and follow the morning ritual.','Visit the boutique','lumiere/','serum30','Play film','00:30','light','serif','#dcc3b0'],
   ['Le Salon','Paris bistro  /  Virtual tour','Walk through a Paris bistro, find a window seat and open the menu. Try the booking demo from your table.','Walk inside','https://nexiope-addplus.github.io/lumiere-paris-demo/salon/?lang=en#visite','lumiere','Play film','00:30','dark','serif','#0a0c10']
 ]
 const hero = $('featured'), art = [...hero.querySelector('.featureArt').children]
 const tabs = [...hero.querySelectorAll('.featureNav button')]
 const action = $('launch'), watch = $('spotFilm'), pause = $('motionSwitch')
 let current = 0, active = false, visible = false, playing = !reduce.matches
 let elapsed = 0, last = 0, frame = 0
 const update = () => {
   active = visible && playing && !document.hidden && !modal.open
   pause.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow')
   hero.classList.toggle('halted', !active)
   hero.dataset.slide = current
   art.forEach((node,i) => {
     node.classList.toggle('on',i === current)
     // Pictures load when their slide, or the one before it, is showing
     if (i === current || i === (current+1) % art.length) node.parentElement.querySelectorAll(`:scope > :nth-child(${i+1})[data-src], :scope > :nth-child(${i+1}) [data-src]`).forEach(img => {img.src = img.dataset.src; img.removeAttribute('data-src')})
     tabs[i].setAttribute('aria-pressed',i === current)
     if (!node.dataset.scene) return
     if (active && i === current) {
       if (!node.src) node.src = node.dataset.scene
       node.play().catch(() => {})
     } else node.pause()
   })
   cancelAnimationFrame(frame)
   if (active) { last = performance.now(); frame = requestAnimationFrame(tick) }
 }
 function choose(index) {
   current = (index + tabs.length) % tabs.length
   const [name, field, text, label, href, key, verb, length, tone, type, ground] = scenes[current]
   $('headline').textContent = name
   $('discipline').textContent = field
   $('hook').textContent = text
   action.href = href
   action.textContent = label
   watch.hidden = !key
   watch.dataset.play = key
   hero.dataset.tone = tone
   hero.dataset.type = type
   hero.style.setProperty('--ground',ground)
   watch.querySelector('span').textContent = verb
   watch.querySelector('small').textContent = length
   elapsed = 0
   hero.style.setProperty('--run',0)

   if (!reduce.matches) hero.querySelector('.headliner').animate([{opacity:0, transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:530,easing:'ease-out'})
   update()
 }
 function tick(now) {
   elapsed += Math.max(0,now-last)
   last = now
   if (elapsed >= 14000) return choose(current+1)
   hero.style.setProperty('--run',elapsed/14000)
   frame = requestAnimationFrame(tick)
 }
 tabs.forEach((tab,i) => {tab.onclick = () => choose(i)})
 $('nextSlide').onclick = () => choose(current+1)
 $('backSlide').onclick = () => choose(current-1)
 pause.onclick = () => {playing = !playing;update()}
 new IntersectionObserver(([entry]) => {visible = entry.isIntersecting;update()}).observe(hero)
 document.addEventListener('visibilitychange',update)
 reduce.addEventListener('change',() => {playing = !reduce.matches;update()})
 new MutationObserver(update).observe(modal,{attributes:true,attributeFilter:['open']})
})()
