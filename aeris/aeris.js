var qr="1.3.32";function Kr(c,t,e){return Math.max(c,Math.min(t,e))}function Du(c,t,e){return(1-e)*c+e*t}function Pu(c,t,e,a){return Du(c,t,1-Math.exp(-e*a))}function Wr(c,t){return(c%t+t)%t}var Zu=.05,Bu=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(c){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=c;let e=Kr(0,this.currentTime/this.duration,1);t=e>=1;let a=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*a}else this.lerp?(this.value=Pu(this.value,this.to,this.lerp*60,c),Math.abs(this.to-this.value)<Zu&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(c,t,{lerp:e,duration:a,easing:s,onStart:i,onUpdate:r}){this.from=this.value=c,this.to=t,this.lerp=e,this.duration=a,this.easing=s,this.currentTime=0,this.isRunning=!0,i?.(),this.onUpdate=r}};function Iu(c,t){let e;return function(...a){clearTimeout(e),e=setTimeout(()=>{e=void 0,c.apply(this,a)},t)}}var Nu=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(c,t,{autoResize:e=!0,debounce:a=250}={}){this.wrapper=c,this.content=t,e&&(this.debouncedResize=Iu(this.resize,a),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Jr=class{events={};emit(c,...t){let e=this.events[c]||[];for(let a=0,s=e.length;a<s;a++)e[a]?.(...t)}on(c,t){return this.events[c]?this.events[c].push(t):this.events[c]=[t],()=>{this.events[c]=this.events[c]?.filter(e=>t!==e)}}off(c,t){this.events[c]=this.events[c]?.filter(e=>t!==e)}destroy(){this.events={}}},Xr=40,Ou=.875,Uu=new Set(["button","checkbox","image","reset","submit"]);function Gu(c,t){return c instanceof HTMLElement?c.matches("button, summary")||c instanceof HTMLInputElement&&Uu.has(c.type)?t===" ":c.isContentEditable||c.matches("input, textarea, select, video, audio, embed, object")||c.localName.includes("-")&&!c.shadowRoot:!1}function qu({key:c,shiftKey:t},e,a,s){if(t&&c!==" ")return;let i=e*Ou;if(c==="ArrowUp")return{deltaX:0,deltaY:-40};if(c==="ArrowDown")return{deltaX:0,deltaY:Xr};if(c==="ArrowLeft")return{deltaX:-40,deltaY:0};if(c==="ArrowRight")return{deltaX:Xr,deltaY:0};if(c==="PageUp")return{deltaX:0,deltaY:-i};if(c==="PageDown")return{deltaX:0,deltaY:i};if(c===" ")return{deltaX:0,deltaY:t?-i:i};if(c==="Home")return{deltaX:0,deltaY:-a};if(c==="End")return{deltaX:0,deltaY:s-a}}var Wu=100/6,o5={passive:!1};function jr(c,t){return c===1?Wu:c===2?t:1}var Xu=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Jr;constructor(c,t={wheelMultiplier:1,touchMultiplier:1}){this.element=c,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,o5),this.element.addEventListener("touchstart",this.onTouchStart,o5),this.element.addEventListener("touchmove",this.onTouchMove,o5),this.element.addEventListener("touchend",this.onTouchEnd,o5)}on(c,t){return this.emitter.on(c,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,o5),this.element.removeEventListener("touchstart",this.onTouchStart,o5),this.element.removeEventListener("touchmove",this.onTouchMove,o5),this.element.removeEventListener("touchend",this.onTouchEnd,o5)}onTouchStart=c=>{let{clientX:t,clientY:e}=c.targetTouches?c.targetTouches[0]:c;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:c})};onTouchMove=c=>{let{clientX:t,clientY:e}=c.targetTouches?c.targetTouches[0]:c,a=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:a,y:s},this.emitter.emit("scroll",{deltaX:a,deltaY:s,event:c})};onTouchEnd=c=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:c})};onWheel=c=>{let{deltaMode:t}=c,{deltaX:e,deltaY:a}=c,s=jr(t,this.window.width),i=jr(t,this.window.height);e*=s,a*=i,e*=this.options.wheelMultiplier,a*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:a,event:c})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Yr=c=>Math.min(1,1.001-2**(-10*c)),X7=new WeakMap,$r=class Qr{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new Bu;emitter=new Jr;dimensions;virtualScroll;static get(t){return X7.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:a=t,smoothWheel:s=!0,syncTouch:i=!1,syncTouchLerp:r=.075,touchInertiaExponent:l=1.7,duration:n,easing:o,lerp:h=.1,infinite:m=!1,orientation:u="vertical",gestureOrientation:p=u==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:z=1,autoResize:d=!0,prevent:f,virtualScroll:x,overscroll:_=!0,autoRaf:M=!1,anchors:A=!1,autoToggle:b=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:w=!1,naiveDimensions:E=w,stopInertiaOnNavigate:S=!1,respectReducedMotion:R=!0,smoothKeyboard:k=!1}={}){window.lenisVersion=qr,window.lenis||(window.lenis={}),window.lenis.version=qr,u==="horizontal"&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof n=="number"&&typeof o!="function"?o=Yr:typeof o=="function"&&typeof n!="number"&&(n=1),this.options={wrapper:t,content:e,eventsTarget:a,smoothWheel:s,syncTouch:i,syncTouchLerp:r,touchInertiaExponent:l,duration:n,easing:o,lerp:h,infinite:m,gestureOrientation:p,orientation:u,touchMultiplier:g,wheelMultiplier:z,autoResize:d,prevent:f,virtualScroll:x,overscroll:_,autoRaf:M,anchors:A,autoToggle:b,allowNestedScroll:v,naiveDimensions:E,stopInertiaOnNavigate:S,respectReducedMotion:R,smoothKeyboard:k},this.dimensions=new Nu(t,e,{autoResize:d}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Xu(a,{touchMultiplier:g,wheelMultiplier:z}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),X7.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),X7.get(this.rootElement)===this&&X7.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),a=new URL(window.location.href);if(this.options.anchors){let s=e.find(i=>a.host===i.host&&a.pathname===i.pathname&&i.hash);if(s){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:r}=s,l=document.getElementById(r.slice(1))?r:r.replace(/(?:%[\da-f]{2})+/gi,n=>{try{return decodeURIComponent(n)}catch{return n}});this.scrollTo(l,i);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>a.host===s.host&&a.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(Gu(e[0],t.key))return;let a=this._pressedNode?.deref();if(e[0]===document.body&&a?.isConnected){e=[];for(let i=a;i;i=i.parentNode??i.host??null)e.push(i)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=qu(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Wr(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let a=t.targetTouches[0]??t.changedTouches[0];if(!a)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let i=s[0],r=s[s.length-1],l=40,n=Math.hypot(a.clientX-i.left,a.clientY-i.top)<=l,o=Math.hypot(a.clientX-r.right,a.clientY-r.bottom)<=l;return n||o}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:a,deltaY:s,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:a,deltaY:s,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let r=i.type.includes("touch"),l=i.type.includes("wheel"),n=i.type==="keydown";if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let o=a===0&&s===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&a===0,m=this.options.allowNestedScroll==="smooth";if(o||h&&!m)return;let u=Math.abs(a)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let p=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,z=b=>typeof g=="function"&&g?.(b)||b.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||r&&b.hasAttribute?.("data-lenis-prevent-touch")||l&&b.hasAttribute?.("data-lenis-prevent-wheel")||n&&b.hasAttribute?.("data-lenis-prevent-keyboard"),d=p.find(b=>b instanceof HTMLElement&&(z(b)||(this.options.allowNestedScroll||n)&&this.hasNestedScroll(b,{deltaX:a,deltaY:s})));if(d){m&&(l&&this.options.smoothWheel||r&&this.options.syncTouch)&&!p.slice(p.indexOf(d)).some(b=>b instanceof HTMLElement&&z(b))&&this.isNestedAdoptable(d)&&this.adoptNestedScroller(d,t);return}if(h)return;let f=this.options.syncTouch&&r||this.options.smoothWheel&&l||n,x=!f&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!x){i.cancelable&&i.preventDefault();return}if(!f){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let _=s;this.options.gestureOrientation==="both"?_=Math.abs(s)>Math.abs(a)?s:a:this.options.gestureOrientation==="horizontal"&&(_=a),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?_:s)>0||this.animatedScroll===this.limit&&(this._adopter?_:s)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let M=r&&this.options.syncTouch,A=r&&i.type==="touchend";A&&(_=Math.sign(_)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+_,{programmatic:!1,...M?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let a of this.nestedInstances)a.time=e,a.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:a=!1,lock:s=!1,programmatic:i=!0,lerp:r=i?this.options.lerp:void 0,duration:l=i?this.options.duration:void 0,easing:n=i?this.options.easing:void 0,onStart:o,onComplete:h,force:m=!1,userData:u}={}){if(this.prefersReducedMotion&&(i?a=!0:(r=1,l=void 0,n=void 0)),(this.isStopped||this._isLocked)&&!m)return;let p=t,g=e;if(typeof p=="string"&&["top","left","start","#"].includes(p))p=0;else if(typeof p=="string"&&["bottom","right","end"].includes(p))p=this.limit;else{let z=null;if(typeof p=="string"?(z=p.startsWith("#")?document.getElementById(p.slice(1)):document.querySelector(p),z||(p==="#top"?p=0:console.warn("Lenis: Target not found",p))):p instanceof Element&&(z=p),z){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?A.left:A.top}let d=z.getBoundingClientRect(),f=getComputedStyle(z),x=this.isHorizontal?Number.parseFloat(f.scrollMarginLeft):Number.parseFloat(f.scrollMarginTop),_=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(_.scrollPaddingLeft):Number.parseFloat(_.scrollPaddingTop);p=(this.isHorizontal?d.left:d.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(M)?0:M)}}if(typeof p=="number"){if(p+=g,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let z=p-this.animatedScroll;z>this.limit/2?p-=this.limit:z<-this.limit/2&&(p+=this.limit)}}else p=Kr(0,p,this.limit);if(p===this.targetScroll){o?.(this),h?.(this);return}if(this.userData=u??{},a){this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=p),typeof l=="number"&&typeof n!="function"?n=Yr:typeof n=="function"&&typeof l!="number"&&(l=1),this.animate.fromTo(this.animatedScroll,p,{duration:l,easing:n,lerp:r,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",o?.(this)},onUpdate:(z,d)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=z-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=z,this.setScroll(this.scroll),i&&(this.targetScroll=z),d||this.emit(),d&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(X7.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let a=getComputedStyle(t),s=["auto","overlay","scroll"].includes(a.overflowX)&&t.scrollWidth>t.clientWidth,i=["auto","overlay","scroll"].includes(a.overflowY)&&t.scrollHeight>t.clientHeight,r=s&&!i?"horizontal":"vertical",l=window.lenis?.horizontal,n=new Qr({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});n._adopter=this,window.lenis&&(window.lenis.horizontal=l),this.nestedInstances.add(n),e.event.type.includes("touch")&&(n.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,n.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,n.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,n.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),n.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:a}){let s=Date.now();t._lenis||(t._lenis={});let i=t._lenis,r,l,n,o,h,m,u,p,g,z;if(s-(i.time??0)>2e3){i.time=Date.now();let v=window.getComputedStyle(t);if(i.computedStyle=v,r=["auto","overlay","scroll"].includes(v.overflowX),l=["auto","overlay","scroll"].includes(v.overflowY),h=["auto"].includes(v.overscrollBehaviorX),m=["auto"].includes(v.overscrollBehaviorY),i.hasOverflowX=r,i.hasOverflowY=l,!(r||l))return!1;u=t.scrollWidth,p=t.scrollHeight,g=t.clientWidth,z=t.clientHeight,n=u>g,o=p>z,i.isScrollableX=n,i.isScrollableY=o,i.scrollWidth=u,i.scrollHeight=p,i.clientWidth=g,i.clientHeight=z,i.hasOverscrollBehaviorX=h,i.hasOverscrollBehaviorY=m}else n=i.isScrollableX,o=i.isScrollableY,r=i.hasOverflowX,l=i.hasOverflowY,u=i.scrollWidth,p=i.scrollHeight,g=i.clientWidth,z=i.clientHeight,h=i.hasOverscrollBehaviorX,m=i.hasOverscrollBehaviorY;if(!(r&&n||l&&o))return!1;let d=Math.abs(e)>=Math.abs(a)?"horizontal":"vertical",f,x,_,M,A,b;if(d==="horizontal")f=Math.round(t.scrollLeft),x=u-g,_=e,M=r,A=n,b=h;else if(d==="vertical")f=Math.round(t.scrollTop),x=p-z,_=a,M=l,A=o,b=m;else return!1;return!b&&(f>=x||f<=0)?!0:(_>0?f<x:f>0)&&M&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Wr(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};function T4(c){if(c===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return c}function nl(c,t){c.prototype=Object.create(t.prototype),c.prototype.constructor=c,c.__proto__=t}var r3={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Q7={duration:.5,overwrite:!1,delay:0},qa,y2,R0,F3=1e8,C0=1/F3,Pa=Math.PI*2,ju=Pa/4,Yu=0,ol=Math.sqrt,Ku=Math.cos,Ju=Math.sin,u2=function(t){return typeof t=="string"},j0=function(t){return typeof t=="function"},k4=function(t){return typeof t=="number"},O9=function(t){return typeof t>"u"},h4=function(t){return typeof t=="object"},i3=function(t){return t!==!1},Wa=function(){return typeof window<"u"},T9=function(t){return j0(t)||u2(t)},hl=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},k2=Array.isArray,$u=/random\([^)]+\)/g,Qu=/,\s*/g,tl=/(?:-?\.?\d|\.)+/gi,Xa=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,G5=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ea=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ja=/[+-]=-?[.\d]+/,tm=/[^,'"\[\]\s]+/gi,em=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,I0,n4,Za,Ya,z3={},R9={},ul,ml=function(t){return(R9=S6(t,z3))&&F2},U9=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},t8=function(t,e){return!e&&console.warn(t)},pl=function(t,e){return t&&(z3[t]=e)&&R9&&(R9[t]=e)||z3},e8=function(){return 0},am={suppressEvents:!0,isStart:!0,kill:!1},V9={suppressEvents:!0,kill:!1},sm={suppressEvents:!0},Ka={},u5=[],Ba={},dl,s3={},Ta={},el=30,k9=[],Ja="",$a=function(t){var e=t[0],a,s;if(h4(e)||j0(e)||(t=[t]),!(a=(e._gsap||{}).harness)){for(s=k9.length;s--&&!k9[s].targetTest(e););a=k9[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new as(t[s],a)))||t.splice(s,1);return t},m5=function(t){return t._gsap||$a(R3(t))[0]._gsap},Qa=function(t,e,a){return(a=t[e])&&j0(a)?t[e]():O9(a)&&t.getAttribute&&t.getAttribute(e)||a},G2=function(t,e){return(t=t.split(",")).forEach(e)||t},Y0=function(t){return Math.round(t*1e5)/1e5||0},B0=function(t){return Math.round(t*1e7)/1e7||0},q5=function(t,e){var a=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),a==="+"?t+s:a==="-"?t-s:a==="*"?t*s:t/s},cm=function(t,e){for(var a=e.length,s=0;t.indexOf(e[s])<0&&++s<a;);return s<a},D9=function(){var t=u5.length,e=u5.slice(0),a,s;for(Ba={},u5.length=0,a=0;a<t;a++)s=e[a],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},ts=function(t){return!!(t._initted||t._startAt||t.add)},gl=function(t,e,a,s){u5.length&&!y2&&D9(),t.render(e,a,s||!!(y2&&e<0&&ts(t))),u5.length&&!y2&&D9()},vl=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(tm).length<2?e:u2(t)?t.trim():t},fl=function(t){return t},x3=function(t,e){for(var a in e)a in t||(t[a]=e[a]);return t},im=function(t){return function(e,a){for(var s in a)s in e||s==="duration"&&t||s==="ease"||(e[s]=a[s])}},S6=function(t,e){for(var a in e)t[a]=e[a];return t},al=function c(t,e){for(var a in e)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(t[a]=h4(e[a])?c(t[a]||(t[a]={}),e[a]):e[a]);return t},P9=function(t,e){var a={},s;for(s in t)s in e||(a[s]=t[s]);return a},K7=function(t){var e=t.parent||I0,a=t.keyframes?im(k2(t.keyframes)):x3;if(i3(t.inherit))for(;e;)a(t,e.vars.defaults),e=e.parent||e._dp;return t},rm=function(t,e){for(var a=t.length,s=a===e.length;s&&a--&&t[a]===e[a];);return a<0},zl=function(t,e,a,s,i){a===void 0&&(a="_first"),s===void 0&&(s="_last");var r=t[s],l;if(i)for(l=e[i];r&&r[i]>l;)r=r._prev;return r?(e._next=r._next,r._next=e):(e._next=t[a],t[a]=e),e._next?e._next._prev=e:t[s]=e,e._prev=r,e.parent=e._dp=t,e},G9=function(t,e,a,s){a===void 0&&(a="_first"),s===void 0&&(s="_last");var i=e._prev,r=e._next;i?i._next=r:t[a]===e&&(t[a]=r),r?r._prev=i:t[s]===e&&(t[s]=i),e._next=e._prev=e.parent=null},p5=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},N5=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var a=t;a;)a._dirty=1,a=a.parent;return t},lm=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Ia=function(t,e,a,s){return t._startAt&&(y2?t._startAt.revert(V9):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},nm=function c(t){return!t||t._ts&&c(t.parent)},sl=function(t){return t._repeat?L6(t._tTime,t=t.duration()+t._rDelay)*t:0},L6=function(t,e){var a=Math.floor(t=B0(t/e));return t&&a===t?a-1:a},Z9=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},q9=function(t){return t._end=B0(t._start+(t._tDur/Math.abs(t._ts||t._rts||C0)||0))},W9=function(t,e){var a=t._dp;return a&&a.smoothChildTiming&&t._ts&&(t._start=B0(a._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),q9(t),a._dirty||N5(a,t)),t},xl=function(t,e){var a;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(a=Z9(t.rawTime(),e),(!e._dur||i8(0,e.totalDuration(),a)-e._tTime>C0)&&e.render(a,!0)),N5(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(a=t;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;t._zTime=-C0}},o4=function(t,e,a,s){return e.parent&&p5(e),e._start=B0((k4(a)?a:!a&&B9(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:a||t!==I0?k3(t,a,e):t._time)+e._delay),e._end=B0(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),zl(t,e,"_first","_last",t._sort?"_start":0),B9(e)||(t._recent=e),s||xl(t,e),t._ts<0&&W9(t,t._tTime),t},Ml=function(t,e){return(z3.ScrollTrigger||U9("scrollTrigger",e))&&z3.ScrollTrigger.create(e,t)},bl=function(t,e,a,s,i){if(is(t,e,i),!t._initted)return 1;if(!a&&t._pt&&!y2&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&dl!==c3.frame)return u5.push(t),t._lazy=[i,s],1},om=function c(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||c(e))},B9=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},hm=function(t,e,a,s){var i=t.ratio,r=e<0||!e&&(!t._start&&om(t)&&!(!t._initted&&B9(t))||(t._ts<0||t._dp._ts<0)&&!B9(t))?0:1,l=t._rDelay,n=0,o,h,m;if(l&&t._repeat&&(n=i8(0,t._tDur,e),h=L6(n,l),t._yoyo&&h&1&&(r=1-r),h!==L6(t._tTime,l)&&(i=1-r,t.vars.repeatRefresh&&t._initted&&t.invalidate())),r!==i||y2||s||t._zTime===C0||!e&&t._zTime){if(!t._initted&&bl(t,e,s,a,n))return;for(m=t._zTime,t._zTime=e||(a?C0:0),a||(a=e&&!m),t.ratio=r,t._from&&(r=1-r),t._time=0,t._tTime=n,o=t._pt;o;)o.r(r,o.d),o=o._next;e<0&&Ia(t,e,a,!0),t._onUpdate&&!a&&f3(t,"onUpdate"),n&&t._repeat&&!a&&t.parent&&f3(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===r&&(r&&p5(t,1),!a&&!y2&&(f3(t,r?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},um=function(t,e,a){var s;if(a>e)for(s=t._first;s&&s._start<=a;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=a;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},H6=function(t,e,a,s){var i=t._repeat,r=B0(e)||0,l=t._tTime/t._tDur;return l&&!s&&(t._time*=r/t._dur),t._dur=r,t._tDur=i?i<0?1e10:B0(r*(i+1)+t._rDelay*i):r,l>0&&!s&&W9(t,t._tTime=t._tDur*l),t.parent&&q9(t),a||N5(t.parent,t),t},cl=function(t){return t instanceof V2?N5(t):H6(t,t._dur)},mm={_start:0,endTime:e8,totalDuration:e8},k3=function c(t,e,a){var s=t.labels,i=t._recent||mm,r=t.duration()>=F3?i.endTime(!1):t._dur,l,n,o;return u2(e)&&(isNaN(e)||e in s)?(n=e.charAt(0),o=e.substr(-1)==="%",l=e.indexOf("="),n==="<"||n===">"?(l>=0&&(e=e.replace(/=/,"")),(n==="<"?i._start:i.endTime(i._repeat>=0))+(parseFloat(e.substr(1))||0)*(o?(l<0?i:a).totalDuration()/100:1)):l<0?(e in s||(s[e]=r),s[e]):(n=parseFloat(e.charAt(l-1)+e.substr(l+1)),o&&a&&(n=n/100*(k2(a)?a[0]:a).totalDuration()),l>1?c(t,e.substr(0,l-1),a)+n:r+n)):e==null?r:+e},J7=function(t,e,a){var s=k4(e[1]),i=(s?2:1)+(t<2?0:1),r=e[i],l,n;if(s&&(r.duration=e[1]),r.parent=a,t){for(l=r,n=a;n&&!("immediateRender"in l);)l=n.vars.defaults||{},n=i3(n.vars.inherit)&&n.parent;r.immediateRender=i3(l.immediateRender),t<2?r.runBackwards=1:r.startAt=e[i-1]}return new t2(e[0],r,e[i+1])},d5=function(t,e){return t||t===0?e(t):e},i8=function(t,e,a){return a<t?t:a>e?e:a},A2=function(t,e){return!u2(t)||!(e=em.exec(t))?"":e[1]},pm=function(t,e,a){return d5(a,function(s){return i8(t,e,s)})},Na=[].slice,wl=function(t,e){return t&&h4(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&h4(t[0]))&&!t.nodeType&&t!==n4},dm=function(t,e,a){return a===void 0&&(a=[]),t.forEach(function(s){var i;return u2(s)&&!e||wl(s,1)?(i=a).push.apply(i,R3(s)):a.push(s)})||a},R3=function(t,e,a){return R0&&!e&&R0.selector?R0.selector(t):u2(t)&&!a&&(Za||!E6())?Na.call((e||Ya).querySelectorAll(t),0):k2(t)?dm(t,a):wl(t)?Na.call(t,0):t?[t]:[]},Oa=function(t){return t=R3(t)[0]||t8("Invalid scope")||{},function(e){var a=t.current||t.nativeElement||t;return R3(e,a.querySelectorAll?a:a===t?t8("Invalid scope")||Ya.createElement("div"):t)}},Cl=function(t){return t.sort(function(){return .5-Math.random()})},yl=function(t){if(j0(t))return t;var e=h4(t)?t:{each:t},a=O5(e.ease),s=e.from||0,i=parseFloat(e.base)||0,r={},l=s>0&&s<1,n=isNaN(s)||l,o=e.axis,h=s,m=s;return u2(s)?h=m={center:.5,edges:.5,end:1}[s]||0:!l&&n&&(h=s[0],m=s[1]),function(u,p,g){var z=(g||e).length,d=r[z],f,x,_,M,A,b,v,w,E;if(!d){if(E=e.grid==="auto"?0:(e.grid||[1,F3])[1],!E){for(v=-F3;v<(v=g[E++].getBoundingClientRect().left)&&E<z;);E<z&&E--}for(d=r[z]=[],f=n?Math.min(E,z)*h-.5:s%E,x=E===F3?0:n?z*m/E-.5:s/E|0,v=0,w=F3,b=0;b<z;b++)_=b%E-f,M=x-(b/E|0),d[b]=A=o?Math.abs(o==="y"?M:_):ol(_*_+M*M),A>v&&(v=A),A<w&&(w=A);s==="random"&&Cl(d),d.max=v-w,d.min=w,d.v=z=(parseFloat(e.amount)||parseFloat(e.each)*(E>z?z-1:o?o==="y"?z/E:E:Math.max(E,z/E))||0)*(s==="edges"?-1:1),d.b=z<0?i-z:i,d.u=A2(e.amount||e.each)||0,a=a&&z<0?Sm(a):a}return z=(d[u]-d.min)/d.max||0,B0(d.b+(a?a(z):z)*d.v)+d.u}},Ua=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(a){var s=B0(Math.round(parseFloat(a)/t)*t*e);return(s-s%1)/e+(k4(a)?0:A2(a))}},Al=function(t,e){var a=k2(t),s,i;return!a&&h4(t)&&(s=a=t.radius||F3,t.values?(t=R3(t.values),(i=!k4(t[0]))&&(s*=s)):t=Ua(t.increment)),d5(e,a?j0(t)?function(r){return i=t(r),Math.abs(i-r)<=s?i:r}:function(r){for(var l=parseFloat(i?r.x:r),n=parseFloat(i?r.y:0),o=F3,h=0,m=t.length,u,p;m--;)i?(u=t[m].x-l,p=t[m].y-n,u=u*u+p*p):u=Math.abs(t[m]-l),u<o&&(o=u,h=m);return h=!s||o<=s?t[h]:r,i||h===r||k4(r)?h:h+A2(r)}:Ua(t))},_l=function(t,e,a,s){return d5(k2(t)?!e:a===!0?!!(a=0):!s,function(){return k2(t)?t[~~(Math.random()*t.length)]:(a=a||1e-5)&&(s=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((t-a/2+Math.random()*(e-t+a*.99))/a)*a*s)/s})},gm=function(){for(var t=arguments.length,e=new Array(t),a=0;a<t;a++)e[a]=arguments[a];return function(s){return e.reduce(function(i,r){return r(i)},s)}},vm=function(t,e){return function(a){return t(parseFloat(a))+(e||A2(a))}},fm=function(t,e,a){return Ll(t,e,0,1,a)},Sl=function(t,e,a){return d5(a,function(s){return t[~~e(s)]})},zm=function c(t,e,a){var s=e-t;return k2(t)?Sl(t,c(0,t.length),e):d5(a,function(i){return(s+(i-t)%s)%s+t})},xm=function c(t,e,a){var s=e-t,i=s*2;return k2(t)?Sl(t,c(0,t.length-1),e):d5(a,function(r){return r=(i+(r-t)%i)%i||0,t+(r>s?i-r:r)})},T6=function(t){return t.replace($u,function(e){var a=e.indexOf("[")+1,s=e.substring(a||7,a?e.indexOf("]"):e.length-1).split(Qu);return _l(a?s:+s[0],a?0:+s[1],+s[2]||1e-5)})},Ll=function(t,e,a,s,i){var r=e-t,l=s-a;return d5(i,function(n){return a+((n-t)/r*l||0)})},Mm=function c(t,e,a,s){var i=isNaN(t+e)?0:function(p){return(1-p)*t+p*e};if(!i){var r=u2(t),l={},n,o,h,m,u;if(a===!0&&(s=1)&&(a=null),r)t={p:t},e={p:e};else if(k2(t)&&!k2(e)){for(h=[],m=t.length,u=m-2,o=1;o<m;o++)h.push(c(t[o-1],t[o]));m--,i=function(g){g*=m;var z=Math.min(u,~~g);return h[z](g-z)},a=e}else s||(t=S6(k2(t)?[]:{},t));if(!h){for(n in e)ss.call(l,t,n,"get",e[n]);i=function(g){return ns(g,l)||(r?t.p:t)}}}return d5(a,i)},il=function(t,e,a){var s=t.labels,i=F3,r,l,n;for(r in s)l=s[r]-e,l<0==!!a&&l&&i>(l=Math.abs(l))&&(n=r,i=l);return n},f3=function(t,e,a){var s=t.vars,i=s[e],r=R0,l=t._ctx,n,o,h;if(i)return n=s[e+"Params"],o=s.callbackScope||t,a&&u5.length&&D9(),l&&(R0=l),h=n?i.apply(o,n):i.call(o),R0=r,h},j7=function(t){return p5(t),t.scrollTrigger&&t.scrollTrigger.kill(!!y2),t.progress()<1&&f3(t,"onInterrupt"),t},_6,Hl=[],El=function(t){if(t)if(t=!t.name&&t.default||t,Wa()||t.headless){var e=t.name,a=j0(t),s=e&&!a&&t.init?function(){this._props=[]}:t,i={init:e8,render:ns,add:ss,kill:Pm,modifier:Dm,rawVars:0},r={targetTest:0,get:0,getSetter:X9,aliases:{},register:0};if(E6(),t!==s){if(s3[e])return;x3(s,x3(P9(t,i),r)),S6(s.prototype,S6(i,P9(t,r))),s3[s.prop=e]=s,t.targetTest&&(k9.push(s),Ka[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}pl(e,s),t.register&&t.register(F2,s,q2)}else Hl.push(t)},S0=255,Y7={aqua:[0,S0,S0],lime:[0,S0,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,S0],navy:[0,0,128],white:[S0,S0,S0],olive:[128,128,0],yellow:[S0,S0,0],orange:[S0,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[S0,0,0],pink:[S0,192,203],cyan:[0,S0,S0],transparent:[S0,S0,S0,0]},Va=function(t,e,a){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(a-e)*t*6:t<.5?a:t*3<2?e+(a-e)*(2/3-t)*6:e)*S0+.5|0},Tl=function(t,e,a){var s=t?k4(t)?[t>>16,t>>8&S0,t&S0]:0:Y7.black,i,r,l,n,o,h,m,u,p,g;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Y7[t])s=Y7[t];else if(t.charAt(0)==="#"){if(t.length<6&&(i=t.charAt(1),r=t.charAt(2),l=t.charAt(3),t="#"+i+i+r+r+l+l+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&S0,s&S0,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&S0,t&S0]}else if(t.substr(0,3)==="hsl"){if(s=g=t.match(tl),!e)n=+s[0]%360/360,o=+s[1]/100,h=+s[2]/100,r=h<=.5?h*(o+1):h+o-h*o,i=h*2-r,s.length>3&&(s[3]*=1),s[0]=Va(n+1/3,i,r),s[1]=Va(n,i,r),s[2]=Va(n-1/3,i,r);else if(~t.indexOf("="))return s=t.match(Xa),a&&s.length<4&&(s[3]=1),s}else s=t.match(tl)||Y7.transparent;s=s.map(Number)}return e&&!g&&(i=s[0]/S0,r=s[1]/S0,l=s[2]/S0,m=Math.max(i,r,l),u=Math.min(i,r,l),h=(m+u)/2,m===u?n=o=0:(p=m-u,o=h>.5?p/(2-m-u):p/(m+u),n=m===i?(r-l)/p+(r<l?6:0):m===r?(l-i)/p+2:(i-r)/p+4,n*=60),s[0]=~~(n+.5),s[1]=~~(o*100+.5),s[2]=~~(h*100+.5)),a&&s.length<4&&(s[3]=1),s},Vl=function(t){var e=[],a=[],s=-1;return t.split(V4).forEach(function(i){var r=i.match(G5)||[];e.push.apply(e,r),a.push(s+=r.length+1)}),e.c=a,e},rl=function(t,e,a){var s="",i=(t+s).match(V4),r=e?"hsla(":"rgba(",l=0,n,o,h,m;if(!i)return t;if(i=i.map(function(u){return(u=Tl(u,e,1))&&r+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),a&&(h=Vl(t),n=a.c,n.join(s)!==h.c.join(s)))for(o=t.replace(V4,"1").split(G5),m=o.length-1;l<m;l++)s+=o[l]+(~n.indexOf(l)?i.shift()||r+"0,0,0,0)":(h.length?h:i.length?i:a).shift());if(!o)for(o=t.split(V4),m=o.length-1;l<m;l++)s+=o[l]+i[l];return s+o[m]},V4=(function(){var c="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Y7)c+="|"+t+"\\b";return new RegExp(c+")","gi")})(),bm=/hsl[a]?\(/,es=function(t){var e=t.join(" "),a;if(V4.lastIndex=0,V4.test(e))return a=bm.test(e),t[1]=rl(t[1],a),t[0]=rl(t[0],a,Vl(t[1])),!0},a8,c3=(function(){var c=Date.now,t=500,e=33,a=c(),s=a,i=1e3/240,r=i,l=[],n,o,h,m,u,p,g=function z(d){var f=c()-s,x=d===!0,_,M,A,b;if((f>t||f<0)&&(a+=f-e),s+=f,A=s-a,_=A-r,(_>0||x)&&(b=++m.frame,u=A-m.time*1e3,m.time=A=A/1e3,r+=_+(_>=i?0:i-_),M=1),x||(n=o(z)),M)for(p=0;p<l.length;p++)l[p](A,u,b,d)};return m={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(d){return u/(1e3/(d||60))},wake:function(){ul&&(!Za&&Wa()&&(n4=Za=window,Ya=n4.document||{},z3.gsap=F2,(n4.gsapVersions||(n4.gsapVersions=[])).push(F2.version),ml(R9||n4.GreenSockGlobals||!n4.gsap&&n4||{}),Hl.forEach(El)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,n&&m.sleep(),o=h||function(d){return setTimeout(d,r-m.time*1e3+1|0)},a8=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(n),a8=0,o=e8},lagSmoothing:function(d,f){t=d||1/0,e=Math.min(f||33,t)},fps:function(d){i=1e3/(d||240),r=m.time*1e3+i},add:function(d,f,x){var _=f?function(M,A,b,v){d(M,A,b,v),m.remove(_)}:d;return m.remove(d),l[x?"unshift":"push"](_),E6(),_},remove:function(d,f){~(f=l.indexOf(d))&&l.splice(f,1)&&p>=f&&p--},_listeners:l},m})(),E6=function(){return!a8&&c3.wake()},o0={},wm=/^[\d.\-M][\d.\-,\s]/,Cm=/["']/g,ym=function(t){for(var e={},a=t.substr(1,t.length-3).split(":"),s=a[0],i=1,r=a.length,l,n,o;i<r;i++)n=a[i],l=i!==r-1?n.lastIndexOf(","):n.length,o=n.substr(0,l),e[s]=isNaN(o)?o.replace(Cm,"").trim():+o,s=n.substr(l+1).trim();return e},Am=function(t){var e=t.indexOf("(")+1,a=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<a?t.indexOf(")",a+1):a)},_m=function(t){var e=(t+"").split("("),a=o0[e[0]];return a&&e.length>1&&a.config?a.config.apply(null,~t.indexOf("{")?[ym(e[1])]:Am(t).split(",").map(vl)):o0._CE&&wm.test(t)?o0._CE("",t):a},Sm=function(t){return function(e){return 1-t(1-e)}},O5=function(t,e){return t&&(j0(t)?t:o0[t]||_m(t))||e},W5=function(t,e,a,s){a===void 0&&(a=function(n){return 1-e(1-n)}),s===void 0&&(s=function(n){return n<.5?e(n*2)/2:1-e((1-n)*2)/2});var i={easeIn:e,easeOut:a,easeInOut:s},r;return G2(t,function(l){o0[l]=z3[l]=i,o0[r=l.toLowerCase()]=a;for(var n in i)o0[r+(n==="easeIn"?".in":n==="easeOut"?".out":".inOut")]=o0[l+"."+n]=i[n]}),i},kl=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},ka=function c(t,e,a){var s=e>=1?e:1,i=(a||(t?.3:.45))/(e<1?e:1),r=i/Pa*(Math.asin(1/s)||0),l=function(h){return h===1?1:s*Math.pow(2,-10*h)*Ju((h-r)*i)+1},n=t==="out"?l:t==="in"?function(o){return 1-l(1-o)}:kl(l);return i=Pa/i,n.config=function(o,h){return c(t,o,h)},n},Fa=function c(t,e){e===void 0&&(e=1.70158);var a=function(r){return r?--r*r*((e+1)*r+e)+1:0},s=t==="out"?a:t==="in"?function(i){return 1-a(1-i)}:kl(a);return s.config=function(i){return c(t,i)},s};G2("Linear,Quad,Cubic,Quart,Quint,Strong",function(c,t){var e=t<5?t+1:t;W5(c+",Power"+(e-1),t?function(a){return Math.pow(a,e)}:function(a){return a},function(a){return 1-Math.pow(1-a,e)},function(a){return a<.5?Math.pow(a*2,e)/2:1-Math.pow((1-a)*2,e)/2})});o0.Linear.easeNone=o0.none=o0.Linear.easeIn;W5("Elastic",ka("in"),ka("out"),ka());(function(c,t){var e=1/t,a=2*e,s=2.5*e,i=function(l){return l<e?c*l*l:l<a?c*Math.pow(l-1.5/t,2)+.75:l<s?c*(l-=2.25/t)*l+.9375:c*Math.pow(l-2.625/t,2)+.984375};W5("Bounce",function(r){return 1-i(1-r)},i)})(7.5625,2.75);W5("Expo",function(c){return Math.pow(2,10*(c-1))*c+c*c*c*c*c*c*(1-c)});W5("Circ",function(c){return-(ol(1-c*c)-1)});W5("Sine",function(c){return c===1?1:-Ku(c*ju)+1});W5("Back",Fa("in"),Fa("out"),Fa());o0.SteppedEase=o0.steps=z3.SteppedEase={config:function(t,e){t===void 0&&(t=1);var a=1/t,s=t+(e?0:1),i=e?1:0,r=1-C0;return function(l){return((s*i8(0,r,l)|0)+i)*a}}};Q7.ease=o0["quad.out"];G2("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(c){return Ja+=c+","+c+"Params,"});var as=function(t,e){this.id=Yu++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Qa,this.set=e?e.getSetter:X9},s8=(function(){function c(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,H6(this,+e.duration,1,1),this.data=e.data,R0&&(this._ctx=R0,R0.data.push(this)),a8||c3.wake()}var t=c.prototype;return t.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},t.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},t.totalDuration=function(a){return arguments.length?(this._dirty=0,H6(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(a,s){if(E6(),!arguments.length)return this._tTime;var i=this._dp;if(i&&i.smoothChildTiming&&this._ts){for(W9(this,a),!i._dp||i.parent||xl(i,this);i&&i.parent;)i.parent._time!==i._start+(i._ts>=0?i._tTime/i._ts:(i.totalDuration()-i._tTime)/-i._ts)&&i.totalTime(i._tTime,!0),i=i.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&o4(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===C0||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),gl(this,a,s)),this},t.time=function(a,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+sl(this))%(this._dur+this._rDelay)||(a?this._dur:0),s):this._time},t.totalProgress=function(a,s){return arguments.length?this.totalTime(this.totalDuration()*a,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(a,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+sl(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(a,s){var i=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*i,s):this._repeat?L6(this._tTime,i)+1:1},t.timeScale=function(a,s){if(!arguments.length)return this._rts===-C0?0:this._rts;if(this._rts===a)return this;var i=this.parent&&this._ts?Z9(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-C0?0:this._rts;var l=this.totalDuration();return(r!==this._rts<0||i>0&&i<l)&&this.totalTime(i8(-Math.abs(this._delay),l,i),s!==!1),q9(this),lm(this)},t.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{E6(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,i=this.progress()===1&&Math.abs(this._zTime)!==C0,r;if(i)for(this._tTime-=C0,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=s+C0){i=!1;break}r=r._next}this.totalTime(s,i)}return this},t.startTime=function(a){if(arguments.length){this._start=B0(a);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&o4(s,this,this._start-this._delay),this}return this._start},t.endTime=function(a){return this._start+(i3(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(a){var s=this.parent||this._dp;return s?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Z9(s.rawTime(a),this):this._tTime:this._tTime},t.revert=function(a){a===void 0&&(a=sm);var s=y2;return y2=a,ts(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),y2=s,this},t.globalTime=function(a){for(var s=this,i=arguments.length?a:s.rawTime();s;)i=s._start+i/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(a):i},t.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,cl(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(a){if(arguments.length){var s=this._time;return this._rDelay=a,cl(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},t.seek=function(a,s){return this.totalTime(k3(this,a),i3(s))},t.restart=function(a,s){return this.play().totalTime(a?-this._delay:0,i3(s)),this._dur||(this._zTime=-C0),this},t.play=function(a,s){return a!=null&&this.seek(a,s),this.reversed(!1).paused(!1)},t.reverse=function(a,s){return a!=null&&this.seek(a||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(a,s){return a!=null&&this.seek(a,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-C0:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-C0,this},t.isActive=function(){var a=this.parent||this._dp,s=this._start,i;return!!(!a||this._ts&&this._initted&&a.isActive()&&(i=a.rawTime(!0))>=s&&i<this.endTime(!0)-C0)},t.eventCallback=function(a,s,i){var r=this.vars;return arguments.length>1?(s?(r[a]=s,i&&(r[a+"Params"]=i),a==="onUpdate"&&(this._onUpdate=s)):delete r[a],this):r[a]},t.then=function(a){var s=this,i=s._prom;return new Promise(function(r){var l=j0(a)?a:fl,n=function(){var h=s.then;s.then=null,i&&i(),j0(l)&&(l=l(s))&&(l.then||l===s)&&(s.then=h),r(l),s.then=h};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?n():s._prom=n})},t.kill=function(){j7(this)},c})();x3(s8.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-C0,_prom:0,_ps:!1,_rts:1});var V2=(function(c){nl(t,c);function t(a,s){var i;return a===void 0&&(a={}),i=c.call(this,a)||this,i.labels={},i.smoothChildTiming=!!a.smoothChildTiming,i.autoRemoveChildren=!!a.autoRemoveChildren,i._sort=i3(a.sortChildren),I0&&o4(a.parent||I0,T4(i),s),a.reversed&&i.reverse(),a.paused&&i.paused(!0),a.scrollTrigger&&Ml(T4(i),a.scrollTrigger),i}var e=t.prototype;return e.to=function(s,i,r){return J7(0,arguments,this),this},e.from=function(s,i,r){return J7(1,arguments,this),this},e.fromTo=function(s,i,r,l){return J7(2,arguments,this),this},e.set=function(s,i,r){return i.duration=0,i.parent=this,K7(i).repeatDelay||(i.repeat=0),i.immediateRender=!!i.immediateRender,new t2(s,i,k3(this,r),1),this},e.call=function(s,i,r){return o4(this,t2.delayedCall(0,s,i),r)},e.staggerTo=function(s,i,r,l,n,o,h){return r.duration=i,r.stagger=r.stagger||l,r.onComplete=o,r.onCompleteParams=h,r.parent=this,new t2(s,r,k3(this,n)),this},e.staggerFrom=function(s,i,r,l,n,o,h){return r.runBackwards=1,K7(r).immediateRender=i3(r.immediateRender),this.staggerTo(s,i,r,l,n,o,h)},e.staggerFromTo=function(s,i,r,l,n,o,h,m){return l.startAt=r,K7(l).immediateRender=i3(l.immediateRender),this.staggerTo(s,i,l,n,o,h,m)},e.render=function(s,i,r){var l=this._time,n=this._dirty?this.totalDuration():this._tDur,o=this._dur,h=s<=0?0:B0(s),m=this._zTime<0!=s<0&&(this._initted||!o),u,p,g,z,d,f,x,_,M,A,b,v;if(this!==I0&&h>n&&s>=0&&(h=n),h!==this._tTime||r||m){if(l!==this._time&&o&&(h+=this._time-l,s+=this._time-l),u=h,M=this._start,_=this._ts,f=!_,m&&(o||(l=this._zTime),(s||!i)&&(this._zTime=s)),this._repeat){if(b=this._yoyo,d=o+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(d*100+s,i,r);if(u=B0(h%d),h===n?(z=this._repeat,u=o):(A=B0(h/d),z=~~A,z&&z===A&&(u=o,z--),u>o&&(u=o)),A=L6(this._tTime,d),!l&&this._tTime&&A!==z&&this._tTime-A*d-this._dur<=0&&(A=z),b&&z&1&&(u=o-u,v=1),z!==A&&!this._lock){var w=b&&A&1,E=w===(b&&z&1);if(z<A&&(w=!w),l=w?0:h%o?o:h,this._lock=1,this.render(l||(v?0:B0(z*d)),i,!o)._lock=0,this._tTime=h,!i&&this.parent&&f3(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,A=z),l&&l!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(o=this._dur,n=this._tDur,E&&(this._lock=2,l=w?o:-1e-4,this.render(l,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!f)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=um(this,B0(l),B0(u)),x&&(h-=u-(u=x._start))),this._tTime=h,this._time=u,this._act=!!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,l=0),!l&&h&&o&&!i&&!A&&(f3(this,"onStart"),this._tTime!==h))return this;if(u>=l&&s>=0)for(p=this._first;p;){if(g=p._next,(p._act||u>=p._start)&&p._ts&&x!==p){if(p.parent!==this)return this.render(s,i,r);if(p.render(p._ts>0?(u-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(u-p._start)*p._ts,i,r),u!==this._time||!this._ts&&!f){x=0,g&&(h+=this._zTime=-C0);break}}p=g}else{p=this._last;for(var S=s<0?s:u;p;){if(g=p._prev,(p._act||S<=p._end)&&p._ts&&x!==p){if(p.parent!==this)return this.render(s,i,r);if(p.render(p._ts>0?(S-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(S-p._start)*p._ts,i,r||y2&&ts(p)),u!==this._time||!this._ts&&!f){x=0,g&&(h+=this._zTime=S?-C0:C0);break}}p=g}}if(x&&!i&&(this.pause(),x.render(u>=l?0:-C0)._zTime=u>=l?1:-1,this._ts))return this._start=M,q9(this),this.render(s,i,r);this._onUpdate&&!i&&f3(this,"onUpdate",!0),(h===n&&this._tTime>=this.totalDuration()||!h&&l)&&(M===this._start||Math.abs(_)!==Math.abs(this._ts))&&(this._lock||((s||!o)&&(h===n&&this._ts>0||!h&&this._ts<0)&&p5(this,1),!i&&!(s<0&&!l)&&(h||l||!n)&&(f3(this,h===n&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<n&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,i){var r=this;if(k4(i)||(i=k3(this,i,s)),!(s instanceof s8)){if(k2(s))return s.forEach(function(l){return r.add(l,i)}),this;if(u2(s))return this.addLabel(s,i);if(j0(s))s=t2.delayedCall(0,s);else return this}return this!==s?o4(this,s,i):this},e.getChildren=function(s,i,r,l){s===void 0&&(s=!0),i===void 0&&(i=!0),r===void 0&&(r=!0),l===void 0&&(l=-F3);for(var n=[],o=this._first;o;)o._start>=l&&(o instanceof t2?i&&n.push(o):(r&&n.push(o),s&&n.push.apply(n,o.getChildren(!0,i,r)))),o=o._next;return n},e.getById=function(s){for(var i=this.getChildren(1,1,1),r=i.length;r--;)if(i[r].vars.id===s)return i[r]},e.remove=function(s){return u2(s)?this.removeLabel(s):j0(s)?this.killTweensOf(s):(s.parent===this&&G9(this,s),s===this._recent&&(this._recent=this._last),N5(this))},e.totalTime=function(s,i){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=B0(c3.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),c.prototype.totalTime.call(this,s,i),this._forcing=0,this):this._tTime},e.addLabel=function(s,i){return this.labels[s]=k3(this,i),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,i,r){var l=t2.delayedCall(0,i||e8,r);return l.data="isPause",this._hasPause=1,o4(this,l,k3(this,s))},e.removePause=function(s){var i=this._first;for(s=k3(this,s);i;)i._start===s&&i.data==="isPause"&&p5(i),i=i._next},e.killTweensOf=function(s,i,r){for(var l=this.getTweensOf(s,r),n=l.length;n--;)h5!==l[n]&&l[n].kill(s,i);return this},e.getTweensOf=function(s,i){for(var r=[],l=R3(s),n=this._first,o=k4(i),h;n;)n instanceof t2?cm(n._targets,l)&&(o?(!h5||n._initted&&n._ts)&&n.globalTime(0)<=i&&n.globalTime(n.totalDuration())>i:!i||n.isActive())&&r.push(n):(h=n.getTweensOf(l,i)).length&&r.push.apply(r,h),n=n._next;return r},e.tweenTo=function(s,i){i=i||{};var r=this,l=k3(r,s),n=i,o=n.startAt,h=n.onStart,m=n.onStartParams,u=n.immediateRender,p,g=t2.to(r,x3({ease:i.ease||"none",lazy:!1,immediateRender:!1,time:l,overwrite:"auto",duration:i.duration||Math.abs((l-(o&&"time"in o?o.time:r._time))/r.timeScale())||C0,onStart:function(){if(r.pause(),!p){var d=i.duration||Math.abs((l-(o&&"time"in o?o.time:r._time))/r.timeScale());g._dur!==d&&H6(g,d,0,1).render(g._time,!0,!0),p=1}h&&h.apply(g,m||[])}},i));return u?g.render(0):g},e.tweenFromTo=function(s,i,r){return this.tweenTo(i,x3({startAt:{time:k3(this,s)}},r))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),il(this,k3(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),il(this,k3(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+C0)},e.shiftChildren=function(s,i,r){r===void 0&&(r=0);var l=this._first,n=this.labels,o;for(s=B0(s);l;)l._start>=r&&(l._start+=s,l._end+=s),l=l._next;if(i)for(o in n)n[o]>=r&&(n[o]+=s);return N5(this)},e.invalidate=function(s){var i=this._first;for(this._lock=0;i;)i.invalidate(s),i=i._next;return c.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var i=this._first,r;i;)r=i._next,this.remove(i),i=r;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),N5(this)},e.totalDuration=function(s){var i=0,r=this,l=r._last,n=F3,o,h,m;if(arguments.length)return r.timeScale((r._repeat<0?r.duration():r.totalDuration())/(r.reversed()?-s:s));if(r._dirty){for(m=r.parent;l;)o=l._prev,l._dirty&&l.totalDuration(),h=l._start,h>n&&r._sort&&l._ts&&!r._lock?(r._lock=1,o4(r,l,h-l._delay,1)._lock=0):n=h,h<0&&l._ts&&(i-=h,(!m&&!r._dp||m&&m.smoothChildTiming)&&(r._start+=B0(h/r._ts),r._time-=h,r._tTime-=h),r.shiftChildren(-h,!1,-1/0),n=0),l._end>i&&l._ts&&(i=l._end),l=o;H6(r,r===I0&&r._time>i?r._time:i,1,1),r._dirty=0}return r._tDur},t.updateRoot=function(s){if(I0._ts&&(gl(I0,Z9(s,I0)),dl=c3.frame),c3.frame>=el){el+=r3.autoSleep||120;var i=I0._first;if((!i||!i._ts)&&r3.autoSleep&&c3._listeners.length<2){for(;i&&!i._ts;)i=i._next;i||c3.sleep()}}},t})(s8);x3(V2.prototype,{_lock:0,_hasPause:0,_forcing:0});var Lm=function(t,e,a,s,i,r,l){var n=new q2(this._pt,t,e,0,1,ls,null,i),o=0,h=0,m,u,p,g,z,d,f,x;for(n.b=a,n.e=s,a+="",s+="",(f=~s.indexOf("random("))&&(s=T6(s)),r&&(x=[a,s],r(x,t,e),a=x[0],s=x[1]),u=a.match(Ea)||[];m=Ea.exec(s);)g=m[0],z=s.substring(o,m.index),p?p=(p+1)%5:z.substr(-5)==="rgba("&&(p=1),g!==u[h++]&&(d=parseFloat(u[h-1])||0,n._pt={_next:n._pt,p:z||h===1?z:",",s:d,c:g.charAt(1)==="="?q5(d,g)-d:parseFloat(g)-d,m:p&&p<4?Math.round:0},o=Ea.lastIndex);return n.c=o<s.length?s.substring(o,s.length):"",n.fp=l,(ja.test(s)||f)&&(n.e=0),this._pt=n,n},ss=function(t,e,a,s,i,r,l,n,o,h){j0(s)&&(s=s(i||0,t,r));var m=t[e],u=a!=="get"?a:j0(m)?o?t[e.indexOf("set")||!j0(t["get"+e.substr(3)])?e:"get"+e.substr(3)](o):t[e]():m,p=j0(m)?o?km:Rl:rs,g;if(u2(s)&&(~s.indexOf("random(")&&(s=T6(s)),s.charAt(1)==="="&&(g=q5(u,s)+(A2(u)||0),(g||g===0)&&(s=g))),!h||u!==s||Ga)return!isNaN(u*s)&&s!==""?(g=new q2(this._pt,t,e,+u||0,s-(u||0),typeof m=="boolean"?Rm:Dl,0,p),o&&(g.fp=o),l&&g.modifier(l,this,t),this._pt=g):(!m&&!(e in t)&&U9(e,s),Lm.call(this,t,e,u,s,p,n||r3.stringFilter,o))},Hm=function(t,e,a,s,i){if(j0(t)&&(t=$7(t,i,e,a,s)),!h4(t)||t.style&&t.nodeType||k2(t)||hl(t))return u2(t)?$7(t,i,e,a,s):t;var r={},l;for(l in t)r[l]=$7(t[l],i,e,a,s);return r},cs=function(t,e,a,s,i,r){var l,n,o,h;if(s3[t]&&(l=new s3[t]).init(i,l.rawVars?e[t]:Hm(e[t],s,i,r,a),a,s,r)!==!1&&(a._pt=n=new q2(a._pt,i,t,0,1,l.render,l,0,l.priority),a!==_6))for(o=a._ptLookup[a._targets.indexOf(i)],h=l._props.length;h--;)o[l._props[h]]=n;return l},h5,Ga,is=function c(t,e,a){var s=t.vars,i=s.ease,r=s.startAt,l=s.immediateRender,n=s.lazy,o=s.onUpdate,h=s.runBackwards,m=s.yoyoEase,u=s.keyframes,p=s.autoRevert,g=t._dur,z=t._startAt,d=t._targets,f=t.parent,x=f&&f.data==="nested"?f.vars.targets:d,_=t._overwrite==="auto"&&!qa,M=t.timeline,A=s.easeReverse||m,b,v,w,E,S,R,k,V,D,B,q,P,Y;if(M&&(!u||!i)&&(i="none"),t._ease=O5(i,Q7.ease),t._rEase=A&&(O5(A)||t._ease),t._from=!M&&!!s.runBackwards,t._from&&(t.ratio=1),!M||u&&!s.stagger){if(V=d[0]?m5(d[0]).harness:0,P=V&&s[V.prop],b=P9(s,Ka),z&&(z._zTime<0&&z.progress(1),e<0&&h&&l&&!p?z.render(-1,!0):z.revert(h&&g?V9:am),z._lazy=0),r){if(p5(t._startAt=t2.set(d,x3({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!z&&i3(n),startAt:null,delay:0,onUpdate:o&&function(){return f3(t,"onUpdate")},stagger:0},r))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(y2||!l&&!p)&&t._startAt.revert(V9),l&&g&&e<=0&&a<=0){e&&(t._zTime=e);return}}else if(h&&g&&!z){if(e&&(l=!1),w=x3({overwrite:!1,data:"isFromStart",lazy:l&&!z&&i3(n),immediateRender:l,stagger:0,parent:f},b),P&&(w[V.prop]=P),p5(t._startAt=t2.set(d,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(y2?t._startAt.revert(V9):t._startAt.render(-1,!0)),t._zTime=e,!l)c(t._startAt,C0,C0);else if(!e)return}for(t._pt=t._ptCache=0,n=g&&i3(n)||n&&!g,v=0;v<d.length;v++){if(S=d[v],k=S._gsap||$a(d)[v]._gsap,t._ptLookup[v]=B={},Ba[k.id]&&u5.length&&D9(),q=x===d?v:x.indexOf(S),V&&(D=new V).init(S,P||b,t,q,x)!==!1&&(t._pt=E=new q2(t._pt,S,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(G){B[G]=E}),D.priority&&(R=1)),!V||P)for(w in b)s3[w]&&(D=cs(w,b,t,q,S,x))?D.priority&&(R=1):B[w]=E=ss.call(t,S,w,"get",b[w],q,x,0,s.stringFilter);t._op&&t._op[v]&&t.kill(S,t._op[v]),_&&t._pt&&(h5=t,I0.killTweensOf(S,B,t.globalTime(e)),Y=!t.parent,h5=0),t._pt&&n&&(Ba[k.id]=1)}R&&os(t),t._onInit&&t._onInit(t)}t._onUpdate=o,t._initted=(!t._op||t._pt)&&!Y,u&&e<=0&&M.render(F3,!0,!0)},Em=function(t,e,a,s,i,r,l,n){var o=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,m,u,p;if(!o)for(o=t._ptCache[e]=[],u=t._ptLookup,p=t._targets.length;p--;){if(h=u[p][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Ga=1,t.vars[e]="+=0",is(t,l),Ga=0,n?t8(e+" not eligible for reset. Try splitting into individual properties"):1;o.push(h)}for(p=o.length;p--;)m=o[p],h=m._pt||m,h.s=(s||s===0)&&!i?s:h.s+(s||0)+r*h.c,h.c=a-h.s,m.e&&(m.e=Y0(a)+A2(m.e)),m.b&&(m.b=h.s+A2(m.b))},Tm=function(t,e){var a=t[0]?m5(t[0]).harness:0,s=a&&a.aliases,i,r,l,n;if(!s)return e;i=S6({},e);for(r in s)if(r in i)for(n=s[r].split(","),l=n.length;l--;)i[n[l]]=i[r];return i},Vm=function(t,e,a,s){var i=e.ease||s||"power1.inOut",r,l;if(k2(e))l=a[t]||(a[t]=[]),e.forEach(function(n,o){return l.push({t:o/(e.length-1)*100,v:n,e:i})});else for(r in e)l=a[r]||(a[r]=[]),r==="ease"||l.push({t:parseFloat(t),v:e[r],e:i})},$7=function(t,e,a,s,i){return j0(t)?t.call(e,a,s,i):u2(t)&&~t.indexOf("random(")?T6(t):t},I9=Ja+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Fl={};G2(I9+",id,stagger,delay,duration,paused,scrollTrigger",function(c){return Fl[c]=1});I9=I9.split(",");var t2=(function(c){nl(t,c);function t(a,s,i,r){var l;typeof s=="number"&&(i.duration=s,s=i,i=null),l=c.call(this,r?s:K7(s))||this;var n=l.vars,o=n.duration,h=n.delay,m=n.immediateRender,u=n.stagger,p=n.overwrite,g=n.keyframes,z=n.defaults,d=n.scrollTrigger,f=s.parent||I0,x=(k2(a)||hl(a)?k4(a[0]):"length"in s)?[a]:R3(a),_,M,A,b,v,w,E,S;if(l._targets=x.length?$a(x):t8("GSAP target "+a+" not found. https://gsap.com",!r3.nullTargetWarn)||[],l._ptLookup=[],l._overwrite=p,g||u||T9(o)||T9(h)){s=l.vars;var R=s.easeReverse||s.yoyoEase;if(_=l.timeline=new V2({data:"nested",defaults:z||{},targets:f&&f.data==="nested"?f.vars.targets:x}),_.kill(),_.parent=_._dp=T4(l),_._start=0,u||T9(o)||T9(h)){if(b=x.length,E=u&&yl(u),h4(u))for(v in u)~I9.indexOf(v)&&(S||(S={}),S[v]=u[v]);for(M=0;M<b;M++)A=P9(s,Fl),A.stagger=0,R&&(A.easeReverse=R),S&&S6(A,S),w=x[M],A.duration=+$7(o,T4(l),M,w,x),A.delay=(+$7(h,T4(l),M,w,x)||0)-l._delay,!u&&b===1&&A.delay&&(l._delay=h=A.delay,l._start+=h,A.delay=0),_.to(w,A,E?E(M,w,x):0),_._ease=o0.none;_.duration()?o=h=0:l.timeline=0}else if(g){K7(x3(_.vars.defaults,{ease:"none"})),_._ease=O5(g.ease||s.ease||"none");var k=0,V,D,B;if(k2(g))g.forEach(function(q){return _.to(x,q,">")}),_.duration();else{A={};for(v in g)v==="ease"||v==="easeEach"||Vm(v,g[v],A,g.easeEach);for(v in A)for(V=A[v].sort(function(q,P){return q.t-P.t}),k=0,M=0;M<V.length;M++)D=V[M],B={ease:D.e,duration:(D.t-(M?V[M-1].t:0))/100*o},B[v]=D.v,_.to(x,B,k),k+=B.duration;_.duration()<o&&_.to({},{duration:o-_.duration()})}}o||l.duration(o=_.duration())}else l.timeline=0;return p===!0&&!qa&&(h5=T4(l),I0.killTweensOf(x),h5=0),o4(f,T4(l),i),s.reversed&&l.reverse(),s.paused&&l.paused(!0),(m||!o&&!g&&l._start===B0(f._time)&&i3(m)&&nm(T4(l))&&f.data!=="nested")&&(l._tTime=-C0,l.render(Math.max(0,-h)||0)),d&&Ml(T4(l),d),l}var e=t.prototype;return e.render=function(s,i,r){var l=this._time,n=this._tDur,o=this._dur,h=s<0,m=s>n-C0&&!h?n:s<C0?0:s,u,p,g,z,d,f,x,_;if(!o)hm(this,s,i,r);else if(m!==this._tTime||!s||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=m,_=this.timeline,this._repeat){if(z=o+this._rDelay,this._repeat<-1&&h)return this.totalTime(z*100+s,i,r);if(u=B0(m%z),m===n?(g=this._repeat,u=o):(d=B0(m/z),g=~~d,g&&g===d?(u=o,g--):u>o&&(u=o)),f=this._yoyo&&g&1,f&&(u=o-u),d=L6(this._tTime,z),u===l&&!r&&this._initted&&g===d)return this._tTime=m,this;g!==d&&this.vars.repeatRefresh&&!f&&!this._lock&&u!==z&&this._initted&&(this._lock=r=1,this.render(B0(z*g),!0).invalidate()._lock=0)}if(!this._initted){if(bl(this,h?s:u,r,i,m))return this._tTime=0,this;if(l!==this._time&&!(r&&this.vars.repeatRefresh&&g!==d))return this;if(o!==this._dur)return this.render(s,i,r)}if(this._rEase){var M=u<l;if(M!==this._inv){var A=M?l:o-l;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=l,this._invRecip=A?(M?-1:1)/A:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(u/o);if(this._from&&(this.ratio=x=1-x),this._tTime=m,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!l&&m&&!i&&!d&&(f3(this,"onStart"),this._tTime!==m))return this;for(p=this._pt;p;)p.r(x,p.d),p=p._next;_&&_.render(s<0?s:_._dur*_._ease(u/this._dur),i,r)||this._startAt&&(this._zTime=s),this._onUpdate&&!i&&(h&&Ia(this,s,i,r),f3(this,"onUpdate")),this._repeat&&g!==d&&this.vars.onRepeat&&!i&&this.parent&&f3(this,"onRepeat"),(m===this._tDur||!m)&&this._tTime===m&&(h&&!this._onUpdate&&Ia(this,s,!0,!0),(s||!o)&&(m===this._tDur&&this._ts>0||!m&&this._ts<0)&&p5(this,1),!i&&!(h&&!l)&&(m||l||f)&&(f3(this,m===n?"onComplete":"onReverseComplete",!0),this._prom&&!(m<n&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),c.prototype.invalidate.call(this,s)},e.resetTo=function(s,i,r,l,n){a8||c3.wake(),this._ts||this.play();var o=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||is(this,o),h=this._ease(o/this._dur),Em(this,s,i,r,l,h,o,n)?this.resetTo(s,i,r,l,1):(W9(this,0),this.parent||zl(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,i){if(i===void 0&&(i="all"),!s&&(!i||i==="all"))return this._lazy=this._pt=0,this.parent?j7(this):this.scrollTrigger&&this.scrollTrigger.kill(!!y2),this;if(this.timeline){var r=this.timeline.totalDuration();return this.timeline.killTweensOf(s,i,h5&&h5.vars.overwrite!==!0)._first||j7(this),this.parent&&r!==this.timeline.totalDuration()&&H6(this,this._dur*this.timeline._tDur/r,0,1),this}var l=this._targets,n=s?R3(s):l,o=this._ptLookup,h=this._pt,m,u,p,g,z,d,f;if((!i||i==="all")&&rm(l,n))return i==="all"&&(this._pt=0),j7(this);for(m=this._op=this._op||[],i!=="all"&&(u2(i)&&(z={},G2(i,function(x){return z[x]=1}),i=z),i=Tm(l,i)),f=l.length;f--;)if(~n.indexOf(l[f])){u=o[f],i==="all"?(m[f]=i,g=u,p={}):(p=m[f]=m[f]||{},g=i);for(z in g)d=u&&u[z],d&&((!("kill"in d.d)||d.d.kill(z)===!0)&&G9(this,d,"_pt"),delete u[z]),p!=="all"&&(p[z]=1)}return this._initted&&!this._pt&&h&&j7(this),this},t.to=function(s,i){return new t(s,i,arguments[2])},t.from=function(s,i){return J7(1,arguments)},t.delayedCall=function(s,i,r,l){return new t(i,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:i,onReverseComplete:i,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:l})},t.fromTo=function(s,i,r){return J7(2,arguments)},t.set=function(s,i){return i.duration=0,i.repeatDelay||(i.repeat=0),new t(s,i)},t.killTweensOf=function(s,i,r){return I0.killTweensOf(s,i,r)},t})(s8);x3(t2.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});G2("staggerTo,staggerFrom,staggerFromTo",function(c){t2[c]=function(){var t=new V2,e=Na.call(arguments,0);return e.splice(c==="staggerFromTo"?5:4,0,0),t[c].apply(t,e)}});var rs=function(t,e,a){return t[e]=a},Rl=function(t,e,a){return t[e](a)},km=function(t,e,a,s){return t[e](s.fp,a)},Fm=function(t,e,a){return t.setAttribute(e,a)},X9=function(t,e){return j0(t[e])?Rl:O9(t[e])&&t.setAttribute?Fm:rs},Dl=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Rm=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ls=function(t,e){var a=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;a;)s=a.p+(a.m?a.m(a.s+a.c*t):Math.round((a.s+a.c*t)*1e4)/1e4)+s,a=a._next;s+=e.c}e.set(e.t,e.p,s,e)},ns=function(t,e){for(var a=e._pt;a;)a.r(t,a.d),a=a._next},Dm=function(t,e,a,s){for(var i=this._pt,r;i;)r=i._next,i.p===s&&i.modifier(t,e,a),i=r},Pm=function(t){for(var e=this._pt,a,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?G9(this,e,"_pt"):e.dep||(a=1),e=s;return!a},Zm=function(t,e,a,s){s.mSet(t,e,s.m.call(s.tween,a,s.mt),s)},os=function(t){for(var e=t._pt,a,s,i,r;e;){for(a=e._next,s=i;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:r)?e._prev._next=e:i=e,(e._next=s)?s._prev=e:r=e,e=a}t._pt=i},q2=(function(){function c(e,a,s,i,r,l,n,o,h){this.t=a,this.s=i,this.c=r,this.p=s,this.r=l||Dl,this.d=n||this,this.set=o||rs,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=c.prototype;return t.modifier=function(a,s,i){this.mSet=this.mSet||this.set,this.set=Zm,this.m=a,this.mt=i,this.tween=s},c})();G2(Ja+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(c){return Ka[c]=1});z3.TweenMax=z3.TweenLite=t2;z3.TimelineLite=z3.TimelineMax=V2;I0=new V2({sortChildren:!1,defaults:Q7,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});r3.stringFilter=es;var U5=[],F9={},Bm=[],ll=0,Im=0,Ra=function(t){return(F9[t]||Bm).map(function(e){return e()})},c8=function(){var t=Date.now(),e=[];t-ll>2&&(Ra("matchMediaInit"),U5.forEach(function(a){var s=a.queries,i=a.conditions,r,l,n,o;for(l in s)r=n4.matchMedia(s[l]).matches,r&&(n=1),r!==i[l]&&(i[l]=r,o=1);o&&(a.revert(),n&&e.push(a))}),Ra("matchMediaRevert"),e.forEach(function(a){return a.onMatch(a,function(s){return a.add(null,s)})}),ll=t,Ra("matchMedia"))},Pl=(function(){function c(e,a){this.selector=a&&Oa(a),this.data=[],this._r=[],this.isReverted=!1,this.id=Im++,e&&this.add(e)}var t=c.prototype;return t.add=function(a,s,i){j0(a)&&(i=s,s=a,a=j0);var r=this,l=function(){var o=R0,h=r.selector,m;return o&&o!==r&&o.data.push(r),i&&(r.selector=Oa(i)),R0=r,m=s.apply(r,arguments),j0(m)&&r._r.push(m),R0=o,r.selector=h,r.isReverted=!1,m};return r.last=l,a===j0?l(r,function(n){return r.add(null,n)}):a?r[a]=l:l},t.ignore=function(a){var s=R0;R0=null,a(this),R0=s},t.getTweens=function(){var a=[];return this.data.forEach(function(s){return s instanceof c?a.push.apply(a,s.getTweens()):s instanceof t2&&!(s.parent&&s.parent.data==="nested")&&a.push(s)}),a},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(a,s){var i=this;if(a?(function(){for(var l=i.getTweens(),n=i.data.length,o;n--;)o=i.data[n],o.data==="isFlip"&&(o.revert(),o.getChildren(!0,!0,!1).forEach(function(h){return l.splice(l.indexOf(h),1)}));for(l.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,m){return m.g-h.g||-1/0}).forEach(function(h){return h.t.revert(a)}),n=i.data.length;n--;)o=i.data[n],o instanceof V2?o.data!=="nested"&&(o.scrollTrigger&&o.scrollTrigger.revert(),o.kill()):!(o instanceof t2)&&o.revert&&o.revert(a);i._r.forEach(function(h){return h(a,i)}),i.isReverted=!0})():this.data.forEach(function(l){return l.kill&&l.kill()}),this.clear(),s){for(var r=U5.length;r--;)U5[r].id===this.id&&U5.splice(r,1);this._mqs&&this._mqs.forEach(function(l){return l.removeListener?l.removeListener(c8):l.removeEventListener("change",c8)}),this._mqs=null}},t.revert=function(a){this.kill(a||{})},c})(),Nm=(function(){function c(e){this.contexts=[],this.scope=e,R0&&R0.data.push(this)}var t=c.prototype;return t.add=function(a,s,i){h4(a)||(a={matches:a});var r=new Pl(0,i||this.scope),l=r.conditions={},n,o,h;R0&&!r.selector&&(r.selector=R0.selector),this.contexts.push(r),s=r.add("onMatch",s),r.queries=a;for(o in a)o==="all"?h=1:(n=n4.matchMedia(a[o]),n&&(U5.indexOf(r)<0&&U5.push(r),(l[o]=n.matches)&&(h=1),n.addListener?n.addListener(c8):n.addEventListener("change",c8),(r._mqs||(r._mqs=[])).push(n)));return h&&s(r,function(m){return r.add(null,m)}),this},t.revert=function(a){this.kill(a||{})},t.kill=function(a){this.contexts.forEach(function(s){return s.kill(a,!0)})},c})(),N9={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),a=0;a<t;a++)e[a]=arguments[a];e.forEach(function(s){return El(s)})},timeline:function(t){return new V2(t)},getTweensOf:function(t,e){return I0.getTweensOf(t,e)},getProperty:function(t,e,a,s){u2(t)&&(t=R3(t)[0]);var i=m5(t||{}).get,r=a?fl:vl;return a==="native"&&(a=""),t&&(e?r((s3[e]&&s3[e].get||i)(t,e,a,s)):function(l,n,o){return r((s3[l]&&s3[l].get||i)(t,l,n,o))})},quickSetter:function(t,e,a){if(t=R3(t),t.length>1){var s=t.map(function(h){return F2.quickSetter(h,e,a)}),i=s.length;return function(h){for(var m=i;m--;)s[m](h)}}t=t[0]||{};var r=s3[e],l=m5(t),n=l.harness&&(l.harness.aliases||{})[e]||e,o=r?function(h){var m=new r;_6._pt=0,m.init(t,a?h+a:h,_6,0,[t]),m.render(1,m),_6._pt&&ns(1,_6)}:l.set(t,n);return r?o:function(h){return o(t,n,a?h+a:h,l,1)}},quickTo:function(t,e,a){var s,i=F2.to(t,x3((s={},s[e]="+=0.1",s.paused=!0,s.stagger=0,s),a||{})),r=function(n,o,h){return i.resetTo(e,n,o,h)};return r.tween=i,r},isTweening:function(t){return I0.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=O5(t.ease,Q7.ease)),al(Q7,t||{})},config:function(t){return al(r3,t||{})},registerEffect:function(t){var e=t.name,a=t.effect,s=t.plugins,i=t.defaults,r=t.extendTimeline;(s||"").split(",").forEach(function(l){return l&&!s3[l]&&!z3[l]&&t8(e+" effect requires "+l+" plugin.")}),Ta[e]=function(l,n,o){return a(R3(l),x3(n||{},i),o)},r&&(V2.prototype[e]=function(l,n,o){return this.add(Ta[e](l,h4(n)?n:(o=n)&&{},this),o)})},registerEase:function(t,e){o0[t]=O5(e)},parseEase:function(t,e){return arguments.length?O5(t,e):o0},getById:function(t){return I0.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var a=new V2(t),s,i;for(a.smoothChildTiming=i3(t.smoothChildTiming),I0.remove(a),a._dp=0,a._time=a._tTime=I0._time,s=I0._first;s;)i=s._next,(e||!(!s._dur&&s instanceof t2&&s.vars.onComplete===s._targets[0]))&&o4(a,s,s._start-s._delay),s=i;return o4(I0,a,0),a},context:function(t,e){return t?new Pl(t,e):R0},matchMedia:function(t){return new Nm(t)},matchMediaRefresh:function(){return U5.forEach(function(t){var e=t.conditions,a,s;for(s in e)e[s]&&(e[s]=!1,a=1);a&&t.revert()})||c8()},addEventListener:function(t,e){var a=F9[t]||(F9[t]=[]);~a.indexOf(e)||a.push(e)},removeEventListener:function(t,e){var a=F9[t],s=a&&a.indexOf(e);s>=0&&a.splice(s,1)},utils:{wrap:zm,wrapYoyo:xm,distribute:yl,random:_l,snap:Al,normalize:fm,getUnit:A2,clamp:pm,splitColor:Tl,toArray:R3,selector:Oa,mapRange:Ll,pipe:gm,unitize:vm,interpolate:Mm,shuffle:Cl},install:ml,effects:Ta,ticker:c3,updateRoot:V2.updateRoot,plugins:s3,globalTimeline:I0,core:{PropTween:q2,globals:pl,Tween:t2,Timeline:V2,Animation:s8,getCache:m5,_removeLinkedListItem:G9,reverting:function(){return y2},context:function(t){return t&&R0&&(R0.data.push(t),t._ctx=R0),R0},suppressOverwrites:function(t){return qa=t}}};G2("to,from,fromTo,delayedCall,set,killTweensOf",function(c){return N9[c]=t2[c]});c3.add(V2.updateRoot);_6=N9.to({},{duration:0});var Om=function(t,e){for(var a=t._pt;a&&a.p!==e&&a.op!==e&&a.fp!==e;)a=a._next;return a},Um=function(t,e){var a=t._targets,s,i,r;for(s in e)for(i=a.length;i--;)r=t._ptLookup[i][s],r&&(r=r.d)&&(r._pt&&(r=Om(r,s)),r&&r.modifier&&r.modifier(e[s],t,a[i],s))},Da=function(t,e){return{name:t,headless:1,rawVars:1,init:function(s,i,r){r._onInit=function(l){var n,o;if(u2(i)&&(n={},G2(i,function(h){return n[h]=1}),i=n),e){n={};for(o in i)n[o]=e(i[o]);i=n}Um(l,i)}}}},F2=N9.registerPlugin({name:"attr",init:function(t,e,a,s,i){var r,l,n;this.tween=a;for(r in e)n=t.getAttribute(r)||"",l=this.add(t,"setAttribute",(n||0)+"",e[r],s,i,0,0,r),l.op=r,l.b=n,this._props.push(r)},render:function(t,e){for(var a=e._pt;a;)y2?a.set(a.t,a.p,a.b,a):a.r(t,a.d),a=a._next}},{name:"endArray",headless:1,init:function(t,e){for(var a=e.length;a--;)this.add(t,a,t[a]||0,e[a],0,0,0,0,0,1)}},Da("roundProps",Ua),Da("modifiers"),Da("snap",Al))||N9;t2.version=V2.version=F2.version="3.15.1";ul=1;Wa()&&E6();var Gm=o0.Power0,qm=o0.Power1,Wm=o0.Power2,Xm=o0.Power3,jm=o0.Power4,Ym=o0.Linear,Km=o0.Quad,Jm=o0.Cubic,$m=o0.Quart,Qm=o0.Quint,tp=o0.Strong,ep=o0.Elastic,ap=o0.Back,sp=o0.SteppedEase,cp=o0.Bounce,ip=o0.Sine,rp=o0.Expo,lp=o0.Circ;var Zl,g5,k6,gs,K5,np,Bl,vs,op=function(){return typeof window<"u"},R4={},Y5=180/Math.PI,F6=Math.PI/180,V6=Math.atan2,Il=1e8,fs=/([A-Z])/g,hp=/(left|right|width|margin|padding|x)/i,up=/[\s,\(]\S/,u4={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},us=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},mp=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},pp=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},dp=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},gp=function(t,e){var a=e.s+e.c*t;e.set(e.t,e.p,~~(a+(a<0?-.5:.5))+e.u,e)},jl=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Yl=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},vp=function(t,e,a){return t.style[e]=a},fp=function(t,e,a){return t.style.setProperty(e,a)},zp=function(t,e,a){return t._gsap[e]=a},xp=function(t,e,a){return t._gsap.scaleX=t._gsap.scaleY=a},Mp=function(t,e,a,s,i){var r=t._gsap;r.scaleX=r.scaleY=a,r.renderTransform(i,r)},bp=function(t,e,a,s,i){var r=t._gsap;r[e]=a,r.renderTransform(i,r)},N0="transform",l3=N0+"Origin",wp=function c(t,e){var a=this,s=this.target,i=s.style,r=s._gsap;if(t in R4&&i){if(this.tfm=this.tfm||{},t!=="transform")t=u4[t]||t,~t.indexOf(",")?t.split(",").forEach(function(l){return a.tfm[l]=F4(s,l)}):this.tfm[t]=r.x?r[t]:F4(s,t),t===l3&&(this.tfm.zOrigin=r.zOrigin);else return u4.transform.split(",").forEach(function(l){return c.call(a,l,e)});if(this.props.indexOf(N0)>=0)return;r.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(l3,e,"")),t=N0}(i||e)&&this.props.push(t,e,i[t])},Kl=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Cp=function(){var t=this.props,e=this.target,a=e.style,s=e._gsap,i,r;for(i=0;i<t.length;i+=3)t[i+1]?t[i+1]===2?e[t[i]](t[i+2]):e[t[i]]=t[i+2]:t[i+2]?a[t[i]]=t[i+2]:a.removeProperty(t[i].substr(0,2)==="--"?t[i]:t[i].replace(fs,"-$1").toLowerCase());if(this.tfm){for(r in this.tfm)s[r]=this.tfm[r];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),i=vs(),(!i||!i.isStart)&&!a[N0]&&(Kl(a),s.zOrigin&&a[l3]&&(a[l3]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Jl=function(t,e){var a={target:t,props:[],revert:Cp,save:wp};return t._gsap||F2.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(s){return a.save(s)}),a},$l,ms=function(t,e){var a=g5.createElementNS?g5.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):g5.createElement(t);return a&&a.style?a:g5.createElement(t)},M3=function c(t,e,a){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(fs,"-$1").toLowerCase())||s.getPropertyValue(e)||!a&&c(t,R6(e)||e,1)||""},Nl="O,Moz,ms,Ms,Webkit".split(","),R6=function(t,e,a){var s=e||K5,i=s.style,r=5;if(t in i&&!a)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);r--&&!(Nl[r]+t in i););return r<0?null:(r===3?"ms":r>=0?Nl[r]:"")+t},ps=function(){op()&&window.document&&(Zl=window,g5=Zl.document,k6=g5.documentElement,K5=ms("div")||{style:{}},np=ms("div"),N0=R6(N0),l3=N0+"Origin",K5.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$l=!!R6("perspective"),vs=F2.core.reverting,gs=1)},Ol=function(t){var e=t.ownerSVGElement,a=ms("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),i;s.style.display="block",a.appendChild(s),k6.appendChild(a);try{i=s.getBBox()}catch{}return a.removeChild(s),k6.removeChild(a),i},Ul=function(t,e){for(var a=e.length;a--;)if(t.hasAttribute(e[a]))return t.getAttribute(e[a])},Ql=function(t){var e,a;try{e=t.getBBox()}catch{e=Ol(t),a=1}return e&&(e.width||e.height)||a||(e=Ol(t)),e&&!e.width&&!e.x&&!e.y?{x:+Ul(t,["x","cx","x1"])||0,y:+Ul(t,["y","cy","y1"])||0,width:0,height:0}:e},tn=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Ql(t))},f5=function(t,e){if(e){var a=t.style,s;e in R4&&e!==l3&&(e=N0),a.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),a.removeProperty(s==="--"?e:e.replace(fs,"-$1").toLowerCase())):a.removeAttribute(e)}},v5=function(t,e,a,s,i,r){var l=new q2(t._pt,e,a,0,1,r?Yl:jl);return t._pt=l,l.b=s,l.e=i,t._props.push(a),l},Gl={deg:1,rad:1,turn:1},yp={grid:1,flex:1},z5=function c(t,e,a,s){var i=parseFloat(a)||0,r=(a+"").trim().substr((i+"").length)||"px",l=K5.style,n=hp.test(e),o=t.tagName.toLowerCase()==="svg",h=(o?"client":"offset")+(n?"Width":"Height"),m=100,u=s==="px",p=s==="%",g,z,d,f;if(s===r||!i||Gl[s]||Gl[r])return i;if(r!=="px"&&!u&&(i=c(t,e,a,"px")),f=t.getCTM&&tn(t),(p||r==="%")&&(R4[e]||~e.indexOf("adius")))return g=f?t.getBBox()[n?"width":"height"]:t[h],Y0(p?i/g*m:i/100*g);if(l[n?"width":"height"]=m+(u?r:s),z=s!=="rem"&&~e.indexOf("adius")||s==="em"&&t.appendChild&&!o?t:t.parentNode,f&&(z=(t.ownerSVGElement||{}).parentNode),(!z||z===g5||!z.appendChild)&&(z=g5.body),d=z._gsap,d&&p&&d.width&&n&&d.time===c3.time&&!d.uncache)return Y0(i/d.width*m);if(p&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=m+s,g=t[h],x?t.style[e]=x:f5(t,e)}else(p||r==="%")&&!yp[M3(z,"display")]&&(l.position=M3(t,"position")),z===t&&(l.position="static"),z.appendChild(K5),g=K5[h],z.removeChild(K5),l.position="absolute";return n&&p&&(d=m5(z),d.time=c3.time,d.width=z[h]),Y0(u?g*i/m:g&&i?m/g*i:0)},F4=function(t,e,a,s){var i;return gs||ps(),e in u4&&e!=="transform"&&(e=u4[e],~e.indexOf(",")&&(e=e.split(",")[0])),R4[e]&&e!=="transform"?(i=n8(t,s),i=e!=="transformOrigin"?i[e]:i.svg?i.origin:Y9(M3(t,l3))+" "+i.zOrigin+"px"):(i=t.style[e],(!i||i==="auto"||s||~(i+"").indexOf("calc("))&&(i=j9[e]&&j9[e](t,e,a)||M3(t,e)||Qa(t,e)||(e==="opacity"?1:0))),a&&!~(i+"").trim().indexOf(" ")?z5(t,e,i,a)+a:i},Ap=function(t,e,a,s){if(!a||a==="none"){var i=R6(e,t,1),r=i&&M3(t,i,1);r&&r!==a?(e=i,a=r):e==="borderColor"&&(a=M3(t,"borderTopColor"))}var l=new q2(this._pt,t.style,e,0,1,ls),n=0,o=0,h,m,u,p,g,z,d,f,x,_,M,A;if(l.b=a,l.e=s,a+="",s+="",s.substring(0,6)==="var(--"&&(s=M3(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(z=t.style[e],t.style[e]=s,s=M3(t,e)||s,z?t.style[e]=z:f5(t,e)),h=[a,s],es(h),a=h[0],s=h[1],u=a.match(G5)||[],A=s.match(G5)||[],A.length){for(;m=G5.exec(s);)d=m[0],x=s.substring(n,m.index),g?g=(g+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(g=1),d!==(z=u[o++]||"")&&(p=parseFloat(z)||0,M=z.substr((p+"").length),d.charAt(1)==="="&&(d=q5(p,d)+M),f=parseFloat(d),_=d.substr((f+"").length),n=G5.lastIndex-_.length,_||(_=_||r3.units[e]||M,n===s.length&&(s+=_,l.e+=_)),M!==_&&(p=z5(t,e,z,_)||0),l._pt={_next:l._pt,p:x||o===1?x:",",s:p,c:f-p,m:g&&g<4||e==="zIndex"?Math.round:0});l.c=n<s.length?s.substring(n,s.length):""}else l.r=e==="display"&&s==="none"?Yl:jl;return ja.test(s)&&(l.e=0),this._pt=l,l},ql={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},_p=function(t){var e=t.split(" "),a=e[0],s=e[1]||"50%";return(a==="top"||a==="bottom"||s==="left"||s==="right")&&(t=a,a=s,s=t),e[0]=ql[a]||a,e[1]=ql[s]||s,e.join(" ")},Sp=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var a=e.t,s=a.style,i=e.u,r=a._gsap,l,n,o;if(i==="all"||i===!0)s.cssText="",n=1;else for(i=i.split(","),o=i.length;--o>-1;)l=i[o],R4[l]&&(n=1,l=l==="transformOrigin"?l3:N0),f5(a,l);n&&(f5(a,N0),r&&(r.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",n8(a,1),r.uncache=1,Kl(s)))}},j9={clearProps:function(t,e,a,s,i){if(i.data!=="isFromStart"){var r=t._pt=new q2(t._pt,e,a,0,0,Sp);return r.u=s,r.pr=-10,r.tween=i,t._props.push(a),1}}},l8=[1,0,0,1,0,0],en={},an=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Wl=function(t){var e=M3(t,N0);return an(e)?l8:e.substr(7).match(Xa).map(Y0)},zs=function(t,e){var a=t._gsap||m5(t),s=t.style,i=Wl(t),r,l,n,o;return a.svg&&t.getAttribute("transform")?(n=t.transform.baseVal.consolidate().matrix,i=[n.a,n.b,n.c,n.d,n.e,n.f],i.join(",")==="1,0,0,1,0,0"?l8:i):(i===l8&&!t.offsetParent&&t!==k6&&!a.svg&&(n=s.display,s.display="block",r=t.parentNode,(!r||!t.offsetParent&&!t.getBoundingClientRect().width)&&(o=1,l=t.nextElementSibling,k6.appendChild(t)),i=Wl(t),n?s.display=n:f5(t,"display"),o&&(l?r.insertBefore(t,l):r?r.appendChild(t):k6.removeChild(t))),e&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},ds=function(t,e,a,s,i,r){var l=t._gsap,n=i||zs(t,!0),o=l.xOrigin||0,h=l.yOrigin||0,m=l.xOffset||0,u=l.yOffset||0,p=n[0],g=n[1],z=n[2],d=n[3],f=n[4],x=n[5],_=e.split(" "),M=parseFloat(_[0])||0,A=parseFloat(_[1])||0,b,v,w,E;a?n!==l8&&(v=p*d-g*z)&&(w=M*(d/v)+A*(-z/v)+(z*x-d*f)/v,E=M*(-g/v)+A*(p/v)-(p*x-g*f)/v,M=w,A=E):(b=Ql(t),M=b.x+(~_[0].indexOf("%")?M/100*b.width:M),A=b.y+(~(_[1]||_[0]).indexOf("%")?A/100*b.height:A)),s||s!==!1&&l.smooth?(f=M-o,x=A-h,l.xOffset=m+(f*p+x*z)-f,l.yOffset=u+(f*g+x*d)-x):l.xOffset=l.yOffset=0,l.xOrigin=M,l.yOrigin=A,l.smooth=!!s,l.origin=e,l.originIsAbsolute=!!a,t.style[l3]="0px 0px",r&&(v5(r,l,"xOrigin",o,M),v5(r,l,"yOrigin",h,A),v5(r,l,"xOffset",m,l.xOffset),v5(r,l,"yOffset",u,l.yOffset)),t.setAttribute("data-svg-origin",M+" "+A)},n8=function(t,e){var a=t._gsap||new as(t);if("x"in a&&!e&&!a.uncache)return a;var s=t.style,i=a.scaleX<0,r="px",l="deg",n=getComputedStyle(t),o=M3(t,l3)||"0",h,m,u,p,g,z,d,f,x,_,M,A,b,v,w,E,S,R,k,V,D,B,q,P,Y,G,H,l1,f1,P1,j,p1;return h=m=u=z=d=f=x=_=M=0,p=g=1,a.svg=!!(t.getCTM&&tn(t)),n.translate&&((n.translate!=="none"||n.scale!=="none"||n.rotate!=="none")&&(s[N0]=(n.translate!=="none"?"translate3d("+(n.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(n.rotate!=="none"?"rotate("+n.rotate+") ":"")+(n.scale!=="none"?"scale("+n.scale.split(" ").join(",")+") ":"")+(n[N0]!=="none"?n[N0]:"")),s.scale=s.rotate=s.translate="none"),v=zs(t,a.svg),a.svg&&(a.uncache?(Y=t.getBBox(),o=a.xOrigin-Y.x+"px "+(a.yOrigin-Y.y)+"px",P=""):P=!e&&t.getAttribute("data-svg-origin"),ds(t,P||o,!!P||a.originIsAbsolute,a.smooth!==!1,v)),A=a.xOrigin||0,b=a.yOrigin||0,v!==l8&&(R=v[0],k=v[1],V=v[2],D=v[3],h=B=v[4],m=q=v[5],v.length===6?(p=Math.sqrt(R*R+k*k),g=Math.sqrt(D*D+V*V),z=R||k?V6(k,R)*Y5:0,x=V||D?V6(V,D)*Y5+z:0,x&&(g*=Math.abs(Math.cos(x*F6))),a.svg&&(h-=A-(A*R+b*V),m-=b-(A*k+b*D))):(p1=v[6],P1=v[7],H=v[8],l1=v[9],f1=v[10],j=v[11],h=v[12],m=v[13],u=v[14],w=V6(p1,f1),d=w*Y5,w&&(E=Math.cos(-w),S=Math.sin(-w),P=B*E+H*S,Y=q*E+l1*S,G=p1*E+f1*S,H=B*-S+H*E,l1=q*-S+l1*E,f1=p1*-S+f1*E,j=P1*-S+j*E,B=P,q=Y,p1=G),w=V6(-V,f1),f=w*Y5,w&&(E=Math.cos(-w),S=Math.sin(-w),P=R*E-H*S,Y=k*E-l1*S,G=V*E-f1*S,j=D*S+j*E,R=P,k=Y,V=G),w=V6(k,R),z=w*Y5,w&&(E=Math.cos(w),S=Math.sin(w),P=R*E+k*S,Y=B*E+q*S,k=k*E-R*S,q=q*E-B*S,R=P,B=Y),d&&Math.abs(d)+Math.abs(z)>359.9&&(d=z=0,f=180-f),p=Y0(Math.sqrt(R*R+k*k+V*V)),g=Y0(Math.sqrt(q*q+p1*p1)),w=V6(B,q),x=Math.abs(w)>2e-4?w*Y5:0,M=j?1/(j<0?-j:j):0),a.svg&&(P=t.getAttribute("transform"),a.forceCSS=t.setAttribute("transform","")||!an(M3(t,N0)),P&&t.setAttribute("transform",P))),Math.abs(x)>90&&Math.abs(x)<270&&(i?(p*=-1,x+=z<=0?180:-180,z+=z<=0?180:-180):(g*=-1,x+=x<=0?180:-180)),e=e||a.uncache,a.x=h-((a.xPercent=h&&(!e&&a.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*a.xPercent/100:0)+r,a.y=m-((a.yPercent=m&&(!e&&a.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-m)?-50:0)))?t.offsetHeight*a.yPercent/100:0)+r,a.z=u+r,a.scaleX=Y0(p),a.scaleY=Y0(g),a.rotation=Y0(z)+l,a.rotationX=Y0(d)+l,a.rotationY=Y0(f)+l,a.skewX=x+l,a.skewY=_+l,a.transformPerspective=M+r,(a.zOrigin=parseFloat(o.split(" ")[2])||!e&&a.zOrigin||0)&&(s[l3]=Y9(o)),a.xOffset=a.yOffset=0,a.force3D=r3.force3D,a.renderTransform=a.svg?Hp:$l?sn:Lp,a.uncache=0,a},Y9=function(t){return(t=t.split(" "))[0]+" "+t[1]},hs=function(t,e,a){var s=A2(e);return Y0(parseFloat(e)+parseFloat(z5(t,"x",a+"px",s)))+s},Lp=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,sn(t,e)},X5="0deg",r8="0px",j5=") ",sn=function(t,e){var a=e||this,s=a.xPercent,i=a.yPercent,r=a.x,l=a.y,n=a.z,o=a.rotation,h=a.rotationY,m=a.rotationX,u=a.skewX,p=a.skewY,g=a.scaleX,z=a.scaleY,d=a.transformPerspective,f=a.force3D,x=a.target,_=a.zOrigin,M="",A=f==="auto"&&t&&t!==1||f===!0;if(_&&(m!==X5||h!==X5)){var b=parseFloat(h)*F6,v=Math.sin(b),w=Math.cos(b),E;b=parseFloat(m)*F6,E=Math.cos(b),r=hs(x,r,v*E*-_),l=hs(x,l,-Math.sin(b)*-_),n=hs(x,n,w*E*-_+_)}d!==r8&&(M+="perspective("+d+j5),(s||i)&&(M+="translate("+s+"%, "+i+"%) "),(A||r!==r8||l!==r8||n!==r8)&&(M+=n!==r8||A?"translate3d("+r+", "+l+", "+n+") ":"translate("+r+", "+l+j5),o!==X5&&(M+="rotate("+o+j5),h!==X5&&(M+="rotateY("+h+j5),m!==X5&&(M+="rotateX("+m+j5),(u!==X5||p!==X5)&&(M+="skew("+u+", "+p+j5),(g!==1||z!==1)&&(M+="scale("+g+", "+z+j5),x.style[N0]=M||"translate(0, 0)"},Hp=function(t,e){var a=e||this,s=a.xPercent,i=a.yPercent,r=a.x,l=a.y,n=a.rotation,o=a.skewX,h=a.skewY,m=a.scaleX,u=a.scaleY,p=a.target,g=a.xOrigin,z=a.yOrigin,d=a.xOffset,f=a.yOffset,x=a.forceCSS,_=parseFloat(r),M=parseFloat(l),A,b,v,w,E;n=parseFloat(n),o=parseFloat(o),h=parseFloat(h),h&&(h=parseFloat(h),o+=h,n+=h),n||o?(n*=F6,o*=F6,A=Math.cos(n)*m,b=Math.sin(n)*m,v=Math.sin(n-o)*-u,w=Math.cos(n-o)*u,o&&(h*=F6,E=Math.tan(o-h),E=Math.sqrt(1+E*E),v*=E,w*=E,h&&(E=Math.tan(h),E=Math.sqrt(1+E*E),A*=E,b*=E)),A=Y0(A),b=Y0(b),v=Y0(v),w=Y0(w)):(A=m,w=u,b=v=0),(_&&!~(r+"").indexOf("px")||M&&!~(l+"").indexOf("px"))&&(_=z5(p,"x",r,"px"),M=z5(p,"y",l,"px")),(g||z||d||f)&&(_=Y0(_+g-(g*A+z*v)+d),M=Y0(M+z-(g*b+z*w)+f)),(s||i)&&(E=p.getBBox(),_=Y0(_+s/100*E.width),M=Y0(M+i/100*E.height)),E="matrix("+A+","+b+","+v+","+w+","+_+","+M+")",p.setAttribute("transform",E),x&&(p.style[N0]=E)},Ep=function(t,e,a,s,i){var r=360,l=u2(i),n=parseFloat(i)*(l&&~i.indexOf("rad")?Y5:1),o=n-s,h=s+o+"deg",m,u;return l&&(m=i.split("_")[1],m==="short"&&(o%=r,o!==o%(r/2)&&(o+=o<0?r:-r)),m==="cw"&&o<0?o=(o+r*Il)%r-~~(o/r)*r:m==="ccw"&&o>0&&(o=(o-r*Il)%r-~~(o/r)*r)),t._pt=u=new q2(t._pt,e,a,s,o,mp),u.e=h,u.u="deg",t._props.push(a),u},Xl=function(t,e){for(var a in e)t[a]=e[a];return t},Tp=function(t,e,a){var s=Xl({},a._gsap),i="perspective,force3D,transformOrigin,svgOrigin",r=a.style,l,n,o,h,m,u,p,g;s.svg?(o=a.getAttribute("transform"),a.setAttribute("transform",""),r[N0]=e,l=n8(a,1),f5(a,N0),a.setAttribute("transform",o)):(o=getComputedStyle(a)[N0],r[N0]=e,l=n8(a,1),r[N0]=o);for(n in R4)o=s[n],h=l[n],o!==h&&i.indexOf(n)<0&&(p=A2(o),g=A2(h),m=p!==g?z5(a,n,o,g):parseFloat(o),u=parseFloat(h),t._pt=new q2(t._pt,l,n,m,u-m,us),t._pt.u=g||0,t._props.push(n));Xl(l,s)};G2("padding,margin,Width,Radius",function(c,t){var e="Top",a="Right",s="Bottom",i="Left",r=(t<3?[e,a,s,i]:[e+i,e+a,s+a,s+i]).map(function(l){return t<2?c+l:"border"+l+c});j9[t>1?"border"+c:c]=function(l,n,o,h,m){var u,p;if(arguments.length<4)return u=r.map(function(g){return F4(l,g,o)}),p=u.join(" "),p.split(u[0]).length===5?u[0]:p;u=(h+"").split(" "),p={},r.forEach(function(g,z){return p[g]=u[z]=u[z]||u[(z-1)/2|0]}),l.init(n,p,m)}});var xs={name:"css",register:ps,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,a,s,i){var r=this._props,l=t.style,n=a.vars.startAt,o,h,m,u,p,g,z,d,f,x,_,M,A,b,v,w,E;gs||ps(),this.styles=this.styles||Jl(t),w=this.styles.props,this.tween=a;for(z in e)if(z!=="autoRound"&&(h=e[z],!(s3[z]&&cs(z,e,a,s,t,i)))){if(p=typeof h,g=j9[z],p==="function"&&(h=h.call(a,s,t,i),p=typeof h),p==="string"&&~h.indexOf("random(")&&(h=T6(h)),g)g(this,t,z,h,a)&&(v=1);else if(z.substr(0,2)==="--")o=(getComputedStyle(t).getPropertyValue(z)+"").trim(),h+="",V4.lastIndex=0,V4.test(o)||(d=A2(o),f=A2(h),f?d!==f&&(o=z5(t,z,o,f)+f):d&&(h+=d)),this.add(l,"setProperty",o,h,s,i,0,0,z),r.push(z),w.push(z,0,l[z]);else if(p!=="undefined"){if(n&&z in n?(o=typeof n[z]=="function"?n[z].call(a,s,t,i):n[z],u2(o)&&~o.indexOf("random(")&&(o=T6(o)),A2(o+"")||o==="auto"||(o+=r3.units[z]||A2(F4(t,z))||""),(o+"").charAt(1)==="="&&(o=F4(t,z))):o=F4(t,z),u=parseFloat(o),x=p==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),m=parseFloat(h),z in u4&&(z==="autoAlpha"&&(u===1&&F4(t,"visibility")==="hidden"&&m&&(u=0),w.push("visibility",0,l.visibility),v5(this,l,"visibility",u?"inherit":"hidden",m?"inherit":"hidden",!m)),z!=="scale"&&z!=="transform"&&(z=u4[z],~z.indexOf(",")&&(z=z.split(",")[0]))),_=z in R4,_){if(this.styles.save(z),E=h,p==="string"&&h.substring(0,6)==="var(--"){if(h=M3(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var S=t.style.perspective;t.style.perspective=h,h=M3(t,"perspective"),S?t.style.perspective=S:f5(t,"perspective")}m=parseFloat(h)}if(M||(A=t._gsap,A.renderTransform&&!e.parseTransform||n8(t,e.parseTransform),b=e.smoothOrigin!==!1&&A.smooth,M=this._pt=new q2(this._pt,l,N0,0,1,A.renderTransform,A,0,-1),M.dep=1),z==="scale")this._pt=new q2(this._pt,A,"scaleY",A.scaleY,(x?q5(A.scaleY,x+m):m)-A.scaleY||0,us),this._pt.u=0,r.push("scaleY",z),z+="X";else if(z==="transformOrigin"){w.push(l3,0,l[l3]),h=_p(h),A.svg?ds(t,h,0,b,0,this):(f=parseFloat(h.split(" ")[2])||0,f!==A.zOrigin&&v5(this,A,"zOrigin",A.zOrigin,f),v5(this,l,z,Y9(o),Y9(h)));continue}else if(z==="svgOrigin"){ds(t,h,1,b,0,this);continue}else if(z in en){Ep(this,A,z,u,x?q5(u,x+h):h);continue}else if(z==="smoothOrigin"){v5(this,A,"smooth",A.smooth,h);continue}else if(z==="force3D"){A[z]=h;continue}else if(z==="transform"){Tp(this,h,t);continue}}else z in l||(z=R6(z)||z);if(_||(m||m===0)&&(u||u===0)&&!up.test(h)&&z in l)d=(o+"").substr((u+"").length),m||(m=0),f=A2(h)||(z in r3.units?r3.units[z]:d),d!==f&&(u=z5(t,z,o,f)),this._pt=new q2(this._pt,_?A:l,z,u,(x?q5(u,x+m):m)-u,!_&&(f==="px"||z==="zIndex")&&e.autoRound!==!1?gp:us),this._pt.u=f||0,_&&E!==h?(this._pt.b=o,this._pt.e=E,this._pt.r=dp):d!==f&&f!=="%"&&(this._pt.b=o,this._pt.r=pp);else if(z in l)Ap.call(this,t,z,o,x?x+h:h);else if(z in t)this.add(t,z,o||t[z],x?x+h:h,s,i);else if(z!=="parseTransform"){U9(z,h);continue}_||(z in l?w.push(z,0,l[z]):typeof t[z]=="function"?w.push(z,2,t[z]()):w.push(z,1,o||t[z])),r.push(z)}}v&&os(this)},render:function(t,e){if(e.tween._time||!vs())for(var a=e._pt;a;)a.r(t,a.d),a=a._next;else e.styles.revert()},get:F4,aliases:u4,getSetter:function(t,e,a){var s=u4[e];return s&&s.indexOf(",")<0&&(e=s),e in R4&&e!==l3&&(t._gsap.x||F4(t,"x"))?a&&Bl===a?e==="scale"?xp:zp:(Bl=a||{})&&(e==="scale"?Mp:bp):t.style&&!O9(t.style[e])?vp:~e.indexOf("-")?fp:X9(t,e)},core:{_removeProperty:f5,_getMatrix:zs}};F2.utils.checkPrefix=R6;F2.core.getStyleSaver=Jl;(function(c,t,e,a){var s=G2(c+","+t+","+e,function(i){R4[i]=1});G2(t,function(i){r3.units[i]="deg",en[i]=1}),u4[s[13]]=c+","+t,G2(a,function(i){var r=i.split(":");u4[r[1]]=s[r[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");G2("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(c){r3.units[c]="px"});F2.registerPlugin(xs);var j3=F2.registerPlugin(xs)||F2,VM=j3.core.Tween;function cn(c,t){for(var e=0;e<t.length;e++){var a=t[e];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(c,a.key,a)}}function Vp(c,t,e){return t&&cn(c.prototype,t),e&&cn(c,e),c}var _2,$9,kp,n3,x5,M5,P6,ln,J5,Z6,nn,D4,Y3,on,hn=function(){return _2||typeof window<"u"&&(_2=window.gsap)&&_2.registerPlugin&&_2},un=1,D6=[],j1=[],K3=[],h8=Date.now,Ms=function(t,e){return e},Fp=function(){var t=Z6.core,e=t.bridge||{},a=t._scrollers,s=t._proxies;a.push.apply(a,j1),s.push.apply(s,K3),j1=a,K3=s,Ms=function(r,l){return e[r](l)}},Z4=function(t,e){return~K3.indexOf(t)&&K3[K3.indexOf(t)+1][e]},u8=function(t){return!!~nn.indexOf(t)},X2=function(t,e,a,s,i){return t.addEventListener(e,a,{passive:s!==!1,capture:!!i})},W2=function(t,e,a,s){return t.removeEventListener(e,a,!!s)},K9="scrollLeft",J9="scrollTop",bs=function(){return D4&&D4.isPressed||j1.cache++},Q9=function(t,e){var a=function s(i){if(i||i===0){un&&n3.history.scrollRestoration!=="manual"&&(n3.history.scrollRestoration="manual");var r=D4&&D4.isPressed;i=s.v=Math.round(i)||(D4&&D4.iOS?1:0),t(i),s.cacheID=j1.cache,r&&Ms("ss",i)}else(e||j1.cache!==s.cacheID||Ms("ref"))&&(s.cacheID=j1.cache,s.v=t());return s.v+s.offset};return a.offset=0,t&&a},R2={s:K9,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Q9(function(c){return arguments.length?n3.scrollTo(c,c2.sc()):n3.pageXOffset||x5[K9]||M5[K9]||P6[K9]||0})},c2={s:J9,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:R2,sc:Q9(function(c){return arguments.length?n3.scrollTo(R2.sc(),c):n3.pageYOffset||x5[J9]||M5[J9]||P6[J9]||0})},j2=function(t,e){return(e&&e._ctx&&e._ctx.selector||_2.utils.toArray)(t)[0]||(typeof t=="string"&&_2.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Rp=function(t,e){for(var a=e.length;a--;)if(e[a]===t||e[a].contains(t))return!0;return!1},P4=function(t,e){var a=e.s,s=e.sc;u8(t)&&(t=x5.scrollingElement||M5);var i=j1.indexOf(t),r=s===c2.sc?1:2;!~i&&(i=j1.push(t)-1),j1[i+r]||X2(t,"scroll",bs);var l=j1[i+r],n=l||(j1[i+r]=Q9(Z4(t,a),!0)||(u8(t)?s:Q9(function(o){return arguments.length?t[a]=o:t[a]})));return n.target=t,l||(n.smooth=_2.getProperty(t,"scrollBehavior")==="smooth"),n},tt=function(t,e,a){var s=t,i=t,r=h8(),l=r,n=e||50,o=Math.max(500,n*3),h=function(g,z){var d=h8();z||d-r>n?(i=s,s=g,l=r,r=d):a?s+=g:s=i+(g-i)/(d-l)*(r-l)},m=function(){i=s=a?0:s,l=r=0},u=function(g){var z=l,d=i,f=h8();return(g||g===0)&&g!==s&&h(g),r===l||f-l>o?0:(s+(a?d:-d))/((a?f:r)-z)*1e3};return{update:h,reset:m,getVelocity:u}},o8=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},rn=function(t){var e=Math.max.apply(Math,t),a=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(a)?e:a},mn=function(){Z6=_2.core.globals().ScrollTrigger,Z6&&Z6.core&&Fp()},pn=function(t){return _2=t||hn(),!$9&&_2&&typeof document<"u"&&document.body&&(n3=window,x5=document,M5=x5.documentElement,P6=x5.body,nn=[n3,x5,M5,P6],kp=_2.utils.clamp,on=_2.core.context||function(){},J5="onpointerenter"in P6?"pointer":"mouse",ln=K0.isTouch=n3.matchMedia&&n3.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in n3||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Y3=K0.eventTypes=("ontouchstart"in M5?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in M5?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return un=0},500),$9=1),Z6||mn(),$9};R2.op=c2;j1.cache=0;var K0=(function(){function c(e){this.init(e)}var t=c.prototype;return t.init=function(a){$9||pn(_2)||console.warn("Please gsap.registerPlugin(Observer)"),Z6||mn();var s=a.tolerance,i=a.dragMinimum,r=a.type,l=a.target,n=a.lineHeight,o=a.debounce,h=a.preventDefault,m=a.onStop,u=a.onStopDelay,p=a.ignore,g=a.wheelSpeed,z=a.event,d=a.onDragStart,f=a.onDragEnd,x=a.onDrag,_=a.onPress,M=a.onRelease,A=a.onRight,b=a.onLeft,v=a.onUp,w=a.onDown,E=a.onChangeX,S=a.onChangeY,R=a.onChange,k=a.onToggleX,V=a.onToggleY,D=a.onHover,B=a.onHoverEnd,q=a.onMove,P=a.ignoreCheck,Y=a.isNormalizer,G=a.onGestureStart,H=a.onGestureEnd,l1=a.onWheel,f1=a.onEnable,P1=a.onDisable,j=a.onClick,p1=a.scrollSpeed,b1=a.capture,y1=a.allowClicks,d1=a.lockAxis,E1=a.onLockAxis;this.target=l=j2(l)||M5,this.vars=a,p&&(p=_2.utils.toArray(p)),s=s||1e-9,i=i||0,g=g||1,p1=p1||1,r=r||"wheel,touch,pointer",o=o!==!1,n||(n=parseFloat(n3.getComputedStyle(P6).lineHeight)||22);var b0,_1,q1,k1,F1,p0,r0,K=this,a0=0,$0=0,H0=a.passive||!h&&a.passive!==!1,l0=P4(l,R2),G0=P4(l,c2),Q0=l0(),Z=G0(),v0=~r.indexOf("touch")&&!~r.indexOf("pointer")&&Y3[0]==="pointerdown",h0=u8(l),U1=l.ownerDocument||x5,u1=[0,0,0],d0=[0,0,0],V1=0,Z1=function(){return V1=h8()},L=function(o1,Q){return(K.event=o1)&&p&&Rp(o1.target,p)||Q&&v0&&o1.pointerType!=="touch"||P&&P(o1,Q)},C=function(){K._vx.reset(),K._vy.reset(),_1.pause(),m&&m(K)},I=function(){var o1=K.deltaX=rn(u1),Q=K.deltaY=rn(d0),s1=Math.abs(o1)>=s,r1=Math.abs(Q)>=s;R&&(s1||r1)&&R(K,o1,Q,u1,d0),s1&&(A&&K.deltaX>0&&A(K),b&&K.deltaX<0&&b(K),E&&E(K),k&&K.deltaX<0!=a0<0&&k(K),a0=K.deltaX,u1[0]=u1[1]=u1[2]=0),r1&&(w&&K.deltaY>0&&w(K),v&&K.deltaY<0&&v(K),S&&S(K),V&&K.deltaY<0!=$0<0&&V(K),$0=K.deltaY,d0[0]=d0[1]=d0[2]=0),(k1||q1)&&(q&&q(K),q1&&(d&&q1===1&&d(K),x&&x(K),q1=0),k1=!1),p0&&!(p0=!1)&&E1&&E1(K),F1&&(l1(K),F1=!1),b0=0},c1=function(o1,Q,s1){u1[s1]+=o1,d0[s1]+=Q,K._vx.update(o1),K._vy.update(Q),o?b0||(b0=requestAnimationFrame(I)):I()},e1=function(o1,Q){d1&&!r0&&(K.axis=r0=Math.abs(o1)>Math.abs(Q)?"x":"y",p0=!0),r0!=="y"&&(u1[2]+=o1,K._vx.update(o1,!0)),r0!=="x"&&(d0[2]+=Q,K._vy.update(Q,!0)),o?b0||(b0=requestAnimationFrame(I)):I()},m1=function(o1){if(!L(o1,1)){o1=o8(o1,h);var Q=o1.clientX,s1=o1.clientY,r1=Q-K.x,t1=s1-K.y,z1=K.isDragging;K.x=Q,K.y=s1,(z1||(r1||t1)&&(Math.abs(K.startX-Q)>=i||Math.abs(K.startY-s1)>=i))&&(q1||(q1=z1?2:1),z1||(K.isDragging=!0),e1(r1,t1))}},g1=K.onPress=function(a1){L(a1,1)||a1&&a1.button||(K.axis=r0=null,_1.pause(),K.isPressed=!0,a1=o8(a1),a0=$0=0,K.startX=K.x=a1.clientX,K.startY=K.y=a1.clientY,K._vx.reset(),K._vy.reset(),X2(Y?l:U1,Y3[1],m1,H0,!0),K.deltaX=K.deltaY=0,_&&_(K))},U=K.onRelease=function(a1){if(!L(a1,1)){W2(Y?l:U1,Y3[1],m1,!0);var o1=!isNaN(K.y-K.startY),Q=K.isDragging,s1=Q&&(Math.abs(K.x-K.startX)>3||Math.abs(K.y-K.startY)>3),r1=o8(a1);!s1&&o1&&(K._vx.reset(),K._vy.reset(),h&&y1&&_2.delayedCall(.08,function(){if(h8()-V1>300&&!a1.defaultPrevented){if(a1.target.click)a1.target.click();else if(U1.createEvent){var t1=U1.createEvent("MouseEvents");t1.initMouseEvent("click",!0,!0,n3,1,r1.screenX,r1.screenY,r1.clientX,r1.clientY,!1,!1,!1,!1,0,null),a1.target.dispatchEvent(t1)}}})),K.isDragging=K.isGesturing=K.isPressed=!1,m&&Q&&!Y&&_1.restart(!0),q1&&I(),f&&Q&&f(K),M&&M(K,s1)}},$=function(o1){return o1.touches&&o1.touches.length>1&&(K.isGesturing=!0)&&G(o1,K.isDragging)},h1=function(){return(K.isGesturing=!1)||H(K)},w1=function(o1){if(!L(o1)){var Q=l0(),s1=G0();c1((Q-Q0)*p1,(s1-Z)*p1,1),Q0=Q,Z=s1,m&&_1.restart(!0)}},T=function(o1){if(!L(o1)){o1=o8(o1,h),l1&&(F1=!0);var Q=(o1.deltaMode===1?n:o1.deltaMode===2?n3.innerHeight:1)*g;c1(o1.deltaX*Q,o1.deltaY*Q,0),m&&!Y&&_1.restart(!0)}},J=function(o1){if(!L(o1)){var Q=o1.clientX,s1=o1.clientY,r1=Q-K.x,t1=s1-K.y;K.x=Q,K.y=s1,k1=!0,m&&_1.restart(!0),(r1||t1)&&e1(r1,t1)}},i1=function(o1){K.event=o1,D(K)},n1=function(o1){K.event=o1,B(K)},v1=function(o1){return L(o1)||o8(o1,h)&&j(K)};_1=K._dc=_2.delayedCall(u||.25,C).pause(),K.deltaX=K.deltaY=0,K._vx=tt(0,50,!0),K._vy=tt(0,50,!0),K.scrollX=l0,K.scrollY=G0,K.isDragging=K.isGesturing=K.isPressed=!1,on(this),K.enable=function(a1){return K.isEnabled||(X2(h0?U1:l,"scroll",bs),r.indexOf("scroll")>=0&&X2(h0?U1:l,"scroll",w1,H0,b1),r.indexOf("wheel")>=0&&X2(l,"wheel",T,H0,b1),(r.indexOf("touch")>=0&&ln||r.indexOf("pointer")>=0)&&(X2(l,Y3[0],g1,H0,b1),X2(U1,Y3[2],U),X2(U1,Y3[3],U),y1&&X2(l,"click",Z1,!0,!0),j&&X2(l,"click",v1),G&&X2(U1,"gesturestart",$),H&&X2(U1,"gestureend",h1),D&&X2(l,J5+"enter",i1),B&&X2(l,J5+"leave",n1),q&&X2(l,J5+"move",J)),K.isEnabled=!0,K.isDragging=K.isGesturing=K.isPressed=k1=q1=!1,K._vx.reset(),K._vy.reset(),Q0=l0(),Z=G0(),a1&&a1.type&&g1(a1),f1&&f1(K)),K},K.disable=function(){K.isEnabled&&(D6.filter(function(a1){return a1!==K&&u8(a1.target)}).length||W2(h0?U1:l,"scroll",bs),K.isPressed&&(K._vx.reset(),K._vy.reset(),W2(Y?l:U1,Y3[1],m1,!0)),W2(h0?U1:l,"scroll",w1,b1),W2(l,"wheel",T,b1),W2(l,Y3[0],g1,b1),W2(U1,Y3[2],U),W2(U1,Y3[3],U),W2(l,"click",Z1,!0),W2(l,"click",v1),W2(U1,"gesturestart",$),W2(U1,"gestureend",h1),W2(l,J5+"enter",i1),W2(l,J5+"leave",n1),W2(l,J5+"move",J),K.isEnabled=K.isPressed=K.isDragging=!1,P1&&P1(K))},K.kill=K.revert=function(){K.disable();var a1=D6.indexOf(K);a1>=0&&D6.splice(a1,1),D4===K&&(D4=0)},D6.push(K),Y&&u8(l)&&(D4=K),K.enable(z)},Vp(c,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),c})();K0.version="3.15.1";K0.create=function(c){return new K0(c)};K0.register=pn;K0.getAll=function(){return D6.slice()};K0.getById=function(c){return D6.filter(function(t){return t.vars.id===c})[0]};hn()&&_2.registerPlugin(K0);var S1,O6,$1,w0,C3,x0,Rs,vt,y8,z8,p8,et,D2,xt,Ls,K2,dn,gn,U6,Tn,ws,Vn,Y2,Hs,kn,Fn,b5,Es,Ds,G6,Ps,w5,Ts,Cs,at=1,P2=Date.now,ys=P2(),Z3=0,d8=0,vn=function(t,e,a){var s=w3(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return a["_"+e+"Clamp"]=s,s?t.substr(6,t.length-7):t},fn=function(t,e){return e&&(!w3(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Dp=function c(){return d8&&requestAnimationFrame(c)},zn=function(){return xt=1},xn=function(){return xt=0},m4=function(t){return t},g8=function(t){return Math.round(t*1e5)/1e5||0},Rn=function(){return typeof window<"u"},Dn=function(){return S1||Rn()&&(S1=window.gsap)&&S1.registerPlugin&&S1},s6=function(t){return!!~Rs.indexOf(t)},Pn=function(t){return(t==="Height"?Ps:$1["inner"+t])||C3["client"+t]||x0["client"+t]},Zn=function(t){return Z4(t,"getBoundingClientRect")||(s6(t)?function(){return gt.width=$1.innerWidth,gt.height=Ps,gt}:function(){return B4(t)})},Pp=function(t,e,a){var s=a.d,i=a.d2,r=a.a;return(r=Z4(t,"getBoundingClientRect"))?function(){return r()[s]}:function(){return(e?Pn(i):t["client"+i])||0}},Zp=function(t,e){return!e||~K3.indexOf(t)?Zn(t):function(){return gt}},p4=function(t,e){var a=e.s,s=e.d2,i=e.d,r=e.a;return Math.max(0,(a="scroll"+s)&&(r=Z4(t,a))?r()-Zn(t)()[i]:s6(t)?(C3[a]||x0[a])-Pn(s):t[a]-t["offset"+s])},st=function(t,e){for(var a=0;a<U6.length;a+=3)(!e||~e.indexOf(U6[a+1]))&&t(U6[a],U6[a+1],U6[a+2])},w3=function(t){return typeof t=="string"},Z2=function(t){return typeof t=="function"},v8=function(t){return typeof t=="number"},$5=function(t){return typeof t=="object"},m8=function(t,e,a){return t&&t.progress(e?0:1)&&a&&t.pause()},B6=function(t,e,a){if(t.enabled){var s=t._ctx?t._ctx.add(function(){return e(t,a)}):e(t,a);s&&s.totalTime&&(t.callbackAnimation=s)}},I6=Math.abs,Bn="left",In="top",Zs="right",Bs="bottom",t6="width",e6="height",x8="Right",M8="Left",b8="Top",w8="Bottom",i2="padding",D3="margin",W6="Width",Is="Height",m2="px",P3=function(t){return $1.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Bp=function(t){var e=P3(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Mn=function(t,e){for(var a in e)a in t||(t[a]=e[a]);return t},B4=function(t,e){var a=e&&P3(t)[Ls]!=="matrix(1, 0, 0, 1, 0, 0)"&&S1.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),s=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return a&&a.progress(0).kill(),s},ft=function(t,e){var a=e.d2;return t["offset"+a]||t["client"+a]||0},Nn=function(t){var e=[],a=t.labels,s=t.duration(),i;for(i in a)e.push(a[i]/s);return e},Ip=function(t){return function(e){return S1.utils.snap(Nn(t),e)}},Ns=function(t){var e=S1.utils.snap(t),a=Array.isArray(t)&&t.slice(0).sort(function(s,i){return s-i});return a?function(s,i,r){r===void 0&&(r=.001);var l;if(!i)return e(s);if(i>0){for(s-=r,l=0;l<a.length;l++)if(a[l]>=s)return a[l];return a[l-1]}else for(l=a.length,s+=r;l--;)if(a[l]<=s)return a[l];return a[0]}:function(s,i,r){r===void 0&&(r=.001);var l=e(s);return!i||Math.abs(l-s)<r||l-s<0==i<0?l:e(i<0?s-t:s+t)}},Np=function(t){return function(e,a){return Ns(Nn(t))(e,a.direction)}},ct=function(t,e,a,s){return a.split(",").forEach(function(i){return t(e,i,s)})},b2=function(t,e,a,s,i){return t.addEventListener(e,a,{passive:!s,capture:!!i})},M2=function(t,e,a,s){return t.removeEventListener(e,a,!!s)},it=function(t,e,a){a=a&&a.wheelHandler,a&&(t(e,"wheel",a),t(e,"touchmove",a))},bn={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},rt={toggleActions:"play",anticipatePin:0},zt={top:0,left:0,center:.5,bottom:1,right:1},ut=function(t,e){if(w3(t)){var a=t.indexOf("="),s=~a?+(t.charAt(a-1)+1)*parseFloat(t.substr(a+1)):0;~a&&(t.indexOf("%")>a&&(s*=e/100),t=t.substr(0,a-1)),t=s+(t in zt?zt[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},lt=function(t,e,a,s,i,r,l,n){var o=i.startColor,h=i.endColor,m=i.fontSize,u=i.indent,p=i.fontWeight,g=w0.createElement("div"),z=s6(a)||Z4(a,"pinType")==="fixed",d=t.indexOf("scroller")!==-1,f=z?x0:a.tagName==="IFRAME"?a.contentDocument.body:a,x=t.indexOf("start")!==-1,_=x?o:h,M="border-color:"+_+";font-size:"+m+";color:"+_+";font-weight:"+p+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((d||n)&&z?"fixed;":"absolute;"),(d||n||!z)&&(M+=(s===c2?Zs:Bs)+":"+(r+parseFloat(u))+"px;"),l&&(M+="box-sizing:border-box;text-align:left;width:"+l.offsetWidth+"px;"),g._isStart=x,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=M,g.innerText=e||e===0?t+"-"+e:t,f.children[0]?f.insertBefore(g,f.children[0]):f.appendChild(g),g._offset=g["offset"+s.op.d2],mt(g,0,s,x),g},mt=function(t,e,a,s){var i={display:"block"},r=a[s?"os2":"p2"],l=a[s?"p2":"os2"];t._isFlipped=s,i[a.a+"Percent"]=s?-100:0,i[a.a]=s?"1px":0,i["border"+r+W6]=1,i["border"+l+W6]=0,i[a.p]=e+"px",S1.set(t,i)},J1=[],Vs={},A8,wn=function(){return P2()-Z3>34&&(A8||(A8=requestAnimationFrame(I4)))},N6=function(){(!Y2||!Y2.isPressed||Y2.startX>x0.clientWidth)&&(j1.cache++,Y2?A8||(A8=requestAnimationFrame(I4)):I4(),Z3||i6("scrollStart"),Z3=P2())},As=function(){Fn=$1.innerWidth,kn=$1.innerHeight},f8=function(t){j1.cache++,(t===!0||!D2&&!Vn&&!w0.fullscreenElement&&!w0.webkitFullscreenElement&&(!Hs||Fn!==$1.innerWidth||Math.abs($1.innerHeight-kn)>$1.innerHeight*.25))&&vt.restart(!0)},c6={},Op=[],On=function c(){return M2(Q1,"scrollEnd",c)||Q5(!0)},i6=function(t){return c6[t]&&c6[t].map(function(e){return e()})||Op},b3=[],Un=function(t){for(var e=0;e<b3.length;e+=5)(!t||b3[e+4]&&b3[e+4].query===t)&&(b3[e].style.cssText=b3[e+1],b3[e].getBBox&&b3[e].setAttribute("transform",b3[e+2]||""),b3[e+3].uncache=1)},Gn=function(){j1.cache++,j1.forEach(function(t){return Z2(t)&&(t.rec=t())})},Os=function(t,e){var a;for(K2=0;K2<J1.length;K2++)a=J1[K2],a&&(!e||a._ctx===e)&&(t?a.kill(1):a.revert(!0,!0));w5=!0,e&&Un(e),e||i6("revert")},qn=function(t,e){j1.cache++,(e||!J2)&&j1.forEach(function(a){return Z2(a)&&a.cacheID++&&(a.rec=0)}),w3(t)&&(Ds=t,$1.history.scrollRestoration!==t&&($1.history.scrollRestoration=t))},J2,a6=0,Cn,Up=function(){if(Cn!==a6){var t=Cn=a6;requestAnimationFrame(function(){return t===a6&&Q5(!0)})}},Wn=function(){x0.appendChild(G6),Ps=!Y2&&G6.offsetHeight||$1.innerHeight,x0.removeChild(G6)},yn=function(t){return y8(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Q5=function(t,e){if(C3=w0.documentElement,x0=w0.body,Rs=[$1,w0,C3,x0],Z3&&!t&&!w5){b2(Q1,"scrollEnd",On);return}Wn(),J2=Q1.isRefreshing=!0,w5||Gn();var a=i6("refreshInit");Tn&&Q1.sort(),e||Os(),j1.forEach(function(s){Z2(s)&&(s.smooth&&(s.target.style.scrollBehavior="auto"),s(0))}),J1.slice(0).forEach(function(s){return s.refresh()}),w5=!1,J1.forEach(function(s){if(s._subPinOffset&&s.pin){var i=s.vars.horizontal?"offsetWidth":"offsetHeight",r=s.pin[i];s.revert(!0,1),s.adjustPinSpacing(s.pin[i]-r),s.refresh()}}),Ts=1,yn(!0),J1.forEach(function(s){var i=p4(s.scroller,s._dir),r=s.vars.end==="max"||s._endClamp&&s.end>i,l=s._startClamp&&s.start>=i;(r||l)&&s.setPositions(l?i-1:s.start,r?Math.max(l?i:s.start+1,i):s.end,!0)}),yn(!1),Ts=0,a.forEach(function(s){return s&&s.render&&s.render(-1)}),j1.forEach(function(s){Z2(s)&&(s.smooth&&requestAnimationFrame(function(){return s.target.style.scrollBehavior="smooth"}),s.rec&&s(s.rec))}),qn(Ds,1),vt.pause(),a6++,J2=2,I4(2),J1.forEach(function(s){return Z2(s.vars.onRefresh)&&s.vars.onRefresh(s)}),J2=Q1.isRefreshing=!1,i6("refresh")},ks=0,pt=1,C8,I4=function(t){if(t===2||!J2&&!w5){Q1.isUpdating=!0,C8&&C8.update(0);var e=J1.length,a=P2(),s=a-ys>=50,i=e&&J1[0].scroll();if(pt=ks>i?-1:1,J2||(ks=i),s&&(Z3&&!xt&&a-Z3>200&&(Z3=0,i6("scrollEnd")),p8=ys,ys=a),pt<0){for(K2=e;K2-- >0;)J1[K2]&&J1[K2].update(0,s);pt=1}else for(K2=0;K2<e;K2++)J1[K2]&&J1[K2].update(0,s);Q1.isUpdating=!1}A8=0},Fs=[Bn,In,Bs,Zs,D3+w8,D3+x8,D3+b8,D3+M8,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],dt=Fs.concat([t6,e6,"boxSizing","max"+W6,"max"+Is,"position",D3,i2,i2+b8,i2+x8,i2+w8,i2+M8]),Gp=function(t,e,a){q6(a);var s=t._gsap;if(s.spacerIsNative)q6(s.spacerState);else if(t._gsap.swappedIn){var i=e.parentNode;i&&(i.insertBefore(t,e),i.removeChild(e))}t._gsap.swappedIn=!1},_s=function(t,e,a,s){if(!t._gsap.swappedIn){for(var i=Fs.length,r=e.style,l=t.style,n;i--;)n=Fs[i],r[n]=a[n];r.position=a.position==="absolute"?"absolute":"relative",a.display==="inline"&&(r.display="inline-block"),l[Bs]=l[Zs]="auto",r.flexBasis=a.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[t6]=ft(t,R2)+m2,r[e6]=ft(t,c2)+m2,r[i2]=l[D3]=l[In]=l[Bn]="0",q6(s),l[t6]=l["max"+W6]=a[t6],l[e6]=l["max"+Is]=a[e6],l[i2]=a[i2],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},qp=/([A-Z])/g,q6=function(t){if(t){var e=t.t.style,a=t.length,s=0,i,r;for((t.t._gsap||S1.core.getCache(t.t)).uncache=1;s<a;s+=2)r=t[s+1],i=t[s],r?e[i]=r:e[i]&&e.removeProperty(i.replace(qp,"-$1").toLowerCase())}},nt=function(t){for(var e=dt.length,a=t.style,s=[],i=0;i<e;i++)s.push(dt[i],a[dt[i]]);return s.t=t,s},Wp=function(t,e,a){for(var s=[],i=t.length,r=a?8:0,l;r<i;r+=2)l=t[r],s.push(l,l in e?e[l]:t[r+1]);return s.t=t.t,s},gt={left:0,top:0},An=function(t,e,a,s,i,r,l,n,o,h,m,u,p,g){Z2(t)&&(t=t(n)),w3(t)&&t.substr(0,3)==="max"&&(t=u+(t.charAt(4)==="="?ut("0"+t.substr(3),a):0));var z=p?p.time():0,d,f,x;if(p&&p.seek(0),isNaN(t)||(t=+t),v8(t))p&&(t=S1.utils.mapRange(p.scrollTrigger.start,p.scrollTrigger.end,0,u,t)),l&&mt(l,a,s,!0);else{Z2(e)&&(e=e(n));var _=(t||"0").split(" "),M,A,b,v;x=j2(e,n)||x0,M=B4(x)||{},(!M||!M.left&&!M.top)&&P3(x).display==="none"&&(v=x.style.display,x.style.display="block",M=B4(x),v?x.style.display=v:x.style.removeProperty("display")),A=ut(_[0],M[s.d]),b=ut(_[1]||"0",a),t=M[s.p]-o[s.p]-h+A+i-b,l&&mt(l,b,s,a-b<20||l._isStart&&b>20),a-=a-b}if(g&&(n[g]=t||-.001,t<0&&(t=0)),r){var w=t+a,E=r._isStart;d="scroll"+s.d2,mt(r,w,s,E&&w>20||!E&&(m?Math.max(x0[d],C3[d]):r.parentNode[d])<=w+1),m&&(o=B4(l),m&&(r.style[s.op.p]=o[s.op.p]-s.op.m-r._offset+m2))}return p&&x&&(d=B4(x),p.seek(u),f=B4(x),p._caScrollDist=d[s.p]-f[s.p],t=t/p._caScrollDist*u),p&&p.seek(z),p?t:Math.round(t)},Xp=/(webkit|moz|length|cssText|inset)/i,_n=function(t,e,a,s){if(t.parentNode!==e){var i=t.style,r,l;if(e===x0){t._stOrig=i.cssText,l=P3(t);for(r in l)!+r&&!Xp.test(r)&&l[r]&&typeof i[r]=="string"&&r!=="0"&&(i[r]=l[r]);i.top=a,i.left=s}else i.cssText=t._stOrig;S1.core.getCache(t).uncache=1,e.appendChild(t)}},Xn=function(t,e,a){var s=e,i=s;return function(r){var l=Math.round(t());return l!==s&&l!==i&&Math.abs(l-s)>3&&Math.abs(l-i)>3&&(r=l,a&&a()),i=s,s=Math.round(r),s}},ot=function(t,e,a){var s={};s[e.p]="+="+a,S1.set(t,s)},Sn=function(t,e){var a=P4(t,e),s="_scroll"+e.p2,i=function r(l,n,o,h,m){var u=r.tween,p=n.onComplete,g={};o=o||a();var z=Xn(a,o,function(){u.kill(),r.tween=0});return m=h&&m||0,h=h||l-o,u&&u.kill(),n[s]=l,n.inherit=!1,n.modifiers=g,g[s]=function(){return z(o+h*u.ratio+m*u.ratio*u.ratio)},n.onUpdate=function(){j1.cache++,r.tween&&I4()},n.onComplete=function(){r.tween=0,p&&p.call(u)},u=r.tween=S1.to(t,n),u};return t[s]=a,a.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},b2(t,"wheel",a.wheelHandler),Q1.isTouch&&b2(t,"touchmove",a.wheelHandler),i},Q1=(function(){function c(e,a){O6||c.register(S1)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Es(this),this.init(e,a)}var t=c.prototype;return t.init=function(a,s){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!d8){this.update=this.refresh=this.kill=m4;return}a=Mn(w3(a)||v8(a)||a.nodeType?{trigger:a}:a,rt);var i=a,r=i.onUpdate,l=i.toggleClass,n=i.id,o=i.onToggle,h=i.onRefresh,m=i.scrub,u=i.trigger,p=i.pin,g=i.pinSpacing,z=i.invalidateOnRefresh,d=i.anticipatePin,f=i.onScrubComplete,x=i.onSnapComplete,_=i.once,M=i.snap,A=i.pinReparent,b=i.pinSpacer,v=i.containerAnimation,w=i.fastScrollEnd,E=i.preventOverlaps,S=a.horizontal||a.containerAnimation&&a.horizontal!==!1?R2:c2,R=!m&&m!==0,k=j2(a.scroller||$1),V=S1.core.getCache(k),D=s6(k),B=("pinType"in a?a.pinType:Z4(k,"pinType")||D&&"fixed")==="fixed",q=[a.onEnter,a.onLeave,a.onEnterBack,a.onLeaveBack],P=R&&a.toggleActions.split(" "),Y="markers"in a?a.markers:rt.markers,G=D?0:parseFloat(P3(k)["border"+S.p2+W6])||0,H=this,l1=a.onRefreshInit&&function(){return a.onRefreshInit(H)},f1=Pp(k,D,S),P1=Zp(k,D),j=0,p1=0,b1=0,y1=P4(k,S),d1,E1,b0,_1,q1,k1,F1,p0,r0,K,a0,$0,H0,l0,G0,Q0,Z,v0,h0,U1,u1,d0,V1,Z1,L,C,I,c1,e1,m1,g1,U,$,h1,w1,T,J,i1,n1;if(H._startClamp=H._endClamp=!1,H._dir=S,d*=45,H.scroller=k,H.scroll=v?v.time.bind(v):y1,_1=y1(),w5&&y1.rec==null&&(y1.rec=_1),H.vars=a,s=s||a.animation,"refreshPriority"in a&&(Tn=1,a.refreshPriority===-9999&&(C8=H)),V.tweenScroll=V.tweenScroll||{top:Sn(k,c2),left:Sn(k,R2)},H.tweenTo=d1=V.tweenScroll[S.p],H.scrubDuration=function(s1){$=v8(s1)&&s1,$?U?U.duration(s1):U=S1.to(s,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:$,paused:!0,onComplete:function(){return f&&f(H)}}):(U&&U.progress(1).kill(),U=0)},s&&(s.vars.lazy=!1,s._initted&&!H.isReverted||s.vars.immediateRender!==!1&&a.immediateRender!==!1&&s.duration()&&s.render(0,!0,!0),H.animation=s.pause(),s.scrollTrigger=H,H.scrubDuration(m),m1=0,n||(n=s.vars.id)),M&&((!$5(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in x0.style&&S1.set(D?[x0,C3]:k,{scrollBehavior:"auto"}),j1.forEach(function(s1){return Z2(s1)&&s1.target===(D?w0.scrollingElement||C3:k)&&(s1.smooth=!1)}),b0=Z2(M.snapTo)?M.snapTo:M.snapTo==="labels"?Ip(s):M.snapTo==="labelsDirectional"?Np(s):M.directional!==!1?function(s1,r1){return Ns(M.snapTo)(s1,P2()-p1<500?0:r1.direction)}:S1.utils.snap(M.snapTo),h1=M.duration||{min:.1,max:2},h1=$5(h1)?z8(h1.min,h1.max):z8(h1,h1),w1=S1.delayedCall(M.delay||$/2||.1,function(){var s1=y1(),r1=P2()-p1<500,t1=d1.tween;if((r1||Math.abs(H.getVelocity())<10)&&!t1&&!xt&&j!==s1){var z1=(s1-k1)/l0,K1=s&&!R?s.totalProgress():z1,O1=r1?0:(K1-g1)/(P2()-p8)*1e3||0,k0=S1.utils.clamp(-z1,1-z1,I6(O1/2)*O1/.185),a2=z1+(M.inertia===!1?0:k0),F0,y0,z0=M,l2=z0.onStart,A0=z0.onInterrupt,H2=z0.onComplete;if(F0=b0(a2,H),v8(F0)||(F0=a2),y0=Math.max(0,Math.round(k1+F0*l0)),s1<=F1&&s1>=k1&&y0!==s1){if(t1&&!t1._initted&&t1.data<=I6(y0-s1))return;M.inertia===!1&&(k0=F0-z1),d1(y0,{duration:h1(I6(Math.max(I6(a2-K1),I6(F0-K1))*.185/O1/.05||0)),ease:M.ease||"power3",data:I6(y0-s1),onInterrupt:function(){return w1.restart(!0)&&A0&&B6(H,A0)},onComplete:function(){H.update(),j=y1(),s&&!R&&(U?U.resetTo("totalProgress",F0,s._tTime/s._tDur):s.progress(F0)),m1=g1=s&&!R?s.totalProgress():H.progress,x&&x(H),H2&&B6(H,H2)}},s1,k0*l0,y0-s1-k0*l0),l2&&B6(H,l2,d1.tween)}}else H.isActive&&j!==s1&&w1.restart(!0)}).pause()),n&&(Vs[n]=H),u=H.trigger=j2(u||p!==!0&&p),n1=u&&u._gsap&&u._gsap.stRevert,n1&&(n1=n1(H)),p=p===!0?u:j2(p),w3(l)&&(l={targets:u,className:l}),p&&(g===!1||g===D3||(g=!g&&p.parentNode&&p.parentNode.style&&P3(p.parentNode).display==="flex"?!1:i2),H.pin=p,E1=S1.core.getCache(p),E1.spacer?G0=E1.pinState:(b&&(b=j2(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),E1.spacerIsNative=!!b,b&&(E1.spacerState=nt(b))),E1.spacer=v0=b||w0.createElement("div"),v0.classList.add("pin-spacer"),n&&v0.classList.add("pin-spacer-"+n),E1.pinState=G0=nt(p)),a.force3D!==!1&&S1.set(p,{force3D:!0}),H.spacer=v0=E1.spacer,e1=P3(p),Z1=e1[g+S.os2],U1=S1.getProperty(p),u1=S1.quickSetter(p,S.a,m2),_s(p,v0,e1),Z=nt(p)),Y){$0=$5(Y)?Mn(Y,bn):bn,K=lt("scroller-start",n,k,S,$0,0),a0=lt("scroller-end",n,k,S,$0,0,K),h0=K["offset"+S.op.d2];var v1=j2(Z4(k,"content")||k);p0=this.markerStart=lt("start",n,v1,S,$0,h0,0,v),r0=this.markerEnd=lt("end",n,v1,S,$0,h0,0,v),v&&(i1=S1.quickSetter([p0,r0],S.a,m2)),!B&&!(K3.length&&Z4(k,"fixedMarkers")===!0)&&(Bp(D?x0:k),S1.set([K,a0],{force3D:!0}),C=S1.quickSetter(K,S.a,m2),c1=S1.quickSetter(a0,S.a,m2))}if(v){var a1=v.vars.onUpdate,o1=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){H.update(0,0,1),a1&&a1.apply(v,o1||[])})}if(H.previous=function(){return J1[J1.indexOf(H)-1]},H.next=function(){return J1[J1.indexOf(H)+1]},H.revert=function(s1,r1){if(!r1)return H.kill(!0);var t1=s1!==!1||!H.enabled,z1=D2;t1!==H.isReverted&&(t1&&(T=Math.max(y1(),H.scroll.rec||0),b1=H.progress,J=s&&s.progress()),p0&&[p0,r0,K,a0].forEach(function(K1){return K1.style.display=t1?"none":"block"}),t1&&(D2=H,H.update(t1)),p&&(!A||!H.isActive)&&(t1?Gp(p,v0,G0):_s(p,v0,P3(p),L)),t1||H.update(t1),D2=z1,H.isReverted=t1)},H.refresh=function(s1,r1,t1,z1){if(!((D2||!H.enabled)&&!r1)){if(p&&s1&&Z3){b2(c,"scrollEnd",On);return}!J2&&l1&&l1(H),D2=H,d1.tween&&!t1&&(d1.tween.kill(),d1.tween=0),U&&U.pause(),z&&s&&(s.revert({kill:!1}).invalidate(),s.getChildren?s.getChildren(!0,!0,!1).forEach(function(N){return N.vars.immediateRender&&N.render(0,!0,!0)}):s.vars.immediateRender&&s.render(0,!0,!0)),H.isReverted||H.revert(!0,!0),H._subPinOffset=!1;var K1=f1(),O1=P1(),k0=v?v.duration():p4(k,S),a2=l0<=.01||!l0,F0=0,y0=z1||0,z0=$5(t1)?t1.end:a.end,l2=a.endTrigger||u,A0=$5(t1)?t1.start:a.start||(a.start===0||!u?0:p?"0 0":"0 100%"),H2=H.pinnedContainer=a.pinnedContainer&&j2(a.pinnedContainer,H),g3=u&&Math.max(0,J1.indexOf(H))||0,q0=g3,s2,n2,v3,A6,o2,W0,V3,W7,H9,l5,y,F,X;for(Y&&$5(t1)&&(F=S1.getProperty(K,S.p),X=S1.getProperty(a0,S.p));q0-- >0;)W0=J1[q0],W0.end||W0.refresh(0,1)||(D2=H),V3=W0.pin,V3&&(V3===u||V3===p||V3===H2)&&!W0.isReverted&&(l5||(l5=[]),l5.unshift(W0),W0.revert(!0,!0)),W0!==J1[q0]&&(g3--,q0--);for(Z2(A0)&&(A0=A0(H)),A0=vn(A0,"start",H),k1=An(A0,u,K1,S,y1(),p0,K,H,O1,G,B,k0,v,H._startClamp&&"_startClamp")||(p?-.001:0),Z2(z0)&&(z0=z0(H)),w3(z0)&&!z0.indexOf("+=")&&(~z0.indexOf(" ")?z0=(w3(A0)?A0.split(" ")[0]:"")+z0:(F0=ut(z0.substr(2),K1),z0=w3(A0)?A0:(v?S1.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,k1):k1)+F0,l2=u)),z0=vn(z0,"end",H),F1=Math.max(k1,An(z0||(l2?"100% 0":k0),l2,K1,S,y1()+F0,r0,a0,H,O1,G,B,k0,v,H._endClamp&&"_endClamp"))||-.001,F0=0,q0=g3;q0--;)W0=J1[q0]||{},V3=W0.pin,V3&&W0.start-W0._pinPush<=k1&&!v&&W0.end>0&&(s2=W0.end-(H._startClamp?Math.max(0,W0.start):W0.start),(V3===u&&W0.start-W0._pinPush<k1||V3===H2)&&isNaN(A0)&&(F0+=s2*(1-W0.progress)),V3===p&&(y0+=s2));if(k1+=F0,F1+=F0,H._startClamp&&(H._startClamp+=F0),H._endClamp&&!J2&&(H._endClamp=F1||-.001,F1=Math.min(F1,p4(k,S))),l0=F1-k1||(k1-=.01)&&.001,a2&&(b1=S1.utils.clamp(0,1,S1.utils.normalize(k1,F1,T))),H._pinPush=y0,p0&&F0&&(s2={},s2[S.a]="+="+F0,H2&&(s2[S.p]="-="+y1()),S1.set([p0,r0],s2)),p&&!(Ts&&H.end>=p4(k,S)))s2=P3(p),A6=S===c2,v3=y1(),d0=parseFloat(U1(S.a))+y0,!k0&&F1>1&&(y=(D?w0.scrollingElement||C3:k).style,y={style:y,value:y["overflow"+S.a.toUpperCase()]},D&&P3(x0)["overflow"+S.a.toUpperCase()]!=="scroll"&&(y.style["overflow"+S.a.toUpperCase()]="scroll")),_s(p,v0,s2),Z=nt(p),n2=B4(p,!0),W7=B&&P4(k,A6?R2:c2)(),g?(L=[g+S.os2,l0+y0+m2],L.t=v0,q0=g===i2?ft(p,S)+l0+y0:0,q0&&(L.push(S.d,q0+m2),v0.style.flexBasis!=="auto"&&(v0.style.flexBasis=q0+m2)),q6(L),H2&&J1.forEach(function(N){N.pin===H2&&N.vars.pinSpacing!==!1&&(N._subPinOffset=!0)}),B&&y1(T)):(q0=ft(p,S),q0&&v0.style.flexBasis!=="auto"&&(v0.style.flexBasis=q0+m2)),B&&(o2={top:n2.top+(A6?v3-k1:W7)+m2,left:n2.left+(A6?W7:v3-k1)+m2,boxSizing:"border-box",position:"fixed"},o2[t6]=o2["max"+W6]=Math.ceil(n2.width)+m2,o2[e6]=o2["max"+Is]=Math.ceil(n2.height)+m2,o2[D3]=o2[D3+b8]=o2[D3+x8]=o2[D3+w8]=o2[D3+M8]="0",o2[i2]=s2[i2],o2[i2+b8]=s2[i2+b8],o2[i2+x8]=s2[i2+x8],o2[i2+w8]=s2[i2+w8],o2[i2+M8]=s2[i2+M8],Q0=Wp(G0,o2,A),J2&&y1(0)),s?(H9=s._initted,ws(1),s.render(s.duration(),!0,!0),V1=U1(S.a)-d0+l0+y0,I=Math.abs(l0-V1)>1,B&&I&&Q0.splice(Q0.length-2,2),s.render(0,!0,!0),H9||s.invalidate(!0),s.parent||s.totalTime(s.totalTime()),ws(0)):V1=l0,y&&(y.value?y.style["overflow"+S.a.toUpperCase()]=y.value:y.style.removeProperty("overflow-"+S.a));else if(u&&y1()&&!v)for(n2=u.parentNode;n2&&n2!==x0;)n2._pinOffset&&(k1-=n2._pinOffset,F1-=n2._pinOffset),n2=n2.parentNode;l5&&l5.forEach(function(N){return N.revert(!1,!0)}),H.start=k1,H.end=F1,_1=q1=J2?T:y1(),!v&&!J2&&!w5&&(_1<T&&y1(T),H.scroll.rec=0),H.revert(!1,!0),p1=P2(),w1&&(j=-1,w1.restart(!0)),D2=0,s&&R&&(s._initted||J)&&s.progress()!==J&&s.progress(J||0,!0).render(s.time(),!0,!0),(a2||b1!==H.progress||v||z||s&&!s._initted)&&(s&&!R&&(s._initted||b1||s.vars.immediateRender!==!1)&&s.totalProgress(v&&k1<-.001&&!b1?S1.utils.normalize(k1,F1,0):b1,!0),H.progress=a2||(_1-k1)/l0===b1?0:b1),p&&g&&(v0._pinOffset=Math.round(H.progress*V1)),U&&U.invalidate(),isNaN(F)||(F-=S1.getProperty(K,S.p),X-=S1.getProperty(a0,S.p),ot(K,S,F),ot(p0,S,F-(z1||0)),ot(a0,S,X),ot(r0,S,X-(z1||0))),a2&&!J2&&H.update(),h&&!J2&&!H0&&(H0=!0,h(H),H0=!1)}},H.getVelocity=function(){return(y1()-q1)/(P2()-p8)*1e3||0},H.endAnimation=function(){m8(H.callbackAnimation),s&&(U?U.progress(1):s.paused()?R||m8(s,H.direction<0,1):m8(s,s.reversed()))},H.labelToScroll=function(s1){return s&&s.labels&&(k1||H.refresh()||k1)+s.labels[s1]/s.duration()*l0||0},H.getTrailing=function(s1){var r1=J1.indexOf(H),t1=H.direction>0?J1.slice(0,r1).reverse():J1.slice(r1+1);return(w3(s1)?t1.filter(function(z1){return z1.vars.preventOverlaps===s1}):t1).filter(function(z1){return H.direction>0?z1.end<=k1:z1.start>=F1})},H.update=function(s1,r1,t1){if(!(v&&!t1&&!s1)){var z1=J2===!0?T:H.scroll(),K1=s1?0:(z1-k1)/l0,O1=K1<0?0:K1>1?1:K1||0,k0=H.progress,a2,F0,y0,z0,l2,A0,H2,g3;if(r1&&(q1=_1,_1=v?y1():z1,M&&(g1=m1,m1=s&&!R?s.totalProgress():O1)),d&&p&&!D2&&!at&&Z3&&(!O1&&k1<z1+(z1-q1)/(P2()-p8)*d?O1=1e-4:O1===1&&F1>z1+(z1-q1)/(P2()-p8)*d&&(O1=.9999)),O1!==k0&&H.enabled){if(a2=H.isActive=!!O1&&O1<1,F0=!!k0&&k0<1,A0=a2!==F0,l2=A0||!!O1!=!!k0,H.direction=O1>k0?1:-1,H.progress=O1,l2&&!D2&&(y0=O1&&!k0?0:O1===1?1:k0===1?2:3,R&&(z0=!A0&&P[y0+1]!=="none"&&P[y0+1]||P[y0],g3=s&&(z0==="complete"||z0==="reset"||z0 in s))),E&&(A0||g3)&&(g3||m||!s)&&(Z2(E)?E(H):H.getTrailing(E).forEach(function(v3){return v3.endAnimation()})),R||(U&&!D2&&!at?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",O1,s._tTime/s._tDur):(U.vars.totalProgress=O1,U.invalidate().restart())):s&&s.totalProgress(O1,!!(D2&&(p1||s1)))),p){if(s1&&g&&(v0.style[g+S.os2]=Z1),!B)u1(g8(d0+V1*O1));else if(l2){if(H2=!s1&&O1>k0&&F1+1>z1&&z1+1>=p4(k,S),A)if(!s1&&(a2||H2)){var q0=B4(p,!0),s2=z1-k1;_n(p,x0,q0.top+(S===c2?s2:0)+m2,q0.left+(S===c2?0:s2)+m2)}else _n(p,v0);q6(a2||H2?Q0:Z),I&&O1<1&&a2||u1(d0+(O1===1&&!H2?V1:0))}}M&&!d1.tween&&!D2&&!at&&w1.restart(!0),l&&(A0||_&&O1&&(O1<1||!Cs))&&y8(l.targets).forEach(function(v3){return v3.classList[a2||_?"add":"remove"](l.className)}),r&&!R&&!s1&&r(H),l2&&!D2?(R&&(g3&&(z0==="complete"?s.pause().totalProgress(1):z0==="reset"?s.restart(!0).pause():z0==="restart"?s.restart(!0):s[z0]()),r&&r(H)),(A0||!Cs)&&(o&&A0&&B6(H,o),q[y0]&&B6(H,q[y0]),_&&(O1===1?H.kill(!1,1):q[y0]=0),A0||(y0=O1===1?1:3,q[y0]&&B6(H,q[y0]))),w&&!a2&&Math.abs(H.getVelocity())>(v8(w)?w:2500)&&(m8(H.callbackAnimation),U?U.progress(1):m8(s,z0==="reverse"?1:!O1,1))):R&&r&&!D2&&r(H)}if(c1){var n2=v?z1/v.duration()*(v._caScrollDist||0):z1;C(n2+(K._isFlipped?1:0)),c1(n2)}i1&&i1(-z1/v.duration()*(v._caScrollDist||0))}},H.enable=function(s1,r1){H.enabled||(H.enabled=!0,b2(k,"resize",f8),D||b2(k,"scroll",N6),l1&&b2(c,"refreshInit",l1),s1!==!1&&(H.progress=b1=0,_1=q1=j=y1()),r1!==!1&&H.refresh())},H.getTween=function(s1){return s1&&d1?d1.tween:U},H.setPositions=function(s1,r1,t1,z1){if(v){var K1=v.scrollTrigger,O1=v.duration(),k0=K1.end-K1.start;s1=K1.start+k0*s1/O1,r1=K1.start+k0*r1/O1}H.refresh(!1,!1,{start:fn(s1,t1&&!!H._startClamp),end:fn(r1,t1&&!!H._endClamp)},z1),H.update()},H.adjustPinSpacing=function(s1){if(L&&s1){var r1=L.indexOf(S.d)+1;L[r1]=parseFloat(L[r1])+s1+m2,L[1]=parseFloat(L[1])+s1+m2,q6(L)}},H.disable=function(s1,r1){if(s1!==!1&&H.revert(!0,!0),H.enabled&&(H.enabled=H.isActive=!1,r1||U&&U.pause(),T=0,E1&&(E1.uncache=1),l1&&M2(c,"refreshInit",l1),w1&&(w1.pause(),d1.tween&&d1.tween.kill()&&(d1.tween=0)),!D)){for(var t1=J1.length;t1--;)if(J1[t1].scroller===k&&J1[t1]!==H)return;M2(k,"resize",f8),D||M2(k,"scroll",N6)}},H.kill=function(s1,r1){H.disable(s1,r1),U&&!r1&&U.kill(),n&&delete Vs[n];var t1=J1.indexOf(H);t1>=0&&J1.splice(t1,1),t1===K2&&pt>0&&K2--,t1=0,J1.forEach(function(z1){return z1.scroller===H.scroller&&(t1=1)}),t1||J2||w5||(H.scroll.rec=0),s&&(s.scrollTrigger=null,s1&&s.revert({kill:!1}),r1||s.kill()),p0&&[p0,r0,K,a0].forEach(function(z1){return z1.parentNode&&z1.parentNode.removeChild(z1)}),C8===H&&(C8=0),p&&(E1&&(E1.uncache=1),t1=0,J1.forEach(function(z1){return z1.pin===p&&t1++}),t1||(E1.spacer=0)),a.onKill&&a.onKill(H)},J1.push(H),H.enable(!1,!1),n1&&n1(H),s&&s.add&&!l0){var Q=H.update;H.update=function(){H.update=Q,j1.cache++,k1||F1||H.refresh()},S1.delayedCall(.01,H.update),l0=.01,k1=F1=0}else H.refresh();p&&Up()},c.register=function(a){return O6||(S1=a||Dn(),Rn()&&window.document&&c.enable(),O6=d8),O6},c.defaults=function(a){if(a)for(var s in a)rt[s]=a[s];return rt},c.disable=function(a,s){d8=0,J1.forEach(function(r){return r[s?"kill":"disable"](a)}),M2($1,"wheel",N6),M2(w0,"scroll",N6),clearInterval(et),M2(w0,"touchcancel",m4),M2(x0,"touchstart",m4),ct(M2,w0,"pointerdown,touchstart,mousedown",zn),ct(M2,w0,"pointerup,touchend,mouseup",xn),vt.kill(),st(M2);for(var i=0;i<j1.length;i+=3)it(M2,j1[i],j1[i+1]),it(M2,j1[i],j1[i+2])},c.enable=function(){if($1=window,w0=document,C3=w0.documentElement,x0=w0.body,S1){if(y8=S1.utils.toArray,z8=S1.utils.clamp,Es=S1.core.context||m4,ws=S1.core.suppressOverwrites||m4,Ds=$1.history.scrollRestoration||"auto",ks=$1.pageYOffset||0,S1.core.globals("ScrollTrigger",c),x0){d8=1,G6=document.createElement("div"),G6.style.height="100vh",G6.style.position="absolute",Wn(),Dp(),K0.register(S1),c.isTouch=K0.isTouch,b5=K0.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Hs=K0.isTouch===1,b2($1,"wheel",N6),Rs=[$1,w0,C3,x0],S1.matchMedia?(c.matchMedia=function(h){var m=S1.matchMedia(),u;for(u in h)m.add(u,h[u]);return m},S1.addEventListener("matchMediaInit",function(){Gn(),Os()}),S1.addEventListener("matchMediaRevert",function(){return Un()}),S1.addEventListener("matchMedia",function(){Q5(0,1),i6("matchMedia")}),S1.matchMedia().add("(orientation: portrait)",function(){return As(),As})):console.warn("Requires GSAP 3.11.0 or later"),As(),b2(w0,"scroll",N6);var a=x0.hasAttribute("style"),s=x0.style,i=s.borderTopStyle,r=S1.core.Animation.prototype,l,n;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),s.borderTopStyle="solid",l=B4(x0),c2.m=Math.round(l.top+c2.sc())||0,R2.m=Math.round(l.left+R2.sc())||0,i?s.borderTopStyle=i:s.removeProperty("border-top-style"),a||(x0.setAttribute("style",""),x0.removeAttribute("style")),et=setInterval(wn,250),S1.delayedCall(.5,function(){return at=0}),b2(w0,"touchcancel",m4),b2(x0,"touchstart",m4),ct(b2,w0,"pointerdown,touchstart,mousedown",zn),ct(b2,w0,"pointerup,touchend,mouseup",xn),Ls=S1.utils.checkPrefix("transform"),dt.push(Ls),O6=P2(),vt=S1.delayedCall(.2,Q5).pause(),U6=[w0,"visibilitychange",function(){var h=$1.innerWidth,m=$1.innerHeight;w0.hidden?(dn=h,gn=m):(dn!==h||gn!==m)&&f8()},w0,"DOMContentLoaded",Q5,$1,"load",Q5,$1,"resize",f8],st(b2),J1.forEach(function(h){return h.enable(0,1)}),n=0;n<j1.length;n+=3)it(M2,j1[n],j1[n+1]),it(M2,j1[n],j1[n+2])}else if(w0){var o=function h(){c.enable(),w0.removeEventListener("DOMContentLoaded",h)};w0.addEventListener("DOMContentLoaded",o)}}},c.config=function(a){"limitCallbacks"in a&&(Cs=!!a.limitCallbacks);var s=a.syncInterval;s&&clearInterval(et)||(et=s)&&setInterval(wn,s),"ignoreMobileResize"in a&&(Hs=c.isTouch===1&&a.ignoreMobileResize),"autoRefreshEvents"in a&&(st(M2)||st(b2,a.autoRefreshEvents||"none"),Vn=(a.autoRefreshEvents+"").indexOf("resize")===-1)},c.scrollerProxy=function(a,s){var i=j2(a),r=j1.indexOf(i),l=s6(i);~r&&j1.splice(r,l?6:2),s&&(l?K3.unshift($1,s,x0,s,C3,s):K3.unshift(i,s))},c.clearMatchMedia=function(a){J1.forEach(function(s){return s._ctx&&s._ctx.query===a&&s._ctx.kill(!0,!0)})},c.isInViewport=function(a,s,i){var r=(w3(a)?j2(a):a).getBoundingClientRect(),l=r[i?t6:e6]*s||0;return i?r.right-l>0&&r.left+l<$1.innerWidth:r.bottom-l>0&&r.top+l<$1.innerHeight},c.positionInViewport=function(a,s,i){w3(a)&&(a=j2(a));var r=a.getBoundingClientRect(),l=r[i?t6:e6],n=s==null?l/2:s in zt?zt[s]*l:~s.indexOf("%")?parseFloat(s)*l/100:parseFloat(s)||0;return i?(r.left+n)/$1.innerWidth:(r.top+n)/$1.innerHeight},c.killAll=function(a){if(J1.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),a!==!0){var s=c6.killAll||[];c6={},s.forEach(function(i){return i()})}},c})();Q1.version="3.15.1";Q1.saveStyles=function(c){return c?y8(c).forEach(function(t){if(t&&t.style){var e=b3.indexOf(t);e>=0&&b3.splice(e,5),b3.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),S1.core.getCache(t),Es())}}):b3};Q1.revert=function(c,t){return Os(!c,t)};Q1.create=function(c,t){return new Q1(c,t)};Q1.refresh=function(c){return c?f8(!0):(O6||Q1.register())&&Q5(!0)};Q1.update=function(c){return++j1.cache&&I4(c===!0?2:0)};Q1.clearScrollMemory=qn;Q1.maxScroll=function(c,t){return p4(c,t?R2:c2)};Q1.getScrollFunc=function(c,t){return P4(j2(c),t?R2:c2)};Q1.getById=function(c){return Vs[c]};Q1.getAll=function(){return J1.filter(function(c){return c.vars.id!=="ScrollSmoother"})};Q1.isScrolling=function(){return!!Z3};Q1.snapDirectional=Ns;Q1.addEventListener=function(c,t){var e=c6[c]||(c6[c]=[]);~e.indexOf(t)||e.push(t)};Q1.removeEventListener=function(c,t){var e=c6[c],a=e&&e.indexOf(t);a>=0&&e.splice(a,1)};Q1.batch=function(c,t){var e=[],a={},s=t.interval||.016,i=t.batchMax||1e9,r=function(o,h){var m=[],u=[],p=S1.delayedCall(s,function(){h(m,u),m=[],u=[]}).pause();return function(g){m.length||p.restart(!0),m.push(g.trigger),u.push(g),i<=m.length&&p.progress(1)}},l;for(l in t)a[l]=l.substr(0,2)==="on"&&Z2(t[l])&&l!=="onRefreshInit"?r(l,t[l]):t[l];return Z2(i)&&(i=i(),b2(Q1,"refresh",function(){return i=t.batchMax()})),y8(c).forEach(function(n){var o={};for(l in a)o[l]=a[l];o.trigger=n,e.push(Q1.create(o))}),e};var Ln=function(t,e,a,s){return e>s?t(s):e<0&&t(0),a>s?(s-e)/(a-e):a<0?e/(e-a):1},Ss=function c(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(K0.isTouch?" pinch-zoom":""):"none",t===C3&&c(x0,e)},ht={auto:1,scroll:1},jp=function(t){var e=t.event,a=t.target,s=t.axis,i=(e.changedTouches?e.changedTouches[0]:e).target,r=i._gsap||S1.core.getCache(i),l=P2(),n;if(!r._isScrollT||l-r._isScrollT>2e3){for(;i&&i!==x0&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(ht[(n=P3(i)).overflowY]||ht[n.overflowX]));)i=i.parentNode;r._isScroll=i&&i!==a&&!s6(i)&&(ht[(n=P3(i)).overflowY]||ht[n.overflowX]),r._isScrollT=l}(r._isScroll||s==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},jn=function(t,e,a,s){return K0.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:s=s&&jp,onPress:s,onDrag:s,onScroll:s,onEnable:function(){return a&&b2(w0,K0.eventTypes[0],En,!1,!0)},onDisable:function(){return M2(w0,K0.eventTypes[0],En,!0)}})},Yp=/(input|label|select|textarea)/i,Hn,En=function(t){var e=Yp.test(t.target.tagName);(e||Hn)&&(t._gsapAllow=!0,Hn=e)},Kp=function(t){$5(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,a=e.normalizeScrollX,s=e.momentum,i=e.allowNestedScroll,r=e.onRelease,l,n,o=j2(t.target)||C3,h=S1.core.globals().ScrollSmoother,m=h&&h.get(),u=b5&&(t.content&&j2(t.content)||m&&t.content!==!1&&!m.smooth()&&m.content()),p=P4(o,c2),g=P4(o,R2),z=1,d=(K0.isTouch&&$1.visualViewport?$1.visualViewport.scale*$1.visualViewport.width:$1.outerWidth)/$1.innerWidth,f=0,x=Z2(s)?function(){return s(l)}:function(){return s||2.8},_,M,A=jn(o,t.type,!0,i),b=function(){return M=!1},v=m4,w=m4,E=function(){n=p4(o,c2),w=z8(b5?1:0,n),a&&(v=z8(0,p4(o,R2))),_=a6},S=function(){u._gsap.y=g8(parseFloat(u._gsap.y)+p.offset)+"px",u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(u._gsap.y)+", 0, 1)",p.offset=p.cacheID=0},R=function(){if(M){requestAnimationFrame(b);var Y=g8(l.deltaY/2),G=w(p.v-Y);if(u&&G!==p.v+p.offset){p.offset=G-p.v;var H=g8((parseFloat(u&&u._gsap.y)||0)-p.offset);u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+H+", 0, 1)",u._gsap.y=H+"px",p.cacheID=j1.cache,I4()}return!0}p.offset&&S(),M=!0},k,V,D,B,q=function(){E(),k.isActive()&&k.vars.scrollY>n&&(p()>n?k.progress(1)&&p(n):k.resetTo("scrollY",n))};return u&&S1.set(u,{y:"+=0"}),t.ignoreCheck=function(P){return b5&&P.type==="touchmove"&&R(P)||z>1.05&&P.type!=="touchstart"||l.isGesturing||P.touches&&P.touches.length>1},t.onPress=function(){M=!1;var P=z;z=g8(($1.visualViewport&&$1.visualViewport.scale||1)/d),k.pause(),P!==z&&Ss(o,z>1.01?!0:a?!1:"x"),V=g(),D=p(),E(),_=a6},t.onRelease=t.onGestureStart=function(P,Y){if(p.offset&&S(),!Y)B.restart(!0);else{j1.cache++;var G=x(),H,l1;a&&(H=g(),l1=H+G*.05*-P.velocityX/.227,G*=Ln(g,H,l1,p4(o,R2)),k.vars.scrollX=v(l1)),H=p(),l1=H+G*.05*-P.velocityY/.227,G*=Ln(p,H,l1,p4(o,c2)),k.vars.scrollY=w(l1),k.invalidate().duration(G).play(.01),(b5&&k.vars.scrollY>=n||H>=n-1)&&S1.to({},{onUpdate:q,duration:G})}r&&r(P)},t.onWheel=function(){k._ts&&k.pause(),P2()-f>1e3&&(_=0,f=P2())},t.onChange=function(P,Y,G,H,l1){if(a6!==_&&E(),Y&&a&&g(v(H[2]===Y?V+(P.startX-P.x):g()+Y-H[1])),G){p.offset&&S();var f1=l1[2]===G,P1=f1?D+P.startY-P.y:p()+G-l1[1],j=w(P1);f1&&P1!==j&&(D+=j-P1),p(j)}(G||Y)&&I4()},t.onEnable=function(){Ss(o,a?!1:"x"),Q1.addEventListener("refresh",q),b2($1,"resize",q),p.smooth&&(p.target.style.scrollBehavior="auto",p.smooth=g.smooth=!1),A.enable()},t.onDisable=function(){Ss(o,!0),M2($1,"resize",q),Q1.removeEventListener("refresh",q),A.kill()},t.lockAxis=t.lockAxis!==!1,l=new K0(t),l.iOS=b5,b5&&!p()&&p(1),b5&&S1.ticker.add(m4),B=l._dc,k=S1.to(l,{ease:"power4",paused:!0,inherit:!1,scrollX:a?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Xn(p,p(),function(){return k.pause()})},onUpdate:I4,onComplete:B.vars.onComplete}),l};Q1.sort=function(c){if(Z2(c))return J1.sort(c);var t=$1.pageYOffset||0;return Q1.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+$1.innerHeight}),J1.sort(c||function(e,a){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((a.vars.containerAnimation?1e6:a._sortY)+(a.vars.refreshPriority||0)*-1e6)})};Q1.observe=function(c){return new K0(c)};Q1.normalizeScroll=function(c){if(typeof c>"u")return Y2;if(c===!0&&Y2)return Y2.enable();if(c===!1){Y2&&Y2.kill(),Y2=c;return}var t=c instanceof K0?c:Kp(c);return Y2&&Y2.target===t.target&&Y2.kill(),s6(t.target)&&(Y2=t),t};Q1.core={_getVelocityProp:tt,_inputObserver:jn,_scrollers:j1,_proxies:K3,bridge:{ss:function(){Z3||i6("scrollStart"),Z3=P2()},ref:function(){return D2}}};Dn()&&S1.registerPlugin(Q1);var Bo=0,Sc=1,Io=2;var l9=1,No=2,L7=3,w4=0,e3=1,m3=2,x6=0,H7=1,n9=2,Lc=3,Hc=4,Oo=5;var M6=100,Uo=101,Go=102,qo=103,Wo=104,Xo=200,jo=201,Yo=202,Ko=203,Ec=204,Tc=205,Jo=206,$o=207,Qo=208,th=209,eh=210,ah=211,sh=212,ch=213,ih=214,$t=0,Qt=1,te=2,n7=3,ee=4,ae=5,se=6,ce=7,Vc=0,rh=1,lh=2,C4=0,kc=1,Fc=2,Rc=3,Dc=4,Pc=5,Zc=6,Bc=7,gc="attached",nh="detached",Ic=300,a5=301,T5=302,o9=303,h9=304,L5=1e3,I3=1001,o7=1002,T0=1003,E7=1004;var u9=1005;var g2=1006,we=1007;var y4=1008;var p3=1009,Nc=1010,Oc=1011,T7=1012,Ce=1013,a4=1014,a3=1015,s4=1016,ye=1017,Ae=1018,b6=1020,Uc=35902,Gc=35899,qc=1021,Wc=1022,U3=1023,f4=1026,A4=1027,_e=1028,Se=1029,V5=1030,Le=1031;var He=1033,m9=33776,p9=33777,d9=33778,g9=33779,Ee=35840,Te=35841,Ve=35842,ke=35843,Fe=36196,Re=37492,De=37496,Pe=37488,Ze=37489,v9=37490,Be=37491,Ie=37808,Ne=37809,Oe=37810,Ue=37811,Ge=37812,qe=37813,We=37814,Xe=37815,je=37816,Ye=37817,Ke=37818,Je=37819,$e=37820,Qe=37821,ta=36492,ea=36494,aa=36495,sa=36283,ca=36284,f9=36285,ia=36286;var u6=2300,m6=2301,Kt=2302,vc=2303,fc=2400,zc=2401,xc=2402,oh=2500;var Xc=0,z9=1,V7=2,hh=3200;var ra=0,uh=1,s5="",p2="srgb",Q2="srgb-linear",Z8="linear",M0="srgb";var Jt=7680;var mh=519,ph=512,dh=513,gh=514,jc=515,vh=516,fh=517,Yc=518,Kc=519,Jc=35044;var $c="300 es",N3=2e3,h7=2001;function Jp(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}var $p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($p.Float16Array=Float16Array);function Qp(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function u7(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}function zh(){let c=u7("canvas");return c.style.display="block",c}var Yn={},m7=null;function B8(...c){let t="THREE."+c.shift();m7?m7("log",t,...c):console.log(t,...c)}function xh(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function R1(...c){c=xh(c);let t="THREE."+c.shift();if(m7)m7("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}function B1(...c){c=xh(c);let t="THREE."+c.shift();if(m7)m7("error",t,...c);else{let e=c[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...c)}}function O3(...c){let t=c.join(" ");t in Yn||(Yn[t]=!0,R1(...c))}function Mh(c,t,e){return new Promise(function(a,s){function i(){switch(c.clientWaitSync(t,c.SYNC_FLUSH_COMMANDS_BIT,0)){case c.WAIT_FAILED:s();break;case c.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:a()}}setTimeout(i,e)})}var bh={[$t]:$t,[te]:se,[ee]:ee,[n7]:ae,[Qt]:Qt,[se]:te,[ce]:ce,[ae]:n7},z4=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(e)===-1&&a[t].push(e)}hasEventListener(t,e){let a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(e)!==-1}removeEventListener(t,e){let a=this._listeners;if(a===void 0)return;let s=a[t];if(s!==void 0){let i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let a=e[t.type];if(a!==void 0){t.target=this;let s=a.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,t);t.target=null}}},B2=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kn=1234567,D8=Math.PI/180,p6=180/Math.PI;function _4(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(B2[c&255]+B2[c>>8&255]+B2[c>>16&255]+B2[c>>24&255]+"-"+B2[t&255]+B2[t>>8&255]+"-"+B2[t>>16&15|64]+B2[t>>24&255]+"-"+B2[e&63|128]+B2[e>>8&255]+"-"+B2[e>>16&255]+B2[e>>24&255]+B2[a&255]+B2[a>>8&255]+B2[a>>16&255]+B2[a>>24&255]).toLowerCase()}function c0(c,t,e){return Math.max(t,Math.min(e,c))}function Qc(c,t){return(c%t+t)%t}function td(c,t,e,a,s){return a+(c-t)*(s-a)/(e-t)}function ed(c,t,e){return c!==t?(e-c)/(t-c):0}function P8(c,t,e){return(1-e)*c+e*t}function ad(c,t,e,a){return P8(c,t,1-Math.exp(-e*a))}function sd(c,t=1){return t-Math.abs(Qc(c,t*2)-t)}function cd(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*(3-2*c))}function id(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*c*(c*(c*6-15)+10))}function rd(c,t){return c+Math.floor(Math.random()*(t-c+1))}function ld(c,t){return c+Math.random()*(t-c)}function nd(c){return c*(.5-Math.random())}function od(c){c!==void 0&&(Kn=c);let t=Kn+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hd(c){return c*D8}function ud(c){return c*p6}function md(c){return c>0&&Number.isInteger(c)&&2**Math.round(Math.log2(c))===c}function pd(c){return Math.pow(2,Math.ceil(Math.log2(c)))}function x9(c){return Math.pow(2,Math.floor(Math.log2(c)))}function dd(c,t,e,a,s){let i=Math.cos,r=Math.sin,l=i(e/2),n=r(e/2),o=i((t+a)/2),h=r((t+a)/2),m=i((t-a)/2),u=r((t-a)/2),p=i((a-t)/2),g=r((a-t)/2);switch(s){case"XYX":c.set(l*h,n*m,n*u,l*o);break;case"YZY":c.set(n*u,l*h,n*m,l*o);break;case"ZXZ":c.set(n*m,n*u,l*h,l*o);break;case"XZX":c.set(l*h,n*g,n*p,l*o);break;case"YXY":c.set(n*p,l*h,n*g,l*o);break;case"ZYZ":c.set(n*g,n*p,l*h,l*o);break;default:R1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function la(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ti(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=la(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/e,-1)}function ei(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=la(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*e)}var na={DEG2RAD:D8,RAD2DEG:p6,generateUUID:_4,clamp:c0,euclideanModulo:Qc,mapLinear:td,inverseLerp:ed,lerp:P8,damp:ad,pingpong:sd,smoothstep:cd,smootherstep:id,randInt:rd,randFloat:ld,randFloatSpread:nd,seededRandom:od,degToRad:hd,radToDeg:ud,isPowerOfTwo:md,ceilPowerOfTwo:pd,floorPowerOfTwo:x9,setQuaternionFromProperEuler:dd,normalize:ei,denormalize:ti},W1=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,a=this.y,s=t.elements;return this.x=s[0]*e+s[3]*a+s[6],this.y=s[1]*e+s[4]*a+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=c0(this.x,t.x,e.x),this.y=c0(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=c0(this.x,t,e),this.y=c0(this.y,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(c0(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos(c0(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y;return e*e+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let a=Math.cos(e),s=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*a-r*s+t.x,this.y=i*s+r*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},S3=class{constructor(t=0,e=0,a=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=a,this._w=s}static slerpFlat(t,e,a,s,i,r,l){let n=a[s+0],o=a[s+1],h=a[s+2],m=a[s+3],u=i[r+0],p=i[r+1],g=i[r+2],z=i[r+3];if(m!==z||n!==u||o!==p||h!==g){let d=n*u+o*p+h*g+m*z;d<0&&(u=-u,p=-p,g=-g,z=-z,d=-d);let f=1-l;if(d<.9995){let x=Math.acos(d),_=Math.sin(x);f=Math.sin(f*x)/_,l=Math.sin(l*x)/_,n=n*f+u*l,o=o*f+p*l,h=h*f+g*l,m=m*f+z*l}else{n=n*f+u*l,o=o*f+p*l,h=h*f+g*l,m=m*f+z*l;let x=1/Math.sqrt(n*n+o*o+h*h+m*m);n*=x,o*=x,h*=x,m*=x}}t[e]=n,t[e+1]=o,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,a,s,i,r){let l=a[s],n=a[s+1],o=a[s+2],h=a[s+3],m=i[r],u=i[r+1],p=i[r+2],g=i[r+3];return t[e]=l*g+h*m+n*p-o*u,t[e+1]=n*g+h*u+o*m-l*p,t[e+2]=o*g+h*p+l*u-n*m,t[e+3]=h*g-l*m-n*u-o*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,a,s){return this._x=t,this._y=e,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let a=t._x,s=t._y,i=t._z,r=t._order,l=Math.cos,n=Math.sin,o=l(a/2),h=l(s/2),m=l(i/2),u=n(a/2),p=n(s/2),g=n(i/2);switch(r){case"XYZ":this._x=u*h*m+o*p*g,this._y=o*p*m-u*h*g,this._z=o*h*g+u*p*m,this._w=o*h*m-u*p*g;break;case"YXZ":this._x=u*h*m+o*p*g,this._y=o*p*m-u*h*g,this._z=o*h*g-u*p*m,this._w=o*h*m+u*p*g;break;case"ZXY":this._x=u*h*m-o*p*g,this._y=o*p*m+u*h*g,this._z=o*h*g+u*p*m,this._w=o*h*m-u*p*g;break;case"ZYX":this._x=u*h*m-o*p*g,this._y=o*p*m+u*h*g,this._z=o*h*g-u*p*m,this._w=o*h*m+u*p*g;break;case"YZX":this._x=u*h*m+o*p*g,this._y=o*p*m+u*h*g,this._z=o*h*g-u*p*m,this._w=o*h*m-u*p*g;break;case"XZY":this._x=u*h*m-o*p*g,this._y=o*p*m-u*h*g,this._z=o*h*g+u*p*m,this._w=o*h*m+u*p*g;break;default:R1("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let a=e/2,s=Math.sin(a);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,a=e[0],s=e[4],i=e[8],r=e[1],l=e[5],n=e[9],o=e[2],h=e[6],m=e[10],u=a+l+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-n)*p,this._y=(i-o)*p,this._z=(r-s)*p}else if(a>l&&a>m){let p=2*Math.sqrt(1+a-l-m);this._w=(h-n)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(i+o)/p}else if(l>m){let p=2*Math.sqrt(1+l-a-m);this._w=(i-o)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(n+h)/p}else{let p=2*Math.sqrt(1+m-a-l);this._w=(r-s)/p,this._x=(i+o)/p,this._y=(n+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let a=t.dot(e)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(c0(this.dot(t),-1,1)))}rotateTowards(t,e){let a=this.angleTo(t);if(a===0)return this;let s=Math.min(1,e/a);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let a=t._x,s=t._y,i=t._z,r=t._w,l=e._x,n=e._y,o=e._z,h=e._w;return this._x=a*h+r*l+s*o-i*n,this._y=s*h+r*n+i*l-a*o,this._z=i*h+r*o+a*n-s*l,this._w=r*h-a*l-s*n-i*o,this._onChangeCallback(),this}slerp(t,e){let a=t._x,s=t._y,i=t._z,r=t._w,l=this.dot(t);l<0&&(a=-a,s=-s,i=-i,r=-r,l=-l);let n=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);n=Math.sin(n*o)/h,e=Math.sin(e*o)/h,this._x=this._x*n+a*e,this._y=this._y*n+s*e,this._z=this._z*n+i*e,this._w=this._w*n+r*e,this._onChangeCallback()}else this._x=this._x*n+a*e,this._y=this._y*n+s*e,this._z=this._z*n+i*e,this._w=this._w*n+r*e,this.normalize();return this}slerpQuaternions(t,e,a){return this.copy(t).slerp(e,a)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),i=Math.sqrt(a);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,a=0){this.x=t,this.y=e,this.z=a}set(t,e,a){return a===void 0&&(a=this.z),this.x=t,this.y=e,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jn.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jn.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,a=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*a+i[6]*s,this.y=i[1]*e+i[4]*a+i[7]*s,this.z=i[2]*e+i[5]*a+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,a=this.y,s=this.z,i=t.elements,r=1/(i[3]*e+i[7]*a+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*a+i[8]*s+i[12])*r,this.y=(i[1]*e+i[5]*a+i[9]*s+i[13])*r,this.z=(i[2]*e+i[6]*a+i[10]*s+i[14])*r,this}applyQuaternion(t){let e=this.x,a=this.y,s=this.z,i=t.x,r=t.y,l=t.z,n=t.w,o=2*(r*s-l*a),h=2*(l*e-i*s),m=2*(i*a-r*e);return this.x=e+n*o+r*m-l*h,this.y=a+n*h+l*o-i*m,this.z=s+n*m+i*h-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,a=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*a+i[8]*s,this.y=i[1]*e+i[5]*a+i[9]*s,this.z=i[2]*e+i[6]*a+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=c0(this.x,t.x,e.x),this.y=c0(this.y,t.y,e.y),this.z=c0(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=c0(this.x,t,e),this.y=c0(this.y,t,e),this.z=c0(this.z,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(c0(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let a=t.x,s=t.y,i=t.z,r=e.x,l=e.y,n=e.z;return this.x=s*n-i*l,this.y=i*r-a*n,this.z=a*l-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let a=t.dot(this)/e;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return Us.copy(this).projectOnVector(t),this.sub(Us)}reflect(t){return this.sub(Us.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos(c0(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y,s=this.z-t.z;return e*e+a*a+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,a){let s=Math.sin(e)*t;return this.x=s*Math.sin(a),this.y=Math.cos(e)*t,this.z=s*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,a){return this.x=t*Math.sin(e),this.y=a,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=a,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,a=Math.sqrt(1-e*e);return this.x=a*Math.cos(t),this.y=e,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Us=new O,Jn=new S3,G1=class{static{this.prototype.isMatrix3=!0}constructor(t,e,a,s,i,r,l,n,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,a,s,i,r,l,n,o)}set(t,e,a,s,i,r,l,n,o){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=i,h[5]=n,h[6]=a,h[7]=r,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],this}extractBasis(t,e,a){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,s=e.elements,i=this.elements,r=a[0],l=a[3],n=a[6],o=a[1],h=a[4],m=a[7],u=a[2],p=a[5],g=a[8],z=s[0],d=s[3],f=s[6],x=s[1],_=s[4],M=s[7],A=s[2],b=s[5],v=s[8];return i[0]=r*z+l*x+n*A,i[3]=r*d+l*_+n*b,i[6]=r*f+l*M+n*v,i[1]=o*z+h*x+m*A,i[4]=o*d+h*_+m*b,i[7]=o*f+h*M+m*v,i[2]=u*z+p*x+g*A,i[5]=u*d+p*_+g*b,i[8]=u*f+p*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],r=t[4],l=t[5],n=t[6],o=t[7],h=t[8];return e*r*h-e*l*o-a*i*h+a*l*n+s*i*o-s*r*n}invert(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],r=t[4],l=t[5],n=t[6],o=t[7],h=t[8],m=h*r-l*o,u=l*n-h*i,p=o*i-r*n,g=e*m+a*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let z=1/g;return t[0]=m*z,t[1]=(s*o-h*a)*z,t[2]=(l*a-s*r)*z,t[3]=u*z,t[4]=(h*e-s*n)*z,t[5]=(s*i-l*e)*z,t[6]=p*z,t[7]=(a*n-o*e)*z,t[8]=(r*e-a*i)*z,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,a,s,i,r,l){let n=Math.cos(i),o=Math.sin(i);return this.set(a*n,a*o,-a*(n*r+o*l)+r+t,-s*o,s*n,-s*(-o*r+n*l)+l+e,0,0,1),this}scale(t,e){return O3("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gs.makeScale(t,e)),this}rotate(t){return O3("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gs.makeRotation(-t)),this}translate(t,e){return O3("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,a,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,a=t.elements;for(let s=0;s<9;s++)if(e[s]!==a[s])return!1;return!0}fromArray(t,e=0){for(let a=0;a<9;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gs=new G1,$n=new G1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qn=new G1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){let c={enabled:!0,workingColorSpace:Q2,spaces:{},convert:function(s,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===M0&&(s.r=X4(s.r),s.g=X4(s.g),s.b=X4(s.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===M0&&(s.r=l7(s.r),s.g=l7(s.g),s.b=l7(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===s5?Z8:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],a=[.3127,.329];return c.define({[Q2]:{primaries:t,whitePoint:a,transfer:Z8,toXYZ:$n,fromXYZ:Qn,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:p2},outputColorSpaceConfig:{drawingBufferColorSpace:p2}},[p2]:{primaries:t,whitePoint:a,transfer:M0,toXYZ:$n,fromXYZ:Qn,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:p2}}}),c}var t0=gd();function X4(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function l7(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var X6,ie=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{X6===void 0&&(X6=u7("canvas")),X6.width=t.width,X6.height=t.height;let s=X6.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),a=X6}return a.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=u7("canvas");e.width=t.width,e.height=t.height;let a=e.getContext("2d");a.drawImage(t,0,0,t.width,t.height);let s=a.getImageData(0,0,t.width,t.height),i=s.data;for(let r=0;r<i.length;r++)i[r]=X4(i[r]/255)*255;return a.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let a=0;a<e.length;a++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[a]=Math.floor(X4(e[a]/255)*255):e[a]=X4(e[a]);return{data:e,width:t.width,height:t.height}}else return R1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vd=0,p7=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=_4(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?i.push(qs(s[r].image)):i.push(qs(s[r]))}else i=qs(s);a.url=i}return e||(t.images[this.uuid]=a),a}};function qs(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?ie.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(R1("Texture: Unable to serialize Texture."),{})}var fd=0,Ws=new O,C2=class c extends z4{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,a=I3,s=I3,i=g2,r=y4,l=U3,n=p3,o=c.DEFAULT_ANISOTROPY,h=s5){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=_4(),this.name="",this.source=new p7(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=i,this.minFilter=r,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=n,this.offset=new W1(0,0),this.repeat=new W1(1,1),this.center=new W1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G1,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ws).x}get height(){return this.source.getSize(Ws).y}get depth(){return this.source.getSize(Ws).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let a=t[e];if(a===void 0){R1(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){R1(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&a&&s.isVector2&&a.isVector2||s&&a&&s.isVector3&&a.isVector3||s&&a&&s.isMatrix3&&a.isMatrix3?s.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),e||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case L5:t.x=t.x-Math.floor(t.x);break;case I3:t.x=t.x<0?0:1;break;case o7:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case L5:t.y=t.y-Math.floor(t.y);break;case I3:t.y=t.y<0?0:1;break;case o7:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};C2.DEFAULT_IMAGE=null;C2.DEFAULT_MAPPING=Ic;C2.DEFAULT_ANISOTROPY=1;var m0=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,a=0,s=1){this.x=t,this.y=e,this.z=a,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,a,s){return this.x=t,this.y=e,this.z=a,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,a=this.y,s=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*a+r[8]*s+r[12]*i,this.y=r[1]*e+r[5]*a+r[9]*s+r[13]*i,this.z=r[2]*e+r[6]*a+r[10]*s+r[14]*i,this.w=r[3]*e+r[7]*a+r[11]*s+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=c0(t.w,-1,1);this.w=2*Math.acos(e);let a=Math.sqrt(1-e*e);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/a,this.y=t.y/a,this.z=t.z/a),this}setAxisAngleFromRotationMatrix(t){let e,a,s,i,n=t.elements,o=n[0],h=n[4],m=n[8],u=n[1],p=n[5],g=n[9],z=n[2],d=n[6],f=n[10];if(Math.abs(h-u)<.01&&Math.abs(m-z)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+z)<.1&&Math.abs(g+d)<.1&&Math.abs(o+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(o+1)/2,M=(p+1)/2,A=(f+1)/2,b=(h+u)/4,v=(m+z)/4,w=(g+d)/4;return _>M&&_>A?_<.01?(a=0,s=.707106781,i=.707106781):(a=Math.sqrt(_),s=b/a,i=v/a):M>A?M<.01?(a=.707106781,s=0,i=.707106781):(s=Math.sqrt(M),a=b/s,i=w/s):A<.01?(a=.707106781,s=.707106781,i=0):(i=Math.sqrt(A),a=v/i,s=w/i),this.set(a,s,i,e),this}let x=Math.sqrt((d-g)*(d-g)+(m-z)*(m-z)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(m-z)/x,this.z=(u-h)/x,this.w=Math.acos((o+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=c0(this.x,t.x,e.x),this.y=c0(this.y,t.y,e.y),this.z=c0(this.z,t.z,e.z),this.w=c0(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=c0(this.x,t,e),this.y=c0(this.y,t,e),this.z=c0(this.z,t,e),this.w=c0(this.w,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(c0(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this.w=t.w+(e.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},re=class extends z4{constructor(t=1,e=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g2,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=a.depth,this.scissor=new m0(0,0,t,e),this.scissorTest=!1,this.viewport=new m0(0,0,t,e),this.textures=[];let s=a.count;for(let i=0;i<s;i++)this.textures[i]=new C2({width:t,height:e,depth:a.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:g2,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,a=1){if(this.width!==t||this.height!==e||this.depth!==a){this.width=t,this.height=e,this.depth=a;for(let i=0,r=this.textures.length;i<r;i++){let l=this.textures[i],n=l.images?l.images[0]:l.image;n.width=t,n.height=e,n.depth=a,l.isData3DTexture!==!0&&(l.isArrayTexture=n.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=a),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,a=t.textures.length;e<a;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new p7(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},L3=class extends re{constructor(t=1,e=1,a={}){super(t,e,a),this.isWebGLRenderTarget=!0}},I8=class extends C2{constructor(t=null,e=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:a,depth:s},this.magFilter=T0,this.minFilter=T0,this.wrapR=I3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var le=class extends C2{constructor(t=null,e=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:a,depth:s},this.magFilter=T0,this.minFilter=T0,this.wrapR=I3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var X1=class c{static{this.prototype.isMatrix4=!0}constructor(t,e,a,s,i,r,l,n,o,h,m,u,p,g,z,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,a,s,i,r,l,n,o,h,m,u,p,g,z,d)}set(t,e,a,s,i,r,l,n,o,h,m,u,p,g,z,d){let f=this.elements;return f[0]=t,f[4]=e,f[8]=a,f[12]=s,f[1]=i,f[5]=r,f[9]=l,f[13]=n,f[2]=o,f[6]=h,f[10]=m,f[14]=u,f[3]=p,f[7]=g,f[11]=z,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],e[9]=a[9],e[10]=a[10],e[11]=a[11],e[12]=a[12],e[13]=a[13],e[14]=a[14],e[15]=a[15],this}copyPosition(t){let e=this.elements,a=t.elements;return e[12]=a[12],e[13]=a[13],e[14]=a[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,a){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,e,a){return this.set(t.x,e.x,a.x,0,t.y,e.y,a.y,0,t.z,e.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,a=t.elements,s=1/j6.setFromMatrixColumn(t,0).length(),i=1/j6.setFromMatrixColumn(t,1).length(),r=1/j6.setFromMatrixColumn(t,2).length();return e[0]=a[0]*s,e[1]=a[1]*s,e[2]=a[2]*s,e[3]=0,e[4]=a[4]*i,e[5]=a[5]*i,e[6]=a[6]*i,e[7]=0,e[8]=a[8]*r,e[9]=a[9]*r,e[10]=a[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,a=t.x,s=t.y,i=t.z,r=Math.cos(a),l=Math.sin(a),n=Math.cos(s),o=Math.sin(s),h=Math.cos(i),m=Math.sin(i);if(t.order==="XYZ"){let u=r*h,p=r*m,g=l*h,z=l*m;e[0]=n*h,e[4]=-n*m,e[8]=o,e[1]=p+g*o,e[5]=u-z*o,e[9]=-l*n,e[2]=z-u*o,e[6]=g+p*o,e[10]=r*n}else if(t.order==="YXZ"){let u=n*h,p=n*m,g=o*h,z=o*m;e[0]=u+z*l,e[4]=g*l-p,e[8]=r*o,e[1]=r*m,e[5]=r*h,e[9]=-l,e[2]=p*l-g,e[6]=z+u*l,e[10]=r*n}else if(t.order==="ZXY"){let u=n*h,p=n*m,g=o*h,z=o*m;e[0]=u-z*l,e[4]=-r*m,e[8]=g+p*l,e[1]=p+g*l,e[5]=r*h,e[9]=z-u*l,e[2]=-r*o,e[6]=l,e[10]=r*n}else if(t.order==="ZYX"){let u=r*h,p=r*m,g=l*h,z=l*m;e[0]=n*h,e[4]=g*o-p,e[8]=u*o+z,e[1]=n*m,e[5]=z*o+u,e[9]=p*o-g,e[2]=-o,e[6]=l*n,e[10]=r*n}else if(t.order==="YZX"){let u=r*n,p=r*o,g=l*n,z=l*o;e[0]=n*h,e[4]=z-u*m,e[8]=g*m+p,e[1]=m,e[5]=r*h,e[9]=-l*h,e[2]=-o*h,e[6]=p*m+g,e[10]=u-z*m}else if(t.order==="XZY"){let u=r*n,p=r*o,g=l*n,z=l*o;e[0]=n*h,e[4]=-m,e[8]=o*h,e[1]=u*m+z,e[5]=r*h,e[9]=p*m-g,e[2]=g*m-p,e[6]=l*h,e[10]=z*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,xd)}lookAt(t,e,a){let s=this.elements;return y3.subVectors(t,e),y3.lengthSq()===0&&(y3.z=1),y3.normalize(),C5.crossVectors(a,y3),C5.lengthSq()===0&&(Math.abs(a.z)===1?y3.x+=1e-4:y3.z+=1e-4,y3.normalize(),C5.crossVectors(a,y3)),C5.normalize(),Mt.crossVectors(y3,C5),s[0]=C5.x,s[4]=Mt.x,s[8]=y3.x,s[1]=C5.y,s[5]=Mt.y,s[9]=y3.y,s[2]=C5.z,s[6]=Mt.z,s[10]=y3.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,s=e.elements,i=this.elements,r=a[0],l=a[4],n=a[8],o=a[12],h=a[1],m=a[5],u=a[9],p=a[13],g=a[2],z=a[6],d=a[10],f=a[14],x=a[3],_=a[7],M=a[11],A=a[15],b=s[0],v=s[4],w=s[8],E=s[12],S=s[1],R=s[5],k=s[9],V=s[13],D=s[2],B=s[6],q=s[10],P=s[14],Y=s[3],G=s[7],H=s[11],l1=s[15];return i[0]=r*b+l*S+n*D+o*Y,i[4]=r*v+l*R+n*B+o*G,i[8]=r*w+l*k+n*q+o*H,i[12]=r*E+l*V+n*P+o*l1,i[1]=h*b+m*S+u*D+p*Y,i[5]=h*v+m*R+u*B+p*G,i[9]=h*w+m*k+u*q+p*H,i[13]=h*E+m*V+u*P+p*l1,i[2]=g*b+z*S+d*D+f*Y,i[6]=g*v+z*R+d*B+f*G,i[10]=g*w+z*k+d*q+f*H,i[14]=g*E+z*V+d*P+f*l1,i[3]=x*b+_*S+M*D+A*Y,i[7]=x*v+_*R+M*B+A*G,i[11]=x*w+_*k+M*q+A*H,i[15]=x*E+_*V+M*P+A*l1,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[4],s=t[8],i=t[12],r=t[1],l=t[5],n=t[9],o=t[13],h=t[2],m=t[6],u=t[10],p=t[14],g=t[3],z=t[7],d=t[11],f=t[15],x=n*p-o*u,_=l*p-o*m,M=l*u-n*m,A=r*p-o*h,b=r*u-n*h,v=r*m-l*h;return e*(z*x-d*_+f*M)-a*(g*x-d*A+f*b)+s*(g*_-z*A+f*v)-i*(g*M-z*b+d*v)}determinantAffine(){let t=this.elements,e=t[0],a=t[4],s=t[8],i=t[1],r=t[5],l=t[9],n=t[2],o=t[6],h=t[10];return e*(r*h-l*o)-a*(i*h-l*n)+s*(i*o-r*n)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,a){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=a),this}invert(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],r=t[4],l=t[5],n=t[6],o=t[7],h=t[8],m=t[9],u=t[10],p=t[11],g=t[12],z=t[13],d=t[14],f=t[15],x=e*l-a*r,_=e*n-s*r,M=e*o-i*r,A=a*n-s*l,b=a*o-i*l,v=s*o-i*n,w=h*z-m*g,E=h*d-u*g,S=h*f-p*g,R=m*d-u*z,k=m*f-p*z,V=u*f-p*d,D=x*V-_*k+M*R+A*S-b*E+v*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=(l*V-n*k+o*R)*B,t[1]=(s*k-a*V-i*R)*B,t[2]=(z*v-d*b+f*A)*B,t[3]=(u*b-m*v-p*A)*B,t[4]=(n*S-r*V-o*E)*B,t[5]=(e*V-s*S+i*E)*B,t[6]=(d*M-g*v-f*_)*B,t[7]=(h*v-u*M+p*_)*B,t[8]=(r*k-l*S+o*w)*B,t[9]=(a*S-e*k-i*w)*B,t[10]=(g*b-z*M+f*x)*B,t[11]=(m*M-h*b-p*x)*B,t[12]=(l*E-r*R-n*w)*B,t[13]=(e*R-a*E+s*w)*B,t[14]=(z*_-g*A-d*x)*B,t[15]=(h*A-m*_+u*x)*B,this}scale(t){let e=this.elements,a=t.x,s=t.y,i=t.z;return e[0]*=a,e[4]*=s,e[8]*=i,e[1]*=a,e[5]*=s,e[9]*=i,e[2]*=a,e[6]*=s,e[10]*=i,e[3]*=a,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,a,s))}makeTranslation(t,e,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,a,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,e,-a,0,0,a,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,0,a,0,0,1,0,0,-a,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,0,a,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let a=Math.cos(e),s=Math.sin(e),i=1-a,r=t.x,l=t.y,n=t.z,o=i*r,h=i*l;return this.set(o*r+a,o*l-s*n,o*n+s*l,0,o*l+s*n,h*l+a,h*n-s*r,0,o*n-s*l,h*n+s*r,i*n*n+a,0,0,0,0,1),this}makeScale(t,e,a){return this.set(t,0,0,0,0,e,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,e,a,s,i,r){return this.set(1,a,i,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,a){let s=this.elements,i=e._x,r=e._y,l=e._z,n=e._w,o=i+i,h=r+r,m=l+l,u=i*o,p=i*h,g=i*m,z=r*h,d=r*m,f=l*m,x=n*o,_=n*h,M=n*m,A=a.x,b=a.y,v=a.z;return s[0]=(1-(z+f))*A,s[1]=(p+M)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(u+f))*b,s[6]=(d+x)*b,s[7]=0,s[8]=(g+_)*v,s[9]=(d-x)*v,s[10]=(1-(u+z))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,a){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let i=this.determinantAffine();if(i===0)return a.set(1,1,1),e.identity(),this;let r=j6.set(s[0],s[1],s[2]).length(),l=j6.set(s[4],s[5],s[6]).length(),n=j6.set(s[8],s[9],s[10]).length();i<0&&(r=-r),J3.copy(this);let o=1/r,h=1/l,m=1/n;return J3.elements[0]*=o,J3.elements[1]*=o,J3.elements[2]*=o,J3.elements[4]*=h,J3.elements[5]*=h,J3.elements[6]*=h,J3.elements[8]*=m,J3.elements[9]*=m,J3.elements[10]*=m,e.setFromRotationMatrix(J3),a.x=r,a.y=l,a.z=n,this}makePerspective(t,e,a,s,i,r,l=N3,n=!1){let o=this.elements,h=2*i/(e-t),m=2*i/(a-s),u=(e+t)/(e-t),p=(a+s)/(a-s),g,z;if(n)g=i/(r-i),z=r*i/(r-i);else if(l===N3)g=-(r+i)/(r-i),z=-2*r*i/(r-i);else if(l===h7)g=-r/(r-i),z=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=m,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=z,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,a,s,i,r,l=N3,n=!1){let o=this.elements,h=2/(e-t),m=2/(a-s),u=-(e+t)/(e-t),p=-(a+s)/(a-s),g,z;if(n)g=1/(r-i),z=r/(r-i);else if(l===N3)g=-2/(r-i),z=-(r+i)/(r-i);else if(l===h7)g=-1/(r-i),z=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=m,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=g,o[14]=z,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,a=t.elements;for(let s=0;s<16;s++)if(e[s]!==a[s])return!1;return!0}fromArray(t,e=0){for(let a=0;a<16;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t[e+9]=a[9],t[e+10]=a[10],t[e+11]=a[11],t[e+12]=a[12],t[e+13]=a[13],t[e+14]=a[14],t[e+15]=a[15],t}},j6=new O,J3=new X1,zd=new O(0,0,0),xd=new O(1,1,1),C5=new O,Mt=new O,y3=new O,to=new X1,eo=new S3,j4=class c{constructor(t=0,e=0,a=0,s=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=a,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,a,s=this._order){return this._x=t,this._y=e,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,a=!0){let s=t.elements,i=s[0],r=s[4],l=s[8],n=s[1],o=s[5],h=s[9],m=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(c0(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-c0(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(n,o)):(this._y=Math.atan2(-m,i),this._z=0);break;case"ZXY":this._x=Math.asin(c0(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(n,i));break;case"ZYX":this._y=Math.asin(-c0(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(n,i)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(c0(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-m,i)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-c0(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(l,i)):(this._x=Math.atan2(-h,p),this._y=0);break;default:R1("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,a){return to.makeRotationFromQuaternion(t),this.setFromRotationMatrix(to,e,a)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eo.setFromEuler(this),this.setFromQuaternion(eo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};j4.DEFAULT_ORDER="XYZ";var N8=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Md=0,ao=new O,Y6=new S3,N4=new X1,bt=new O,_8=new O,bd=new O,wd=new S3,so=new O(1,0,0),co=new O(0,1,0),io=new O(0,0,1),ro={type:"added"},Cd={type:"removed"},K6={type:"childadded",child:null},Xs={type:"childremoved",child:null},js=!0,Ys=!0,e2=class c extends z4{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=_4(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new O,e=new j4,a=new S3,s=new O(1,1,1);function i(){a.setFromEuler(e,!1)}function r(){e.setFromQuaternion(a,void 0,!1)}e._onChange(i),a._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new X1},normalMatrix:{value:new G1}}),this.matrix=new X1,this.matrixWorld=new X1,this.matrixAutoUpdate=js,this.matrixWorldAutoUpdate=Ys,this.matrixWorldNeedsUpdate=!1,this.layers=new N8,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Y6.setFromAxisAngle(t,e),this.quaternion.multiply(Y6),this}rotateOnWorldAxis(t,e){return Y6.setFromAxisAngle(t,e),this.quaternion.premultiply(Y6),this}rotateX(t){return this.rotateOnAxis(so,t)}rotateY(t){return this.rotateOnAxis(co,t)}rotateZ(t){return this.rotateOnAxis(io,t)}translateOnAxis(t,e){return ao.copy(t).applyQuaternion(this.quaternion),this.position.add(ao.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(so,t)}translateY(t){return this.translateOnAxis(co,t)}translateZ(t){return this.translateOnAxis(io,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(N4.copy(this.matrixWorld).invert())}lookAt(t,e,a){t.isVector3?bt.copy(t):bt.set(t,e,a);let s=this.parent;this.updateWorldMatrix(!0,!1),_8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?N4.lookAt(_8,bt,this.up):N4.lookAt(bt,_8,this.up),this.quaternion.setFromRotationMatrix(N4),s&&(N4.extractRotation(s.matrixWorld),Y6.setFromRotationMatrix(N4),this.quaternion.premultiply(Y6.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(B1("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ro),K6.child=t,this.dispatchEvent(K6),K6.child=null):B1("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),N4.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),N4.multiply(t.parent.matrixWorld)),t.applyMatrix4(N4),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ro),K6.child=t,this.dispatchEvent(K6),K6.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let a=0,s=this.children.length;a<s;a++){let r=this.children[a].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,a=[]){this[t]===e&&a.push(this);let s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].getObjectsByProperty(t,e,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_8,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_8,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,a=t.y,s=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*a-i[8]*s,i[13]+=a-i[1]*e-i[5]*a-i[9]*s,i[14]+=s-i[2]*e-i[6]*a-i[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].updateMatrixWorld(t)}updateWorldMatrix(t,e,a=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),e===!0){let i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateWorldMatrix(!1,!0,a)}return a}toJSON(t){let e=t===void 0||typeof t=="string",a={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(l,n){return l[n.uuid]===void 0&&(l[n.uuid]=n.toJSON(t)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let n=l.shapes;if(Array.isArray(n))for(let o=0,h=n.length;o<h;o++){let m=n[o];i(t.shapes,m)}else i(t.shapes,n)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let n=0,o=this.material.length;n<o;n++)l.push(i(t.materials,this.material[n]));s.material=l}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let n=this.animations[l];s.animations.push(i(t.animations,n))}}if(e){let l=r(t.geometries),n=r(t.materials),o=r(t.textures),h=r(t.images),m=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);l.length>0&&(a.geometries=l),n.length>0&&(a.materials=n),o.length>0&&(a.textures=o),h.length>0&&(a.images=h),m.length>0&&(a.shapes=m),u.length>0&&(a.skeletons=u),p.length>0&&(a.animations=p),g.length>0&&(a.nodes=g)}return a.object=s,a;function r(l){let n=[];for(let o in l){let h=l[o];delete h.metadata,n.push(h)}return n}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let a=0;a<t.children.length;a++){let s=t.children[a];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return O3('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),js}static set DEFAULT_MATRIX_AUTO_UPDATE(t){O3('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),js=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return O3('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ys}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){O3('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ys=t}};e2.DEFAULT_UP=new O(0,1,0);var _3=class extends e2{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},d7=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _3,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _3,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _3,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let a of t.hand.values())this._getHandJoint(e,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,a){let s=null,i=null,r=null,l=this._targetRay,n=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){r=!0;for(let z of t.hand.values()){let d=e.getJointPose(z,a),f=this._getHandJoint(o,z);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=o.joints["index-finger-tip"],m=o.joints["thumb-tip"],u=h.position.distanceTo(m.position),p=.02,g=.005;o.inputState.pinching&&u>p+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&u<=p-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else n!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,a),i!==null&&(n.matrix.fromArray(i.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,i.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(i.linearVelocity)):n.hasLinearVelocity=!1,i.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(i.angularVelocity)):n.hasAngularVelocity=!1,n.eventsEnabled&&n.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,a),s===null&&i!==null&&(s=i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return l!==null&&(l.visible=s!==null),n!==null&&(n.visible=i!==null),o!==null&&(o.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let a=new _3;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[e.jointName]=a,t.add(a)}return t.joints[e.jointName]}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$3={h:0,s:0,l:0},r6={h:0,s:0,l:0};function Ks(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}var I1=class{constructor(t,e,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,a)}set(t,e,a){if(e===void 0&&a===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=p2){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,t0.colorSpaceToWorking(this,e),this}setRGB(t,e,a,s=t0.workingColorSpace){return this.r=t,this.g=e,this.b=a,t0.colorSpaceToWorking(this,s),this}setHSL(t,e,a,s=t0.workingColorSpace){if(t=Qc(t,1),e=c0(e,0,1),a=c0(a,0,1),e===0)this.r=this.g=this.b=a;else{let i=a<=.5?a*(1+e):a+e-a*e,r=2*a-i;this.r=Ks(r,i,t+1/3),this.g=Ks(r,i,t),this.b=Ks(r,i,t-1/3)}return t0.colorSpaceToWorking(this,s),this}setStyle(t,e=p2){function a(i){i!==void 0&&parseFloat(i)<1&&R1("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return a(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return a(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return a(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:R1("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=s[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);R1("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=p2){let a=wh[t.toLowerCase()];return a!==void 0?this.setHex(a,e):R1("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=X4(t.r),this.g=X4(t.g),this.b=X4(t.b),this}copyLinearToSRGB(t){return this.r=l7(t.r),this.g=l7(t.g),this.b=l7(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=p2){return t0.workingToColorSpace(I2.copy(this),t),Math.round(c0(I2.r*255,0,255))*65536+Math.round(c0(I2.g*255,0,255))*256+Math.round(c0(I2.b*255,0,255))}getHexString(t=p2){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=t0.workingColorSpace){t0.workingToColorSpace(I2.copy(this),e);let a=I2.r,s=I2.g,i=I2.b,r=Math.max(a,s,i),l=Math.min(a,s,i),n,o,h=(l+r)/2;if(l===r)n=0,o=0;else{let m=r-l;switch(o=h<=.5?m/(r+l):m/(2-r-l),r){case a:n=(s-i)/m+(s<i?6:0);break;case s:n=(i-a)/m+2;break;case i:n=(a-s)/m+4;break}n/=6}return t.h=n,t.s=o,t.l=h,t}getRGB(t,e=t0.workingColorSpace){return t0.workingToColorSpace(I2.copy(this),e),t.r=I2.r,t.g=I2.g,t.b=I2.b,t}getStyle(t=p2){t0.workingToColorSpace(I2.copy(this),t);let e=I2.r,a=I2.g,s=I2.b;return t!==p2?`color(${t} ${e.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(t,e,a){return this.getHSL($3),this.setHSL($3.h+t,$3.s+e,$3.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,a){return this.r=t.r+(e.r-t.r)*a,this.g=t.g+(e.g-t.g)*a,this.b=t.b+(e.b-t.b)*a,this}lerpHSL(t,e){this.getHSL($3),t.getHSL(r6),$3.s===0&&($3.h=r6.h),r6.s===0&&(r6.h=$3.h);let a=P8($3.h,r6.h,e),s=P8($3.s,r6.s,e),i=P8($3.l,r6.l,e);return this.setHSL(a,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,a=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*a+i[6]*s,this.g=i[1]*e+i[4]*a+i[7]*s,this.b=i[2]*e+i[5]*a+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},I2=new I1;I1.NAMES=wh;var O8=class extends e2{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new j4,this.environmentIntensity=1,this.environmentRotation=new j4,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Q3=new O,O4=new O,Js=new O,U4=new O,J6=new O,$6=new O,lo=new O,$s=new O,Qs=new O,tc=new O,ec=new m0,ac=new m0,sc=new m0,U8=class c{constructor(t=new O,e=new O,a=new O){this.a=t,this.b=e,this.c=a}static getNormal(t,e,a,s){s.subVectors(a,e),Q3.subVectors(t,e),s.cross(Q3);let i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,a,s,i){Q3.subVectors(s,e),O4.subVectors(a,e),Js.subVectors(t,e);let r=Q3.dot(Q3),l=Q3.dot(O4),n=Q3.dot(Js),o=O4.dot(O4),h=O4.dot(Js),m=r*o-l*l;if(m===0)return i.set(0,0,0),null;let u=1/m,p=(o*n-l*h)*u,g=(r*h-l*n)*u;return i.set(1-p-g,g,p)}static containsPoint(t,e,a,s){return this.getBarycoord(t,e,a,s,U4)===null?!1:U4.x>=0&&U4.y>=0&&U4.x+U4.y<=1}static getInterpolation(t,e,a,s,i,r,l,n){return this.getBarycoord(t,e,a,s,U4)===null?(n.x=0,n.y=0,"z"in n&&(n.z=0),"w"in n&&(n.w=0),null):(n.setScalar(0),n.addScaledVector(i,U4.x),n.addScaledVector(r,U4.y),n.addScaledVector(l,U4.z),n)}static getInterpolatedAttribute(t,e,a,s,i,r){return ec.setScalar(0),ac.setScalar(0),sc.setScalar(0),ec.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,a),sc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ec,i.x),r.addScaledVector(ac,i.y),r.addScaledVector(sc,i.z),r}static isFrontFacing(t,e,a,s){return Q3.subVectors(a,e),O4.subVectors(t,e),Q3.cross(O4).dot(s)<0}set(t,e,a){return this.a.copy(t),this.b.copy(e),this.c.copy(a),this}setFromPointsAndIndices(t,e,a,s){return this.a.copy(t[e]),this.b.copy(t[a]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,a,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Q3.subVectors(this.c,this.b),O4.subVectors(this.a,this.b),Q3.cross(O4).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return c.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,a,s,i){return c.getInterpolation(t,this.a,this.b,this.c,e,a,s,i)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let a=this.a,s=this.b,i=this.c,r,l;J6.subVectors(s,a),$6.subVectors(i,a),$s.subVectors(t,a);let n=J6.dot($s),o=$6.dot($s);if(n<=0&&o<=0)return e.copy(a);Qs.subVectors(t,s);let h=J6.dot(Qs),m=$6.dot(Qs);if(h>=0&&m<=h)return e.copy(s);let u=n*m-h*o;if(u<=0&&n>=0&&h<=0&&n-h>0)return r=n/(n-h),e.copy(a).addScaledVector(J6,r);tc.subVectors(t,i);let p=J6.dot(tc),g=$6.dot(tc);if(g>=0&&p<=g)return e.copy(i);let z=p*o-n*g;if(z<=0&&o>=0&&g<=0)return l=o/(o-g),e.copy(a).addScaledVector($6,l);let d=h*g-p*m;if(d<=0&&m-h>=0&&p-g>=0)return lo.subVectors(i,s),l=(m-h)/(m-h+(p-g)),e.copy(s).addScaledVector(lo,l);let f=1/(d+z+u);return r=z*f,l=u*f,e.copy(a).addScaledVector(J6,r).addScaledVector($6,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},H3=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e+=3)this.expandByPoint(t4.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,a=t.count;e<a;e++)this.expandByPoint(t4.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let a=t4.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let a=t.geometry;if(a!==void 0){let i=a.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,l=i.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,t4):t4.fromBufferAttribute(i,r),t4.applyMatrix4(t.matrixWorld),this.expandByPoint(t4);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wt.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),wt.copy(a.boundingBox)),wt.applyMatrix4(t.matrixWorld),this.union(wt)}let s=t.children;for(let i=0,r=s.length;i<r;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,t4),t4.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,a;return t.normal.x>0?(e=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),e<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(S8),Ct.subVectors(this.max,S8),Q6.subVectors(t.a,S8),t7.subVectors(t.b,S8),e7.subVectors(t.c,S8),!cc(Ad,Q6,t7,e7,Ct)))return!1;y5.subVectors(t7,Q6),A5.subVectors(e7,t7),l6.subVectors(Q6,e7);let e=[0,-y5.z,y5.y,0,-A5.z,A5.y,0,-l6.z,l6.y,y5.z,0,-y5.x,A5.z,0,-A5.x,l6.z,0,-l6.x,-y5.y,y5.x,0,-A5.y,A5.x,0,-l6.y,l6.x,0];return cc(e,Q6,t7,e7,Ct)?(yt.crossVectors(y5,A5),e=[yt.x,yt.y,yt.z],cc(e,Q6,t7,e7,Ct)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,t4).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(t4).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(G4[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),G4[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),G4[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),G4[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),G4[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),G4[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),G4[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),G4[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(G4),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},G4=[new O,new O,new O,new O,new O,new O,new O,new O],t4=new O,wt=new H3,Q6=new O,t7=new O,e7=new O,y5=new O,A5=new O,l6=new O,S8=new O,Ct=new O,yt=new O,n6=new O,Ad=[1,0,0,0,1,0,0,0,1];function cc(c,t,e,a,s){for(let i=0,r=c.length-3;i<=r;i+=3){n6.fromArray(c,i);let l=s.x*Math.abs(n6.x)+s.y*Math.abs(n6.y)+s.z*Math.abs(n6.z),n=t.dot(n6),o=e.dot(n6),h=a.dot(n6);if(Math.max(-Math.max(n,o,h),Math.min(n,o,h))>l)return!1}return!0}var r2=new O,At=new W1,_d=0,S2=class extends z4{constructor(t,e,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=a,this.usage=Jc,this.updateRanges=[],this.gpuType=a3,this.version=0,this._normalizationScale=t!==void 0?la(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,a){t*=this.itemSize,a*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[a+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,a=this.count;e<a;e++)At.fromBufferAttribute(this,e),At.applyMatrix3(t),this.setXY(e,At.x,At.y);else if(this.itemSize===3)for(let e=0,a=this.count;e<a;e++)r2.fromBufferAttribute(this,e),r2.applyMatrix3(t),this.setXYZ(e,r2.x,r2.y,r2.z);return this}applyMatrix4(t){for(let e=0,a=this.count;e<a;e++)r2.fromBufferAttribute(this,e),r2.applyMatrix4(t),this.setXYZ(e,r2.x,r2.y,r2.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)r2.fromBufferAttribute(this,e),r2.applyNormalMatrix(t),this.setXYZ(e,r2.x,r2.y,r2.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)r2.fromBufferAttribute(this,e),r2.transformDirection(t),this.setXYZ(e,r2.x,r2.y,r2.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let a=this.array[t*this.itemSize+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.array[t*this.itemSize+e]=a,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=a,this}setXYZ(t,e,a,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=s,this}setXYZW(t,e,a,s,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),s=this._normalize(s),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ti(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ei(t,this.array)}};var g7=class extends S2{constructor(t,e,a){super(new Uint16Array(t),e,a)}};var v7=class extends S2{constructor(t,e,a){super(new Uint32Array(t),e,a)}};var w2=class extends S2{constructor(t,e,a){super(new Float32Array(t),e,a)}},Sd=new H3,L8=new O,ic=new O,o3=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let a=this.center;e!==void 0?a.copy(e):Sd.setFromPoints(t).getCenter(a);let s=0;for(let i=0,r=t.length;i<r;i++)s=Math.max(s,a.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let a=this.center.distanceToSquared(t);return e.copy(t),a>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;L8.subVectors(t,this.center);let e=L8.lengthSq();if(e>this.radius*this.radius){let a=Math.sqrt(e),s=(a-this.radius)*.5;this.center.addScaledVector(L8,s/a),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(L8.copy(t.center).add(ic)),this.expandByPoint(L8.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ld=0,B3=new X1,rc=new e2,a7=new O,A3=new H3,H8=new H3,d4=new O,_t=new O,St=new O,N2=class c extends z4{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=_4(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?v7:g7)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,a=0){this.groups.push({start:t,count:e,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let i=new G1().getNormalMatrix(t);a.applyNormalMatrix(i),a.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return B3.makeRotationFromQuaternion(t),this.applyMatrix4(B3),this}rotateX(t){return B3.makeRotationX(t),this.applyMatrix4(B3),this}rotateY(t){return B3.makeRotationY(t),this.applyMatrix4(B3),this}rotateZ(t){return B3.makeRotationZ(t),this.applyMatrix4(B3),this}translate(t,e,a){return B3.makeTranslation(t,e,a),this.applyMatrix4(B3),this}scale(t,e,a){return B3.makeScale(t,e,a),this.applyMatrix4(B3),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a7).negate(),this.translate(a7.x,a7.y,a7.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let a=[];for(let s=0,i=t.length;s<i;s++){let r=t[s];a.push(r.x,r.y,r.z||0)}this.setAttribute("position",new w2(a,3))}else{let a=Math.min(t.length,e.count);for(let s=0;s<a;s++){let i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&R1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new H3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){B1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let i=e[a];A3.setFromBufferAttribute(i),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,A3.min),St.addVectors(this.boundingBox.max,A3.max),this.boundingBox.expandByPoint(_t),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(A3.min),this.boundingBox.expandByPoint(A3.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new o3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){B1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let a=this.boundingSphere.center;if(A3.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let l=e[i];H8.setFromBufferAttribute(l),this.morphTargetsRelative?(_t.addVectors(A3.min,H8.min),St.addVectors(A3.max,H8.max),A3.expandByPoint(_t),A3.expandByPoint(St)):(A3.expandByPoint(H8.min),A3.expandByPoint(H8.max))}A3.getCenter(a);let s=0;for(let i=0,r=t.count;i<r;i++)d4.fromBufferAttribute(t,i),s=Math.max(s,a.distanceToSquared(d4));if(e)for(let i=0,r=e.length;i<r;i++){let l=e[i],n=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)d4.fromBufferAttribute(l,o),n&&(a7.fromBufferAttribute(t,o),d4.add(a7)),s=Math.max(s,a.distanceToSquared(d4))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&B1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){B1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=e.position,s=e.normal,i=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==a.count)&&(r=new S2(new Float32Array(4*a.count),4),this.setAttribute("tangent",r));let l=[],n=[],o=new Uint8Array(a.count);for(let E=0;E<a.count;E++)l[E]=new O,n[E]=new O;let h=new O,m=new O,u=new O,p=new W1,g=new W1,z=new W1,d=new O,f=new O;function x(E,S,R){o[E]=o[S]=o[R]=1,h.fromBufferAttribute(a,E),m.fromBufferAttribute(a,S),u.fromBufferAttribute(a,R),p.fromBufferAttribute(i,E),g.fromBufferAttribute(i,S),z.fromBufferAttribute(i,R),m.sub(h),u.sub(h),g.sub(p),z.sub(p);let k=1/(g.x*z.y-z.x*g.y);isFinite(k)&&(d.copy(m).multiplyScalar(z.y).addScaledVector(u,-g.y).multiplyScalar(k),f.copy(u).multiplyScalar(g.x).addScaledVector(m,-z.x).multiplyScalar(k),l[E].add(d),l[S].add(d),l[R].add(d),n[E].add(f),n[S].add(f),n[R].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,S=_.length;E<S;++E){let R=_[E],k=R.start,V=R.count;for(let D=k,B=Math.min(t.count,k+V);D<B;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new O,A=new O,b=new O,v=new O;function w(E){b.fromBufferAttribute(s,E),v.copy(b);let S=l[E];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),A.crossVectors(v,S);let k=A.dot(n[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,k)}for(let E=0,S=a.count;E<S;++E)o[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==e.count)a=new S2(new Float32Array(e.count*3),3),this.setAttribute("normal",a);else for(let u=0,p=a.count;u<p;u++)a.setXYZ(u,0,0,0);let s=new O,i=new O,r=new O,l=new O,n=new O,o=new O,h=new O,m=new O;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),z=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),i.fromBufferAttribute(e,z),r.fromBufferAttribute(e,d),h.subVectors(r,i),m.subVectors(s,i),h.cross(m),l.fromBufferAttribute(a,g),n.fromBufferAttribute(a,z),o.fromBufferAttribute(a,d),l.add(h),n.add(h),o.add(h),a.setXYZ(g,l.x,l.y,l.z),a.setXYZ(z,n.x,n.y,n.z),a.setXYZ(d,o.x,o.y,o.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),i.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,i),m.subVectors(s,i),h.cross(m),a.setXYZ(u+0,h.x,h.y,h.z),a.setXYZ(u+1,h.x,h.y,h.z),a.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,a=t.count;e<a;e++)d4.fromBufferAttribute(t,e),d4.normalize(),t.setXYZ(e,d4.x,d4.y,d4.z)}toNonIndexed(){function t(l,n){let o=l.array,h=l.itemSize,m=l.normalized,u=new o.constructor(n.length*h),p=0,g=0;for(let z=0,d=n.length;z<d;z++){l.isInterleavedBufferAttribute?p=n[z]*l.data.stride+l.offset:p=n[z]*h;for(let f=0;f<h;f++)u[g++]=o[p++]}return new S2(u,h,m)}if(this.index===null)return R1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new c,a=this.index.array,s=this.attributes;for(let l in s){let n=s[l],o=t(n,a);e.setAttribute(l,o)}let i=this.morphAttributes;for(let l in i){let n=[],o=i[l];for(let h=0,m=o.length;h<m;h++){let u=o[h],p=t(u,a);n.push(p)}e.morphAttributes[l]=n}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,n=r.length;l<n;l++){let o=r[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let n=this.parameters;for(let o in n)n[o]!==void 0&&(t[o]=n[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let a=this.attributes;for(let n in a){let o=a[n];t.data.attributes[n]=o.toJSON(t.data)}let s={},i=!1;for(let n in this.morphAttributes){let o=this.morphAttributes[n],h=[];for(let m=0,u=o.length;m<u;m++){let p=o[m];h.push(p.toJSON(t.data))}h.length>0&&(s[n]=h,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let s=t.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(e))}let i=t.morphAttributes;for(let o in i){let h=[],m=i[o];for(let u=0,p=m.length;u<p;u++)h.push(m[u].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let o=0,h=r.length;o<h;o++){let m=r[o];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let n=t.boundingSphere;return n!==null&&(this.boundingSphere=n.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},f7=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=_4()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,a){t*=this.stride,a*=e.stride;for(let s=0,i=this.stride;s<i;s++)this.array[t+s]=e.array[a+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=no(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let a=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(a,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=no(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let a={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}};function no(c){return c.buffer._uuid===void 0&&(c.buffer._uuid=_4()),c.byteOffset===0&&c.byteLength===c.buffer.byteLength?c.buffer._uuid:c.buffer._uuid+":"+c.byteOffset+":"+c.byteLength}var $2=new O,z7=class c{constructor(t,e,a,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=a,this.normalized=s,this._normalizationScale=t!==void 0?la(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,a=this.data.count;e<a;e++)$2.fromBufferAttribute(this,e),$2.applyMatrix4(t),this.setXYZ(e,$2.x,$2.y,$2.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)$2.fromBufferAttribute(this,e),$2.applyNormalMatrix(t),this.setXYZ(e,$2.x,$2.y,$2.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)$2.fromBufferAttribute(this,e),$2.transformDirection(t),this.setXYZ(e,$2.x,$2.y,$2.z);return this}getComponent(t,e){let a=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+e]=a,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=a,this}setXYZ(t,e,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=a,this.data.array[t+2]=s,this}setXYZW(t,e,a,s,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a),s=this._normalize(s),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=a,this.data.array[t+2]=s,this.data.array[t+3]=i,this}clone(t){if(t===void 0){B8("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let a=0;a<this.count;a++){let s=a*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return new S2(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new c(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){B8("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let a=0;a<this.count;a++){let s=a*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ti(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ei(t,this.data.array)}},lc=new O,Hd=new O,Ed=new G1,e4=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,a,s){return this.normal.set(t,e,a),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,a){let s=lc.subVectors(a,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,a=!0){let s=t.delta(lc),i=this.normal.dot(s);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return a===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return e<0&&a>0||a<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let a=e||Ed.getNormalMatrix(t),s=this.coplanarPoint(lc).applyMatrix4(t),i=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Td=0,h3=class extends z4{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=_4(),this.name="",this.type="Material",this.blending=H7,this.side=w4,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Tc,this.blendEquation=M6,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new I1(0,0,0),this.blendAlpha=0,this.depthFunc=n7,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jt,this.stencilZFail=Jt,this.stencilZPass=Jt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let a=t[e];if(a===void 0){R1(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){R1(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector2&&a&&a.isVector2||s&&s.isEuler&&a&&a.isEuler||s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(i){let r=[];for(let l in i){let n=i[l];delete n.metadata,r.push(n)}return r}if(e){let i=s(t.textures),r=s(t.images);i.length>0&&(a.textures=i),r.length>0&&(a.images=r)}return a}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new I1().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(a=>new e4().fromJSON(a))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new W1().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W1().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,a=null;if(e!==null){let s=e.length;a=new Array(s);for(let i=0;i!==s;++i)a[i]=e[i].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var q4=new O,nc=new O,Lt=new O,Ht=new O,d6=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,q4)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let a=e.dot(this.direction);return a<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=q4.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(q4.copy(this.origin).addScaledVector(this.direction,e),q4.distanceToSquared(t))}distanceSqToSegment(t,e,a,s){nc.copy(t).add(e).multiplyScalar(.5),Lt.copy(e).sub(t).normalize(),Ht.copy(this.origin).sub(nc);let i=t.distanceTo(e)*.5,r=-this.direction.dot(Lt),l=Ht.dot(this.direction),n=-Ht.dot(Lt),o=Ht.lengthSq(),h=Math.abs(1-r*r),m,u,p,g;if(h>0)if(m=r*n-l,u=r*l-n,g=i*h,m>=0)if(u>=-g)if(u<=g){let z=1/h;m*=z,u*=z,p=m*(m+r*u+2*l)+u*(r*m+u+2*n)+o}else u=i,m=Math.max(0,-(r*u+l)),p=-m*m+u*(u+2*n)+o;else u=-i,m=Math.max(0,-(r*u+l)),p=-m*m+u*(u+2*n)+o;else u<=-g?(m=Math.max(0,-(-r*i+l)),u=m>0?-i:Math.min(Math.max(-i,-n),i),p=-m*m+u*(u+2*n)+o):u<=g?(m=0,u=Math.min(Math.max(-i,-n),i),p=u*(u+2*n)+o):(m=Math.max(0,-(r*i+l)),u=m>0?i:Math.min(Math.max(-i,-n),i),p=-m*m+u*(u+2*n)+o);else u=r>0?-i:i,m=Math.max(0,-(r*u+l)),p=-m*m+u*(u+2*n)+o;return a&&a.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(nc).addScaledVector(Lt,u),p}intersectSphere(t,e){if(t.radius<0)return null;q4.subVectors(t.center,this.origin);let a=q4.dot(this.direction),s=q4.dot(q4)-a*a,i=t.radius*t.radius;if(s>i)return null;let r=Math.sqrt(i-s),l=a-r,n=a+r;return n<0?null:l<0?this.at(n,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(t.normal)+t.constant)/e;return a>=0?a:null}intersectPlane(t,e){let a=this.distanceToPlane(t);return a===null?null:this.at(a,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let a,s,i,r,l,n,o=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return o>=0?(a=(t.min.x-u.x)*o,s=(t.max.x-u.x)*o):(a=(t.max.x-u.x)*o,s=(t.min.x-u.x)*o),h>=0?(i=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(i=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),a>r||i>s||((i>a||isNaN(a))&&(a=i),(r<s||isNaN(s))&&(s=r),m>=0?(l=(t.min.z-u.z)*m,n=(t.max.z-u.z)*m):(l=(t.max.z-u.z)*m,n=(t.min.z-u.z)*m),a>n||l>s)||((l>a||a!==a)&&(a=l),(n<s||s!==s)&&(s=n),s<0)?null:this.at(a>=0?a:s,e)}intersectsBox(t){return this.intersectBox(t,q4)!==null}intersectTriangle(t,e,a,s,i){let r=this.origin,l=this.direction,n=l.x,o=l.y,h=l.z,m=t.x-r.x,u=t.y-r.y,p=t.z-r.z,g=e.x-r.x,z=e.y-r.y,d=e.z-r.z,f=a.x-r.x,x=a.y-r.y,_=a.z-r.z,M=Math.abs(n),A=Math.abs(o),b=Math.abs(h),v,w,E,S,R,k,V,D,B,q,P,Y;if(M>=A&&M>=b?(E=n,k=m,B=g,Y=f,n>=0?(v=o,w=h,S=u,R=p,V=z,D=d,q=x,P=_):(v=h,w=o,S=p,R=u,V=d,D=z,q=_,P=x)):A>=b?(E=o,k=u,B=z,Y=x,o>=0?(v=h,w=n,S=p,R=m,V=d,D=g,q=_,P=f):(v=n,w=h,S=m,R=p,V=g,D=d,q=f,P=_)):(E=h,k=p,B=d,Y=_,h>=0?(v=n,w=o,S=m,R=u,V=g,D=z,q=f,P=x):(v=o,w=n,S=u,R=m,V=z,D=g,q=x,P=f)),E===0)return null;let G=v/E,H=w/E,l1=1/E,f1=S-G*k,P1=R-H*k,j=V-G*B,p1=D-H*B,b1=q-G*Y,y1=P-H*Y,d1=b1*p1-y1*j,E1=f1*y1-P1*b1,b0=j*P1-p1*f1;if(s){if(d1<0||E1<0||b0<0)return null}else if((d1<0||E1<0||b0<0)&&(d1>0||E1>0||b0>0))return null;let _1=d1+E1+b0;if(_1===0)return null;let q1=l1*(d1*k+E1*B+b0*Y);return(_1>0?q1<0:q1>0)?null:this.at(q1/_1,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},x4=class extends h3{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new I1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new j4,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},oo=new X1,o6=new d6,Et=new o3,ho=new O,Tt=new O,Vt=new O,kt=new O,uo=new O,mo=new O,po=new O,Ft=new W1,Rt=new W1,Dt=new W1,oc=new m0,Pt=new m0,go=new O,Zt=new O,L2=class extends e2{constructor(t=new N2,e=new x4){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let s=e[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let l=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=i}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,a){let s=this.geometry,i=s.attributes[t],r=s.morphAttributes[t],l=s.morphTargetsRelative;a.fromBufferAttribute(i,e);let n=this.morphTargetInfluences;if(r&&n){Pt.setScalar(0);for(let o=0,h=r.length;o<h;o++){let m=n[o];m!==0&&(oc.fromBufferAttribute(r[o],e),l?Pt.addScaledVector(oc,m):Pt.addScaledVector(oc.sub(a),m))}a.add(Pt)}return a}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Et.copy(a.boundingSphere),Et.applyMatrix4(i),o6.copy(t.ray).recast(t.near),!(Et.containsPoint(o6.origin)===!1&&(o6.intersectSphere(Et,ho)===null||o6.origin.distanceToSquared(ho)>(t.far-t.near)**2))&&(oo.copy(i).invert(),o6.copy(t.ray).applyMatrix4(oo),!(a.boundingBox!==null&&o6.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,e,o6)))}_computeIntersections(t,e,a){let s,i=this.geometry,r=this.material,l=i.index,n=i.attributes.position,o=i.attributes.uv,h=i.attributes.uv1,m=i.attributes.normal,u=i.groups,p=i.drawRange;if(l!==null)if(Array.isArray(r))for(let g=0,z=u.length;g<z;g++){let d=u[g],f=r[d.materialIndex],x=Math.max(d.start,p.start),_=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=x,A=_;M<A;M+=3){let b=l.getX(M),v=l.getX(M+1),w=l.getX(M+2);s=Bt(this,f,t,a,o,h,m,b,v,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),z=Math.min(l.count,p.start+p.count);for(let d=g,f=z;d<f;d+=3){let x=l.getX(d),_=l.getX(d+1),M=l.getX(d+2);s=Bt(this,r,t,a,o,h,m,x,_,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(n!==void 0)if(Array.isArray(r))for(let g=0,z=u.length;g<z;g++){let d=u[g],f=r[d.materialIndex],x=Math.max(d.start,p.start),_=Math.min(n.count,Math.min(d.start+d.count,p.start+p.count));for(let M=x,A=_;M<A;M+=3){let b=M,v=M+1,w=M+2;s=Bt(this,f,t,a,o,h,m,b,v,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),z=Math.min(n.count,p.start+p.count);for(let d=g,f=z;d<f;d+=3){let x=d,_=d+1,M=d+2;s=Bt(this,r,t,a,o,h,m,x,_,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Vd(c,t,e,a,s,i,r,l){let n;if(t.side===e3?n=a.intersectTriangle(r,i,s,!0,l):n=a.intersectTriangle(s,i,r,t.side===w4,l),n===null)return null;Zt.copy(l),Zt.applyMatrix4(c.matrixWorld);let o=e.ray.origin.distanceTo(Zt);return o<e.near||o>e.far?null:{distance:o,point:Zt.clone(),object:c}}function Bt(c,t,e,a,s,i,r,l,n,o){c.getVertexAttribute("position",l,Tt),c.getVertexAttribute("position",n,Vt),c.getVertexAttribute("position",o,kt);let h=Vd(c,t,e,a,Tt,Vt,kt,go);if(h){let m=new O;U8.getBarycoord(go,Tt,Vt,kt,m),s&&(c.getVertexAttribute("uv",l,Ft),c.getVertexAttribute("uv",n,Rt),c.getVertexAttribute("uv",o,Dt),h.uv=new W1().addScaledVector(Ft,m.x).addScaledVector(Rt,m.y).addScaledVector(Dt,m.z)),i&&(c.getVertexAttribute("uv1",l,Ft),c.getVertexAttribute("uv1",n,Rt),c.getVertexAttribute("uv1",o,Dt),h.uv1=new W1().addScaledVector(Ft,m.x).addScaledVector(Rt,m.y).addScaledVector(Dt,m.z)),r&&(c.getVertexAttribute("normal",l,uo),c.getVertexAttribute("normal",n,mo),c.getVertexAttribute("normal",o,po),h.normal=new O().addScaledVector(uo,m.x).addScaledVector(mo,m.y).addScaledVector(po,m.z),h.normal.dot(a.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:n,c:o,normal:new O,materialIndex:0};U8.getNormal(Tt,Vt,kt,u.normal),h.face=u,h.barycoord=m}return h}var E8=new m0,vo=new m0,fo=new m0,zo=new m0,T8=new m0,It=new O,hc=new o3,xo=new X1,uc=new d6,G8=class extends L2{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gc,this.bindMatrix=new X1,this.bindMatrixInverse=new X1,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new H3),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let a=0;a<e.count;a++)this.getVertexPosition(a,It),this.boundingBox.expandByPoint(It)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new o3),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let a=0;a<e.count;a++)this.getVertexPosition(a,It),this.boundingSphere.expandByPoint(It)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let a=this.material,s=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(s),t.ray.intersectsSphere(hc)!==!1&&(xo.copy(s).invert(),uc.copy(t.ray).applyMatrix4(xo),!(this.boundingBox!==null&&uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,uc)))}getVertexAttribute(t,e,a){return super.getVertexAttribute(t,e,a),t==="position"?this.applyBoneTransform(e,a):(t==="normal"||t==="tangent")&&(T8.set(a.x,a.y,a.z,0),this.applyBoneTransform(e,T8),a.x=T8.x,a.y=T8.y,a.z=T8.z),a}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new m0,e=this.geometry.attributes.skinWeight;for(let a=0,s=e.count;a<s;a++){t.fromBufferAttribute(e,a);let i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(a,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nh?this.bindMatrixInverse.copy(this.bindMatrix).invert():R1("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let a=this.skeleton,s=this.geometry;vo.fromBufferAttribute(s.attributes.skinIndex,t),fo.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(E8.copy(e),e.set(0,0,0,0)):(E8.set(e.x,e.y,e.z,1),e.set(0,0,0)),E8.applyMatrix4(this.bindMatrix);for(let i=0;i<4;i++){let r=fo.getComponent(i);if(r!==0){let l=vo.getComponent(i);zo.copy(E8).applyMatrix4(a.boneInverses[l]).applyMatrix4(a.bones[l].matrixWorld),e.addScaledVector(zo,r)}}return e.isVector4&&(e.w=E8.w),e.applyMatrix4(this.bindMatrixInverse)}},x7=class extends e2{constructor(){super(),this.isBone=!0,this.type="Bone"}},M7=class extends C2{constructor(t=null,e=1,a=1,s,i,r,l,n,o=T0,h=T0,m,u){super(null,r,l,n,o,h,s,i,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mo=new X1,kd=new X1,q8=class c{constructor(t=[],e=[]){this.uuid=_4(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){R1("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,s=this.bones.length;a<s;a++)this.boneInverses.push(new X1)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let a=new X1;this.bones[t]&&a.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let a=this.bones[t];a&&a.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let a=this.bones[t];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){let t=this.bones,e=this.boneInverses,a=this.boneMatrices,s=this.boneTexture;for(let i=0,r=t.length;i<r;i++){let l=t[i]?t[i].matrixWorld:kd;Mo.multiplyMatrices(l,e[i]),Mo.toArray(a,i*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new c(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let a=new M7(e,t,t,U3,a3);return a.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=a,this}getBoneByName(t){for(let e=0,a=this.bones.length;e<a;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let a=0,s=t.bones.length;a<s;a++){let i=t.bones[a],r=e[i];r===void 0&&(R1("Skeleton: No bone found with UUID:",i),r=new x7),this.bones.push(r),this.boneInverses.push(new X1().fromArray(t.boneInverses[a]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,a=this.boneInverses;for(let s=0,i=e.length;s<i;s++){let r=e[s];t.bones.push(r.uuid);let l=a[s];t.boneInverses.push(l.toArray())}return t}},Y4=class extends S2{constructor(t,e,a,s=1){super(t,e,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},s7=new X1,bo=new X1,Nt=[],wo=new H3,Fd=new X1,V8=new L2,k8=new o3,W8=class extends L2{constructor(t,e,a){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Y4(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<a;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new H3),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<e;a++)this.getMatrixAt(a,s7),wo.copy(t.boundingBox).applyMatrix4(s7),this.boundingBox.union(wo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new o3),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<e;a++)this.getMatrixAt(a,s7),k8.copy(t.boundingSphere).applyMatrix4(s7),this.boundingSphere.union(k8)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let a=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=a.length+1,r=t*i+1;for(let l=0;l<a.length;l++)a[l]=s[r+l]}raycast(t,e){let a=this.matrixWorld,s=this.count;if(V8.geometry=this.geometry,V8.material=this.material,V8.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),k8.copy(this.boundingSphere),k8.applyMatrix4(a),t.ray.intersectsSphere(k8)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,s7),bo.multiplyMatrices(a,s7),V8.matrixWorld=bo,V8.raycast(t,Nt);for(let r=0,l=Nt.length;r<l;r++){let n=Nt[r];n.instanceId=i,n.object=this,e.push(n)}Nt.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Y4(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let a=e.morphTargetInfluences,s=a.length+1;this.morphTexture===null&&(this.morphTexture=new M7(new Float32Array(s*this.count),s,this.count,_e,a3));let i=this.morphTexture.source.data.data,r=0;for(let o=0;o<a.length;o++)r+=a[o];let l=this.geometry.morphTargetsRelative?1:1-r,n=s*t;return i[n]=l,i.set(a,n+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},h6=new o3,Rd=new W1(.5,.5),Ot=new O,H5=class{constructor(t=new e4,e=new e4,a=new e4,s=new e4,i=new e4,r=new e4){this.planes=[t,e,a,s,i,r]}set(t,e,a,s,i,r){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(a),l[3].copy(s),l[4].copy(i),l[5].copy(r),this}copy(t){let e=this.planes;for(let a=0;a<6;a++)e[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,e=N3,a=!1){let s=this.planes,i=t.elements,r=i[0],l=i[1],n=i[2],o=i[3],h=i[4],m=i[5],u=i[6],p=i[7],g=i[8],z=i[9],d=i[10],f=i[11],x=i[12],_=i[13],M=i[14],A=i[15];if(s[0].setComponents(o-r,p-h,f-g,A-x).normalize(),s[1].setComponents(o+r,p+h,f+g,A+x).normalize(),s[2].setComponents(o+l,p+m,f+z,A+_).normalize(),s[3].setComponents(o-l,p-m,f-z,A-_).normalize(),a)s[4].setComponents(n,u,d,M).normalize(),s[5].setComponents(o-n,p-u,f-d,A-M).normalize();else if(s[4].setComponents(o-n,p-u,f-d,A-M).normalize(),e===N3)s[5].setComponents(o+n,p+u,f+d,A+M).normalize();else if(e===h7)s[5].setComponents(n,u,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),h6.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),h6.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(h6)}intersectsSprite(t){h6.center.set(0,0,0);let e=Rd.distanceTo(t.center);return h6.radius=.7071067811865476+e,h6.applyMatrix4(t.matrixWorld),this.intersectsSphere(h6)}intersectsSphere(t){let e=this.planes,a=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(a)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let a=0;a<6;a++){let s=e[a];if(Ot.x=s.normal.x>0?t.max.x:t.min.x,Ot.y=s.normal.y>0?t.max.y:t.min.y,Ot.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ot)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let a=0;a<6;a++)if(e[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Co=new X1,ne=class c{constructor(){this.coordinateSystem=N3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,a=this._frustums;for(let s=0;s<e.length;s++){let i=e[s];Co.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a[s]===void 0&&(a[s]=new H5),a[s].setFromProjectionMatrix(Co,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,a=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new H5),e[s].copy(a[s]);return this._count=t._count,this}clone(){return new c().copy(this)}};var b7=class extends h3{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new I1(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oe=new O,he=new O,yo=new X1,F8=new d6,Ut=new o3,mc=new O,Ao=new O,g6=class extends e2{constructor(t=new N2,e=new b7){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,a=[0];for(let s=1,i=e.count;s<i;s++)oe.fromBufferAttribute(e,s-1),he.fromBufferAttribute(e,s),a[s]=a[s-1],a[s]+=oe.distanceTo(he);t.setAttribute("lineDistance",new w2(a,1))}else R1("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,s=this.matrixWorld,i=t.params.Line.threshold,r=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Ut.copy(a.boundingSphere),Ut.applyMatrix4(s),Ut.radius+=i,t.ray.intersectsSphere(Ut)===!1)return;yo.copy(s).invert(),F8.copy(t.ray).applyMatrix4(yo);let l=i/s.getMaxScaleOnAxis(),n=l*l,o=this.isLineSegments?2:1,h=a.index,u=a.attributes.position;if(h!==null){let p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let z=p,d=g-1;z<d;z+=o){let f=h.getX(z),x=h.getX(z+1),_=Gt(this,t,F8,n,f,x,z);_&&e.push(_)}if(this.isLineLoop){let z=h.getX(g-1),d=h.getX(p),f=Gt(this,t,F8,n,z,d,g-1);f&&e.push(f)}}else{let p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let z=p,d=g-1;z<d;z+=o){let f=Gt(this,t,F8,n,z,z+1,z);f&&e.push(f)}if(this.isLineLoop){let z=Gt(this,t,F8,n,g-1,p,g-1);z&&e.push(z)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let s=e[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let l=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=i}}}}};function Gt(c,t,e,a,s,i,r){let l=c.geometry.attributes.position;if(oe.fromBufferAttribute(l,s),he.fromBufferAttribute(l,i),e.distanceSqToSegment(oe,he,mc,Ao)>a)return;mc.applyMatrix4(c.matrixWorld);let o=t.ray.origin.distanceTo(mc);if(!(o<t.near||o>t.far))return{distance:o,point:Ao.clone().applyMatrix4(c.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:c}}var _o=new O,So=new O,X8=class extends g6{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,a=[];for(let s=0,i=e.count;s<i;s+=2)_o.fromBufferAttribute(e,s),So.fromBufferAttribute(e,s+1),a[s]=s===0?0:a[s-1],a[s+1]=a[s]+_o.distanceTo(So);t.setAttribute("lineDistance",new w2(a,1))}else R1("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},j8=class extends g6{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},w7=class extends h3{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new I1(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lo=new X1,Mc=new d6,qt=new o3,Wt=new O,v6=class extends e2{constructor(t=new N2,e=new w7){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,s=this.matrixWorld,i=t.params.Points.threshold,r=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),qt.copy(a.boundingSphere),qt.applyMatrix4(s),qt.radius+=i,t.ray.intersectsSphere(qt)===!1)return;Lo.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(Lo);let l=i/s.getMaxScaleOnAxis(),n=l*l,o=a.index,m=a.attributes.position;if(o!==null){let u=Math.max(0,r.start),p=Math.min(o.count,r.start+r.count);for(let g=u,z=p;g<z;g++){let d=o.getX(g);Wt.fromBufferAttribute(m,d),Ho(Wt,d,n,s,t,e,this)}}else{let u=Math.max(0,r.start),p=Math.min(m.count,r.start+r.count);for(let g=u,z=p;g<z;g++)Wt.fromBufferAttribute(m,g),Ho(Wt,g,n,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let s=e[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let l=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=i}}}}};function Ho(c,t,e,a,s,i,r){let l=Mc.distanceSqToPoint(c);if(l<e){let n=new O;Mc.closestPointToPoint(c,n),n.applyMatrix4(a);let o=s.ray.origin.distanceTo(n);if(o<s.near||o>s.far)return;i.push({distance:o,distanceToRay:Math.sqrt(l),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var Y8=class extends C2{constructor(t=[],e=a5,a,s,i,r,l,n,o,h){super(t,e,a,s,i,r,l,n,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var K4=class extends C2{constructor(t,e,a=a4,s,i,r,l=T0,n=T0,o,h=f4,m=1){if(h!==f4&&h!==A4)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,i,r,l,n,h,a,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new p7(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},K8=class extends K4{constructor(t,e=a4,a=a5,s,i,r=T0,l=T0,n,o=f4){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,a,s,i,r,l,n,o),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},J8=class extends C2{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},C7=class c extends N2{constructor(t=1,e=1,a=1,s=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:a,widthSegments:s,heightSegments:i,depthSegments:r};let l=this;s=Math.floor(s),i=Math.floor(i),r=Math.floor(r);let n=[],o=[],h=[],m=[],u=0,p=0;g("z","y","x",-1,-1,a,e,t,r,i,0),g("z","y","x",1,-1,a,e,-t,r,i,1),g("x","z","y",1,1,t,a,e,s,r,2),g("x","z","y",1,-1,t,a,-e,s,r,3),g("x","y","z",1,-1,t,e,a,s,i,4),g("x","y","z",-1,-1,t,e,-a,s,i,5),this.setIndex(n),this.setAttribute("position",new w2(o,3)),this.setAttribute("normal",new w2(h,3)),this.setAttribute("uv",new w2(m,2));function g(z,d,f,x,_,M,A,b,v,w,E){let S=M/v,R=A/w,k=M/2,V=A/2,D=b/2,B=v+1,q=w+1,P=0,Y=0,G=new O;for(let H=0;H<q;H++){let l1=H*R-V;for(let f1=0;f1<B;f1++){let P1=f1*S-k;G[z]=P1*x,G[d]=l1*_,G[f]=D,o.push(G.x,G.y,G.z),G[z]=0,G[d]=0,G[f]=b>0?1:-1,h.push(G.x,G.y,G.z),m.push(f1/v),m.push(1-H/w),P+=1}}for(let H=0;H<w;H++)for(let l1=0;l1<v;l1++){let f1=u+l1+B*H,P1=u+l1+B*(H+1),j=u+(l1+1)+B*(H+1),p1=u+(l1+1)+B*H;n.push(f1,P1,p1),n.push(P1,j,p1),Y+=6}l.addGroup(p,Y,E),p+=Y,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $8=class c extends N2{constructor(t=1,e=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:a,heightSegments:s};let i=t/2,r=e/2,l=Math.floor(a),n=Math.floor(s),o=l+1,h=n+1,m=t/l,u=e/n,p=[],g=[],z=[],d=[];for(let f=0;f<h;f++){let x=f*u-r;for(let _=0;_<o;_++){let M=_*m-i;g.push(M,-x,0),z.push(0,0,1),d.push(_/l),d.push(1-f/n)}}for(let f=0;f<n;f++)for(let x=0;x<l;x++){let _=x+o*f,M=x+o*(f+1),A=x+1+o*(f+1),b=x+1+o*f;p.push(_,M,b),p.push(M,A,b)}this.setIndex(p),this.setAttribute("position",new w2(g,3)),this.setAttribute("normal",new w2(z,3)),this.setAttribute("uv",new w2(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.widthSegments,t.heightSegments)}};function w6(c){let t={};for(let e in c){t[e]={};for(let a in c[e]){let s=c[e][a];if(Eo(s))s.isRenderTargetTexture?(R1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][a]=null):t[e][a]=s.clone();else if(Array.isArray(s))if(Eo(s[0])){let i=[];for(let r=0,l=s.length;r<l;r++)i[r]=s[r].clone();t[e][a]=i}else t[e][a]=s.slice();else t[e][a]=s}}return t}function O2(c){let t={};for(let e=0;e<c.length;e++){let a=w6(c[e]);for(let s in a)t[s]=a[s]}return t}function Eo(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function Dd(c){let t=[];for(let e=0;e<c.length;e++)t.push(c[e].clone());return t}function ai(c){let t=c.getRenderTarget();return t===null?c.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:t0.workingColorSpace}var Ch={clone:w6,merge:O2},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,E3=class extends h3{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=w6(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let a={};for(let s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(e.extensions=a),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let a in t.uniforms){let s=t.uniforms[a];switch(this.uniforms[a]={},s.type){case"t":this.uniforms[a].value=e[s.value]||null;break;case"c":this.uniforms[a].value=new I1().setHex(s.value);break;case"v2":this.uniforms[a].value=new W1().fromArray(s.value);break;case"v3":this.uniforms[a].value=new O().fromArray(s.value);break;case"v4":this.uniforms[a].value=new m0().fromArray(s.value);break;case"m3":this.uniforms[a].value=new G1().fromArray(s.value);break;case"m4":this.uniforms[a].value=new X1().fromArray(s.value);break;default:this.uniforms[a].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ue=class extends E3{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},f6=class extends h3{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new I1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new W1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new j4,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},t3=class extends f6{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W1(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new I1(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new I1(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new I1(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return c0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return O3('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){O3('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var me=class extends h3{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pe=class extends h3{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function S5(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function R8(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}function Bd(c){function t(s,i){return c[s]-c[i]}let e=c.length,a=new Array(e);for(let s=0;s!==e;++s)a[s]=s;return a.sort(t),a}function To(c,t,e){let a=c.length,s=new c.constructor(a);for(let i=0,r=0;r!==a;++i){let l=e[i]*t;for(let n=0;n!==t;++n)s[r++]=c[l+n]}return s}function Id(c,t,e,a){let s=1,i=c[0];for(;i!==void 0&&i[a]===void 0;)i=c[s++];if(i===void 0)return;let r=i[a];if(r!==void 0)if(Array.isArray(r))do r=i[a],r!==void 0&&(t.push(i.time),e.push(...r)),i=c[s++];while(i!==void 0);else if(r.toArray!==void 0)do r=i[a],r!==void 0&&(t.push(i.time),r.toArray(e,e.length)),i=c[s++];while(i!==void 0);else do r=i[a],r!==void 0&&(t.push(i.time),e.push(r)),i=c[s++];while(i!==void 0)}var M4=class{constructor(t,e,a,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(a),this.sampleValues=e,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,a=this._cachedIndex,s=e[a],i=e[a-1];a:{t:{let r;e:{s:if(!(t<s)){for(let l=a+2;;){if(s===void 0){if(t<i)break s;return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===l)break;if(i=s,s=e[++a],t<s)break t}r=e.length;break e}if(!(t>=i)){let l=e[1];t<l&&(a=2,i=l);for(let n=a-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===n)break;if(s=i,i=e[--a-1],t>=i)break t}r=a,a=0;break e}break a}for(;a<r;){let l=a+r>>>1;t<e[l]?r=l:a=l+1}if(s=e[a],i=e[a-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,i,s)}return this.interpolate_(a,i,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,s=this.valueSize,i=t*s;for(let r=0;r!==s;++r)e[r]=a[i+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},de=class extends M4{constructor(t,e,a,s){super(t,e,a,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,a){let s=this.parameterPositions,i=t-2,r=t+1,l=s[i],n=s[r];if(l===void 0)switch(this.getSettings_().endingStart){case zc:i=t,l=2*e-a;break;case xc:i=s.length-2,l=e+s[i]-s[i+1];break;default:i=t,l=a}if(n===void 0)switch(this.getSettings_().endingEnd){case zc:r=t,n=2*a-e;break;case xc:r=1,n=a+s[1]-s[0];break;default:r=t-1,n=e}let o=(a-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(n-a),this._offsetPrev=i*h,this._offsetNext=r*h}interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=t*l,o=n-l,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(a-e)/(s-e),z=g*g,d=z*g,f=-u*d+2*u*z-u*g,x=(1+u)*d+(-1.5-2*u)*z+(-.5+u)*g+1,_=(-1-p)*d+(1.5+p)*z+.5*g,M=p*d-p*z;for(let A=0;A!==l;++A)i[A]=f*r[h+A]+x*r[o+A]+_*r[n+A]+M*r[m+A];return i}},ge=class extends M4{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=t*l,o=n-l,h=(a-e)/(s-e),m=1-h;for(let u=0;u!==l;++u)i[u]=r[o+u]*m+r[n+u]*h;return i}},ve=class extends M4{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fe=class extends M4{interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=t*l,o=n-l,h=this.inTangents,m=this.outTangents;if(!h||!m){let g=(a-e)/(s-e),z=1-g;for(let d=0;d!==l;++d)i[d]=r[o+d]*z+r[n+d]*g;return i}let u=l*2,p=t-1;for(let g=0;g!==l;++g){let z=r[o+g],d=r[n+g],f=p*u+g*2,x=m[f],_=m[f+1],M=t*u+g*2,A=h[M],b=h[M+1],v=Od(a,e,x,A,s);i[g]=yh(v,z,_,b,d)}return i}};function yh(c,t,e,a,s){let i=1-c;return i*i*i*t+3*i*i*c*e+3*i*c*c*a+c*c*c*s}function Nd(c,t,e,a,s){let i=1-c;return 3*i*i*(e-t)+6*i*c*(a-e)+3*c*c*(s-a)}function Od(c,t,e,a,s){let i=(c-t)/(s-t);for(let r=0;r<8;r++){let l=yh(i,t,e,a,s)-c;if(Math.abs(l)<1e-10)break;let n=Nd(i,t,e,a,s);if(Math.abs(n)<1e-10)break;i=Math.max(0,Math.min(1,i-l/n))}return i}var u3=class{constructor(t,e,a,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=S5(e,this.TimeBufferType),this.values=S5(a,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,a;if(e.toJSON!==this.toJSON)a=e.toJSON(t);else{a={name:t.name,times:S5(t.times,Array),values:S5(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(a.interpolation=s),R8(t.settings)&&(a.settings={inTangents:S5(t.settings.inTangents,Array),outTangents:S5(t.settings.outTangents,Array)})}return a.type=t.ValueTypeName,a}InterpolantFactoryMethodDiscrete(t){return new ve(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ge(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new de(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fe(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case u6:e=this.InterpolantFactoryMethodDiscrete;break;case m6:e=this.InterpolantFactoryMethodLinear;break;case Kt:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return R1("KeyframeTrack:",a),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return u6;case this.InterpolantFactoryMethodLinear:return m6;case this.InterpolantFactoryMethodSmooth:return Kt;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let a=0,s=e.length;a!==s;++a)e[a]+=t;R8(this.settings)&&(Vo(this.settings.inTangents,t),Vo(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let a=0,s=e.length;a!==s;++a)e[a]*=t;R8(this.settings)&&(ko(this.settings.inTangents,t),ko(this.settings.outTangents,t))}return this}trim(t,e){let a=this.times,s=a.length,i=0,r=s-1;for(;i!==s&&a[i]<t;)++i;for(;r!==-1&&a[r]>e;)--r;if(++r,i!==0||r!==s){i>=r&&(r=Math.max(r,1),i=r-1);let l=this.getValueSize();this.times=a.slice(i,r),this.values=this.values.slice(i*l,r*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(B1("KeyframeTrack: Invalid value size in track.",this),t=!1);let a=this.times,s=this.values,i=a.length;i===0&&(B1("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let l=0;l!==i;l++){let n=a[l];if(typeof n=="number"&&isNaN(n)){B1("KeyframeTrack: Time is not a valid number.",this,l,n),t=!1;break}if(r!==null&&r>n){B1("KeyframeTrack: Out of order keys.",this,l,n,r),t=!1;break}r=n}if(s!==void 0&&Qp(s))for(let l=0,n=s.length;l!==n;++l){let o=s[l];if(isNaN(o)){B1("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),a=this.getValueSize(),s=this.getInterpolation()===Kt,i=t.length-1,r=1;for(let l=1;l<i;++l){let n=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(s)n=!0;else{let m=l*a,u=m-a,p=m+a;for(let g=0;g!==a;++g){let z=e[m+g];if(z!==e[u+g]||z!==e[p+g]){n=!0;break}}}if(n){if(l!==r){t[r]=t[l];let m=l*a,u=r*a;for(let p=0;p!==a;++p)e[u+p]=e[m+p]}++r}}if(i>0){t[r]=t[i];for(let l=i*a,n=r*a,o=0;o!==a;++o)e[n+o]=e[l+o];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*a)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),a=this.constructor,s=new a(this.name,t,e);return s.createInterpolant=this.createInterpolant,R8(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vo(c,t){for(let e=0,a=c.length;e!==a;e+=2)c[e]+=t}function ko(c,t){for(let e=0,a=c.length;e!==a;e+=2)c[e]*=t}u3.prototype.ValueTypeName="";u3.prototype.TimeBufferType=Float32Array;u3.prototype.ValueBufferType=Float32Array;u3.prototype.DefaultInterpolation=m6;var J4=class extends u3{constructor(t,e,a){super(t,e,a)}};J4.prototype.ValueTypeName="bool";J4.prototype.ValueBufferType=Array;J4.prototype.DefaultInterpolation=u6;J4.prototype.InterpolantFactoryMethodLinear=void 0;J4.prototype.InterpolantFactoryMethodSmooth=void 0;var Q8=class extends u3{constructor(t,e,a,s){super(t,e,a,s)}};Q8.prototype.ValueTypeName="color";var $4=class extends u3{constructor(t,e,a,s){super(t,e,a,s)}};$4.prototype.ValueTypeName="number";var ze=class extends M4{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=(a-e)/(s-e),o=t*l;for(let h=o+l;o!==h;o+=4)S3.slerpFlat(i,0,r,o-l,r,o,n);return i}},Q4=class extends u3{constructor(t,e,a,s){super(t,e,a,s)}InterpolantFactoryMethodLinear(t){return new ze(this.times,this.values,this.getValueSize(),t)}};Q4.prototype.ValueTypeName="quaternion";Q4.prototype.InterpolantFactoryMethodSmooth=void 0;var t5=class extends u3{constructor(t,e,a){super(t,e,a)}};t5.prototype.ValueTypeName="string";t5.prototype.ValueBufferType=Array;t5.prototype.DefaultInterpolation=u6;t5.prototype.InterpolantFactoryMethodLinear=void 0;t5.prototype.InterpolantFactoryMethodSmooth=void 0;var E5=class extends u3{constructor(t,e,a,s){super(t,e,a,s)}};E5.prototype.ValueTypeName="vector";var t9=class{constructor(t="",e=-1,a=[],s=oh){this.name=t,this.tracks=a,this.duration=e,this.blendMode=s,this.uuid=_4(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],a=t.tracks,s=1/(t.fps||1);for(let r=0,l=a.length;r!==l;++r)e.push(Gd(a[r]).scale(s));let i=new this(t.name,t.duration,e,t.blendMode);return i.uuid=t.uuid,i.userData=JSON.parse(t.userData||"{}"),i}static toJSON(t){let e=[],a=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let i=0,r=a.length;i!==r;++i)e.push(u3.toJSON(a[i]));return s}static CreateFromMorphTargetSequence(t,e,a,s){let i=e.length,r=[];for(let l=0;l<i;l++){let n=[],o=[];n.push((l+i-1)%i,l,(l+1)%i),o.push(0,1,0);let h=Bd(n);n=To(n,1,h),o=To(o,1,h),!s&&n[0]===0&&(n.push(i),o.push(o[0])),r.push(new $4(".morphTargetInfluences["+e[l].name+"]",n,o).scale(1/a))}return new this(t,-1,r)}static findByName(t,e){let a=t;if(!Array.isArray(t)){let s=t;a=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<a.length;s++)if(a[s].name===e)return a[s];return null}static CreateClipsFromMorphTargetSequences(t,e,a){let s={},i=/^([\w-]*?)([\d]+)$/;for(let l=0,n=t.length;l<n;l++){let o=t[l],h=o.name.match(i);if(h&&h.length>1){let m=h[1],u=s[m];u||(s[m]=u=[]),u.push(o)}}let r=[];for(let l in s)r.push(this.CreateFromMorphTargetSequence(l,s[l],e,a));return r}resetDuration(){let t=this.tracks,e=0;for(let a=0,s=t.length;a!==s;++a){let i=this.tracks[a];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let a=0;a<this.tracks.length;a++)t.push(this.tracks[a].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Ud(c){switch(c.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $4;case"vector":case"vector2":case"vector3":case"vector4":return E5;case"color":return Q8;case"quaternion":return Q4;case"bool":case"boolean":return J4;case"string":return t5}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+c)}function Gd(c){if(c.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ud(c.type);if(c.times===void 0){let a=[],s=[];Id(c.keys,a,s,"value"),c.times=a,c.values=s}let e;return t.parse!==void 0?e=t.parse(c):e=new t(c.name,c.times,c.values,c.interpolation),R8(c.settings)&&(e.settings={inTangents:S5(c.settings.inTangents,Float32Array),outTangents:S5(c.settings.outTangents,Float32Array)}),e}var v4={enabled:!1,files:{},add:function(c,t){this.enabled!==!1&&(Fo(c)||(this.files[c]=t))},get:function(c){if(this.enabled!==!1&&!Fo(c))return this.files[c]},remove:function(c){delete this.files[c]},clear:function(){this.files={}}};function Fo(c){try{let t=c.slice(c.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var xe=class{constructor(t,e,a){let s=this,i=!1,r=0,l=0,n,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=a,this._abortController=null,this.itemStart=function(h){l++,i===!1&&s.onStart!==void 0&&s.onStart(h,r,l),i=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,l),r===l&&(i=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),n?n(h):h},this.setURLModifier=function(h){return n=h,this},this.addHandler=function(h,m){return o.push(h,m),this},this.removeHandler=function(h){let m=o.indexOf(h);return m!==-1&&o.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=o.length;m<u;m+=2){let p=o[m],g=o[m+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new xe,b4=class{constructor(t){this.manager=t!==void 0?t:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let a=this;return new Promise(function(s,i){a.load(t,s,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};b4.DEFAULT_MATERIAL_NAME="__DEFAULT";var W4={},bc=class extends Error{constructor(t,e){super(t),this.response=e}},y7=class extends b4{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,a,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=v4.get(`file:${t}`);if(i!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(i),this.manager.itemEnd(t)},0);return}if(W4[t]!==void 0){W4[t].push({onLoad:e,onProgress:a,onError:s});return}W4[t]=[],W4[t].push({onLoad:e,onProgress:a,onError:s});let r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,n=this.responseType;fetch(r).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&R1("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let h=W4[t],m=o.body.getReader(),u=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,z=0,d=new ReadableStream({start(f){x();function x(){m.read().then(({done:_,value:M})=>{if(_)f.close();else{z+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:z,total:p});for(let b=0,v=h.length;b<v;b++){let w=h[b];w.onProgress&&w.onProgress(A)}f.enqueue(M),x()}},_=>{f.error(_)})}}});return new Response(d)}else throw new bc(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(n){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return o.json();default:if(l==="")return o.text();{let m=/charset="?([^;"\s]*)"?/i.exec(l),u=m&&m[1]?m[1].toLowerCase():void 0,p=new TextDecoder(u);return o.arrayBuffer().then(g=>p.decode(g))}}}).then(o=>{v4.add(`file:${t}`,o);let h=W4[t];delete W4[t];for(let m=0,u=h.length;m<u;m++){let p=h[m];p.onLoad&&p.onLoad(o)}}).catch(o=>{let h=W4[t];if(h===void 0)throw this.manager.itemError(t),o;delete W4[t];for(let m=0,u=h.length;m<u;m++){let p=h[m];p.onError&&p.onError(o)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var c7=new WeakMap,Me=class extends b4{constructor(t){super(t)}load(t,e,a,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=this,r=v4.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)i.manager.itemStart(t),setTimeout(function(){e&&e(r),i.manager.itemEnd(t)},0);else{let m=c7.get(r);m===void 0&&(m=[],c7.set(r,m)),m.push({onLoad:e,onError:s})}return r}let l=u7("img");function n(){h(),e&&e(this);let m=c7.get(this)||[];for(let u=0;u<m.length;u++){let p=m[u];p.onLoad&&p.onLoad(this)}c7.delete(this),i.manager.itemEnd(t)}function o(m){h(),s&&s(m),v4.remove(`image:${t}`);let u=c7.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(m)}c7.delete(this),i.manager.itemError(t),i.manager.itemEnd(t)}function h(){l.removeEventListener("load",n,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",n,!1),l.addEventListener("error",o,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),v4.add(`image:${t}`,l),i.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var e9=class extends b4{constructor(t){super(t)}load(t,e,a,s){let i=new C2,r=new Me(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(l){i.image=l,i.needsUpdate=!0,e!==void 0&&e(i)},a,s),i}},A7=class extends e2{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new I1(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var pc=new X1,Ro=new O,Do=new O,_7=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W1(512,512),this.mapType=p3,this.map=null,this.mapPass=null,this.matrix=new X1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new H5,this._frameExtents=new W1(1,1),this._viewportCount=1,this._viewports=[new m0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ro.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ro),Do.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Do),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,a,s){pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.setFromProjectionMatrix(pc,t.coordinateSystem,t.reversedDepth);let i=this._frameExtents,r=s?s.z/i.x:1,l=s?s.w/i.y:1,n=s?s.x/i.x:0,o=s?s.y/i.y:0;t.coordinateSystem===h7||t.reversedDepth?e.set(.5*r,0,0,.5*r+n,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+n,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),e.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xt=new O,jt=new S3,g4=new O,a9=class extends e2{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new X1,this.projectionMatrix=new X1,this.projectionMatrixInverse=new X1,this.coordinateSystem=N3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xt,jt,g4),g4.x===1&&g4.y===1&&g4.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xt,jt,g4.set(1,1,1)).invert()}updateWorldMatrix(t,e,a=!1){let s=super.updateWorldMatrix(t,e,a);return this.matrixWorld.decompose(Xt,jt,g4),g4.x===1&&g4.y===1&&g4.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xt,jt,g4.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_5=new O,Po=new W1,Zo=new W1,d2=class extends a9{constructor(t=50,e=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=p6*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(D8*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return p6*2*Math.atan(Math.tan(D8*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,a){_5.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_5.x,_5.y).multiplyScalar(-t/_5.z),_5.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(_5.x,_5.y).multiplyScalar(-t/_5.z)}getViewSize(t,e){return this.getViewBounds(t,Po,Zo),e.subVectors(Zo,Po)}setViewOffset(t,e,a,s,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(D8*.5*this.fov)/this.zoom,a=2*e,s=this.aspect*a,i=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let n=r.fullWidth,o=r.fullHeight;i+=r.offsetX*s/n,e-=r.offsetY*a/o,s*=r.width/n,a*=r.height/o}let l=this.filmOffset;l!==0&&(i+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wc=class extends _7{constructor(){super(new d2(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,a=p6*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,i=t.distance||e.far;(a!==e.fov||s!==e.aspect||i!==e.far)&&(e.fov=a,e.aspect=s,e.far=i,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},s9=class extends A7{constructor(t,e,a=0,s=Math.PI/3,i=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(e2.DEFAULT_UP),this.updateMatrix(),this.target=new e2,this.distance=a,this.angle=s,this.penumbra=i,this.decay=r,this.map=null,this.shadow=new wc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Cc=class extends _7{constructor(){super(new d2(90,1,.5,500)),this.isPointLightShadow=!0}},c9=class extends A7{constructor(t,e,a=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=s,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},z6=class extends a9{constructor(t=-1,e=1,a=1,s=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=a,this.bottom=s,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,a,s,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2,i=a-t,r=a+t,l=s+e,n=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=o*this.view.offsetX,r=i+o*this.view.width,l-=h*this.view.offsetY,n=l-h*this.view.height}this.projectionMatrix.makeOrthographic(i,r,l,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yc=class extends _7{constructor(){super(new z6(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},i9=class extends A7{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(e2.DEFAULT_UP),this.updateMatrix(),this.target=new e2,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var e5=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var dc=new WeakMap,r9=class extends b4{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&R1("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&R1("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,a,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=this,r=v4.get(`image-bitmap:${t}`);if(r!==void 0){if(i.manager.itemStart(t),r.then){r.then(o=>{dc.has(r)===!0?(s&&s(dc.get(r)),i.manager.itemError(t),i.manager.itemEnd(t)):(e&&e(o),i.manager.itemEnd(t))});return}setTimeout(function(){e&&e(r),i.manager.itemEnd(t)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let n=fetch(t,l).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign({},i.options,{colorSpaceConversion:"none"}))}).then(function(o){return v4.add(`image-bitmap:${t}`,o),e&&e(o),i.manager.itemEnd(t),o}).catch(function(o){s&&s(o),dc.set(n,o),v4.remove(`image-bitmap:${t}`),i.manager.itemError(t),i.manager.itemEnd(t)});v4.add(`image-bitmap:${t}`,n),i.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var i7=-90,r7=1,S7=class extends e2{constructor(t,e,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new d2(i7,r7,t,e);s.layers=this.layers,this.add(s);let i=new d2(i7,r7,t,e);i.layers=this.layers,this.add(i);let r=new d2(i7,r7,t,e);r.layers=this.layers,this.add(r);let l=new d2(i7,r7,t,e);l.layers=this.layers,this.add(l);let n=new d2(i7,r7,t,e);n.layers=this.layers,this.add(n);let o=new d2(i7,r7,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[a,s,i,r,l,n]=e;for(let o of e)this.remove(o);if(t===N3)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(t===h7)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,r,l,n,o,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let z=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(a,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(a,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(a,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(a,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(a,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),a.texture.mipmapsAutoUpdate=z,t.setRenderTarget(a,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,p),t.xr.enabled=g,a.texture.needsPMREMUpdate=!0}},be=class extends d2{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var si="\\[\\]\\.:\\/",qd=new RegExp("["+si+"]","g"),ci="[^"+si+"]",Wd="[^"+si.replace("\\.","")+"]",Xd=/((?:WC+[\/:])*)/.source.replace("WC",ci),jd=/(WCOD+)?/.source.replace("WCOD",Wd),Yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ci),Kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ci),Jd=new RegExp("^"+Xd+jd+Yd+Kd+"$"),$d=["material","materials","bones","map"],Yt=["__proto__","constructor","prototype"],Ac=class{constructor(t,e,a){let s=a||L0.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let a=this._targetGroup.nCachedObjects_,s=this._bindings[a];s!==void 0&&s.getValue(t,e)}setValue(t,e){let a=this._bindings;for(let s=this._targetGroup.nCachedObjects_,i=a.length;s!==i;++s)a[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].unbind()}},L0=class c{constructor(t,e,a){this.path=e,this.parsedPath=a||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,a){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,a):new c(t,e,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qd,"")}static parseTrackName(t){let e=Jd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=a.nodeName&&a.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let i=a.nodeName.substring(s+1);$d.indexOf(i)!==-1&&(a.nodeName=a.nodeName.substring(0,s),a.objectName=i)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(e);if(a!==void 0)return a}if(t.children){let a=function(i){for(let r=0;r<i.length;r++){let l=i[r];if(l.name===e||l.uuid===e)return l;let n=a(l.children);if(n)return n}return null},s=a(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)t[e++]=a[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,a=e.objectName,s=e.propertyName,i=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R1("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yt.includes(a)||Yt.includes(e.objectIndex)||Yt.includes(s)||Yt.includes(i)){B1("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let o=e.objectIndex;switch(a){case"materials":if(!t.material){B1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){B1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){B1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){B1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){B1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){B1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(o!==void 0){if(t[o]===void 0){B1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let r=t[s];if(r===void 0){let o=e.nodeName;B1("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let n=this.BindingType.Direct;if(i!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){B1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){B1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}if(r[i]===void 0){B1("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}n=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else r.fromArray!==void 0&&r.toArray!==void 0?(n=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(n=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[n],this.setValue=this.SetterByBindingTypeAndVersioning[n][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};L0.Composite=Ac;L0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};L0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};L0.prototype.GetterByBindingType=[L0.prototype._getValue_direct,L0.prototype._getValue_array,L0.prototype._getValue_arrayElement,L0.prototype._getValue_toArray];L0.prototype.SetterByBindingTypeAndVersioning=[[L0.prototype._setValue_direct,L0.prototype._setValue_direct_setNeedsUpdate,L0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[L0.prototype._setValue_array,L0.prototype._setValue_array_setNeedsUpdate,L0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[L0.prototype._setValue_arrayElement,L0.prototype._setValue_arrayElement_setNeedsUpdate,L0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[L0.prototype._setValue_fromArray,L0.prototype._setValue_fromArray_setNeedsUpdate,L0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var _c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,a,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,a,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let a=0;a<4;a++)this.elements[a]=t[a+e];return this}set(t,e,a,s){let i=this.elements;return i[0]=t,i[2]=e,i[1]=a,i[3]=s,this}};function ii(c,t,e,a){let s=Qd(a);switch(e){case qc:return c*t;case _e:return c*t/s.components*s.byteLength;case Se:return c*t/s.components*s.byteLength;case V5:return c*t*2/s.components*s.byteLength;case Le:return c*t*2/s.components*s.byteLength;case Wc:return c*t*3/s.components*s.byteLength;case U3:return c*t*4/s.components*s.byteLength;case He:return c*t*4/s.components*s.byteLength;case m9:case p9:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case d9:case g9:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Te:case ke:return Math.max(c,16)*Math.max(t,8)/4;case Ee:case Ve:return Math.max(c,8)*Math.max(t,8)/2;case Fe:case Re:case Pe:case Ze:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case De:case v9:case Be:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Ie:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Ne:return Math.floor((c+4)/5)*Math.floor((t+3)/4)*16;case Oe:return Math.floor((c+4)/5)*Math.floor((t+4)/5)*16;case Ue:return Math.floor((c+5)/6)*Math.floor((t+4)/5)*16;case Ge:return Math.floor((c+5)/6)*Math.floor((t+5)/6)*16;case qe:return Math.floor((c+7)/8)*Math.floor((t+4)/5)*16;case We:return Math.floor((c+7)/8)*Math.floor((t+5)/6)*16;case Xe:return Math.floor((c+7)/8)*Math.floor((t+7)/8)*16;case je:return Math.floor((c+9)/10)*Math.floor((t+4)/5)*16;case Ye:return Math.floor((c+9)/10)*Math.floor((t+5)/6)*16;case Ke:return Math.floor((c+9)/10)*Math.floor((t+7)/8)*16;case Je:return Math.floor((c+9)/10)*Math.floor((t+9)/10)*16;case $e:return Math.floor((c+11)/12)*Math.floor((t+9)/10)*16;case Qe:return Math.floor((c+11)/12)*Math.floor((t+11)/12)*16;case ta:case ea:case aa:return Math.ceil(c/4)*Math.ceil(t/4)*16;case sa:case ca:return Math.ceil(c/4)*Math.ceil(t/4)*8;case f9:case ia:return Math.ceil(c/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qd(c){switch(c){case p3:case Nc:return{byteLength:1,components:1};case T7:case Oc:case s4:return{byteLength:2,components:1};case ye:case Ae:return{byteLength:2,components:4};case a4:case Ce:case a3:return{byteLength:4,components:1};case Uc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${c}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?R1("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xh(){let c=null,t=!1,e=null,a=null;function s(i,r){a=c.requestAnimationFrame(s),e(i,r)}return{start:function(){t!==!0&&e!==null&&c!==null&&(a=c.requestAnimationFrame(s),t=!0)},stop:function(){c!==null&&c.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){c=i}}}function eg(c){let t=new WeakMap;function e(n,o){let h=n.array,m=n.usage,u=h.byteLength,p=c.createBuffer();c.bindBuffer(o,p),c.bufferData(o,h,m),n.onUploadCallback();let g;if(h instanceof Float32Array)g=c.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=c.HALF_FLOAT;else if(h instanceof Uint16Array)g=c.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=c.SHORT;else if(h instanceof Uint32Array)g=c.UNSIGNED_INT;else if(h instanceof Int32Array)g=c.INT;else if(h instanceof Int8Array)g=c.BYTE;else if(h instanceof Uint8Array)g=c.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=c.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:n.version,size:u}}function a(n,o,h){let m=o.array,u=o.updateRanges;if(c.bindBuffer(h,n),u.length===0)c.bufferSubData(h,0,m);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let z=u[p],d=u[g];d.start<=z.start+z.count+1?z.count=Math.max(z.count,d.start+d.count-z.start):(++p,u[p]=d)}u.length=p+1;for(let g=0,z=u.length;g<z;g++){let d=u[g];c.bufferSubData(h,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(n,o){return n.start-o.start}function i(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)}function r(n){n.isInterleavedBufferAttribute&&(n=n.data);let o=t.get(n);o&&(c.deleteBuffer(o.buffer),t.delete(n))}function l(n,o){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let m=t.get(n);(!m||m.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let h=t.get(n);if(h===void 0)t.set(n,e(n,o));else if(h.version<n.version){if(h.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(h.buffer,n,o),h.version=n.version}}return{get:i,remove:r,update:l}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_g=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,tv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,uv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ev=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Iv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,af=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,of=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,uf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ff=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Af=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_f=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ef=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ff=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Y1={alphahash_fragment:ag,alphahash_pars_fragment:sg,alphamap_fragment:cg,alphamap_pars_fragment:ig,alphatest_fragment:rg,alphatest_pars_fragment:lg,aomap_fragment:ng,aomap_pars_fragment:og,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:mg,beginnormal_vertex:pg,bsdfs:dg,iridescence_fragment:gg,bumpmap_pars_fragment:vg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:Mg,color_fragment:bg,color_pars_fragment:wg,color_pars_vertex:Cg,color_vertex:yg,common:Ag,defaultnormal_vertex:_g,displacementmap_pars_vertex:Sg,displacementmap_vertex:Lg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:Vg,envmap_fragment:kg,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Rg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Xg,envmap_vertex:Pg,fog_vertex:Zg,fog_pars_vertex:Bg,fog_fragment:Ig,fog_pars_fragment:Ng,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Ug,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:qg,lights_pars_begin:Wg,lights_toon_fragment:jg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Kg,lights_phong_pars_fragment:Jg,lights_physical_fragment:$g,lights_physical_pars_fragment:Qg,lights_fragment_begin:tv,lights_fragment_maps:ev,lights_fragment_end:av,lightprobes_pars_fragment:sv,logdepthbuf_fragment:cv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:lv,map_fragment:nv,map_pars_fragment:ov,map_particle_fragment:hv,map_particle_pars_fragment:uv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:pv,morphinstance_vertex:dv,morphcolor_vertex:gv,morphnormal_vertex:vv,morphtarget_pars_vertex:fv,morphtarget_vertex:zv,normal_fragment_begin:xv,normal_fragment_maps:Mv,normal_pars_fragment:bv,normal_pars_vertex:wv,normal_vertex:Cv,normalmap_pars_fragment:yv,clearcoat_normal_fragment_begin:Av,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:Sv,iridescence_pars_fragment:Lv,opaque_fragment:Hv,packing:Ev,premultiplied_alpha_fragment:Tv,project_vertex:Vv,dithering_fragment:kv,dithering_pars_fragment:Fv,roughnessmap_fragment:Rv,roughnessmap_pars_fragment:Dv,shadowmap_pars_fragment:Pv,shadowmap_pars_vertex:Zv,shadowmap_vertex:Bv,shadowmask_pars_fragment:Iv,skinbase_vertex:Nv,skinning_pars_vertex:Ov,skinning_vertex:Uv,skinnormal_vertex:Gv,specularmap_fragment:qv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:jv,transmission_fragment:Yv,transmission_pars_fragment:Kv,uv_pars_fragment:Jv,uv_pars_vertex:$v,uv_vertex:Qv,worldpos_vertex:tf,background_vert:ef,background_frag:af,backgroundCube_vert:sf,backgroundCube_frag:cf,cube_vert:rf,cube_frag:lf,depth_vert:nf,depth_frag:of,distance_vert:hf,distance_frag:uf,equirect_vert:mf,equirect_frag:pf,linedashed_vert:df,linedashed_frag:gf,meshbasic_vert:vf,meshbasic_frag:ff,meshlambert_vert:zf,meshlambert_frag:xf,meshmatcap_vert:Mf,meshmatcap_frag:bf,meshnormal_vert:wf,meshnormal_frag:Cf,meshphong_vert:yf,meshphong_frag:Af,meshphysical_vert:_f,meshphysical_frag:Sf,meshtoon_vert:Lf,meshtoon_frag:Hf,points_vert:Ef,points_frag:Tf,shadow_vert:Vf,shadow_frag:kf,sprite_vert:Ff,sprite_frag:Rf},w9=class extends L3{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let a={width:t,height:t,depth:1},s=[a,a,a,a,a,a];this.texture=new Y8(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new C7(5,5,5),i=new E3({name:"CubemapFromEquirect",uniforms:w6(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:e3,blending:x6});i.uniforms.tEquirect.value=e;let r=new L2(s,i),l=e.minFilter;return e.minFilter===y4&&(e.minFilter=g2),new S7(1,10,this).update(t,r),e.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,a=!0,s=!0){let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,a,s);t.setRenderTarget(i)}},ua=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new S7(1,10,null),this._boxMesh=new L2(new C7(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let a;return t.mapping===a5||t.mapping===T5?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=t,this.render(e,0,a),e}render(t,e,a){let s=this._boxMesh,i=this._cubeCamera;s.material=a,i.renderTarget=t,i.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),i.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ma(c,t,e){return new w9(c,{minFilter:y4,generateMipmaps:t,type:s4,colorSpace:Q2,depthBuffer:e})}function F7(c,t,e){return new E3({name:c,uniforms:t,vertexShader:Y1.cube_vert,fragmentShader:e,side:e3,blending:x6,depthTest:!1,depthWrite:!1})}function _h(c){return F7(c+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sh(c){return F7(c+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Df=256,Lh=256,Pf=512,ni=class{constructor(t){this._cubeMapGenerator=new ua(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,a=null){let s=e*9-1,i=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(x9(6/i),16),Df),l=Math.min(2*r,Lh),n=2/l,o=2/r,h=Math.max(Math.sqrt(Math.max(i*i-o*o/3-n*n/6,0)),.25*o);a!==null&&a.width!==r&&(a.dispose(),a=null),a===null&&(a=ma(r,!1,!1),a.texture.minFilter=g2);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zf());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/l),u.sourceSize.value=l,u.radius.value=r>16?Math.ceil(4*h/n):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===a5||t.mapping===T5?e[0].width||e[0].image.width:e.width/8,i=Math.min(Math.max(x9(s),Lh),Pf);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ma(i,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zf(){return F7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var C1={common:{diffuse:{value:new I1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G1},alphaMap:{value:null},alphaMapTransform:{value:new G1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G1}},envmap:{envMap:{value:null},envMapRotation:{value:new G1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G1},normalScale:{value:new W1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I1(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new I1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G1},alphaTest:{value:0},uvTransform:{value:new G1}},sprite:{diffuse:{value:new I1(16777215)},opacity:{value:1},center:{value:new W1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G1},alphaMap:{value:null},alphaMapTransform:{value:new G1},alphaTest:{value:0}}},L4={basic:{uniforms:O2([C1.common,C1.specularmap,C1.envmap,C1.aomap,C1.lightmap,C1.fog]),vertexShader:Y1.meshbasic_vert,fragmentShader:Y1.meshbasic_frag},lambert:{uniforms:O2([C1.common,C1.specularmap,C1.envmap,C1.aomap,C1.lightmap,C1.emissivemap,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.fog,C1.lights,{emissive:{value:new I1(0)},envMapIntensity:{value:1}}]),vertexShader:Y1.meshlambert_vert,fragmentShader:Y1.meshlambert_frag},phong:{uniforms:O2([C1.common,C1.specularmap,C1.envmap,C1.aomap,C1.lightmap,C1.emissivemap,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.fog,C1.lights,{emissive:{value:new I1(0)},specular:{value:new I1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y1.meshphong_vert,fragmentShader:Y1.meshphong_frag},standard:{uniforms:O2([C1.common,C1.envmap,C1.aomap,C1.lightmap,C1.emissivemap,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.roughnessmap,C1.metalnessmap,C1.fog,C1.lights,{emissive:{value:new I1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y1.meshphysical_vert,fragmentShader:Y1.meshphysical_frag},toon:{uniforms:O2([C1.common,C1.aomap,C1.lightmap,C1.emissivemap,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.gradientmap,C1.fog,C1.lights,{emissive:{value:new I1(0)}}]),vertexShader:Y1.meshtoon_vert,fragmentShader:Y1.meshtoon_frag},matcap:{uniforms:O2([C1.common,C1.bumpmap,C1.normalmap,C1.displacementmap,C1.fog,{matcap:{value:null}}]),vertexShader:Y1.meshmatcap_vert,fragmentShader:Y1.meshmatcap_frag},points:{uniforms:O2([C1.points,C1.fog]),vertexShader:Y1.points_vert,fragmentShader:Y1.points_frag},dashed:{uniforms:O2([C1.common,C1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y1.linedashed_vert,fragmentShader:Y1.linedashed_frag},depth:{uniforms:O2([C1.common,C1.displacementmap]),vertexShader:Y1.depth_vert,fragmentShader:Y1.depth_frag},normal:{uniforms:O2([C1.common,C1.bumpmap,C1.normalmap,C1.displacementmap,{opacity:{value:1}}]),vertexShader:Y1.meshnormal_vert,fragmentShader:Y1.meshnormal_frag},sprite:{uniforms:O2([C1.sprite,C1.fog]),vertexShader:Y1.sprite_vert,fragmentShader:Y1.sprite_frag},background:{uniforms:{uvTransform:{value:new G1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y1.background_vert,fragmentShader:Y1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G1}},vertexShader:Y1.backgroundCube_vert,fragmentShader:Y1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y1.cube_vert,fragmentShader:Y1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y1.equirect_vert,fragmentShader:Y1.equirect_frag},distance:{uniforms:O2([C1.common,C1.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y1.distance_vert,fragmentShader:Y1.distance_frag},shadow:{uniforms:O2([C1.lights,C1.fog,{color:{value:new I1(0)},opacity:{value:1}}]),vertexShader:Y1.shadow_vert,fragmentShader:Y1.shadow_frag}};L4.physical={uniforms:O2([L4.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G1},clearcoatNormalScale:{value:new W1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G1},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G1},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G1},sheen:{value:0},sheenColor:{value:new I1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G1},transmissionSamplerSize:{value:new W1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G1},attenuationDistance:{value:0},attenuationColor:{value:new I1(0)},specularColor:{value:new I1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G1},anisotropyVector:{value:new W1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G1}}]),vertexShader:Y1.meshphysical_vert,fragmentShader:Y1.meshphysical_frag};var oa={r:0,b:0,g:0},Bf=new X1,jh=new G1;jh.set(-1,0,0,0,1,0,0,0,1);function If(c,t,e,a,s,i){let r=new I1(0),l=s===!0?0:1,n,o,h=null,m=0,u=null,p=new WeakMap,g=null;function z(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let v=b.mapping;(v===a5||v===T5||v===o9||v===h9)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(A):b=t.get(b)}return b}function d(A){let b=A.background,v=p.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(A,v));let w=A.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==w){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new ni(c)),v.renderTarget=g.fromTexture(b,w,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function f(A){let b=!1,v=z(A);v===null?_(r,l):v&&v.isColor&&(_(v,1),b=!0);let w=c.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,i):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(c.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),c.clear(c.autoClearColor,c.autoClearDepth,c.autoClearStencil))}function x(A,b){let v=z(b);v&&v.isCubeTexture?(o===void 0&&(o=new L2(new C7(1,1,1),new E3({name:"BackgroundCubeMaterial",uniforms:w6(L4.backgroundCube.uniforms),vertexShader:L4.backgroundCube.vertexShader,fragmentShader:L4.backgroundCube.fragmentShader,side:e3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(w,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(o)),o.material.uniforms.envMap.value=v,o.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Bf.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(jh),o.material.toneMapped=t0.getTransfer(v.colorSpace)!==M0,(h!==v||m!==v.version||u!==c.toneMapping)&&(o.material.needsUpdate=!0,h=v,m=v.version,u=c.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null)):v&&v.isTexture&&(n===void 0&&(n=new L2(new $8(2,2),new E3({name:"BackgroundMaterial",uniforms:w6(L4.background.uniforms),vertexShader:L4.background.vertexShader,fragmentShader:L4.background.fragmentShader,side:w4,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),n.geometry.deleteAttribute("normal"),Object.defineProperty(n.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(n)),n.material.uniforms.t2D.value=v,n.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,n.material.toneMapped=t0.getTransfer(v.colorSpace)!==M0,v.matrixAutoUpdate===!0&&v.updateMatrix(),n.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||u!==c.toneMapping)&&(n.material.needsUpdate=!0,h=v,m=v.version,u=c.toneMapping),n.layers.enableAll(),A.unshift(n,n.geometry,n.material,0,0,null))}function _(A,b){A.getRGB(oa,ai(c)),e.buffers.color.setClear(oa.r,oa.g,oa.b,b,i)}function M(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),n!==void 0&&(n.geometry.dispose(),n.material.dispose(),n=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(A,b=1){r.set(A),l=b,_(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,_(r,l)},render:f,addToRenderList:x,dispose:M}}function Nf(c,t){let e=c.getParameter(c.MAX_VERTEX_ATTRIBS),a={},s=u(null),i=s,r=!1;function l(R,k,V,D,B){let q=!1,P=m(R,D,V,k);i!==P&&(i=P,o(i.object)),q=p(R,D,V,B),q&&g(R,D,V,B),B!==null&&t.update(B,c.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,M(R,k,V,D),B!==null&&c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function n(){return c.createVertexArray()}function o(R){return c.bindVertexArray(R)}function h(R){return c.deleteVertexArray(R)}function m(R,k,V,D){let B=D.wireframe===!0,q=a[k.id];q===void 0&&(q={},a[k.id]=q);let P=R.isInstancedMesh===!0?R.id:0,Y=q[P];Y===void 0&&(Y={},q[P]=Y);let G=Y[V.id];G===void 0&&(G={},Y[V.id]=G);let H=G[B];return H===void 0&&(H=u(n()),G[B]=H),H}function u(R){let k=[],V=[],D=[];for(let B=0;B<e;B++)k[B]=0,V[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:D,object:R,attributes:{},index:null}}function p(R,k,V,D){let B=i.attributes,q=k.attributes,P=0,Y=V.getAttributes();for(let G in Y)if(Y[G].location>=0){let l1=B[G],f1=q[G];if(f1===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(f1=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(f1=R.instanceColor)),l1===void 0||l1.attribute!==f1||f1&&l1.data!==f1.data)return!0;P++}return i.attributesNum!==P||i.index!==D}function g(R,k,V,D){let B={},q=k.attributes,P=0,Y=V.getAttributes();for(let G in Y)if(Y[G].location>=0){let l1=q[G];l1===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(l1=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(l1=R.instanceColor));let f1={};f1.attribute=l1,l1&&l1.data&&(f1.data=l1.data),B[G]=f1,P++}i.attributes=B,i.attributesNum=P,i.index=D}function z(){let R=i.newAttributes;for(let k=0,V=R.length;k<V;k++)R[k]=0}function d(R){f(R,0)}function f(R,k){let V=i.newAttributes,D=i.enabledAttributes,B=i.attributeDivisors;V[R]=1,D[R]===0&&(c.enableVertexAttribArray(R),D[R]=1),B[R]!==k&&(c.vertexAttribDivisor(R,k),B[R]=k)}function x(){let R=i.newAttributes,k=i.enabledAttributes;for(let V=0,D=k.length;V<D;V++)k[V]!==R[V]&&(c.disableVertexAttribArray(V),k[V]=0)}function _(R,k,V,D,B,q,P){P===!0?c.vertexAttribIPointer(R,k,V,B,q):c.vertexAttribPointer(R,k,V,D,B,q)}function M(R,k,V,D){z();let B=D.attributes,q=V.getAttributes(),P=k.defaultAttributeValues;for(let Y in q){let G=q[Y];if(G.location>=0){let H=B[Y];if(H===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let l1=H.normalized,f1=H.itemSize,P1=t.get(H);if(P1===void 0)continue;let j=P1.buffer,p1=P1.type,b1=P1.bytesPerElement,y1=p1===c.INT||p1===c.UNSIGNED_INT||H.gpuType===Ce;if(H.isInterleavedBufferAttribute){let d1=H.data,E1=d1.isInterleavedBuffer===!0?d1.stride:d1.itemSize,b0=H.offset;if(d1.isInstancedInterleavedBuffer||d1.isInstancedBufferAttribute){for(let _1=0;_1<G.locationSize;_1++)f(G.location+_1,d1.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=d1.meshPerAttribute*d1.count)}else for(let _1=0;_1<G.locationSize;_1++)d(G.location+_1);c.bindBuffer(c.ARRAY_BUFFER,j);for(let _1=0;_1<G.locationSize;_1++)_(G.location+_1,f1/G.locationSize,p1,l1,E1*b1,(b0+f1/G.locationSize*_1)*b1,y1)}else{if(H.isInstancedBufferAttribute){for(let d1=0;d1<G.locationSize;d1++)f(G.location+d1,H.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let d1=0;d1<G.locationSize;d1++)d(G.location+d1);c.bindBuffer(c.ARRAY_BUFFER,j);for(let d1=0;d1<G.locationSize;d1++)_(G.location+d1,f1/G.locationSize,p1,l1,f1*b1,f1/G.locationSize*d1*b1,y1)}}else if(P!==void 0){let l1=P[Y];if(l1!==void 0)switch(l1.length){case 2:c.vertexAttrib2fv(G.location,l1);break;case 3:c.vertexAttrib3fv(G.location,l1);break;case 4:c.vertexAttrib4fv(G.location,l1);break;default:c.vertexAttrib1fv(G.location,l1)}}}}x()}function A(){E();for(let R in a){let k=a[R];for(let V in k){let D=k[V];for(let B in D){let q=D[B];for(let P in q)h(q[P].object),delete q[P];delete D[B]}}delete a[R]}}function b(R){if(a[R.id]===void 0)return;let k=a[R.id];for(let V in k){let D=k[V];for(let B in D){let q=D[B];for(let P in q)h(q[P].object),delete q[P];delete D[B]}}delete a[R.id]}function v(R){for(let k in a){let V=a[k];for(let D in V){let B=V[D];if(B[R.id]===void 0)continue;let q=B[R.id];for(let P in q)h(q[P].object),delete q[P];delete B[R.id]}}}function w(R){for(let k in a){let V=a[k],D=R.isInstancedMesh===!0?R.id:0,B=V[D];if(B!==void 0){for(let q in B){let P=B[q];for(let Y in P)h(P[Y].object),delete P[Y];delete B[q]}delete V[D],Object.keys(V).length===0&&delete a[k]}}}function E(){S(),r=!0,i!==s&&(i=s,o(i.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:E,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:z,enableAttribute:d,disableUnusedAttributes:x}}function Of(c,t,e){let a;function s(n){a=n}function i(n,o){c.drawArrays(a,n,o),e.update(o,a,1)}function r(n,o,h){h!==0&&(c.drawArraysInstanced(a,n,o,h),e.update(o,a,h))}function l(n,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,n,0,o,0,h);let u=0;for(let p=0;p<h;p++)u+=o[p];e.update(u,a,1)}this.setMode=s,this.render=i,this.renderInstances=r,this.renderMultiDraw=l}function Uf(c,t,e,a){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=c.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==U3&&a.convert(v)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let w=v===s4&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==p3&&v!==a3&&!w&&a.convert(v)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_TYPE))}function n(v){if(v==="highp"){if(c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.HIGH_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.MEDIUM_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=n(o);h!==o&&(R1("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&R1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&R1("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=c.getParameter(c.MAX_TEXTURE_IMAGE_UNITS),g=c.getParameter(c.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=c.getParameter(c.MAX_TEXTURE_SIZE),d=c.getParameter(c.MAX_CUBE_MAP_TEXTURE_SIZE),f=c.getParameter(c.MAX_VERTEX_ATTRIBS),x=c.getParameter(c.MAX_VERTEX_UNIFORM_VECTORS),_=c.getParameter(c.MAX_VARYING_VECTORS),M=c.getParameter(c.MAX_FRAGMENT_UNIFORM_VECTORS),A=c.getParameter(c.MAX_SAMPLES),b=c.getParameter(c.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:n,textureFormatReadable:r,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:z,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:A,samples:b}}function Gf(c){let t=this,e=null,a=0,s=!1,i=!1,r=new e4,l=new G1,n={value:null,needsUpdate:!1};this.uniform=n,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||a!==0||s;return s=u,a=m.length,p},this.beginShadows=function(){i=!0,h(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,p){let g=m.clippingPlanes,z=m.clipIntersection,d=m.clipShadows,f=c.get(m);if(!s||g===null||g.length===0||i&&!d)i?h(null):o();else{let x=i?0:a,_=x*4,M=f.clippingState||null;n.value=M,M=h(g,u,_,p);for(let A=0;A!==_;++A)M[A]=e[A];f.clippingState=M,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=x}};function o(){n.value!==e&&(n.value=e,n.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function h(m,u,p,g){let z=m!==null?m.length:0,d=null;if(z!==0){if(d=n.value,g!==!0||d===null){let f=p+z*4,x=u.matrixWorldInverse;l.getNormalMatrix(x),(d===null||d.length<f)&&(d=new Float32Array(f));for(let _=0,M=p;_!==z;++_,M+=4)r.copy(m[_]).applyMatrix4(x,l),r.normal.toArray(d,M),d[M+3]=r.constant}n.value=d,n.needsUpdate=!0}return t.numPlanes=z,t.numIntersection=0,d}}var Hh=256,qf=3,Wf=20,Yh=256,Kh=16,Xf=3,jf=new O,Yf=new I1,pa=class c{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ua(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,a=.1,s=100,i={}){let{size:r=256,position:l=jf}=i,n=this._renderer;this._setSize(r);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=n.autoClear,u=n.autoClearColor,p=n.autoClearDepth,g=n.autoClearStencil,z=t.background;n.autoClear=!0,n.autoClearColor=!0,n.autoClearDepth=!0,n.autoClearStencil=!0,z===null&&(t.background=n.getClearColor(Yf));let d=new S7(a,s,h);return d.position.copy(l),d.update(n,t),n.autoClear=m,n.autoClearColor=u,n.autoClearDepth=p,n.autoClearStencil=g,t.background=z,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hh,x9(t))}_fromTexture(t,e){t.mapping===a5||t.mapping===T5?this._setSize(t.image.length===0?Hh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,e=ma(t,!1,!1),a=Math.log2(t)-qf;for(let s=0;s<=a;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==e||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=ma(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kf(),this._integrationMaterial=Jf());let e=this._cubeSize,a=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/Kh);for(let r=0;r<=a;r++){let l=c.lodToRoughness(r,a);if(r>a-Xf)i.roughness.value=l,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let n=l>0?Math.log2(e)+.5*Math.log2(6/(Yh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=n,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$f());let a=this._blurMaterial,s=a.uniforms,i=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=i.texture,this._cubeMapGenerator.render(t,0,a),s.envMap.value=t.texture,this._cubeMapGenerator.render(i,0,a)}};function Kf(){return F7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jf(){return F7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $f(){return F7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qf(c){let t=new WeakMap,e=new WeakMap,a=null;function s(u,p=!1){return u==null?null:p?r(u):i(u)}function i(u){if(u&&u.isTexture){let p=u.mapping;if(p===o9||p===h9)if(t.has(u)){let g=t.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let z=new w9(g.height);return z.fromEquirectangularTexture(c,u),t.set(u,z),u.addEventListener("dispose",o),l(z.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===o9||p===h9,z=p===a5||p===T5;if(g||z){let d=e.get(u),f=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return a===null&&(a=new pa(c)),d=g?a.fromEquirectangular(u,d):a.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let x=u.image;return g&&x&&x.height>0||z&&x&&n(x)?(a===null&&(a=new pa(c)),d=g?a.fromEquirectangular(u):a.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,p){return p===o9?u.mapping=a5:p===h9&&(u.mapping=T5),u}function n(u){let p=0,g=6;for(let z=0;z<g;z++)u[z]!==void 0&&p++;return p===g}function o(u){let p=u.target;p.removeEventListener("dispose",o);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:m}}function tz(c){let t={};function e(a){if(t[a]!==void 0)return t[a];let s=c.getExtension(a);return t[a]=s,s}return{has:function(a){return e(a)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(a){let s=e(a);return s===null&&O3("WebGLRenderer: "+a+" extension not supported."),s}}}function ez(c,t,e,a){let s={},i=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function l(g){n(g.target)}function n(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",l),delete s[g.id],r.unregister(g);let z=i.get(g);z&&(t.remove(z),i.delete(g)),a.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function o(g,z){return s[z.id]!==void 0||(z.addEventListener("dispose",l),s[z.id]=new WeakRef(z),r.register(z,z.id,z),e.memory.geometries++),z}function h(g){let z=g.attributes;for(let d in z)t.update(z[d],c.ARRAY_BUFFER)}function m(g){let z=g.index,d=g.attributes.position,f=0;if(d===void 0)return;let x=z!==null?z.count:d.count-1,_=d.count>=65535?v7:g7,M=new _(Math.ceil(x/3)*6,1),A=M.array;if(z!==null){let v=z.array;f=z.version;for(let w=0,E=0;w<x;w+=3){let S=v[w+0],R=v[w+1],k=v[w+2];A[E++]=S,A[E++]=R,A[E++]=R,A[E++]=k,A[E++]=k,A[E++]=S}}else{f=d.version;for(let v=0,w=0;v<x;v+=3){let E=v+0,S=v+1,R=v+2;A[w++]=E,A[w++]=S,A[w++]=S,A[w++]=R,A[w++]=R,A[w++]=E}}M.version=f;let b=i.get(g);b&&t.remove(b),i.set(g,M)}function u(g){let z=i.get(g);if(z){let d=g.index;d!==null&&z.version<d.version&&m(g)}else m(g);return i.get(g)}function p(){for(let g in s){let z=s[g].deref();z!==void 0&&n(z)}}return{get:o,update:h,getWireframeAttribute:u,dispose:p}}function az(c,t,e){let a;function s(m){a=m}let i,r;function l(m){i=m.type,r=m.bytesPerElement}function n(m,u){c.drawElements(a,u,i,m*r),e.update(u,a,1)}function o(m,u,p){p!==0&&(c.drawElementsInstanced(a,u,i,m*r,p),e.update(u,a,p))}function h(m,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,u,0,i,m,0,p);let z=0;for(let d=0;d<p;d++)z+=u[d];e.update(z,a,1)}this.setMode=s,this.setIndex=l,this.render=n,this.renderInstances=o,this.renderMultiDraw=h}function sz(c){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function a(i,r,l){switch(e.calls++,r){case c.TRIANGLES:e.triangles+=l*(i/3);break;case c.LINES:e.lines+=l*(i/2);break;case c.LINE_STRIP:e.lines+=l*(i-1);break;case c.LINE_LOOP:e.lines+=l*i;break;case c.POINTS:e.points+=l*i;break;default:B1("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:a}}function cz(c,t,e){let a=new WeakMap,s=new m0;function i(r,l,n){let o=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0,u=a.get(l);if(u===void 0||u.count!==m){let E=function(){v.dispose(),a.delete(l),l.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,z=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),z===!0&&(_=3);let M=l.attributes.position.count*_,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*A*4*m),v=new I8(b,M,A,m);v.type=a3,v.needsUpdate=!0;let w=_*4;for(let S=0;S<m;S++){let R=d[S],k=f[S],V=x[S],D=M*A*4*S;for(let B=0;B<R.count;B++){let q=B*w;p===!0&&(s.fromBufferAttribute(R,B),b[D+q+0]=s.x,b[D+q+1]=s.y,b[D+q+2]=s.z,b[D+q+3]=0),g===!0&&(s.fromBufferAttribute(k,B),b[D+q+4]=s.x,b[D+q+5]=s.y,b[D+q+6]=s.z,b[D+q+7]=0),z===!0&&(s.fromBufferAttribute(V,B),b[D+q+8]=s.x,b[D+q+9]=s.y,b[D+q+10]=s.z,b[D+q+11]=V.itemSize===4?s.w:1)}}u={count:m,texture:v,size:new W1(M,A)},a.set(l,u),l.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)n.getUniforms().setValue(c,"morphTexture",r.morphTexture,e);else{let p=0;for(let z=0;z<o.length;z++)p+=o[z];let g=l.morphTargetsRelative?1:1-p;n.getUniforms().setValue(c,"morphTargetBaseInfluence",g),n.getUniforms().setValue(c,"morphTargetInfluences",o)}n.getUniforms().setValue(c,"morphTargetsTexture",u.texture,e),n.getUniforms().setValue(c,"morphTargetsTextureSize",u.size)}return{update:i}}function iz(c,t,e,a,s){let i=new WeakMap;function r(o){let h=s.render.frame,m=o.geometry,u=t.get(o,m);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",n)===!1&&o.addEventListener("dispose",n),i.get(o)!==h&&(e.update(o.instanceMatrix,c.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,c.ARRAY_BUFFER),i.set(o,h))),o.isSkinnedMesh){let p=o.skeleton;i.get(p)!==h&&(p.update(),i.set(p,h))}return u}function l(){i=new WeakMap}function n(o){let h=o.target;h.removeEventListener("dispose",n),a.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:l}}var rz={[kc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function lz(c,t,e,a,s,i){let r=new L3(t,e,{type:c,depthBuffer:s,stencilBuffer:i,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,n=null,o=null,h=new N2;h.setAttribute("position",new w2([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new w2([0,2,0,0,2,0],2));let m=new ue({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new L2(h,m),p=new z6(-1,1,1,-1,0,1),g=null,z=null,d=!1,f,x=null,_=[],M=!1,A=performance.now();this.setSize=function(b,v){r.setSize(b,v),l!==null&&l.setSize(b,v),n!==null&&n.setSize(b,v);for(let w=0;w<_.length;w++){let E=_[w];E.setSize&&E.setSize(b,v)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let v=r.width,w=r.height;_.length>0&&l===null&&(l=new L3(v,w,{type:s4,depthBuffer:!1,stencilBuffer:!1}),n=new L3(v,w,{type:s4,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(S=>S.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&o===null&&(o=new K4(v,w),i===!0&&(o.format=A4,o.type=b6)),r.dispose(),r.depthTexture=E?o:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let S=0;S<_.length;S++){let R=_[S];R.setSize&&R.setSize(v,w),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(o)}},this.begin=function(b,v){if(d||b.toneMapping===C4&&_.length===0)return!1;if(x=v,v!==null){let w=v.width,E=v.height;(r.width!==w||r.height!==E)&&this.setSize(w,E)}return M===!1&&b.setRenderTarget(r),f=b.toneMapping,b.toneMapping=C4,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=f,d=!0;let v=performance.now(),w=(v-A)/1e3;A=v;let E=r,S=l;for(let R=0;R<_.length;R++){let k=_[R];k.enabled!==!1&&(k.render(b,S,E,w),k.needsSwap!==!1&&(E=S,S=S===l?n:l))}if(g!==b.outputColorSpace||z!==b.toneMapping){g=b.outputColorSpace,z=b.toneMapping,m.defines={},t0.getTransfer(g)===M0&&(m.defines.SRGB_TRANSFER="");let R=rz[z];R&&(m.defines[R]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(x),b.render(u,p),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),n!==null&&n.dispose(),o!==null&&o.dispose(),h.dispose(),m.dispose()}}var Jh=new C2,$h=new K4(1,1),Qh=new K8(1),tu=new I8,eu=new le,au=new Y8,Eh=[],Th=[],Vh=new Float32Array(16),kh=new Float32Array(9),Fh=new Float32Array(4);function R7(c,t,e){let a=c[0];if(a<=0||a>0)return c;let s=t*e,i=Eh[s];if(i===void 0&&(i=new Float32Array(s),Eh[s]=i),t!==0){a.toArray(i,0);for(let r=1,l=0;r!==t;++r)l+=e,c[r].toArray(i,l)}return i}function v2(c,t){if(c.length!==t.length)return!1;for(let e=0,a=c.length;e<a;e++)if(c[e]!==t[e])return!1;return!0}function f2(c,t){for(let e=0,a=t.length;e<a;e++)c[e]=t[e]}function ga(c,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let a=0;a!==t;++a)e[a]=c.allocateTextureUnit();return e}function nz(c,t){let e=this.cache;e[0]!==t&&(c.uniform1f(this.addr,t),e[0]=t)}function oz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(v2(e,t))return;c.uniform2fv(this.addr,t),f2(e,t)}}function hz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(c.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(v2(e,t))return;c.uniform3fv(this.addr,t),f2(e,t)}}function uz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(v2(e,t))return;c.uniform4fv(this.addr,t),f2(e,t)}}function mz(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(v2(e,t))return;c.uniformMatrix2fv(this.addr,!1,t),f2(e,t)}else{if(v2(e,a))return;Fh.set(a),c.uniformMatrix2fv(this.addr,!1,Fh),f2(e,a)}}function pz(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(v2(e,t))return;c.uniformMatrix3fv(this.addr,!1,t),f2(e,t)}else{if(v2(e,a))return;kh.set(a),c.uniformMatrix3fv(this.addr,!1,kh),f2(e,a)}}function dz(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(v2(e,t))return;c.uniformMatrix4fv(this.addr,!1,t),f2(e,t)}else{if(v2(e,a))return;Vh.set(a),c.uniformMatrix4fv(this.addr,!1,Vh),f2(e,a)}}function gz(c,t){let e=this.cache;t=Number(t),e[0]!==t&&(c.uniform1i(this.addr,t),e[0]=t)}function vz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(v2(e,t))return;c.uniform2iv(this.addr,t),f2(e,t)}}function fz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(v2(e,t))return;c.uniform3iv(this.addr,t),f2(e,t)}}function zz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(v2(e,t))return;c.uniform4iv(this.addr,t),f2(e,t)}}function xz(c,t){let e=this.cache;e[0]!==t&&(c.uniform1ui(this.addr,t),e[0]=t)}function Mz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(v2(e,t))return;c.uniform2uiv(this.addr,t),f2(e,t)}}function bz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(v2(e,t))return;c.uniform3uiv(this.addr,t),f2(e,t)}}function wz(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(v2(e,t))return;c.uniform4uiv(this.addr,t),f2(e,t)}}function va(c){return c.version===0&&(c.compareFunction=Kc,c.needsUpdate=!0),c}function Cz(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s);let i;this.type===c.SAMPLER_2D_SHADOW?i=va($h):i=Jh,e.setTexture2D(t||i,s)}function yz(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s),e.setTexture3D(t||eu,s)}function Az(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s);let i;this.type===c.SAMPLER_CUBE_SHADOW?i=va(Qh):i=au,e.setTextureCube(t||i,s)}function _z(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s),e.setTexture2DArray(t||tu,s)}function Sz(c){switch(c){case 5126:return nz;case 35664:return oz;case 35665:return hz;case 35666:return uz;case 35674:return mz;case 35675:return pz;case 35676:return dz;case 5124:case 35670:return gz;case 35667:case 35671:return vz;case 35668:case 35672:return fz;case 35669:case 35673:return zz;case 5125:return xz;case 36294:return Mz;case 36295:return bz;case 36296:return wz;case 35678:case 36198:case 36298:case 36306:case 35682:return Cz;case 35679:case 36299:case 36307:return yz;case 35680:case 36300:case 36308:case 36293:return Az;case 36289:case 36303:case 36311:case 36292:return _z}}function Lz(c,t){c.uniform1fv(this.addr,t)}function Hz(c,t){let e=R7(t,this.size,2);c.uniform2fv(this.addr,e)}function Ez(c,t){let e=R7(t,this.size,3);c.uniform3fv(this.addr,e)}function Tz(c,t){let e=R7(t,this.size,4);c.uniform4fv(this.addr,e)}function Vz(c,t){let e=R7(t,this.size,4);c.uniformMatrix2fv(this.addr,!1,e)}function kz(c,t){let e=R7(t,this.size,9);c.uniformMatrix3fv(this.addr,!1,e)}function Fz(c,t){let e=R7(t,this.size,16);c.uniformMatrix4fv(this.addr,!1,e)}function Rz(c,t){c.uniform1iv(this.addr,t)}function Dz(c,t){c.uniform2iv(this.addr,t)}function Pz(c,t){c.uniform3iv(this.addr,t)}function Zz(c,t){c.uniform4iv(this.addr,t)}function Bz(c,t){c.uniform1uiv(this.addr,t)}function Iz(c,t){c.uniform2uiv(this.addr,t)}function Nz(c,t){c.uniform3uiv(this.addr,t)}function Oz(c,t){c.uniform4uiv(this.addr,t)}function Uz(c,t,e){let a=this.cache,s=t.length,i=ga(e,s);v2(a,i)||(c.uniform1iv(this.addr,i),f2(a,i));let r;this.type===c.SAMPLER_2D_SHADOW?r=va($h):r=Jh;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||r,i[l])}function Gz(c,t,e){let a=this.cache,s=t.length,i=ga(e,s);v2(a,i)||(c.uniform1iv(this.addr,i),f2(a,i));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||eu,i[r])}function qz(c,t,e){let a=this.cache,s=t.length,i=ga(e,s);v2(a,i)||(c.uniform1iv(this.addr,i),f2(a,i));let r;this.type===c.SAMPLER_CUBE_SHADOW?r=va(Qh):r=au;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||r,i[l])}function Wz(c,t,e){let a=this.cache,s=t.length,i=ga(e,s);v2(a,i)||(c.uniform1iv(this.addr,i),f2(a,i));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||tu,i[r])}function Xz(c){switch(c){case 5126:return Lz;case 35664:return Hz;case 35665:return Ez;case 35666:return Tz;case 35674:return Vz;case 35675:return kz;case 35676:return Fz;case 5124:case 35670:return Rz;case 35667:case 35671:return Dz;case 35668:case 35672:return Pz;case 35669:case 35673:return Zz;case 5125:return Bz;case 36294:return Iz;case 36295:return Nz;case 36296:return Oz;case 35678:case 36198:case 36298:case 36306:case 35682:return Uz;case 35679:case 36299:case 36307:return Gz;case 35680:case 36300:case 36308:case 36293:return qz;case 36289:case 36303:case 36311:case 36292:return Wz}}var oi=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.setValue=Sz(e.type)}},hi=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xz(e.type)}},ui=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,a){let s=this.seq;for(let i=0,r=s.length;i!==r;++i){let l=s[i];l.setValue(t,e[l.id],a)}}},ri=/(\w+)(\])?(\[|\.)?/g;function Rh(c,t){c.seq.push(t),c.map[t.id]=t}function jz(c,t,e){let a=c.name,s=a.length;for(ri.lastIndex=0;;){let i=ri.exec(a),r=ri.lastIndex,l=i[1],n=i[2]==="]",o=i[3];if(n&&(l=l|0),o===void 0||o==="["&&r+2===s){Rh(e,o===void 0?new oi(l,c,t):new hi(l,c,t));break}else{let m=e.map[l];m===void 0&&(m=new ui(l),Rh(e,m)),e=m}}}var k7=class{constructor(t,e){this.seq=[],this.map={};let a=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<a;++r){let l=t.getActiveUniform(e,r),n=t.getUniformLocation(e,l.name);jz(l,n,this)}let s=[],i=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):i.push(r);s.length>0&&(this.seq=s.concat(i))}setValue(t,e,a,s){let i=this.map[e];i!==void 0&&i.setValue(t,a,s)}setOptional(t,e,a){let s=e[a];s!==void 0&&this.setValue(t,a,s)}static upload(t,e,a,s){for(let i=0,r=e.length;i!==r;++i){let l=e[i],n=a[l.id];n.needsUpdate!==!1&&l.setValue(t,n.value,s)}}static seqWithValue(t,e){let a=[];for(let s=0,i=t.length;s!==i;++s){let r=t[s];r.id in e&&a.push(r)}return a}};function Dh(c,t,e){let a=c.createShader(t);return c.shaderSource(a,e),c.compileShader(a),a}var Yz=37297,Kz=0;function Jz(c,t){let e=c.split(`
`),a=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=s;r<i;r++){let l=r+1;a.push(`${l===t?">":" "} ${l}: ${e[r]}`)}return a.join(`
`)}var Ph=new G1;function $z(c){t0._getMatrix(Ph,t0.workingColorSpace,c);let t=`mat3( ${Ph.elements.map(e=>e.toFixed(4))} )`;switch(t0.getTransfer(c)){case Z8:return[t,"LinearTransferOETF"];case M0:return[t,"sRGBTransferOETF"];default:return R1("WebGLProgram: Unsupported color space: ",c),[t,"LinearTransferOETF"]}}function Zh(c,t,e){let a=c.getShaderParameter(t,c.COMPILE_STATUS),i=(c.getShaderInfoLog(t)||"").trim();if(a&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let l=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Jz(c.getShaderSource(t),l)}else return i}function Qz(c,t){let e=$z(t);return[`vec4 ${c}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tx={[kc]:"Linear",[Fc]:"Reinhard",[Rc]:"Cineon",[Dc]:"ACESFilmic",[Zc]:"AgX",[Bc]:"Neutral",[Pc]:"Custom"};function ex(c,t){let e=tx[t];return e===void 0?(R1("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+c+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+c+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ha=new O;function ax(){t0.getLuminanceCoefficients(ha);let c=ha.x.toFixed(4),t=ha.y.toFixed(4),e=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${c}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(c){return[c.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",c.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(b9).join(`
`)}function cx(c){let t=[];for(let e in c){let a=c[e];a!==!1&&t.push("#define "+e+" "+a)}return t.join(`
`)}function ix(c,t){let e={},a=c.getProgramParameter(t,c.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){let i=c.getActiveAttrib(t,s),r=i.name,l=1;i.type===c.FLOAT_MAT2&&(l=2),i.type===c.FLOAT_MAT3&&(l=3),i.type===c.FLOAT_MAT4&&(l=4),e[r]={type:i.type,location:c.getAttribLocation(t,r),locationSize:l}}return e}function b9(c){return c!==""}function Bh(c,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return c.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ih(c,t){return c.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mi(c){return c.replace(rx,lx)}function lx(c,t){let e=Y1[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mi(e)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(c){return c.replace(nx,ox)}function ox(c,t,e,a){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function Oh(c){let t=`precision ${c.precision} float;
	precision ${c.precision} int;
	precision ${c.precision} sampler2D;
	precision ${c.precision} samplerCube;
	precision ${c.precision} sampler3D;
	precision ${c.precision} sampler2DArray;
	precision ${c.precision} sampler2DShadow;
	precision ${c.precision} samplerCubeShadow;
	precision ${c.precision} sampler2DArrayShadow;
	precision ${c.precision} isampler2D;
	precision ${c.precision} isampler3D;
	precision ${c.precision} isamplerCube;
	precision ${c.precision} isampler2DArray;
	precision ${c.precision} usampler2D;
	precision ${c.precision} usampler3D;
	precision ${c.precision} usamplerCube;
	precision ${c.precision} usampler2DArray;
	`;return c.precision==="highp"?t+=`
#define HIGH_PRECISION`:c.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:c.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hx={[l9]:"SHADOWMAP_TYPE_PCF",[L7]:"SHADOWMAP_TYPE_VSM"};function ux(c){return hx[c.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mx={[T5]:"ENVMAP_MODE_REFRACTION"};function px(c){return c.envMap===!1?"ENVMAP_MODE_REFLECTION":mx[c.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dx={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[lh]:"ENVMAP_BLENDING_ADD"};function gx(c){return c.envMap===!1?"ENVMAP_BLENDING_NONE":dx[c.combine]||"ENVMAP_BLENDING_NONE"}function vx(c,t,e,a){let s=c.getContext(),i=e.defines,r=e.vertexShader,l=e.fragmentShader,n=ux(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=px(e),m=gx(e),u=sx(e),p=cx(i),g=s.createProgram(),z,d,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(z=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(b9).join(`
`),z.length>0&&(z+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(b9).join(`
`),d.length>0&&(d+=`
`)):(z=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+n:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(b9).join(`
`),d=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+n:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==C4?"#define TONE_MAPPING":"",e.toneMapping!==C4?Y1.tonemapping_pars_fragment:"",e.toneMapping!==C4?ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Y1.colorspace_pars_fragment,Qz("linearToOutputTexel",e.outputColorSpace),ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(b9).join(`
`)),r=mi(r),r=Bh(r,e),r=Ih(r,e),l=mi(l),l=Bh(l,e),l=Ih(l,e),r=Nh(r),l=Nh(l),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,z=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+z,d=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=f+z+r,_=f+d+l,M=Dh(s,s.VERTEX_SHADER,x),A=Dh(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(S){if(c.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(A)||"",D=R.trim(),B=k.trim(),q=V.trim(),P=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof c.debug.onShaderError=="function")c.debug.onShaderError(s,g,M,A);else{let G=Zh(s,M,"vertex"),H=Zh(s,A,"fragment");B1("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+G+`
`+H)}else D!==""?R1("WebGLProgram: Program Info Log:",D):(B===""||q==="")&&(Y=!1);Y&&(S.diagnostics={runnable:P,programLog:D,vertexShader:{log:B,prefix:z},fragmentShader:{log:q,prefix:d}})}s.deleteShader(M),s.deleteShader(A),v=new k7(s,g),w=ix(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,Yz)),E},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kz++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var fx=0,pi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,a){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let a of e)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,a=e.get(t);return a===void 0&&(a=new Set,e.set(t,a)),a}_getShaderStage(t){let e=this.shaderCache,a=e.get(t);return a===void 0&&(a=new di(t),e.set(t,a)),a}},di=class{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}};function zx(c){return c===V5||c===v9||c===f9}function xx(c,t,e,a,s,i){let r=new N8,l=new pi,n=new Set,o=[],h=new Map,m=a.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return n.add(v),v===0?"uv":`uv${v}`}function g(v,w,E,S,R,k){let V=S.fog,D=R.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,P=t.get(v.envMap||B,q),Y=u[v.type],G=a.precision;v.precision!==null&&(G=a.getMaxPrecision(v.precision),G!==v.precision&&R1("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,l1=H!==void 0?H.length:0,f1=0;D.morphAttributes.position!==void 0&&(f1=1),D.morphAttributes.normal!==void 0&&(f1=2),D.morphAttributes.color!==void 0&&(f1=3);let P1,j,p1,b1;if(Y){let t1=L4[Y];P1=t1.vertexShader,j=t1.fragmentShader}else{P1=v.vertexShader,j=v.fragmentShader;let t1=l.getVertexShaderStage(v),z1=l.getFragmentShaderStage(v);l.update(v,t1,z1),p1=t1.id,b1=z1.id}let y1=c.getRenderTarget(),d1=c.state.buffers.depth.getReversed(),E1=R.isInstancedMesh===!0,b0=R.isBatchedMesh===!0,_1=!!v.map,q1=!!v.matcap,k1=!!P,F1=k1&&P.isPMREMTexture===!0,p0=!!v.aoMap,r0=!!v.lightMap,K=!!v.bumpMap&&v.wireframe===!1,a0=!!v.normalMap,$0=!!v.displacementMap,H0=!!v.emissiveMap,l0=!!v.metalnessMap,G0=!!v.roughnessMap,Q0=v.anisotropy>0,Z=v.clearcoat>0,v0=v.diffuseRoughness>0,h0=v.dispersion>0,U1=v.retroreflectivity>0,u1=v.iridescence>0,d0=v.sheen>0,V1=v.transmission>0,Z1=Q0&&!!v.anisotropyMap,L=Z&&!!v.clearcoatMap,C=Z&&!!v.clearcoatNormalMap,I=Z&&!!v.clearcoatRoughnessMap,c1=v0&&!!v.diffuseRoughnessMap,e1=u1&&!!v.iridescenceMap,m1=u1&&!!v.iridescenceThicknessMap,g1=d0&&!!v.sheenColorMap,U=d0&&!!v.sheenRoughnessMap,$=!!v.specularMap,h1=!!v.specularColorMap,w1=!!v.specularIntensityMap,T=V1&&!!v.transmissionMap,J=V1&&!!v.thicknessMap,i1=!!v.gradientMap,n1=!!v.alphaMap,v1=v.alphaTest>0,a1=!!v.alphaHash,o1=!!v.extensions,Q=C4;v.toneMapped&&(y1===null||y1.isXRRenderTarget===!0)&&(Q=c.toneMapping);let s1=F1?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,r1={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:P1,fragmentShader:j,defines:v.defines,customVertexShaderID:p1,customFragmentShaderID:b1,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:b0,batchingColor:b0&&R._colorsTexture!==null,instancing:E1,instancingColor:E1&&R.instanceColor!==null,instancingMorph:E1&&R.morphTexture!==null,outputColorSpace:y1===null?c.outputColorSpace:y1.isXRRenderTarget===!0?y1.texture.colorSpace:t0.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:_1,matcap:q1,envMap:k1,envMapMode:k1&&P.mapping,envMapPMREM:F1,envMapMaxLod:F1?s1.length-1:null,envMapSize:F1?s1[0].width:null,aoMap:p0,lightMap:r0,bumpMap:K,normalMap:a0,displacementMap:$0,emissiveMap:H0,normalMapObjectSpace:a0&&v.normalMapType===uh,normalMapTangentSpace:a0&&v.normalMapType===ra,packedNormalMap:a0&&v.normalMapType===ra&&zx(v.normalMap.format),metalnessMap:l0,roughnessMap:G0,anisotropy:Q0,anisotropyMap:Z1,clearcoat:Z,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:I,diffuseRoughness:v0,diffuseRoughnessMap:c1,dispersion:h0,retroreflection:U1,iridescence:u1,iridescenceMap:e1,iridescenceThicknessMap:m1,sheen:d0,sheenColorMap:g1,sheenRoughnessMap:U,specularMap:$,specularColorMap:h1,specularIntensityMap:w1,transmission:V1,transmissionMap:T,thicknessMap:J,gradientMap:i1,opaque:v.transparent===!1&&v.blending===H7&&v.alphaToCoverage===!1,alphaMap:n1,alphaTest:v1,alphaHash:a1,combine:v.combine,mapUv:_1&&p(v.map.channel),aoMapUv:p0&&p(v.aoMap.channel),lightMapUv:r0&&p(v.lightMap.channel),bumpMapUv:K&&p(v.bumpMap.channel),normalMapUv:a0&&p(v.normalMap.channel),displacementMapUv:$0&&p(v.displacementMap.channel),emissiveMapUv:H0&&p(v.emissiveMap.channel),metalnessMapUv:l0&&p(v.metalnessMap.channel),roughnessMapUv:G0&&p(v.roughnessMap.channel),anisotropyMapUv:Z1&&p(v.anisotropyMap.channel),clearcoatMapUv:L&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:c1&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:e1&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:m1&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:g1&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(v.sheenRoughnessMap.channel),specularMapUv:$&&p(v.specularMap.channel),specularColorMapUv:h1&&p(v.specularColorMap.channel),specularIntensityMapUv:w1&&p(v.specularIntensityMap.channel),transmissionMapUv:T&&p(v.transmissionMap.channel),thicknessMapUv:J&&p(v.thicknessMap.channel),alphaMapUv:n1&&p(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(a0||Q0),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(_1||n1),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&a0===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:d1,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:l1,morphTextureStride:f1,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(t1=>t1.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:v.dithering,shadowMapEnabled:c.shadowMap.enabled&&E.length>0,shadowMapType:c.shadowMap.type,toneMapping:Q,decodeVideoTexture:_1&&v.map.isVideoTexture===!0&&t0.getTransfer(v.map.colorSpace)===M0,decodeVideoTextureEmissive:H0&&v.emissiveMap.isVideoTexture===!0&&t0.getTransfer(v.emissiveMap.colorSpace)===M0,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===m3,flipSided:v.side===e3,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:o1&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(o1&&v.extensions.multiDraw===!0||b0)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return r1.vertexUv1s=n.has(1),r1.vertexUv2s=n.has(2),r1.vertexUv3s=n.has(3),n.clear(),r1}function z(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)w.push(E),w.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(d(w,v),f(w,v)),w.push(v.customProgramCacheKey),w.join()}function d(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function f(v,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function x(v){let w=u[v.type],E;if(w){let S=L4[w];E=Ch.clone(S.uniforms)}else E=v.uniforms;return E}function _(v,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new vx(c,w,v,s),o.push(E),h.set(w,E)),E}function M(v){if(--v.usedTimes===0){let w=o.indexOf(v);o[w]=o[o.length-1],o.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){l.remove(v)}function b(){l.dispose()}return{getParameters:g,getProgramCacheKey:z,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:A,programs:o,dispose:b}}function Mx(){let c=new WeakMap;function t(r){return c.has(r)}function e(r){let l=c.get(r);return l===void 0&&(l={},c.set(r,l)),l}function a(r){c.delete(r)}function s(r,l,n){c.get(r)[l]=n}function i(){c=new WeakMap}return{has:t,get:e,remove:a,update:s,dispose:i}}function bx(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.material.id!==t.material.id?c.material.id-t.material.id:c.materialVariant!==t.materialVariant?c.materialVariant-t.materialVariant:c.z!==t.z?c.z-t.z:c.id-t.id}function Uh(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.z!==t.z?t.z-c.z:c.id-t.id}function Gh(){let c=[],t=0,e=[],a=[],s=[];function i(){t=0,e.length=0,a.length=0,s.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,z,d,f){let x=c[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:r(u),groupOrder:z,renderOrder:u.renderOrder,z:d,group:f},c[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=r(u),x.groupOrder=z,x.renderOrder=u.renderOrder,x.z=d,x.group=f),t++,x}function n(u,p,g,z,d,f,x){x.reversedDepth===!0&&(d=-d);let _=l(u,p,g,z,d,f);g.transmission>0?a.push(_):g.transparent===!0?s.push(_):e.push(_)}function o(u,p,g,z,d,f){let x=l(u,p,g,z,d,f);g.transmission>0?a.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,p){e.length>1&&e.sort(u||bx),a.length>1&&a.sort(p||Uh),s.length>1&&s.sort(p||Uh)}function m(){for(let u=t,p=c.length;u<p;u++){let g=c[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:a,transparent:s,init:i,push:n,unshift:o,finish:m,sort:h}}function wx(){let c=new WeakMap;function t(a,s){let i=c.get(a),r;return i===void 0?(r=new Gh,c.set(a,[r])):s>=i.length?(r=new Gh,i.push(r)):r=i[s],r}function e(){c=new WeakMap}return{get:t,dispose:e}}function Cx(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new I1};break;case"SpotLight":e={position:new O,direction:new O,color:new I1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new I1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new I1,groundColor:new I1};break;case"RectAreaLight":e={color:new I1,position:new O,halfWidth:new O,halfHeight:new O};break}return c[t.id]=e,e}}}function yx(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W1,shadowCameraNear:1,shadowCameraFar:1e3};break}return c[t.id]=e,e}}}var Ax=0;function _x(c,t){return(t.castShadow?2:0)-(c.castShadow?2:0)+(t.map?1:0)-(c.map?1:0)}function Sx(c){let t=new Cx,e=yx(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,i=new X1,r=new X1;function l(o){let h=0,m=0,u=0,p=0,g=0,z=0,d=0,f=0,x=0,_=0,M=0,A=0,b=0,v=0,w=0,E=0;o.sort(_x);for(let R=0,k=o.length;R<k;R++){let V=o[R],D=V.color,B=V.intensity,q=V.distance,P=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===V5?P=V.shadow.map.texture:P=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=D.r*B,m+=D.g*B,u+=D.b*B;else if(V.isSunLight){let Y=t.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let G=V.shadow,H=e.get(V);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),a.sunShadow[g]=H,a.sunShadowMap[g]=P;let l1=G.getViewportCount();for(let f1=0;f1<l1;f1++)a.sunShadowMatrix[z+f1]=G.getMatrix(f1),a.sunShadowCascade[z+f1]=G._cascadeData[f1];z+=l1,g++}a.sun[p]=Y,p++}else if(V.isDirectionalLight){let Y=t.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let G=V.shadow,H=e.get(V);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,a.directionalShadow[d]=H,a.directionalShadowMap[d]=P,a.directionalShadowMatrix[d]=V.shadow.matrix,A++}a.directional[d]=Y,d++}else if(V.isSpotLight){let Y=t.get(V);Y.position.setFromMatrixPosition(V.matrixWorld),Y.color.copy(D).multiplyScalar(B),Y.distance=q,Y.coneCos=Math.cos(V.angle),Y.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Y.decay=V.decay,a.spot[x]=Y;let G=V.shadow;if(V.map&&(a.spotLightMap[w]=V.map,w++,G.updateMatrices(V),V.castShadow&&E++),a.spotLightMatrix[x]=G.matrix,V.castShadow){let H=e.get(V);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,a.spotShadow[x]=H,a.spotShadowMap[x]=P,v++}x++}else if(V.isRectAreaLight){let Y=t.get(V);Y.color.copy(D).multiplyScalar(B),Y.halfWidth.set(V.width*.5,0,0),Y.halfHeight.set(0,V.height*.5,0),a.rectArea[_]=Y,_++}else if(V.isPointLight){let Y=t.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),Y.distance=V.distance,Y.decay=V.decay,V.castShadow){let G=V.shadow,H=e.get(V);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,a.pointShadow[f]=H,a.pointShadowMap[f]=P,a.pointShadowMatrix[f]=V.shadow.matrix,b++}a.point[f]=Y,f++}else if(V.isHemisphereLight){let Y=t.get(V);Y.skyColor.copy(V.color).multiplyScalar(B),Y.groundColor.copy(V.groundColor).multiplyScalar(B),a.hemi[M]=Y,M++}}_>0&&(c.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=C1.LTC_FLOAT_1,a.rectAreaLTC2=C1.LTC_FLOAT_2):(a.rectAreaLTC1=C1.LTC_HALF_1,a.rectAreaLTC2=C1.LTC_HALF_2)),a.ambient[0]=h,a.ambient[1]=m,a.ambient[2]=u;let S=a.hash;(S.sunLength!==p||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==x||S.rectAreaLength!==_||S.hemiLength!==M||S.numSunShadows!==g||S.numDirectionalShadows!==A||S.numPointShadows!==b||S.numSpotShadows!==v||S.numSpotMaps!==w)&&(a.sun.length=p,a.directional.length=d,a.spot.length=x,a.rectArea.length=_,a.point.length=f,a.hemi.length=M,a.sunShadow.length=g,a.sunShadowMap.length=g,a.sunShadowMatrix.length=z,a.sunShadowCascade.length=z,a.directionalShadow.length=A,a.directionalShadowMap.length=A,a.directionalShadowMatrix.length=A,a.pointShadow.length=b,a.pointShadowMap.length=b,a.pointShadowMatrix.length=b,a.spotShadow.length=v,a.spotShadowMap.length=v,a.spotLightMatrix.length=v+w-E,a.spotLightMap.length=w,a.numSpotLightShadowsWithMaps=E,S.sunLength=p,S.directionalLength=d,S.pointLength=f,S.spotLength=x,S.rectAreaLength=_,S.hemiLength=M,S.numSunShadows=g,S.numDirectionalShadows=A,S.numPointShadows=b,S.numSpotShadows=v,S.numSpotMaps=w,a.version=Ax++)}function n(o,h){let m=0,u=0,p=0,g=0,z=0,d=0,f=h.matrixWorldInverse;for(let x=0,_=o.length;x<_;x++){let M=o[x];if(M.isSunLight){let A=a.sun[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),m++}else if(M.isDirectionalLight){let A=a.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(M.isSpotLight){let A=a.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let A=a.rectArea[z];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),r.identity(),i.copy(M.matrixWorld),i.premultiply(f),r.extractRotation(i),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),z++}else if(M.isPointLight){let A=a.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let A=a.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(f),d++}}}return{setup:l,setupView:n,state:a}}function qh(c){let t=new Sx(c),e=[],a=[],s=[];function i(m){h.camera=m,e.length=0,a.length=0,s.length=0}function r(m){m.isLightProbeGrid?s.push(m):e.push(m)}function l(m){a.push(m)}function n(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function o(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:a,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:h,setupLights:n,setupLightsView:o,pushLight:r,pushShadow:l}}function Lx(c){let t=new WeakMap;function e(s,i=0){let r=t.get(s),l;return r===void 0?(l=new qh(c),t.set(s,[l])):i>=r.length?(l=new qh(c),r.push(l)):l=r[i],l}function a(){t=new WeakMap}return{get:e,dispose:a}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Vx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Wh=new X1,M9=new O,li=new O;function kx(c,t,e){let a=new H5,s=new W1,i=new W1,r=new m0,l=new me,n=new pe,o={},h=e.maxTextureSize,m={[w4]:e3,[e3]:w4,[m3]:m3},u=new E3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W1},radius:{value:4}},vertexShader:Hx,fragmentShader:Ex}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new N2;g.setAttribute("position",new S2(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let z=new L2(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=l9;let f=this.type;this.render=function(b,v,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===No&&(R1("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=l9);let E=c.getRenderTarget(),S=c.getActiveCubeFace(),R=c.getActiveMipmapLevel(),k=c.state;k.setBlending(x6),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=f!==this.type;V&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=b.length;D<B;D++){let q=b[D],P=q.shadow;if(P===void 0){R1("WebGLShadowMap:",q,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let Y=P.getFrameExtents();s.multiply(Y),i.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(i.x=Math.floor(h/Y.x),s.x=i.x*Y.x,P.mapSize.x=i.x),s.y>h&&(i.y=Math.floor(h/Y.y),s.y=i.y*Y.y,P.mapSize.y=i.y));let G=c.state.buffers.depth.getReversed();if(P.camera._reversedDepth=G,P.map===null||V===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===L7){if(q.isPointLight){R1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new L3(s.x,s.y,{format:V5,type:s4,minFilter:g2,magFilter:g2,generateMipmaps:!1}),P.map.texture.name=q.name+".shadowMap",P.map.depthTexture=new K4(s.x,s.y,a3),P.map.depthTexture.name=q.name+".shadowMapDepth",P.map.depthTexture.format=f4,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=T0,P.map.depthTexture.magFilter=T0}else q.isPointLight?(P.map=new w9(s.x),P.map.depthTexture=new K8(s.x,a4)):(P.map=new L3(s.x,s.y),P.map.depthTexture=new K4(s.x,s.y,a4)),P.map.depthTexture.name=q.name+".shadowMap",P.map.depthTexture.format=f4,this.type===l9?(P.map.depthTexture.compareFunction=G?Yc:jc,P.map.depthTexture.minFilter=g2,P.map.depthTexture.magFilter=g2):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=T0,P.map.depthTexture.magFilter=T0);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let H=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();q.isPointLight!==!0&&P.updateMatrices(q,w);let l1=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:w.layers;for(let f1=0;f1<H;f1++){let P1=P.getCamera(f1);if(q.isPointLight){let j=P.camera,p1=P.matrix,b1=q.distance||j.far;b1!==j.far&&(j.far=b1,j.updateProjectionMatrix()),M9.setFromMatrixPosition(q.matrixWorld),j.position.copy(M9),li.copy(j.position),li.add(Tx[f1]),j.up.copy(Vx[f1]),j.lookAt(li),j.updateMatrixWorld(),p1.makeTranslation(-M9.x,-M9.y,-M9.z),Wh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Wh,j.coordinateSystem,j.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)c.setRenderTarget(P.map,f1),c.clear();else{f1===0&&(c.setRenderTarget(P.map),c.clear());let j=P.getViewport(f1);r.set(i.x*j.x,i.y*j.y,i.x*j.z,i.y*j.w),k.viewport(r)}a=P.getFrustum(f1),M(v,w,P1,q,l1,this.type)}P.isPointLightShadow!==!0&&this.type===L7&&x(P,w),P.needsUpdate=!1}f=this.type,d.needsUpdate=!1,c.setRenderTarget(E,S,R)};function x(b,v){let w=t.update(z);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new L3(s.x,s.y,{format:V5,type:s4}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,c.setRenderTarget(b.mapPass),c.clear(),c.renderBufferDirect(v,null,w,u,z,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,c.setRenderTarget(b.map),c.clear(),c.renderBufferDirect(v,null,w,p,z,null)}function _(b,v,w,E){let S=null,R=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=w.isPointLight===!0?n:l,c.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=S.uuid,V=v.uuid,D=o[k];D===void 0&&(D={},o[k]=D);let B=D[V];B===void 0&&(B=S.clone(),D[V]=B,v.addEventListener("dispose",A)),S=B}if(S.visible=v.visible,S.wireframe=v.wireframe,E===L7?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:m[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=c.properties.get(S);k.light=w}return S}function M(b,v,w,E,S,R){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===L7)&&(!b.frustumCulled||b.intersectsFrustum(a))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let D=t.update(b),B=b.material;if(Array.isArray(B)){let q=D.groups;for(let P=0,Y=q.length;P<Y;P++){let G=q[P],H=B[G.materialIndex];if(H&&H.visible){let l1=_(b,H,E,R);b.onBeforeShadow(c,b,v,w,D,l1,G),c.renderBufferDirect(w,null,D,l1,b,G),b.onAfterShadow(c,b,v,w,D,l1,G)}}}else if(B.visible){let q=_(b,B,E,R);b.onBeforeShadow(c,b,v,w,D,q,null),c.renderBufferDirect(w,null,D,q,b,null),b.onAfterShadow(c,b,v,w,D,q,null)}}let V=b.children;for(let D=0,B=V.length;D<B;D++)M(V[D],v,w,E,S,R)}function A(b){b.target.removeEventListener("dispose",A);for(let w in o){let E=o[w],S=b.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function Fx(c,t){function e(){let T=!1,J=new m0,i1=null,n1=new m0(0,0,0,0);return{setMask:function(v1){i1!==v1&&!T&&(c.colorMask(v1,v1,v1,v1),i1=v1)},setLocked:function(v1){T=v1},setClear:function(v1,a1,o1,Q,s1){s1===!0&&(v1*=Q,a1*=Q,o1*=Q),J.set(v1,a1,o1,Q),n1.equals(J)===!1&&(c.clearColor(v1,a1,o1,Q),n1.copy(J))},reset:function(){T=!1,i1=null,n1.set(-1,0,0,0)}}}function a(){let T=!1,J=!1,i1=null,n1=null,v1=null;return{setReversed:function(a1){if(J!==a1){let o1=t.get("EXT_clip_control");a1?o1.clipControlEXT(o1.LOWER_LEFT_EXT,o1.ZERO_TO_ONE_EXT):o1.clipControlEXT(o1.LOWER_LEFT_EXT,o1.NEGATIVE_ONE_TO_ONE_EXT),J=a1;let Q=v1;v1=null,this.setClear(Q)}},getReversed:function(){return J},setTest:function(a1){a1?d1(c.DEPTH_TEST):E1(c.DEPTH_TEST)},setMask:function(a1){i1!==a1&&!T&&(c.depthMask(a1),i1=a1)},setFunc:function(a1){if(J&&(a1=bh[a1]),n1!==a1){switch(a1){case $t:c.depthFunc(c.NEVER);break;case Qt:c.depthFunc(c.ALWAYS);break;case te:c.depthFunc(c.LESS);break;case n7:c.depthFunc(c.LEQUAL);break;case ee:c.depthFunc(c.EQUAL);break;case ae:c.depthFunc(c.GEQUAL);break;case se:c.depthFunc(c.GREATER);break;case ce:c.depthFunc(c.NOTEQUAL);break;default:c.depthFunc(c.LEQUAL)}n1=a1}},setLocked:function(a1){T=a1},setClear:function(a1){v1!==a1&&(v1=a1,J&&(a1=1-a1),c.clearDepth(a1))},reset:function(){T=!1,i1=null,n1=null,v1=null,J=!1}}}function s(){let T=!1,J=null,i1=null,n1=null,v1=null,a1=null,o1=null,Q=null,s1=null;return{setTest:function(r1){T||(r1?d1(c.STENCIL_TEST):E1(c.STENCIL_TEST))},setMask:function(r1){J!==r1&&!T&&(c.stencilMask(r1),J=r1)},setFunc:function(r1,t1,z1){(i1!==r1||n1!==t1||v1!==z1)&&(c.stencilFunc(r1,t1,z1),i1=r1,n1=t1,v1=z1)},setOp:function(r1,t1,z1){(a1!==r1||o1!==t1||Q!==z1)&&(c.stencilOp(r1,t1,z1),a1=r1,o1=t1,Q=z1)},setLocked:function(r1){T=r1},setClear:function(r1){s1!==r1&&(c.clearStencil(r1),s1=r1)},reset:function(){T=!1,J=null,i1=null,n1=null,v1=null,a1=null,o1=null,Q=null,s1=null}}}let i=new e,r=new a,l=new s,n={},o=new WeakMap,h={},m={},u={},p=new WeakMap,g=[],z=null,d=!1,f=null,x=null,_=null,M=null,A=null,b=null,v=null,w=new I1(0,0,0),E=0,S=!1,R=null,k=null,V=null,D=null,B=null,q=c.getParameter(c.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,Y=0,G=c.getParameter(c.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=Y>=2);let H=null,l1={},f1=c.getParameter(c.SCISSOR_BOX),P1=c.getParameter(c.VIEWPORT),j=new m0().fromArray(f1),p1=new m0().fromArray(P1);function b1(T,J,i1,n1){let v1=new Uint8Array(4),a1=c.createTexture();c.bindTexture(T,a1),c.texParameteri(T,c.TEXTURE_MIN_FILTER,c.NEAREST),c.texParameteri(T,c.TEXTURE_MAG_FILTER,c.NEAREST);for(let o1=0;o1<i1;o1++)T===c.TEXTURE_3D||T===c.TEXTURE_2D_ARRAY?c.texImage3D(J,0,c.RGBA,1,1,n1,0,c.RGBA,c.UNSIGNED_BYTE,v1):c.texImage2D(J+o1,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,v1);return a1}let y1={};y1[c.TEXTURE_2D]=b1(c.TEXTURE_2D,c.TEXTURE_2D,1),y1[c.TEXTURE_CUBE_MAP]=b1(c.TEXTURE_CUBE_MAP,c.TEXTURE_CUBE_MAP_POSITIVE_X,6),y1[c.TEXTURE_2D_ARRAY]=b1(c.TEXTURE_2D_ARRAY,c.TEXTURE_2D_ARRAY,1,1),y1[c.TEXTURE_3D]=b1(c.TEXTURE_3D,c.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),l.setClear(0),d1(c.DEPTH_TEST),r.setFunc(n7),a0(!1),$0(Sc),d1(c.CULL_FACE),r0(x6);function d1(T){h[T]!==!0&&(c.enable(T),h[T]=!0)}function E1(T){h[T]!==!1&&(c.disable(T),h[T]=!1)}function b0(T,J){return T===c.FRAMEBUFFER?u[c.DRAW_FRAMEBUFFER]===J&&u[c.READ_FRAMEBUFFER]===J?!1:(c.bindFramebuffer(c.FRAMEBUFFER,J),u[c.DRAW_FRAMEBUFFER]=J,u[c.READ_FRAMEBUFFER]=J,!0):u[T]===J?!1:(c.bindFramebuffer(T,J),u[T]=J,!0)}function _1(T){return T===c.FRAMEBUFFER&&(T=c.DRAW_FRAMEBUFFER),u[T]||null}function q1(T,J){let i1=g,n1=!1;if(T){i1=p.get(J),i1===void 0&&(i1=[],p.set(J,i1));let v1=T.textures;if(i1.length!==v1.length||i1[0]!==c.COLOR_ATTACHMENT0){for(let a1=0,o1=v1.length;a1<o1;a1++)i1[a1]=c.COLOR_ATTACHMENT0+a1;i1.length=v1.length,n1=!0}}else i1[0]!==c.BACK&&(i1[0]=c.BACK,n1=!0);n1&&c.drawBuffers(i1)}function k1(T){return z!==T?(c.useProgram(T),z=T,!0):!1}let F1={[M6]:c.FUNC_ADD,[Uo]:c.FUNC_SUBTRACT,[Go]:c.FUNC_REVERSE_SUBTRACT};F1[qo]=c.MIN,F1[Wo]=c.MAX;let p0={[Xo]:c.ZERO,[jo]:c.ONE,[Yo]:c.SRC_COLOR,[Ec]:c.SRC_ALPHA,[eh]:c.SRC_ALPHA_SATURATE,[Qo]:c.DST_COLOR,[Jo]:c.DST_ALPHA,[Ko]:c.ONE_MINUS_SRC_COLOR,[Tc]:c.ONE_MINUS_SRC_ALPHA,[th]:c.ONE_MINUS_DST_COLOR,[$o]:c.ONE_MINUS_DST_ALPHA,[ah]:c.CONSTANT_COLOR,[sh]:c.ONE_MINUS_CONSTANT_COLOR,[ch]:c.CONSTANT_ALPHA,[ih]:c.ONE_MINUS_CONSTANT_ALPHA};function r0(T,J,i1,n1,v1,a1,o1,Q,s1,r1){if(T===x6){d===!0&&(E1(c.BLEND),d=!1);return}if(d===!1&&(d1(c.BLEND),d=!0),T!==Oo){if(T!==f||r1!==S){if((x!==M6||A!==M6)&&(c.blendEquation(c.FUNC_ADD),x=M6,A=M6),r1)switch(T){case H7:c.blendFuncSeparate(c.ONE,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case n9:c.blendFunc(c.ONE,c.ONE);break;case Lc:c.blendFuncSeparate(c.ZERO,c.ONE_MINUS_SRC_COLOR,c.ZERO,c.ONE);break;case Hc:c.blendFuncSeparate(c.DST_COLOR,c.ONE_MINUS_SRC_ALPHA,c.ZERO,c.ONE);break;default:B1("WebGLState: Invalid blending: ",T);break}else switch(T){case H7:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case n9:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE,c.ONE,c.ONE);break;case Lc:B1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:B1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:B1("WebGLState: Invalid blending: ",T);break}_=null,M=null,b=null,v=null,w.set(0,0,0),E=0,f=T,S=r1}return}v1=v1||J,a1=a1||i1,o1=o1||n1,(J!==x||v1!==A)&&(c.blendEquationSeparate(F1[J],F1[v1]),x=J,A=v1),(i1!==_||n1!==M||a1!==b||o1!==v)&&(c.blendFuncSeparate(p0[i1],p0[n1],p0[a1],p0[o1]),_=i1,M=n1,b=a1,v=o1),(Q.equals(w)===!1||s1!==E)&&(c.blendColor(Q.r,Q.g,Q.b,s1),w.copy(Q),E=s1),f=T,S=!1}function K(T,J){T.side===m3?E1(c.CULL_FACE):d1(c.CULL_FACE);let i1=T.side===e3;J&&(i1=!i1),a0(i1),T.blending===H7&&T.transparent===!1?r0(x6):r0(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),r.setFunc(T.depthFunc),r.setTest(T.depthTest),r.setMask(T.depthWrite),i.setMask(T.colorWrite);let n1=T.stencilWrite;l.setTest(n1),n1&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),l0(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?d1(c.SAMPLE_ALPHA_TO_COVERAGE):E1(c.SAMPLE_ALPHA_TO_COVERAGE)}function a0(T){R!==T&&(T?c.frontFace(c.CW):c.frontFace(c.CCW),R=T)}function $0(T){T!==Bo?(d1(c.CULL_FACE),T!==k&&(T===Sc?c.cullFace(c.BACK):T===Io?c.cullFace(c.FRONT):c.cullFace(c.FRONT_AND_BACK))):E1(c.CULL_FACE),k=T}function H0(T){T!==V&&(P&&c.lineWidth(T),V=T)}function l0(T,J,i1){T?(d1(c.POLYGON_OFFSET_FILL),(D!==J||B!==i1)&&(D=J,B=i1,r.getReversed()&&(J=-J,i1=-i1),c.polygonOffset(J,i1))):E1(c.POLYGON_OFFSET_FILL)}function G0(T){T?d1(c.SCISSOR_TEST):E1(c.SCISSOR_TEST)}function Q0(T){T===void 0&&(T=c.TEXTURE0+q-1),H!==T&&(c.activeTexture(T),H=T)}function Z(T,J,i1){i1===void 0&&(H===null?i1=c.TEXTURE0+q-1:i1=H);let n1=l1[i1];n1===void 0&&(n1={type:void 0,texture:void 0},l1[i1]=n1),(n1.type!==T||n1.texture!==J)&&(H!==i1&&(c.activeTexture(i1),H=i1),c.bindTexture(T,J||y1[T]),n1.type=T,n1.texture=J)}function v0(){let T=l1[H];T!==void 0&&T.type!==void 0&&(c.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function h0(){try{c.compressedTexImage2D(...arguments)}catch(T){B1("WebGLState:",T)}}function U1(){try{c.compressedTexImage3D(...arguments)}catch(T){B1("WebGLState:",T)}}function u1(){try{c.texSubImage2D(...arguments)}catch(T){B1("WebGLState:",T)}}function d0(){try{c.texSubImage3D(...arguments)}catch(T){B1("WebGLState:",T)}}function V1(){try{c.compressedTexSubImage2D(...arguments)}catch(T){B1("WebGLState:",T)}}function Z1(){try{c.compressedTexSubImage3D(...arguments)}catch(T){B1("WebGLState:",T)}}function L(){try{c.texStorage2D(...arguments)}catch(T){B1("WebGLState:",T)}}function C(){try{c.texStorage3D(...arguments)}catch(T){B1("WebGLState:",T)}}function I(){try{c.texImage2D(...arguments)}catch(T){B1("WebGLState:",T)}}function c1(){try{c.texImage3D(...arguments)}catch(T){B1("WebGLState:",T)}}function e1(T){return m[T]!==void 0?m[T]:c.getParameter(T)}function m1(T,J){m[T]!==J&&(c.pixelStorei(T,J),m[T]=J)}function g1(T){j.equals(T)===!1&&(c.scissor(T.x,T.y,T.z,T.w),j.copy(T))}function U(T){p1.equals(T)===!1&&(c.viewport(T.x,T.y,T.z,T.w),p1.copy(T))}function $(T,J){let i1=o.get(J);i1===void 0&&(i1=new WeakMap,o.set(J,i1));let n1=i1.get(T);n1===void 0&&(n1=c.getUniformBlockIndex(J,T.name),c.uniformBlockBinding(J,n1,n1),i1.set(T,n1))}function h1(T,J,i1){let v1=o.get(J).get(T);n[v1]!==i1&&(c.bindBufferBase(c.UNIFORM_BUFFER,v1,i1),n[v1]=i1)}function w1(){c.disable(c.BLEND),c.disable(c.CULL_FACE),c.disable(c.DEPTH_TEST),c.disable(c.POLYGON_OFFSET_FILL),c.disable(c.SCISSOR_TEST),c.disable(c.STENCIL_TEST),c.disable(c.SAMPLE_ALPHA_TO_COVERAGE),c.blendEquation(c.FUNC_ADD),c.blendFunc(c.ONE,c.ZERO),c.blendFuncSeparate(c.ONE,c.ZERO,c.ONE,c.ZERO),c.blendColor(0,0,0,0),c.colorMask(!0,!0,!0,!0),c.clearColor(0,0,0,0),c.depthMask(!0),c.depthFunc(c.LESS),r.setReversed(!1),c.clearDepth(1),c.stencilMask(4294967295),c.stencilFunc(c.ALWAYS,0,4294967295),c.stencilOp(c.KEEP,c.KEEP,c.KEEP),c.clearStencil(0),c.cullFace(c.BACK),c.frontFace(c.CCW),c.polygonOffset(0,0),c.activeTexture(c.TEXTURE0),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),c.bindFramebuffer(c.READ_FRAMEBUFFER,null),c.useProgram(null),c.lineWidth(1),c.scissor(0,0,c.canvas.width,c.canvas.height),c.viewport(0,0,c.canvas.width,c.canvas.height),c.pixelStorei(c.PACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!1),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,c.BROWSER_DEFAULT_WEBGL),c.pixelStorei(c.PACK_ROW_LENGTH,0),c.pixelStorei(c.PACK_SKIP_PIXELS,0),c.pixelStorei(c.PACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_ROW_LENGTH,0),c.pixelStorei(c.UNPACK_IMAGE_HEIGHT,0),c.pixelStorei(c.UNPACK_SKIP_PIXELS,0),c.pixelStorei(c.UNPACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_SKIP_IMAGES,0),h={},m={},H=null,l1={},u={},n={},p=new WeakMap,g=[],z=null,d=!1,f=null,x=null,_=null,M=null,A=null,b=null,v=null,w=new I1(0,0,0),E=0,S=!1,R=null,k=null,V=null,D=null,B=null,j.set(0,0,c.canvas.width,c.canvas.height),p1.set(0,0,c.canvas.width,c.canvas.height),i.reset(),r.reset(),l.reset()}return{buffers:{color:i,depth:r,stencil:l},enable:d1,disable:E1,bindFramebuffer:b0,getBoundFramebuffer:_1,drawBuffers:q1,useProgram:k1,setBlending:r0,setMaterial:K,setFlipSided:a0,setCullFace:$0,setLineWidth:H0,setPolygonOffset:l0,setScissorTest:G0,activeTexture:Q0,bindTexture:Z,unbindTexture:v0,compressedTexImage2D:h0,compressedTexImage3D:U1,texImage2D:I,texImage3D:c1,pixelStorei:m1,getParameter:e1,updateUBOMapping:$,uniformBlockBinding:h1,texStorage2D:L,texStorage3D:C,texSubImage2D:u1,texSubImage3D:d0,compressedTexSubImage2D:V1,compressedTexSubImage3D:Z1,scissor:g1,viewport:U,reset:w1}}function Rx(c,t,e,a,s,i,r){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,n=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new W1,h=new WeakMap,m=new Set,u,p=new WeakMap,g=new Set,z=new FinalizationRegistry(L=>g.delete(L)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,C){return d?new OffscreenCanvas(L,C):u7("canvas")}function x(L,C,I){let c1=1,e1=Z1(L);if((e1.width>I||e1.height>I)&&(c1=I/Math.max(e1.width,e1.height)),c1<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let m1=Math.floor(c1*e1.width),g1=Math.floor(c1*e1.height);u===void 0&&(u=f(m1,g1));let U=C?f(m1,g1):u;return U.width=m1,U.height=g1,U.getContext("2d").drawImage(L,0,0,m1,g1),R1("WebGLRenderer: Texture has been resized from ("+e1.width+"x"+e1.height+") to ("+m1+"x"+g1+")."),U}else return"data"in L&&R1("WebGLRenderer: Image in DataTexture is too big ("+e1.width+"x"+e1.height+")."),L;return L}function _(L){return L.type===a3&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){c.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?c.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?c.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?c.TEXTURE_2D_ARRAY:c.TEXTURE_2D}function b(L,C,I,c1,e1,m1=!1){if(L!==null){if(c[L]!==void 0)return c[L];R1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let g1;c1&&(g1=t.get("EXT_texture_norm16"),g1||R1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=C;if(C===c.RED&&(I===c.FLOAT&&(U=c.R32F),I===c.HALF_FLOAT&&(U=c.R16F),I===c.UNSIGNED_BYTE&&(U=c.R8),I===c.UNSIGNED_SHORT&&g1&&(U=g1.R16_EXT),I===c.SHORT&&g1&&(U=g1.R16_SNORM_EXT)),C===c.RED_INTEGER&&(I===c.UNSIGNED_BYTE&&(U=c.R8UI),I===c.UNSIGNED_SHORT&&(U=c.R16UI),I===c.UNSIGNED_INT&&(U=c.R32UI),I===c.BYTE&&(U=c.R8I),I===c.SHORT&&(U=c.R16I),I===c.INT&&(U=c.R32I)),C===c.RG&&(I===c.FLOAT&&(U=c.RG32F),I===c.HALF_FLOAT&&(U=c.RG16F),I===c.UNSIGNED_BYTE&&(U=c.RG8),I===c.UNSIGNED_SHORT&&g1&&(U=g1.RG16_EXT),I===c.SHORT&&g1&&(U=g1.RG16_SNORM_EXT)),C===c.RG_INTEGER&&(I===c.UNSIGNED_BYTE&&(U=c.RG8UI),I===c.UNSIGNED_SHORT&&(U=c.RG16UI),I===c.UNSIGNED_INT&&(U=c.RG32UI),I===c.BYTE&&(U=c.RG8I),I===c.SHORT&&(U=c.RG16I),I===c.INT&&(U=c.RG32I)),C===c.RGB_INTEGER&&(I===c.UNSIGNED_BYTE&&(U=c.RGB8UI),I===c.UNSIGNED_SHORT&&(U=c.RGB16UI),I===c.UNSIGNED_INT&&(U=c.RGB32UI),I===c.BYTE&&(U=c.RGB8I),I===c.SHORT&&(U=c.RGB16I),I===c.INT&&(U=c.RGB32I)),C===c.RGBA_INTEGER&&(I===c.UNSIGNED_BYTE&&(U=c.RGBA8UI),I===c.UNSIGNED_SHORT&&(U=c.RGBA16UI),I===c.UNSIGNED_INT&&(U=c.RGBA32UI),I===c.BYTE&&(U=c.RGBA8I),I===c.SHORT&&(U=c.RGBA16I),I===c.INT&&(U=c.RGBA32I)),C===c.RGB&&(I===c.UNSIGNED_SHORT&&g1&&(U=g1.RGB16_EXT),I===c.SHORT&&g1&&(U=g1.RGB16_SNORM_EXT),I===c.UNSIGNED_INT_5_9_9_9_REV&&(U=c.RGB9_E5),I===c.UNSIGNED_INT_10F_11F_11F_REV&&(U=c.R11F_G11F_B10F)),C===c.RGBA){let $=m1?Z8:t0.getTransfer(e1);I===c.FLOAT&&(U=c.RGBA32F),I===c.HALF_FLOAT&&(U=c.RGBA16F),I===c.UNSIGNED_BYTE&&(U=$===M0?c.SRGB8_ALPHA8:c.RGBA8),I===c.UNSIGNED_SHORT&&g1&&(U=g1.RGBA16_EXT),I===c.SHORT&&g1&&(U=g1.RGBA16_SNORM_EXT),I===c.UNSIGNED_SHORT_4_4_4_4&&(U=c.RGBA4),I===c.UNSIGNED_SHORT_5_5_5_1&&(U=c.RGB5_A1)}return(U===c.R16F||U===c.R32F||U===c.RG16F||U===c.RG32F||U===c.RGBA16F||U===c.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function v(L,C){let I;return L?C===null||C===a4||C===b6?I=c.DEPTH24_STENCIL8:C===a3?I=c.DEPTH32F_STENCIL8:C===T7&&(I=c.DEPTH24_STENCIL8,R1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===a4||C===b6?I=c.DEPTH_COMPONENT24:C===a3?I=c.DEPTH_COMPONENT32F:C===T7&&(I=c.DEPTH_COMPONENT16),I}function w(L,C){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==T0&&L.minFilter!==g2?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function E(L){let C=new WeakRef(L);a.get(L).__ref=C,g.add(C),z.register(L,C,C)}function S(L){let C=a.get(L).__ref;C!==void 0&&(g.delete(C),z.unregister(C))}function R(L){V(L.target)}function k(L){D(L.target)}function V(L){L.removeEventListener("dispose",R),S(L),q(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&m.delete(L)}function D(L){L.removeEventListener("dispose",k),S(L),Y(L)}function B(){for(let L of g){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?D(C):V(C))}g.clear(),m.clear()}function q(L){let C=a.get(L);if(C.__webglInit===void 0)return;let I=L.source,c1=p.get(I);if(c1){let e1=c1[C.__cacheKey];e1.usedTimes--,e1.usedTimes===0&&P(L),Object.keys(c1).length===0&&p.delete(I)}a.remove(L)}function P(L){let C=a.get(L);c.deleteTexture(C.__webglTexture);let I=L.source,c1=p.get(I);delete c1[C.__cacheKey],r.memory.textures--}function Y(L){let C=a.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let I=L.depthTexture;if(I&&I.renderTarget===L&&V(I),L.isWebGLCubeRenderTarget)for(let e1=0;e1<6;e1++){if(Array.isArray(C.__webglFramebuffer[e1]))for(let m1=0;m1<C.__webglFramebuffer[e1].length;m1++)c.deleteFramebuffer(C.__webglFramebuffer[e1][m1]);else c.deleteFramebuffer(C.__webglFramebuffer[e1]);C.__webglDepthbuffer&&c.deleteRenderbuffer(C.__webglDepthbuffer[e1])}else{if(Array.isArray(C.__webglFramebuffer))for(let e1=0;e1<C.__webglFramebuffer.length;e1++)c.deleteFramebuffer(C.__webglFramebuffer[e1]);else c.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&c.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&c.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let e1=0;e1<C.__webglColorRenderbuffer.length;e1++)C.__webglColorRenderbuffer[e1]&&c.deleteRenderbuffer(C.__webglColorRenderbuffer[e1]);C.__webglDepthRenderbuffer&&c.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let c1=L.textures;for(let e1=0,m1=c1.length;e1<m1;e1++){let g1=a.get(c1[e1]);g1.__webglTexture&&(c.deleteTexture(g1.__webglTexture),r.memory.textures--),a.remove(c1[e1])}a.remove(L)}let G=0;function H(){G=0}function l1(){return G}function f1(L){G=L}function P1(){let L=G;return L>=s.maxTextures&&R1("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function j(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function p1(L,C){let I=a.get(L);if(L.isVideoTexture&&d0(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&I.__version!==L.version){let c1=L.image;if(c1===null)R1("WebGLRenderer: Texture marked for update but no image data found.");else if(c1.complete===!1)R1("WebGLRenderer: Texture marked for update but image is incomplete");else{r0(I,L,C);return}}else L.isExternalTexture&&(I.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(c.TEXTURE_2D,I.__webglTexture,c.TEXTURE0+C)}function b1(L,C){let I=a.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&I.__version!==L.version){r0(I,L,C);return}else L.isExternalTexture&&(I.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(c.TEXTURE_2D_ARRAY,I.__webglTexture,c.TEXTURE0+C)}function y1(L,C){let I=a.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&I.__version!==L.version){r0(I,L,C);return}e.bindTexture(c.TEXTURE_3D,I.__webglTexture,c.TEXTURE0+C)}function d1(L,C){let I=a.get(L);if(L.version>0&&I.__version!==L.version){K(I,L,C);return}e.bindTexture(c.TEXTURE_CUBE_MAP,I.__webglTexture,c.TEXTURE0+C)}let E1={[L5]:c.REPEAT,[I3]:c.CLAMP_TO_EDGE,[o7]:c.MIRRORED_REPEAT},b0={[T0]:c.NEAREST,[E7]:c.NEAREST_MIPMAP_NEAREST,[u9]:c.NEAREST_MIPMAP_LINEAR,[g2]:c.LINEAR,[we]:c.LINEAR_MIPMAP_NEAREST,[y4]:c.LINEAR_MIPMAP_LINEAR},_1={[ph]:c.NEVER,[Kc]:c.ALWAYS,[dh]:c.LESS,[jc]:c.LEQUAL,[gh]:c.EQUAL,[Yc]:c.GEQUAL,[vh]:c.GREATER,[fh]:c.NOTEQUAL};function q1(L,C){let I=C.magFilter,c1=C.minFilter;if(C.type===a3&&C.format!==f4&&C.format!==A4&&t.has("OES_texture_float_linear")===!1&&((I!==T0||c1!==T0&&c1!==E7)&&O3("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=T0,c1=c1!==T0&&c1!==g2&&C.mipmaps.length>0?E7:T0),c.texParameteri(L,c.TEXTURE_WRAP_S,E1[C.wrapS]),c.texParameteri(L,c.TEXTURE_WRAP_T,E1[C.wrapT]),(L===c.TEXTURE_3D||L===c.TEXTURE_2D_ARRAY)&&c.texParameteri(L,c.TEXTURE_WRAP_R,E1[C.wrapR]),c.texParameteri(L,c.TEXTURE_MAG_FILTER,b0[I]),c.texParameteri(L,c.TEXTURE_MIN_FILTER,b0[c1]),C.compareFunction&&(c.texParameteri(L,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE),c.texParameteri(L,c.TEXTURE_COMPARE_FUNC,_1[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===T0||C.minFilter!==u9&&C.minFilter!==y4||C.type===a3&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||a.get(C).__currentAnisotropy){let e1=t.get("EXT_texture_filter_anisotropic");c.texParameterf(L,e1.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),a.get(C).__currentAnisotropy=C.anisotropy}}}function k1(L,C){let I=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",R),E(C));let c1=C.source,e1=p.get(c1);e1===void 0&&(e1={},p.set(c1,e1));let m1=j(C);if(m1!==L.__cacheKey){e1[m1]===void 0&&(e1[m1]={texture:c.createTexture(),usedTimes:0},r.memory.textures++,I=!0),e1[m1].usedTimes++;let g1=e1[L.__cacheKey];g1!==void 0&&(e1[L.__cacheKey].usedTimes--,g1.usedTimes===0&&P(C)),L.__cacheKey=m1,L.__webglTexture=e1[m1].texture}return I}function F1(L,C,I){return Math.floor(Math.floor(L/I)/C)}function p0(L,C,I,c1){let m1=L.updateRanges;if(m1.length===0)e.texSubImage2D(c.TEXTURE_2D,0,0,0,C.width,C.height,I,c1,C.data);else{m1.sort((w1,T)=>w1.start-T.start);let g1=0;for(let w1=1;w1<m1.length;w1++){let T=m1[g1],J=m1[w1],i1=T.start+T.count,n1=F1(J.start,C.width,4),v1=F1(T.start,C.width,4);J.start<=i1+1&&n1===v1&&F1(J.start+J.count-1,C.width,4)===n1?T.count=Math.max(T.count,J.start+J.count-T.start):(++g1,m1[g1]=J)}m1.length=g1+1;let U=e.getParameter(c.UNPACK_ROW_LENGTH),$=e.getParameter(c.UNPACK_SKIP_PIXELS),h1=e.getParameter(c.UNPACK_SKIP_ROWS);e.pixelStorei(c.UNPACK_ROW_LENGTH,C.width);for(let w1=0,T=m1.length;w1<T;w1++){let J=m1[w1],i1=Math.floor(J.start/4),n1=Math.ceil(J.count/4),v1=i1%C.width,a1=Math.floor(i1/C.width),o1=n1,Q=1;e.pixelStorei(c.UNPACK_SKIP_PIXELS,v1),e.pixelStorei(c.UNPACK_SKIP_ROWS,a1),e.texSubImage2D(c.TEXTURE_2D,0,v1,a1,o1,Q,I,c1,C.data)}L.clearUpdateRanges(),e.pixelStorei(c.UNPACK_ROW_LENGTH,U),e.pixelStorei(c.UNPACK_SKIP_PIXELS,$),e.pixelStorei(c.UNPACK_SKIP_ROWS,h1)}}function r0(L,C,I){let c1=c.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(c1=c.TEXTURE_2D_ARRAY),C.isData3DTexture&&(c1=c.TEXTURE_3D);let e1=k1(L,C),m1=C.source;e.bindTexture(c1,L.__webglTexture,c.TEXTURE0+I);let g1=a.get(m1);if(m1.version!==g1.__version||e1===!0){if(e.activeTexture(c.TEXTURE0+I),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Q=t0.getPrimaries(t0.workingColorSpace),s1=C.colorSpace===s5?null:t0.getPrimaries(C.colorSpace),r1=C.colorSpace===s5||Q===s1?c.NONE:c.BROWSER_DEFAULT_WEBGL;e.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,r1)}e.pixelStorei(c.UNPACK_ALIGNMENT,C.unpackAlignment);let $=x(C.image,!1,s.maxTextureSize);$=V1(C,$);let h1=i.convert(C.format,C.colorSpace),w1=i.convert(C.type),T=b(C.internalFormat,h1,w1,C.normalized,C.colorSpace,C.isVideoTexture);q1(c1,C);let J,i1=C.mipmaps,n1=C.isVideoTexture!==!0,v1=g1.__version===void 0||e1===!0,a1=m1.dataReady,o1=w(C,$);if(C.isDepthTexture)T=v(C.format===A4,C.type),v1&&(n1?e.texStorage2D(c.TEXTURE_2D,1,T,$.width,$.height):e.texImage2D(c.TEXTURE_2D,0,T,$.width,$.height,0,h1,w1,null));else if(C.isDataTexture)if(i1.length>0){n1&&v1&&e.texStorage2D(c.TEXTURE_2D,o1,T,i1[0].width,i1[0].height);for(let Q=0,s1=i1.length;Q<s1;Q++)J=i1[Q],n1?a1&&e.texSubImage2D(c.TEXTURE_2D,Q,0,0,J.width,J.height,h1,w1,J.data):e.texImage2D(c.TEXTURE_2D,Q,T,J.width,J.height,0,h1,w1,J.data);C.generateMipmaps=!1}else n1?(v1&&e.texStorage2D(c.TEXTURE_2D,o1,T,$.width,$.height),a1&&p0(C,$,h1,w1)):e.texImage2D(c.TEXTURE_2D,0,T,$.width,$.height,0,h1,w1,$.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){n1&&v1&&e.texStorage3D(c.TEXTURE_2D_ARRAY,o1,T,i1[0].width,i1[0].height,$.depth);for(let Q=0,s1=i1.length;Q<s1;Q++)if(J=i1[Q],C.format!==U3)if(h1!==null)if(n1){if(a1)if(C.layerUpdates.size>0){let r1=ii(J.width,J.height,C.format,C.type);for(let t1 of C.layerUpdates){let z1=J.data.subarray(t1*r1/J.data.BYTES_PER_ELEMENT,(t1+1)*r1/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,Q,0,0,t1,J.width,J.height,1,h1,z1)}}else e.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,Q,0,0,0,J.width,J.height,$.depth,h1,J.data)}else e.compressedTexImage3D(c.TEXTURE_2D_ARRAY,Q,T,J.width,J.height,$.depth,0,J.data,0,0);else R1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else n1?a1&&e.texSubImage3D(c.TEXTURE_2D_ARRAY,Q,0,0,0,J.width,J.height,$.depth,h1,w1,J.data):e.texImage3D(c.TEXTURE_2D_ARRAY,Q,T,J.width,J.height,$.depth,0,h1,w1,J.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{n1&&v1&&e.texStorage2D(c.TEXTURE_2D,o1,T,i1[0].width,i1[0].height);for(let Q=0,s1=i1.length;Q<s1;Q++)J=i1[Q],C.format!==U3?h1!==null?n1?a1&&e.compressedTexSubImage2D(c.TEXTURE_2D,Q,0,0,J.width,J.height,h1,J.data):e.compressedTexImage2D(c.TEXTURE_2D,Q,T,J.width,J.height,0,J.data):R1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):n1?a1&&e.texSubImage2D(c.TEXTURE_2D,Q,0,0,J.width,J.height,h1,w1,J.data):e.texImage2D(c.TEXTURE_2D,Q,T,J.width,J.height,0,h1,w1,J.data)}else if(C.isDataArrayTexture)if(n1){if(v1&&e.texStorage3D(c.TEXTURE_2D_ARRAY,o1,T,$.width,$.height,$.depth),a1)if(C.layerUpdates.size>0){let Q=ii($.width,$.height,C.format,C.type);for(let s1 of C.layerUpdates){let r1=$.data.subarray(s1*Q/$.data.BYTES_PER_ELEMENT,(s1+1)*Q/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,s1,$.width,$.height,1,h1,w1,r1)}C.clearLayerUpdates()}else e.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,h1,w1,$.data)}else e.texImage3D(c.TEXTURE_2D_ARRAY,0,T,$.width,$.height,$.depth,0,h1,w1,$.data);else if(C.isData3DTexture)n1?(v1&&e.texStorage3D(c.TEXTURE_3D,o1,T,$.width,$.height,$.depth),a1&&e.texSubImage3D(c.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,h1,w1,$.data)):e.texImage3D(c.TEXTURE_3D,0,T,$.width,$.height,$.depth,0,h1,w1,$.data);else if(C.isFramebufferTexture){if(v1)if(n1)e.texStorage2D(c.TEXTURE_2D,o1,T,$.width,$.height);else{let Q=$.width,s1=$.height;for(let r1=0;r1<o1;r1++)e.texImage2D(c.TEXTURE_2D,r1,T,Q,s1,0,h1,w1,null),Q>>=1,s1>>=1}}else if(C.isHTMLTexture){if(typeof c.texElementSubImage2D=="function"){let Q=c.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==Q){Q.appendChild($),m.add(C),Q.onpaint=z1=>{let K1=z1.changedElements;for(let O1 of m)K1.includes(O1.image)&&(O1.needsUpdate=!0)},Q.requestPaint();return}let s1;try{s1=Q.getElementImageDefaultSize($)}catch(z1){if(z1.name!=="InvalidStateError")throw z1;Q.requestPaint();return}let r1=Math.ceil(s1.width),t1=Math.ceil(s1.height);if(r1===0||t1===0)return;(v1||L.__width!==r1||L.__height!==t1)&&(e.texImage2D(c.TEXTURE_2D,0,c.RGBA8,r1,t1,0,c.RGBA,c.UNSIGNED_BYTE,null),L.__width=r1,L.__height=t1),c.texElementSubImage2D(c.TEXTURE_2D,0,0,0,$,{width:r1,height:t1}),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}}else if(i1.length>0){if(n1&&v1){let Q=Z1(i1[0]);e.texStorage2D(c.TEXTURE_2D,o1,T,Q.width,Q.height)}for(let Q=0,s1=i1.length;Q<s1;Q++)J=i1[Q],n1?a1&&e.texSubImage2D(c.TEXTURE_2D,Q,0,0,h1,w1,J):e.texImage2D(c.TEXTURE_2D,Q,T,h1,w1,J);C.generateMipmaps=!1}else if(n1){if(v1){let Q=Z1($);e.texStorage2D(c.TEXTURE_2D,o1,T,Q.width,Q.height)}a1&&e.texSubImage2D(c.TEXTURE_2D,0,0,0,h1,w1,$)}else e.texImage2D(c.TEXTURE_2D,0,T,h1,w1,$);_(C)&&C.mipmapsAutoUpdate===!0&&M(c1),g1.__version=m1.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function K(L,C,I){if(C.image.length!==6)return;let c1=k1(L,C),e1=C.source;e.bindTexture(c.TEXTURE_CUBE_MAP,L.__webglTexture,c.TEXTURE0+I);let m1=a.get(e1);if(e1.version!==m1.__version||c1===!0){e.activeTexture(c.TEXTURE0+I);let g1=t0.getPrimaries(t0.workingColorSpace),U=C.colorSpace===s5?null:t0.getPrimaries(C.colorSpace),$=C.colorSpace===s5||g1===U?c.NONE:c.BROWSER_DEFAULT_WEBGL;e.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(c.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let h1=C.isCompressedTexture||C.image[0].isCompressedTexture,w1=C.image[0]&&C.image[0].isDataTexture,T=[];for(let t1=0;t1<6;t1++)!h1&&!w1?T[t1]=x(C.image[t1],!0,s.maxCubemapSize):T[t1]=w1?C.image[t1].image:C.image[t1],T[t1]=V1(C,T[t1]);let J=T[0],i1=i.convert(C.format,C.colorSpace),n1=i.convert(C.type),v1=b(C.internalFormat,i1,n1,C.normalized,C.colorSpace),a1=C.isVideoTexture!==!0,o1=m1.__version===void 0||c1===!0,Q=e1.dataReady,s1=w(C,J);q1(c.TEXTURE_CUBE_MAP,C);let r1;if(C.isDepthTexture){if(v1=v(C.format===A4,C.type),o1)if(a1)e.texStorage2D(c.TEXTURE_CUBE_MAP,1,v1,J.width,J.height);else for(let t1=0;t1<6;t1++)e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,v1,J.width,J.height,0,i1,n1,null)}else if(h1){a1&&o1&&e.texStorage2D(c.TEXTURE_CUBE_MAP,s1,v1,J.width,J.height);for(let t1=0;t1<6;t1++){r1=T[t1].mipmaps;for(let z1=0;z1<r1.length;z1++){let K1=r1[z1];C.format!==U3?i1!==null?a1?Q&&e.compressedTexSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,z1,0,0,K1.width,K1.height,i1,K1.data):e.compressedTexImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,z1,v1,K1.width,K1.height,0,K1.data):R1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):a1?Q&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,z1,0,0,K1.width,K1.height,i1,n1,K1.data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,z1,v1,K1.width,K1.height,0,i1,n1,K1.data)}}}else{if(r1=C.mipmaps,a1&&o1){r1.length>0&&s1++;let t1=Z1(T[0]);e.texStorage2D(c.TEXTURE_CUBE_MAP,s1,v1,t1.width,t1.height)}for(let t1=0;t1<6;t1++)if(w1){a1?Q&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,0,0,T[t1].width,T[t1].height,i1,n1,T[t1].data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,v1,T[t1].width,T[t1].height,0,i1,n1,T[t1].data);for(let z1=0;z1<r1.length;z1++){let O1=r1[z1].image[t1].image;a1?Q&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,z1+1,0,0,O1.width,O1.height,i1,n1,O1.data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,z1+1,v1,O1.width,O1.height,0,i1,n1,O1.data)}}else{a1?Q&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,0,0,i1,n1,T[t1]):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,0,v1,i1,n1,T[t1]);for(let z1=0;z1<r1.length;z1++){let K1=r1[z1];a1?Q&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,z1+1,0,0,i1,n1,K1.image[t1]):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+t1,z1+1,v1,i1,n1,K1.image[t1])}}}_(C)&&C.mipmapsAutoUpdate===!0&&M(c.TEXTURE_CUBE_MAP),m1.__version=e1.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function a0(L,C,I,c1,e1,m1){let g1=i.convert(I.format,I.colorSpace),U=i.convert(I.type),$=b(I.internalFormat,g1,U,I.normalized,I.colorSpace),h1=a.get(C),w1=a.get(I);if(w1.__renderTarget=C,!h1.__hasExternalTextures){let T=Math.max(1,C.width>>m1),J=Math.max(1,C.height>>m1);e1===c.TEXTURE_3D||e1===c.TEXTURE_2D_ARRAY?e.texImage3D(e1,m1,$,T,J,C.depth,0,g1,U,null):e.texImage2D(e1,m1,$,T,J,0,g1,U,null)}e.bindFramebuffer(c.FRAMEBUFFER,L),u1(C)?l.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,c1,e1,w1.__webglTexture,0,U1(C)):(e1===c.TEXTURE_2D||e1>=c.TEXTURE_CUBE_MAP_POSITIVE_X&&e1<=c.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&c.framebufferTexture2D(c.FRAMEBUFFER,c1,e1,w1.__webglTexture,m1),e.bindFramebuffer(c.FRAMEBUFFER,null)}function $0(L,C,I){if(c.bindRenderbuffer(c.RENDERBUFFER,L),C.depthBuffer){let c1=C.depthTexture,e1=c1&&c1.isDepthTexture?c1.type:null,m1=v(C.stencilBuffer,e1),g1=C.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;u1(C)?l.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,U1(C),m1,C.width,C.height):I?c.renderbufferStorageMultisample(c.RENDERBUFFER,U1(C),m1,C.width,C.height):c.renderbufferStorage(c.RENDERBUFFER,m1,C.width,C.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,g1,c.RENDERBUFFER,L)}else{let c1=C.textures;for(let e1=0;e1<c1.length;e1++){let m1=c1[e1],g1=i.convert(m1.format,m1.colorSpace),U=i.convert(m1.type),$=b(m1.internalFormat,g1,U,m1.normalized,m1.colorSpace);u1(C)?l.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,U1(C),$,C.width,C.height):I?c.renderbufferStorageMultisample(c.RENDERBUFFER,U1(C),$,C.width,C.height):c.renderbufferStorage(c.RENDERBUFFER,$,C.width,C.height)}}c.bindRenderbuffer(c.RENDERBUFFER,null)}function H0(L,C,I){let c1=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(c.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let e1=a.get(C.depthTexture);e1.__renderTarget=C;let m1=c1?C.depthTexture.image[0]:C.depthTexture.image;(!e1.__webglTexture||m1.width!==C.width||m1.height!==C.height)&&(m1.width=C.width,m1.height=C.height,C.depthTexture.needsUpdate=!0),c1?d1(C.depthTexture,0):p1(C.depthTexture,0);let g1=e1.__webglTexture,U=U1(C),$=c1?c.TEXTURE_CUBE_MAP_POSITIVE_X+I:c.TEXTURE_2D,h1=C.depthTexture.format===A4?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;if(C.depthTexture.format===f4)u1(C)?l.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,h1,$,g1,0,U):c.framebufferTexture2D(c.FRAMEBUFFER,h1,$,g1,0);else if(C.depthTexture.format===A4)u1(C)?l.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,h1,$,g1,0,U):c.framebufferTexture2D(c.FRAMEBUFFER,h1,$,g1,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function l0(L){let C=a.get(L),I=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let c1=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),c1){let e1=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,c1.removeEventListener("dispose",e1)};c1.addEventListener("dispose",e1),C.__depthDisposeCallback=e1}C.__boundDepthTexture=c1}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(I)for(let c1=0;c1<6;c1++)H0(C.__webglFramebuffer[c1],L,c1);else L.texture.mipmaps.length>0?H0(C.__webglFramebuffer[0],L,0):H0(C.__webglFramebuffer,L,0);else if(I){C.__webglDepthbuffer=[];for(let c1=0;c1<6;c1++)if(e.bindFramebuffer(c.FRAMEBUFFER,C.__webglFramebuffer[c1]),C.__webglDepthbuffer[c1]===void 0)C.__webglDepthbuffer[c1]=c.createRenderbuffer(),$0(C.__webglDepthbuffer[c1],L,!1);else{let e1=L.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,m1=C.__webglDepthbuffer[c1];c.bindRenderbuffer(c.RENDERBUFFER,m1),c.framebufferRenderbuffer(c.FRAMEBUFFER,e1,c.RENDERBUFFER,m1)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(c.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(c.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=c.createRenderbuffer(),$0(C.__webglDepthbuffer,L,!1);else{let e1=L.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,m1=C.__webglDepthbuffer;c.bindRenderbuffer(c.RENDERBUFFER,m1),c.framebufferRenderbuffer(c.FRAMEBUFFER,e1,c.RENDERBUFFER,m1)}e.bindFramebuffer(c.FRAMEBUFFER,null)}function G0(L,C,I){let c1=a.get(L);C!==void 0&&a0(c1.__webglFramebuffer,L,L.texture,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,0),I!==void 0&&l0(L)}function Q0(L){let C=L.texture,I=a.get(L),c1=a.get(C);L.addEventListener("dispose",k),E(L);let e1=L.textures,m1=L.isWebGLCubeRenderTarget===!0,g1=e1.length>1;if(g1||(c1.__webglTexture===void 0&&(c1.__webglTexture=c.createTexture()),c1.__version=C.version,r.memory.textures++),m1){I.__webglFramebuffer=[];for(let U=0;U<6;U++)if(C.mipmaps.length>0){I.__webglFramebuffer[U]=[];for(let $=0;$<C.mipmaps.length;$++)I.__webglFramebuffer[U][$]=c.createFramebuffer()}else I.__webglFramebuffer[U]=c.createFramebuffer()}else{if(C.mipmaps.length>0){I.__webglFramebuffer=[];for(let U=0;U<C.mipmaps.length;U++)I.__webglFramebuffer[U]=c.createFramebuffer()}else I.__webglFramebuffer=c.createFramebuffer();if(g1)for(let U=0,$=e1.length;U<$;U++){let h1=a.get(e1[U]);h1.__webglTexture===void 0&&(h1.__webglTexture=c.createTexture(),r.memory.textures++)}if(L.samples>0&&u1(L)===!1){I.__webglMultisampledFramebuffer=c.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(c.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let U=0;U<e1.length;U++){let $=e1[U];I.__webglColorRenderbuffer[U]=c.createRenderbuffer(),c.bindRenderbuffer(c.RENDERBUFFER,I.__webglColorRenderbuffer[U]);let h1=i.convert($.format,$.colorSpace),w1=i.convert($.type),T=b($.internalFormat,h1,w1,$.normalized,$.colorSpace,L.isXRRenderTarget===!0),J=U1(L);c.renderbufferStorageMultisample(c.RENDERBUFFER,J,T,L.width,L.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+U,c.RENDERBUFFER,I.__webglColorRenderbuffer[U])}c.bindRenderbuffer(c.RENDERBUFFER,null),L.depthBuffer&&(I.__webglDepthRenderbuffer=c.createRenderbuffer(),$0(I.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(c.FRAMEBUFFER,null)}}if(m1){e.bindTexture(c.TEXTURE_CUBE_MAP,c1.__webglTexture),q1(c.TEXTURE_CUBE_MAP,C);for(let U=0;U<6;U++)if(C.mipmaps.length>0)for(let $=0;$<C.mipmaps.length;$++)a0(I.__webglFramebuffer[U][$],L,C,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+U,$);else a0(I.__webglFramebuffer[U],L,C,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);_(C)?M(c.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&c.texParameteri(c.TEXTURE_CUBE_MAP,c.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(g1){for(let U=0,$=e1.length;U<$;U++){let h1=e1[U],w1=a.get(h1),T=c.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(T=L.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),e.bindTexture(T,w1.__webglTexture),q1(T,h1),a0(I.__webglFramebuffer,L,h1,c.COLOR_ATTACHMENT0+U,T,0),_(h1)&&M(T)}e.unbindTexture()}else{let U=c.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),e.bindTexture(U,c1.__webglTexture),q1(U,C),C.mipmaps.length>0)for(let $=0;$<C.mipmaps.length;$++)a0(I.__webglFramebuffer[$],L,C,c.COLOR_ATTACHMENT0,U,$);else a0(I.__webglFramebuffer,L,C,c.COLOR_ATTACHMENT0,U,0);_(C)?M(U):C.mipmaps.length>0&&c.texParameteri(U,c.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&l0(L)}function Z(L){let C=L.textures;for(let I=0,c1=C.length;I<c1;I++){let e1=C[I];if(_(e1)&&e1.mipmapsAutoUpdate===!0){let m1=A(L),g1=a.get(e1).__webglTexture;e.bindTexture(m1,g1),M(m1),e.unbindTexture()}}}let v0=[];function h0(L){if(L.samples>0){if(u1(L)===!1){let C=L.textures,I=L.width,c1=L.height,e1=c.COLOR_BUFFER_BIT,m1=L.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,g1=a.get(L),U=C.length>1;if(U)for(let h1=0;h1<C.length;h1++)e.bindFramebuffer(c.FRAMEBUFFER,g1.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+h1,c.RENDERBUFFER,null),e.bindFramebuffer(c.FRAMEBUFFER,g1.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+h1,c.TEXTURE_2D,null,0);e.bindFramebuffer(c.READ_FRAMEBUFFER,g1.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(c.DRAW_FRAMEBUFFER,g1.__webglFramebuffer[0]):e.bindFramebuffer(c.DRAW_FRAMEBUFFER,g1.__webglFramebuffer);for(let h1=0;h1<C.length;h1++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(e1|=c.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(e1|=c.STENCIL_BUFFER_BIT)),U){c.framebufferRenderbuffer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.RENDERBUFFER,g1.__webglColorRenderbuffer[h1]);let w1=a.get(C[h1]).__webglTexture;c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,w1,0)}c.blitFramebuffer(0,0,I,c1,0,0,I,c1,e1,c.NEAREST),n===!0&&(v0.length=0,v0.push(c.COLOR_ATTACHMENT0+h1),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&v0.push(m1),c.invalidateFramebuffer(c.READ_FRAMEBUFFER,v0))}if(e.bindFramebuffer(c.READ_FRAMEBUFFER,null),e.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),U)for(let h1=0;h1<C.length;h1++){e.bindFramebuffer(c.FRAMEBUFFER,g1.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+h1,c.RENDERBUFFER,g1.__webglColorRenderbuffer[h1]);let w1=a.get(C[h1]).__webglTexture;e.bindFramebuffer(c.FRAMEBUFFER,g1.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+h1,c.TEXTURE_2D,w1,0)}e.bindFramebuffer(c.DRAW_FRAMEBUFFER,g1.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&n){let C=L.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;c.invalidateFramebuffer(c.DRAW_FRAMEBUFFER,[C])}}}function U1(L){return Math.min(s.maxSamples,L.samples)}function u1(L){let C=a.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function d0(L){let C=r.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function V1(L,C){let I=L.colorSpace,c1=L.format,e1=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||I!==Q2&&I!==s5&&(t0.getTransfer(I)===M0?(c1!==U3||e1!==p3)&&R1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):B1("WebGLTextures: Unsupported texture color space:",I)),C}function Z1(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(o.width=L.naturalWidth||L.width,o.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(o.width=L.displayWidth,o.height=L.displayHeight):(o.width=L.width,o.height=L.height),o}this.allocateTextureUnit=P1,this.resetTextureUnits=H,this.getTextureUnits=l1,this.setTextureUnits=f1,this.setTexture2D=p1,this.setTexture2DArray=b1,this.setTexture3D=y1,this.setTextureCube=d1,this.rebindTextures=G0,this.setupRenderTarget=Q0,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=h0,this.setupDepthRenderbuffer=l0,this.setupFrameBufferTexture=a0,this.useMultisampledRTT=u1,this.dispose=B}function Dx(c,t){function e(a,s=s5){let i,r=t0.getTransfer(s);if(a===p3)return c.UNSIGNED_BYTE;if(a===ye)return c.UNSIGNED_SHORT_4_4_4_4;if(a===Ae)return c.UNSIGNED_SHORT_5_5_5_1;if(a===Uc)return c.UNSIGNED_INT_5_9_9_9_REV;if(a===Gc)return c.UNSIGNED_INT_10F_11F_11F_REV;if(a===Nc)return c.BYTE;if(a===Oc)return c.SHORT;if(a===T7)return c.UNSIGNED_SHORT;if(a===Ce)return c.INT;if(a===a4)return c.UNSIGNED_INT;if(a===a3)return c.FLOAT;if(a===s4)return c.HALF_FLOAT;if(a===qc)return c.ALPHA;if(a===Wc)return c.RGB;if(a===U3)return c.RGBA;if(a===f4)return c.DEPTH_COMPONENT;if(a===A4)return c.DEPTH_STENCIL;if(a===_e)return c.RED;if(a===Se)return c.RED_INTEGER;if(a===V5)return c.RG;if(a===Le)return c.RG_INTEGER;if(a===He)return c.RGBA_INTEGER;if(a===m9||a===p9||a===d9||a===g9)if(r===M0)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(a===m9)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===p9)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===d9)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===g9)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(a===m9)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===p9)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===d9)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===g9)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Ee||a===Te||a===Ve||a===ke)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(a===Ee)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Te)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Ve)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===ke)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Fe||a===Re||a===De||a===Pe||a===Ze||a===v9||a===Be)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(a===Fe||a===Re)return r===M0?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(a===De)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(a===Pe)return i.COMPRESSED_R11_EAC;if(a===Ze)return i.COMPRESSED_SIGNED_R11_EAC;if(a===v9)return i.COMPRESSED_RG11_EAC;if(a===Be)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===Ie||a===Ne||a===Oe||a===Ue||a===Ge||a===qe||a===We||a===Xe||a===je||a===Ye||a===Ke||a===Je||a===$e||a===Qe)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(a===Ie)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Ne)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Oe)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Ue)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Ge)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===qe)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===We)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Xe)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===je)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Ye)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Ke)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Je)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===$e)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Qe)return r===M0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===ta||a===ea||a===aa)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(a===ta)return r===M0?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===ea)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===aa)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===sa||a===ca||a===f9||a===ia)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(a===sa)return i.COMPRESSED_RED_RGTC1_EXT;if(a===ca)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===f9)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===ia)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===b6?c.UNSIGNED_INT_24_8:c[a]!==void 0?c[a]:null}return{convert:e}}var Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let a=new J8(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,a=new E3({vertexShader:Px,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new L2(new $8(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vi=class extends z4{constructor(t,e){super();let a=this,s=null,i=1,r=null,l="local-floor",n=1,o=null,h=null,m=null,u=null,p=null,g=null,z=typeof XRWebGLBinding<"u",d=new gi,f={},x=e.getContextAttributes(),_=null,M=null,A=[],b=[],v=new W1,w=null,E=null,S=new d2;S.viewport=new m0;let R=new d2;R.viewport=new m0;let k=[S,R],V=new be,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let p1=A[j];return p1===void 0&&(p1=new d7,A[j]=p1),p1.getTargetRaySpace()},this.getControllerGrip=function(j){let p1=A[j];return p1===void 0&&(p1=new d7,A[j]=p1),p1.getGripSpace()},this.getHand=function(j){let p1=A[j];return p1===void 0&&(p1=new d7,A[j]=p1),p1.getHandSpace()};function q(j){let p1=b.indexOf(j.inputSource);if(p1===-1)return;let b1=A[p1];b1!==void 0&&(b1.update(j.inputSource,j.frame,o||r),b1.dispatchEvent({type:j.type,data:j.inputSource}))}function P(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<A.length;j++){let p1=b[j];p1!==null&&(b[j]=null,A[j].disconnect(p1))}D=null,B=null,d.reset();for(let j in f)delete f[j];if(t.setRenderTarget(_),p=null,u=null,m=null,s=null,M=null,P1.stop(),a.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),E!==null){let j=E.camera;j.fov=E.fov,j.zoom=E.zoom,j.updateProjectionMatrix(),E=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){i=j,a.isPresenting===!0&&R1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,a.isPresenting===!0&&R1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||r},this.setReferenceSpace=function(j){o=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&z&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",P),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),z&&"createProjectionLayer"in XRWebGLBinding.prototype){let b1=null,y1=null,d1=null;x.depth&&(d1=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,b1=x.stencil?A4:f4,y1=x.stencil?b6:a4);let E1={colorFormat:e.RGBA8,depthFormat:d1,scaleFactor:i};m=this.getBinding(),u=m.createProjectionLayer(E1),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new L3(u.textureWidth,u.textureHeight,{format:U3,type:p3,depthTexture:new K4(u.textureWidth,u.textureHeight,y1,void 0,void 0,void 0,void 0,void 0,void 0,b1),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let b1={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(s,e,b1),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new L3(p.framebufferWidth,p.framebufferHeight,{format:U3,type:p3,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(n),o=null,r=await s.requestReferenceSpace(l),P1.setContext(s),P1.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Y(j){for(let p1=0;p1<j.removed.length;p1++){let b1=j.removed[p1],y1=b.indexOf(b1);y1>=0&&(b[y1]=null,A[y1].disconnect(b1))}for(let p1=0;p1<j.added.length;p1++){let b1=j.added[p1],y1=b.indexOf(b1);if(y1===-1){for(let E1=0;E1<A.length;E1++)if(E1>=b.length){b.push(b1),y1=E1;break}else if(b[E1]===null){b[E1]=b1,y1=E1;break}if(y1===-1)break}let d1=A[y1];d1&&d1.connect(b1)}}function G(j,p1){p1===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(p1.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let p1=j.near,b1=j.far;d.texture!==null&&(d.depthNear>0&&(p1=d.depthNear),d.depthFar>0&&(b1=d.depthFar)),V.near=R.near=S.near=p1,V.far=R.far=S.far=b1,(D!==V.near||B!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,B=V.far),V.layers.mask=j.layers.mask|6,S.layers.mask=V.layers.mask&-5,R.layers.mask=V.layers.mask&-3;let y1=j.parent,d1=V.cameras;G(V,y1);for(let E1=0;E1<d1.length;E1++)G(d1[E1],y1);V.projectionMatrix.copy(S.projectionMatrix),V.projectionMatrixInverse.copy(S.projectionMatrixInverse),E===null&&j.isPerspectiveCamera&&(E={camera:j,fov:j.fov,zoom:j.zoom}),H(j,V,y1)};function H(j,p1,b1){b1===null?j.matrix.copy(p1.matrixWorld):(j.matrix.copy(b1.matrixWorld),j.matrix.invert(),j.matrix.multiply(p1.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(p1.projectionMatrix),j.projectionMatrixInverse.copy(p1.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=p6*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return n},this.setFoveation=function(j){n=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(V)},this.getCameraTexture=function(j){return f[j]};let l1=null;function f1(j,p1){if(h=p1.getViewerPose(o||r),g=p1,h!==null){let b1=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let y1=!1;b1.length!==V.cameras.length&&(V.cameras.length=0,y1=!0);for(let _1=0;_1<b1.length;_1++){let q1=b1[_1],k1=null;if(p!==null)k1=p.getViewport(q1);else{let p0=m.getViewSubImage(u,q1);k1=p0.viewport,_1===0&&(t.setRenderTargetTextures(M,p0.colorTexture,p0.depthStencilTexture),t.setRenderTarget(M))}let F1=k[_1];F1===void 0&&(F1=new d2,F1.layers.enable(_1),F1.viewport=new m0,k[_1]=F1),F1.matrix.fromArray(q1.transform.matrix),F1.matrix.decompose(F1.position,F1.quaternion,F1.scale),F1.projectionMatrix.fromArray(q1.projectionMatrix),F1.projectionMatrixInverse.copy(F1.projectionMatrix).invert(),F1.viewport.set(k1.x,k1.y,k1.width,k1.height),_1===0&&(V.matrix.copy(F1.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),y1===!0&&V.cameras.push(F1)}let d1=s.enabledFeatures;if(d1&&d1.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&z){m=a.getBinding();let _1=m.getDepthInformation(b1[0]);_1&&_1.isValid&&_1.texture&&d.init(_1,s.renderState)}if(d1&&d1.includes("camera-access")&&z){t.state.unbindTexture(),m=a.getBinding();for(let _1=0;_1<b1.length;_1++){let q1=b1[_1].camera;if(q1){let k1=f[q1];k1||(k1=new J8,f[q1]=k1);let F1=m.getCameraImage(q1);k1.sourceTexture=F1}}}}for(let b1=0;b1<A.length;b1++){let y1=b[b1],d1=A[b1];y1!==null&&d1!==void 0&&d1.update(y1,p1,o||r)}l1&&l1(j,p1),p1.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:p1}),g=null}let P1=new Xh;P1.setAnimationLoop(f1),this.setAnimationLoop=function(j){l1=j},this.dispose=function(){}}},Bx=new X1,su=new G1;su.set(-1,0,0,0,1,0,0,0,1);function Ix(c,t){function e(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function a(d,f){f.color.getRGB(d.fogColor.value,ai(c)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,x,_,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?i(d,f):f.isMeshLambertMaterial?(i(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(i(d,f),m(d,f)):f.isMeshPhongMaterial?(i(d,f),h(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(i(d,f),u(d,f),f.isMeshPhysicalMaterial&&p(d,f,M)):f.isMeshMatcapMaterial?(i(d,f),g(d,f)):f.isMeshDepthMaterial?i(d,f):f.isMeshDistanceMaterial?(i(d,f),z(d,f)):f.isMeshNormalMaterial?i(d,f):f.isLineBasicMaterial?(r(d,f),f.isLineDashedMaterial&&l(d,f)):f.isPointsMaterial?n(d,f,x,_):f.isSpriteMaterial?o(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function i(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,e(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===e3&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,e(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===e3&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,e(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,e(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let x=t.get(f),_=x.envMap,M=x.envMapRotation;_&&(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(su),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,d.aoMapTransform))}function r(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform))}function l(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function n(d,f,x,_){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*x,d.scale.value=_*.5,f.map&&(d.map.value=f.map,e(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function m(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function u(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function p(d,f,x){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===e3&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function z(d,f){let x=t.get(f).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function Nx(c,t,e,a){let s={},i={};function r(x,_){let M=_.program;a.uniformBlockBinding(x,M,s[x.id])}function l(x,_){let M=s[x.id];M===void 0&&(g(x),M=n(x),s[x.id]=M,x.addEventListener("dispose",d));let A=_.program;a.updateUBOMapping(x,A);let b=t.render.frame;i[x.id]!==b&&(o(x),i[x.id]=b)}function n(x){let _=c.createBuffer(),M=x.__size,A=x.usage;return c.bindBuffer(c.UNIFORM_BUFFER,_),c.bufferData(c.UNIFORM_BUFFER,M,A),c.bindBuffer(c.UNIFORM_BUFFER,null),_}function o(x){let _=s[x.id],M=x.uniforms,A=x.__cache;c.bindBuffer(c.UNIFORM_BUFFER,_);for(let b=0,v=M.length;b<v;b++){let w=M[b];if(Array.isArray(w))for(let E=0,S=w.length;E<S;E++)h(w[E],b,E,A);else h(w,b,0,A)}c.bindBuffer(c.UNIFORM_BUFFER,null)}function h(x,_,M,A){if(u(x,_,M,A)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let w=0;for(let E=0;E<v.length;E++){let S=v[E],R=z(S,!0);m(S,x.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,x.__data,0);c.bufferSubData(c.UNIFORM_BUFFER,b,x.__data)}}function m(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function u(x,_,M,A){let b=x.value,v=_+"_"+M;if(Array.isArray(b)){A[v]===void 0&&(A[v]=[]);let w=A[v],E=!1;for(let S=0;S<b.length;S++)p(b[S],w,S)===!0&&(E=!0);return E}return p(b,A,v)}function p(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let A=_[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let _=x.uniforms,M=0,A=16;for(let v=0,w=_.length;v<w;v++){let E=Array.isArray(_[v])?_[v]:[_[v]];for(let S=0,R=E.length;S<R;S++){let k=E[S],V=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(_[v])||Array.isArray(k.value),B=M;for(let P=0,Y=V.length;P<Y;P++){let G=V[P],H=z(G,D),l1=M%A,f1=l1%H.boundary,P1=l1+f1;M+=f1,P1!==0&&A-P1<H.storage&&(M+=A-P1),P===0&&(B=M),M+=H.storage}let q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new q((M-B)/Float32Array.BYTES_PER_ELEMENT),k.__offset=B}}let b=M%A;return b>0&&(M+=A-b),x.__size=M,x.__cache={},this}function z(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?R1("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):R1("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(x){let _=x.target;_.removeEventListener("dispose",d),c.deleteBuffer(s[_.id]),delete s[_.id],delete i[_.id]}function f(){for(let x in s)c.deleteBuffer(s[x]);s={},i={}}return{bind:r,update:l,dispose:f}}var Ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S4=null;function Ux(){return S4===null&&(S4=new M7(Ox,16,16,V5,s4),S4.name="DFG_LUT",S4.minFilter=g2,S4.magFilter=g2,S4.wrapS=I3,S4.wrapT=I3,S4.generateMipmaps=!1,S4.needsUpdate=!0),S4}var da=class{constructor(t={}){let{canvas:e=zh(),context:a=null,depth:s=!0,stencil:i=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=p3}=t;this.isWebGLRenderer=!0;let g;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=a.getContextAttributes().alpha}else g=r;let z=p,d=new Set([He,Le,Se]),f=new Set([p3,a4,T7,b6,ye,Ae]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,v=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=C4,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1,k=null,V=null,D=null,B=null;this._outputColorSpace=p2;let q=0,P=0,Y=null,G=-1,H=null,l1=new m0,f1=new m0,P1=null,j=new I1(0),p1=0,b1=e.width,y1=e.height,d1=1,E1=null,b0=null,_1=new m0(0,0,b1,y1),q1=new m0(0,0,b1,y1),k1=!1,F1=new H5,p0=new ne,r0=!1,K=!1,a0=new X1,$0=new O,H0=new m0,l0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G0=!1;function Q0(){return Y===null?d1:1}let Z=a;function v0(y,F){return e.getContext(y,F)}let h0,U1,u1,d0,V1,Z1,L,C,I,c1,e1,m1,g1,U,$,h1,w1,T,J,i1,n1,v1,a1;try{let y={alpha:!0,depth:s,stencil:i,antialias:l,premultipliedAlpha:n,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",s1,!1),e.addEventListener("webglcontextrestored",r1,!1),e.addEventListener("webglcontextcreationerror",t1,!1),Z===null){let F="webgl2";if(Z=v0(F,y),Z===null)throw v0(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}o1()}catch(y){throw e.removeEventListener("webglcontextlost",s1,!1),e.removeEventListener("webglcontextrestored",r1,!1),e.removeEventListener("webglcontextcreationerror",t1,!1),B1("WebGLRenderer: "+y.message),y}function o1(){h0=new tz(Z),h0.init(),n1=new Dx(Z,h0),U1=new Uf(Z,h0,t,n1),u1=new Fx(Z,h0),U1.reversedDepthBuffer&&u&&u1.buffers.depth.setReversed(!0),V=Z.createFramebuffer(),D=Z.createFramebuffer(),B=Z.createFramebuffer(),d0=new sz(Z),V1=new Mx,Z1=new Rx(Z,h0,u1,V1,U1,n1,d0),L=new Qf(S),C=new eg(Z),v1=new Nf(Z,C),I=new ez(Z,C,d0,v1),c1=new iz(Z,I,C,v1,d0),T=new cz(Z,U1,Z1),$=new Gf(V1),e1=new xx(S,L,h0,U1,v1,$),m1=new Ix(S,V1),g1=new wx,U=new Lx(h0),w1=new If(S,L,u1,c1,g,n),h1=new kx(S,c1,U1),a1=new Nx(Z,d0,U1,u1),J=new Of(Z,h0,d0),i1=new az(Z,h0,d0),d0.programs=e1.programs,S.capabilities=U1,S.extensions=h0,S.properties=V1,S.renderLists=g1,S.shadowMap=h1,S.state=u1,S.info=d0}z!==p3&&(E=new lz(z,e.width,e.height,l,s,i));let Q=new vi(S,Z);this.xr=Q,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let y=h0.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=h0.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return d1},this.setPixelRatio=function(y){y===void 0||y===d1||(d1=y,this.setSize(b1,y1,!1))},this.getSize=function(y){return y.set(b1,y1)},this.setSize=function(y,F,X=!0){if(Q.isPresenting){R1("WebGLRenderer: Can't change size while VR device is presenting.");return}b1=y,y1=F,e.width=Math.floor(y*d1),e.height=Math.floor(F*d1),X===!0&&(e.style.width=y+"px",e.style.height=F+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(b1*d1,y1*d1).floor()},this.setDrawingBufferSize=function(y,F,X){b1=y,y1=F,d1=X,e.width=Math.floor(y*X),e.height=Math.floor(F*X),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(z===p3){B1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){R1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(l1)},this.getViewport=function(y){return y.copy(_1)},this.setViewport=function(y,F,X,N){y.isVector4?_1.set(y.x,y.y,y.z,y.w):_1.set(y,F,X,N),u1.viewport(l1.copy(_1).multiplyScalar(Q0()).round())},this.getScissor=function(y){return y.copy(q1)},this.setScissor=function(y,F,X,N){y.isVector4?q1.set(y.x,y.y,y.z,y.w):q1.set(y,F,X,N),u1.scissor(f1.copy(q1).multiplyScalar(Q0()).round())},this.getScissorTest=function(){return k1},this.setScissorTest=function(y){u1.setScissorTest(k1=y)},this.setOpaqueSort=function(y){E1=y},this.setTransparentSort=function(y){b0=y},this.getClearColor=function(y){return y.copy(w1.getClearColor())},this.setClearColor=function(){w1.setClearColor(...arguments)},this.getClearAlpha=function(){return w1.getClearAlpha()},this.setClearAlpha=function(){w1.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,X=!0){let N=0;if(y){let W=!1;if(Y!==null){let x1=Y.texture.format;W=d.has(x1)}if(W){let x1=Y.texture.type,L1=f.has(x1),M1=w1.getClearColor(),A1=w1.getClearAlpha(),D1=M1.r,N1=M1.g,n0=M1.b;L1?(x[0]=D1,x[1]=N1,x[2]=n0,x[3]=A1,Z.clearBufferuiv(Z.COLOR,0,x)):(_[0]=D1,_[1]=N1,_[2]=n0,_[3]=A1,Z.clearBufferiv(Z.COLOR,0,_))}else N|=Z.COLOR_BUFFER_BIT}F&&(N|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(N|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&Z.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){e.removeEventListener("webglcontextlost",s1,!1),e.removeEventListener("webglcontextrestored",r1,!1),e.removeEventListener("webglcontextcreationerror",t1,!1),E!==null&&E.dispose(),w1.dispose(),g1.dispose(),U.dispose(),Z1.dispose(),V1.dispose(),L.dispose(),c1.dispose(),I.dispose(),v1.dispose(),a1.dispose(),e1.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",y0),Q.removeEventListener("sessionend",z0),l2.stop()};function s1(y){y.preventDefault(),B8("WebGLRenderer: Context Lost."),R=!0}function r1(){B8("WebGLRenderer: Context Restored."),R=!1;let y=d0.autoReset,F=h1.enabled,X=h1.autoUpdate,N=h1.needsUpdate,W=h1.type;o1(),d0.autoReset=y,h1.enabled=F,h1.autoUpdate=X,h1.needsUpdate=N,h1.type=W}function t1(y){B1("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function z1(y){let F=y.target;F.removeEventListener("dispose",z1),K1(F)}function K1(y){O1(y),V1.remove(y)}function O1(y){let F=V1.get(y).programs;F!==void 0&&(F.forEach(function(X){e1.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&e1.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,X,N,W,x1){F===null&&(F=l0);let L1=W.isMesh&&W.matrixWorld.determinantAffine()<0,M1=V3(y,F,X,N,W);u1.setMaterial(N,L1);let A1=X.index,D1=1;if(N.wireframe===!0){if(A1=I.getWireframeAttribute(X),A1===void 0)return;D1=2}let N1=X.drawRange,n0=X.attributes.position,T1=N1.start*D1,s0=(N1.start+N1.count)*D1;x1!==null&&(T1=Math.max(T1,x1.start*D1),s0=Math.min(s0,(x1.start+x1.count)*D1)),A1!==null?(T1=Math.max(T1,0),s0=Math.min(s0,A1.count)):n0!=null&&(T1=Math.max(T1,0),s0=Math.min(s0,n0.count));let X0=s0-T1;if(X0<0||X0===1/0)return;v1.setup(W,N,M1,X,A1);let E0,_0=J;if(A1!==null&&(E0=C.get(A1),_0=i1,_0.setIndex(E0)),W.isMesh)N.wireframe===!0?(u1.setLineWidth(N.wireframeLinewidth*Q0()),_0.setMode(Z.LINES)):_0.setMode(Z.TRIANGLES);else if(W.isLine){let E2=N.linewidth;E2===void 0&&(E2=1),u1.setLineWidth(E2*Q0()),W.isLineSegments?_0.setMode(Z.LINES):W.isLineLoop?_0.setMode(Z.LINE_LOOP):_0.setMode(Z.LINE_STRIP)}else W.isPoints?_0.setMode(Z.POINTS):W.isSprite&&_0.setMode(Z.TRIANGLES);if(W.isBatchedMesh)if(h0.get("WEBGL_multi_draw"))_0.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let E2=W._multiDrawStarts,H1=W._multiDrawCounts,U2=W._multiDrawCount,f0=A1?C.get(A1).bytesPerElement:1,B5=V1.get(N).currentProgram.getUniforms();for(let T2=0;T2<U2;T2++)B5.setValue(Z,"_gl_DrawID",T2),_0.render(E2[T2]/f0,H1[T2])}else if(W.isInstancedMesh)_0.renderInstances(T1,X0,W.count);else if(X.isInstancedBufferGeometry){let E2=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,H1=Math.min(X.instanceCount,E2);_0.renderInstances(T1,X0,H1)}else _0.render(T1,X0)};function k0(y,F,X,N){k!==null&&y.isNodeMaterial&&k.setObject(N,y),r0===!0&&$.setState(y,X,!1),y.transparent===!0&&y.side===m3&&y.forceSinglePass===!1?(y.side=e3,y.needsUpdate=!0,v3(y,F,N),y.side=w4,y.needsUpdate=!0,v3(y,F,N),y.side=m3):v3(y,F,N)}this.compile=function(y,F,X=null){X===null&&(X=y),k!==null&&k.renderStart(y,F,X),b=U.get(X),b.init(F),w.push(b),X.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),y!==X&&y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),K=this.localClippingEnabled,r0=$.init(this.clippingPlanes,K),r0===!0&&$.setGlobalState(this.clippingPlanes,F),k!==null&&h1.render(b.state.shadowsArray,X,F);let N=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let x1=W.material;if(x1)if(Array.isArray(x1))for(let L1=0;L1<x1.length;L1++){let M1=x1[L1];k0(M1,X,F,W),N.add(M1)}else k0(x1,X,F,W),N.add(x1)}),b=w.pop(),k!==null&&k.renderEnd(),N},this.compileAsync=function(y,F,X=null){let N=this.compile(y,F,X);return new Promise(W=>{function x1(){if(N.forEach(function(L1){let A1=V1.get(L1).currentProgram;(A1===void 0||A1.isReady())&&N.delete(L1)}),N.size===0){W(y);return}setTimeout(x1,10)}h0.get("KHR_parallel_shader_compile")!==null?x1():setTimeout(x1,10)})};let a2=null;function F0(y){a2&&a2(y)}function y0(){l2.stop()}function z0(){l2.start()}let l2=new Xh;l2.setAnimationLoop(F0),typeof self<"u"&&l2.setContext(self),this.setAnimationLoop=function(y){a2=y,Q.setAnimationLoop(y),y===null?l2.stop():l2.start()},Q.addEventListener("sessionstart",y0),Q.addEventListener("sessionend",z0),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){B1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;k!==null&&k.renderStart(y,F);let X=Q.enabled===!0&&Q.isPresenting===!0,N=E!==null&&(Y===null||X)&&E.begin(S,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(F),F=Q.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,F,Y),b=U.get(y,w.length),b.init(F),b.state.textureUnits=Z1.getTextureUnits(),w.push(b),a0.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?p0.setFromArrayCamera(F):F1.setFromProjectionMatrix(a0,N3,F.reversedDepth),K=this.localClippingEnabled,r0=$.init(this.clippingPlanes,K),A=g1.get(y,v.length),A.init(),v.push(A),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let L1=S.xr.getDepthSensingMesh();L1!==null&&A0(L1,F,-1/0,S.sortObjects)}A0(y,F,0,S.sortObjects),A.finish(),k!==null&&k.updateLights(b.state.lightsArray),S.sortObjects===!0&&A.sort(E1,b0),G0=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,G0&&w1.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),r0===!0&&$.beginShadows();let W=b.state.shadowsArray;if(h1.render(W,y,F),r0===!0&&$.endShadows(),(N&&E.hasRenderPass())===!1){let L1=A.opaque,M1=A.transmissive;if(b.setupLights(),F.isArrayCamera){let A1=F.cameras;if(M1.length>0)for(let D1=0,N1=A1.length;D1<N1;D1++){let n0=A1[D1];g3(L1,M1,y,n0)}G0&&w1.render(y);for(let D1=0,N1=A1.length;D1<N1;D1++){let n0=A1[D1];H2(A,y,n0,n0.viewport)}}else M1.length>0&&g3(L1,M1,y,F),G0&&w1.render(y),H2(A,y,F)}Y!==null&&P===0&&(Z1.updateMultisampleRenderTarget(Y),Z1.updateRenderTargetMipmap(Y)),N&&E.end(S),y.isScene===!0&&y.onAfterRender(S,y,F),v1.resetDefaultState(),G=-1,H=null,w.pop(),w.length>0?(b=w[w.length-1],Z1.setTextureUnits(b.state.textureUnits),r0===!0&&$.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,k!==null&&k.renderEnd()};function A0(y,F,X,N){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let L1=F.isArrayCamera?p0:F1;if(!y.frustumCulled||y.intersectsFrustum(L1)){N&&H0.setFromMatrixPosition(y.matrixWorld).applyMatrix4(a0);let M1=c1.update(y),A1=y.material;A1.visible&&A.push(y,M1,A1,X,H0.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let L1=F.isArrayCamera?p0:F1;if(!y.frustumCulled||y.intersectsFrustum(L1)){let M1=c1.update(y),A1=y.material;if(N&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),H0.copy(y.boundingSphere.center)):(M1.boundingSphere===null&&M1.computeBoundingSphere(),H0.copy(M1.boundingSphere.center)),H0.applyMatrix4(y.matrixWorld).applyMatrix4(a0)),Array.isArray(A1)){let D1=M1.groups;for(let N1=0,n0=D1.length;N1<n0;N1++){let T1=D1[N1],s0=A1[T1.materialIndex];s0&&s0.visible&&A.push(y,M1,s0,X,H0.z,T1,F)}}else A1.visible&&A.push(y,M1,A1,X,H0.z,null,F)}}}let x1=y.children;for(let L1=0,M1=x1.length;L1<M1;L1++)A0(x1[L1],F,X,N)}function H2(y,F,X,N){let{opaque:W,transmissive:x1,transparent:L1}=y;b.setupLightsView(X),r0===!0&&$.setGlobalState(S.clippingPlanes,X),N&&u1.viewport(l1.copy(N)),W.length>0&&q0(W,F,X),x1.length>0&&q0(x1,F,X),L1.length>0&&q0(L1,F,X),u1.buffers.depth.setTest(!0),u1.buffers.depth.setMask(!0),u1.buffers.color.setMask(!0),u1.setPolygonOffset(!1)}function g3(y,F,X,N){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[N.id]===void 0){let T1=h0.has("EXT_color_buffer_half_float")||h0.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[N.id]=new L3(1,1,{generateMipmaps:!0,type:T1?s4:p3,minFilter:y4,samples:Math.max(4,U1.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:t0.workingColorSpace})}let x1=b.state.transmissionRenderTarget[N.id],L1=N.viewport||l1;x1.setSize(L1.z*S.transmissionResolutionScale,L1.w*S.transmissionResolutionScale);let M1=S.getRenderTarget(),A1=S.getActiveCubeFace(),D1=S.getActiveMipmapLevel();S.setRenderTarget(x1),S.getClearColor(j),p1=S.getClearAlpha(),p1<1&&S.setClearColor(16777215,.5),S.clear(),G0&&w1.render(X);let N1=S.toneMapping;S.toneMapping=C4;let n0=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),b.setupLightsView(N),r0===!0&&$.setGlobalState(S.clippingPlanes,N),q0(y,X,N),Z1.updateMultisampleRenderTarget(x1),Z1.updateRenderTargetMipmap(x1),h0.has("WEBGL_multisampled_render_to_texture")===!1){let T1=!1;for(let s0=0,X0=F.length;s0<X0;s0++){let E0=F[s0],{object:_0,geometry:E2,material:H1,group:U2}=E0;if(H1.side===m3&&_0.layers.test(N.layers)){let f0=H1.side;H1.side=e3,H1.needsUpdate=!0,s2(_0,X,N,E2,H1,U2),H1.side=f0,H1.needsUpdate=!0,T1=!0}}T1===!0&&(Z1.updateMultisampleRenderTarget(x1),Z1.updateRenderTargetMipmap(x1))}S.setRenderTarget(M1,A1,D1),S.setClearColor(j,p1),n0!==void 0&&(N.viewport=n0),S.toneMapping=N1}function q0(y,F,X){let N=F.isScene===!0?F.overrideMaterial:null;for(let W=0,x1=y.length;W<x1;W++){let L1=y[W],{object:M1,geometry:A1,group:D1}=L1,N1=L1.material;N1.allowOverride===!0&&N!==null&&(N1=N),M1.layers.test(X.layers)&&s2(M1,F,X,A1,N1,D1)}}function s2(y,F,X,N,W,x1){k!==null&&W.isNodeMaterial&&k.setObject(y,W),y.onBeforeRender(S,F,X,N,W,x1),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(S,F,X,N,y,x1),W.transparent===!0&&W.side===m3&&W.forceSinglePass===!1?(W.side=e3,W.needsUpdate=!0,S.renderBufferDirect(X,F,N,W,y,x1),W.side=w4,W.needsUpdate=!0,S.renderBufferDirect(X,F,N,W,y,x1),W.side=m3):S.renderBufferDirect(X,F,N,W,y,x1),y.onAfterRender(S,F,X,N,W,x1)}function n2(y){let F=0;for(let X of y)X.texture!==null&&F++;return F}function v3(y,F,X){F.isScene!==!0&&(F=l0);let N=V1.get(y),W=b.state.lights,x1=b.state.shadowsArray,L1=W.state.version,M1=e1.getParameters(y,W.state,x1,F,X,b.state.lightProbeGridArray),A1=e1.getProgramCacheKey(M1),D1=N.programs;N.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,N.fog=F.fog;let N1=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;N.envMap=L.get(y.envMap||N.environment,N1),N.envMapRotation=N.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,D1===void 0&&(y.addEventListener("dispose",z1),D1=new Map,N.programs=D1,N.programVariants=new Map);let n0=D1.get(A1);if(n0!==void 0){if(N.currentProgram===n0&&N.lightsStateVersion===L1)return W0(y,M1),n0}else M1.uniforms=e1.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,X,M1),y.onBeforeCompile(M1,S),n0=e1.acquireProgram(M1,A1),D1.set(A1,n0),N.uniforms=M1.uniforms;let T1=N.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(T1.clippingPlanes=$.uniform),W0(y,M1),N.needsLights=H9(y),N.lightsStateVersion=L1,N.needsLights&&(T1.ambientLightColor.value=W.state.ambient,T1.sunLights.value=W.state.sun,T1.sunLightShadows.value=W.state.sunShadow,T1.directionalLights.value=W.state.directional,T1.directionalLightShadows.value=W.state.directionalShadow,T1.spotLights.value=W.state.spot,T1.spotLightShadows.value=W.state.spotShadow,T1.rectAreaLights.value=W.state.rectArea,T1.ltc_1.value=W.state.rectAreaLTC1,T1.ltc_2.value=W.state.rectAreaLTC2,T1.pointLights.value=W.state.point,T1.pointLightShadows.value=W.state.pointShadow,T1.hemisphereLights.value=W.state.hemi,T1.sunShadowMatrix.value=W.state.sunShadowMatrix,T1.sunShadowCascade.value=W.state.sunShadowCascade,T1.directionalShadowMatrix.value=W.state.directionalShadowMatrix,T1.spotLightMatrix.value=W.state.spotLightMatrix,T1.spotLightMap.value=W.state.spotLightMap,T1.pointShadowMatrix.value=W.state.pointShadowMatrix),N.numLightProbeGrids=n2(b.state.lightProbeGridArray),N.currentProgram=n0,N.uniformsList=null,n0}function A6(y,F,X,N,W){let x1=V1.get(y),L1=x1.currentProgram.id+","+N+","+W,M1=x1.programVariants.get(L1);return M1===void 0?(M1=v3(y,F,X),x1.programVariants.set(L1,M1)):(x1.currentProgram=M1,x1.uniformsList=null,x1.outputColorSpace=N,x1.toneMapping=W),M1}function o2(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=k7.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function W0(y,F){let X=V1.get(y);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function V3(y,F,X,N,W){F.isScene!==!0&&(F=l0),Z1.resetTextureUnits();let x1=F.fog,L1=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?F.environment:null,M1=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:t0.workingColorSpace,A1=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,D1=L.get(N.envMap||L1,A1),N1=N.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,n0=!!X.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),T1=!!X.morphAttributes.position,s0=!!X.morphAttributes.normal,X0=!!X.morphAttributes.color,E0=C4;N.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(E0=S.toneMapping);let _0=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,E2=_0!==void 0?_0.length:0,H1=V1.get(N),U2=b.state.lights;if(r0===!0&&(K===!0||y!==H)){let V0=y===H&&N.id===G;$.setState(N,y,V0)}let f0=!1,B5=!1;N.version===H1.__version?H1.needsLights&&H1.lightsStateVersion!==U2.state.version||W.isBatchedMesh&&H1.batching===!1||!W.isBatchedMesh&&H1.batching===!0||W.isBatchedMesh&&H1.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&H1.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&H1.instancing===!1||!W.isInstancedMesh&&H1.instancing===!0||W.isSkinnedMesh&&H1.skinning===!1||!W.isSkinnedMesh&&H1.skinning===!0||W.isInstancedMesh&&H1.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&H1.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&H1.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&H1.instancingMorph===!1&&W.morphTexture!==null||H1.envMap!==D1||N.fog===!0&&H1.fog!==x1||H1.numClippingPlanes!==void 0&&(H1.numClippingPlanes!==$.numPlanes||H1.numIntersection!==$.numIntersection)||H1.vertexAlphas!==N1||H1.vertexTangents!==n0||H1.morphTargets!==T1||H1.morphNormals!==s0||H1.morphColors!==X0||H1.morphTargetsCount!==E2||H1.numLightProbeGrids!==n2(b.state.lightProbeGridArray)?f0=!0:(H1.outputColorSpace!==M1||H1.toneMapping!==E0)&&(B5=!0):(f0=!0,H1.__version=N.version);let T2=H1.currentProgram;(f0===!0||B5===!0)&&(T2=B5===!0?A6(N,F,W,M1,E0):v3(N,F,W),k&&N.isNodeMaterial&&k.onUpdateProgram(N,T2,H1));let E9=!1,n5=!1,I5=!1,u0=T2.getUniforms(),x2=H1.uniforms;if(u1.useProgram(T2.program)&&(E9=!0,n5=!0,I5=!0),N.id!==G&&(G=N.id,n5=!0),E9||H!==y){u1.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),u0.setValue(Z,"projectionMatrix",y.projectionMatrix),u0.setValue(Z,"viewMatrix",y.matrixWorldInverse);let h2=u0.map.cameraPosition;h2!==void 0&&h2.setValue(Z,$0.setFromMatrixPosition(y.matrixWorld)),U1.logarithmicDepthBuffer&&u0.setValue(Z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&u0.setValue(Z,"isOrthographic",y.isOrthographicCamera===!0),H!==y&&(H=y,n5=!0,I5=!0)}if(H1.needsLights&&(U2.state.sunShadowMap.length>0&&u0.setValue(Z,"sunShadowMap",U2.state.sunShadowMap,Z1),U2.state.directionalShadowMap.length>0&&u0.setValue(Z,"directionalShadowMap",U2.state.directionalShadowMap,Z1),U2.state.spotShadowMap.length>0&&u0.setValue(Z,"spotShadowMap",U2.state.spotShadowMap,Z1),U2.state.pointShadowMap.length>0&&u0.setValue(Z,"pointShadowMap",U2.state.pointShadowMap,Z1)),W.isSkinnedMesh){u0.setOptional(Z,W,"bindMatrix"),u0.setOptional(Z,W,"bindMatrixInverse");let V0=W.skeleton;V0&&(V0.boneTexture===null&&V0.computeBoneTexture(),u0.setValue(Z,"boneTexture",V0.boneTexture,Z1))}W.isBatchedMesh&&(u0.setOptional(Z,W,"batchingTexture"),u0.setValue(Z,"batchingTexture",W._matricesTexture,Z1),u0.setOptional(Z,W,"batchingIdTexture"),u0.setValue(Z,"batchingIdTexture",W._indirectTexture,Z1),u0.setOptional(Z,W,"batchingColorTexture"),W._colorsTexture!==null&&u0.setValue(Z,"batchingColorTexture",W._colorsTexture,Z1));let X3=X.morphAttributes;if((X3.position!==void 0||X3.normal!==void 0||X3.color!==void 0)&&T.update(W,X,T2),(n5||H1.receiveShadow!==W.receiveShadow)&&(H1.receiveShadow=W.receiveShadow,u0.setValue(Z,"receiveShadow",W.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&F.environment!==null&&(x2.envMapIntensity.value=F.environmentIntensity),x2.dfgLUT!==void 0&&(x2.dfgLUT.value=Ux()),n5){if(u0.setValue(Z,"toneMappingExposure",S.toneMappingExposure),H1.needsLights&&W7(x2,I5),x1&&N.fog===!0&&m1.refreshFogUniforms(x2,x1),m1.refreshMaterialUniforms(x2,N,d1,y1,b.state.transmissionRenderTarget[y.id]),H1.needsLights&&H1.numLightProbeGrids>0){let V0=M,h2=0;for(let l4 of b.state.lightProbeGridArray)l4.texture!==null&&(V0.textures[h2]=l4.texture,V0.min[h2]=l4.boundingBox.min,V0.max[h2]=l4.boundingBox.max,V0.resolution[h2]=l4.resolution,V0.intensity[h2]=l4.intensity,h2++);for(let l4 in V0)V0[l4].length=h2;x2.probesSH.value=V0.textures,x2.probesMin.value=V0.min,x2.probesMax.value=V0.max,x2.probesResolution.value=V0.resolution,x2.probesIntensity.value=V0.intensity}k7.upload(Z,o2(H1),x2,Z1)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(k7.upload(Z,o2(H1),x2,Z1),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&u0.setValue(Z,"center",W.center),u0.setValue(Z,"modelViewMatrix",W.modelViewMatrix),u0.setValue(Z,"normalMatrix",W.normalMatrix),u0.setValue(Z,"modelMatrix",W.matrixWorld),N.uniformsGroups!==void 0){let V0=N.uniformsGroups;for(let h2=0,l4=V0.length;h2<l4;h2++){let Gr=V0[h2];a1.update(Gr,T2),a1.bind(Gr,T2)}}return T2}function W7(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function H9(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,F,X){let N=V1.get(y);N.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),V1.get(y.texture).__webglTexture=F,V1.get(y.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:X,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let X=V1.get(y);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,X=0){Y=y,q=F,P=X;let N=null,W=!1,x1=!1;if(y){let M1=V1.get(y);if(M1.__useDefaultFramebuffer!==void 0){u1.bindFramebuffer(Z.FRAMEBUFFER,M1.__webglFramebuffer),l1.copy(y.viewport),f1.copy(y.scissor),P1=y.scissorTest,u1.viewport(l1),u1.scissor(f1),u1.setScissorTest(P1),G=-1;return}else if(M1.__webglFramebuffer===void 0)Z1.setupRenderTarget(y);else if(M1.__hasExternalTextures)Z1.rebindTextures(y,V1.get(y.texture).__webglTexture,V1.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let N1=y.depthTexture;if(M1.__boundDepthTexture!==N1){if(N1!==null&&V1.has(N1)&&(y.width!==N1.image.width||y.height!==N1.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z1.setupDepthRenderbuffer(y)}}let A1=y.texture;(A1.isData3DTexture||A1.isDataArrayTexture||A1.isCompressedArrayTexture)&&(x1=!0);let D1=V1.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(D1[F])?N=D1[F][X]:N=D1[F],W=!0):y.samples>0&&Z1.useMultisampledRTT(y)===!1?N=V1.get(y).__webglMultisampledFramebuffer:Array.isArray(D1)?N=D1[X]:N=D1,l1.copy(y.viewport),f1.copy(y.scissor),P1=y.scissorTest}else l1.copy(_1).multiplyScalar(d1).round(),f1.copy(q1).multiplyScalar(d1).round(),P1=k1;if(X!==0&&(N=V),u1.bindFramebuffer(Z.FRAMEBUFFER,N)&&u1.drawBuffers(y,N),u1.viewport(l1),u1.scissor(f1),u1.setScissorTest(P1),W){let M1=V1.get(y.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+F,M1.__webglTexture,X)}else if(x1){let M1=F;for(let A1=0;A1<y.textures.length;A1++){let D1=V1.get(y.textures[A1]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+A1,D1.__webglTexture,X,M1)}}else if(y!==null&&X!==0){let M1=V1.get(y.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,M1.__webglTexture,X)}G=-1};function l5(y){let F=V1.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=U1.textureFormatReadable(y.format),F.__typeReadable=U1.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,X,N,W,x1,L1,M1=0){if(!(y&&y.isWebGLRenderTarget)){B1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let A1=V1.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&L1!==void 0&&(A1=A1[L1]),Array.isArray(A1)&&(A1=A1[0]),A1){let D1=u1.getBoundFramebuffer(Z.READ_FRAMEBUFFER);u1.bindFramebuffer(Z.READ_FRAMEBUFFER,A1);try{let N1=y.textures[M1],n0=N1.format,T1=N1.type;y.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+M1);let s0=l5(N1);if(s0.__formatReadable===!1){B1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(s0.__typeReadable===!1){B1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-N&&X>=0&&X<=y.height-W&&Z.readPixels(F,X,N,W,n1.convert(n0),n1.convert(T1),x1)}finally{u1.bindFramebuffer(Z.READ_FRAMEBUFFER,D1)}}},this.readRenderTargetPixelsAsync=async function(y,F,X,N,W,x1,L1,M1=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let A1=V1.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&L1!==void 0&&(A1=A1[L1]),Array.isArray(A1)&&(A1=A1[0]),A1)if(F>=0&&F<=y.width-N&&X>=0&&X<=y.height-W){let D1=u1.getBoundFramebuffer(Z.READ_FRAMEBUFFER);u1.bindFramebuffer(Z.READ_FRAMEBUFFER,A1);let N1=y.textures[M1],n0=N1.format,T1=N1.type;y.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+M1);let s0=l5(N1);if(s0.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(s0.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let X0=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,X0),Z.bufferData(Z.PIXEL_PACK_BUFFER,x1.byteLength,Z.STREAM_READ),Z.readPixels(F,X,N,W,n1.convert(n0),n1.convert(T1),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),u1.bindFramebuffer(Z.READ_FRAMEBUFFER,D1);let E0=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Mh(Z,E0,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,X0),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,x1),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(X0),Z.deleteSync(E0),x1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,X=0){let N=Math.pow(2,-X),W=Math.floor(y.image.width*N),x1=Math.floor(y.image.height*N),L1=F!==null?F.x:0,M1=F!==null?F.y:0;Z1.setTexture2D(y,0),u1.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,X,0,0,L1,M1,W,x1),u1.unbindTexture()},this.copyTextureToTexture=function(y,F,X=null,N=null,W=0,x1=0){let L1,M1,A1,D1,N1,n0,T1,s0,X0,E0=y.isCompressedTexture?y.mipmaps[x1]:y.image;if(X!==null)L1=X.max.x-X.min.x,M1=X.max.y-X.min.y,A1=X.isBox3?X.max.z-X.min.z:1,D1=X.min.x,N1=X.min.y,n0=X.isBox3?X.min.z:0;else{let u0=Math.pow(2,-W);L1=Math.floor(y.width*u0),M1=Math.floor(y.height*u0),y.isDataArrayTexture?A1=E0.depth:y.isData3DTexture?A1=Math.floor(E0.depth*u0):A1=1,D1=0,N1=0,n0=0}N!==null?(T1=N.x,s0=N.y,X0=N.z):(T1=0,s0=0,X0=0);let _0=n1.convert(F.format),E2=n1.convert(F.type),H1;F.isData3DTexture?(Z1.setTexture3D(F,0),H1=Z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Z1.setTexture2DArray(F,0),H1=Z.TEXTURE_2D_ARRAY):(Z1.setTexture2D(F,0),H1=Z.TEXTURE_2D),u1.activeTexture(Z.TEXTURE0),u1.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,F.flipY),u1.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),u1.pixelStorei(Z.UNPACK_ALIGNMENT,F.unpackAlignment);let U2=u1.getParameter(Z.UNPACK_ROW_LENGTH),f0=u1.getParameter(Z.UNPACK_IMAGE_HEIGHT),B5=u1.getParameter(Z.UNPACK_SKIP_PIXELS),T2=u1.getParameter(Z.UNPACK_SKIP_ROWS),E9=u1.getParameter(Z.UNPACK_SKIP_IMAGES);u1.pixelStorei(Z.UNPACK_ROW_LENGTH,E0.width),u1.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,E0.height),u1.pixelStorei(Z.UNPACK_SKIP_PIXELS,D1),u1.pixelStorei(Z.UNPACK_SKIP_ROWS,N1),u1.pixelStorei(Z.UNPACK_SKIP_IMAGES,n0);let n5=y.isDataArrayTexture||y.isData3DTexture,I5=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let u0=V1.get(y),x2=V1.get(F),X3=V1.get(u0.__renderTarget),V0=V1.get(x2.__renderTarget);u1.bindFramebuffer(Z.READ_FRAMEBUFFER,X3.__webglFramebuffer),u1.bindFramebuffer(Z.DRAW_FRAMEBUFFER,V0.__webglFramebuffer);for(let h2=0;h2<A1;h2++)n5&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,V1.get(y).__webglTexture,W,n0+h2),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,V1.get(F).__webglTexture,x1,X0+h2)),Z.blitFramebuffer(D1,N1,D1+L1,N1+M1,T1,s0,T1+L1,s0+M1,Z.DEPTH_BUFFER_BIT,Z.NEAREST);u1.bindFramebuffer(Z.READ_FRAMEBUFFER,null),u1.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||V1.has(y)){let u0=V1.get(y),x2=V1.get(F);u1.bindFramebuffer(Z.READ_FRAMEBUFFER,D),u1.bindFramebuffer(Z.DRAW_FRAMEBUFFER,B);for(let X3=0;X3<A1;X3++)n5?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,u0.__webglTexture,W,n0+X3):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,u0.__webglTexture,W),I5?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,x2.__webglTexture,x1,X0+X3):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,x2.__webglTexture,x1),W!==0?Z.blitFramebuffer(D1,N1,D1+L1,N1+M1,T1,s0,T1+L1,s0+M1,Z.COLOR_BUFFER_BIT,Z.NEAREST):I5?Z.copyTexSubImage3D(H1,x1,T1,s0,X0+X3,D1,N1,L1,M1):Z.copyTexSubImage2D(H1,x1,T1,s0,D1,N1,L1,M1);u1.bindFramebuffer(Z.READ_FRAMEBUFFER,null),u1.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else I5?y.isDataTexture||y.isData3DTexture?Z.texSubImage3D(H1,x1,T1,s0,X0,L1,M1,A1,_0,E2,E0.data):F.isCompressedArrayTexture?Z.compressedTexSubImage3D(H1,x1,T1,s0,X0,E0.width,E0.height,A1,_0,E0.data):Z.texSubImage3D(H1,x1,T1,s0,X0,L1,M1,A1,_0,E2,E0):y.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,x1,T1,s0,L1,M1,_0,E2,E0.data):y.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,x1,T1,s0,E0.width,E0.height,_0,E0.data):Z.texSubImage2D(Z.TEXTURE_2D,x1,T1,s0,L1,M1,_0,E2,E0);u1.pixelStorei(Z.UNPACK_ROW_LENGTH,U2),u1.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,f0),u1.pixelStorei(Z.UNPACK_SKIP_PIXELS,B5),u1.pixelStorei(Z.UNPACK_SKIP_ROWS,T2),u1.pixelStorei(Z.UNPACK_SKIP_IMAGES,E9),x1===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&Z.generateMipmap(H1),u1.unbindTexture()},this.initRenderTarget=function(y){V1.get(y).__webglFramebuffer===void 0&&Z1.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Z1.setTextureCube(y,0):y.isData3DTexture?Z1.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Z1.setTexture2DArray(y,0):Z1.setTexture2D(y,0),u1.unbindTexture()},this.resetState=function(){q=0,P=0,Y=null,u1.reset(),v1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return N3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t0._getDrawingBufferColorSpace(t),e.unpackColorSpace=t0._getUnpackColorSpace()}};var qx=new Float64Array(1),jC=new Int32Array(qx.buffer);function fi(c,t){if(t===Xc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),c;if(t===V7||t===z9){let e=c.getIndex();if(e===null){let i=[],r=c.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)i.push(l);c.setIndex(i),e=c.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),c}let a=e.count-2,s=[];if(t===V7)for(let i=1;i<=a;i++)s.push(e.getX(0)),s.push(e.getX(i)),s.push(e.getX(i+1));else for(let i=0;i<a;i++)i%2===0?(s.push(e.getX(i)),s.push(e.getX(i+1)),s.push(e.getX(i+2))):(s.push(e.getX(i+2)),s.push(e.getX(i+1)),s.push(e.getX(i)));return s.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),c.setIndex(s),c.clearGroups(),c}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),c}function cu(c){let t=new Map,e=new Map,a=c.clone();return iu(c,a,function(s,i){t.set(i,s),e.set(s,i)}),a.traverse(function(s){if(!s.isSkinnedMesh)return;let i=s,r=t.get(s),l=r.skeleton.bones;i.skeleton=r.skeleton.clone(),i.bindMatrix.copy(r.bindMatrix),i.skeleton.bones=l.map(function(n){return e.get(n)}),i.bind(i.skeleton,i.bindMatrix)}),a}function iu(c,t,e){e(c,t);for(let a=0;a<c.children.length;a++)iu(c.children[a],t.children[a],e)}var fa=class extends b4{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new yi(e)}),this.register(function(e){return new Ai(e)}),this.register(function(e){return new _i(e)}),this.register(function(e){return new Ri(e)}),this.register(function(e){return new Di(e)}),this.register(function(e){return new Pi(e)}),this.register(function(e){return new Li(e)}),this.register(function(e){return new Hi(e)}),this.register(function(e){return new Ei(e)}),this.register(function(e){return new Ti(e)}),this.register(function(e){return new Ci(e)}),this.register(function(e){return new Vi(e)}),this.register(function(e){return new Si(e)}),this.register(function(e){return new Fi(e)}),this.register(function(e){return new ki(e)}),this.register(function(e){return new bi(e)}),this.register(function(e){return new za(e,e0.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new za(e,e0.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Zi(e)})}load(t,e,a,s){let i=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let o=e5.extractUrlBase(t);r=e5.resolveURL(o,this.path)}else r=e5.extractUrlBase(t);this.manager.itemStart(t);let l=function(o){s?s(o):console.error(o),i.manager.itemError(t),i.manager.itemEnd(t)},n=new y7(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setResponseType("arraybuffer"),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(t,function(o){try{i.parse(o,r,function(h){e(h),i.manager.itemEnd(t)},l)}catch(h){l(h)}},a,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,a,s){let i,r={},l={},n=new TextDecoder;if(typeof t=="string")i=JSON.parse(t);else if(t instanceof ArrayBuffer)if(n.decode(new Uint8Array(t,0,4))===hu){try{r[e0.KHR_BINARY_GLTF]=new Bi(t)}catch(m){s&&s(m);return}i=JSON.parse(r[e0.KHR_BINARY_GLTF].content)}else i=JSON.parse(n.decode(t));else i=t;if(i.asset===void 0||i.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new Wi(i,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let m=this.pluginCallbacks[h](o);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[m.name]=m,r[m.name]=!0}if(i.extensionsUsed)for(let h=0;h<i.extensionsUsed.length;++h){let m=i.extensionsUsed[h],u=i.extensionsRequired||[];switch(m){case e0.KHR_MATERIALS_UNLIT:r[m]=new wi;break;case e0.KHR_DRACO_MESH_COMPRESSION:r[m]=new Ii(i,this.dracoLoader);break;case e0.KHR_TEXTURE_TRANSFORM:r[m]=new Ni;break;case e0.KHR_MESH_QUANTIZATION:r[m]=new Oi;break;default:u.indexOf(m)>=0&&l[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}o.setExtensions(r),o.setPlugins(l),o.parse(a,s)}parseAsync(t,e){let a=this;return new Promise(function(s,i){a.parse(t,e,s,i)})}};function Wx(){let c={};return{get:function(t){return c[t]},add:function(t,e){c[t]=e},remove:function(t){delete c[t]},removeAll:function(){c={}}}}function O0(c,t,e){let a=c.json.materials[t];return a.extensions&&a.extensions[e]?a.extensions[e]:null}var e0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bi=class{constructor(t){this.parser=t,this.name=e0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let a=0,s=e.length;a<s;a++){let i=e[a];i.extensions&&i.extensions[this.name]&&i.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,i.extensions[this.name].light)}}_loadLight(t){let e=this.parser,a="light:"+t,s=e.cache.get(a);if(s)return s;let i=e.json,n=((i.extensions&&i.extensions[this.name]||{}).lights||[])[t],o,h=new I1(16777215);n.color!==void 0&&h.setRGB(n.color[0],n.color[1],n.color[2],Q2);let m=n.range!==void 0?n.range:0;switch(n.type){case"directional":o=new i9(h),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new c9(h),o.distance=m;break;case"spot":o=new s9(h),o.distance=m,n.spot=n.spot||{},n.spot.innerConeAngle=n.spot.innerConeAngle!==void 0?n.spot.innerConeAngle:0,n.spot.outerConeAngle=n.spot.outerConeAngle!==void 0?n.spot.outerConeAngle:Math.PI/4,o.angle=n.spot.outerConeAngle,o.penumbra=1-n.spot.innerConeAngle/n.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+n.type)}return o.position.set(0,0,0),H4(o,n),n.intensity!==void 0&&(o.intensity=n.intensity),o.name=e.createUniqueName(n.name||"light_"+t),s=Promise.resolve(o),e.cache.add(a,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,a=this.parser,i=a.json.nodes[t],l=(i.extensions&&i.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(n){return a._getNodeRef(e.cache,l,n)})}},wi=class{constructor(){this.name=e0.KHR_MATERIALS_UNLIT}getMaterialType(){return x4}extendParams(t,e,a){let s=[];t.color=new I1(1,1,1),t.opacity=1;let i=e.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let r=i.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],Q2),t.opacity=r[3]}i.baseColorTexture!==void 0&&s.push(a.assignTexture(t,"map",i.baseColorTexture,p2))}return Promise.all(s)}},Ci=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);return a===null||a.emissiveStrength!==void 0&&(e.emissiveIntensity=a.emissiveStrength),Promise.resolve()}},yi=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let i=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new W1(i,i)}return Promise.all(s)}},Ai=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return e.diffuseRoughness=a.diffuseRoughnessFactor!==void 0?a.diffuseRoughnessFactor:0,a.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",a.diffuseRoughnessTexture)),Promise.all(s)}},_i=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_DISPERSION}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);return a===null||(e.dispersion=a.dispersion!==void 0?a.dispersion:0),Promise.resolve()}},Si=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Li=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_SHEEN}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];if(e.sheenColor=new I1(0,0,0),e.sheenRoughness=0,e.sheen=1,a.sheenColorFactor!==void 0){let i=a.sheenColorFactor;e.sheenColor.setRGB(i[0],i[1],i[2],Q2)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",a.sheenColorTexture,p2)),a.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Hi=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Ei=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_VOLUME}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;let i=a.attenuationColor||[1,1,1];return e.attenuationColor=new I1().setRGB(i[0],i[1],i[2],Q2),Promise.all(s)}},Ti=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_IOR}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);return a===null||(e.ior=a.ior!==void 0?a.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Vi=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_SPECULAR}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",a.specularTexture));let i=a.specularColorFactor||[1,1,1];return e.specularColor=new I1().setRGB(i[0],i[1],i[2],Q2),a.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",a.specularColorTexture,p2)),Promise.all(s)}},ki=class{constructor(t){this.parser=t,this.name=e0.EXT_MATERIALS_BUMP}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}},Fi=class{constructor(t){this.parser=t,this.name=e0.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return O0(this.parser,t,this.name)!==null?t3:null}extendMaterialParams(t,e){let a=O0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Ri=class{constructor(t){this.parser=t,this.name=e0.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,a=e.json,s=a.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let i=s.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,i.source,r)}},Di=class{constructor(t){this.parser=t,this.name=e0.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,a=this.parser,s=a.json,i=s.textures[t];if(!i.extensions||!i.extensions[e])return null;let r=i.extensions[e],l=s.images[r.source],n=a.textureLoader;if(l.uri){let o=a.options.manager.getHandler(l.uri);o!==null&&(n=o)}return a.loadTextureImage(t,r.source,n)}},Pi=class{constructor(t){this.parser=t,this.name=e0.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,a=this.parser,s=a.json,i=s.textures[t];if(!i.extensions||!i.extensions[e])return null;let r=i.extensions[e],l=s.images[r.source],n=a.textureLoader;if(l.uri){let o=a.options.manager.getHandler(l.uri);o!==null&&(n=o)}return a.loadTextureImage(t,r.source,n)}},za=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,a=e.bufferViews[t];if(a.extensions&&a.extensions[this.name]){let s=a.extensions[this.name],i=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return i.then(function(l){let n=s.byteOffset||0,o=s.byteLength||0,h=s.count,m=s.byteStride,u=new Uint8Array(l,n,o);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,m,u,s.mode,s.filter).then(function(p){return p.buffer}):r.ready.then(function(){let p=new ArrayBuffer(h*m);return r.decodeGltfBuffer(new Uint8Array(p),h,m,u,s.mode,s.filter),p})})}else return null}},Zi=class{constructor(t){this.name=e0.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,a=e.nodes[t];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;let s=e.meshes[a.mesh];for(let o of s.primitives)if(o.mode!==G3.TRIANGLES&&o.mode!==G3.TRIANGLE_STRIP&&o.mode!==G3.TRIANGLE_FAN&&o.mode!==void 0)return null;let r=a.extensions[this.name].attributes,l=[],n={};for(let o in r)l.push(this.parser.getDependency("accessor",r[o]).then(h=>(n[o]=h,n[o])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(o=>{let h=o.pop(),m=h.isGroup?h.children:[h],u=o[0].count,p=[];for(let g of m){let z=new X1,d=new O,f=new S3,x=new O(1,1,1),_=new W8(g.geometry,g.material,u);for(let A=0;A<u;A++)n.TRANSLATION&&d.fromBufferAttribute(n.TRANSLATION,A),n.ROTATION&&f.fromBufferAttribute(n.ROTATION,A),n.SCALE&&x.fromBufferAttribute(n.SCALE,A),_.setMatrixAt(A,z.compose(d,f,x));let M=null;for(let A in n)if(A==="_COLOR_0"){let b=n[A];_.instanceColor=new Y4(b.array,b.itemSize,b.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let v=_.geometry;M=new N2,M.name=v.name;for(let w in v.attributes)M.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)M.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)M.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),_.geometry=M}let b=n[A];M.setAttribute(A,new Y4(b.array,b.itemSize,b.normalized))}e2.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},hu="glTF",C9=12,ru={JSON:1313821514,BIN:5130562},Bi=class{constructor(t){this.name=e0.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,C9),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==hu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-C9,i=new DataView(t,C9),r=0;for(;r<s;){let l=i.getUint32(r,!0);r+=4;let n=i.getUint32(r,!0);if(r+=4,n===ru.JSON){let o=new Uint8Array(t,C9+r,l);this.content=a.decode(o)}else if(n===ru.BIN){let o=C9+r;this.body=t.slice(o,o+l)}r+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ii=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=e0.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let a=this.json,s=this.dracoLoader,i=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,l={},n={},o={};for(let h in r){let m=Gi[h]||h.toLowerCase();l[m]=r[h]}for(let h in t.attributes){let m=Gi[h]||h.toLowerCase();if(r[h]!==void 0){let u=a.accessors[t.attributes[h]],p=D7[u.componentType];o[m]=p.name,n[m]=u.normalized===!0}}return e.getDependency("bufferView",i).then(function(h){return new Promise(function(m,u){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let z=p.attributes[g],d=n[g];d!==void 0&&(z.normalized=d)}m(p)},l,o,Q2,u)})})}},Ni=class{constructor(){this.name=e0.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let a=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*a,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*a,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Oi=class{constructor(){this.name=e0.KHR_MESH_QUANTIZATION}},xa=class extends M4{constructor(t,e,a,s){super(t,e,a,s)}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,s=this.valueSize,i=t*s*3+s;for(let r=0;r!==s;r++)e[r]=a[i+r];return e}interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=l*2,o=l*3,h=s-e,m=(a-e)/h,u=m*m,p=u*m,g=t*o,z=g-o,d=-2*p+3*u,f=p-u,x=1-d,_=f-u+m;for(let M=0;M!==l;M++){let A=r[z+M+l],b=r[z+M+n]*h,v=r[g+M+l],w=r[g+M]*h;i[M]=x*A+_*b+d*v+f*w}return i}},Xx=new S3,Ui=class extends xa{interpolate_(t,e,a,s){let i=super.interpolate_(t,e,a,s);return Xx.fromArray(i).normalize().toArray(i),i}},G3={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},D7={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lu={9728:T0,9729:g2,9984:E7,9985:we,9986:u9,9987:y4},nu={33071:I3,33648:o7,10497:L5},zi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},k5={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jx={CUBICSPLINE:void 0,LINEAR:m6,STEP:u6},xi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yx(c){return c.DefaultMaterial===void 0&&(c.DefaultMaterial=new f6({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:w4})),c.DefaultMaterial}function C6(c,t,e){for(let a in e.extensions)c[a]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[a]=e.extensions[a])}function H4(c,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(c.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Kx(c,t,e){let a=!1,s=!1,i=!1;for(let o=0,h=t.length;o<h;o++){let m=t[o];if(m.POSITION!==void 0&&(a=!0),m.NORMAL!==void 0&&(s=!0),m.COLOR_0!==void 0&&(i=!0),a&&s&&i)break}if(!a&&!s&&!i)return Promise.resolve(c);let r=[],l=[],n=[];for(let o=0,h=t.length;o<h;o++){let m=t[o];if(a){let u=m.POSITION!==void 0?e.getDependency("accessor",m.POSITION):c.attributes.position;r.push(u)}if(s){let u=m.NORMAL!==void 0?e.getDependency("accessor",m.NORMAL):c.attributes.normal;l.push(u)}if(i){let u=m.COLOR_0!==void 0?e.getDependency("accessor",m.COLOR_0):c.attributes.color;n.push(u)}}return Promise.all([Promise.all(r),Promise.all(l),Promise.all(n)]).then(function(o){let h=o[0],m=o[1],u=o[2];return a&&(c.morphAttributes.position=h),s&&(c.morphAttributes.normal=m),i&&(c.morphAttributes.color=u),c.morphTargetsRelative=!0,c})}function Jx(c,t){if(c.updateMorphTargets(),t.weights!==void 0)for(let e=0,a=t.weights.length;e<a;e++)c.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(c.morphTargetInfluences.length===e.length){c.morphTargetDictionary={};for(let a=0,s=e.length;a<s;a++)c.morphTargetDictionary[e[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $x(c){let t,e=c.extensions&&c.extensions[e0.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Mi(e.attributes):t=c.indices+":"+Mi(c.attributes)+":"+c.mode,c.targets!==void 0)for(let a=0,s=c.targets.length;a<s;a++)t+=":"+Mi(c.targets[a]);return t}function Mi(c){let t="",e=Object.keys(c).sort();for(let a=0,s=e.length;a<s;a++)t+=e[a]+":"+c[e[a]]+";";return t}function qi(c){switch(c){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qx(c){return c.search(/\.jpe?g($|\?)/i)>0||c.search(/^data\:image\/jpeg/)===0?"image/jpeg":c.search(/\.webp($|\?)/i)>0||c.search(/^data\:image\/webp/)===0?"image/webp":c.search(/\.ktx2($|\?)/i)>0||c.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tM=new X1,Wi=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Wx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let a=!1,s=-1,i=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(l)===!0;let n=l.match(/Version\/(\d+)/);s=a&&n?parseInt(n[1],10):-1,i=l.indexOf("Firefox")>-1,r=i?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&s<17||i&&r<98?(this.textureLoader=new e9(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new r9(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new y7(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let a=this,s=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(r){let l={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:a,userData:{}};return C6(i,l,s),H4(l,s),Promise.all(a._invokeAll(function(n){return n.afterRoot&&n.afterRoot(l)})).then(function(){for(let n of l.scenes)n.updateMatrixWorld();t(l)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],a=this.json.meshes||[];for(let s=0,i=e.length;s<i;s++){let r=e[s].joints;for(let l=0,n=r.length;l<n;l++)t[r[l]].isBone=!0}for(let s=0,i=t.length;s<i;s++){let r=t[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(a[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,a){if(t.refs[e]<=1)return a;let s=a.clone(),i=(r,l)=>{let n=this.associations.get(r);n!=null&&this.associations.set(l,n);for(let[o,h]of r.children.entries())i(h,l.children[o])};return i(a,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let a=0;a<e.length;a++){let s=t(e[a]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let a=[];for(let s=0;s<e.length;s++){let i=t(e[s]);i&&a.push(i)}return a}getDependency(t,e){let a=t+":"+e,s=this.cache.get(a);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(i){return i.loadNode&&i.loadNode(e)});break;case"mesh":s=this._invokeOne(function(i){return i.loadMesh&&i.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(i){return i.loadBufferView&&i.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(i){return i.loadMaterial&&i.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(i){return i.loadTexture&&i.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(i){return i.loadAnimation&&i.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(i){return i!=this&&i.getDependency&&i.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(a,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let a=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(i,r){return a.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],a=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[e0.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(i,r){a.load(e5.resolveURL(e.uri,s.path),i,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(a){let s=e.byteLength||0,i=e.byteOffset||0;return a.slice(i,i+s)})}loadAccessor(t){let e=this,a=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let r=zi[s.type],l=D7[s.componentType],n=s.normalized===!0,o=new l(s.count*r);return Promise.resolve(new S2(o,r,n))}let i=[];return s.bufferView!==void 0?i.push(this.getDependency("bufferView",s.bufferView)):i.push(null),s.sparse!==void 0&&(i.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),i.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(i).then(function(r){let l=r[0],n=zi[s.type],o=D7[s.componentType],h=o.BYTES_PER_ELEMENT,m=h*n,u=s.byteOffset||0,p=s.bufferView!==void 0?a.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,z,d;if(p&&p!==m){let f=Math.floor(u/p),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,_=e.cache.get(x);_||(z=new o(l,f*p,s.count*p/h),_=new f7(z,p/h),e.cache.add(x,_)),d=new z7(_,n,u%p/h,g)}else l===null?z=new o(s.count*n):z=new o(l,u,s.count*n),d=new S2(z,n,g);if(s.sparse!==void 0){let f=zi.SCALAR,x=D7[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new x(r[1],_,s.sparse.count*f),b=new o(r[2],M,s.sparse.count*n);l!==null&&(d=new S2(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let v=0,w=A.length;v<w;v++){let E=A[v];if(d.setX(E,b[v*n]),n>=2&&d.setY(E,b[v*n+1]),n>=3&&d.setZ(E,b[v*n+2]),n>=4&&d.setW(E,b[v*n+3]),n>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=g}return d})}loadTexture(t){let e=this.json,a=this.options,i=e.textures[t].source,r=e.images[i],l=this.textureLoader;if(r.uri){let n=a.manager.getHandler(r.uri);n!==null&&(l=n)}return this.loadTextureImage(t,i,l)}loadTextureImage(t,e,a){let s=this,i=this.json,r=i.textures[t],l=i.images[e],n=(l.uri||l.bufferView)+":"+r.sampler;if(this.textureCache[n])return this.textureCache[n];let o=this.loadImageSource(e,a).then(function(h){h.flipY=!1,h.name=r.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let u=(i.samplers||{})[r.sampler]||{};return h.magFilter=lu[u.magFilter]||g2,h.minFilter=lu[u.minFilter]||y4,h.wrapS=nu[u.wrapS]||L5,h.wrapT=nu[u.wrapT]||L5,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==T0&&h.minFilter!==g2,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[n]=o,o}loadImageSource(t,e){let a=this,s=this.json,i=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let r=s.images[t],l=self.URL||self.webkitURL,n=r.uri||"",o=!1,h;if(e.isKTX2Loader===!0&&r.bufferView!==void 0)h=a.getDependency("bufferView",r.bufferView).then(function(u){return new Promise(function(p,g){e.parse(u,p,g)})});else{if(r.bufferView!==void 0)n=a.getDependency("bufferView",r.bufferView).then(function(u){o=!0;let p=new Blob([u],{type:r.mimeType});return n=l.createObjectURL(p),n});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(n).then(function(u){return new Promise(function(p,g){let z=p;e.isImageBitmapLoader===!0&&(z=function(d){let f=new C2(d);f.needsUpdate=!0,p(f)}),e.load(e5.resolveURL(u,i.path),z,void 0,g)})})}let m=h.then(function(u){return o===!0&&l.revokeObjectURL(n),H4(u,r),u.userData.mimeType=r.mimeType||Qx(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",n),u});return this.sourceCache[t]=m,m}assignTexture(t,e,a,s){let i=this;return this.getDependency("texture",a.index).then(function(r){if(!r)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(r=r.clone(),r.channel=a.texCoord),i.extensions[e0.KHR_TEXTURE_TRANSFORM]){let l=a.extensions!==void 0?a.extensions[e0.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let n=i.associations.get(r);r=i.extensions[e0.KHR_TEXTURE_TRANSFORM].extendTexture(r,l),i.associations.set(r,n)}}return s!==void 0&&(r.colorSpace=s),t[e]=r,r})}assignFinalMaterial(t){let e=t.geometry,a=t.material,s=e.attributes.tangent===void 0,i=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){let l="PointsMaterial:"+a.uuid,n=this.cache.get(l);n||(n=new w7,h3.prototype.copy.call(n,a),n.color.copy(a.color),n.map=a.map,n.sizeAttenuation=!1,this.cache.add(l,n)),a=n}else if(t.isLine){let l="LineBasicMaterial:"+a.uuid,n=this.cache.get(l);n||(n=new b7,h3.prototype.copy.call(n,a),n.color.copy(a.color),n.map=a.map,this.cache.add(l,n)),a=n}if(s||i||r){let l="ClonedMaterial:"+a.uuid+":";s&&(l+="derivative-tangents:"),i&&(l+="vertex-colors:"),r&&(l+="flat-shading:");let n=this.cache.get(l);n||(n=a.clone(),i&&(n.vertexColors=!0),r&&(n.flatShading=!0),s&&(n.normalScale&&(n.normalScale.y*=-1),n.clearcoatNormalScale&&(n.clearcoatNormalScale.y*=-1)),this.cache.add(l,n),this.associations.set(n,this.associations.get(a))),a=n}t.material=a}getMaterialType(){return f6}loadMaterial(t){let e=this,a=this.json,s=this.extensions,i=a.materials[t],r,l={},n=i.extensions||{},o=[];if(n[e0.KHR_MATERIALS_UNLIT]){let m=s[e0.KHR_MATERIALS_UNLIT];r=m.getMaterialType(),o.push(m.extendParams(l,i,e))}else{let m=i.pbrMetallicRoughness||{};if(l.color=new I1(1,1,1),l.opacity=1,Array.isArray(m.baseColorFactor)){let u=m.baseColorFactor;l.color.setRGB(u[0],u[1],u[2],Q2),l.opacity=u[3]}m.baseColorTexture!==void 0&&o.push(e.assignTexture(l,"map",m.baseColorTexture,p2)),l.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,l.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(o.push(e.assignTexture(l,"metalnessMap",m.metallicRoughnessTexture)),o.push(e.assignTexture(l,"roughnessMap",m.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),o.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,l)})))}i.doubleSided===!0&&(l.side=m3);let h=i.alphaMode||xi.OPAQUE;if(h===xi.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===xi.MASK&&(l.alphaTest=i.alphaCutoff!==void 0?i.alphaCutoff:.5)),i.normalTexture!==void 0&&r!==x4&&(o.push(e.assignTexture(l,"normalMap",i.normalTexture)),l.normalScale=new W1(1,1),i.normalTexture.scale!==void 0)){let m=i.normalTexture.scale;l.normalScale.set(m,m)}if(i.occlusionTexture!==void 0&&r!==x4&&(o.push(e.assignTexture(l,"aoMap",i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&r!==x4){let m=i.emissiveFactor;l.emissive=new I1().setRGB(m[0],m[1],m[2],Q2)}return i.emissiveTexture!==void 0&&r!==x4&&o.push(e.assignTexture(l,"emissiveMap",i.emissiveTexture,p2)),Promise.all(o).then(function(){let m=new r(l);return i.name&&(m.name=i.name),H4(m,i),e.associations.set(m,{materials:t}),i.extensions&&C6(s,m,i),m})}createUniqueName(t){let e=L0.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let a=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,a),e+"_"+a}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,a=this.extensions,s=this.primitiveCache;function i(l){return a[e0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,e).then(function(n){return ou(n,l,e)})}let r=[];for(let l=0,n=t.length;l<n;l++){let o=t[l],h=$x(o),m=s[h];if(m)r.push(m.promise);else{let u;o.extensions&&o.extensions[e0.KHR_DRACO_MESH_COMPRESSION]?u=i(o):u=ou(new N2,o,e),o.mode===G3.TRIANGLE_STRIP?u=u.then(p=>fi(p,z9)):o.mode===G3.TRIANGLE_FAN&&(u=u.then(p=>fi(p,V7))),s[h]={primitive:o,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(t){let e=this,a=this.json,s=this.extensions,i=a.meshes[t],r=i.primitives,l=[];for(let n=0,o=r.length;n<o;n++){let h=r[n].material===void 0?Yx(this.cache):this.getDependency("material",r[n].material);l.push(h)}return l.push(e.loadGeometries(r)),Promise.all(l).then(async function(n){let o=n.slice(0,n.length-1),h=n[n.length-1],m=[];for(let p=0,g=h.length;p<g;p++){let z=h[p],d=r[p],f,x=o[p];if(d.mode===G3.TRIANGLES||d.mode===G3.TRIANGLE_STRIP||d.mode===G3.TRIANGLE_FAN||d.mode===void 0){let _=i.isSkinnedMesh===!0,M=z.hasAttribute("skinIndex")&&z.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=_&&M?new G8(z,x):new L2(z,x),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(d.mode===G3.LINES)f=new X8(z,x);else if(d.mode===G3.LINE_STRIP)f=new g6(z,x);else if(d.mode===G3.LINE_LOOP)f=new j8(z,x);else if(d.mode===G3.POINTS)f=new v6(z,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&Jx(f,i),f.name=e.createUniqueName(i.name||"mesh_"+t),H4(f,i),d.extensions&&C6(s,f,d),e.assignFinalMaterial(f),m.push(f)}for(let p=0,g=m.length;p<g;p++)e.associations.set(m[p],{meshes:t,primitives:p});if(m.length===1)return i.extensions&&C6(s,m[0],i),m[0];let u=new _3;i.extensions&&C6(s,u,i),e.associations.set(u,{meshes:t});for(let p=0,g=m.length;p<g;p++)u.add(m[p]);return u})}loadCamera(t){let e,a=this.json.cameras[t],s=a[a.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?e=new d2(na.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):a.type==="orthographic"&&(e=new z6(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),a.name&&(e.name=this.createUniqueName(a.name)),H4(e,a),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],a=[];for(let s=0,i=e.joints.length;s<i;s++)a.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",e.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(s){let i=s.pop(),r=s,l=[],n=[];for(let o=0,h=r.length;o<h;o++){let m=r[o];if(m){l.push(m);let u=new X1;i!==null&&u.fromArray(i.array,o*16),n.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[o])}return new q8(l,n)})}loadAnimation(t){let e=this.json,a=this,s=e.animations[t],i=s.name?s.name:"animation_"+t,r=[],l=[],n=[],o=[],h=[];for(let m=0,u=s.channels.length;m<u;m++){let p=s.channels[m],g=s.samplers[p.sampler],z=p.target,d=z.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;z.node!==void 0&&(r.push(this.getDependency("node",d)),l.push(this.getDependency("accessor",f)),n.push(this.getDependency("accessor",x)),o.push(g),h.push(z))}return Promise.all([Promise.all(r),Promise.all(l),Promise.all(n),Promise.all(o),Promise.all(h)]).then(function(m){let u=m[0],p=m[1],g=m[2],z=m[3],d=m[4],f=[];for(let _=0,M=u.length;_<M;_++){let A=u[_],b=p[_],v=g[_],w=z[_],E=d[_];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let S=a._createAnimationTracks(A,b,v,w,E);if(S)for(let R=0;R<S.length;R++)f.push(S[R])}let x=new t9(i,void 0,f);return H4(x,s),x})}createNodeMesh(t){let e=this.json,a=this,s=e.nodes[t];return s.mesh===void 0?null:a.getDependency("mesh",s.mesh).then(function(i){let r=a._getNodeRef(a.meshCache,s.mesh,i);return s.weights!==void 0&&r.traverse(function(l){if(l.isMesh)for(let n=0,o=s.weights.length;n<o;n++)l.morphTargetInfluences[n]=s.weights[n]}),r})}loadNode(t){let e=this.json,a=this,s=e.nodes[t],i=a._loadNodeShallow(t),r=[],l=s.children||[];for(let o=0,h=l.length;o<h;o++)r.push(a.getDependency("node",l[o]));let n=s.skin===void 0?Promise.resolve(null):a.getDependency("skin",s.skin);return Promise.all([i,Promise.all(r),n]).then(function(o){let h=o[0],m=o[1],u=o[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,tM)});for(let p=0,g=m.length;p<g;p++)h.add(m[p]);if(h.userData.pivot!==void 0&&m.length>0){let p=h.userData.pivot,g=m[0];h.pivot=new O().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,a=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let i=e.nodes[t],r=i.name?s.createUniqueName(i.name):"",l=[],n=s._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(t)});return n&&l.push(n),i.camera!==void 0&&l.push(s.getDependency("camera",i.camera).then(function(o){return s._getNodeRef(s.cameraCache,i.camera,o)})),s._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(t)}).forEach(function(o){l.push(o)}),this.nodeCache[t]=Promise.all(l).then(function(o){let h;if(i.isBone===!0?h=new x7:o.length>1?h=new _3:o.length===1?h=o[0]:h=new e2,h!==o[0])for(let m=0,u=o.length;m<u;m++)h.add(o[m]);if(i.name&&(h.userData.name=i.name,h.name=r),H4(h,i),i.extensions&&C6(a,h,i),i.matrix!==void 0){let m=new X1;m.fromArray(i.matrix),h.applyMatrix4(m)}else i.translation!==void 0&&h.position.fromArray(i.translation),i.rotation!==void 0&&h.quaternion.fromArray(i.rotation),i.scale!==void 0&&h.scale.fromArray(i.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(i.mesh!==void 0&&s.meshCache.refs[i.mesh]>1){let m=s.associations.get(h);s.associations.set(h,{...m})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,a=this.json.scenes[t],s=this,i=new _3;a.name&&(i.name=s.createUniqueName(a.name)),H4(i,a),a.extensions&&C6(e,i,a);let r=a.nodes||[],l=[];for(let n=0,o=r.length;n<o;n++)l.push(s.getDependency("node",r[n]));return Promise.all(l).then(function(n){for(let h=0,m=n.length;h<m;h++){let u=n[h];u.parent!==null?i.add(cu(u)):i.add(u)}let o=h=>{let m=new Map;for(let[u,p]of s.associations)(u instanceof h3||u instanceof C2)&&m.set(u,p);return h.traverse(u=>{let p=s.associations.get(u);p!=null&&m.set(u,p)}),m};return s.associations=o(i),i})}_createAnimationTracks(t,e,a,s,i){let r=[],l=t.name?t.name:t.uuid,n=[];function o(p){p.morphTargetInfluences&&n.push(p.name?p.name:p.uuid)}k5[i.path]===k5.weights?(o(t),t.isGroup&&t.children.forEach(o)):n.push(l);let h;switch(k5[i.path]){case k5.weights:h=$4;break;case k5.rotation:h=Q4;break;case k5.translation:case k5.scale:h=E5;break;default:a.itemSize===1?h=$4:h=E5;break}let m=s.interpolation!==void 0?jx[s.interpolation]:m6,u=this._getArrayFromAccessor(a);for(let p=0,g=n.length;p<g;p++){let z=new h(n[p]+"."+k5[i.path],e.array,u,m);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(z),r.push(z)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let a=qi(e.constructor),s=new Float32Array(e.length);for(let i=0,r=e.length;i<r;i++)s[i]=e[i]*a;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(a){let s=this instanceof Q4?Ui:xa;return new s(this.times,this.values,this.getValueSize()/3,a)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function eM(c,t,e){let a=t.attributes,s=new H3;if(a.POSITION!==void 0){let l=e.json.accessors[a.POSITION],n=l.min,o=l.max;if(n!==void 0&&o!==void 0){if(s.set(new O(n[0],n[1],n[2]),new O(o[0],o[1],o[2])),l.normalized){let h=qi(D7[l.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let i=t.targets;if(i!==void 0){let l=new O,n=new O;for(let o=0,h=i.length;o<h;o++){let m=i[o];if(m.POSITION!==void 0){let u=e.json.accessors[m.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(n.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),n.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),n.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){let z=qi(D7[u.componentType]);n.multiplyScalar(z)}l.max(n)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}c.boundingBox=s;let r=new o3;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,c.boundingSphere=r}function ou(c,t,e){let a=t.attributes,s=[];function i(r,l){return e.getDependency("accessor",r).then(function(n){c.setAttribute(l,n)})}for(let r in a){let l=Gi[r]||r.toLowerCase();l in c.attributes||s.push(i(a[r],l))}if(t.indices!==void 0&&!c.index){let r=e.getDependency("accessor",t.indices).then(function(l){c.setIndex(l)});s.push(r)}return t0.workingColorSpace!==Q2&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${t0.workingColorSpace}" not supported.`),H4(c,t),eM(c,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Kx(c,t.targets,e):c})}var aM=`
 varying vec3 vN,vP,vLocal;varying vec2 U;
 uniform float time,spread;
 void main(){
 U=uv; vec3 p=position;
 p*=1.+.024*sin(p.y*2.+time*.6)+spread*.27;
 p.z+=.075*sin(p.x*2.+time*.55);
 vLocal=p;vec4 pos=modelViewMatrix*vec4(p,1.);
 vN=normalize(normalMatrix*normal);vP=pos.xyz;
 gl_Position=projectionMatrix*pos;}`,sM=`
varying vec2 U;varying vec3 vN,vP,vLocal;uniform float time,side,spread;
float g(float x,float w){return exp(-x*x/w/w);}
void main(){
 vec3 V=normalize(-vP),N=normalize(vN);
 float q=U.y*2.-1.,t=U.x*6.2831853;
 float edge=1.-abs(q);
 float a=sin(3.*t+time*.29);
 float fiber=q*77.+.12*sin(t*4.5);
 float f=pow(.5+.5*cos(6.28318*fiber),5.)*(1.-smoothstep(.25,.8,fwidth(fiber)));
 float fres=1.-abs(dot(N,V));
 vec3 R=reflect(-V,N);
 float k=dot(R,normalize(vec3(.5,.86,.31)));
 float b=dot(R,normalize(vec3(-.9,.22,.56)));
 float l=dot(R,normalize(vec3(.2,.32,-.92)));
 float cyan=.5+.5*sin(t*2.-1.25+vP.x*.95+side*.25+sin(time*.4)*.39);
 vec3 pale=vec3(.71,.94,1.);
 vec3 blue=mix(vec3(.105,.24,1.),vec3(.08,.86,1.),cyan);
 vec3 deep=mix(vec3(.008,.022,.19),vec3(.008,.13,.29),cyan);
 float glaze=.24*g(k-.34,.27)+.56*g(b-.48,.38)+.82*g(l+.2,.32)+.12;
 float sheen= .87*g(k-.48,.045)+.50*g(k-.32,.015)+.7*g(b+.75,.13)+.47*g(l+.4,.06)+.17*g(l+.28,.012)+.6*g(b-.56,.032);
 float glint=.48*g(k-.49,.013)+.65*g(b+.78,.018)+.48*g(l+.38,.01);
 float lines=(.24+.76*pow(abs(q),2.))*f;
 float s=sin(q*3.14159*3.+.8*sin(3.*t)+time*.57);
 float rail=g(edge,.007+fwidth(q))+.35*g(edge-.022,.004+fwidth(q));
 float rim=.73*pow(fres,3.)+.86*pow(fres,12.);
 float pulse=g(sin(t*1.5-time*.53+side*.6),.25);
 float C=.12+glaze*(.38+.28*s)+.64*sheen+lines*(.42+.65*pulse)+rail*.6+rim;
 vec3 rgb=deep+blue*C+pale*(glint+sheen*.22+rail*(.4+pulse*.65)+pow(fres,7.)*.92+lines*.24);
 rgb*=.82+.19*sin(t*3.+1.1)+.035*side;
 float op=clamp(.27+.18*glaze+.34*sheen+rim*.53+lines*.4+rail*.5,.2,.96);
 gl_FragColor=vec4(rgb,op*(1.-spread));}`;function uu(c,t){let e=c.querySelector("canvas"),a=new da({alpha:!0,antialias:!0,canvas:e,powerPreference:"high-performance",preserveDrawingBuffer:!1}),s=new O8,i=new d2(35,1,.1,40),r=new _3;e.addEventListener("webglcontextlost",()=>c.classList.add("fallback")),e.addEventListener("webglcontextrestored",()=>c.classList.remove("fallback")),s.add(r),i.position.z=7.65;let l=0,n=0,o=0,h=0,m=!0,u=0,p=0,g,z={value:0},d={value:0},f={value:0},x={value:0},_={value:1};function M(){c.classList.remove("done");let v=c.offsetWidth,w=c.offsetHeight;w&&(_.value=Math.min(1.65,devicePixelRatio,1700/v),a.setPixelRatio(_.value),a.setSize(v,w,!1),i.aspect=v/w,i.updateProjectionMatrix())}new ResizeObserver(M).observe(c),M(),new IntersectionObserver(([v])=>m=v.isIntersecting).observe(c),window.addEventListener("pointermove",v=>{l=v.clientX/innerWidth-.5,n=v.clientY/innerHeight-.5});let A=337,b=()=>(A=A*16807%2147483647)/2147483647;new fa().load("assets/core.glb",v=>{let w=[],E=[];v.scene.updateMatrixWorld(),v.scene.traverse(D=>{if(!D.isMesh)return;let B=D.name==="Outer"?1:D.name==="Inner"?-1:0,q=D.geometry.clone().applyMatrix4(D.matrixWorld),P=new E3({side:m3,transparent:!0,depthWrite:!1,vertexShader:aM,fragmentShader:sM,uniforms:{time:d,side:{value:B},spread:f}});P.forceSinglePass=!0;let Y=new L2(q,P);Y.renderOrder=B+2,r.add(Y);let G=q.attributes.position;for(let H=0;H<7200;H++){let l1=Math.floor(G.count*b()),f1=new O().fromBufferAttribute(G,l1),P1=b(),j=Math.pow(P1,5)*.95+.015;f1.multiplyScalar(1+j*.8),f1.add(new O(b()-.5,b()-.5,b()-.5).multiplyScalar(j)),w.push(...f1.toArray()),E.push(b(),b(),P1)}});let S=new N2;S.setAttribute("position",new w2(w,3)),S.setAttribute("param",new w2(E,3));let R=new E3({uniforms:{time:d,spread:f,entry:x,ratio:_},transparent:!0,blending:n9,depthWrite:!1,vertexShader:`attribute vec3 param;varying vec3 col;uniform float time,spread,entry,ratio;
 void main(){float j=param.x*6.283;vec3 p=position;
 p*=1.+.024*sin(p.y*2.+time*.6);p.z+=.075*sin(p.x*2.+time*.55);
 float s=spread+entry;
 p+=vec3(sin(time*.19+j),cos(time*.26+j),sin(time*.31+j))*pow(param.z,4.)*.28;
 p*=1.+s*(.5+param.y*1.7);p.x+=s*sin(j)*2.;
 vec4 pos=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*pos;
 float twinkle=.6+.4*sin(time*1.55+j*7.);gl_PointSize=ratio*(.75+1.85*pow(param.y,6.)+1.35*s)*7./-pos.z;
 col=mix(vec3(.13,.35,1.),vec3(.65,.95,1.),param.x)*(.16+.84*twinkle)*(.3+.7*param.y);}`,fragmentShader:"varying vec3 col;void main(){float d=distance(gl_PointCoord,vec2(.5));gl_FragColor=vec4(col,1.-smoothstep(.08,.5,d));}"}),k=new v6(S,R);k.renderOrder=5,r.add(k);function V(D){if(requestAnimationFrame(V),!m||document.hidden||document.querySelector("dialog[open]")||D-p<23)return;g||(g=D);let B=Math.min(.05,(D-p)/1e3);p=D;let q=Math.min(1,Math.max(0,scrollY/innerHeight*1.5));t&&c.classList.contains("done")&&Math.abs(f.value-q)<.001&&e.width===a.domElement.width||(u+=t?0:B,d.value=u,x.value=t?0:Math.pow(1-Math.min(1,(D-g)/1750),2.4),f.value=q,o+=(l-o)*.045,h+=(n-h)*.045,r.rotation.set(-.28+Math.sin(u*.325)*.115+(t?0:h*.45),.16+Math.sin(u*.39)*.19+(t?0:o*.55),.19+u*.064+q*.88+x.value*.38),r.scale.setScalar(1-q*.45),a.render(s,i),c.classList.add("done"))}requestAnimationFrame(V)},void 0,()=>c.classList.add("fallback"))}var P7='<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>',Z7='</title><path d="',B7='"/></svg>';var mu={title:"Asana",slug:"asana",get svg(){return P7+"Asana"+Z7+this.path+B7},path:"M18.78 12.653c-2.882 0-5.22 2.336-5.22 5.22s2.338 5.22 5.22 5.22 5.22-2.34 5.22-5.22-2.336-5.22-5.22-5.22zm-13.56 0c-2.88 0-5.22 2.337-5.22 5.22s2.338 5.22 5.22 5.22 5.22-2.338 5.22-5.22-2.336-5.22-5.22-5.22zm12-6.525c0 2.883-2.337 5.22-5.22 5.22-2.882 0-5.22-2.337-5.22-5.22 0-2.88 2.338-5.22 5.22-5.22 2.883 0 5.22 2.34 5.22 5.22z",source:"https://asana.com/brand",hex:"F06A6A",guidelines:"https://asana.com/brand"};var pu={title:"Dropbox",slug:"dropbox",get svg(){return P7+"Dropbox"+Z7+this.path+B7},path:"M6 1.807L0 5.629l6 3.822 6.001-3.822L6 1.807zM18 1.807l-6 3.822 6 3.822 6-3.822-6-3.822zM0 13.274l6 3.822 6.001-3.822L6 9.452l-6 3.822zM18 9.452l-6 3.822 6 3.822 6-3.822-6-3.822zM6 18.371l6.001 3.822 6-3.822-6-3.822L6 18.371z",source:"https://www.dropbox.com/branding",hex:"0061FF"};var du={title:"GitHub",slug:"github",get svg(){return P7+"GitHub"+Z7+this.path+B7},path:"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",source:"https://github.com/logos",hex:"181717",guidelines:"https://github.com/logos"};var gu={title:"Google Drive",slug:"googledrive",get svg(){return P7+"Google Drive"+Z7+this.path+B7},path:"M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z",source:"https://developers.google.com/drive/web/branding",hex:"4285F4"};var vu={title:"Linear",slug:"linear",get svg(){return P7+"Linear"+Z7+this.path+B7},path:"M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z",source:"https://linear.app",hex:"5E6AD2"};var fu={title:"Notion",slug:"notion",get svg(){return P7+"Notion"+Z7+this.path+B7},path:"M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z",source:"https://www.notion.so",hex:"000000"};var Xi=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];var ji=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Yi=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Ki=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Ji=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var $i=[["path",{d:"M12 8V4H8"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2"}],["path",{d:"M2 14h2"}],["path",{d:"M20 14h2"}],["path",{d:"M15 13v2"}],["path",{d:"M9 13v2"}]];var Qi=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];var tr=[["path",{d:"M12 16v5"}],["path",{d:"M16 14v7"}],["path",{d:"M20 10v11"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18v3"}],["path",{d:"M8 14v7"}]];var er=[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]];var ar=[["path",{d:"M20 6 9 17l-5-5"}]];var sr=[["path",{d:"m6 9 6 6 6-6"}]];var cr=[["path",{d:"m9 18 6-6-6-6"}]];var Ma=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];var ir=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var rr=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];var ba=[["path",{d:"M12 13v8"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"m8 17 4-4 4 4"}]];var lr=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var nr=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var wa=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]];var Ca=[["path",{d:"M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m14 20 2 2 4-4"}]];var or=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["circle",{cx:"11.5",cy:"14.5",r:"2.5"}],["path",{d:"M13.3 16.3 15 18"}]];var hr=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];var ur=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 12v6"}],["path",{d:"m15 15-3-3-3 3"}]];var mr=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}]];var pr=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var dr=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var gr=[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}]];var ya=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var vr=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];var fr=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];var zr=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];var xr=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];var Mr=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]];var br=[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"}]];var wr=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Cr=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];var yr=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Ar=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var _r=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];var Sr=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Lr=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];var Hr=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var Aa=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var Er=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var Tr=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var _a=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var Vr=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var kr=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2"}]];var Fr=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var cM={ChevronDown:sr,ArrowUpRight:Ki,ArrowRight:Yi,Menu:xr,LayoutDashboard:vr,Workflow:kr,ChartNoAxesCombined:tr,Sparkles:Aa,Play:yr,Maximize2:zr,Plus:Ar,Check:ar,FileText:hr,Calendar:Qi,Inbox:gr,Mail:fr,MessagesSquare:Mr,CheckCheck:er,Layers:ya,Upload:Tr,FileUp:ur,SlidersHorizontal:Hr,X:Fr,ChevronRight:cr,Send:Lr,Download:nr,Clock3:rr,Pause:wr,RotateCcw:Sr,ArrowUp:Ji,ArrowDown:Xi,Trash2:Er,CircleCheck:Ma,Copy:lr,FileSearch:or,FolderOpen:dr,Bot:$i,Users:Vr,Flag:pr,FileCheck2:Ca,RefreshCw:_r,CloudUpload:ba,File:mr,ClipboardList:ir,Pencil:Cr,Ellipsis:wa,Paperclip:br,ArrowLeft:ji,UserRound:_a},i0=(c,t=document)=>t.querySelector(c),xu=(c,t=document)=>[...t.querySelectorAll(c)],P0=c=>String(c).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),g0=c=>`<svg data-name="${c}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${cM[c].map(([t,e])=>"<"+t+" "+Object.entries(e).map(([a,s])=>a+'="'+s+'"').join(" ")+"/>").join("")}</svg>`,Mu=c=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${c.path}"/></svg>`,bu=[fu,gu,vu,pu,du,mu];i0("#brands").innerHTML=bu.map((c,t)=>'<button data-act="integration:'+t+'" title="Preview a '+c.title+' draft">'+Mu(c)+(t===5?"asana":c.title)+"</button>").join("");xu("[i]").forEach(c=>c.outerHTML=g0(c.getAttribute("i")));var Z5=matchMedia("(prefers-reduced-motion:reduce)").matches;j3.registerPlugin(Q1);var A9=new $r({smoothWheel:!Z5,lerp:.108,anchors:!0,allowNestedScroll:!0});A9.on("scroll",Q1.update);j3.ticker.add(c=>A9.raf(c*1e3));j3.ticker.lagSmoothing(0);i0("#sky").innerHTML=Array.from({length:440},()=>{let c=Math.random()**3*1.9+.5;return'<b style="left:'+Math.random()*100+"%;top:"+Math.random()*100+"%;opacity:"+Math.random()*.68+";width:"+c+"px;height:"+c+'px"></b>'}).join("");try{uu(i0("#core"),Z5)}catch{i0("#core").classList.add("fallback")}Z5||(j3.from(".intro>*",{opacity:0,y:18,stagger:.075,duration:.78,ease:"power3.out"}),j3.from("#core",{opacity:0,duration:1.15}),j3.to(".intro",{yPercent:-22,opacity:.12,scrollTrigger:{trigger:"#hero",start:"20% top",end:"bottom top",scrub:!0}}));var Ha=[["Launch planning","Product teams","Turn a meeting transcript into assigned tasks and a launch update.","Calendar","MessagesSquare","Launch meeting.txt","Launch meeting","We agreed to release the new mobile experience on May 16. The beta stays invite-only until the final accessibility review.",["Polish the onboarding screens","Maya Chen","May 09"],["Run the accessibility review","Eli Brooks","May 12"],["Prepare the launch email","Ava Reed","May 14"]],["Creative review","Design studios","Collect feedback from a client brief and build a design review checklist.","Layers","CheckCheck","Studio brief.txt","Studio brief","The client approved the midnight palette for the new identity. The product page needs a clearer mobile layout before approval.",["Update the mobile prototype","Noah Jones","Jun 03"],["Export the new brand assets","Eli Brooks","Jun 05"],["Send the preview for approval","Zoe Mills","Jun 06"]],["Support triage","Customer support","Extract requests from a support thread and draft a handoff for engineering.","Inbox","Mail","Support thread.txt","Support thread","Customers cannot export large workspaces on mobile. The support team confirmed the issue on two devices. Engineering will investigate.",["Reproduce the export issue","Ivy Shah","Jul 17"],["Check mobile memory usage","Kai Fox","Jul 18"],["Share a customer update","Maya Chen","Jul 19"]]],Br=["Free","Pro","Team"],D0=i0("#app"),T3=i0("#modal"),wu=i0("#sample"),_9="Alex",S9="Free",W3="overview",d3=-1,y6=!1,Dr,N7=0,iM=0,Pr=0,R5=0,i4="",E4="",G7=[],rM="",z2=[],Z0,r4=[],Sa="",L9=7,D5=[],r5=0,U0=["review","assign","draft"],Rr={review:["FileSearch","Review decisions","Highlight the main points from the document."],assign:["Users","Collect action items","List open tasks, owners and due dates."],risk:["Flag","Check for gaps","Flag tasks without an owner or due date."],draft:["MessagesSquare","Compose update","Prepare a concise team handoff."]},Cu=["Notion page","Drive document","Linear project","Dropbox note","GitHub issue","Asana project"];function U7(c){D5.unshift([new Date,c]),D5=D5.slice(0,50)}function Ir(c){let t=Ha[c],e=t.slice(8).map(([a,s,i])=>s+" will "+a.charAt(0).toLowerCase()+a.slice(1)+" by "+i+".");return{id:c,name:t[5],title:t[6],summary:t[7],source:[t[7],...e].join(`
`),items:t.slice(8).map(([a,s,i])=>({name:a,owner:s,date:i,done:!1}))}}function Nr(c){Z0=c,z2=c.items,G7=[],rM="",Sa="",q7()}function q7(){Pr++,R5=0,i4="",E4=""}r4=Ha.map((c,t)=>Ir(t));Nr(r4[0]);var J0=(c,t,e="btn dark")=>`<button class="${e}" data-act="${c}">${t}</button>`,q3=(c,t,e)=>`<button data-act="${c}" title="${e}" aria-label="${e}" class="icon">${g0(t)}</button>`,yu=q3("close","X","Close"),lM=[["What can I try in the demo?","Explore three example documents, inspect their source text, edit tasks, ask questions and rearrange workflow steps. You can also try a file from your own device."],["Does Aeris use a live AI model?","This is an interactive product concept. Sample documents have curated results. Your files use local sentence matching, pattern detection and extractive summaries. Review every result before using it."],["What happens to my files?","Text is processed in this browser tab. Files and results stay in memory until you clear the session or reload. Only your optional workspace nickname and plan are stored locally. Use non-sensitive samples."],["Which formats can I use?","Choose a TXT, CSV, Markdown or text-based PDF up to 5 MB. The demo reads up to 20 pages or 60,000 characters. Scanned documents require OCR elsewhere. English works best."],["Can I connect my team\u2019s tools?","Integration previews show a draft for a chosen destination. No messages are sent, no third-party accounts are connected and nothing is billed. You can copy or download the output."]];i0("#questions").innerHTML=lM.map(([c,t])=>`<details><summary>${c}${g0("Plus")}</summary><p>${t}</p></details>`).join("");i0("#examples").innerHTML=Ha.map(([c,t,e,a,s],i)=>`<button data-act="case:${i}" class="card"><div class="flowPic" style="--hue:${["#234db45c","#4932b255","#0c70a15c"][i]}">${g0(a)}<div class="wire"></div>${g0("Sparkles")}<div class="wire"></div>${g0(s)}</div><h3>${c}</h3><p>${e}</p><span>Try workflow &nbsp; ${g0("ArrowRight")}</span></button>`).join("");function Au(c){xu("#billing button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.act==="cycle:"+c)),i0("#prices").innerHTML=Br.map((t,e)=>`<div class="card ${e===1?"focus":""}"><h3>${t}</h3><p><strong style="color:white">$${[0,15,30][e]*(c==="year"?.8:1)}</strong> / seat per month</p><p>${e===0?"Personal workspace":c==="year"?"Billed yearly":"Billed monthly"}</p><ul>${[["5 documents a month","Document chat","1 saved workflow"],["100 documents a month","Unlimited workflows","Exportable reports"],["Shared document library","Team permissions","Workspace analytics"]][e].map(a=>"<li>"+g0("Check")+a+"</li>").join("")}</ul>${J0("signup:"+e,"Try "+t+" plan","btn "+(e===1?"primary":"dark"))}</div>`).join("")}Au("month");var _u={overview:["LayoutDashboard","Overview"],upload:["FolderOpen","Documents"],ask:["Sparkles","Ask Aeris"],flow:["Workflow","Workflows"],insights:["ChartNoAxesCombined","Analytics"]},nM=()=>Object.entries(_u).map(([c,[t,e]])=>J0("open:"+c,g0(t)+"<span>"+e+"</span>",c===W3?"on":"")).join("");function Su(c,t=!1){return`<div class="shell ${t?"mini":""}"><aside><div class="brand"><img src="assets/mark.svg" alt="">Aeris<span>AI</span></div><nav class="side">${nM()}</nav><div class="person"><b>${P0(_9[0].toUpperCase())}</b><span>${P0(_9)}<small>${S9} workspace</small></span></div></aside><div class="body"><div class="head"><span>Workspace ${g0("ChevronRight")} <strong>${_u[W3][1]}</strong></span><div class="row"><small class="signal">Demo</small>${t?q3("open:overview","Maximize2","Open workspace"):yu}</div></div><div class="scroll">${c}</div></div></div>`}function Lu(c=!1){let t=L9===7?[9,14,10,21,19,30,25]:[3,7,9,6,15,12,19,15,14,24,17,27,23,29,24,33,27,34,32,38,31,36,29,31,40,34,37,42,36,39];t[t.length-1]+=D5.length;let e=500,a=c?100:172,s=t.map((l,n)=>[e*n/(t.length-1),a-(a-14)*l/Math.max(...t)]),i=c?"min":"full",r="M0 "+s[0][1]+s.slice(1).map(([l,n],o)=>{let[h,m]=s[o],u=(h+l)/2;return" C"+u+" "+m+" "+u+" "+n+" "+l+" "+n}).join("");return`<div class="chart"><svg preserveAspectRatio="none" viewBox="0 0 500 ${a+6}" role="img" aria-label="Activity trends, ${t.join(", ")}"><defs><linearGradient id="${i}G" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#597bff" stop-opacity=".56"/><stop offset="1" stop-color="#5475fc" stop-opacity="0"/></linearGradient></defs>${[0,1,2,3].map(l=>'<path d="M0 '+(a*l/3+4)+'h500" stroke="#ffffff15" stroke-dasharray="4 4"/>').join("")}<path d="${r} V${a} H0 Z" fill="url(#${i}G)"/><path d="${r}" fill="none" stroke="#799aff" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><div class="row">${(L9===7?["\u22126d","\u22125d","\u22124d","\u22123d","\u22122d","\u22121d","Today"]:["\u221229d","\u221220d","\u221210d","Today"]).map(l=>"<small>"+l+"</small>").join("")}</div></div>`}function oM(){return z2.map((c,t)=>`<div class="task ${c.done?"checked":""}"><button class="check" aria-label="Toggle task ${t+1}" aria-pressed="${c.done}" data-act="check:${t}">${c.done?g0("Check"):""}</button><button class="taskname" data-act="edit:${t}">${P0(c.name)}</button><span class="by"><b class="avatar c${t%3}">${P0(c.owner.split(" ").map(e=>e[0]).join("").slice(0,2))}</b>${P0(c.owner)}</span><small>${P0(c.date)}</small>${q3("edit:"+t,"Pencil","Edit task")}</div>`).join("")||"<p>No tasks detected. Add an action item to get started.</p>"}function Hu(c){return`<div class="row dashTitle"><div><h3>${c?"Launch workspace":P0(Z0.title)}</h3><p>${c?"Review your latest meeting and what comes next.":P0(Z0.name)+" \xB7 "+(Z0.id<3?"Sample analysis":"Local extraction")}</p></div>${J0("open:upload",g0("Plus")+" Add document","btn primary")}</div>
 <div class="duo"><section class="block report"><div class="row"><h4>${g0("Sparkles")} Aeris summary</h4>${J0("source","Source "+g0("ArrowUpRight"),"link")}</div><p>${P0(Z0.summary)}</p>${J0("open:ask",g0("MessagesSquare")+" Ask about this document","link")}</section>
 <section class="block"><div class="row"><h4>Workspace activity</h4>${J0("open:insights",L9+" days "+g0("ArrowUpRight"),"link")}</div>${Lu(!0)}</section></div>
 <section class="block list"><div class="row"><h4>Action items <small>${z2.filter(t=>t.done).length} / ${z2.length}</small></h4>${J0("edit:new",g0("Plus")+" Add task","link")}</div>${oM()}</section>
 <div class="row tail"><small>Simulated AI \xB7 Review before sharing</small>${J0("open:flow","Build workflow "+g0("ArrowRight"),"btn primary")}</div>`}function hM(){return`<h3>Documents</h3><p>Try a sample or analyze your own file in this tab.</p>
<label id="filedrop"><input type="file" id="file" accept=".txt,.md,.pdf,.csv" aria-label="Choose document">${g0("CloudUpload")}<strong>Drop a file or <em>browse files</em></strong><small>TXT, MD, CSV or text PDF \xB7 5 MB max \xB7 first 20 pages or 60k characters</small></label>
<p id="note" role="status">${P0(Sa)}</p><small>Local processing only. No OCR or live AI. Use non-sensitive sample files.</small>
<div class="block list"><div class="row"><h4>In this session</h4>${J0("clear","Reset session","link")}</div>${r4.map((c,t)=>J0("pick:"+t,g0("FileText")+"<span>"+P0(c.name)+"</span><small>"+(c.id<3?"Sample":"Local")+"</small>"+g0("ChevronRight"),"fileRow")).join("")}</div>`}function uM(){return`<h3>Ask Aeris</h3><div class="row"><p>${P0(Z0.name)} \xB7 Simulated answers from your document</p>${J0("source","Source \u2197","link")}</div>
<div id="thread" aria-live="polite"><div class="answer">${g0("Sparkles")} I found ${z2.length} action items. Ask about a deadline, an owner, or a phrase from the document.</div>${G7.map(([c,t])=>'<div class="bubble">'+P0(c)+'</div><div class="answer">'+g0("Sparkles")+" "+P0(t)+"</div>").join("")}</div>
<div class="prompts">${["Summarize this","Who owns each task?","Show deadlines"].map((c,t)=>J0("prompt:"+t,c,"chip")).join("")}</div>
<form id="chat"><input required maxlength="450" aria-label="Question" placeholder="Ask about this document\u2026" autocomplete="off"><button aria-label="Send question" class="btn primary">${g0("Send")}</button></form>
<div class="row tail">${J0("open:overview","\u2190 Review tasks","link")}${J0("open:flow","Build workflow "+g0("ArrowRight"),"link")}</div>`}function Eu(c){if(c=c.trim(),!c)return;let t=Z0.source.split(/\n|(?<=[.!?])\s+/).filter(Boolean),e=c.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(r=>r.length>2&&!["who","the","are","does","what","when","tell","this","with","how","will","and","for","about","was","did","have"].includes(r)),a=z2.filter(r=>r.owner!=="Unassigned"&&r.owner.toLowerCase().split(/\s+/).some(l=>e.includes(l))),s=t.map((r,l)=>[r,l,e.filter(n=>r.toLowerCase().includes(n)).length]).filter(r=>r[2]).sort((r,l)=>l[2]-r[2]).slice(0,3),i=/summar|overview|brief|decision|요약/i.test(c)?Z0.summary:/owner|owns|tasks?|action items|deadline|dates?|due|담당|마감/i.test(c)?z2.map(r=>r.owner+" \xB7 "+r.name+" \u2014 "+r.date).join(`
`):s.map(([r,l])=>"[Passage "+(l+1)+"] "+r.slice(0,340)).join(`
`);a.length&&(i=a.map(r=>r.owner+" \xB7 "+r.name+" \u2014 "+r.date).join(`
`)),G7.push([c,i||"I couldn\u2019t find a match. Try a keyword from the source or check the action items."]),U7("Question answered"),P5()}function mM(){let c=i4==="busy";return`<h3>Workflow builder</h3><p>${P0(Z0.name)} \xB7 Edit the sequence, then run a simulation.</p>
 <div class="flowarea"><div class="node"><span class="symbol">${g0("FileText")}</span><div><strong>Document ready</strong><p>${P0(Z0.name)}</p></div></div>
 ${U0.map((t,e)=>{let[a,s,i]=Rr[t];return`<div class="node ${R5>e?"ok":c&&R5===e?"busy":""}"><span class="symbol">${g0(R5>e?"CircleCheck":a)}</span><div><strong>${s}</strong><p>${i}</p></div><div class="tools">${e?q3("up:"+e,"ArrowUp","Move up"):""}${e<U0.length-1?q3("down:"+e,"ArrowDown","Move down"):""}${q3("remove:"+e,"Trash2","Remove step")}</div></div>`}).join("")}
 <div class="node"><span class="symbol">${Mu(bu[r5])}</span><label>Draft destination<select id="dest">${Cu.map((t,e)=>"<option "+(r5===e?"selected":"")+' value="'+e+'">'+t+"</option>").join("")}</select></label></div></div>
 <div class="row tail"><select id="step" aria-label="Add step" ${U0.length===4?"disabled":""}><option value="">+ Add step</option>${Object.keys(Rr).filter(t=>!U0.includes(t)).map(t=>'<option value="'+t+'">'+Rr[t][1]+"</option>").join("")}</select>
 ${c?J0("stop","Stop run"):J0("run",g0("Play")+(i4==="done"?"Run again":"Run workflow"),"btn primary")}</div>
 <small>Preview only \xB7 No accounts connected. Nothing is sent.</small>
 ${E4?`<div class="block output"><div class="row"><h4>${g0("CircleCheck")} Draft ready</h4><div>${q3("copy","Copy","Copy draft")}${q3("download","Download","Download draft")}</div></div><textarea id="draft" aria-label="Edit draft">${P0(E4)}</textarea><small role="status" id="copied"></small></div>`:""}`}function Tu(){let c=z2.filter(a=>!a.done),t=c.filter(a=>a.owner==="Unassigned"||a.date==="No date"),e={review:`Key points
`+Z0.summary,assign:`Action items
`+(c.map(a=>"\u2022 "+a.name+" \u2014 "+a.owner+", "+a.date).join(`
`)||"No tasks pending."),risk:`Needs review
`+(t.map(a=>"\u2022 "+a.name).join(`
`)||"All open items have owners and dates."),draft:`Team update
`+(c.length?"Please check the "+c.length+" open item"+(c.length===1?"":"s")+" for "+Z0.title+". Next up, "+c[0].name+".":"The task list is clear. Please review "+Z0.title+".")};return Cu[r5]+" \xB7 "+Z0.title+`

`+U0.map(a=>e[a]).join(`

`)}async function pM(){if(!U0.length||i4==="busy")return;q7();let c=Pr;i4="busy",P5();for(let t=0;t<U0.length;t++){if(await new Promise(e=>setTimeout(e,Z5?80:620)),c!==Pr)return;R5++,P5()}i4="done",E4=Tu(),U7("Workflow completed"),P5(),i0(".output",D0)?.scrollIntoView({block:"nearest",behavior:Z5?"instant":"smooth"})}function dM(){return`<h3>Analytics</h3><p>Illustrative history plus events from this demo session.</p><div class="block"><div class="row"><h4>Workspace activity</h4><div class="prompts">${[7,30].map(c=>J0("period:"+c,c+" days","chip "+(c===L9?"on":""))).join("")}</div></div>${Lu()}</div><div class="stats">${[["Documents",r4.length],["Tasks completed",r4.flatMap(c=>c.items).filter(c=>c.done).length],["Workflow runs",D5.filter(c=>c[1]==="Workflow completed").length]].map(([c,t])=>'<div class="block"><small>'+c+"</small><h3>"+t+"</h3></div>").join("")}</div><div class="block list"><h4>Recent activity</h4>${D5.length?D5.slice(0,6).map(([c,t])=>'<div class="fileRow">'+g0("Clock3")+P0(t)+"<small>"+c.toLocaleTimeString("en-US")+"</small></div>").join(""):"<p>Review a task, ask a question or run a workflow to see activity here.</p>"}</div>`}var F5,Zr;try{F5=JSON.parse(localStorage.getItem("aerisProfile")),F5?.name&&(_9=F5.name,S9=Br.includes(F5.plan)?F5.plan:"Free")}catch{}function O7(c){T3.innerHTML=yu+c,T3.open||T3.showModal(),A9.stop()}function Or(){T3.open||D0.open?A9.stop():A9.start()}T3.onclose=Or;function Vu(){let c=W3,t=Z0,e=z2;W3="overview",Z0=r4[0],z2=Z0.items,wu.innerHTML=Su(Hu(!0),!0),Z0=t,z2=e,W3=c}function P5(){let c=i0(".scroll",D0)?.scrollTop||0;D0.innerHTML=(d3>=0?vM():"")+Su({overview:()=>Hu(!1),upload:hM,ask:uM,flow:mM,insights:dM}[W3]()),D0.open||D0.showModal(),Or(),i0(".scroll",D0).scrollTop=c;let t=i0("#thread");t&&(t.scrollTop=t.scrollHeight)}function c4(c){i4==="busy"&&c!=="flow"&&q7(),W3=c,P5(),i0(".scroll",D0).scrollTop=0,location.hash!=="#demo"&&d3<0&&window.history.replaceState(null,"","#demo")}function y9(c){Nr(r4[c]),U0=["review","assign","draft"],r5=[0,5,2][c]||0}function gM(c){let t=z2[c]||{name:"",owner:"",date:""};O7(`<h3>${c==="new"?"Add action item":"Edit action item"}</h3><form id="taskForm" data-id="${c}"><label>Task<input required maxlength="180" name="task" value="${P0(t.name)}"></label><label>Owner<input maxlength="45" name="owner" value="${P0(t.owner)}"></label><label>Due date<input maxlength="24" name="due" placeholder="May 12" value="${P0(t.date)}"></label><div class="row">${c==="new"?"":J0("delete:"+c,"Remove","link")}<button type="submit" class="btn primary">Save task</button></div></form>`)}function zu(c,t=!1){Zr=c===void 0?S9:Br[+c],O7(`<img width="38" src="assets/mark.svg" alt=""><h3>${t?"Open demo workspace":"Try Aeris "+Zr}</h3><p>${t?"Use a local nickname to enter the demo.":"Choose a nickname for this workspace."} No real account, password or payment. Your nickname and plan are saved only on this device.</p><form id="profile"><label>Workspace nickname<input maxlength="26" name="name" required placeholder="Alex" value="${P0(F5?.name||"")}"></label><button class="btn primary">Open workspace ${g0("ArrowRight")}</button></form>${J0("guest","Continue as guest","link")}`)}var c5;var La=[["overview","01","Start with a launch meeting."],["upload","02","Choose a meeting transcript."],["overview","03","Review key decisions and owners."],["ask","04","Ask who owns each task."],["flow","05","Turn the answers into a workflow."],["flow","06","Generate a team update."],["flow","07","Edit or export the draft."]];function vM(){return`<div class="tourbar"><b>${La[d3][1]} / 07</b><span>${La[d3][2]}</span><div>${d3?q3("prev","ArrowLeft","Previous step"):""}${q3("pause",y6?"Play":"Pause",y6?"Play":"Pause")}${d3<6?q3("next","ArrowRight","Next step"):J0("takeover","Try it","chip on")}${q3("close","X","Close overview")}</div></div>`}function I7(c){if(clearTimeout(Dr),c<0||c>=La.length)return;d3=c,Nr(Ir(0)),U0=["review","assign","draft"],r5=0,W3=La[c][0],c===3&&(G7=[["Who owns each task?",z2.map(a=>a.owner+" \xB7 "+a.name+" \u2014 "+a.date).join(`
`)]]),(c===5||c===6)&&(R5=3,i4="done",E4=Tu()),c===6&&(y6=!0),D0.classList.add("tour"),P5(),i0(".shell",D0).inert=!0,i0([".report","#filedrop",".list","#thread",".flowarea",".node.ok",".output"][c],D0)?.classList.add("spotlight");let e=i0(".scroll",D0);e.scrollTop=0,c===6?e.scrollTop=e.scrollHeight:c===5&&(e.scrollTop=125),c===2&&innerWidth<750&&i0(".list",D0).scrollIntoView({block:"center"}),Z5||j3.from(i0(".scroll",D0),{y:10,opacity:.2,duration:.45}),y6||(Dr=setTimeout(()=>I7(c+1),3800))}function ku(){d3<0||(clearTimeout(Dr),d3=-1,D0.classList.remove("tour"),Z0=c5.d,z2=Z0.items,G7=c5.msg,U0=c5.steps,r5=c5.target,E4=c5.out,i4=c5.status,R5=c5.progress,W3=c5.page,y6=!1)}function Ur(){D0.close(),ku(),i4==="busy"&&q7(),N7++,Or(),Vu(),location.hash==="#demo"&&window.history.replaceState(null,"",location.pathname+location.search)}D0.oncancel=c=>{c.preventDefault(),Ur()};function fM(){let c=URL.createObjectURL(new Blob([E4],{type:"text/plain;charset=utf-8"})),t=document.createElement("a");t.href=c,t.download="Aeris-draft.txt",t.click(),setTimeout(()=>URL.revokeObjectURL(c),3e3)}function i5(){q7(),P5()}var zM={menu:()=>i0("nav").classList.toggle("active"),product:()=>{i0("#drop").hidden=!i0("#drop").hidden,i0("[data-act=product]").setAttribute("aria-expanded",!i0("#drop").hidden)},news:()=>O7('<div class="eyebrow">Aeris 1.0</div><h3>From notes to next steps.</h3><p>Explore local document analysis, task editing and workflow drafts in a single interactive demo. AI responses and app connections are simulated.</p>'+J0("guest","Start with a sample "+g0("ArrowRight"),"btn primary")),login:()=>zu(void 0,!0),signup:zu,guest:()=>{T3.close(),c4("overview")},close:()=>T3.open?T3.close():Ur(),open:c4,cycle:Au,integration:c=>{r5=+c,q7(),c4("flow")},case:c=>{y9(+c),c4("flow")},pick:c=>{y9(+c),c4("overview")},edit:gM,delete:c=>{z2.splice(+c,1),U7("Task removed"),T3.close(),i5()},check:c=>{let t=z2[c];t.done=!t.done,U7(t.done?"Task completed":"Task reopened"),i5()},source:()=>O7("<h3>Source document</h3><p>"+P0(Z0.name)+"</p><pre>"+P0(Z0.source)+"</pre>"),clear:()=>O7("<h3>Reset session?</h3><p>Local documents, draft edits, questions and activity will be cleared. The original examples will return.</p>"+J0("reset","Reset demo","btn primary")),reset:()=>{N7++,r4=Ha.map((c,t)=>Ir(t)),D5=[],y9(0),T3.close(),c4("overview")},prompt:c=>Eu(["Summarize this","Who owns each task?","Show deadlines"][c]),up:c=>{c=+c,c>0&&([U0[c],U0[c-1]]=[U0[c-1],U0[c]],i5())},down:c=>{c=+c,c<U0.length-1&&([U0[c],U0[c+1]]=[U0[c+1],U0[c]],i5())},remove:c=>{U0.splice(+c,1),i5()},run:()=>U0.length?pM():O7("<h3>Add a step first</h3><p>Select a step from the menu to build a workflow.</p>"),stop:i5,period:c=>{L9=+c,P5()},download:fM,copy:async()=>{try{await navigator.clipboard.writeText(E4),i0("#copied").textContent="Copied to clipboard."}catch{i0("#draft").select(),i0("#copied").textContent="Text selected. Use your device\u2019s copy command."}},tour:()=>{c5={d:Z0,msg:G7,steps:U0,target:r5,out:E4,status:i4,progress:R5,page:W3},I7(0)},prev:()=>I7(d3-1),next:()=>I7(d3+1),pause:()=>{y6=!y6,I7(d3===6?0:d3)},takeover:()=>{ku(),c4("overview")}};document.addEventListener("click",c=>{let t=c.target.closest("[data-act]"),e=t?.dataset.act;if((!c.target.closest("#nav")||e!=="product")&&(i0("#drop").hidden=!0,i0("[data-act=product]").setAttribute("aria-expanded","false")),e!=="menu"&&e!=="product"&&i0("#nav").classList.remove("active"),!t)return;c.preventDefault(),wu.contains(t)&&!D0.open&&(Z0!==r4[0]&&y9(0),c4("overview"));let[a,s]=e.split(":");zM[a]?.(s)});document.addEventListener("keydown",c=>{c.key==="Escape"&&(i0("#drop").hidden=!0,i0("#nav").classList.remove("active"))});for(let c of[D0,T3])c.addEventListener("click",t=>{if(t.target===c){let e=c.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&(c===D0?Ur():c.close())}});document.addEventListener("submit",c=>{let t=c.target;c.preventDefault();let e=a=>t.elements.namedItem(a).value.trim();if(t.id==="chat"&&(Eu(i0("input",t).value),i0("#chat input")?.focus()),t.id==="profile"){_9=e("name")||"Alex",S9=Zr,F5={name:_9,plan:S9};try{localStorage.setItem("aerisProfile",JSON.stringify(F5))}catch{}T3.close(),c4("overview")}if(t.id==="taskForm"){let a=t.dataset.id,s=e("task");if(!s)return;z2[a==="new"?z2.length:+a]={name:s,owner:e("owner")||"Unassigned",date:e("due")||"No date",done:z2[a]?.done||!1},U7("Task saved"),T3.close(),i5()}});document.addEventListener("input",c=>{c.target.id==="draft"&&(E4=c.target.value)});document.addEventListener("change",c=>{let t=c.target;t.id==="step"&&t.value&&(U0.push(t.value),i5()),t.id==="dest"&&(r5=+t.value,i5()),t.id==="file"&&t.files.length&&(Fu(t.files[0]),t.value="")});D0.ondragover=c=>{c.preventDefault()};D0.ondrop=c=>{c.preventDefault(),d3<0&&W3==="upload"&&c.dataTransfer.files[0]&&Fu(c.dataTransfer.files[0])};function xM(c,t){let e=c.split(/\r?\n|(?<=[.!?])\s+/).map(r=>r.trim()).filter(r=>r.length>3),a=e.filter(r=>/agreed|confirm|decid|focus|summary|launch|schedule|approved|budget|goal|결정|확정|목표/i.test(r)),s=(a.length?a:e).slice(0,3).join(" ").slice(0,385),i=[];for(let r of e){if(i.length>=20)break;if(!/^(?:[-*•]|task|todo|action|please|send|review|check|build|update|write|submit|create|prepare|assign|test|schedule|deliver|follow up)|\b(will|must|should|needs? to|due|by)\b|담당|기한|까지|예정|마감/i.test(r))continue;let l=r.match(/\b(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2}|(?:mon|tues|wednes|thurs|fri|satur|sun)day|tomorrow|today)\b|\d{1,2}월\s*\d{1,2}일/i)?.[0]||"No date",n=r.match(/(?:^|[-*•]\s*)([A-Z][a-z]+(?: [A-Z][a-z]+)?) (?:will|must|should|needs? to)\b/)?.[1]||r.match(/(?:@|owner[: ]+|담당[: ]+)([\p{L}\d_-]+)/iu)?.[1]||"Unassigned";i.push({name:r.replace(/^[-*•]\s*/,"").slice(0,165),owner:n,date:l,done:!1})}return{id:3+iM++,name:t,title:t.replace(/\.[^.]*$/,"").slice(0,55),source:c,summary:s||c.slice(0,260),items:i}}async function Fu(c){let t=++N7;function e(a){N7===t&&(Sa=a,i0("#note")&&(i0("#note").textContent=a))}if(c.size>5*1024*1024)return e("Choose a file smaller than 5 MB.");if(!/\.(txt|md|csv|pdf)$/i.test(c.name))return e("Please choose a TXT, CSV, MD or PDF file.");e("Reading your document locally\u2026");try{let a="";if(/\.pdf$/i.test(c.name)){let i=await import("./assets/pdf.min.mjs");i.GlobalWorkerOptions.workerSrc=new URL("assets/pdf.worker.min.mjs",document.baseURI).href;let r=await i.getDocument({data:await c.arrayBuffer(),isEvalSupported:!1}).promise;try{for(let l=1;l<=Math.min(20,r.numPages)&&a.length<6e4&&N7===t;l++){let n=await r.getPage(l),o=await n.getTextContent();a+=o.items.map(h=>(h.str||"")+(h.hasEOL?`
`:" ")).join("")+`
`}}finally{await r.destroy()}}else a=await c.text();if(!a.trim())return e("No readable text found. Try a text-based file.");if(e("Finding decisions, owners and deadlines\u2026"),await new Promise(i=>setTimeout(i,Z5?0:780)),N7!==t)return;let s=xM(a.slice(0,6e4),c.name);r4.push(s),U7("Document analyzed"),W3==="upload"&&D0.open?(y9(r4.length-1),c4("overview")):Sa="Your document is ready."}catch{e("Unable to read this document. Try an unlocked PDF or a TXT file.")}}Vu();if(!Z5){j3.from("#sample",{rotateX:8,y:52,scale:.94,transformOrigin:"center top",scrollTrigger:{trigger:"#sample",start:"top 98%",end:"top 32%",scrub:.55}});for(let c of["#examples","#prices"])j3.from(c,{opacity:0,y:30,duration:.8,scrollTrigger:{trigger:c,start:"top 97%"}})}function Ru(){location.hash==="#demo"&&!D0.open&&c4("overview")}Ru();window.addEventListener("hashchange",Ru);
