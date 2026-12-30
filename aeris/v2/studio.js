var un="1.3.32";function vn(c,t,e){return Math.max(c,Math.min(t,e))}function vp(c,t,e){return(1-e)*c+e*t}function fp(c,t,e,a){return vp(c,t,1-Math.exp(-e*a))}function mn(c,t){return(c%t+t)%t}var zp=.05,xp=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(c){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=c;let e=vn(0,this.currentTime/this.duration,1);t=e>=1;let a=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*a}else this.lerp?(this.value=fp(this.value,this.to,this.lerp*60,c),Math.abs(this.to-this.value)<zp&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(c,t,{lerp:e,duration:a,easing:s,onStart:i,onUpdate:r}){this.from=this.value=c,this.to=t,this.lerp=e,this.duration=a,this.easing=s,this.currentTime=0,this.isRunning=!0,i?.(),this.onUpdate=r}};function Mp(c,t){let e;return function(...a){clearTimeout(e),e=setTimeout(()=>{e=void 0,c.apply(this,a)},t)}}var bp=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(c,t,{autoResize:e=!0,debounce:a=250}={}){this.wrapper=c,this.content=t,e&&(this.debouncedResize=Mp(this.resize,a),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},fn=class{events={};emit(c,...t){let e=this.events[c]||[];for(let a=0,s=e.length;a<s;a++)e[a]?.(...t)}on(c,t){return this.events[c]?this.events[c].push(t):this.events[c]=[t],()=>{this.events[c]=this.events[c]?.filter(e=>t!==e)}}off(c,t){this.events[c]=this.events[c]?.filter(e=>t!==e)}destroy(){this.events={}}},pn=40,wp=.875,Cp=new Set(["button","checkbox","image","reset","submit"]);function yp(c,t){return c instanceof HTMLElement?c.matches("button, summary")||c instanceof HTMLInputElement&&Cp.has(c.type)?t===" ":c.isContentEditable||c.matches("input, textarea, select, video, audio, embed, object")||c.localName.includes("-")&&!c.shadowRoot:!1}function Ap({key:c,shiftKey:t},e,a,s){if(t&&c!==" ")return;let i=e*wp;if(c==="ArrowUp")return{deltaX:0,deltaY:-40};if(c==="ArrowDown")return{deltaX:0,deltaY:pn};if(c==="ArrowLeft")return{deltaX:-40,deltaY:0};if(c==="ArrowRight")return{deltaX:pn,deltaY:0};if(c==="PageUp")return{deltaX:0,deltaY:-i};if(c==="PageDown")return{deltaX:0,deltaY:i};if(c===" ")return{deltaX:0,deltaY:t?-i:i};if(c==="Home")return{deltaX:0,deltaY:-a};if(c==="End")return{deltaX:0,deltaY:s-a}}var _p=100/6,z5={passive:!1};function dn(c,t){return c===1?_p:c===2?t:1}var Sp=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new fn;constructor(c,t={wheelMultiplier:1,touchMultiplier:1}){this.element=c,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,z5),this.element.addEventListener("touchstart",this.onTouchStart,z5),this.element.addEventListener("touchmove",this.onTouchMove,z5),this.element.addEventListener("touchend",this.onTouchEnd,z5)}on(c,t){return this.emitter.on(c,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,z5),this.element.removeEventListener("touchstart",this.onTouchStart,z5),this.element.removeEventListener("touchmove",this.onTouchMove,z5),this.element.removeEventListener("touchend",this.onTouchEnd,z5)}onTouchStart=c=>{let{clientX:t,clientY:e}=c.targetTouches?c.targetTouches[0]:c;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:c})};onTouchMove=c=>{let{clientX:t,clientY:e}=c.targetTouches?c.targetTouches[0]:c,a=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:a,y:s},this.emitter.emit("scroll",{deltaX:a,deltaY:s,event:c})};onTouchEnd=c=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:c})};onWheel=c=>{let{deltaMode:t}=c,{deltaX:e,deltaY:a}=c,s=dn(t,this.window.width),i=dn(t,this.window.height);e*=s,a*=i,e*=this.options.wheelMultiplier,a*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:a,event:c})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},gn=c=>Math.min(1,1.001-2**(-10*c)),f8=new WeakMap,zn=class xn{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new xp;emitter=new fn;dimensions;virtualScroll;static get(t){return f8.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:a=t,smoothWheel:s=!0,syncTouch:i=!1,syncTouchLerp:r=.075,touchInertiaExponent:l=1.7,duration:n,easing:o,lerp:h=.1,infinite:p=!1,orientation:u="vertical",gestureOrientation:m=u==="horizontal"?"both":"vertical",touchMultiplier:d=1,wheelMultiplier:z=1,autoResize:g=!0,prevent:v,virtualScroll:x,overscroll:y=!0,autoRaf:M=!1,anchors:A=!1,autoToggle:b=!1,allowNestedScroll:f=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:H=C,stopInertiaOnNavigate:L=!1,respectReducedMotion:F=!0,smoothKeyboard:k=!1}={}){window.lenisVersion=un,window.lenis||(window.lenis={}),window.lenis.version=un,u==="horizontal"&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof n=="number"&&typeof o!="function"?o=gn:typeof o=="function"&&typeof n!="number"&&(n=1),this.options={wrapper:t,content:e,eventsTarget:a,smoothWheel:s,syncTouch:i,syncTouchLerp:r,touchInertiaExponent:l,duration:n,easing:o,lerp:h,infinite:p,gestureOrientation:m,orientation:u,touchMultiplier:d,wheelMultiplier:z,autoResize:g,prevent:v,virtualScroll:x,overscroll:y,autoRaf:M,anchors:A,autoToggle:b,allowNestedScroll:f,naiveDimensions:H,stopInertiaOnNavigate:L,respectReducedMotion:F,smoothKeyboard:k},this.dimensions=new bp(t,e,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Sp(a,{touchMultiplier:d,wheelMultiplier:z}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),f8.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),f8.get(this.rootElement)===this&&f8.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),a=new URL(window.location.href);if(this.options.anchors){let s=e.find(i=>a.host===i.host&&a.pathname===i.pathname&&i.hash);if(s){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:r}=s,l=document.getElementById(r.slice(1))?r:r.replace(/(?:%[\da-f]{2})+/gi,n=>{try{return decodeURIComponent(n)}catch{return n}});this.scrollTo(l,i);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>a.host===s.host&&a.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(yp(e[0],t.key))return;let a=this._pressedNode?.deref();if(e[0]===document.body&&a?.isConnected){e=[];for(let i=a;i;i=i.parentNode??i.host??null)e.push(i)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=Ap(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?mn(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let a=t.targetTouches[0]??t.changedTouches[0];if(!a)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let i=s[0],r=s[s.length-1],l=40,n=Math.hypot(a.clientX-i.left,a.clientY-i.top)<=l,o=Math.hypot(a.clientX-r.right,a.clientY-r.bottom)<=l;return n||o}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:a,deltaY:s,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:a,deltaY:s,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let r=i.type.includes("touch"),l=i.type.includes("wheel"),n=i.type==="keydown";if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let o=a===0&&s===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&a===0,p=this.options.allowNestedScroll==="smooth";if(o||h&&!p)return;let u=Math.abs(a)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let m=e.slice(0,e.indexOf(this.rootElement)),d=this.options.prevent,z=b=>typeof d=="function"&&d?.(b)||b.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||r&&b.hasAttribute?.("data-lenis-prevent-touch")||l&&b.hasAttribute?.("data-lenis-prevent-wheel")||n&&b.hasAttribute?.("data-lenis-prevent-keyboard"),g=m.find(b=>b instanceof HTMLElement&&(z(b)||(this.options.allowNestedScroll||n)&&this.hasNestedScroll(b,{deltaX:a,deltaY:s})));if(g){p&&(l&&this.options.smoothWheel||r&&this.options.syncTouch)&&!m.slice(m.indexOf(g)).some(b=>b instanceof HTMLElement&&z(b))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,t);return}if(h)return;let v=this.options.syncTouch&&r||this.options.smoothWheel&&l||n,x=!v&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!x){i.cancelable&&i.preventDefault();return}if(!v){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let y=s;this.options.gestureOrientation==="both"?y=Math.abs(s)>Math.abs(a)?s:a:this.options.gestureOrientation==="horizontal"&&(y=a),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?y:s)>0||this.animatedScroll===this.limit&&(this._adopter?y:s)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let M=r&&this.options.syncTouch,A=r&&i.type==="touchend";A&&(y=Math.sign(y)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+y,{programmatic:!1,...M?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let a of this.nestedInstances)a.time=e,a.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:a=!1,lock:s=!1,programmatic:i=!0,lerp:r=i?this.options.lerp:void 0,duration:l=i?this.options.duration:void 0,easing:n=i?this.options.easing:void 0,onStart:o,onComplete:h,force:p=!1,userData:u}={}){if(this.prefersReducedMotion&&(i?a=!0:(r=1,l=void 0,n=void 0)),(this.isStopped||this._isLocked)&&!p)return;let m=t,d=e;if(typeof m=="string"&&["top","left","start","#"].includes(m))m=0;else if(typeof m=="string"&&["bottom","right","end"].includes(m))m=this.limit;else{let z=null;if(typeof m=="string"?(z=m.startsWith("#")?document.getElementById(m.slice(1)):document.querySelector(m),z||(m==="#top"?m=0:console.warn("Lenis: Target not found",m))):m instanceof Element&&(z=m),z){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();d-=this.isHorizontal?A.left:A.top}let g=z.getBoundingClientRect(),v=getComputedStyle(z),x=this.isHorizontal?Number.parseFloat(v.scrollMarginLeft):Number.parseFloat(v.scrollMarginTop),y=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);m=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(M)?0:M)}}if(typeof m=="number"){if(m+=d,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let z=m-this.animatedScroll;z>this.limit/2?m-=this.limit:z<-this.limit/2&&(m+=this.limit)}}else m=vn(0,m,this.limit);if(m===this.targetScroll){o?.(this),h?.(this);return}if(this.userData=u??{},a){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=m),typeof l=="number"&&typeof n!="function"?n=gn:typeof n=="function"&&typeof l!="number"&&(l=1),this.animate.fromTo(this.animatedScroll,m,{duration:l,easing:n,lerp:r,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",o?.(this)},onUpdate:(z,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=z-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=z,this.setScroll(this.scroll),i&&(this.targetScroll=z),g||this.emit(),g&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(f8.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let a=getComputedStyle(t),s=["auto","overlay","scroll"].includes(a.overflowX)&&t.scrollWidth>t.clientWidth,i=["auto","overlay","scroll"].includes(a.overflowY)&&t.scrollHeight>t.clientHeight,r=s&&!i?"horizontal":"vertical",l=window.lenis?.horizontal,n=new xn({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});n._adopter=this,window.lenis&&(window.lenis.horizontal=l),this.nestedInstances.add(n),e.event.type.includes("touch")&&(n.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,n.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,n.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,n.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),n.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:a}){let s=Date.now();t._lenis||(t._lenis={});let i=t._lenis,r,l,n,o,h,p,u,m,d,z;if(s-(i.time??0)>2e3){i.time=Date.now();let f=window.getComputedStyle(t);if(i.computedStyle=f,r=["auto","overlay","scroll"].includes(f.overflowX),l=["auto","overlay","scroll"].includes(f.overflowY),h=["auto"].includes(f.overscrollBehaviorX),p=["auto"].includes(f.overscrollBehaviorY),i.hasOverflowX=r,i.hasOverflowY=l,!(r||l))return!1;u=t.scrollWidth,m=t.scrollHeight,d=t.clientWidth,z=t.clientHeight,n=u>d,o=m>z,i.isScrollableX=n,i.isScrollableY=o,i.scrollWidth=u,i.scrollHeight=m,i.clientWidth=d,i.clientHeight=z,i.hasOverscrollBehaviorX=h,i.hasOverscrollBehaviorY=p}else n=i.isScrollableX,o=i.isScrollableY,r=i.hasOverflowX,l=i.hasOverflowY,u=i.scrollWidth,m=i.scrollHeight,d=i.clientWidth,z=i.clientHeight,h=i.hasOverscrollBehaviorX,p=i.hasOverscrollBehaviorY;if(!(r&&n||l&&o))return!1;let g=Math.abs(e)>=Math.abs(a)?"horizontal":"vertical",v,x,y,M,A,b;if(g==="horizontal")v=Math.round(t.scrollLeft),x=u-d,y=e,M=r,A=n,b=h;else if(g==="vertical")v=Math.round(t.scrollTop),x=m-z,y=a,M=l,A=o,b=p;else return!1;return!b&&(v>=x||v<=0)?!0:(y>0?v<x:v>0)&&M&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?mn(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};function I4(c){if(c===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return c}function Ln(c,t){c.prototype=Object.create(t.prototype),c.prototype.constructor=c,c.__proto__=t}var m3={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},C8={duration:.5,overwrite:!1,delay:0},Xs,L2,U0,B3=1e8,S0=1/B3,Bs=Math.PI*2,Lp=Bs/4,Hp=0,Hn=Math.sqrt,Ep=Math.cos,Tp=Math.sin,g2=function(t){return typeof t=="string"},$0=function(t){return typeof t=="function"},O4=function(t){return typeof t=="number"},yt=function(t){return typeof t>"u"},x4=function(t){return typeof t=="object"},u3=function(t){return t!==!1},js=function(){return typeof window<"u"},pt=function(t){return $0(t)||g2(t)},En=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},P2=Array.isArray,Vp=/random\([^)]+\)/g,kp=/,\s*/g,Mn=/(?:-?\.?\d|\.)+/gi,Ys=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,a6=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Vs=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ks=/[+-]=-?[.\d]+/,Fp=/[^,'"\[\]\s]+/gi,Rp=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,W0,f4,Is,Js,y3={},ft={},Tn,Vn=function(t){return(ft=G6(t,y3))&&Z2},At=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},y8=function(t,e){return!e&&console.warn(t)},kn=function(t,e){return t&&(y3[t]=e)&&ft&&(ft[t]=e)||y3},A8=function(){return 0},Dp={suppressEvents:!0,isStart:!0,kill:!1},dt={suppressEvents:!0,kill:!1},Pp={suppressEvents:!0},$s={},M5=[],Ns={},Fn,o3={},ks={},bn=30,gt=[],Qs="",tc=function(t){var e=t[0],a,s;if(x4(e)||$0(e)||(t=[t]),!(a=(e._gsap||{}).harness)){for(s=gt.length;s--&&!gt[s].targetTest(e););a=gt[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new cc(t[s],a)))||t.splice(s,1);return t},b5=function(t){return t._gsap||tc(I3(t))[0]._gsap},ec=function(t,e,a){return(a=t[e])&&$0(a)?t[e]():yt(a)&&t.getAttribute&&t.getAttribute(e)||a},j2=function(t,e){return(t=t.split(",")).forEach(e)||t},Q0=function(t){return Math.round(t*1e5)/1e5||0},q0=function(t){return Math.round(t*1e7)/1e7||0},s6=function(t,e){var a=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),a==="+"?t+s:a==="-"?t-s:a==="*"?t*s:t/s},Zp=function(t,e){for(var a=e.length,s=0;t.indexOf(e[s])<0&&++s<a;);return s<a},zt=function(){var t=M5.length,e=M5.slice(0),a,s;for(Ns={},M5.length=0,a=0;a<t;a++)s=e[a],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},ac=function(t){return!!(t._initted||t._startAt||t.add)},Rn=function(t,e,a,s){M5.length&&!L2&&zt(),t.render(e,a,s||!!(L2&&e<0&&ac(t))),M5.length&&!L2&&zt()},Dn=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Fp).length<2?e:g2(t)?t.trim():t},Pn=function(t){return t},A3=function(t,e){for(var a in e)a in t||(t[a]=e[a]);return t},Bp=function(t){return function(e,a){for(var s in a)s in e||s==="duration"&&t||s==="ease"||(e[s]=a[s])}},G6=function(t,e){for(var a in e)t[a]=e[a];return t},wn=function c(t,e){for(var a in e)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(t[a]=x4(e[a])?c(t[a]||(t[a]={}),e[a]):e[a]);return t},xt=function(t,e){var a={},s;for(s in t)s in e||(a[s]=t[s]);return a},M8=function(t){var e=t.parent||W0,a=t.keyframes?Bp(P2(t.keyframes)):A3;if(u3(t.inherit))for(;e;)a(t,e.vars.defaults),e=e.parent||e._dp;return t},Ip=function(t,e){for(var a=t.length,s=a===e.length;s&&a--&&t[a]===e[a];);return a<0},Zn=function(t,e,a,s,i){a===void 0&&(a="_first"),s===void 0&&(s="_last");var r=t[s],l;if(i)for(l=e[i];r&&r[i]>l;)r=r._prev;return r?(e._next=r._next,r._next=e):(e._next=t[a],t[a]=e),e._next?e._next._prev=e:t[s]=e,e._prev=r,e.parent=e._dp=t,e},_t=function(t,e,a,s){a===void 0&&(a="_first"),s===void 0&&(s="_last");var i=e._prev,r=e._next;i?i._next=r:t[a]===e&&(t[a]=r),r?r._prev=i:t[s]===e&&(t[s]=i),e._next=e._prev=e.parent=null},w5=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Q5=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var a=t;a;)a._dirty=1,a=a.parent;return t},Np=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Os=function(t,e,a,s){return t._startAt&&(L2?t._startAt.revert(dt):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},Op=function c(t){return!t||t._ts&&c(t.parent)},Cn=function(t){return t._repeat?q6(t._tTime,t=t.duration()+t._rDelay)*t:0},q6=function(t,e){var a=Math.floor(t=q0(t/e));return t&&a===t?a-1:a},Mt=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},St=function(t){return t._end=q0(t._start+(t._tDur/Math.abs(t._ts||t._rts||S0)||0))},Lt=function(t,e){var a=t._dp;return a&&a.smoothChildTiming&&t._ts&&(t._start=q0(a._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),St(t),a._dirty||Q5(a,t)),t},Bn=function(t,e){var a;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(a=Mt(t.rawTime(),e),(!e._dur||H8(0,e.totalDuration(),a)-e._tTime>S0)&&e.render(a,!0)),Q5(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(a=t;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;t._zTime=-S0}},z4=function(t,e,a,s){return e.parent&&w5(e),e._start=q0((O4(a)?a:!a&&bt(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:a||t!==W0?Z3(t,a,e):t._time)+e._delay),e._end=q0(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Zn(t,e,"_first","_last",t._sort?"_start":0),bt(e)||(t._recent=e),s||Bn(t,e),t._ts<0&&Lt(t,t._tTime),t},In=function(t,e){return(y3.ScrollTrigger||At("scrollTrigger",e))&&y3.ScrollTrigger.create(e,t)},Nn=function(t,e,a,s,i){if(lc(t,e,i),!t._initted)return 1;if(!a&&t._pt&&!L2&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Fn!==h3.frame)return M5.push(t),t._lazy=[i,s],1},Up=function c(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||c(e))},bt=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Gp=function(t,e,a,s){var i=t.ratio,r=e<0||!e&&(!t._start&&Up(t)&&!(!t._initted&&bt(t))||(t._ts<0||t._dp._ts<0)&&!bt(t))?0:1,l=t._rDelay,n=0,o,h,p;if(l&&t._repeat&&(n=H8(0,t._tDur,e),h=q6(n,l),t._yoyo&&h&1&&(r=1-r),h!==q6(t._tTime,l)&&(i=1-r,t.vars.repeatRefresh&&t._initted&&t.invalidate())),r!==i||L2||s||t._zTime===S0||!e&&t._zTime){if(!t._initted&&Nn(t,e,s,a,n))return;for(p=t._zTime,t._zTime=e||(a?S0:0),a||(a=e&&!p),t.ratio=r,t._from&&(r=1-r),t._time=0,t._tTime=n,o=t._pt;o;)o.r(r,o.d),o=o._next;e<0&&Os(t,e,a,!0),t._onUpdate&&!a&&C3(t,"onUpdate"),n&&t._repeat&&!a&&t.parent&&C3(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===r&&(r&&w5(t,1),!a&&!L2&&(C3(t,r?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},qp=function(t,e,a){var s;if(a>e)for(s=t._first;s&&s._start<=a;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=a;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},W6=function(t,e,a,s){var i=t._repeat,r=q0(e)||0,l=t._tTime/t._tDur;return l&&!s&&(t._time*=r/t._dur),t._dur=r,t._tDur=i?i<0?1e10:q0(r*(i+1)+t._rDelay*i):r,l>0&&!s&&Lt(t,t._tTime=t._tDur*l),t.parent&&St(t),a||Q5(t.parent,t),t},yn=function(t){return t instanceof D2?Q5(t):W6(t,t._dur)},Wp={_start:0,endTime:A8,totalDuration:A8},Z3=function c(t,e,a){var s=t.labels,i=t._recent||Wp,r=t.duration()>=B3?i.endTime(!1):t._dur,l,n,o;return g2(e)&&(isNaN(e)||e in s)?(n=e.charAt(0),o=e.substr(-1)==="%",l=e.indexOf("="),n==="<"||n===">"?(l>=0&&(e=e.replace(/=/,"")),(n==="<"?i._start:i.endTime(i._repeat>=0))+(parseFloat(e.substr(1))||0)*(o?(l<0?i:a).totalDuration()/100:1)):l<0?(e in s||(s[e]=r),s[e]):(n=parseFloat(e.charAt(l-1)+e.substr(l+1)),o&&a&&(n=n/100*(P2(a)?a[0]:a).totalDuration()),l>1?c(t,e.substr(0,l-1),a)+n:r+n)):e==null?r:+e},b8=function(t,e,a){var s=O4(e[1]),i=(s?2:1)+(t<2?0:1),r=e[i],l,n;if(s&&(r.duration=e[1]),r.parent=a,t){for(l=r,n=a;n&&!("immediateRender"in l);)l=n.vars.defaults||{},n=u3(n.vars.inherit)&&n.parent;r.immediateRender=u3(l.immediateRender),t<2?r.runBackwards=1:r.startAt=e[i-1]}return new a2(e[0],r,e[i+1])},C5=function(t,e){return t||t===0?e(t):e},H8=function(t,e,a){return a<t?t:a>e?e:a},H2=function(t,e){return!g2(t)||!(e=Rp.exec(t))?"":e[1]},Xp=function(t,e,a){return C5(a,function(s){return H8(t,e,s)})},Us=[].slice,On=function(t,e){return t&&x4(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&x4(t[0]))&&!t.nodeType&&t!==f4},jp=function(t,e,a){return a===void 0&&(a=[]),t.forEach(function(s){var i;return g2(s)&&!e||On(s,1)?(i=a).push.apply(i,I3(s)):a.push(s)})||a},I3=function(t,e,a){return U0&&!e&&U0.selector?U0.selector(t):g2(t)&&!a&&(Is||!X6())?Us.call((e||Js).querySelectorAll(t),0):P2(t)?jp(t,a):On(t)?Us.call(t,0):t?[t]:[]},Gs=function(t){return t=I3(t)[0]||y8("Invalid scope")||{},function(e){var a=t.current||t.nativeElement||t;return I3(e,a.querySelectorAll?a:a===t?y8("Invalid scope")||Js.createElement("div"):t)}},Un=function(t){return t.sort(function(){return .5-Math.random()})},Gn=function(t){if($0(t))return t;var e=x4(t)?t:{each:t},a=t6(e.ease),s=e.from||0,i=parseFloat(e.base)||0,r={},l=s>0&&s<1,n=isNaN(s)||l,o=e.axis,h=s,p=s;return g2(s)?h=p={center:.5,edges:.5,end:1}[s]||0:!l&&n&&(h=s[0],p=s[1]),function(u,m,d){var z=(d||e).length,g=r[z],v,x,y,M,A,b,f,C,H;if(!g){if(H=e.grid==="auto"?0:(e.grid||[1,B3])[1],!H){for(f=-B3;f<(f=d[H++].getBoundingClientRect().left)&&H<z;);H<z&&H--}for(g=r[z]=[],v=n?Math.min(H,z)*h-.5:s%H,x=H===B3?0:n?z*p/H-.5:s/H|0,f=0,C=B3,b=0;b<z;b++)y=b%H-v,M=x-(b/H|0),g[b]=A=o?Math.abs(o==="y"?M:y):Hn(y*y+M*M),A>f&&(f=A),A<C&&(C=A);s==="random"&&Un(g),g.max=f-C,g.min=C,g.v=z=(parseFloat(e.amount)||parseFloat(e.each)*(H>z?z-1:o?o==="y"?z/H:H:Math.max(H,z/H))||0)*(s==="edges"?-1:1),g.b=z<0?i-z:i,g.u=H2(e.amount||e.each)||0,a=a&&z<0?ld(a):a}return z=(g[u]-g.min)/g.max||0,q0(g.b+(a?a(z):z)*g.v)+g.u}},qs=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(a){var s=q0(Math.round(parseFloat(a)/t)*t*e);return(s-s%1)/e+(O4(a)?0:H2(a))}},qn=function(t,e){var a=P2(t),s,i;return!a&&x4(t)&&(s=a=t.radius||B3,t.values?(t=I3(t.values),(i=!O4(t[0]))&&(s*=s)):t=qs(t.increment)),C5(e,a?$0(t)?function(r){return i=t(r),Math.abs(i-r)<=s?i:r}:function(r){for(var l=parseFloat(i?r.x:r),n=parseFloat(i?r.y:0),o=B3,h=0,p=t.length,u,m;p--;)i?(u=t[p].x-l,m=t[p].y-n,u=u*u+m*m):u=Math.abs(t[p]-l),u<o&&(o=u,h=p);return h=!s||o<=s?t[h]:r,i||h===r||O4(r)?h:h+H2(r)}:qs(t))},Wn=function(t,e,a,s){return C5(P2(t)?!e:a===!0?!!(a=0):!s,function(){return P2(t)?t[~~(Math.random()*t.length)]:(a=a||1e-5)&&(s=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((t-a/2+Math.random()*(e-t+a*.99))/a)*a*s)/s})},Yp=function(){for(var t=arguments.length,e=new Array(t),a=0;a<t;a++)e[a]=arguments[a];return function(s){return e.reduce(function(i,r){return r(i)},s)}},Kp=function(t,e){return function(a){return t(parseFloat(a))+(e||H2(a))}},Jp=function(t,e,a){return jn(t,e,0,1,a)},Xn=function(t,e,a){return C5(a,function(s){return t[~~e(s)]})},$p=function c(t,e,a){var s=e-t;return P2(t)?Xn(t,c(0,t.length),e):C5(a,function(i){return(s+(i-t)%s)%s+t})},Qp=function c(t,e,a){var s=e-t,i=s*2;return P2(t)?Xn(t,c(0,t.length-1),e):C5(a,function(r){return r=(i+(r-t)%i)%i||0,t+(r>s?i-r:r)})},j6=function(t){return t.replace(Vp,function(e){var a=e.indexOf("[")+1,s=e.substring(a||7,a?e.indexOf("]"):e.length-1).split(kp);return Wn(a?s:+s[0],a?0:+s[1],+s[2]||1e-5)})},jn=function(t,e,a,s,i){var r=e-t,l=s-a;return C5(i,function(n){return a+((n-t)/r*l||0)})},td=function c(t,e,a,s){var i=isNaN(t+e)?0:function(m){return(1-m)*t+m*e};if(!i){var r=g2(t),l={},n,o,h,p,u;if(a===!0&&(s=1)&&(a=null),r)t={p:t},e={p:e};else if(P2(t)&&!P2(e)){for(h=[],p=t.length,u=p-2,o=1;o<p;o++)h.push(c(t[o-1],t[o]));p--,i=function(d){d*=p;var z=Math.min(u,~~d);return h[z](d-z)},a=e}else s||(t=G6(P2(t)?[]:{},t));if(!h){for(n in e)ic.call(l,t,n,"get",e[n]);i=function(d){return hc(d,l)||(r?t.p:t)}}}return C5(a,i)},An=function(t,e,a){var s=t.labels,i=B3,r,l,n;for(r in s)l=s[r]-e,l<0==!!a&&l&&i>(l=Math.abs(l))&&(n=r,i=l);return n},C3=function(t,e,a){var s=t.vars,i=s[e],r=U0,l=t._ctx,n,o,h;if(i)return n=s[e+"Params"],o=s.callbackScope||t,a&&M5.length&&zt(),l&&(U0=l),h=n?i.apply(o,n):i.call(o),U0=r,h},z8=function(t){return w5(t),t.scrollTrigger&&t.scrollTrigger.kill(!!L2),t.progress()<1&&C3(t,"onInterrupt"),t},U6,Yn=[],Kn=function(t){if(t)if(t=!t.name&&t.default||t,js()||t.headless){var e=t.name,a=$0(t),s=e&&!a&&t.init?function(){this._props=[]}:t,i={init:A8,render:hc,add:ic,kill:fd,modifier:vd,rawVars:0},r={targetTest:0,get:0,getSetter:Ht,aliases:{},register:0};if(X6(),t!==s){if(o3[e])return;A3(s,A3(xt(t,i),r)),G6(s.prototype,G6(i,xt(t,r))),o3[s.prop=e]=s,t.targetTest&&(gt.push(s),$s[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}kn(e,s),t.register&&t.register(Z2,s,Y2)}else Yn.push(t)},k0=255,x8={aqua:[0,k0,k0],lime:[0,k0,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,k0],navy:[0,0,128],white:[k0,k0,k0],olive:[128,128,0],yellow:[k0,k0,0],orange:[k0,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[k0,0,0],pink:[k0,192,203],cyan:[0,k0,k0],transparent:[k0,k0,k0,0]},Fs=function(t,e,a){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(a-e)*t*6:t<.5?a:t*3<2?e+(a-e)*(2/3-t)*6:e)*k0+.5|0},Jn=function(t,e,a){var s=t?O4(t)?[t>>16,t>>8&k0,t&k0]:0:x8.black,i,r,l,n,o,h,p,u,m,d;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),x8[t])s=x8[t];else if(t.charAt(0)==="#"){if(t.length<6&&(i=t.charAt(1),r=t.charAt(2),l=t.charAt(3),t="#"+i+i+r+r+l+l+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&k0,s&k0,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&k0,t&k0]}else if(t.substr(0,3)==="hsl"){if(s=d=t.match(Mn),!e)n=+s[0]%360/360,o=+s[1]/100,h=+s[2]/100,r=h<=.5?h*(o+1):h+o-h*o,i=h*2-r,s.length>3&&(s[3]*=1),s[0]=Fs(n+1/3,i,r),s[1]=Fs(n,i,r),s[2]=Fs(n-1/3,i,r);else if(~t.indexOf("="))return s=t.match(Ys),a&&s.length<4&&(s[3]=1),s}else s=t.match(Mn)||x8.transparent;s=s.map(Number)}return e&&!d&&(i=s[0]/k0,r=s[1]/k0,l=s[2]/k0,p=Math.max(i,r,l),u=Math.min(i,r,l),h=(p+u)/2,p===u?n=o=0:(m=p-u,o=h>.5?m/(2-p-u):m/(p+u),n=p===i?(r-l)/m+(r<l?6:0):p===r?(l-i)/m+2:(i-r)/m+4,n*=60),s[0]=~~(n+.5),s[1]=~~(o*100+.5),s[2]=~~(h*100+.5)),a&&s.length<4&&(s[3]=1),s},$n=function(t){var e=[],a=[],s=-1;return t.split(N4).forEach(function(i){var r=i.match(a6)||[];e.push.apply(e,r),a.push(s+=r.length+1)}),e.c=a,e},_n=function(t,e,a){var s="",i=(t+s).match(N4),r=e?"hsla(":"rgba(",l=0,n,o,h,p;if(!i)return t;if(i=i.map(function(u){return(u=Jn(u,e,1))&&r+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),a&&(h=$n(t),n=a.c,n.join(s)!==h.c.join(s)))for(o=t.replace(N4,"1").split(a6),p=o.length-1;l<p;l++)s+=o[l]+(~n.indexOf(l)?i.shift()||r+"0,0,0,0)":(h.length?h:i.length?i:a).shift());if(!o)for(o=t.split(N4),p=o.length-1;l<p;l++)s+=o[l]+i[l];return s+o[p]},N4=(function(){var c="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in x8)c+="|"+t+"\\b";return new RegExp(c+")","gi")})(),ed=/hsl[a]?\(/,sc=function(t){var e=t.join(" "),a;if(N4.lastIndex=0,N4.test(e))return a=ed.test(e),t[1]=_n(t[1],a),t[0]=_n(t[0],a,$n(t[1])),!0},_8,h3=(function(){var c=Date.now,t=500,e=33,a=c(),s=a,i=1e3/240,r=i,l=[],n,o,h,p,u,m,d=function z(g){var v=c()-s,x=g===!0,y,M,A,b;if((v>t||v<0)&&(a+=v-e),s+=v,A=s-a,y=A-r,(y>0||x)&&(b=++p.frame,u=A-p.time*1e3,p.time=A=A/1e3,r+=y+(y>=i?0:i-y),M=1),x||(n=o(z)),M)for(m=0;m<l.length;m++)l[m](A,u,b,g)};return p={time:0,frame:0,tick:function(){d(!0)},deltaRatio:function(g){return u/(1e3/(g||60))},wake:function(){Tn&&(!Is&&js()&&(f4=Is=window,Js=f4.document||{},y3.gsap=Z2,(f4.gsapVersions||(f4.gsapVersions=[])).push(Z2.version),Vn(ft||f4.GreenSockGlobals||!f4.gsap&&f4||{}),Yn.forEach(Kn)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,n&&p.sleep(),o=h||function(g){return setTimeout(g,r-p.time*1e3+1|0)},_8=1,d(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(n),_8=0,o=A8},lagSmoothing:function(g,v){t=g||1/0,e=Math.min(v||33,t)},fps:function(g){i=1e3/(g||240),r=p.time*1e3+i},add:function(g,v,x){var y=v?function(M,A,b,f){g(M,A,b,f),p.remove(y)}:g;return p.remove(g),l[x?"unshift":"push"](y),X6(),y},remove:function(g,v){~(v=l.indexOf(g))&&l.splice(v,1)&&m>=v&&m--},_listeners:l},p})(),X6=function(){return!_8&&h3.wake()},g0={},ad=/^[\d.\-M][\d.\-,\s]/,sd=/["']/g,cd=function(t){for(var e={},a=t.substr(1,t.length-3).split(":"),s=a[0],i=1,r=a.length,l,n,o;i<r;i++)n=a[i],l=i!==r-1?n.lastIndexOf(","):n.length,o=n.substr(0,l),e[s]=isNaN(o)?o.replace(sd,"").trim():+o,s=n.substr(l+1).trim();return e},id=function(t){var e=t.indexOf("(")+1,a=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<a?t.indexOf(")",a+1):a)},rd=function(t){var e=(t+"").split("("),a=g0[e[0]];return a&&e.length>1&&a.config?a.config.apply(null,~t.indexOf("{")?[cd(e[1])]:id(t).split(",").map(Dn)):g0._CE&&ad.test(t)?g0._CE("",t):a},ld=function(t){return function(e){return 1-t(1-e)}},t6=function(t,e){return t&&($0(t)?t:g0[t]||rd(t))||e},c6=function(t,e,a,s){a===void 0&&(a=function(n){return 1-e(1-n)}),s===void 0&&(s=function(n){return n<.5?e(n*2)/2:1-e((1-n)*2)/2});var i={easeIn:e,easeOut:a,easeInOut:s},r;return j2(t,function(l){g0[l]=y3[l]=i,g0[r=l.toLowerCase()]=a;for(var n in i)g0[r+(n==="easeIn"?".in":n==="easeOut"?".out":".inOut")]=g0[l+"."+n]=i[n]}),i},Qn=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Rs=function c(t,e,a){var s=e>=1?e:1,i=(a||(t?.3:.45))/(e<1?e:1),r=i/Bs*(Math.asin(1/s)||0),l=function(h){return h===1?1:s*Math.pow(2,-10*h)*Tp((h-r)*i)+1},n=t==="out"?l:t==="in"?function(o){return 1-l(1-o)}:Qn(l);return i=Bs/i,n.config=function(o,h){return c(t,o,h)},n},Ds=function c(t,e){e===void 0&&(e=1.70158);var a=function(r){return r?--r*r*((e+1)*r+e)+1:0},s=t==="out"?a:t==="in"?function(i){return 1-a(1-i)}:Qn(a);return s.config=function(i){return c(t,i)},s};j2("Linear,Quad,Cubic,Quart,Quint,Strong",function(c,t){var e=t<5?t+1:t;c6(c+",Power"+(e-1),t?function(a){return Math.pow(a,e)}:function(a){return a},function(a){return 1-Math.pow(1-a,e)},function(a){return a<.5?Math.pow(a*2,e)/2:1-Math.pow((1-a)*2,e)/2})});g0.Linear.easeNone=g0.none=g0.Linear.easeIn;c6("Elastic",Rs("in"),Rs("out"),Rs());(function(c,t){var e=1/t,a=2*e,s=2.5*e,i=function(l){return l<e?c*l*l:l<a?c*Math.pow(l-1.5/t,2)+.75:l<s?c*(l-=2.25/t)*l+.9375:c*Math.pow(l-2.625/t,2)+.984375};c6("Bounce",function(r){return 1-i(1-r)},i)})(7.5625,2.75);c6("Expo",function(c){return Math.pow(2,10*(c-1))*c+c*c*c*c*c*c*(1-c)});c6("Circ",function(c){return-(Hn(1-c*c)-1)});c6("Sine",function(c){return c===1?1:-Ep(c*Lp)+1});c6("Back",Ds("in"),Ds("out"),Ds());g0.SteppedEase=g0.steps=y3.SteppedEase={config:function(t,e){t===void 0&&(t=1);var a=1/t,s=t+(e?0:1),i=e?1:0,r=1-S0;return function(l){return((s*H8(0,r,l)|0)+i)*a}}};C8.ease=g0["quad.out"];j2("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(c){return Qs+=c+","+c+"Params,"});var cc=function(t,e){this.id=Hp++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:ec,this.set=e?e.getSetter:Ht},S8=(function(){function c(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,W6(this,+e.duration,1,1),this.data=e.data,U0&&(this._ctx=U0,U0.data.push(this)),_8||h3.wake()}var t=c.prototype;return t.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},t.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},t.totalDuration=function(a){return arguments.length?(this._dirty=0,W6(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(a,s){if(X6(),!arguments.length)return this._tTime;var i=this._dp;if(i&&i.smoothChildTiming&&this._ts){for(Lt(this,a),!i._dp||i.parent||Bn(i,this);i&&i.parent;)i.parent._time!==i._start+(i._ts>=0?i._tTime/i._ts:(i.totalDuration()-i._tTime)/-i._ts)&&i.totalTime(i._tTime,!0),i=i.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&z4(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===S0||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),Rn(this,a,s)),this},t.time=function(a,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+Cn(this))%(this._dur+this._rDelay)||(a?this._dur:0),s):this._time},t.totalProgress=function(a,s){return arguments.length?this.totalTime(this.totalDuration()*a,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(a,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+Cn(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(a,s){var i=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*i,s):this._repeat?q6(this._tTime,i)+1:1},t.timeScale=function(a,s){if(!arguments.length)return this._rts===-S0?0:this._rts;if(this._rts===a)return this;var i=this.parent&&this._ts?Mt(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-S0?0:this._rts;var l=this.totalDuration();return(r!==this._rts<0||i>0&&i<l)&&this.totalTime(H8(-Math.abs(this._delay),l,i),s!==!1),St(this),Np(this)},t.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{X6(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,i=this.progress()===1&&Math.abs(this._zTime)!==S0,r;if(i)for(this._tTime-=S0,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=s+S0){i=!1;break}r=r._next}this.totalTime(s,i)}return this},t.startTime=function(a){if(arguments.length){this._start=q0(a);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&z4(s,this,this._start-this._delay),this}return this._start},t.endTime=function(a){return this._start+(u3(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(a){var s=this.parent||this._dp;return s?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Mt(s.rawTime(a),this):this._tTime:this._tTime},t.revert=function(a){a===void 0&&(a=Pp);var s=L2;return L2=a,ac(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),L2=s,this},t.globalTime=function(a){for(var s=this,i=arguments.length?a:s.rawTime();s;)i=s._start+i/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(a):i},t.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,yn(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(a){if(arguments.length){var s=this._time;return this._rDelay=a,yn(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},t.seek=function(a,s){return this.totalTime(Z3(this,a),u3(s))},t.restart=function(a,s){return this.play().totalTime(a?-this._delay:0,u3(s)),this._dur||(this._zTime=-S0),this},t.play=function(a,s){return a!=null&&this.seek(a,s),this.reversed(!1).paused(!1)},t.reverse=function(a,s){return a!=null&&this.seek(a||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(a,s){return a!=null&&this.seek(a,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-S0:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-S0,this},t.isActive=function(){var a=this.parent||this._dp,s=this._start,i;return!!(!a||this._ts&&this._initted&&a.isActive()&&(i=a.rawTime(!0))>=s&&i<this.endTime(!0)-S0)},t.eventCallback=function(a,s,i){var r=this.vars;return arguments.length>1?(s?(r[a]=s,i&&(r[a+"Params"]=i),a==="onUpdate"&&(this._onUpdate=s)):delete r[a],this):r[a]},t.then=function(a){var s=this,i=s._prom;return new Promise(function(r){var l=$0(a)?a:Pn,n=function(){var h=s.then;s.then=null,i&&i(),$0(l)&&(l=l(s))&&(l.then||l===s)&&(s.then=h),r(l),s.then=h};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?n():s._prom=n})},t.kill=function(){z8(this)},c})();A3(S8.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-S0,_prom:0,_ps:!1,_rts:1});var D2=(function(c){Ln(t,c);function t(a,s){var i;return a===void 0&&(a={}),i=c.call(this,a)||this,i.labels={},i.smoothChildTiming=!!a.smoothChildTiming,i.autoRemoveChildren=!!a.autoRemoveChildren,i._sort=u3(a.sortChildren),W0&&z4(a.parent||W0,I4(i),s),a.reversed&&i.reverse(),a.paused&&i.paused(!0),a.scrollTrigger&&In(I4(i),a.scrollTrigger),i}var e=t.prototype;return e.to=function(s,i,r){return b8(0,arguments,this),this},e.from=function(s,i,r){return b8(1,arguments,this),this},e.fromTo=function(s,i,r,l){return b8(2,arguments,this),this},e.set=function(s,i,r){return i.duration=0,i.parent=this,M8(i).repeatDelay||(i.repeat=0),i.immediateRender=!!i.immediateRender,new a2(s,i,Z3(this,r),1),this},e.call=function(s,i,r){return z4(this,a2.delayedCall(0,s,i),r)},e.staggerTo=function(s,i,r,l,n,o,h){return r.duration=i,r.stagger=r.stagger||l,r.onComplete=o,r.onCompleteParams=h,r.parent=this,new a2(s,r,Z3(this,n)),this},e.staggerFrom=function(s,i,r,l,n,o,h){return r.runBackwards=1,M8(r).immediateRender=u3(r.immediateRender),this.staggerTo(s,i,r,l,n,o,h)},e.staggerFromTo=function(s,i,r,l,n,o,h,p){return l.startAt=r,M8(l).immediateRender=u3(l.immediateRender),this.staggerTo(s,i,l,n,o,h,p)},e.render=function(s,i,r){var l=this._time,n=this._dirty?this.totalDuration():this._tDur,o=this._dur,h=s<=0?0:q0(s),p=this._zTime<0!=s<0&&(this._initted||!o),u,m,d,z,g,v,x,y,M,A,b,f;if(this!==W0&&h>n&&s>=0&&(h=n),h!==this._tTime||r||p){if(l!==this._time&&o&&(h+=this._time-l,s+=this._time-l),u=h,M=this._start,y=this._ts,v=!y,p&&(o||(l=this._zTime),(s||!i)&&(this._zTime=s)),this._repeat){if(b=this._yoyo,g=o+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(g*100+s,i,r);if(u=q0(h%g),h===n?(z=this._repeat,u=o):(A=q0(h/g),z=~~A,z&&z===A&&(u=o,z--),u>o&&(u=o)),A=q6(this._tTime,g),!l&&this._tTime&&A!==z&&this._tTime-A*g-this._dur<=0&&(A=z),b&&z&1&&(u=o-u,f=1),z!==A&&!this._lock){var C=b&&A&1,H=C===(b&&z&1);if(z<A&&(C=!C),l=C?0:h%o?o:h,this._lock=1,this.render(l||(f?0:q0(z*g)),i,!o)._lock=0,this._tTime=h,!i&&this.parent&&C3(this,"onRepeat"),this.vars.repeatRefresh&&!f&&(this.invalidate()._lock=1,A=z),l&&l!==this._time||v!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(o=this._dur,n=this._tDur,H&&(this._lock=2,l=C?o:-1e-4,this.render(l,!0),this.vars.repeatRefresh&&!f&&this.invalidate()),this._lock=0,!this._ts&&!v)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=qp(this,q0(l),q0(u)),x&&(h-=u-(u=x._start))),this._tTime=h,this._time=u,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,l=0),!l&&h&&o&&!i&&!A&&(C3(this,"onStart"),this._tTime!==h))return this;if(u>=l&&s>=0)for(m=this._first;m;){if(d=m._next,(m._act||u>=m._start)&&m._ts&&x!==m){if(m.parent!==this)return this.render(s,i,r);if(m.render(m._ts>0?(u-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(u-m._start)*m._ts,i,r),u!==this._time||!this._ts&&!v){x=0,d&&(h+=this._zTime=-S0);break}}m=d}else{m=this._last;for(var L=s<0?s:u;m;){if(d=m._prev,(m._act||L<=m._end)&&m._ts&&x!==m){if(m.parent!==this)return this.render(s,i,r);if(m.render(m._ts>0?(L-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(L-m._start)*m._ts,i,r||L2&&ac(m)),u!==this._time||!this._ts&&!v){x=0,d&&(h+=this._zTime=L?-S0:S0);break}}m=d}}if(x&&!i&&(this.pause(),x.render(u>=l?0:-S0)._zTime=u>=l?1:-1,this._ts))return this._start=M,St(this),this.render(s,i,r);this._onUpdate&&!i&&C3(this,"onUpdate",!0),(h===n&&this._tTime>=this.totalDuration()||!h&&l)&&(M===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((s||!o)&&(h===n&&this._ts>0||!h&&this._ts<0)&&w5(this,1),!i&&!(s<0&&!l)&&(h||l||!n)&&(C3(this,h===n&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<n&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,i){var r=this;if(O4(i)||(i=Z3(this,i,s)),!(s instanceof S8)){if(P2(s))return s.forEach(function(l){return r.add(l,i)}),this;if(g2(s))return this.addLabel(s,i);if($0(s))s=a2.delayedCall(0,s);else return this}return this!==s?z4(this,s,i):this},e.getChildren=function(s,i,r,l){s===void 0&&(s=!0),i===void 0&&(i=!0),r===void 0&&(r=!0),l===void 0&&(l=-B3);for(var n=[],o=this._first;o;)o._start>=l&&(o instanceof a2?i&&n.push(o):(r&&n.push(o),s&&n.push.apply(n,o.getChildren(!0,i,r)))),o=o._next;return n},e.getById=function(s){for(var i=this.getChildren(1,1,1),r=i.length;r--;)if(i[r].vars.id===s)return i[r]},e.remove=function(s){return g2(s)?this.removeLabel(s):$0(s)?this.killTweensOf(s):(s.parent===this&&_t(this,s),s===this._recent&&(this._recent=this._last),Q5(this))},e.totalTime=function(s,i){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=q0(h3.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),c.prototype.totalTime.call(this,s,i),this._forcing=0,this):this._tTime},e.addLabel=function(s,i){return this.labels[s]=Z3(this,i),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,i,r){var l=a2.delayedCall(0,i||A8,r);return l.data="isPause",this._hasPause=1,z4(this,l,Z3(this,s))},e.removePause=function(s){var i=this._first;for(s=Z3(this,s);i;)i._start===s&&i.data==="isPause"&&w5(i),i=i._next},e.killTweensOf=function(s,i,r){for(var l=this.getTweensOf(s,r),n=l.length;n--;)x5!==l[n]&&l[n].kill(s,i);return this},e.getTweensOf=function(s,i){for(var r=[],l=I3(s),n=this._first,o=O4(i),h;n;)n instanceof a2?Zp(n._targets,l)&&(o?(!x5||n._initted&&n._ts)&&n.globalTime(0)<=i&&n.globalTime(n.totalDuration())>i:!i||n.isActive())&&r.push(n):(h=n.getTweensOf(l,i)).length&&r.push.apply(r,h),n=n._next;return r},e.tweenTo=function(s,i){i=i||{};var r=this,l=Z3(r,s),n=i,o=n.startAt,h=n.onStart,p=n.onStartParams,u=n.immediateRender,m,d=a2.to(r,A3({ease:i.ease||"none",lazy:!1,immediateRender:!1,time:l,overwrite:"auto",duration:i.duration||Math.abs((l-(o&&"time"in o?o.time:r._time))/r.timeScale())||S0,onStart:function(){if(r.pause(),!m){var g=i.duration||Math.abs((l-(o&&"time"in o?o.time:r._time))/r.timeScale());d._dur!==g&&W6(d,g,0,1).render(d._time,!0,!0),m=1}h&&h.apply(d,p||[])}},i));return u?d.render(0):d},e.tweenFromTo=function(s,i,r){return this.tweenTo(i,A3({startAt:{time:Z3(this,s)}},r))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),An(this,Z3(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),An(this,Z3(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+S0)},e.shiftChildren=function(s,i,r){r===void 0&&(r=0);var l=this._first,n=this.labels,o;for(s=q0(s);l;)l._start>=r&&(l._start+=s,l._end+=s),l=l._next;if(i)for(o in n)n[o]>=r&&(n[o]+=s);return Q5(this)},e.invalidate=function(s){var i=this._first;for(this._lock=0;i;)i.invalidate(s),i=i._next;return c.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var i=this._first,r;i;)r=i._next,this.remove(i),i=r;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Q5(this)},e.totalDuration=function(s){var i=0,r=this,l=r._last,n=B3,o,h,p;if(arguments.length)return r.timeScale((r._repeat<0?r.duration():r.totalDuration())/(r.reversed()?-s:s));if(r._dirty){for(p=r.parent;l;)o=l._prev,l._dirty&&l.totalDuration(),h=l._start,h>n&&r._sort&&l._ts&&!r._lock?(r._lock=1,z4(r,l,h-l._delay,1)._lock=0):n=h,h<0&&l._ts&&(i-=h,(!p&&!r._dp||p&&p.smoothChildTiming)&&(r._start+=q0(h/r._ts),r._time-=h,r._tTime-=h),r.shiftChildren(-h,!1,-1/0),n=0),l._end>i&&l._ts&&(i=l._end),l=o;W6(r,r===W0&&r._time>i?r._time:i,1,1),r._dirty=0}return r._tDur},t.updateRoot=function(s){if(W0._ts&&(Rn(W0,Mt(s,W0)),Fn=h3.frame),h3.frame>=bn){bn+=m3.autoSleep||120;var i=W0._first;if((!i||!i._ts)&&m3.autoSleep&&h3._listeners.length<2){for(;i&&!i._ts;)i=i._next;i||h3.sleep()}}},t})(S8);A3(D2.prototype,{_lock:0,_hasPause:0,_forcing:0});var nd=function(t,e,a,s,i,r,l){var n=new Y2(this._pt,t,e,0,1,oc,null,i),o=0,h=0,p,u,m,d,z,g,v,x;for(n.b=a,n.e=s,a+="",s+="",(v=~s.indexOf("random("))&&(s=j6(s)),r&&(x=[a,s],r(x,t,e),a=x[0],s=x[1]),u=a.match(Vs)||[];p=Vs.exec(s);)d=p[0],z=s.substring(o,p.index),m?m=(m+1)%5:z.substr(-5)==="rgba("&&(m=1),d!==u[h++]&&(g=parseFloat(u[h-1])||0,n._pt={_next:n._pt,p:z||h===1?z:",",s:g,c:d.charAt(1)==="="?s6(g,d)-g:parseFloat(d)-g,m:m&&m<4?Math.round:0},o=Vs.lastIndex);return n.c=o<s.length?s.substring(o,s.length):"",n.fp=l,(Ks.test(s)||v)&&(n.e=0),this._pt=n,n},ic=function(t,e,a,s,i,r,l,n,o,h){$0(s)&&(s=s(i||0,t,r));var p=t[e],u=a!=="get"?a:$0(p)?o?t[e.indexOf("set")||!$0(t["get"+e.substr(3)])?e:"get"+e.substr(3)](o):t[e]():p,m=$0(p)?o?pd:eo:nc,d;if(g2(s)&&(~s.indexOf("random(")&&(s=j6(s)),s.charAt(1)==="="&&(d=s6(u,s)+(H2(u)||0),(d||d===0)&&(s=d))),!h||u!==s||Ws)return!isNaN(u*s)&&s!==""?(d=new Y2(this._pt,t,e,+u||0,s-(u||0),typeof p=="boolean"?gd:ao,0,m),o&&(d.fp=o),l&&d.modifier(l,this,t),this._pt=d):(!p&&!(e in t)&&At(e,s),nd.call(this,t,e,u,s,m,n||m3.stringFilter,o))},od=function(t,e,a,s,i){if($0(t)&&(t=w8(t,i,e,a,s)),!x4(t)||t.style&&t.nodeType||P2(t)||En(t))return g2(t)?w8(t,i,e,a,s):t;var r={},l;for(l in t)r[l]=w8(t[l],i,e,a,s);return r},rc=function(t,e,a,s,i,r){var l,n,o,h;if(o3[t]&&(l=new o3[t]).init(i,l.rawVars?e[t]:od(e[t],s,i,r,a),a,s,r)!==!1&&(a._pt=n=new Y2(a._pt,i,t,0,1,l.render,l,0,l.priority),a!==U6))for(o=a._ptLookup[a._targets.indexOf(i)],h=l._props.length;h--;)o[l._props[h]]=n;return l},x5,Ws,lc=function c(t,e,a){var s=t.vars,i=s.ease,r=s.startAt,l=s.immediateRender,n=s.lazy,o=s.onUpdate,h=s.runBackwards,p=s.yoyoEase,u=s.keyframes,m=s.autoRevert,d=t._dur,z=t._startAt,g=t._targets,v=t.parent,x=v&&v.data==="nested"?v.vars.targets:g,y=t._overwrite==="auto"&&!Xs,M=t.timeline,A=s.easeReverse||p,b,f,C,H,L,F,k,V,D,O,W,B,K;if(M&&(!u||!i)&&(i="none"),t._ease=t6(i,C8.ease),t._rEase=A&&(t6(A)||t._ease),t._from=!M&&!!s.runBackwards,t._from&&(t.ratio=1),!M||u&&!s.stagger){if(V=g[0]?b5(g[0]).harness:0,B=V&&s[V.prop],b=xt(s,$s),z&&(z._zTime<0&&z.progress(1),e<0&&h&&l&&!m?z.render(-1,!0):z.revert(h&&d?dt:Dp),z._lazy=0),r){if(w5(t._startAt=a2.set(g,A3({data:"isStart",overwrite:!1,parent:v,immediateRender:!0,lazy:!z&&u3(n),startAt:null,delay:0,onUpdate:o&&function(){return C3(t,"onUpdate")},stagger:0},r))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L2||!l&&!m)&&t._startAt.revert(dt),l&&d&&e<=0&&a<=0){e&&(t._zTime=e);return}}else if(h&&d&&!z){if(e&&(l=!1),C=A3({overwrite:!1,data:"isFromStart",lazy:l&&!z&&u3(n),immediateRender:l,stagger:0,parent:v},b),B&&(C[V.prop]=B),w5(t._startAt=a2.set(g,C)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L2?t._startAt.revert(dt):t._startAt.render(-1,!0)),t._zTime=e,!l)c(t._startAt,S0,S0);else if(!e)return}for(t._pt=t._ptCache=0,n=d&&u3(n)||n&&!d,f=0;f<g.length;f++){if(L=g[f],k=L._gsap||tc(g)[f]._gsap,t._ptLookup[f]=O={},Ns[k.id]&&M5.length&&zt(),W=x===g?f:x.indexOf(L),V&&(D=new V).init(L,B||b,t,W,x)!==!1&&(t._pt=H=new Y2(t._pt,L,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(G){O[G]=H}),D.priority&&(F=1)),!V||B)for(C in b)o3[C]&&(D=rc(C,b,t,W,L,x))?D.priority&&(F=1):O[C]=H=ic.call(t,L,C,"get",b[C],W,x,0,s.stringFilter);t._op&&t._op[f]&&t.kill(L,t._op[f]),y&&t._pt&&(x5=t,W0.killTweensOf(L,O,t.globalTime(e)),K=!t.parent,x5=0),t._pt&&n&&(Ns[k.id]=1)}F&&uc(t),t._onInit&&t._onInit(t)}t._onUpdate=o,t._initted=(!t._op||t._pt)&&!K,u&&e<=0&&M.render(B3,!0,!0)},hd=function(t,e,a,s,i,r,l,n){var o=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,p,u,m;if(!o)for(o=t._ptCache[e]=[],u=t._ptLookup,m=t._targets.length;m--;){if(h=u[m][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Ws=1,t.vars[e]="+=0",lc(t,l),Ws=0,n?y8(e+" not eligible for reset. Try splitting into individual properties"):1;o.push(h)}for(m=o.length;m--;)p=o[m],h=p._pt||p,h.s=(s||s===0)&&!i?s:h.s+(s||0)+r*h.c,h.c=a-h.s,p.e&&(p.e=Q0(a)+H2(p.e)),p.b&&(p.b=h.s+H2(p.b))},ud=function(t,e){var a=t[0]?b5(t[0]).harness:0,s=a&&a.aliases,i,r,l,n;if(!s)return e;i=G6({},e);for(r in s)if(r in i)for(n=s[r].split(","),l=n.length;l--;)i[n[l]]=i[r];return i},md=function(t,e,a,s){var i=e.ease||s||"power1.inOut",r,l;if(P2(e))l=a[t]||(a[t]=[]),e.forEach(function(n,o){return l.push({t:o/(e.length-1)*100,v:n,e:i})});else for(r in e)l=a[r]||(a[r]=[]),r==="ease"||l.push({t:parseFloat(t),v:e[r],e:i})},w8=function(t,e,a,s,i){return $0(t)?t.call(e,a,s,i):g2(t)&&~t.indexOf("random(")?j6(t):t},wt=Qs+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",to={};j2(wt+",id,stagger,delay,duration,paused,scrollTrigger",function(c){return to[c]=1});wt=wt.split(",");var a2=(function(c){Ln(t,c);function t(a,s,i,r){var l;typeof s=="number"&&(i.duration=s,s=i,i=null),l=c.call(this,r?s:M8(s))||this;var n=l.vars,o=n.duration,h=n.delay,p=n.immediateRender,u=n.stagger,m=n.overwrite,d=n.keyframes,z=n.defaults,g=n.scrollTrigger,v=s.parent||W0,x=(P2(a)||En(a)?O4(a[0]):"length"in s)?[a]:I3(a),y,M,A,b,f,C,H,L;if(l._targets=x.length?tc(x):y8("GSAP target "+a+" not found. https://gsap.com",!m3.nullTargetWarn)||[],l._ptLookup=[],l._overwrite=m,d||u||pt(o)||pt(h)){s=l.vars;var F=s.easeReverse||s.yoyoEase;if(y=l.timeline=new D2({data:"nested",defaults:z||{},targets:v&&v.data==="nested"?v.vars.targets:x}),y.kill(),y.parent=y._dp=I4(l),y._start=0,u||pt(o)||pt(h)){if(b=x.length,H=u&&Gn(u),x4(u))for(f in u)~wt.indexOf(f)&&(L||(L={}),L[f]=u[f]);for(M=0;M<b;M++)A=xt(s,to),A.stagger=0,F&&(A.easeReverse=F),L&&G6(A,L),C=x[M],A.duration=+w8(o,I4(l),M,C,x),A.delay=(+w8(h,I4(l),M,C,x)||0)-l._delay,!u&&b===1&&A.delay&&(l._delay=h=A.delay,l._start+=h,A.delay=0),y.to(C,A,H?H(M,C,x):0),y._ease=g0.none;y.duration()?o=h=0:l.timeline=0}else if(d){M8(A3(y.vars.defaults,{ease:"none"})),y._ease=t6(d.ease||s.ease||"none");var k=0,V,D,O;if(P2(d))d.forEach(function(W){return y.to(x,W,">")}),y.duration();else{A={};for(f in d)f==="ease"||f==="easeEach"||md(f,d[f],A,d.easeEach);for(f in A)for(V=A[f].sort(function(W,B){return W.t-B.t}),k=0,M=0;M<V.length;M++)D=V[M],O={ease:D.e,duration:(D.t-(M?V[M-1].t:0))/100*o},O[f]=D.v,y.to(x,O,k),k+=O.duration;y.duration()<o&&y.to({},{duration:o-y.duration()})}}o||l.duration(o=y.duration())}else l.timeline=0;return m===!0&&!Xs&&(x5=I4(l),W0.killTweensOf(x),x5=0),z4(v,I4(l),i),s.reversed&&l.reverse(),s.paused&&l.paused(!0),(p||!o&&!d&&l._start===q0(v._time)&&u3(p)&&Op(I4(l))&&v.data!=="nested")&&(l._tTime=-S0,l.render(Math.max(0,-h)||0)),g&&In(I4(l),g),l}var e=t.prototype;return e.render=function(s,i,r){var l=this._time,n=this._tDur,o=this._dur,h=s<0,p=s>n-S0&&!h?n:s<S0?0:s,u,m,d,z,g,v,x,y;if(!o)Gp(this,s,i,r);else if(p!==this._tTime||!s||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=p,y=this.timeline,this._repeat){if(z=o+this._rDelay,this._repeat<-1&&h)return this.totalTime(z*100+s,i,r);if(u=q0(p%z),p===n?(d=this._repeat,u=o):(g=q0(p/z),d=~~g,d&&d===g?(u=o,d--):u>o&&(u=o)),v=this._yoyo&&d&1,v&&(u=o-u),g=q6(this._tTime,z),u===l&&!r&&this._initted&&d===g)return this._tTime=p,this;d!==g&&this.vars.repeatRefresh&&!v&&!this._lock&&u!==z&&this._initted&&(this._lock=r=1,this.render(q0(z*d),!0).invalidate()._lock=0)}if(!this._initted){if(Nn(this,h?s:u,r,i,p))return this._tTime=0,this;if(l!==this._time&&!(r&&this.vars.repeatRefresh&&d!==g))return this;if(o!==this._dur)return this.render(s,i,r)}if(this._rEase){var M=u<l;if(M!==this._inv){var A=M?l:o-l;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=l,this._invRecip=A?(M?-1:1)/A:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(u/o);if(this._from&&(this.ratio=x=1-x),this._tTime=p,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!l&&p&&!i&&!g&&(C3(this,"onStart"),this._tTime!==p))return this;for(m=this._pt;m;)m.r(x,m.d),m=m._next;y&&y.render(s<0?s:y._dur*y._ease(u/this._dur),i,r)||this._startAt&&(this._zTime=s),this._onUpdate&&!i&&(h&&Os(this,s,i,r),C3(this,"onUpdate")),this._repeat&&d!==g&&this.vars.onRepeat&&!i&&this.parent&&C3(this,"onRepeat"),(p===this._tDur||!p)&&this._tTime===p&&(h&&!this._onUpdate&&Os(this,s,!0,!0),(s||!o)&&(p===this._tDur&&this._ts>0||!p&&this._ts<0)&&w5(this,1),!i&&!(h&&!l)&&(p||l||v)&&(C3(this,p===n?"onComplete":"onReverseComplete",!0),this._prom&&!(p<n&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),c.prototype.invalidate.call(this,s)},e.resetTo=function(s,i,r,l,n){_8||h3.wake(),this._ts||this.play();var o=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||lc(this,o),h=this._ease(o/this._dur),hd(this,s,i,r,l,h,o,n)?this.resetTo(s,i,r,l,1):(Lt(this,0),this.parent||Zn(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,i){if(i===void 0&&(i="all"),!s&&(!i||i==="all"))return this._lazy=this._pt=0,this.parent?z8(this):this.scrollTrigger&&this.scrollTrigger.kill(!!L2),this;if(this.timeline){var r=this.timeline.totalDuration();return this.timeline.killTweensOf(s,i,x5&&x5.vars.overwrite!==!0)._first||z8(this),this.parent&&r!==this.timeline.totalDuration()&&W6(this,this._dur*this.timeline._tDur/r,0,1),this}var l=this._targets,n=s?I3(s):l,o=this._ptLookup,h=this._pt,p,u,m,d,z,g,v;if((!i||i==="all")&&Ip(l,n))return i==="all"&&(this._pt=0),z8(this);for(p=this._op=this._op||[],i!=="all"&&(g2(i)&&(z={},j2(i,function(x){return z[x]=1}),i=z),i=ud(l,i)),v=l.length;v--;)if(~n.indexOf(l[v])){u=o[v],i==="all"?(p[v]=i,d=u,m={}):(m=p[v]=p[v]||{},d=i);for(z in d)g=u&&u[z],g&&((!("kill"in g.d)||g.d.kill(z)===!0)&&_t(this,g,"_pt"),delete u[z]),m!=="all"&&(m[z]=1)}return this._initted&&!this._pt&&h&&z8(this),this},t.to=function(s,i){return new t(s,i,arguments[2])},t.from=function(s,i){return b8(1,arguments)},t.delayedCall=function(s,i,r,l){return new t(i,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:i,onReverseComplete:i,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:l})},t.fromTo=function(s,i,r){return b8(2,arguments)},t.set=function(s,i){return i.duration=0,i.repeatDelay||(i.repeat=0),new t(s,i)},t.killTweensOf=function(s,i,r){return W0.killTweensOf(s,i,r)},t})(S8);A3(a2.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});j2("staggerTo,staggerFrom,staggerFromTo",function(c){a2[c]=function(){var t=new D2,e=Us.call(arguments,0);return e.splice(c==="staggerFromTo"?5:4,0,0),t[c].apply(t,e)}});var nc=function(t,e,a){return t[e]=a},eo=function(t,e,a){return t[e](a)},pd=function(t,e,a,s){return t[e](s.fp,a)},dd=function(t,e,a){return t.setAttribute(e,a)},Ht=function(t,e){return $0(t[e])?eo:yt(t[e])&&t.setAttribute?dd:nc},ao=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},gd=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},oc=function(t,e){var a=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;a;)s=a.p+(a.m?a.m(a.s+a.c*t):Math.round((a.s+a.c*t)*1e4)/1e4)+s,a=a._next;s+=e.c}e.set(e.t,e.p,s,e)},hc=function(t,e){for(var a=e._pt;a;)a.r(t,a.d),a=a._next},vd=function(t,e,a,s){for(var i=this._pt,r;i;)r=i._next,i.p===s&&i.modifier(t,e,a),i=r},fd=function(t){for(var e=this._pt,a,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?_t(this,e,"_pt"):e.dep||(a=1),e=s;return!a},zd=function(t,e,a,s){s.mSet(t,e,s.m.call(s.tween,a,s.mt),s)},uc=function(t){for(var e=t._pt,a,s,i,r;e;){for(a=e._next,s=i;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:r)?e._prev._next=e:i=e,(e._next=s)?s._prev=e:r=e,e=a}t._pt=i},Y2=(function(){function c(e,a,s,i,r,l,n,o,h){this.t=a,this.s=i,this.c=r,this.p=s,this.r=l||ao,this.d=n||this,this.set=o||nc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=c.prototype;return t.modifier=function(a,s,i){this.mSet=this.mSet||this.set,this.set=zd,this.m=a,this.mt=i,this.tween=s},c})();j2(Qs+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(c){return $s[c]=1});y3.TweenMax=y3.TweenLite=a2;y3.TimelineLite=y3.TimelineMax=D2;W0=new D2({sortChildren:!1,defaults:C8,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});m3.stringFilter=sc;var e6=[],vt={},xd=[],Sn=0,Md=0,Ps=function(t){return(vt[t]||xd).map(function(e){return e()})},L8=function(){var t=Date.now(),e=[];t-Sn>2&&(Ps("matchMediaInit"),e6.forEach(function(a){var s=a.queries,i=a.conditions,r,l,n,o;for(l in s)r=f4.matchMedia(s[l]).matches,r&&(n=1),r!==i[l]&&(i[l]=r,o=1);o&&(a.revert(),n&&e.push(a))}),Ps("matchMediaRevert"),e.forEach(function(a){return a.onMatch(a,function(s){return a.add(null,s)})}),Sn=t,Ps("matchMedia"))},so=(function(){function c(e,a){this.selector=a&&Gs(a),this.data=[],this._r=[],this.isReverted=!1,this.id=Md++,e&&this.add(e)}var t=c.prototype;return t.add=function(a,s,i){$0(a)&&(i=s,s=a,a=$0);var r=this,l=function(){var o=U0,h=r.selector,p;return o&&o!==r&&o.data.push(r),i&&(r.selector=Gs(i)),U0=r,p=s.apply(r,arguments),$0(p)&&r._r.push(p),U0=o,r.selector=h,r.isReverted=!1,p};return r.last=l,a===$0?l(r,function(n){return r.add(null,n)}):a?r[a]=l:l},t.ignore=function(a){var s=U0;U0=null,a(this),U0=s},t.getTweens=function(){var a=[];return this.data.forEach(function(s){return s instanceof c?a.push.apply(a,s.getTweens()):s instanceof a2&&!(s.parent&&s.parent.data==="nested")&&a.push(s)}),a},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(a,s){var i=this;if(a?(function(){for(var l=i.getTweens(),n=i.data.length,o;n--;)o=i.data[n],o.data==="isFlip"&&(o.revert(),o.getChildren(!0,!0,!1).forEach(function(h){return l.splice(l.indexOf(h),1)}));for(l.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,p){return p.g-h.g||-1/0}).forEach(function(h){return h.t.revert(a)}),n=i.data.length;n--;)o=i.data[n],o instanceof D2?o.data!=="nested"&&(o.scrollTrigger&&o.scrollTrigger.revert(),o.kill()):!(o instanceof a2)&&o.revert&&o.revert(a);i._r.forEach(function(h){return h(a,i)}),i.isReverted=!0})():this.data.forEach(function(l){return l.kill&&l.kill()}),this.clear(),s){for(var r=e6.length;r--;)e6[r].id===this.id&&e6.splice(r,1);this._mqs&&this._mqs.forEach(function(l){return l.removeListener?l.removeListener(L8):l.removeEventListener("change",L8)}),this._mqs=null}},t.revert=function(a){this.kill(a||{})},c})(),bd=(function(){function c(e){this.contexts=[],this.scope=e,U0&&U0.data.push(this)}var t=c.prototype;return t.add=function(a,s,i){x4(a)||(a={matches:a});var r=new so(0,i||this.scope),l=r.conditions={},n,o,h;U0&&!r.selector&&(r.selector=U0.selector),this.contexts.push(r),s=r.add("onMatch",s),r.queries=a;for(o in a)o==="all"?h=1:(n=f4.matchMedia(a[o]),n&&(e6.indexOf(r)<0&&e6.push(r),(l[o]=n.matches)&&(h=1),n.addListener?n.addListener(L8):n.addEventListener("change",L8),(r._mqs||(r._mqs=[])).push(n)));return h&&s(r,function(p){return r.add(null,p)}),this},t.revert=function(a){this.kill(a||{})},t.kill=function(a){this.contexts.forEach(function(s){return s.kill(a,!0)})},c})(),Ct={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),a=0;a<t;a++)e[a]=arguments[a];e.forEach(function(s){return Kn(s)})},timeline:function(t){return new D2(t)},getTweensOf:function(t,e){return W0.getTweensOf(t,e)},getProperty:function(t,e,a,s){g2(t)&&(t=I3(t)[0]);var i=b5(t||{}).get,r=a?Pn:Dn;return a==="native"&&(a=""),t&&(e?r((o3[e]&&o3[e].get||i)(t,e,a,s)):function(l,n,o){return r((o3[l]&&o3[l].get||i)(t,l,n,o))})},quickSetter:function(t,e,a){if(t=I3(t),t.length>1){var s=t.map(function(h){return Z2.quickSetter(h,e,a)}),i=s.length;return function(h){for(var p=i;p--;)s[p](h)}}t=t[0]||{};var r=o3[e],l=b5(t),n=l.harness&&(l.harness.aliases||{})[e]||e,o=r?function(h){var p=new r;U6._pt=0,p.init(t,a?h+a:h,U6,0,[t]),p.render(1,p),U6._pt&&hc(1,U6)}:l.set(t,n);return r?o:function(h){return o(t,n,a?h+a:h,l,1)}},quickTo:function(t,e,a){var s,i=Z2.to(t,A3((s={},s[e]="+=0.1",s.paused=!0,s.stagger=0,s),a||{})),r=function(n,o,h){return i.resetTo(e,n,o,h)};return r.tween=i,r},isTweening:function(t){return W0.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=t6(t.ease,C8.ease)),wn(C8,t||{})},config:function(t){return wn(m3,t||{})},registerEffect:function(t){var e=t.name,a=t.effect,s=t.plugins,i=t.defaults,r=t.extendTimeline;(s||"").split(",").forEach(function(l){return l&&!o3[l]&&!y3[l]&&y8(e+" effect requires "+l+" plugin.")}),ks[e]=function(l,n,o){return a(I3(l),A3(n||{},i),o)},r&&(D2.prototype[e]=function(l,n,o){return this.add(ks[e](l,x4(n)?n:(o=n)&&{},this),o)})},registerEase:function(t,e){g0[t]=t6(e)},parseEase:function(t,e){return arguments.length?t6(t,e):g0},getById:function(t){return W0.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var a=new D2(t),s,i;for(a.smoothChildTiming=u3(t.smoothChildTiming),W0.remove(a),a._dp=0,a._time=a._tTime=W0._time,s=W0._first;s;)i=s._next,(e||!(!s._dur&&s instanceof a2&&s.vars.onComplete===s._targets[0]))&&z4(a,s,s._start-s._delay),s=i;return z4(W0,a,0),a},context:function(t,e){return t?new so(t,e):U0},matchMedia:function(t){return new bd(t)},matchMediaRefresh:function(){return e6.forEach(function(t){var e=t.conditions,a,s;for(s in e)e[s]&&(e[s]=!1,a=1);a&&t.revert()})||L8()},addEventListener:function(t,e){var a=vt[t]||(vt[t]=[]);~a.indexOf(e)||a.push(e)},removeEventListener:function(t,e){var a=vt[t],s=a&&a.indexOf(e);s>=0&&a.splice(s,1)},utils:{wrap:$p,wrapYoyo:Qp,distribute:Gn,random:Wn,snap:qn,normalize:Jp,getUnit:H2,clamp:Xp,splitColor:Jn,toArray:I3,selector:Gs,mapRange:jn,pipe:Yp,unitize:Kp,interpolate:td,shuffle:Un},install:Vn,effects:ks,ticker:h3,updateRoot:D2.updateRoot,plugins:o3,globalTimeline:W0,core:{PropTween:Y2,globals:kn,Tween:a2,Timeline:D2,Animation:S8,getCache:b5,_removeLinkedListItem:_t,reverting:function(){return L2},context:function(t){return t&&U0&&(U0.data.push(t),t._ctx=U0),U0},suppressOverwrites:function(t){return Xs=t}}};j2("to,from,fromTo,delayedCall,set,killTweensOf",function(c){return Ct[c]=a2[c]});h3.add(D2.updateRoot);U6=Ct.to({},{duration:0});var wd=function(t,e){for(var a=t._pt;a&&a.p!==e&&a.op!==e&&a.fp!==e;)a=a._next;return a},Cd=function(t,e){var a=t._targets,s,i,r;for(s in e)for(i=a.length;i--;)r=t._ptLookup[i][s],r&&(r=r.d)&&(r._pt&&(r=wd(r,s)),r&&r.modifier&&r.modifier(e[s],t,a[i],s))},Zs=function(t,e){return{name:t,headless:1,rawVars:1,init:function(s,i,r){r._onInit=function(l){var n,o;if(g2(i)&&(n={},j2(i,function(h){return n[h]=1}),i=n),e){n={};for(o in i)n[o]=e(i[o]);i=n}Cd(l,i)}}}},Z2=Ct.registerPlugin({name:"attr",init:function(t,e,a,s,i){var r,l,n;this.tween=a;for(r in e)n=t.getAttribute(r)||"",l=this.add(t,"setAttribute",(n||0)+"",e[r],s,i,0,0,r),l.op=r,l.b=n,this._props.push(r)},render:function(t,e){for(var a=e._pt;a;)L2?a.set(a.t,a.p,a.b,a):a.r(t,a.d),a=a._next}},{name:"endArray",headless:1,init:function(t,e){for(var a=e.length;a--;)this.add(t,a,t[a]||0,e[a],0,0,0,0,0,1)}},Zs("roundProps",qs),Zs("modifiers"),Zs("snap",qn))||Ct;a2.version=D2.version=Z2.version="3.15.1";Tn=1;js()&&X6();var yd=g0.Power0,Ad=g0.Power1,_d=g0.Power2,Sd=g0.Power3,Ld=g0.Power4,Hd=g0.Linear,Ed=g0.Quad,Td=g0.Cubic,Vd=g0.Quart,kd=g0.Quint,Fd=g0.Strong,Rd=g0.Elastic,Dd=g0.Back,Pd=g0.SteppedEase,Zd=g0.Bounce,Bd=g0.Sine,Id=g0.Expo,Nd=g0.Circ;var co,y5,K6,fc,n6,Od,io,zc,Ud=function(){return typeof window<"u"},G4={},l6=180/Math.PI,J6=Math.PI/180,Y6=Math.atan2,ro=1e8,xc=/([A-Z])/g,Gd=/(left|right|width|margin|padding|x)/i,qd=/[\s,\(]\S/,M4={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},pc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Wd=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Xd=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},jd=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Yd=function(t,e){var a=e.s+e.c*t;e.set(e.t,e.p,~~(a+(a<0?-.5:.5))+e.u,e)},go=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},vo=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Kd=function(t,e,a){return t.style[e]=a},Jd=function(t,e,a){return t.style.setProperty(e,a)},$d=function(t,e,a){return t._gsap[e]=a},Qd=function(t,e,a){return t._gsap.scaleX=t._gsap.scaleY=a},tg=function(t,e,a,s,i){var r=t._gsap;r.scaleX=r.scaleY=a,r.renderTransform(i,r)},eg=function(t,e,a,s,i){var r=t._gsap;r[e]=a,r.renderTransform(i,r)},X0="transform",p3=X0+"Origin",ag=function c(t,e){var a=this,s=this.target,i=s.style,r=s._gsap;if(t in G4&&i){if(this.tfm=this.tfm||{},t!=="transform")t=M4[t]||t,~t.indexOf(",")?t.split(",").forEach(function(l){return a.tfm[l]=U4(s,l)}):this.tfm[t]=r.x?r[t]:U4(s,t),t===p3&&(this.tfm.zOrigin=r.zOrigin);else return M4.transform.split(",").forEach(function(l){return c.call(a,l,e)});if(this.props.indexOf(X0)>=0)return;r.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(p3,e,"")),t=X0}(i||e)&&this.props.push(t,e,i[t])},fo=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},sg=function(){var t=this.props,e=this.target,a=e.style,s=e._gsap,i,r;for(i=0;i<t.length;i+=3)t[i+1]?t[i+1]===2?e[t[i]](t[i+2]):e[t[i]]=t[i+2]:t[i+2]?a[t[i]]=t[i+2]:a.removeProperty(t[i].substr(0,2)==="--"?t[i]:t[i].replace(xc,"-$1").toLowerCase());if(this.tfm){for(r in this.tfm)s[r]=this.tfm[r];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),i=zc(),(!i||!i.isStart)&&!a[X0]&&(fo(a),s.zOrigin&&a[p3]&&(a[p3]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},zo=function(t,e){var a={target:t,props:[],revert:sg,save:ag};return t._gsap||Z2.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(s){return a.save(s)}),a},xo,dc=function(t,e){var a=y5.createElementNS?y5.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):y5.createElement(t);return a&&a.style?a:y5.createElement(t)},_3=function c(t,e,a){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(xc,"-$1").toLowerCase())||s.getPropertyValue(e)||!a&&c(t,$6(e)||e,1)||""},lo="O,Moz,ms,Ms,Webkit".split(","),$6=function(t,e,a){var s=e||n6,i=s.style,r=5;if(t in i&&!a)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);r--&&!(lo[r]+t in i););return r<0?null:(r===3?"ms":r>=0?lo[r]:"")+t},gc=function(){Ud()&&window.document&&(co=window,y5=co.document,K6=y5.documentElement,n6=dc("div")||{style:{}},Od=dc("div"),X0=$6(X0),p3=X0+"Origin",n6.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",xo=!!$6("perspective"),zc=Z2.core.reverting,fc=1)},no=function(t){var e=t.ownerSVGElement,a=dc("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),i;s.style.display="block",a.appendChild(s),K6.appendChild(a);try{i=s.getBBox()}catch{}return a.removeChild(s),K6.removeChild(a),i},oo=function(t,e){for(var a=e.length;a--;)if(t.hasAttribute(e[a]))return t.getAttribute(e[a])},Mo=function(t){var e,a;try{e=t.getBBox()}catch{e=no(t),a=1}return e&&(e.width||e.height)||a||(e=no(t)),e&&!e.width&&!e.x&&!e.y?{x:+oo(t,["x","cx","x1"])||0,y:+oo(t,["y","cy","y1"])||0,width:0,height:0}:e},bo=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Mo(t))},_5=function(t,e){if(e){var a=t.style,s;e in G4&&e!==p3&&(e=X0),a.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),a.removeProperty(s==="--"?e:e.replace(xc,"-$1").toLowerCase())):a.removeAttribute(e)}},A5=function(t,e,a,s,i,r){var l=new Y2(t._pt,e,a,0,1,r?vo:go);return t._pt=l,l.b=s,l.e=i,t._props.push(a),l},ho={deg:1,rad:1,turn:1},cg={grid:1,flex:1},S5=function c(t,e,a,s){var i=parseFloat(a)||0,r=(a+"").trim().substr((i+"").length)||"px",l=n6.style,n=Gd.test(e),o=t.tagName.toLowerCase()==="svg",h=(o?"client":"offset")+(n?"Width":"Height"),p=100,u=s==="px",m=s==="%",d,z,g,v;if(s===r||!i||ho[s]||ho[r])return i;if(r!=="px"&&!u&&(i=c(t,e,a,"px")),v=t.getCTM&&bo(t),(m||r==="%")&&(G4[e]||~e.indexOf("adius")))return d=v?t.getBBox()[n?"width":"height"]:t[h],Q0(m?i/d*p:i/100*d);if(l[n?"width":"height"]=p+(u?r:s),z=s!=="rem"&&~e.indexOf("adius")||s==="em"&&t.appendChild&&!o?t:t.parentNode,v&&(z=(t.ownerSVGElement||{}).parentNode),(!z||z===y5||!z.appendChild)&&(z=y5.body),g=z._gsap,g&&m&&g.width&&n&&g.time===h3.time&&!g.uncache)return Q0(i/g.width*p);if(m&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=p+s,d=t[h],x?t.style[e]=x:_5(t,e)}else(m||r==="%")&&!cg[_3(z,"display")]&&(l.position=_3(t,"position")),z===t&&(l.position="static"),z.appendChild(n6),d=n6[h],z.removeChild(n6),l.position="absolute";return n&&m&&(g=b5(z),g.time=h3.time,g.width=z[h]),Q0(u?d*i/p:d&&i?p/d*i:0)},U4=function(t,e,a,s){var i;return fc||gc(),e in M4&&e!=="transform"&&(e=M4[e],~e.indexOf(",")&&(e=e.split(",")[0])),G4[e]&&e!=="transform"?(i=V8(t,s),i=e!=="transformOrigin"?i[e]:i.svg?i.origin:Tt(_3(t,p3))+" "+i.zOrigin+"px"):(i=t.style[e],(!i||i==="auto"||s||~(i+"").indexOf("calc("))&&(i=Et[e]&&Et[e](t,e,a)||_3(t,e)||ec(t,e)||(e==="opacity"?1:0))),a&&!~(i+"").trim().indexOf(" ")?S5(t,e,i,a)+a:i},ig=function(t,e,a,s){if(!a||a==="none"){var i=$6(e,t,1),r=i&&_3(t,i,1);r&&r!==a?(e=i,a=r):e==="borderColor"&&(a=_3(t,"borderTopColor"))}var l=new Y2(this._pt,t.style,e,0,1,oc),n=0,o=0,h,p,u,m,d,z,g,v,x,y,M,A;if(l.b=a,l.e=s,a+="",s+="",s.substring(0,6)==="var(--"&&(s=_3(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(z=t.style[e],t.style[e]=s,s=_3(t,e)||s,z?t.style[e]=z:_5(t,e)),h=[a,s],sc(h),a=h[0],s=h[1],u=a.match(a6)||[],A=s.match(a6)||[],A.length){for(;p=a6.exec(s);)g=p[0],x=s.substring(n,p.index),d?d=(d+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(d=1),g!==(z=u[o++]||"")&&(m=parseFloat(z)||0,M=z.substr((m+"").length),g.charAt(1)==="="&&(g=s6(m,g)+M),v=parseFloat(g),y=g.substr((v+"").length),n=a6.lastIndex-y.length,y||(y=y||m3.units[e]||M,n===s.length&&(s+=y,l.e+=y)),M!==y&&(m=S5(t,e,z,y)||0),l._pt={_next:l._pt,p:x||o===1?x:",",s:m,c:v-m,m:d&&d<4||e==="zIndex"?Math.round:0});l.c=n<s.length?s.substring(n,s.length):""}else l.r=e==="display"&&s==="none"?vo:go;return Ks.test(s)&&(l.e=0),this._pt=l,l},uo={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},rg=function(t){var e=t.split(" "),a=e[0],s=e[1]||"50%";return(a==="top"||a==="bottom"||s==="left"||s==="right")&&(t=a,a=s,s=t),e[0]=uo[a]||a,e[1]=uo[s]||s,e.join(" ")},lg=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var a=e.t,s=a.style,i=e.u,r=a._gsap,l,n,o;if(i==="all"||i===!0)s.cssText="",n=1;else for(i=i.split(","),o=i.length;--o>-1;)l=i[o],G4[l]&&(n=1,l=l==="transformOrigin"?p3:X0),_5(a,l);n&&(_5(a,X0),r&&(r.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",V8(a,1),r.uncache=1,fo(s)))}},Et={clearProps:function(t,e,a,s,i){if(i.data!=="isFromStart"){var r=t._pt=new Y2(t._pt,e,a,0,0,lg);return r.u=s,r.pr=-10,r.tween=i,t._props.push(a),1}}},T8=[1,0,0,1,0,0],wo={},Co=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},mo=function(t){var e=_3(t,X0);return Co(e)?T8:e.substr(7).match(Ys).map(Q0)},Mc=function(t,e){var a=t._gsap||b5(t),s=t.style,i=mo(t),r,l,n,o;return a.svg&&t.getAttribute("transform")?(n=t.transform.baseVal.consolidate().matrix,i=[n.a,n.b,n.c,n.d,n.e,n.f],i.join(",")==="1,0,0,1,0,0"?T8:i):(i===T8&&!t.offsetParent&&t!==K6&&!a.svg&&(n=s.display,s.display="block",r=t.parentNode,(!r||!t.offsetParent&&!t.getBoundingClientRect().width)&&(o=1,l=t.nextElementSibling,K6.appendChild(t)),i=mo(t),n?s.display=n:_5(t,"display"),o&&(l?r.insertBefore(t,l):r?r.appendChild(t):K6.removeChild(t))),e&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},vc=function(t,e,a,s,i,r){var l=t._gsap,n=i||Mc(t,!0),o=l.xOrigin||0,h=l.yOrigin||0,p=l.xOffset||0,u=l.yOffset||0,m=n[0],d=n[1],z=n[2],g=n[3],v=n[4],x=n[5],y=e.split(" "),M=parseFloat(y[0])||0,A=parseFloat(y[1])||0,b,f,C,H;a?n!==T8&&(f=m*g-d*z)&&(C=M*(g/f)+A*(-z/f)+(z*x-g*v)/f,H=M*(-d/f)+A*(m/f)-(m*x-d*v)/f,M=C,A=H):(b=Mo(t),M=b.x+(~y[0].indexOf("%")?M/100*b.width:M),A=b.y+(~(y[1]||y[0]).indexOf("%")?A/100*b.height:A)),s||s!==!1&&l.smooth?(v=M-o,x=A-h,l.xOffset=p+(v*m+x*z)-v,l.yOffset=u+(v*d+x*g)-x):l.xOffset=l.yOffset=0,l.xOrigin=M,l.yOrigin=A,l.smooth=!!s,l.origin=e,l.originIsAbsolute=!!a,t.style[p3]="0px 0px",r&&(A5(r,l,"xOrigin",o,M),A5(r,l,"yOrigin",h,A),A5(r,l,"xOffset",p,l.xOffset),A5(r,l,"yOffset",u,l.yOffset)),t.setAttribute("data-svg-origin",M+" "+A)},V8=function(t,e){var a=t._gsap||new cc(t);if("x"in a&&!e&&!a.uncache)return a;var s=t.style,i=a.scaleX<0,r="px",l="deg",n=getComputedStyle(t),o=_3(t,p3)||"0",h,p,u,m,d,z,g,v,x,y,M,A,b,f,C,H,L,F,k,V,D,O,W,B,K,G,E,u1,M1,q1,Y,g1;return h=p=u=z=g=v=x=y=M=0,m=d=1,a.svg=!!(t.getCTM&&bo(t)),n.translate&&((n.translate!=="none"||n.scale!=="none"||n.rotate!=="none")&&(s[X0]=(n.translate!=="none"?"translate3d("+(n.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(n.rotate!=="none"?"rotate("+n.rotate+") ":"")+(n.scale!=="none"?"scale("+n.scale.split(" ").join(",")+") ":"")+(n[X0]!=="none"?n[X0]:"")),s.scale=s.rotate=s.translate="none"),f=Mc(t,a.svg),a.svg&&(a.uncache?(K=t.getBBox(),o=a.xOrigin-K.x+"px "+(a.yOrigin-K.y)+"px",B=""):B=!e&&t.getAttribute("data-svg-origin"),vc(t,B||o,!!B||a.originIsAbsolute,a.smooth!==!1,f)),A=a.xOrigin||0,b=a.yOrigin||0,f!==T8&&(F=f[0],k=f[1],V=f[2],D=f[3],h=O=f[4],p=W=f[5],f.length===6?(m=Math.sqrt(F*F+k*k),d=Math.sqrt(D*D+V*V),z=F||k?Y6(k,F)*l6:0,x=V||D?Y6(V,D)*l6+z:0,x&&(d*=Math.abs(Math.cos(x*J6))),a.svg&&(h-=A-(A*F+b*V),p-=b-(A*k+b*D))):(g1=f[6],q1=f[7],E=f[8],u1=f[9],M1=f[10],Y=f[11],h=f[12],p=f[13],u=f[14],C=Y6(g1,M1),g=C*l6,C&&(H=Math.cos(-C),L=Math.sin(-C),B=O*H+E*L,K=W*H+u1*L,G=g1*H+M1*L,E=O*-L+E*H,u1=W*-L+u1*H,M1=g1*-L+M1*H,Y=q1*-L+Y*H,O=B,W=K,g1=G),C=Y6(-V,M1),v=C*l6,C&&(H=Math.cos(-C),L=Math.sin(-C),B=F*H-E*L,K=k*H-u1*L,G=V*H-M1*L,Y=D*L+Y*H,F=B,k=K,V=G),C=Y6(k,F),z=C*l6,C&&(H=Math.cos(C),L=Math.sin(C),B=F*H+k*L,K=O*H+W*L,k=k*H-F*L,W=W*H-O*L,F=B,O=K),g&&Math.abs(g)+Math.abs(z)>359.9&&(g=z=0,v=180-v),m=Q0(Math.sqrt(F*F+k*k+V*V)),d=Q0(Math.sqrt(W*W+g1*g1)),C=Y6(O,W),x=Math.abs(C)>2e-4?C*l6:0,M=Y?1/(Y<0?-Y:Y):0),a.svg&&(B=t.getAttribute("transform"),a.forceCSS=t.setAttribute("transform","")||!Co(_3(t,X0)),B&&t.setAttribute("transform",B))),Math.abs(x)>90&&Math.abs(x)<270&&(i?(m*=-1,x+=z<=0?180:-180,z+=z<=0?180:-180):(d*=-1,x+=x<=0?180:-180)),e=e||a.uncache,a.x=h-((a.xPercent=h&&(!e&&a.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*a.xPercent/100:0)+r,a.y=p-((a.yPercent=p&&(!e&&a.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-p)?-50:0)))?t.offsetHeight*a.yPercent/100:0)+r,a.z=u+r,a.scaleX=Q0(m),a.scaleY=Q0(d),a.rotation=Q0(z)+l,a.rotationX=Q0(g)+l,a.rotationY=Q0(v)+l,a.skewX=x+l,a.skewY=y+l,a.transformPerspective=M+r,(a.zOrigin=parseFloat(o.split(" ")[2])||!e&&a.zOrigin||0)&&(s[p3]=Tt(o)),a.xOffset=a.yOffset=0,a.force3D=m3.force3D,a.renderTransform=a.svg?og:xo?yo:ng,a.uncache=0,a},Tt=function(t){return(t=t.split(" "))[0]+" "+t[1]},mc=function(t,e,a){var s=H2(e);return Q0(parseFloat(e)+parseFloat(S5(t,"x",a+"px",s)))+s},ng=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,yo(t,e)},i6="0deg",E8="0px",r6=") ",yo=function(t,e){var a=e||this,s=a.xPercent,i=a.yPercent,r=a.x,l=a.y,n=a.z,o=a.rotation,h=a.rotationY,p=a.rotationX,u=a.skewX,m=a.skewY,d=a.scaleX,z=a.scaleY,g=a.transformPerspective,v=a.force3D,x=a.target,y=a.zOrigin,M="",A=v==="auto"&&t&&t!==1||v===!0;if(y&&(p!==i6||h!==i6)){var b=parseFloat(h)*J6,f=Math.sin(b),C=Math.cos(b),H;b=parseFloat(p)*J6,H=Math.cos(b),r=mc(x,r,f*H*-y),l=mc(x,l,-Math.sin(b)*-y),n=mc(x,n,C*H*-y+y)}g!==E8&&(M+="perspective("+g+r6),(s||i)&&(M+="translate("+s+"%, "+i+"%) "),(A||r!==E8||l!==E8||n!==E8)&&(M+=n!==E8||A?"translate3d("+r+", "+l+", "+n+") ":"translate("+r+", "+l+r6),o!==i6&&(M+="rotate("+o+r6),h!==i6&&(M+="rotateY("+h+r6),p!==i6&&(M+="rotateX("+p+r6),(u!==i6||m!==i6)&&(M+="skew("+u+", "+m+r6),(d!==1||z!==1)&&(M+="scale("+d+", "+z+r6),x.style[X0]=M||"translate(0, 0)"},og=function(t,e){var a=e||this,s=a.xPercent,i=a.yPercent,r=a.x,l=a.y,n=a.rotation,o=a.skewX,h=a.skewY,p=a.scaleX,u=a.scaleY,m=a.target,d=a.xOrigin,z=a.yOrigin,g=a.xOffset,v=a.yOffset,x=a.forceCSS,y=parseFloat(r),M=parseFloat(l),A,b,f,C,H;n=parseFloat(n),o=parseFloat(o),h=parseFloat(h),h&&(h=parseFloat(h),o+=h,n+=h),n||o?(n*=J6,o*=J6,A=Math.cos(n)*p,b=Math.sin(n)*p,f=Math.sin(n-o)*-u,C=Math.cos(n-o)*u,o&&(h*=J6,H=Math.tan(o-h),H=Math.sqrt(1+H*H),f*=H,C*=H,h&&(H=Math.tan(h),H=Math.sqrt(1+H*H),A*=H,b*=H)),A=Q0(A),b=Q0(b),f=Q0(f),C=Q0(C)):(A=p,C=u,b=f=0),(y&&!~(r+"").indexOf("px")||M&&!~(l+"").indexOf("px"))&&(y=S5(m,"x",r,"px"),M=S5(m,"y",l,"px")),(d||z||g||v)&&(y=Q0(y+d-(d*A+z*f)+g),M=Q0(M+z-(d*b+z*C)+v)),(s||i)&&(H=m.getBBox(),y=Q0(y+s/100*H.width),M=Q0(M+i/100*H.height)),H="matrix("+A+","+b+","+f+","+C+","+y+","+M+")",m.setAttribute("transform",H),x&&(m.style[X0]=H)},hg=function(t,e,a,s,i){var r=360,l=g2(i),n=parseFloat(i)*(l&&~i.indexOf("rad")?l6:1),o=n-s,h=s+o+"deg",p,u;return l&&(p=i.split("_")[1],p==="short"&&(o%=r,o!==o%(r/2)&&(o+=o<0?r:-r)),p==="cw"&&o<0?o=(o+r*ro)%r-~~(o/r)*r:p==="ccw"&&o>0&&(o=(o-r*ro)%r-~~(o/r)*r)),t._pt=u=new Y2(t._pt,e,a,s,o,Wd),u.e=h,u.u="deg",t._props.push(a),u},po=function(t,e){for(var a in e)t[a]=e[a];return t},ug=function(t,e,a){var s=po({},a._gsap),i="perspective,force3D,transformOrigin,svgOrigin",r=a.style,l,n,o,h,p,u,m,d;s.svg?(o=a.getAttribute("transform"),a.setAttribute("transform",""),r[X0]=e,l=V8(a,1),_5(a,X0),a.setAttribute("transform",o)):(o=getComputedStyle(a)[X0],r[X0]=e,l=V8(a,1),r[X0]=o);for(n in G4)o=s[n],h=l[n],o!==h&&i.indexOf(n)<0&&(m=H2(o),d=H2(h),p=m!==d?S5(a,n,o,d):parseFloat(o),u=parseFloat(h),t._pt=new Y2(t._pt,l,n,p,u-p,pc),t._pt.u=d||0,t._props.push(n));po(l,s)};j2("padding,margin,Width,Radius",function(c,t){var e="Top",a="Right",s="Bottom",i="Left",r=(t<3?[e,a,s,i]:[e+i,e+a,s+a,s+i]).map(function(l){return t<2?c+l:"border"+l+c});Et[t>1?"border"+c:c]=function(l,n,o,h,p){var u,m;if(arguments.length<4)return u=r.map(function(d){return U4(l,d,o)}),m=u.join(" "),m.split(u[0]).length===5?u[0]:m;u=(h+"").split(" "),m={},r.forEach(function(d,z){return m[d]=u[z]=u[z]||u[(z-1)/2|0]}),l.init(n,m,p)}});var bc={name:"css",register:gc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,a,s,i){var r=this._props,l=t.style,n=a.vars.startAt,o,h,p,u,m,d,z,g,v,x,y,M,A,b,f,C,H;fc||gc(),this.styles=this.styles||zo(t),C=this.styles.props,this.tween=a;for(z in e)if(z!=="autoRound"&&(h=e[z],!(o3[z]&&rc(z,e,a,s,t,i)))){if(m=typeof h,d=Et[z],m==="function"&&(h=h.call(a,s,t,i),m=typeof h),m==="string"&&~h.indexOf("random(")&&(h=j6(h)),d)d(this,t,z,h,a)&&(f=1);else if(z.substr(0,2)==="--")o=(getComputedStyle(t).getPropertyValue(z)+"").trim(),h+="",N4.lastIndex=0,N4.test(o)||(g=H2(o),v=H2(h),v?g!==v&&(o=S5(t,z,o,v)+v):g&&(h+=g)),this.add(l,"setProperty",o,h,s,i,0,0,z),r.push(z),C.push(z,0,l[z]);else if(m!=="undefined"){if(n&&z in n?(o=typeof n[z]=="function"?n[z].call(a,s,t,i):n[z],g2(o)&&~o.indexOf("random(")&&(o=j6(o)),H2(o+"")||o==="auto"||(o+=m3.units[z]||H2(U4(t,z))||""),(o+"").charAt(1)==="="&&(o=U4(t,z))):o=U4(t,z),u=parseFloat(o),x=m==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),p=parseFloat(h),z in M4&&(z==="autoAlpha"&&(u===1&&U4(t,"visibility")==="hidden"&&p&&(u=0),C.push("visibility",0,l.visibility),A5(this,l,"visibility",u?"inherit":"hidden",p?"inherit":"hidden",!p)),z!=="scale"&&z!=="transform"&&(z=M4[z],~z.indexOf(",")&&(z=z.split(",")[0]))),y=z in G4,y){if(this.styles.save(z),H=h,m==="string"&&h.substring(0,6)==="var(--"){if(h=_3(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var L=t.style.perspective;t.style.perspective=h,h=_3(t,"perspective"),L?t.style.perspective=L:_5(t,"perspective")}p=parseFloat(h)}if(M||(A=t._gsap,A.renderTransform&&!e.parseTransform||V8(t,e.parseTransform),b=e.smoothOrigin!==!1&&A.smooth,M=this._pt=new Y2(this._pt,l,X0,0,1,A.renderTransform,A,0,-1),M.dep=1),z==="scale")this._pt=new Y2(this._pt,A,"scaleY",A.scaleY,(x?s6(A.scaleY,x+p):p)-A.scaleY||0,pc),this._pt.u=0,r.push("scaleY",z),z+="X";else if(z==="transformOrigin"){C.push(p3,0,l[p3]),h=rg(h),A.svg?vc(t,h,0,b,0,this):(v=parseFloat(h.split(" ")[2])||0,v!==A.zOrigin&&A5(this,A,"zOrigin",A.zOrigin,v),A5(this,l,z,Tt(o),Tt(h)));continue}else if(z==="svgOrigin"){vc(t,h,1,b,0,this);continue}else if(z in wo){hg(this,A,z,u,x?s6(u,x+h):h);continue}else if(z==="smoothOrigin"){A5(this,A,"smooth",A.smooth,h);continue}else if(z==="force3D"){A[z]=h;continue}else if(z==="transform"){ug(this,h,t);continue}}else z in l||(z=$6(z)||z);if(y||(p||p===0)&&(u||u===0)&&!qd.test(h)&&z in l)g=(o+"").substr((u+"").length),p||(p=0),v=H2(h)||(z in m3.units?m3.units[z]:g),g!==v&&(u=S5(t,z,o,v)),this._pt=new Y2(this._pt,y?A:l,z,u,(x?s6(u,x+p):p)-u,!y&&(v==="px"||z==="zIndex")&&e.autoRound!==!1?Yd:pc),this._pt.u=v||0,y&&H!==h?(this._pt.b=o,this._pt.e=H,this._pt.r=jd):g!==v&&v!=="%"&&(this._pt.b=o,this._pt.r=Xd);else if(z in l)ig.call(this,t,z,o,x?x+h:h);else if(z in t)this.add(t,z,o||t[z],x?x+h:h,s,i);else if(z!=="parseTransform"){At(z,h);continue}y||(z in l?C.push(z,0,l[z]):typeof t[z]=="function"?C.push(z,2,t[z]()):C.push(z,1,o||t[z])),r.push(z)}}f&&uc(this)},render:function(t,e){if(e.tween._time||!zc())for(var a=e._pt;a;)a.r(t,a.d),a=a._next;else e.styles.revert()},get:U4,aliases:M4,getSetter:function(t,e,a){var s=M4[e];return s&&s.indexOf(",")<0&&(e=s),e in G4&&e!==p3&&(t._gsap.x||U4(t,"x"))?a&&io===a?e==="scale"?Qd:$d:(io=a||{})&&(e==="scale"?tg:eg):t.style&&!yt(t.style[e])?Kd:~e.indexOf("-")?Jd:Ht(t,e)},core:{_removeProperty:_5,_getMatrix:Mc}};Z2.utils.checkPrefix=$6;Z2.core.getStyleSaver=zo;(function(c,t,e,a){var s=j2(c+","+t+","+e,function(i){G4[i]=1});j2(t,function(i){m3.units[i]="deg",wo[i]=1}),M4[s[13]]=c+","+t,j2(a,function(i){var r=i.split(":");M4[r[1]]=s[r[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");j2("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(c){m3.units[c]="px"});Z2.registerPlugin(bc);var E2=Z2.registerPlugin(bc)||Z2,fw=E2.core.Tween;function Ao(c,t){for(var e=0;e<t.length;e++){var a=t[e];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(c,a.key,a)}}function mg(c,t,e){return t&&Ao(c.prototype,t),e&&Ao(c,e),c}var T2,Ft,pg,d3,L5,H5,t7,So,o6,e7,Lo,q4,i4,Ho,Eo=function(){return T2||typeof window<"u"&&(T2=window.gsap)&&T2.registerPlugin&&T2},To=1,Q6=[],t0=[],r4=[],F8=Date.now,wc=function(t,e){return e},dg=function(){var t=e7.core,e=t.bridge||{},a=t._scrollers,s=t._proxies;a.push.apply(a,t0),s.push.apply(s,r4),t0=a,r4=s,wc=function(r,l){return e[r](l)}},X4=function(t,e){return~r4.indexOf(t)&&r4[r4.indexOf(t)+1][e]},R8=function(t){return!!~Lo.indexOf(t)},J2=function(t,e,a,s,i){return t.addEventListener(e,a,{passive:s!==!1,capture:!!i})},K2=function(t,e,a,s){return t.removeEventListener(e,a,!!s)},Vt="scrollLeft",kt="scrollTop",Cc=function(){return q4&&q4.isPressed||t0.cache++},Rt=function(t,e){var a=function s(i){if(i||i===0){To&&d3.history.scrollRestoration!=="manual"&&(d3.history.scrollRestoration="manual");var r=q4&&q4.isPressed;i=s.v=Math.round(i)||(q4&&q4.iOS?1:0),t(i),s.cacheID=t0.cache,r&&wc("ss",i)}else(e||t0.cache!==s.cacheID||wc("ref"))&&(s.cacheID=t0.cache,s.v=t());return s.v+s.offset};return a.offset=0,t&&a},B2={s:Vt,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Rt(function(c){return arguments.length?d3.scrollTo(c,r2.sc()):d3.pageXOffset||L5[Vt]||H5[Vt]||t7[Vt]||0})},r2={s:kt,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:B2,sc:Rt(function(c){return arguments.length?d3.scrollTo(B2.sc(),c):d3.pageYOffset||L5[kt]||H5[kt]||t7[kt]||0})},$2=function(t,e){return(e&&e._ctx&&e._ctx.selector||T2.utils.toArray)(t)[0]||(typeof t=="string"&&T2.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},gg=function(t,e){for(var a=e.length;a--;)if(e[a]===t||e[a].contains(t))return!0;return!1},W4=function(t,e){var a=e.s,s=e.sc;R8(t)&&(t=L5.scrollingElement||H5);var i=t0.indexOf(t),r=s===r2.sc?1:2;!~i&&(i=t0.push(t)-1),t0[i+r]||J2(t,"scroll",Cc);var l=t0[i+r],n=l||(t0[i+r]=Rt(X4(t,a),!0)||(R8(t)?s:Rt(function(o){return arguments.length?t[a]=o:t[a]})));return n.target=t,l||(n.smooth=T2.getProperty(t,"scrollBehavior")==="smooth"),n},Dt=function(t,e,a){var s=t,i=t,r=F8(),l=r,n=e||50,o=Math.max(500,n*3),h=function(d,z){var g=F8();z||g-r>n?(i=s,s=d,l=r,r=g):a?s+=d:s=i+(d-i)/(g-l)*(r-l)},p=function(){i=s=a?0:s,l=r=0},u=function(d){var z=l,g=i,v=F8();return(d||d===0)&&d!==s&&h(d),r===l||v-l>o?0:(s+(a?g:-g))/((a?v:r)-z)*1e3};return{update:h,reset:p,getVelocity:u}},k8=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},_o=function(t){var e=Math.max.apply(Math,t),a=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(a)?e:a},Vo=function(){e7=T2.core.globals().ScrollTrigger,e7&&e7.core&&dg()},ko=function(t){return T2=t||Eo(),!Ft&&T2&&typeof document<"u"&&document.body&&(d3=window,L5=document,H5=L5.documentElement,t7=L5.body,Lo=[d3,L5,H5,t7],pg=T2.utils.clamp,Ho=T2.core.context||function(){},o6="onpointerenter"in t7?"pointer":"mouse",So=t2.isTouch=d3.matchMedia&&d3.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in d3||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,i4=t2.eventTypes=("ontouchstart"in H5?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in H5?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return To=0},500),Ft=1),e7||Vo(),Ft};B2.op=r2;t0.cache=0;var t2=(function(){function c(e){this.init(e)}var t=c.prototype;return t.init=function(a){Ft||ko(T2)||console.warn("Please gsap.registerPlugin(Observer)"),e7||Vo();var s=a.tolerance,i=a.dragMinimum,r=a.type,l=a.target,n=a.lineHeight,o=a.debounce,h=a.preventDefault,p=a.onStop,u=a.onStopDelay,m=a.ignore,d=a.wheelSpeed,z=a.event,g=a.onDragStart,v=a.onDragEnd,x=a.onDrag,y=a.onPress,M=a.onRelease,A=a.onRight,b=a.onLeft,f=a.onUp,C=a.onDown,H=a.onChangeX,L=a.onChangeY,F=a.onChange,k=a.onToggleX,V=a.onToggleY,D=a.onHover,O=a.onHoverEnd,W=a.onMove,B=a.ignoreCheck,K=a.isNormalizer,G=a.onGestureStart,E=a.onGestureEnd,u1=a.onWheel,M1=a.onEnable,q1=a.onDisable,Y=a.onClick,g1=a.scrollSpeed,w1=a.capture,_1=a.allowClicks,p1=a.lockAxis,k1=a.onLockAxis;this.target=l=$2(l)||H5,this.vars=a,m&&(m=T2.utils.toArray(m)),s=s||1e-9,i=i||0,d=d||1,g1=g1||1,r=r||"wheel,touch,pointer",o=o!==!1,n||(n=parseFloat(d3.getComputedStyle(t7).lineHeight)||22);var p0,T1,X1,Z1,B1,d0,s0,X=this,$1=0,G0=0,y0=a.passive||!h&&a.passive!==!1,h0=W4(l,B2),z0=W4(l,r2),B0=h0(),P=z0(),d1=~r.indexOf("touch")&&!~r.indexOf("pointer")&&i4[0]==="pointerdown",m1=R8(l),x1=l.ownerDocument||L5,c1=[0,0,0],N1=[0,0,0],S1=0,F1=function(){return S1=F8()},S=function(o1,t1){return(X.event=o1)&&m&&gg(o1.target,m)||t1&&d1&&o1.pointerType!=="touch"||B&&B(o1,t1)},w=function(){X._vx.reset(),X._vy.reset(),T1.pause(),p&&p(X)},I=function(){var o1=X.deltaX=_o(c1),t1=X.deltaY=_o(N1),i1=Math.abs(o1)>=s,h1=Math.abs(t1)>=s;F&&(i1||h1)&&F(X,o1,t1,c1,N1),i1&&(A&&X.deltaX>0&&A(X),b&&X.deltaX<0&&b(X),H&&H(X),k&&X.deltaX<0!=$1<0&&k(X),$1=X.deltaX,c1[0]=c1[1]=c1[2]=0),h1&&(C&&X.deltaY>0&&C(X),f&&X.deltaY<0&&f(X),L&&L(X),V&&X.deltaY<0!=G0<0&&V(X),G0=X.deltaY,N1[0]=N1[1]=N1[2]=0),(Z1||X1)&&(W&&W(X),X1&&(g&&X1===1&&g(X),x&&x(X),X1=0),Z1=!1),d0&&!(d0=!1)&&k1&&k1(X),B1&&(u1(X),B1=!1),p0=0},a1=function(o1,t1,i1){c1[i1]+=o1,N1[i1]+=t1,X._vx.update(o1),X._vy.update(t1),o?p0||(p0=requestAnimationFrame(I)):I()},Q=function(o1,t1){p1&&!s0&&(X.axis=s0=Math.abs(o1)>Math.abs(t1)?"x":"y",d0=!0),s0!=="y"&&(c1[2]+=o1,X._vx.update(o1,!0)),s0!=="x"&&(N1[2]+=t1,X._vy.update(t1,!0)),o?p0||(p0=requestAnimationFrame(I)):I()},v1=function(o1){if(!S(o1,1)){o1=k8(o1,h);var t1=o1.clientX,i1=o1.clientY,h1=t1-X.x,e1=i1-X.y,b1=X.isDragging;X.x=t1,X.y=i1,(b1||(h1||e1)&&(Math.abs(X.startX-t1)>=i||Math.abs(X.startY-i1)>=i))&&(X1||(X1=b1?2:1),b1||(X.isDragging=!0),Q(h1,e1))}},f1=X.onPress=function(s1){S(s1,1)||s1&&s1.button||(X.axis=s0=null,T1.pause(),X.isPressed=!0,s1=k8(s1),$1=G0=0,X.startX=X.x=s1.clientX,X.startY=X.y=s1.clientY,X._vx.reset(),X._vy.reset(),J2(K?l:x1,i4[1],v1,y0,!0),X.deltaX=X.deltaY=0,y&&y(X))},U=X.onRelease=function(s1){if(!S(s1,1)){K2(K?l:x1,i4[1],v1,!0);var o1=!isNaN(X.y-X.startY),t1=X.isDragging,i1=t1&&(Math.abs(X.x-X.startX)>3||Math.abs(X.y-X.startY)>3),h1=k8(s1);!i1&&o1&&(X._vx.reset(),X._vy.reset(),h&&_1&&T2.delayedCall(.08,function(){if(F8()-S1>300&&!s1.defaultPrevented){if(s1.target.click)s1.target.click();else if(x1.createEvent){var e1=x1.createEvent("MouseEvents");e1.initMouseEvent("click",!0,!0,d3,1,h1.screenX,h1.screenY,h1.clientX,h1.clientY,!1,!1,!1,!1,0,null),s1.target.dispatchEvent(e1)}}})),X.isDragging=X.isGesturing=X.isPressed=!1,p&&t1&&!K&&T1.restart(!0),X1&&I(),v&&t1&&v(X),M&&M(X,i1)}},J=function(o1){return o1.touches&&o1.touches.length>1&&(X.isGesturing=!0)&&G(o1,X.isDragging)},l1=function(){return(X.isGesturing=!1)||E(X)},C1=function(o1){if(!S(o1)){var t1=h0(),i1=z0();a1((t1-B0)*g1,(i1-P)*g1,1),B0=t1,P=i1,p&&T1.restart(!0)}},T=function(o1){if(!S(o1)){o1=k8(o1,h),u1&&(B1=!0);var t1=(o1.deltaMode===1?n:o1.deltaMode===2?d3.innerHeight:1)*d;a1(o1.deltaX*t1,o1.deltaY*t1,0),p&&!K&&T1.restart(!0)}},$=function(o1){if(!S(o1)){var t1=o1.clientX,i1=o1.clientY,h1=t1-X.x,e1=i1-X.y;X.x=t1,X.y=i1,Z1=!0,p&&T1.restart(!0),(h1||e1)&&Q(h1,e1)}},r1=function(o1){X.event=o1,D(X)},n1=function(o1){X.event=o1,O(X)},z1=function(o1){return S(o1)||k8(o1,h)&&Y(X)};T1=X._dc=T2.delayedCall(u||.25,w).pause(),X.deltaX=X.deltaY=0,X._vx=Dt(0,50,!0),X._vy=Dt(0,50,!0),X.scrollX=h0,X.scrollY=z0,X.isDragging=X.isGesturing=X.isPressed=!1,Ho(this),X.enable=function(s1){return X.isEnabled||(J2(m1?x1:l,"scroll",Cc),r.indexOf("scroll")>=0&&J2(m1?x1:l,"scroll",C1,y0,w1),r.indexOf("wheel")>=0&&J2(l,"wheel",T,y0,w1),(r.indexOf("touch")>=0&&So||r.indexOf("pointer")>=0)&&(J2(l,i4[0],f1,y0,w1),J2(x1,i4[2],U),J2(x1,i4[3],U),_1&&J2(l,"click",F1,!0,!0),Y&&J2(l,"click",z1),G&&J2(x1,"gesturestart",J),E&&J2(x1,"gestureend",l1),D&&J2(l,o6+"enter",r1),O&&J2(l,o6+"leave",n1),W&&J2(l,o6+"move",$)),X.isEnabled=!0,X.isDragging=X.isGesturing=X.isPressed=Z1=X1=!1,X._vx.reset(),X._vy.reset(),B0=h0(),P=z0(),s1&&s1.type&&f1(s1),M1&&M1(X)),X},X.disable=function(){X.isEnabled&&(Q6.filter(function(s1){return s1!==X&&R8(s1.target)}).length||K2(m1?x1:l,"scroll",Cc),X.isPressed&&(X._vx.reset(),X._vy.reset(),K2(K?l:x1,i4[1],v1,!0)),K2(m1?x1:l,"scroll",C1,w1),K2(l,"wheel",T,w1),K2(l,i4[0],f1,w1),K2(x1,i4[2],U),K2(x1,i4[3],U),K2(l,"click",F1,!0),K2(l,"click",z1),K2(x1,"gesturestart",J),K2(x1,"gestureend",l1),K2(l,o6+"enter",r1),K2(l,o6+"leave",n1),K2(l,o6+"move",$),X.isEnabled=X.isPressed=X.isDragging=!1,q1&&q1(X))},X.kill=X.revert=function(){X.disable();var s1=Q6.indexOf(X);s1>=0&&Q6.splice(s1,1),q4===X&&(q4=0)},Q6.push(X),K&&R8(l)&&(q4=X),X.enable(z)},mg(c,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),c})();t2.version="3.15.1";t2.create=function(c){return new t2(c)};t2.register=ko;t2.getAll=function(){return Q6.slice()};t2.getById=function(c){return Q6.filter(function(t){return t.vars.id===c})[0]};Eo()&&T2.registerPlugin(t2);var R1,i7,r0,A0,H3,b0,Pc,$t,j8,O8,P8,Pt,I2,ee,Ec,t3,Fo,Ro,r7,Jo,yc,$o,Q2,Tc,Qo,th,E5,Vc,Zc,l7,Bc,T5,kc,Ac,Zt=1,N2=Date.now,_c=N2(),U3=0,Z8=0,Do=function(t,e,a){var s=L3(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return a["_"+e+"Clamp"]=s,s?t.substr(6,t.length-7):t},Po=function(t,e){return e&&(!L3(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},vg=function c(){return Z8&&requestAnimationFrame(c)},Zo=function(){return ee=1},Bo=function(){return ee=0},b4=function(t){return t},B8=function(t){return Math.round(t*1e5)/1e5||0},eh=function(){return typeof window<"u"},ah=function(){return R1||eh()&&(R1=window.gsap)&&R1.registerPlugin&&R1},g6=function(t){return!!~Pc.indexOf(t)},sh=function(t){return(t==="Height"?Bc:r0["inner"+t])||H3["client"+t]||b0["client"+t]},ch=function(t){return X4(t,"getBoundingClientRect")||(g6(t)?function(){return Jt.width=r0.innerWidth,Jt.height=Bc,Jt}:function(){return j4(t)})},fg=function(t,e,a){var s=a.d,i=a.d2,r=a.a;return(r=X4(t,"getBoundingClientRect"))?function(){return r()[s]}:function(){return(e?sh(i):t["client"+i])||0}},zg=function(t,e){return!e||~r4.indexOf(t)?ch(t):function(){return Jt}},w4=function(t,e){var a=e.s,s=e.d2,i=e.d,r=e.a;return Math.max(0,(a="scroll"+s)&&(r=X4(t,a))?r()-ch(t)()[i]:g6(t)?(H3[a]||b0[a])-sh(s):t[a]-t["offset"+s])},Bt=function(t,e){for(var a=0;a<r7.length;a+=3)(!e||~e.indexOf(r7[a+1]))&&t(r7[a],r7[a+1],r7[a+2])},L3=function(t){return typeof t=="string"},O2=function(t){return typeof t=="function"},I8=function(t){return typeof t=="number"},h6=function(t){return typeof t=="object"},D8=function(t,e,a){return t&&t.progress(e?0:1)&&a&&t.pause()},a7=function(t,e,a){if(t.enabled){var s=t._ctx?t._ctx.add(function(){return e(t,a)}):e(t,a);s&&s.totalTime&&(t.callbackAnimation=s)}},s7=Math.abs,ih="left",rh="top",Ic="right",Nc="bottom",m6="width",p6="height",U8="Right",G8="Left",q8="Top",W8="Bottom",l2="padding",N3="margin",o7="Width",Oc="Height",v2="px",O3=function(t){return r0.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},xg=function(t){var e=O3(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Io=function(t,e){for(var a in e)a in t||(t[a]=e[a]);return t},j4=function(t,e){var a=e&&O3(t)[Ec]!=="matrix(1, 0, 0, 1, 0, 0)"&&R1.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),s=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return a&&a.progress(0).kill(),s},Qt=function(t,e){var a=e.d2;return t["offset"+a]||t["client"+a]||0},lh=function(t){var e=[],a=t.labels,s=t.duration(),i;for(i in a)e.push(a[i]/s);return e},Mg=function(t){return function(e){return R1.utils.snap(lh(t),e)}},Uc=function(t){var e=R1.utils.snap(t),a=Array.isArray(t)&&t.slice(0).sort(function(s,i){return s-i});return a?function(s,i,r){r===void 0&&(r=.001);var l;if(!i)return e(s);if(i>0){for(s-=r,l=0;l<a.length;l++)if(a[l]>=s)return a[l];return a[l-1]}else for(l=a.length,s+=r;l--;)if(a[l]<=s)return a[l];return a[0]}:function(s,i,r){r===void 0&&(r=.001);var l=e(s);return!i||Math.abs(l-s)<r||l-s<0==i<0?l:e(i<0?s-t:s+t)}},bg=function(t){return function(e,a){return Uc(lh(t))(e,a.direction)}},It=function(t,e,a,s){return a.split(",").forEach(function(i){return t(e,i,s)})},A2=function(t,e,a,s,i){return t.addEventListener(e,a,{passive:!s,capture:!!i})},y2=function(t,e,a,s){return t.removeEventListener(e,a,!!s)},Nt=function(t,e,a){a=a&&a.wheelHandler,a&&(t(e,"wheel",a),t(e,"touchmove",a))},No={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ot={toggleActions:"play",anticipatePin:0},te={top:0,left:0,center:.5,bottom:1,right:1},Xt=function(t,e){if(L3(t)){var a=t.indexOf("="),s=~a?+(t.charAt(a-1)+1)*parseFloat(t.substr(a+1)):0;~a&&(t.indexOf("%")>a&&(s*=e/100),t=t.substr(0,a-1)),t=s+(t in te?te[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Ut=function(t,e,a,s,i,r,l,n){var o=i.startColor,h=i.endColor,p=i.fontSize,u=i.indent,m=i.fontWeight,d=A0.createElement("div"),z=g6(a)||X4(a,"pinType")==="fixed",g=t.indexOf("scroller")!==-1,v=z?b0:a.tagName==="IFRAME"?a.contentDocument.body:a,x=t.indexOf("start")!==-1,y=x?o:h,M="border-color:"+y+";font-size:"+p+";color:"+y+";font-weight:"+m+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((g||n)&&z?"fixed;":"absolute;"),(g||n||!z)&&(M+=(s===r2?Ic:Nc)+":"+(r+parseFloat(u))+"px;"),l&&(M+="box-sizing:border-box;text-align:left;width:"+l.offsetWidth+"px;"),d._isStart=x,d.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),d.style.cssText=M,d.innerText=e||e===0?t+"-"+e:t,v.children[0]?v.insertBefore(d,v.children[0]):v.appendChild(d),d._offset=d["offset"+s.op.d2],jt(d,0,s,x),d},jt=function(t,e,a,s){var i={display:"block"},r=a[s?"os2":"p2"],l=a[s?"p2":"os2"];t._isFlipped=s,i[a.a+"Percent"]=s?-100:0,i[a.a]=s?"1px":0,i["border"+r+o7]=1,i["border"+l+o7]=0,i[a.p]=e+"px",R1.set(t,i)},i0=[],Fc={},Y8,Oo=function(){return N2()-U3>34&&(Y8||(Y8=requestAnimationFrame(Y4)))},c7=function(){(!Q2||!Q2.isPressed||Q2.startX>b0.clientWidth)&&(t0.cache++,Q2?Y8||(Y8=requestAnimationFrame(Y4)):Y4(),U3||f6("scrollStart"),U3=N2())},Sc=function(){th=r0.innerWidth,Qo=r0.innerHeight},N8=function(t){t0.cache++,(t===!0||!I2&&!$o&&!A0.fullscreenElement&&!A0.webkitFullscreenElement&&(!Tc||th!==r0.innerWidth||Math.abs(r0.innerHeight-Qo)>r0.innerHeight*.25))&&$t.restart(!0)},v6={},wg=[],nh=function c(){return y2(Q1,"scrollEnd",c)||u6(!0)},f6=function(t){return v6[t]&&v6[t].map(function(e){return e()})||wg},S3=[],oh=function(t){for(var e=0;e<S3.length;e+=5)(!t||S3[e+4]&&S3[e+4].query===t)&&(S3[e].style.cssText=S3[e+1],S3[e].getBBox&&S3[e].setAttribute("transform",S3[e+2]||""),S3[e+3].uncache=1)},hh=function(){t0.cache++,t0.forEach(function(t){return O2(t)&&(t.rec=t())})},Gc=function(t,e){var a;for(t3=0;t3<i0.length;t3++)a=i0[t3],a&&(!e||a._ctx===e)&&(t?a.kill(1):a.revert(!0,!0));T5=!0,e&&oh(e),e||f6("revert")},uh=function(t,e){t0.cache++,(e||!e3)&&t0.forEach(function(a){return O2(a)&&a.cacheID++&&(a.rec=0)}),L3(t)&&(Zc=t,r0.history.scrollRestoration!==t&&(r0.history.scrollRestoration=t))},e3,d6=0,Uo,Cg=function(){if(Uo!==d6){var t=Uo=d6;requestAnimationFrame(function(){return t===d6&&u6(!0)})}},mh=function(){b0.appendChild(l7),Bc=!Q2&&l7.offsetHeight||r0.innerHeight,b0.removeChild(l7)},Go=function(t){return j8(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},u6=function(t,e){if(H3=A0.documentElement,b0=A0.body,Pc=[r0,A0,H3,b0],U3&&!t&&!T5){A2(Q1,"scrollEnd",nh);return}mh(),e3=Q1.isRefreshing=!0,T5||hh();var a=f6("refreshInit");Jo&&Q1.sort(),e||Gc(),t0.forEach(function(s){O2(s)&&(s.smooth&&(s.target.style.scrollBehavior="auto"),s(0))}),i0.slice(0).forEach(function(s){return s.refresh()}),T5=!1,i0.forEach(function(s){if(s._subPinOffset&&s.pin){var i=s.vars.horizontal?"offsetWidth":"offsetHeight",r=s.pin[i];s.revert(!0,1),s.adjustPinSpacing(s.pin[i]-r),s.refresh()}}),kc=1,Go(!0),i0.forEach(function(s){var i=w4(s.scroller,s._dir),r=s.vars.end==="max"||s._endClamp&&s.end>i,l=s._startClamp&&s.start>=i;(r||l)&&s.setPositions(l?i-1:s.start,r?Math.max(l?i:s.start+1,i):s.end,!0)}),Go(!1),kc=0,a.forEach(function(s){return s&&s.render&&s.render(-1)}),t0.forEach(function(s){O2(s)&&(s.smooth&&requestAnimationFrame(function(){return s.target.style.scrollBehavior="smooth"}),s.rec&&s(s.rec))}),uh(Zc,1),$t.pause(),d6++,e3=2,Y4(2),i0.forEach(function(s){return O2(s.vars.onRefresh)&&s.vars.onRefresh(s)}),e3=Q1.isRefreshing=!1,f6("refresh")},Rc=0,Yt=1,X8,Y4=function(t){if(t===2||!e3&&!T5){Q1.isUpdating=!0,X8&&X8.update(0);var e=i0.length,a=N2(),s=a-_c>=50,i=e&&i0[0].scroll();if(Yt=Rc>i?-1:1,e3||(Rc=i),s&&(U3&&!ee&&a-U3>200&&(U3=0,f6("scrollEnd")),P8=_c,_c=a),Yt<0){for(t3=e;t3-- >0;)i0[t3]&&i0[t3].update(0,s);Yt=1}else for(t3=0;t3<e;t3++)i0[t3]&&i0[t3].update(0,s);Q1.isUpdating=!1}Y8=0},Dc=[ih,rh,Nc,Ic,N3+W8,N3+U8,N3+q8,N3+G8,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Kt=Dc.concat([m6,p6,"boxSizing","max"+o7,"max"+Oc,"position",N3,l2,l2+q8,l2+U8,l2+W8,l2+G8]),yg=function(t,e,a){n7(a);var s=t._gsap;if(s.spacerIsNative)n7(s.spacerState);else if(t._gsap.swappedIn){var i=e.parentNode;i&&(i.insertBefore(t,e),i.removeChild(e))}t._gsap.swappedIn=!1},Lc=function(t,e,a,s){if(!t._gsap.swappedIn){for(var i=Dc.length,r=e.style,l=t.style,n;i--;)n=Dc[i],r[n]=a[n];r.position=a.position==="absolute"?"absolute":"relative",a.display==="inline"&&(r.display="inline-block"),l[Nc]=l[Ic]="auto",r.flexBasis=a.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[m6]=Qt(t,B2)+v2,r[p6]=Qt(t,r2)+v2,r[l2]=l[N3]=l[rh]=l[ih]="0",n7(s),l[m6]=l["max"+o7]=a[m6],l[p6]=l["max"+Oc]=a[p6],l[l2]=a[l2],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Ag=/([A-Z])/g,n7=function(t){if(t){var e=t.t.style,a=t.length,s=0,i,r;for((t.t._gsap||R1.core.getCache(t.t)).uncache=1;s<a;s+=2)r=t[s+1],i=t[s],r?e[i]=r:e[i]&&e.removeProperty(i.replace(Ag,"-$1").toLowerCase())}},Gt=function(t){for(var e=Kt.length,a=t.style,s=[],i=0;i<e;i++)s.push(Kt[i],a[Kt[i]]);return s.t=t,s},_g=function(t,e,a){for(var s=[],i=t.length,r=a?8:0,l;r<i;r+=2)l=t[r],s.push(l,l in e?e[l]:t[r+1]);return s.t=t.t,s},Jt={left:0,top:0},qo=function(t,e,a,s,i,r,l,n,o,h,p,u,m,d){O2(t)&&(t=t(n)),L3(t)&&t.substr(0,3)==="max"&&(t=u+(t.charAt(4)==="="?Xt("0"+t.substr(3),a):0));var z=m?m.time():0,g,v,x;if(m&&m.seek(0),isNaN(t)||(t=+t),I8(t))m&&(t=R1.utils.mapRange(m.scrollTrigger.start,m.scrollTrigger.end,0,u,t)),l&&jt(l,a,s,!0);else{O2(e)&&(e=e(n));var y=(t||"0").split(" "),M,A,b,f;x=$2(e,n)||b0,M=j4(x)||{},(!M||!M.left&&!M.top)&&O3(x).display==="none"&&(f=x.style.display,x.style.display="block",M=j4(x),f?x.style.display=f:x.style.removeProperty("display")),A=Xt(y[0],M[s.d]),b=Xt(y[1]||"0",a),t=M[s.p]-o[s.p]-h+A+i-b,l&&jt(l,b,s,a-b<20||l._isStart&&b>20),a-=a-b}if(d&&(n[d]=t||-.001,t<0&&(t=0)),r){var C=t+a,H=r._isStart;g="scroll"+s.d2,jt(r,C,s,H&&C>20||!H&&(p?Math.max(b0[g],H3[g]):r.parentNode[g])<=C+1),p&&(o=j4(l),p&&(r.style[s.op.p]=o[s.op.p]-s.op.m-r._offset+v2))}return m&&x&&(g=j4(x),m.seek(u),v=j4(x),m._caScrollDist=g[s.p]-v[s.p],t=t/m._caScrollDist*u),m&&m.seek(z),m?t:Math.round(t)},Sg=/(webkit|moz|length|cssText|inset)/i,Wo=function(t,e,a,s){if(t.parentNode!==e){var i=t.style,r,l;if(e===b0){t._stOrig=i.cssText,l=O3(t);for(r in l)!+r&&!Sg.test(r)&&l[r]&&typeof i[r]=="string"&&r!=="0"&&(i[r]=l[r]);i.top=a,i.left=s}else i.cssText=t._stOrig;R1.core.getCache(t).uncache=1,e.appendChild(t)}},ph=function(t,e,a){var s=e,i=s;return function(r){var l=Math.round(t());return l!==s&&l!==i&&Math.abs(l-s)>3&&Math.abs(l-i)>3&&(r=l,a&&a()),i=s,s=Math.round(r),s}},qt=function(t,e,a){var s={};s[e.p]="+="+a,R1.set(t,s)},Xo=function(t,e){var a=W4(t,e),s="_scroll"+e.p2,i=function r(l,n,o,h,p){var u=r.tween,m=n.onComplete,d={};o=o||a();var z=ph(a,o,function(){u.kill(),r.tween=0});return p=h&&p||0,h=h||l-o,u&&u.kill(),n[s]=l,n.inherit=!1,n.modifiers=d,d[s]=function(){return z(o+h*u.ratio+p*u.ratio*u.ratio)},n.onUpdate=function(){t0.cache++,r.tween&&Y4()},n.onComplete=function(){r.tween=0,m&&m.call(u)},u=r.tween=R1.to(t,n),u};return t[s]=a,a.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},A2(t,"wheel",a.wheelHandler),Q1.isTouch&&A2(t,"touchmove",a.wheelHandler),i},Q1=(function(){function c(e,a){i7||c.register(R1)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Vc(this),this.init(e,a)}var t=c.prototype;return t.init=function(a,s){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Z8){this.update=this.refresh=this.kill=b4;return}a=Io(L3(a)||I8(a)||a.nodeType?{trigger:a}:a,Ot);var i=a,r=i.onUpdate,l=i.toggleClass,n=i.id,o=i.onToggle,h=i.onRefresh,p=i.scrub,u=i.trigger,m=i.pin,d=i.pinSpacing,z=i.invalidateOnRefresh,g=i.anticipatePin,v=i.onScrubComplete,x=i.onSnapComplete,y=i.once,M=i.snap,A=i.pinReparent,b=i.pinSpacer,f=i.containerAnimation,C=i.fastScrollEnd,H=i.preventOverlaps,L=a.horizontal||a.containerAnimation&&a.horizontal!==!1?B2:r2,F=!p&&p!==0,k=$2(a.scroller||r0),V=R1.core.getCache(k),D=g6(k),O=("pinType"in a?a.pinType:X4(k,"pinType")||D&&"fixed")==="fixed",W=[a.onEnter,a.onLeave,a.onEnterBack,a.onLeaveBack],B=F&&a.toggleActions.split(" "),K="markers"in a?a.markers:Ot.markers,G=D?0:parseFloat(O3(k)["border"+L.p2+o7])||0,E=this,u1=a.onRefreshInit&&function(){return a.onRefreshInit(E)},M1=fg(k,D,L),q1=zg(k,D),Y=0,g1=0,w1=0,_1=W4(k,L),p1,k1,p0,T1,X1,Z1,B1,d0,s0,X,$1,G0,y0,h0,z0,B0,P,d1,m1,x1,c1,N1,S1,F1,S,w,I,a1,Q,v1,f1,U,J,l1,C1,T,$,r1,n1;if(E._startClamp=E._endClamp=!1,E._dir=L,g*=45,E.scroller=k,E.scroll=f?f.time.bind(f):_1,T1=_1(),T5&&_1.rec==null&&(_1.rec=T1),E.vars=a,s=s||a.animation,"refreshPriority"in a&&(Jo=1,a.refreshPriority===-9999&&(X8=E)),V.tweenScroll=V.tweenScroll||{top:Xo(k,r2),left:Xo(k,B2)},E.tweenTo=p1=V.tweenScroll[L.p],E.scrubDuration=function(i1){J=I8(i1)&&i1,J?U?U.duration(i1):U=R1.to(s,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:J,paused:!0,onComplete:function(){return v&&v(E)}}):(U&&U.progress(1).kill(),U=0)},s&&(s.vars.lazy=!1,s._initted&&!E.isReverted||s.vars.immediateRender!==!1&&a.immediateRender!==!1&&s.duration()&&s.render(0,!0,!0),E.animation=s.pause(),s.scrollTrigger=E,E.scrubDuration(p),v1=0,n||(n=s.vars.id)),M&&((!h6(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in b0.style&&R1.set(D?[b0,H3]:k,{scrollBehavior:"auto"}),t0.forEach(function(i1){return O2(i1)&&i1.target===(D?A0.scrollingElement||H3:k)&&(i1.smooth=!1)}),p0=O2(M.snapTo)?M.snapTo:M.snapTo==="labels"?Mg(s):M.snapTo==="labelsDirectional"?bg(s):M.directional!==!1?function(i1,h1){return Uc(M.snapTo)(i1,N2()-g1<500?0:h1.direction)}:R1.utils.snap(M.snapTo),l1=M.duration||{min:.1,max:2},l1=h6(l1)?O8(l1.min,l1.max):O8(l1,l1),C1=R1.delayedCall(M.delay||J/2||.1,function(){var i1=_1(),h1=N2()-g1<500,e1=p1.tween;if((h1||Math.abs(E.getVelocity())<10)&&!e1&&!ee&&Y!==i1){var b1=(i1-Z1)/h0,c0=s&&!F?s.totalProgress():b1,Y1=h1?0:(c0-f1)/(N2()-P8)*1e3||0,N0=R1.utils.clamp(-b1,1-b1,s7(Y1/2)*Y1/.185),c2=b1+(M.inertia===!1?0:N0),O0,E0,M0=M,u2=M0.onStart,T0=M0.onInterrupt,k2=M0.onComplete;if(O0=p0(c2,E),I8(O0)||(O0=c2),E0=Math.max(0,Math.round(Z1+O0*h0)),i1<=B1&&i1>=Z1&&E0!==i1){if(e1&&!e1._initted&&e1.data<=s7(E0-i1))return;M.inertia===!1&&(N0=O0-b1),p1(E0,{duration:l1(s7(Math.max(s7(c2-c0),s7(O0-c0))*.185/Y1/.05||0)),ease:M.ease||"power3",data:s7(E0-i1),onInterrupt:function(){return C1.restart(!0)&&T0&&a7(E,T0)},onComplete:function(){E.update(),Y=_1(),s&&!F&&(U?U.resetTo("totalProgress",O0,s._tTime/s._tDur):s.progress(O0)),v1=f1=s&&!F?s.totalProgress():E.progress,x&&x(E),k2&&a7(E,k2)}},i1,N0*h0,E0-i1-N0*h0),u2&&a7(E,u2,p1.tween)}}else E.isActive&&Y!==i1&&C1.restart(!0)}).pause()),n&&(Fc[n]=E),u=E.trigger=$2(u||m!==!0&&m),n1=u&&u._gsap&&u._gsap.stRevert,n1&&(n1=n1(E)),m=m===!0?u:$2(m),L3(l)&&(l={targets:u,className:l}),m&&(d===!1||d===N3||(d=!d&&m.parentNode&&m.parentNode.style&&O3(m.parentNode).display==="flex"?!1:l2),E.pin=m,k1=R1.core.getCache(m),k1.spacer?z0=k1.pinState:(b&&(b=$2(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),k1.spacerIsNative=!!b,b&&(k1.spacerState=Gt(b))),k1.spacer=d1=b||A0.createElement("div"),d1.classList.add("pin-spacer"),n&&d1.classList.add("pin-spacer-"+n),k1.pinState=z0=Gt(m)),a.force3D!==!1&&R1.set(m,{force3D:!0}),E.spacer=d1=k1.spacer,Q=O3(m),F1=Q[d+L.os2],x1=R1.getProperty(m),c1=R1.quickSetter(m,L.a,v2),Lc(m,d1,Q),P=Gt(m)),K){G0=h6(K)?Io(K,No):No,X=Ut("scroller-start",n,k,L,G0,0),$1=Ut("scroller-end",n,k,L,G0,0,X),m1=X["offset"+L.op.d2];var z1=$2(X4(k,"content")||k);d0=this.markerStart=Ut("start",n,z1,L,G0,m1,0,f),s0=this.markerEnd=Ut("end",n,z1,L,G0,m1,0,f),f&&(r1=R1.quickSetter([d0,s0],L.a,v2)),!O&&!(r4.length&&X4(k,"fixedMarkers")===!0)&&(xg(D?b0:k),R1.set([X,$1],{force3D:!0}),w=R1.quickSetter(X,L.a,v2),a1=R1.quickSetter($1,L.a,v2))}if(f){var s1=f.vars.onUpdate,o1=f.vars.onUpdateParams;f.eventCallback("onUpdate",function(){E.update(0,0,1),s1&&s1.apply(f,o1||[])})}if(E.previous=function(){return i0[i0.indexOf(E)-1]},E.next=function(){return i0[i0.indexOf(E)+1]},E.revert=function(i1,h1){if(!h1)return E.kill(!0);var e1=i1!==!1||!E.enabled,b1=I2;e1!==E.isReverted&&(e1&&(T=Math.max(_1(),E.scroll.rec||0),w1=E.progress,$=s&&s.progress()),d0&&[d0,s0,X,$1].forEach(function(c0){return c0.style.display=e1?"none":"block"}),e1&&(I2=E,E.update(e1)),m&&(!A||!E.isActive)&&(e1?yg(m,d1,z0):Lc(m,d1,O3(m),S)),e1||E.update(e1),I2=b1,E.isReverted=e1)},E.refresh=function(i1,h1,e1,b1){if(!((I2||!E.enabled)&&!h1)){if(m&&i1&&U3){A2(c,"scrollEnd",nh);return}!e3&&u1&&u1(E),I2=E,p1.tween&&!e1&&(p1.tween.kill(),p1.tween=0),U&&U.pause(),z&&s&&(s.revert({kill:!1}).invalidate(),s.getChildren?s.getChildren(!0,!0,!1).forEach(function(N){return N.vars.immediateRender&&N.render(0,!0,!0)}):s.vars.immediateRender&&s.render(0,!0,!0)),E.isReverted||E.revert(!0,!0),E._subPinOffset=!1;var c0=M1(),Y1=q1(),N0=f?f.duration():w4(k,L),c2=h0<=.01||!h0,O0=0,E0=b1||0,M0=h6(e1)?e1.end:a.end,u2=a.endTrigger||u,T0=h6(e1)?e1.start:a.start||(a.start===0||!u?0:m?"0 0":"0 100%"),k2=E.pinnedContainer=a.pinnedContainer&&$2(a.pinnedContainer,E),b3=u&&Math.max(0,i0.indexOf(E))||0,Y0=b3,i2,m2,w3,O6,p2,K0,P3,v8,ut,v5,_,R,j;for(K&&h6(e1)&&(R=R1.getProperty(X,L.p),j=R1.getProperty($1,L.p));Y0-- >0;)K0=i0[Y0],K0.end||K0.refresh(0,1)||(I2=E),P3=K0.pin,P3&&(P3===u||P3===m||P3===k2)&&!K0.isReverted&&(v5||(v5=[]),v5.unshift(K0),K0.revert(!0,!0)),K0!==i0[Y0]&&(b3--,Y0--);for(O2(T0)&&(T0=T0(E)),T0=Do(T0,"start",E),Z1=qo(T0,u,c0,L,_1(),d0,X,E,Y1,G,O,N0,f,E._startClamp&&"_startClamp")||(m?-.001:0),O2(M0)&&(M0=M0(E)),L3(M0)&&!M0.indexOf("+=")&&(~M0.indexOf(" ")?M0=(L3(T0)?T0.split(" ")[0]:"")+M0:(O0=Xt(M0.substr(2),c0),M0=L3(T0)?T0:(f?R1.utils.mapRange(0,f.duration(),f.scrollTrigger.start,f.scrollTrigger.end,Z1):Z1)+O0,u2=u)),M0=Do(M0,"end",E),B1=Math.max(Z1,qo(M0||(u2?"100% 0":N0),u2,c0,L,_1()+O0,s0,$1,E,Y1,G,O,N0,f,E._endClamp&&"_endClamp"))||-.001,O0=0,Y0=b3;Y0--;)K0=i0[Y0]||{},P3=K0.pin,P3&&K0.start-K0._pinPush<=Z1&&!f&&K0.end>0&&(i2=K0.end-(E._startClamp?Math.max(0,K0.start):K0.start),(P3===u&&K0.start-K0._pinPush<Z1||P3===k2)&&isNaN(T0)&&(O0+=i2*(1-K0.progress)),P3===m&&(E0+=i2));if(Z1+=O0,B1+=O0,E._startClamp&&(E._startClamp+=O0),E._endClamp&&!e3&&(E._endClamp=B1||-.001,B1=Math.min(B1,w4(k,L))),h0=B1-Z1||(Z1-=.01)&&.001,c2&&(w1=R1.utils.clamp(0,1,R1.utils.normalize(Z1,B1,T))),E._pinPush=E0,d0&&O0&&(i2={},i2[L.a]="+="+O0,k2&&(i2[L.p]="-="+_1()),R1.set([d0,s0],i2)),m&&!(kc&&E.end>=w4(k,L)))i2=O3(m),O6=L===r2,w3=_1(),N1=parseFloat(x1(L.a))+E0,!N0&&B1>1&&(_=(D?A0.scrollingElement||H3:k).style,_={style:_,value:_["overflow"+L.a.toUpperCase()]},D&&O3(b0)["overflow"+L.a.toUpperCase()]!=="scroll"&&(_.style["overflow"+L.a.toUpperCase()]="scroll")),Lc(m,d1,i2),P=Gt(m),m2=j4(m,!0),v8=O&&W4(k,O6?B2:r2)(),d?(S=[d+L.os2,h0+E0+v2],S.t=d1,Y0=d===l2?Qt(m,L)+h0+E0:0,Y0&&(S.push(L.d,Y0+v2),d1.style.flexBasis!=="auto"&&(d1.style.flexBasis=Y0+v2)),n7(S),k2&&i0.forEach(function(N){N.pin===k2&&N.vars.pinSpacing!==!1&&(N._subPinOffset=!0)}),O&&_1(T)):(Y0=Qt(m,L),Y0&&d1.style.flexBasis!=="auto"&&(d1.style.flexBasis=Y0+v2)),O&&(p2={top:m2.top+(O6?w3-Z1:v8)+v2,left:m2.left+(O6?v8:w3-Z1)+v2,boxSizing:"border-box",position:"fixed"},p2[m6]=p2["max"+o7]=Math.ceil(m2.width)+v2,p2[p6]=p2["max"+Oc]=Math.ceil(m2.height)+v2,p2[N3]=p2[N3+q8]=p2[N3+U8]=p2[N3+W8]=p2[N3+G8]="0",p2[l2]=i2[l2],p2[l2+q8]=i2[l2+q8],p2[l2+U8]=i2[l2+U8],p2[l2+W8]=i2[l2+W8],p2[l2+G8]=i2[l2+G8],B0=_g(z0,p2,A),e3&&_1(0)),s?(ut=s._initted,yc(1),s.render(s.duration(),!0,!0),S1=x1(L.a)-N1+h0+E0,I=Math.abs(h0-S1)>1,O&&I&&B0.splice(B0.length-2,2),s.render(0,!0,!0),ut||s.invalidate(!0),s.parent||s.totalTime(s.totalTime()),yc(0)):S1=h0,_&&(_.value?_.style["overflow"+L.a.toUpperCase()]=_.value:_.style.removeProperty("overflow-"+L.a));else if(u&&_1()&&!f)for(m2=u.parentNode;m2&&m2!==b0;)m2._pinOffset&&(Z1-=m2._pinOffset,B1-=m2._pinOffset),m2=m2.parentNode;v5&&v5.forEach(function(N){return N.revert(!1,!0)}),E.start=Z1,E.end=B1,T1=X1=e3?T:_1(),!f&&!e3&&!T5&&(T1<T&&_1(T),E.scroll.rec=0),E.revert(!1,!0),g1=N2(),C1&&(Y=-1,C1.restart(!0)),I2=0,s&&F&&(s._initted||$)&&s.progress()!==$&&s.progress($||0,!0).render(s.time(),!0,!0),(c2||w1!==E.progress||f||z||s&&!s._initted)&&(s&&!F&&(s._initted||w1||s.vars.immediateRender!==!1)&&s.totalProgress(f&&Z1<-.001&&!w1?R1.utils.normalize(Z1,B1,0):w1,!0),E.progress=c2||(T1-Z1)/h0===w1?0:w1),m&&d&&(d1._pinOffset=Math.round(E.progress*S1)),U&&U.invalidate(),isNaN(R)||(R-=R1.getProperty(X,L.p),j-=R1.getProperty($1,L.p),qt(X,L,R),qt(d0,L,R-(b1||0)),qt($1,L,j),qt(s0,L,j-(b1||0))),c2&&!e3&&E.update(),h&&!e3&&!y0&&(y0=!0,h(E),y0=!1)}},E.getVelocity=function(){return(_1()-X1)/(N2()-P8)*1e3||0},E.endAnimation=function(){D8(E.callbackAnimation),s&&(U?U.progress(1):s.paused()?F||D8(s,E.direction<0,1):D8(s,s.reversed()))},E.labelToScroll=function(i1){return s&&s.labels&&(Z1||E.refresh()||Z1)+s.labels[i1]/s.duration()*h0||0},E.getTrailing=function(i1){var h1=i0.indexOf(E),e1=E.direction>0?i0.slice(0,h1).reverse():i0.slice(h1+1);return(L3(i1)?e1.filter(function(b1){return b1.vars.preventOverlaps===i1}):e1).filter(function(b1){return E.direction>0?b1.end<=Z1:b1.start>=B1})},E.update=function(i1,h1,e1){if(!(f&&!e1&&!i1)){var b1=e3===!0?T:E.scroll(),c0=i1?0:(b1-Z1)/h0,Y1=c0<0?0:c0>1?1:c0||0,N0=E.progress,c2,O0,E0,M0,u2,T0,k2,b3;if(h1&&(X1=T1,T1=f?_1():b1,M&&(f1=v1,v1=s&&!F?s.totalProgress():Y1)),g&&m&&!I2&&!Zt&&U3&&(!Y1&&Z1<b1+(b1-X1)/(N2()-P8)*g?Y1=1e-4:Y1===1&&B1>b1+(b1-X1)/(N2()-P8)*g&&(Y1=.9999)),Y1!==N0&&E.enabled){if(c2=E.isActive=!!Y1&&Y1<1,O0=!!N0&&N0<1,T0=c2!==O0,u2=T0||!!Y1!=!!N0,E.direction=Y1>N0?1:-1,E.progress=Y1,u2&&!I2&&(E0=Y1&&!N0?0:Y1===1?1:N0===1?2:3,F&&(M0=!T0&&B[E0+1]!=="none"&&B[E0+1]||B[E0],b3=s&&(M0==="complete"||M0==="reset"||M0 in s))),H&&(T0||b3)&&(b3||p||!s)&&(O2(H)?H(E):E.getTrailing(H).forEach(function(w3){return w3.endAnimation()})),F||(U&&!I2&&!Zt?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",Y1,s._tTime/s._tDur):(U.vars.totalProgress=Y1,U.invalidate().restart())):s&&s.totalProgress(Y1,!!(I2&&(g1||i1)))),m){if(i1&&d&&(d1.style[d+L.os2]=F1),!O)c1(B8(N1+S1*Y1));else if(u2){if(k2=!i1&&Y1>N0&&B1+1>b1&&b1+1>=w4(k,L),A)if(!i1&&(c2||k2)){var Y0=j4(m,!0),i2=b1-Z1;Wo(m,b0,Y0.top+(L===r2?i2:0)+v2,Y0.left+(L===r2?0:i2)+v2)}else Wo(m,d1);n7(c2||k2?B0:P),I&&Y1<1&&c2||c1(N1+(Y1===1&&!k2?S1:0))}}M&&!p1.tween&&!I2&&!Zt&&C1.restart(!0),l&&(T0||y&&Y1&&(Y1<1||!Ac))&&j8(l.targets).forEach(function(w3){return w3.classList[c2||y?"add":"remove"](l.className)}),r&&!F&&!i1&&r(E),u2&&!I2?(F&&(b3&&(M0==="complete"?s.pause().totalProgress(1):M0==="reset"?s.restart(!0).pause():M0==="restart"?s.restart(!0):s[M0]()),r&&r(E)),(T0||!Ac)&&(o&&T0&&a7(E,o),W[E0]&&a7(E,W[E0]),y&&(Y1===1?E.kill(!1,1):W[E0]=0),T0||(E0=Y1===1?1:3,W[E0]&&a7(E,W[E0]))),C&&!c2&&Math.abs(E.getVelocity())>(I8(C)?C:2500)&&(D8(E.callbackAnimation),U?U.progress(1):D8(s,M0==="reverse"?1:!Y1,1))):F&&r&&!I2&&r(E)}if(a1){var m2=f?b1/f.duration()*(f._caScrollDist||0):b1;w(m2+(X._isFlipped?1:0)),a1(m2)}r1&&r1(-b1/f.duration()*(f._caScrollDist||0))}},E.enable=function(i1,h1){E.enabled||(E.enabled=!0,A2(k,"resize",N8),D||A2(k,"scroll",c7),u1&&A2(c,"refreshInit",u1),i1!==!1&&(E.progress=w1=0,T1=X1=Y=_1()),h1!==!1&&E.refresh())},E.getTween=function(i1){return i1&&p1?p1.tween:U},E.setPositions=function(i1,h1,e1,b1){if(f){var c0=f.scrollTrigger,Y1=f.duration(),N0=c0.end-c0.start;i1=c0.start+N0*i1/Y1,h1=c0.start+N0*h1/Y1}E.refresh(!1,!1,{start:Po(i1,e1&&!!E._startClamp),end:Po(h1,e1&&!!E._endClamp)},b1),E.update()},E.adjustPinSpacing=function(i1){if(S&&i1){var h1=S.indexOf(L.d)+1;S[h1]=parseFloat(S[h1])+i1+v2,S[1]=parseFloat(S[1])+i1+v2,n7(S)}},E.disable=function(i1,h1){if(i1!==!1&&E.revert(!0,!0),E.enabled&&(E.enabled=E.isActive=!1,h1||U&&U.pause(),T=0,k1&&(k1.uncache=1),u1&&y2(c,"refreshInit",u1),C1&&(C1.pause(),p1.tween&&p1.tween.kill()&&(p1.tween=0)),!D)){for(var e1=i0.length;e1--;)if(i0[e1].scroller===k&&i0[e1]!==E)return;y2(k,"resize",N8),D||y2(k,"scroll",c7)}},E.kill=function(i1,h1){E.disable(i1,h1),U&&!h1&&U.kill(),n&&delete Fc[n];var e1=i0.indexOf(E);e1>=0&&i0.splice(e1,1),e1===t3&&Yt>0&&t3--,e1=0,i0.forEach(function(b1){return b1.scroller===E.scroller&&(e1=1)}),e1||e3||T5||(E.scroll.rec=0),s&&(s.scrollTrigger=null,i1&&s.revert({kill:!1}),h1||s.kill()),d0&&[d0,s0,X,$1].forEach(function(b1){return b1.parentNode&&b1.parentNode.removeChild(b1)}),X8===E&&(X8=0),m&&(k1&&(k1.uncache=1),e1=0,i0.forEach(function(b1){return b1.pin===m&&e1++}),e1||(k1.spacer=0)),a.onKill&&a.onKill(E)},i0.push(E),E.enable(!1,!1),n1&&n1(E),s&&s.add&&!h0){var t1=E.update;E.update=function(){E.update=t1,t0.cache++,Z1||B1||E.refresh()},R1.delayedCall(.01,E.update),h0=.01,Z1=B1=0}else E.refresh();m&&Cg()},c.register=function(a){return i7||(R1=a||ah(),eh()&&window.document&&c.enable(),i7=Z8),i7},c.defaults=function(a){if(a)for(var s in a)Ot[s]=a[s];return Ot},c.disable=function(a,s){Z8=0,i0.forEach(function(r){return r[s?"kill":"disable"](a)}),y2(r0,"wheel",c7),y2(A0,"scroll",c7),clearInterval(Pt),y2(A0,"touchcancel",b4),y2(b0,"touchstart",b4),It(y2,A0,"pointerdown,touchstart,mousedown",Zo),It(y2,A0,"pointerup,touchend,mouseup",Bo),$t.kill(),Bt(y2);for(var i=0;i<t0.length;i+=3)Nt(y2,t0[i],t0[i+1]),Nt(y2,t0[i],t0[i+2])},c.enable=function(){if(r0=window,A0=document,H3=A0.documentElement,b0=A0.body,R1){if(j8=R1.utils.toArray,O8=R1.utils.clamp,Vc=R1.core.context||b4,yc=R1.core.suppressOverwrites||b4,Zc=r0.history.scrollRestoration||"auto",Rc=r0.pageYOffset||0,R1.core.globals("ScrollTrigger",c),b0){Z8=1,l7=document.createElement("div"),l7.style.height="100vh",l7.style.position="absolute",mh(),vg(),t2.register(R1),c.isTouch=t2.isTouch,E5=t2.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Tc=t2.isTouch===1,A2(r0,"wheel",c7),Pc=[r0,A0,H3,b0],R1.matchMedia?(c.matchMedia=function(h){var p=R1.matchMedia(),u;for(u in h)p.add(u,h[u]);return p},R1.addEventListener("matchMediaInit",function(){hh(),Gc()}),R1.addEventListener("matchMediaRevert",function(){return oh()}),R1.addEventListener("matchMedia",function(){u6(0,1),f6("matchMedia")}),R1.matchMedia().add("(orientation: portrait)",function(){return Sc(),Sc})):console.warn("Requires GSAP 3.11.0 or later"),Sc(),A2(A0,"scroll",c7);var a=b0.hasAttribute("style"),s=b0.style,i=s.borderTopStyle,r=R1.core.Animation.prototype,l,n;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),s.borderTopStyle="solid",l=j4(b0),r2.m=Math.round(l.top+r2.sc())||0,B2.m=Math.round(l.left+B2.sc())||0,i?s.borderTopStyle=i:s.removeProperty("border-top-style"),a||(b0.setAttribute("style",""),b0.removeAttribute("style")),Pt=setInterval(Oo,250),R1.delayedCall(.5,function(){return Zt=0}),A2(A0,"touchcancel",b4),A2(b0,"touchstart",b4),It(A2,A0,"pointerdown,touchstart,mousedown",Zo),It(A2,A0,"pointerup,touchend,mouseup",Bo),Ec=R1.utils.checkPrefix("transform"),Kt.push(Ec),i7=N2(),$t=R1.delayedCall(.2,u6).pause(),r7=[A0,"visibilitychange",function(){var h=r0.innerWidth,p=r0.innerHeight;A0.hidden?(Fo=h,Ro=p):(Fo!==h||Ro!==p)&&N8()},A0,"DOMContentLoaded",u6,r0,"load",u6,r0,"resize",N8],Bt(A2),i0.forEach(function(h){return h.enable(0,1)}),n=0;n<t0.length;n+=3)Nt(y2,t0[n],t0[n+1]),Nt(y2,t0[n],t0[n+2])}else if(A0){var o=function h(){c.enable(),A0.removeEventListener("DOMContentLoaded",h)};A0.addEventListener("DOMContentLoaded",o)}}},c.config=function(a){"limitCallbacks"in a&&(Ac=!!a.limitCallbacks);var s=a.syncInterval;s&&clearInterval(Pt)||(Pt=s)&&setInterval(Oo,s),"ignoreMobileResize"in a&&(Tc=c.isTouch===1&&a.ignoreMobileResize),"autoRefreshEvents"in a&&(Bt(y2)||Bt(A2,a.autoRefreshEvents||"none"),$o=(a.autoRefreshEvents+"").indexOf("resize")===-1)},c.scrollerProxy=function(a,s){var i=$2(a),r=t0.indexOf(i),l=g6(i);~r&&t0.splice(r,l?6:2),s&&(l?r4.unshift(r0,s,b0,s,H3,s):r4.unshift(i,s))},c.clearMatchMedia=function(a){i0.forEach(function(s){return s._ctx&&s._ctx.query===a&&s._ctx.kill(!0,!0)})},c.isInViewport=function(a,s,i){var r=(L3(a)?$2(a):a).getBoundingClientRect(),l=r[i?m6:p6]*s||0;return i?r.right-l>0&&r.left+l<r0.innerWidth:r.bottom-l>0&&r.top+l<r0.innerHeight},c.positionInViewport=function(a,s,i){L3(a)&&(a=$2(a));var r=a.getBoundingClientRect(),l=r[i?m6:p6],n=s==null?l/2:s in te?te[s]*l:~s.indexOf("%")?parseFloat(s)*l/100:parseFloat(s)||0;return i?(r.left+n)/r0.innerWidth:(r.top+n)/r0.innerHeight},c.killAll=function(a){if(i0.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),a!==!0){var s=v6.killAll||[];v6={},s.forEach(function(i){return i()})}},c})();Q1.version="3.15.1";Q1.saveStyles=function(c){return c?j8(c).forEach(function(t){if(t&&t.style){var e=S3.indexOf(t);e>=0&&S3.splice(e,5),S3.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),R1.core.getCache(t),Vc())}}):S3};Q1.revert=function(c,t){return Gc(!c,t)};Q1.create=function(c,t){return new Q1(c,t)};Q1.refresh=function(c){return c?N8(!0):(i7||Q1.register())&&u6(!0)};Q1.update=function(c){return++t0.cache&&Y4(c===!0?2:0)};Q1.clearScrollMemory=uh;Q1.maxScroll=function(c,t){return w4(c,t?B2:r2)};Q1.getScrollFunc=function(c,t){return W4($2(c),t?B2:r2)};Q1.getById=function(c){return Fc[c]};Q1.getAll=function(){return i0.filter(function(c){return c.vars.id!=="ScrollSmoother"})};Q1.isScrolling=function(){return!!U3};Q1.snapDirectional=Uc;Q1.addEventListener=function(c,t){var e=v6[c]||(v6[c]=[]);~e.indexOf(t)||e.push(t)};Q1.removeEventListener=function(c,t){var e=v6[c],a=e&&e.indexOf(t);a>=0&&e.splice(a,1)};Q1.batch=function(c,t){var e=[],a={},s=t.interval||.016,i=t.batchMax||1e9,r=function(o,h){var p=[],u=[],m=R1.delayedCall(s,function(){h(p,u),p=[],u=[]}).pause();return function(d){p.length||m.restart(!0),p.push(d.trigger),u.push(d),i<=p.length&&m.progress(1)}},l;for(l in t)a[l]=l.substr(0,2)==="on"&&O2(t[l])&&l!=="onRefreshInit"?r(l,t[l]):t[l];return O2(i)&&(i=i(),A2(Q1,"refresh",function(){return i=t.batchMax()})),j8(c).forEach(function(n){var o={};for(l in a)o[l]=a[l];o.trigger=n,e.push(Q1.create(o))}),e};var jo=function(t,e,a,s){return e>s?t(s):e<0&&t(0),a>s?(s-e)/(a-e):a<0?e/(e-a):1},Hc=function c(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(t2.isTouch?" pinch-zoom":""):"none",t===H3&&c(b0,e)},Wt={auto:1,scroll:1},Lg=function(t){var e=t.event,a=t.target,s=t.axis,i=(e.changedTouches?e.changedTouches[0]:e).target,r=i._gsap||R1.core.getCache(i),l=N2(),n;if(!r._isScrollT||l-r._isScrollT>2e3){for(;i&&i!==b0&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Wt[(n=O3(i)).overflowY]||Wt[n.overflowX]));)i=i.parentNode;r._isScroll=i&&i!==a&&!g6(i)&&(Wt[(n=O3(i)).overflowY]||Wt[n.overflowX]),r._isScrollT=l}(r._isScroll||s==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},dh=function(t,e,a,s){return t2.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:s=s&&Lg,onPress:s,onDrag:s,onScroll:s,onEnable:function(){return a&&A2(A0,t2.eventTypes[0],Ko,!1,!0)},onDisable:function(){return y2(A0,t2.eventTypes[0],Ko,!0)}})},Hg=/(input|label|select|textarea)/i,Yo,Ko=function(t){var e=Hg.test(t.target.tagName);(e||Yo)&&(t._gsapAllow=!0,Yo=e)},Eg=function(t){h6(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,a=e.normalizeScrollX,s=e.momentum,i=e.allowNestedScroll,r=e.onRelease,l,n,o=$2(t.target)||H3,h=R1.core.globals().ScrollSmoother,p=h&&h.get(),u=E5&&(t.content&&$2(t.content)||p&&t.content!==!1&&!p.smooth()&&p.content()),m=W4(o,r2),d=W4(o,B2),z=1,g=(t2.isTouch&&r0.visualViewport?r0.visualViewport.scale*r0.visualViewport.width:r0.outerWidth)/r0.innerWidth,v=0,x=O2(s)?function(){return s(l)}:function(){return s||2.8},y,M,A=dh(o,t.type,!0,i),b=function(){return M=!1},f=b4,C=b4,H=function(){n=w4(o,r2),C=O8(E5?1:0,n),a&&(f=O8(0,w4(o,B2))),y=d6},L=function(){u._gsap.y=B8(parseFloat(u._gsap.y)+m.offset)+"px",u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(u._gsap.y)+", 0, 1)",m.offset=m.cacheID=0},F=function(){if(M){requestAnimationFrame(b);var K=B8(l.deltaY/2),G=C(m.v-K);if(u&&G!==m.v+m.offset){m.offset=G-m.v;var E=B8((parseFloat(u&&u._gsap.y)||0)-m.offset);u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+E+", 0, 1)",u._gsap.y=E+"px",m.cacheID=t0.cache,Y4()}return!0}m.offset&&L(),M=!0},k,V,D,O,W=function(){H(),k.isActive()&&k.vars.scrollY>n&&(m()>n?k.progress(1)&&m(n):k.resetTo("scrollY",n))};return u&&R1.set(u,{y:"+=0"}),t.ignoreCheck=function(B){return E5&&B.type==="touchmove"&&F(B)||z>1.05&&B.type!=="touchstart"||l.isGesturing||B.touches&&B.touches.length>1},t.onPress=function(){M=!1;var B=z;z=B8((r0.visualViewport&&r0.visualViewport.scale||1)/g),k.pause(),B!==z&&Hc(o,z>1.01?!0:a?!1:"x"),V=d(),D=m(),H(),y=d6},t.onRelease=t.onGestureStart=function(B,K){if(m.offset&&L(),!K)O.restart(!0);else{t0.cache++;var G=x(),E,u1;a&&(E=d(),u1=E+G*.05*-B.velocityX/.227,G*=jo(d,E,u1,w4(o,B2)),k.vars.scrollX=f(u1)),E=m(),u1=E+G*.05*-B.velocityY/.227,G*=jo(m,E,u1,w4(o,r2)),k.vars.scrollY=C(u1),k.invalidate().duration(G).play(.01),(E5&&k.vars.scrollY>=n||E>=n-1)&&R1.to({},{onUpdate:W,duration:G})}r&&r(B)},t.onWheel=function(){k._ts&&k.pause(),N2()-v>1e3&&(y=0,v=N2())},t.onChange=function(B,K,G,E,u1){if(d6!==y&&H(),K&&a&&d(f(E[2]===K?V+(B.startX-B.x):d()+K-E[1])),G){m.offset&&L();var M1=u1[2]===G,q1=M1?D+B.startY-B.y:m()+G-u1[1],Y=C(q1);M1&&q1!==Y&&(D+=Y-q1),m(Y)}(G||K)&&Y4()},t.onEnable=function(){Hc(o,a?!1:"x"),Q1.addEventListener("refresh",W),A2(r0,"resize",W),m.smooth&&(m.target.style.scrollBehavior="auto",m.smooth=d.smooth=!1),A.enable()},t.onDisable=function(){Hc(o,!0),y2(r0,"resize",W),Q1.removeEventListener("refresh",W),A.kill()},t.lockAxis=t.lockAxis!==!1,l=new t2(t),l.iOS=E5,E5&&!m()&&m(1),E5&&R1.ticker.add(b4),O=l._dc,k=R1.to(l,{ease:"power4",paused:!0,inherit:!1,scrollX:a?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:ph(m,m(),function(){return k.pause()})},onUpdate:Y4,onComplete:O.vars.onComplete}),l};Q1.sort=function(c){if(O2(c))return i0.sort(c);var t=r0.pageYOffset||0;return Q1.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+r0.innerHeight}),i0.sort(c||function(e,a){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((a.vars.containerAnimation?1e6:a._sortY)+(a.vars.refreshPriority||0)*-1e6)})};Q1.observe=function(c){return new t2(c)};Q1.normalizeScroll=function(c){if(typeof c>"u")return Q2;if(c===!0&&Q2)return Q2.enable();if(c===!1){Q2&&Q2.kill(),Q2=c;return}var t=c instanceof t2?c:Eg(c);return Q2&&Q2.target===t.target&&Q2.kill(),g6(t.target)&&(Q2=t),t};Q1.core={_getVelocityProp:Dt,_inputObserver:dh,_scrollers:t0,_proxies:r4,bridge:{ss:function(){U3||f6("scrollStart"),U3=N2()},ref:function(){return I2}}};ah()&&R1.registerPlugin(Q1);var uu=0,Fi=1,mu=2;var I9=1,pu=2,J7=3,K3=0,l3=1,z3=2,T6=0,$7=1,Ri=2,Di=3,Pi=4,du=5;var V6=100,gu=101,vu=102,fu=103,zu=104,xu=200,Mu=201,bu=202,wu=203,Zi=204,Bi=205,Cu=206,yu=207,Au=208,_u=209,Su=210,Lu=211,Hu=212,Eu=213,Tu=214,Pe=0,Ze=1,Be=2,H7=3,Ie=4,Ne=5,Oe=6,Ue=7,Ii=0,Vu=1,ku=2,E4=0,Ni=1,Oi=2,Ui=3,Gi=4,qi=5,Wi=6,Xi=7,bi="attached",Fu="detached",ji=300,u5=301,O5=302,N9=303,O9=304,P5=1e3,q3=1001,E7=1002,P0=1003,Q7=1004;var U9=1005;var x2=1006,da=1007;var T4=1008;var x3=1009,Yi=1010,Ki=1011,t8=1012,ga=1013,m4=1014,n3=1015,p4=1016,va=1017,fa=1018,k6=1020,Ji=35902,$i=35899,Qi=1021,tr=1022,J3=1023,_4=1026,V4=1027,za=1028,xa=1029,U5=1030,Ma=1031;var ba=1033,G9=33776,q9=33777,W9=33778,X9=33779,wa=35840,Ca=35841,ya=35842,Aa=35843,_a=36196,Sa=37492,La=37496,Ha=37488,Ea=37489,j9=37490,Ta=37491,Va=37808,ka=37809,Fa=37810,Ra=37811,Da=37812,Pa=37813,Za=37814,Ba=37815,Ia=37816,Na=37817,Oa=37818,Ua=37819,Ga=37820,qa=37821,Wa=36492,Xa=36494,ja=36495,Ya=36283,Ka=36284,Y9=36285,Ja=36286;var C6=2300,y6=2301,Re=2302,wi=2303,Ci=2400,yi=2401,Ai=2402,Ru=2500;var er=0,K9=1,e8=2,Du=3200;var $a=0,Pu=1,m5="",s2="srgb",s3="srgb-linear",p9="linear",w0="srgb";var De=7680;var Zu=519,Bu=512,Iu=513,Nu=514,ar=515,Ou=516,Uu=517,sr=518,cr=519,ir=35044;var rr="300 es",W3=2e3,T7=2001;function Tg(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}var Vg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vg.Float16Array=Float16Array);function kg(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function V7(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}function Gu(){let c=V7("canvas");return c.style.display="block",c}var gh={},k7=null;function d9(...c){let t="THREE."+c.shift();k7?k7("log",t,...c):console.log(t,...c)}function qu(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function O1(...c){c=qu(c);let t="THREE."+c.shift();if(k7)k7("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}function G1(...c){c=qu(c);let t="THREE."+c.shift();if(k7)k7("error",t,...c);else{let e=c[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...c)}}function X3(...c){let t=c.join(" ");t in gh||(gh[t]=!0,O1(...c))}function Wu(c,t,e){return new Promise(function(a,s){function i(){switch(c.clientWaitSync(t,c.SYNC_FLUSH_COMMANDS_BIT,0)){case c.WAIT_FAILED:s();break;case c.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:a()}}setTimeout(i,e)})}var Xu={[Pe]:Pe,[Be]:Oe,[Ie]:Ie,[H7]:Ne,[Ze]:Ze,[Oe]:Be,[Ue]:Ue,[Ne]:H7},S4=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(e)===-1&&a[t].push(e)}hasEventListener(t,e){let a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(e)!==-1}removeEventListener(t,e){let a=this._listeners;if(a===void 0)return;let s=a[t];if(s!==void 0){let i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let a=e[t.type];if(a!==void 0){t.target=this;let s=a.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,t);t.target=null}}},U2=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vh=1234567,o9=Math.PI/180,A6=180/Math.PI;function k4(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(U2[c&255]+U2[c>>8&255]+U2[c>>16&255]+U2[c>>24&255]+"-"+U2[t&255]+U2[t>>8&255]+"-"+U2[t>>16&15|64]+U2[t>>24&255]+"-"+U2[e&63|128]+U2[e>>8&255]+"-"+U2[e>>16&255]+U2[e>>24&255]+U2[a&255]+U2[a>>8&255]+U2[a>>16&255]+U2[a>>24&255]).toLowerCase()}function e0(c,t,e){return Math.max(t,Math.min(e,c))}function lr(c,t){return(c%t+t)%t}function Fg(c,t,e,a,s){return a+(c-t)*(s-a)/(e-t)}function Rg(c,t,e){return c!==t?(e-c)/(t-c):0}function h9(c,t,e){return(1-e)*c+e*t}function Dg(c,t,e,a){return h9(c,t,1-Math.exp(-e*a))}function Pg(c,t=1){return t-Math.abs(lr(c,t*2)-t)}function Zg(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*(3-2*c))}function Bg(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*c*(c*(c*6-15)+10))}function Ig(c,t){return c+Math.floor(Math.random()*(t-c+1))}function Ng(c,t){return c+Math.random()*(t-c)}function Og(c){return c*(.5-Math.random())}function Ug(c){c!==void 0&&(vh=c);let t=vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gg(c){return c*o9}function qg(c){return c*A6}function Wg(c){return c>0&&Number.isInteger(c)&&2**Math.round(Math.log2(c))===c}function Xg(c){return Math.pow(2,Math.ceil(Math.log2(c)))}function J9(c){return Math.pow(2,Math.floor(Math.log2(c)))}function jg(c,t,e,a,s){let i=Math.cos,r=Math.sin,l=i(e/2),n=r(e/2),o=i((t+a)/2),h=r((t+a)/2),p=i((t-a)/2),u=r((t-a)/2),m=i((a-t)/2),d=r((a-t)/2);switch(s){case"XYX":c.set(l*h,n*p,n*u,l*o);break;case"YZY":c.set(n*u,l*h,n*p,l*o);break;case"ZXZ":c.set(n*p,n*u,l*h,l*o);break;case"XZX":c.set(l*h,n*d,n*m,l*o);break;case"YXY":c.set(n*m,l*h,n*d,l*o);break;case"ZYZ":c.set(n*d,n*m,l*h,l*o);break;default:O1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qa(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nr(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=Qa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/e,-1)}function or(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=Qa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*e)}var ts={DEG2RAD:o9,RAD2DEG:A6,generateUUID:k4,clamp:e0,euclideanModulo:lr,mapLinear:Fg,inverseLerp:Rg,lerp:h9,damp:Dg,pingpong:Pg,smoothstep:Zg,smootherstep:Bg,randInt:Ig,randFloat:Ng,randFloatSpread:Og,seededRandom:Ug,degToRad:Gg,radToDeg:qg,isPowerOfTwo:Wg,ceilPowerOfTwo:Xg,floorPowerOfTwo:J9,setQuaternionFromProperEuler:jg,normalize:or,denormalize:nr},V1=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,a=this.y,s=t.elements;return this.x=s[0]*e+s[3]*a+s[6],this.y=s[1]*e+s[4]*a+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=e0(this.x,t.x,e.x),this.y=e0(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=e0(this.x,t,e),this.y=e0(this.y,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(e0(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos(e0(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y;return e*e+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let a=Math.cos(e),s=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*a-r*s+t.x,this.y=i*s+r*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},k3=class{constructor(t=0,e=0,a=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=a,this._w=s}static slerpFlat(t,e,a,s,i,r,l){let n=a[s+0],o=a[s+1],h=a[s+2],p=a[s+3],u=i[r+0],m=i[r+1],d=i[r+2],z=i[r+3];if(p!==z||n!==u||o!==m||h!==d){let g=n*u+o*m+h*d+p*z;g<0&&(u=-u,m=-m,d=-d,z=-z,g=-g);let v=1-l;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);v=Math.sin(v*x)/y,l=Math.sin(l*x)/y,n=n*v+u*l,o=o*v+m*l,h=h*v+d*l,p=p*v+z*l}else{n=n*v+u*l,o=o*v+m*l,h=h*v+d*l,p=p*v+z*l;let x=1/Math.sqrt(n*n+o*o+h*h+p*p);n*=x,o*=x,h*=x,p*=x}}t[e]=n,t[e+1]=o,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,a,s,i,r){let l=a[s],n=a[s+1],o=a[s+2],h=a[s+3],p=i[r],u=i[r+1],m=i[r+2],d=i[r+3];return t[e]=l*d+h*p+n*m-o*u,t[e+1]=n*d+h*u+o*p-l*m,t[e+2]=o*d+h*m+l*u-n*p,t[e+3]=h*d-l*p-n*u-o*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,a,s){return this._x=t,this._y=e,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let a=t._x,s=t._y,i=t._z,r=t._order,l=Math.cos,n=Math.sin,o=l(a/2),h=l(s/2),p=l(i/2),u=n(a/2),m=n(s/2),d=n(i/2);switch(r){case"XYZ":this._x=u*h*p+o*m*d,this._y=o*m*p-u*h*d,this._z=o*h*d+u*m*p,this._w=o*h*p-u*m*d;break;case"YXZ":this._x=u*h*p+o*m*d,this._y=o*m*p-u*h*d,this._z=o*h*d-u*m*p,this._w=o*h*p+u*m*d;break;case"ZXY":this._x=u*h*p-o*m*d,this._y=o*m*p+u*h*d,this._z=o*h*d+u*m*p,this._w=o*h*p-u*m*d;break;case"ZYX":this._x=u*h*p-o*m*d,this._y=o*m*p+u*h*d,this._z=o*h*d-u*m*p,this._w=o*h*p+u*m*d;break;case"YZX":this._x=u*h*p+o*m*d,this._y=o*m*p+u*h*d,this._z=o*h*d-u*m*p,this._w=o*h*p-u*m*d;break;case"XZY":this._x=u*h*p-o*m*d,this._y=o*m*p-u*h*d,this._z=o*h*d+u*m*p,this._w=o*h*p+u*m*d;break;default:O1("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let a=e/2,s=Math.sin(a);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,a=e[0],s=e[4],i=e[8],r=e[1],l=e[5],n=e[9],o=e[2],h=e[6],p=e[10],u=a+l+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-n)*m,this._y=(i-o)*m,this._z=(r-s)*m}else if(a>l&&a>p){let m=2*Math.sqrt(1+a-l-p);this._w=(h-n)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(i+o)/m}else if(l>p){let m=2*Math.sqrt(1+l-a-p);this._w=(i-o)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(n+h)/m}else{let m=2*Math.sqrt(1+p-a-l);this._w=(r-s)/m,this._x=(i+o)/m,this._y=(n+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let a=t.dot(e)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(e0(this.dot(t),-1,1)))}rotateTowards(t,e){let a=this.angleTo(t);if(a===0)return this;let s=Math.min(1,e/a);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let a=t._x,s=t._y,i=t._z,r=t._w,l=e._x,n=e._y,o=e._z,h=e._w;return this._x=a*h+r*l+s*o-i*n,this._y=s*h+r*n+i*l-a*o,this._z=i*h+r*o+a*n-s*l,this._w=r*h-a*l-s*n-i*o,this._onChangeCallback(),this}slerp(t,e){let a=t._x,s=t._y,i=t._z,r=t._w,l=this.dot(t);l<0&&(a=-a,s=-s,i=-i,r=-r,l=-l);let n=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);n=Math.sin(n*o)/h,e=Math.sin(e*o)/h,this._x=this._x*n+a*e,this._y=this._y*n+s*e,this._z=this._z*n+i*e,this._w=this._w*n+r*e,this._onChangeCallback()}else this._x=this._x*n+a*e,this._y=this._y*n+s*e,this._z=this._z*n+i*e,this._w=this._w*n+r*e,this.normalize();return this}slerpQuaternions(t,e,a){return this.copy(t).slerp(e,a)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),i=Math.sqrt(a);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,a=0){this.x=t,this.y=e,this.z=a}set(t,e,a){return a===void 0&&(a=this.z),this.x=t,this.y=e,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,a=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*a+i[6]*s,this.y=i[1]*e+i[4]*a+i[7]*s,this.z=i[2]*e+i[5]*a+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,a=this.y,s=this.z,i=t.elements,r=1/(i[3]*e+i[7]*a+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*a+i[8]*s+i[12])*r,this.y=(i[1]*e+i[5]*a+i[9]*s+i[13])*r,this.z=(i[2]*e+i[6]*a+i[10]*s+i[14])*r,this}applyQuaternion(t){let e=this.x,a=this.y,s=this.z,i=t.x,r=t.y,l=t.z,n=t.w,o=2*(r*s-l*a),h=2*(l*e-i*s),p=2*(i*a-r*e);return this.x=e+n*o+r*p-l*h,this.y=a+n*h+l*o-i*p,this.z=s+n*p+i*h-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,a=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*a+i[8]*s,this.y=i[1]*e+i[5]*a+i[9]*s,this.z=i[2]*e+i[6]*a+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=e0(this.x,t.x,e.x),this.y=e0(this.y,t.y,e.y),this.z=e0(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=e0(this.x,t,e),this.y=e0(this.y,t,e),this.z=e0(this.z,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(e0(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let a=t.x,s=t.y,i=t.z,r=e.x,l=e.y,n=e.z;return this.x=s*n-i*l,this.y=i*r-a*n,this.z=a*l-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let a=t.dot(this)/e;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos(e0(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y,s=this.z-t.z;return e*e+a*a+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,a){let s=Math.sin(e)*t;return this.x=s*Math.sin(a),this.y=Math.cos(e)*t,this.z=s*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,a){return this.x=t*Math.sin(e),this.y=a,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=a,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,a=Math.sqrt(1-e*e);return this.x=a*Math.cos(t),this.y=e,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new Z,fh=new k3,K1=class{static{this.prototype.isMatrix3=!0}constructor(t,e,a,s,i,r,l,n,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,a,s,i,r,l,n,o)}set(t,e,a,s,i,r,l,n,o){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=i,h[5]=n,h[6]=a,h[7]=r,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],this}extractBasis(t,e,a){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,s=e.elements,i=this.elements,r=a[0],l=a[3],n=a[6],o=a[1],h=a[4],p=a[7],u=a[2],m=a[5],d=a[8],z=s[0],g=s[3],v=s[6],x=s[1],y=s[4],M=s[7],A=s[2],b=s[5],f=s[8];return i[0]=r*z+l*x+n*A,i[3]=r*g+l*y+n*b,i[6]=r*v+l*M+n*f,i[1]=o*z+h*x+p*A,i[4]=o*g+h*y+p*b,i[7]=o*v+h*M+p*f,i[2]=u*z+m*x+d*A,i[5]=u*g+m*y+d*b,i[8]=u*v+m*M+d*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],r=t[4],l=t[5],n=t[6],o=t[7],h=t[8];return e*r*h-e*l*o-a*i*h+a*l*n+s*i*o-s*r*n}invert(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],r=t[4],l=t[5],n=t[6],o=t[7],h=t[8],p=h*r-l*o,u=l*n-h*i,m=o*i-r*n,d=e*p+a*u+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let z=1/d;return t[0]=p*z,t[1]=(s*o-h*a)*z,t[2]=(l*a-s*r)*z,t[3]=u*z,t[4]=(h*e-s*n)*z,t[5]=(s*i-l*e)*z,t[6]=m*z,t[7]=(a*n-o*e)*z,t[8]=(r*e-a*i)*z,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,a,s,i,r,l){let n=Math.cos(i),o=Math.sin(i);return this.set(a*n,a*o,-a*(n*r+o*l)+r+t,-s*o,s*n,-s*(-o*r+n*l)+l+e,0,0,1),this}scale(t,e){return X3("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return X3("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return X3("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,a,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,a=t.elements;for(let s=0;s<9;s++)if(e[s]!==a[s])return!1;return!0}fromArray(t,e=0){for(let a=0;a<9;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new K1,zh=new K1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new K1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yg(){let c={enabled:!0,workingColorSpace:s3,spaces:{},convert:function(s,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===w0&&(s.r=a5(s.r),s.g=a5(s.g),s.b=a5(s.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===w0&&(s.r=L7(s.r),s.g=L7(s.g),s.b=L7(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===m5?p9:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],a=[.3127,.329];return c.define({[s3]:{primaries:t,whitePoint:a,transfer:p9,toXYZ:zh,fromXYZ:xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:s2},outputColorSpaceConfig:{drawingBufferColorSpace:s2}},[s2]:{primaries:t,whitePoint:a,transfer:w0,toXYZ:zh,fromXYZ:xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:s2}}}),c}var l0=Yg();function a5(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function L7(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var h7,Ge=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{h7===void 0&&(h7=V7("canvas")),h7.width=t.width,h7.height=t.height;let s=h7.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),a=h7}return a.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=V7("canvas");e.width=t.width,e.height=t.height;let a=e.getContext("2d");a.drawImage(t,0,0,t.width,t.height);let s=a.getImageData(0,0,t.width,t.height),i=s.data;for(let r=0;r<i.length;r++)i[r]=a5(i[r]/255)*255;return a.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let a=0;a<e.length;a++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[a]=Math.floor(a5(e[a]/255)*255):e[a]=a5(e[a]);return{data:e,width:t.width,height:t.height}}else return O1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kg=0,F7=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=k4(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?i.push(Xc(s[r].image)):i.push(Xc(s[r]))}else i=Xc(s);a.url=i}return e||(t.images[this.uuid]=a),a}};function Xc(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?Ge.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(O1("Texture: Unable to serialize Texture."),{})}var Jg=0,jc=new Z,M2=class c extends S4{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,a=q3,s=q3,i=x2,r=T4,l=J3,n=x3,o=c.DEFAULT_ANISOTROPY,h=m5){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=k4(),this.name="",this.source=new F7(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=i,this.minFilter=r,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=n,this.offset=new V1(0,0),this.repeat=new V1(1,1),this.center=new V1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K1,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let a=t[e];if(a===void 0){O1(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){O1(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&a&&s.isVector2&&a.isVector2||s&&a&&s.isVector3&&a.isVector3||s&&a&&s.isMatrix3&&a.isMatrix3?s.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),e||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ji)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case P5:t.x=t.x-Math.floor(t.x);break;case q3:t.x=t.x<0?0:1;break;case E7:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case P5:t.y=t.y-Math.floor(t.y);break;case q3:t.y=t.y<0?0:1;break;case E7:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};M2.DEFAULT_IMAGE=null;M2.DEFAULT_MAPPING=ji;M2.DEFAULT_ANISOTROPY=1;var f0=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,a=0,s=1){this.x=t,this.y=e,this.z=a,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,a,s){return this.x=t,this.y=e,this.z=a,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,a=this.y,s=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*a+r[8]*s+r[12]*i,this.y=r[1]*e+r[5]*a+r[9]*s+r[13]*i,this.z=r[2]*e+r[6]*a+r[10]*s+r[14]*i,this.w=r[3]*e+r[7]*a+r[11]*s+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=e0(t.w,-1,1);this.w=2*Math.acos(e);let a=Math.sqrt(1-e*e);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/a,this.y=t.y/a,this.z=t.z/a),this}setAxisAngleFromRotationMatrix(t){let e,a,s,i,n=t.elements,o=n[0],h=n[4],p=n[8],u=n[1],m=n[5],d=n[9],z=n[2],g=n[6],v=n[10];if(Math.abs(h-u)<.01&&Math.abs(p-z)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+z)<.1&&Math.abs(d+g)<.1&&Math.abs(o+m+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(o+1)/2,M=(m+1)/2,A=(v+1)/2,b=(h+u)/4,f=(p+z)/4,C=(d+g)/4;return y>M&&y>A?y<.01?(a=0,s=.707106781,i=.707106781):(a=Math.sqrt(y),s=b/a,i=f/a):M>A?M<.01?(a=.707106781,s=0,i=.707106781):(s=Math.sqrt(M),a=b/s,i=C/s):A<.01?(a=.707106781,s=.707106781,i=0):(i=Math.sqrt(A),a=f/i,s=C/i),this.set(a,s,i,e),this}let x=Math.sqrt((g-d)*(g-d)+(p-z)*(p-z)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-d)/x,this.y=(p-z)/x,this.z=(u-h)/x,this.w=Math.acos((o+m+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=e0(this.x,t.x,e.x),this.y=e0(this.y,t.y,e.y),this.z=e0(this.z,t.z,e.z),this.w=e0(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=e0(this.x,t,e),this.y=e0(this.y,t,e),this.z=e0(this.z,t,e),this.w=e0(this.w,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(e0(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this.w=t.w+(e.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qe=class extends S4{constructor(t=1,e=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:x2,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=a.depth,this.scissor=new f0(0,0,t,e),this.scissorTest=!1,this.viewport=new f0(0,0,t,e),this.textures=[];let s=a.count;for(let i=0;i<s;i++)this.textures[i]=new M2({width:t,height:e,depth:a.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:x2,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,a=1){if(this.width!==t||this.height!==e||this.depth!==a){this.width=t,this.height=e,this.depth=a;for(let i=0,r=this.textures.length;i<r;i++){let l=this.textures[i],n=l.images?l.images[0]:l.image;n.width=t,n.height=e,n.depth=a,l.isData3DTexture!==!0&&(l.isArrayTexture=n.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=a),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,a=t.textures.length;e<a;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new F7(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},c3=class extends qe{constructor(t=1,e=1,a={}){super(t,e,a),this.isWebGLRenderTarget=!0}},g9=class extends M2{constructor(t=null,e=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:a,depth:s},this.magFilter=P0,this.minFilter=P0,this.wrapR=q3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var We=class extends M2{constructor(t=null,e=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:a,depth:s},this.magFilter=P0,this.minFilter=P0,this.wrapR=q3,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var J1=class c{static{this.prototype.isMatrix4=!0}constructor(t,e,a,s,i,r,l,n,o,h,p,u,m,d,z,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,a,s,i,r,l,n,o,h,p,u,m,d,z,g)}set(t,e,a,s,i,r,l,n,o,h,p,u,m,d,z,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=a,v[12]=s,v[1]=i,v[5]=r,v[9]=l,v[13]=n,v[2]=o,v[6]=h,v[10]=p,v[14]=u,v[3]=m,v[7]=d,v[11]=z,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],e[9]=a[9],e[10]=a[10],e[11]=a[11],e[12]=a[12],e[13]=a[13],e[14]=a[14],e[15]=a[15],this}copyPosition(t){let e=this.elements,a=t.elements;return e[12]=a[12],e[13]=a[13],e[14]=a[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,a){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,e,a){return this.set(t.x,e.x,a.x,0,t.y,e.y,a.y,0,t.z,e.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,a=t.elements,s=1/u7.setFromMatrixColumn(t,0).length(),i=1/u7.setFromMatrixColumn(t,1).length(),r=1/u7.setFromMatrixColumn(t,2).length();return e[0]=a[0]*s,e[1]=a[1]*s,e[2]=a[2]*s,e[3]=0,e[4]=a[4]*i,e[5]=a[5]*i,e[6]=a[6]*i,e[7]=0,e[8]=a[8]*r,e[9]=a[9]*r,e[10]=a[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,a=t.x,s=t.y,i=t.z,r=Math.cos(a),l=Math.sin(a),n=Math.cos(s),o=Math.sin(s),h=Math.cos(i),p=Math.sin(i);if(t.order==="XYZ"){let u=r*h,m=r*p,d=l*h,z=l*p;e[0]=n*h,e[4]=-n*p,e[8]=o,e[1]=m+d*o,e[5]=u-z*o,e[9]=-l*n,e[2]=z-u*o,e[6]=d+m*o,e[10]=r*n}else if(t.order==="YXZ"){let u=n*h,m=n*p,d=o*h,z=o*p;e[0]=u+z*l,e[4]=d*l-m,e[8]=r*o,e[1]=r*p,e[5]=r*h,e[9]=-l,e[2]=m*l-d,e[6]=z+u*l,e[10]=r*n}else if(t.order==="ZXY"){let u=n*h,m=n*p,d=o*h,z=o*p;e[0]=u-z*l,e[4]=-r*p,e[8]=d+m*l,e[1]=m+d*l,e[5]=r*h,e[9]=z-u*l,e[2]=-r*o,e[6]=l,e[10]=r*n}else if(t.order==="ZYX"){let u=r*h,m=r*p,d=l*h,z=l*p;e[0]=n*h,e[4]=d*o-m,e[8]=u*o+z,e[1]=n*p,e[5]=z*o+u,e[9]=m*o-d,e[2]=-o,e[6]=l*n,e[10]=r*n}else if(t.order==="YZX"){let u=r*n,m=r*o,d=l*n,z=l*o;e[0]=n*h,e[4]=z-u*p,e[8]=d*p+m,e[1]=p,e[5]=r*h,e[9]=-l*h,e[2]=-o*h,e[6]=m*p+d,e[10]=u-z*p}else if(t.order==="XZY"){let u=r*n,m=r*o,d=l*n,z=l*o;e[0]=n*h,e[4]=-p,e[8]=o*h,e[1]=u*p+z,e[5]=r*h,e[9]=m*p-d,e[2]=d*p-m,e[6]=l*h,e[10]=z*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($g,t,Qg)}lookAt(t,e,a){let s=this.elements;return E3.subVectors(t,e),E3.lengthSq()===0&&(E3.z=1),E3.normalize(),V5.crossVectors(a,E3),V5.lengthSq()===0&&(Math.abs(a.z)===1?E3.x+=1e-4:E3.z+=1e-4,E3.normalize(),V5.crossVectors(a,E3)),V5.normalize(),ae.crossVectors(E3,V5),s[0]=V5.x,s[4]=ae.x,s[8]=E3.x,s[1]=V5.y,s[5]=ae.y,s[9]=E3.y,s[2]=V5.z,s[6]=ae.z,s[10]=E3.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,s=e.elements,i=this.elements,r=a[0],l=a[4],n=a[8],o=a[12],h=a[1],p=a[5],u=a[9],m=a[13],d=a[2],z=a[6],g=a[10],v=a[14],x=a[3],y=a[7],M=a[11],A=a[15],b=s[0],f=s[4],C=s[8],H=s[12],L=s[1],F=s[5],k=s[9],V=s[13],D=s[2],O=s[6],W=s[10],B=s[14],K=s[3],G=s[7],E=s[11],u1=s[15];return i[0]=r*b+l*L+n*D+o*K,i[4]=r*f+l*F+n*O+o*G,i[8]=r*C+l*k+n*W+o*E,i[12]=r*H+l*V+n*B+o*u1,i[1]=h*b+p*L+u*D+m*K,i[5]=h*f+p*F+u*O+m*G,i[9]=h*C+p*k+u*W+m*E,i[13]=h*H+p*V+u*B+m*u1,i[2]=d*b+z*L+g*D+v*K,i[6]=d*f+z*F+g*O+v*G,i[10]=d*C+z*k+g*W+v*E,i[14]=d*H+z*V+g*B+v*u1,i[3]=x*b+y*L+M*D+A*K,i[7]=x*f+y*F+M*O+A*G,i[11]=x*C+y*k+M*W+A*E,i[15]=x*H+y*V+M*B+A*u1,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[4],s=t[8],i=t[12],r=t[1],l=t[5],n=t[9],o=t[13],h=t[2],p=t[6],u=t[10],m=t[14],d=t[3],z=t[7],g=t[11],v=t[15],x=n*m-o*u,y=l*m-o*p,M=l*u-n*p,A=r*m-o*h,b=r*u-n*h,f=r*p-l*h;return e*(z*x-g*y+v*M)-a*(d*x-g*A+v*b)+s*(d*y-z*A+v*f)-i*(d*M-z*b+g*f)}determinantAffine(){let t=this.elements,e=t[0],a=t[4],s=t[8],i=t[1],r=t[5],l=t[9],n=t[2],o=t[6],h=t[10];return e*(r*h-l*o)-a*(i*h-l*n)+s*(i*o-r*n)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,a){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=a),this}invert(){let t=this.elements,e=t[0],a=t[1],s=t[2],i=t[3],r=t[4],l=t[5],n=t[6],o=t[7],h=t[8],p=t[9],u=t[10],m=t[11],d=t[12],z=t[13],g=t[14],v=t[15],x=e*l-a*r,y=e*n-s*r,M=e*o-i*r,A=a*n-s*l,b=a*o-i*l,f=s*o-i*n,C=h*z-p*d,H=h*g-u*d,L=h*v-m*d,F=p*g-u*z,k=p*v-m*z,V=u*v-m*g,D=x*V-y*k+M*F+A*L-b*H+f*C;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(l*V-n*k+o*F)*O,t[1]=(s*k-a*V-i*F)*O,t[2]=(z*f-g*b+v*A)*O,t[3]=(u*b-p*f-m*A)*O,t[4]=(n*L-r*V-o*H)*O,t[5]=(e*V-s*L+i*H)*O,t[6]=(g*M-d*f-v*y)*O,t[7]=(h*f-u*M+m*y)*O,t[8]=(r*k-l*L+o*C)*O,t[9]=(a*L-e*k-i*C)*O,t[10]=(d*b-z*M+v*x)*O,t[11]=(p*M-h*b-m*x)*O,t[12]=(l*H-r*F-n*C)*O,t[13]=(e*F-a*H+s*C)*O,t[14]=(z*y-d*A-g*x)*O,t[15]=(h*A-p*y+u*x)*O,this}scale(t){let e=this.elements,a=t.x,s=t.y,i=t.z;return e[0]*=a,e[4]*=s,e[8]*=i,e[1]*=a,e[5]*=s,e[9]*=i,e[2]*=a,e[6]*=s,e[10]*=i,e[3]*=a,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,a,s))}makeTranslation(t,e,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,a,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,e,-a,0,0,a,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,0,a,0,0,1,0,0,-a,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,0,a,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let a=Math.cos(e),s=Math.sin(e),i=1-a,r=t.x,l=t.y,n=t.z,o=i*r,h=i*l;return this.set(o*r+a,o*l-s*n,o*n+s*l,0,o*l+s*n,h*l+a,h*n-s*r,0,o*n-s*l,h*n+s*r,i*n*n+a,0,0,0,0,1),this}makeScale(t,e,a){return this.set(t,0,0,0,0,e,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,e,a,s,i,r){return this.set(1,a,i,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,a){let s=this.elements,i=e._x,r=e._y,l=e._z,n=e._w,o=i+i,h=r+r,p=l+l,u=i*o,m=i*h,d=i*p,z=r*h,g=r*p,v=l*p,x=n*o,y=n*h,M=n*p,A=a.x,b=a.y,f=a.z;return s[0]=(1-(z+v))*A,s[1]=(m+M)*A,s[2]=(d-y)*A,s[3]=0,s[4]=(m-M)*b,s[5]=(1-(u+v))*b,s[6]=(g+x)*b,s[7]=0,s[8]=(d+y)*f,s[9]=(g-x)*f,s[10]=(1-(u+z))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,a){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let i=this.determinantAffine();if(i===0)return a.set(1,1,1),e.identity(),this;let r=u7.set(s[0],s[1],s[2]).length(),l=u7.set(s[4],s[5],s[6]).length(),n=u7.set(s[8],s[9],s[10]).length();i<0&&(r=-r),l4.copy(this);let o=1/r,h=1/l,p=1/n;return l4.elements[0]*=o,l4.elements[1]*=o,l4.elements[2]*=o,l4.elements[4]*=h,l4.elements[5]*=h,l4.elements[6]*=h,l4.elements[8]*=p,l4.elements[9]*=p,l4.elements[10]*=p,e.setFromRotationMatrix(l4),a.x=r,a.y=l,a.z=n,this}makePerspective(t,e,a,s,i,r,l=W3,n=!1){let o=this.elements,h=2*i/(e-t),p=2*i/(a-s),u=(e+t)/(e-t),m=(a+s)/(a-s),d,z;if(n)d=i/(r-i),z=r*i/(r-i);else if(l===W3)d=-(r+i)/(r-i),z=-2*r*i/(r-i);else if(l===T7)d=-r/(r-i),z=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=p,o[9]=m,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=z,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,a,s,i,r,l=W3,n=!1){let o=this.elements,h=2/(e-t),p=2/(a-s),u=-(e+t)/(e-t),m=-(a+s)/(a-s),d,z;if(n)d=1/(r-i),z=r/(r-i);else if(l===W3)d=-2/(r-i),z=-(r+i)/(r-i);else if(l===T7)d=-1/(r-i),z=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=p,o[9]=0,o[13]=m,o[2]=0,o[6]=0,o[10]=d,o[14]=z,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,a=t.elements;for(let s=0;s<16;s++)if(e[s]!==a[s])return!1;return!0}fromArray(t,e=0){for(let a=0;a<16;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t[e+9]=a[9],t[e+10]=a[10],t[e+11]=a[11],t[e+12]=a[12],t[e+13]=a[13],t[e+14]=a[14],t[e+15]=a[15],t}},u7=new Z,l4=new J1,$g=new Z(0,0,0),Qg=new Z(1,1,1),V5=new Z,ae=new Z,E3=new Z,Mh=new J1,bh=new k3,s5=class c{constructor(t=0,e=0,a=0,s=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=a,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,a,s=this._order){return this._x=t,this._y=e,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,a=!0){let s=t.elements,i=s[0],r=s[4],l=s[8],n=s[1],o=s[5],h=s[9],p=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(e0(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-e0(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(n,o)):(this._y=Math.atan2(-p,i),this._z=0);break;case"ZXY":this._x=Math.asin(e0(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(n,i));break;case"ZYX":this._y=Math.asin(-e0(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(n,i)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(e0(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-p,i)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-e0(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(l,i)):(this._x=Math.atan2(-h,m),this._y=0);break;default:O1("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,a){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,a)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};s5.DEFAULT_ORDER="XYZ";var R7=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tv=0,wh=new Z,m7=new k3,K4=new J1,se=new Z,K8=new Z,ev=new Z,av=new k3,Ch=new Z(1,0,0),yh=new Z(0,1,0),Ah=new Z(0,0,1),_h={type:"added"},sv={type:"removed"},p7={type:"childadded",child:null},Yc={type:"childremoved",child:null},Kc=!0,Jc=!0,e2=class c extends S4{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=k4(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new Z,e=new s5,a=new k3,s=new Z(1,1,1);function i(){a.setFromEuler(e,!1)}function r(){e.setFromQuaternion(a,void 0,!1)}e._onChange(i),a._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new J1},normalMatrix:{value:new K1}}),this.matrix=new J1,this.matrixWorld=new J1,this.matrixAutoUpdate=Kc,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new R7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return m7.setFromAxisAngle(t,e),this.quaternion.multiply(m7),this}rotateOnWorldAxis(t,e){return m7.setFromAxisAngle(t,e),this.quaternion.premultiply(m7),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(K4.copy(this.matrixWorld).invert())}lookAt(t,e,a){t.isVector3?se.copy(t):se.set(t,e,a);let s=this.parent;this.updateWorldMatrix(!0,!1),K8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?K4.lookAt(K8,se,this.up):K4.lookAt(se,K8,this.up),this.quaternion.setFromRotationMatrix(K4),s&&(K4.extractRotation(s.matrixWorld),m7.setFromRotationMatrix(K4),this.quaternion.premultiply(m7.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(G1("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),p7.child=t,this.dispatchEvent(p7),p7.child=null):G1("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sv),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),K4.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),K4.multiply(t.parent.matrixWorld)),t.applyMatrix4(K4),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),p7.child=t,this.dispatchEvent(p7),p7.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let a=0,s=this.children.length;a<s;a++){let r=this.children[a].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,a=[]){this[t]===e&&a.push(this);let s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].getObjectsByProperty(t,e,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(K8,t,ev),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(K8,av,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,a=t.y,s=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*a-i[8]*s,i[13]+=a-i[1]*e-i[5]*a-i[9]*s,i[14]+=s-i[2]*e-i[6]*a-i[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let a=0,s=e.length;a<s;a++)e[a].updateMatrixWorld(t)}updateWorldMatrix(t,e,a=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),e===!0){let i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateWorldMatrix(!1,!0,a)}return a}toJSON(t){let e=t===void 0||typeof t=="string",a={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(l,n){return l[n.uuid]===void 0&&(l[n.uuid]=n.toJSON(t)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let n=l.shapes;if(Array.isArray(n))for(let o=0,h=n.length;o<h;o++){let p=n[o];i(t.shapes,p)}else i(t.shapes,n)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let n=0,o=this.material.length;n<o;n++)l.push(i(t.materials,this.material[n]));s.material=l}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let n=this.animations[l];s.animations.push(i(t.animations,n))}}if(e){let l=r(t.geometries),n=r(t.materials),o=r(t.textures),h=r(t.images),p=r(t.shapes),u=r(t.skeletons),m=r(t.animations),d=r(t.nodes);l.length>0&&(a.geometries=l),n.length>0&&(a.materials=n),o.length>0&&(a.textures=o),h.length>0&&(a.images=h),p.length>0&&(a.shapes=p),u.length>0&&(a.skeletons=u),m.length>0&&(a.animations=m),d.length>0&&(a.nodes=d)}return a.object=s,a;function r(l){let n=[];for(let o in l){let h=l[o];delete h.metadata,n.push(h)}return n}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let a=0;a<t.children.length;a++){let s=t.children[a];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return X3('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){X3('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return X3('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){X3('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=t}};e2.DEFAULT_UP=new Z(0,1,0);var V3=class extends e2{constructor(){super(),this.isGroup=!0,this.type="Group"}},cv={type:"move"},D7=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V3,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V3,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V3,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let a of t.hand.values())this._getHandJoint(e,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,a){let s=null,i=null,r=null,l=this._targetRay,n=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){r=!0;for(let z of t.hand.values()){let g=e.getJointPose(z,a),v=this._getHandJoint(o,z);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let h=o.joints["index-finger-tip"],p=o.joints["thumb-tip"],u=h.position.distanceTo(p.position),m=.02,d=.005;o.inputState.pinching&&u>m+d?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&u<=m-d&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else n!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,a),i!==null&&(n.matrix.fromArray(i.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,i.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(i.linearVelocity)):n.hasLinearVelocity=!1,i.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(i.angularVelocity)):n.hasAngularVelocity=!1,n.eventsEnabled&&n.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,a),s===null&&i!==null&&(s=i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(cv)))}return l!==null&&(l.visible=s!==null),n!==null&&(n.visible=i!==null),o!==null&&(o.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let a=new V3;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[e.jointName]=a,t.add(a)}return t.joints[e.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},n4={h:0,s:0,l:0},z6={h:0,s:0,l:0};function $c(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}var W1=class{constructor(t,e,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,a)}set(t,e,a){if(e===void 0&&a===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=s2){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,l0.colorSpaceToWorking(this,e),this}setRGB(t,e,a,s=l0.workingColorSpace){return this.r=t,this.g=e,this.b=a,l0.colorSpaceToWorking(this,s),this}setHSL(t,e,a,s=l0.workingColorSpace){if(t=lr(t,1),e=e0(e,0,1),a=e0(a,0,1),e===0)this.r=this.g=this.b=a;else{let i=a<=.5?a*(1+e):a+e-a*e,r=2*a-i;this.r=$c(r,i,t+1/3),this.g=$c(r,i,t),this.b=$c(r,i,t-1/3)}return l0.colorSpaceToWorking(this,s),this}setStyle(t,e=s2){function a(i){i!==void 0&&parseFloat(i)<1&&O1("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return a(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return a(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return a(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:O1("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=s[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);O1("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=s2){let a=ju[t.toLowerCase()];return a!==void 0?this.setHex(a,e):O1("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=a5(t.r),this.g=a5(t.g),this.b=a5(t.b),this}copyLinearToSRGB(t){return this.r=L7(t.r),this.g=L7(t.g),this.b=L7(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=s2){return l0.workingToColorSpace(G2.copy(this),t),Math.round(e0(G2.r*255,0,255))*65536+Math.round(e0(G2.g*255,0,255))*256+Math.round(e0(G2.b*255,0,255))}getHexString(t=s2){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=l0.workingColorSpace){l0.workingToColorSpace(G2.copy(this),e);let a=G2.r,s=G2.g,i=G2.b,r=Math.max(a,s,i),l=Math.min(a,s,i),n,o,h=(l+r)/2;if(l===r)n=0,o=0;else{let p=r-l;switch(o=h<=.5?p/(r+l):p/(2-r-l),r){case a:n=(s-i)/p+(s<i?6:0);break;case s:n=(i-a)/p+2;break;case i:n=(a-s)/p+4;break}n/=6}return t.h=n,t.s=o,t.l=h,t}getRGB(t,e=l0.workingColorSpace){return l0.workingToColorSpace(G2.copy(this),e),t.r=G2.r,t.g=G2.g,t.b=G2.b,t}getStyle(t=s2){l0.workingToColorSpace(G2.copy(this),t);let e=G2.r,a=G2.g,s=G2.b;return t!==s2?`color(${t} ${e.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(t,e,a){return this.getHSL(n4),this.setHSL(n4.h+t,n4.s+e,n4.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,a){return this.r=t.r+(e.r-t.r)*a,this.g=t.g+(e.g-t.g)*a,this.b=t.b+(e.b-t.b)*a,this}lerpHSL(t,e){this.getHSL(n4),t.getHSL(z6),n4.s===0&&(n4.h=z6.h),z6.s===0&&(z6.h=n4.h);let a=h9(n4.h,z6.h,e),s=h9(n4.s,z6.s,e),i=h9(n4.l,z6.l,e);return this.setHSL(a,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,a=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*a+i[6]*s,this.g=i[1]*e+i[4]*a+i[7]*s,this.b=i[2]*e+i[5]*a+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},G2=new W1;W1.NAMES=ju;var v9=class extends e2{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new s5,this.environmentIntensity=1,this.environmentRotation=new s5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},o4=new Z,J4=new Z,Qc=new Z,$4=new Z,d7=new Z,g7=new Z,Sh=new Z,ti=new Z,ei=new Z,ai=new Z,si=new f0,ci=new f0,ii=new f0,P7=class c{constructor(t=new Z,e=new Z,a=new Z){this.a=t,this.b=e,this.c=a}static getNormal(t,e,a,s){s.subVectors(a,e),o4.subVectors(t,e),s.cross(o4);let i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,a,s,i){o4.subVectors(s,e),J4.subVectors(a,e),Qc.subVectors(t,e);let r=o4.dot(o4),l=o4.dot(J4),n=o4.dot(Qc),o=J4.dot(J4),h=J4.dot(Qc),p=r*o-l*l;if(p===0)return i.set(0,0,0),null;let u=1/p,m=(o*n-l*h)*u,d=(r*h-l*n)*u;return i.set(1-m-d,d,m)}static containsPoint(t,e,a,s){return this.getBarycoord(t,e,a,s,$4)===null?!1:$4.x>=0&&$4.y>=0&&$4.x+$4.y<=1}static getInterpolation(t,e,a,s,i,r,l,n){return this.getBarycoord(t,e,a,s,$4)===null?(n.x=0,n.y=0,"z"in n&&(n.z=0),"w"in n&&(n.w=0),null):(n.setScalar(0),n.addScaledVector(i,$4.x),n.addScaledVector(r,$4.y),n.addScaledVector(l,$4.z),n)}static getInterpolatedAttribute(t,e,a,s,i,r){return si.setScalar(0),ci.setScalar(0),ii.setScalar(0),si.fromBufferAttribute(t,e),ci.fromBufferAttribute(t,a),ii.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(si,i.x),r.addScaledVector(ci,i.y),r.addScaledVector(ii,i.z),r}static isFrontFacing(t,e,a,s){return o4.subVectors(a,e),J4.subVectors(t,e),o4.cross(J4).dot(s)<0}set(t,e,a){return this.a.copy(t),this.b.copy(e),this.c.copy(a),this}setFromPointsAndIndices(t,e,a,s){return this.a.copy(t[e]),this.b.copy(t[a]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,a,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return o4.subVectors(this.c,this.b),J4.subVectors(this.a,this.b),o4.cross(J4).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return c.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,a,s,i){return c.getInterpolation(t,this.a,this.b,this.c,e,a,s,i)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let a=this.a,s=this.b,i=this.c,r,l;d7.subVectors(s,a),g7.subVectors(i,a),ti.subVectors(t,a);let n=d7.dot(ti),o=g7.dot(ti);if(n<=0&&o<=0)return e.copy(a);ei.subVectors(t,s);let h=d7.dot(ei),p=g7.dot(ei);if(h>=0&&p<=h)return e.copy(s);let u=n*p-h*o;if(u<=0&&n>=0&&h<=0&&n-h>0)return r=n/(n-h),e.copy(a).addScaledVector(d7,r);ai.subVectors(t,i);let m=d7.dot(ai),d=g7.dot(ai);if(d>=0&&m<=d)return e.copy(i);let z=m*o-n*d;if(z<=0&&o>=0&&d<=0)return l=o/(o-d),e.copy(a).addScaledVector(g7,l);let g=h*d-m*p;if(g<=0&&p-h>=0&&m-d>=0)return Sh.subVectors(i,s),l=(p-h)/(p-h+(m-d)),e.copy(s).addScaledVector(Sh,l);let v=1/(g+z+u);return r=z*v,l=u*v,e.copy(a).addScaledVector(d7,r).addScaledVector(g7,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},F3=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e+=3)this.expandByPoint(h4.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,a=t.count;e<a;e++)this.expandByPoint(h4.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let a=h4.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let a=t.geometry;if(a!==void 0){let i=a.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,l=i.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,h4):h4.fromBufferAttribute(i,r),h4.applyMatrix4(t.matrixWorld),this.expandByPoint(h4);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ce.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),ce.copy(a.boundingBox)),ce.applyMatrix4(t.matrixWorld),this.union(ce)}let s=t.children;for(let i=0,r=s.length;i<r;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,h4),h4.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,a;return t.normal.x>0?(e=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),e<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(J8),ie.subVectors(this.max,J8),v7.subVectors(t.a,J8),f7.subVectors(t.b,J8),z7.subVectors(t.c,J8),!ri(iv,v7,f7,z7,ie)))return!1;k5.subVectors(f7,v7),F5.subVectors(z7,f7),x6.subVectors(v7,z7);let e=[0,-k5.z,k5.y,0,-F5.z,F5.y,0,-x6.z,x6.y,k5.z,0,-k5.x,F5.z,0,-F5.x,x6.z,0,-x6.x,-k5.y,k5.x,0,-F5.y,F5.x,0,-x6.y,x6.x,0];return ri(e,v7,f7,z7,ie)?(re.crossVectors(k5,F5),e=[re.x,re.y,re.z],ri(e,v7,f7,z7,ie)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,h4).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(h4).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Q4[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Q4[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Q4[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Q4[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Q4[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Q4[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Q4[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Q4[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Q4),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Q4=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],h4=new Z,ce=new F3,v7=new Z,f7=new Z,z7=new Z,k5=new Z,F5=new Z,x6=new Z,J8=new Z,ie=new Z,re=new Z,M6=new Z,iv=[1,0,0,0,1,0,0,0,1];function ri(c,t,e,a,s){for(let i=0,r=c.length-3;i<=r;i+=3){M6.fromArray(c,i);let l=s.x*Math.abs(M6.x)+s.y*Math.abs(M6.y)+s.z*Math.abs(M6.z),n=t.dot(M6),o=e.dot(M6),h=a.dot(M6);if(Math.max(-Math.max(n,o,h),Math.min(n,o,h))>l)return!1}return!0}var n2=new Z,le=new V1,rv=0,z2=class extends S4{constructor(t,e,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=a,this.usage=ir,this.updateRanges=[],this.gpuType=n3,this.version=0,this._normalizationScale=t!==void 0?Qa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,a){t*=this.itemSize,a*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[a+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,a=this.count;e<a;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXY(e,le.x,le.y);else if(this.itemSize===3)for(let e=0,a=this.count;e<a;e++)n2.fromBufferAttribute(this,e),n2.applyMatrix3(t),this.setXYZ(e,n2.x,n2.y,n2.z);return this}applyMatrix4(t){for(let e=0,a=this.count;e<a;e++)n2.fromBufferAttribute(this,e),n2.applyMatrix4(t),this.setXYZ(e,n2.x,n2.y,n2.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)n2.fromBufferAttribute(this,e),n2.applyNormalMatrix(t),this.setXYZ(e,n2.x,n2.y,n2.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)n2.fromBufferAttribute(this,e),n2.transformDirection(t),this.setXYZ(e,n2.x,n2.y,n2.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let a=this.array[t*this.itemSize+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.array[t*this.itemSize+e]=a,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=a,this}setXYZ(t,e,a,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=s,this}setXYZW(t,e,a,s,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),s=this._normalize(s),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nr(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):or(t,this.array)}};var Z7=class extends z2{constructor(t,e,a){super(new Uint16Array(t),e,a)}};var B7=class extends z2{constructor(t,e,a){super(new Uint32Array(t),e,a)}};var _2=class extends z2{constructor(t,e,a){super(new Float32Array(t),e,a)}},lv=new F3,$8=new Z,li=new Z,g3=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let a=this.center;e!==void 0?a.copy(e):lv.setFromPoints(t).getCenter(a);let s=0;for(let i=0,r=t.length;i<r;i++)s=Math.max(s,a.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let a=this.center.distanceToSquared(t);return e.copy(t),a>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$8.subVectors(t,this.center);let e=$8.lengthSq();if(e>this.radius*this.radius){let a=Math.sqrt(e),s=(a-this.radius)*.5;this.center.addScaledVector($8,s/a),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(li.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($8.copy(t.center).add(li)),this.expandByPoint($8.copy(t.center).sub(li))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nv=0,G3=new J1,ni=new e2,x7=new Z,T3=new F3,Q8=new F3,C4=new Z,ne=new Z,oe=new Z,q2=class c extends S4{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=k4(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tg(t)?B7:Z7)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,a=0){this.groups.push({start:t,count:e,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let i=new K1().getNormalMatrix(t);a.applyNormalMatrix(i),a.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return G3.makeRotationFromQuaternion(t),this.applyMatrix4(G3),this}rotateX(t){return G3.makeRotationX(t),this.applyMatrix4(G3),this}rotateY(t){return G3.makeRotationY(t),this.applyMatrix4(G3),this}rotateZ(t){return G3.makeRotationZ(t),this.applyMatrix4(G3),this}translate(t,e,a){return G3.makeTranslation(t,e,a),this.applyMatrix4(G3),this}scale(t,e,a){return G3.makeScale(t,e,a),this.applyMatrix4(G3),this}lookAt(t){return ni.lookAt(t),ni.updateMatrix(),this.applyMatrix4(ni.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(x7).negate(),this.translate(x7.x,x7.y,x7.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let a=[];for(let s=0,i=t.length;s<i;s++){let r=t[s];a.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _2(a,3))}else{let a=Math.min(t.length,e.count);for(let s=0;s<a;s++){let i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&O1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new F3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){G1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let i=e[a];T3.setFromBufferAttribute(i),this.morphTargetsRelative?(ne.addVectors(this.boundingBox.min,T3.min),oe.addVectors(this.boundingBox.max,T3.max),this.boundingBox.expandByPoint(ne),this.boundingBox.expandByPoint(oe)):(this.boundingBox.expandByPoint(T3.min),this.boundingBox.expandByPoint(T3.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new g3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){G1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let a=this.boundingSphere.center;if(T3.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let l=e[i];Q8.setFromBufferAttribute(l),this.morphTargetsRelative?(ne.addVectors(T3.min,Q8.min),oe.addVectors(T3.max,Q8.max),T3.expandByPoint(ne),T3.expandByPoint(oe)):(T3.expandByPoint(Q8.min),T3.expandByPoint(Q8.max))}T3.getCenter(a);let s=0;for(let i=0,r=t.count;i<r;i++)C4.fromBufferAttribute(t,i),s=Math.max(s,a.distanceToSquared(C4));if(e)for(let i=0,r=e.length;i<r;i++){let l=e[i],n=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)C4.fromBufferAttribute(l,o),n&&(x7.fromBufferAttribute(t,o),C4.add(x7)),s=Math.max(s,a.distanceToSquared(C4))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&G1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){G1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=e.position,s=e.normal,i=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==a.count)&&(r=new z2(new Float32Array(4*a.count),4),this.setAttribute("tangent",r));let l=[],n=[],o=new Uint8Array(a.count);for(let H=0;H<a.count;H++)l[H]=new Z,n[H]=new Z;let h=new Z,p=new Z,u=new Z,m=new V1,d=new V1,z=new V1,g=new Z,v=new Z;function x(H,L,F){o[H]=o[L]=o[F]=1,h.fromBufferAttribute(a,H),p.fromBufferAttribute(a,L),u.fromBufferAttribute(a,F),m.fromBufferAttribute(i,H),d.fromBufferAttribute(i,L),z.fromBufferAttribute(i,F),p.sub(h),u.sub(h),d.sub(m),z.sub(m);let k=1/(d.x*z.y-z.x*d.y);isFinite(k)&&(g.copy(p).multiplyScalar(z.y).addScaledVector(u,-d.y).multiplyScalar(k),v.copy(u).multiplyScalar(d.x).addScaledVector(p,-z.x).multiplyScalar(k),l[H].add(g),l[L].add(g),l[F].add(g),n[H].add(v),n[L].add(v),n[F].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let H=0,L=y.length;H<L;++H){let F=y[H],k=F.start,V=F.count;for(let D=k,O=Math.min(t.count,k+V);D<O;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new Z,A=new Z,b=new Z,f=new Z;function C(H){b.fromBufferAttribute(s,H),f.copy(b);let L=l[H];M.copy(L),M.sub(b.multiplyScalar(b.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),A.crossVectors(f,L);let k=A.dot(n[H])<0?-1:1;r.setXYZW(H,M.x,M.y,M.z,k)}for(let H=0,L=a.count;H<L;++H)o[H]&&C(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==e.count)a=new z2(new Float32Array(e.count*3),3),this.setAttribute("normal",a);else for(let u=0,m=a.count;u<m;u++)a.setXYZ(u,0,0,0);let s=new Z,i=new Z,r=new Z,l=new Z,n=new Z,o=new Z,h=new Z,p=new Z;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),z=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,d),i.fromBufferAttribute(e,z),r.fromBufferAttribute(e,g),h.subVectors(r,i),p.subVectors(s,i),h.cross(p),l.fromBufferAttribute(a,d),n.fromBufferAttribute(a,z),o.fromBufferAttribute(a,g),l.add(h),n.add(h),o.add(h),a.setXYZ(d,l.x,l.y,l.z),a.setXYZ(z,n.x,n.y,n.z),a.setXYZ(g,o.x,o.y,o.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),i.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,i),p.subVectors(s,i),h.cross(p),a.setXYZ(u+0,h.x,h.y,h.z),a.setXYZ(u+1,h.x,h.y,h.z),a.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,a=t.count;e<a;e++)C4.fromBufferAttribute(t,e),C4.normalize(),t.setXYZ(e,C4.x,C4.y,C4.z)}toNonIndexed(){function t(l,n){let o=l.array,h=l.itemSize,p=l.normalized,u=new o.constructor(n.length*h),m=0,d=0;for(let z=0,g=n.length;z<g;z++){l.isInterleavedBufferAttribute?m=n[z]*l.data.stride+l.offset:m=n[z]*h;for(let v=0;v<h;v++)u[d++]=o[m++]}return new z2(u,h,p)}if(this.index===null)return O1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new c,a=this.index.array,s=this.attributes;for(let l in s){let n=s[l],o=t(n,a);e.setAttribute(l,o)}let i=this.morphAttributes;for(let l in i){let n=[],o=i[l];for(let h=0,p=o.length;h<p;h++){let u=o[h],m=t(u,a);n.push(m)}e.morphAttributes[l]=n}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,n=r.length;l<n;l++){let o=r[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let n=this.parameters;for(let o in n)n[o]!==void 0&&(t[o]=n[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let a=this.attributes;for(let n in a){let o=a[n];t.data.attributes[n]=o.toJSON(t.data)}let s={},i=!1;for(let n in this.morphAttributes){let o=this.morphAttributes[n],h=[];for(let p=0,u=o.length;p<u;p++){let m=o[p];h.push(m.toJSON(t.data))}h.length>0&&(s[n]=h,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let s=t.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(e))}let i=t.morphAttributes;for(let o in i){let h=[],p=i[o];for(let u=0,m=p.length;u<m;u++)h.push(p[u].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let o=0,h=r.length;o<h;o++){let p=r[o];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let n=t.boundingSphere;return n!==null&&(this.boundingSphere=n.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_6=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ir,this.updateRanges=[],this.version=0,this.uuid=k4()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,a){t*=this.stride,a*=e.stride;for(let s=0,i=this.stride;s<i;s++)this.array[t+s]=e.array[a+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let a=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(a,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let a={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}};function Lh(c){return c.buffer._uuid===void 0&&(c.buffer._uuid=k4()),c.byteOffset===0&&c.byteLength===c.buffer.byteLength?c.buffer._uuid:c.buffer._uuid+":"+c.byteOffset+":"+c.byteLength}var a3=new Z,Z5=class c{constructor(t,e,a,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=a,this.normalized=s,this._normalizationScale=t!==void 0?Qa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,a=this.data.count;e<a;e++)a3.fromBufferAttribute(this,e),a3.applyMatrix4(t),this.setXYZ(e,a3.x,a3.y,a3.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)a3.fromBufferAttribute(this,e),a3.applyNormalMatrix(t),this.setXYZ(e,a3.x,a3.y,a3.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)a3.fromBufferAttribute(this,e),a3.transformDirection(t),this.setXYZ(e,a3.x,a3.y,a3.z);return this}getComponent(t,e){let a=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+e]=a,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=a,this}setXYZ(t,e,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=a,this.data.array[t+2]=s,this}setXYZW(t,e,a,s,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a),s=this._normalize(s),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=a,this.data.array[t+2]=s,this.data.array[t+3]=i,this}clone(t){if(t===void 0){d9("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let a=0;a<this.count;a++){let s=a*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return new z2(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new c(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){d9("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let a=0;a<this.count;a++){let s=a*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nr(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):or(t,this.data.array)}},oi=new Z,ov=new Z,hv=new K1,u4=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,a,s){return this.normal.set(t,e,a),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,a){let s=oi.subVectors(a,e).cross(ov.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,a=!0){let s=t.delta(oi),i=this.normal.dot(s);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return a===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return e<0&&a>0||a<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let a=e||hv.getNormalMatrix(t),s=this.coplanarPoint(oi).applyMatrix4(t),i=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},uv=0,i3=class extends S4{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=k4(),this.name="",this.type="Material",this.blending=$7,this.side=K3,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zi,this.blendDst=Bi,this.blendEquation=V6,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W1(0,0,0),this.blendAlpha=0,this.depthFunc=H7,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=De,this.stencilZFail=De,this.stencilZPass=De,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let a=t[e];if(a===void 0){O1(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){O1(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector2&&a&&a.isVector2||s&&s.isEuler&&a&&a.isEuler||s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(i){let r=[];for(let l in i){let n=i[l];delete n.metadata,r.push(n)}return r}if(e){let i=s(t.textures),r=s(t.images);i.length>0&&(a.textures=i),r.length>0&&(a.images=r)}return a}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new W1().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(a=>new u4().fromJSON(a))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new V1().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V1().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,a=null;if(e!==null){let s=e.length;a=new Array(s);for(let i=0;i!==s;++i)a[i]=e[i].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},I7=class extends i3{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new W1(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},M7,t9=new Z,b7=new Z,w7=new Z,C7=new V1,e9=new V1,Yu=new J1,he=new Z,a9=new Z,ue=new Z,Hh=new V1,hi=new V1,Eh=new V1,f9=class extends e2{constructor(t=new I7){if(super(),this.isSprite=!0,this.type="Sprite",M7===void 0){M7=new q2;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new _6(e,5);M7.setIndex([0,1,2,0,2,3]),M7.setAttribute("position",new Z5(a,3,0,!1)),M7.setAttribute("uv",new Z5(a,2,3,!1))}this.geometry=M7,this.material=t,this.center=new V1(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&G1('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),b7.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),w7.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&b7.multiplyScalar(-w7.z);let a=this.material.rotation,s,i;a!==0&&(i=Math.cos(a),s=Math.sin(a));let r=this.center;me(he.set(-.5,-.5,0),w7,r,b7,s,i),me(a9.set(.5,-.5,0),w7,r,b7,s,i),me(ue.set(.5,.5,0),w7,r,b7,s,i),Hh.set(0,0),hi.set(1,0),Eh.set(1,1);let l=t.ray.intersectTriangle(he,a9,ue,!1,t9);if(l===null&&(me(a9.set(-.5,.5,0),w7,r,b7,s,i),hi.set(0,1),l=t.ray.intersectTriangle(he,ue,a9,!1,t9),l===null))return;let n=t.ray.origin.distanceTo(t9);n<t.near||n>t.far||e.push({distance:n,point:t9.clone(),uv:P7.getInterpolation(t9,he,a9,ue,Hh,hi,Eh,new V1),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function me(c,t,e,a,s,i){C7.subVectors(c,e).addScalar(.5).multiply(a),s!==void 0?(e9.x=i*C7.x-s*C7.y,e9.y=s*C7.x+i*C7.y):e9.copy(C7),c.copy(t),c.x+=e9.x,c.y+=e9.y,c.applyMatrix4(Yu)}var t5=new Z,ui=new Z,pe=new Z,de=new Z,B5=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,t5)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let a=e.dot(this.direction);return a<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=t5.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(t5.copy(this.origin).addScaledVector(this.direction,e),t5.distanceToSquared(t))}distanceSqToSegment(t,e,a,s){ui.copy(t).add(e).multiplyScalar(.5),pe.copy(e).sub(t).normalize(),de.copy(this.origin).sub(ui);let i=t.distanceTo(e)*.5,r=-this.direction.dot(pe),l=de.dot(this.direction),n=-de.dot(pe),o=de.lengthSq(),h=Math.abs(1-r*r),p,u,m,d;if(h>0)if(p=r*n-l,u=r*l-n,d=i*h,p>=0)if(u>=-d)if(u<=d){let z=1/h;p*=z,u*=z,m=p*(p+r*u+2*l)+u*(r*p+u+2*n)+o}else u=i,p=Math.max(0,-(r*u+l)),m=-p*p+u*(u+2*n)+o;else u=-i,p=Math.max(0,-(r*u+l)),m=-p*p+u*(u+2*n)+o;else u<=-d?(p=Math.max(0,-(-r*i+l)),u=p>0?-i:Math.min(Math.max(-i,-n),i),m=-p*p+u*(u+2*n)+o):u<=d?(p=0,u=Math.min(Math.max(-i,-n),i),m=u*(u+2*n)+o):(p=Math.max(0,-(r*i+l)),u=p>0?i:Math.min(Math.max(-i,-n),i),m=-p*p+u*(u+2*n)+o);else u=r>0?-i:i,p=Math.max(0,-(r*u+l)),m=-p*p+u*(u+2*n)+o;return a&&a.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ui).addScaledVector(pe,u),m}intersectSphere(t,e){if(t.radius<0)return null;t5.subVectors(t.center,this.origin);let a=t5.dot(this.direction),s=t5.dot(t5)-a*a,i=t.radius*t.radius;if(s>i)return null;let r=Math.sqrt(i-s),l=a-r,n=a+r;return n<0?null:l<0?this.at(n,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(t.normal)+t.constant)/e;return a>=0?a:null}intersectPlane(t,e){let a=this.distanceToPlane(t);return a===null?null:this.at(a,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let a,s,i,r,l,n,o=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return o>=0?(a=(t.min.x-u.x)*o,s=(t.max.x-u.x)*o):(a=(t.max.x-u.x)*o,s=(t.min.x-u.x)*o),h>=0?(i=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(i=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),a>r||i>s||((i>a||isNaN(a))&&(a=i),(r<s||isNaN(s))&&(s=r),p>=0?(l=(t.min.z-u.z)*p,n=(t.max.z-u.z)*p):(l=(t.max.z-u.z)*p,n=(t.min.z-u.z)*p),a>n||l>s)||((l>a||a!==a)&&(a=l),(n<s||s!==s)&&(s=n),s<0)?null:this.at(a>=0?a:s,e)}intersectsBox(t){return this.intersectBox(t,t5)!==null}intersectTriangle(t,e,a,s,i){let r=this.origin,l=this.direction,n=l.x,o=l.y,h=l.z,p=t.x-r.x,u=t.y-r.y,m=t.z-r.z,d=e.x-r.x,z=e.y-r.y,g=e.z-r.z,v=a.x-r.x,x=a.y-r.y,y=a.z-r.z,M=Math.abs(n),A=Math.abs(o),b=Math.abs(h),f,C,H,L,F,k,V,D,O,W,B,K;if(M>=A&&M>=b?(H=n,k=p,O=d,K=v,n>=0?(f=o,C=h,L=u,F=m,V=z,D=g,W=x,B=y):(f=h,C=o,L=m,F=u,V=g,D=z,W=y,B=x)):A>=b?(H=o,k=u,O=z,K=x,o>=0?(f=h,C=n,L=m,F=p,V=g,D=d,W=y,B=v):(f=n,C=h,L=p,F=m,V=d,D=g,W=v,B=y)):(H=h,k=m,O=g,K=y,h>=0?(f=n,C=o,L=p,F=u,V=d,D=z,W=v,B=x):(f=o,C=n,L=u,F=p,V=z,D=d,W=x,B=v)),H===0)return null;let G=f/H,E=C/H,u1=1/H,M1=L-G*k,q1=F-E*k,Y=V-G*O,g1=D-E*O,w1=W-G*K,_1=B-E*K,p1=w1*g1-_1*Y,k1=M1*_1-q1*w1,p0=Y*q1-g1*M1;if(s){if(p1<0||k1<0||p0<0)return null}else if((p1<0||k1<0||p0<0)&&(p1>0||k1>0||p0>0))return null;let T1=p1+k1+p0;if(T1===0)return null;let X1=u1*(p1*k+k1*O+p0*K);return(T1>0?X1<0:X1>0)?null:this.at(X1/T1,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},j3=class extends i3{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new W1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s5,this.combine=Ii,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Th=new J1,b6=new B5,ge=new g3,Vh=new Z,ve=new Z,fe=new Z,ze=new Z,kh=new Z,Fh=new Z,Rh=new Z,xe=new V1,Me=new V1,be=new V1,mi=new f0,we=new f0,Dh=new Z,Ce=new Z,o2=class extends e2{constructor(t=new q2,e=new j3){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let s=e[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let l=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=i}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,a){let s=this.geometry,i=s.attributes[t],r=s.morphAttributes[t],l=s.morphTargetsRelative;a.fromBufferAttribute(i,e);let n=this.morphTargetInfluences;if(r&&n){we.setScalar(0);for(let o=0,h=r.length;o<h;o++){let p=n[o];p!==0&&(mi.fromBufferAttribute(r[o],e),l?we.addScaledVector(mi,p):we.addScaledVector(mi.sub(a),p))}a.add(we)}return a}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),ge.copy(a.boundingSphere),ge.applyMatrix4(i),b6.copy(t.ray).recast(t.near),!(ge.containsPoint(b6.origin)===!1&&(b6.intersectSphere(ge,Vh)===null||b6.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Th.copy(i).invert(),b6.copy(t.ray).applyMatrix4(Th),!(a.boundingBox!==null&&b6.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,e,b6)))}_computeIntersections(t,e,a){let s,i=this.geometry,r=this.material,l=i.index,n=i.attributes.position,o=i.attributes.uv,h=i.attributes.uv1,p=i.attributes.normal,u=i.groups,m=i.drawRange;if(l!==null)if(Array.isArray(r))for(let d=0,z=u.length;d<z;d++){let g=u[d],v=r[g.materialIndex],x=Math.max(g.start,m.start),y=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=x,A=y;M<A;M+=3){let b=l.getX(M),f=l.getX(M+1),C=l.getX(M+2);s=ye(this,v,t,a,o,h,p,b,f,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),z=Math.min(l.count,m.start+m.count);for(let g=d,v=z;g<v;g+=3){let x=l.getX(g),y=l.getX(g+1),M=l.getX(g+2);s=ye(this,r,t,a,o,h,p,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(n!==void 0)if(Array.isArray(r))for(let d=0,z=u.length;d<z;d++){let g=u[d],v=r[g.materialIndex],x=Math.max(g.start,m.start),y=Math.min(n.count,Math.min(g.start+g.count,m.start+m.count));for(let M=x,A=y;M<A;M+=3){let b=M,f=M+1,C=M+2;s=ye(this,v,t,a,o,h,p,b,f,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),z=Math.min(n.count,m.start+m.count);for(let g=d,v=z;g<v;g+=3){let x=g,y=g+1,M=g+2;s=ye(this,r,t,a,o,h,p,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mv(c,t,e,a,s,i,r,l){let n;if(t.side===l3?n=a.intersectTriangle(r,i,s,!0,l):n=a.intersectTriangle(s,i,r,t.side===K3,l),n===null)return null;Ce.copy(l),Ce.applyMatrix4(c.matrixWorld);let o=e.ray.origin.distanceTo(Ce);return o<e.near||o>e.far?null:{distance:o,point:Ce.clone(),object:c}}function ye(c,t,e,a,s,i,r,l,n,o){c.getVertexAttribute("position",l,ve),c.getVertexAttribute("position",n,fe),c.getVertexAttribute("position",o,ze);let h=mv(c,t,e,a,ve,fe,ze,Dh);if(h){let p=new Z;P7.getBarycoord(Dh,ve,fe,ze,p),s&&(c.getVertexAttribute("uv",l,xe),c.getVertexAttribute("uv",n,Me),c.getVertexAttribute("uv",o,be),h.uv=new V1().addScaledVector(xe,p.x).addScaledVector(Me,p.y).addScaledVector(be,p.z)),i&&(c.getVertexAttribute("uv1",l,xe),c.getVertexAttribute("uv1",n,Me),c.getVertexAttribute("uv1",o,be),h.uv1=new V1().addScaledVector(xe,p.x).addScaledVector(Me,p.y).addScaledVector(be,p.z)),r&&(c.getVertexAttribute("normal",l,kh),c.getVertexAttribute("normal",n,Fh),c.getVertexAttribute("normal",o,Rh),h.normal=new Z().addScaledVector(kh,p.x).addScaledVector(Fh,p.y).addScaledVector(Rh,p.z),h.normal.dot(a.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:n,c:o,normal:new Z,materialIndex:0};P7.getNormal(ve,fe,ze,u.normal),h.face=u,h.barycoord=p}return h}var s9=new f0,Ph=new f0,Zh=new f0,Bh=new f0,c9=new f0,Ae=new Z,pi=new g3,Ih=new J1,di=new B5,z9=class extends o2{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bi,this.bindMatrix=new J1,this.bindMatrixInverse=new J1,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new F3),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let a=0;a<e.count;a++)this.getVertexPosition(a,Ae),this.boundingBox.expandByPoint(Ae)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new g3),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let a=0;a<e.count;a++)this.getVertexPosition(a,Ae),this.boundingSphere.expandByPoint(Ae)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let a=this.material,s=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pi.copy(this.boundingSphere),pi.applyMatrix4(s),t.ray.intersectsSphere(pi)!==!1&&(Ih.copy(s).invert(),di.copy(t.ray).applyMatrix4(Ih),!(this.boundingBox!==null&&di.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}getVertexAttribute(t,e,a){return super.getVertexAttribute(t,e,a),t==="position"?this.applyBoneTransform(e,a):(t==="normal"||t==="tangent")&&(c9.set(a.x,a.y,a.z,0),this.applyBoneTransform(e,c9),a.x=c9.x,a.y=c9.y,a.z=c9.z),a}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new f0,e=this.geometry.attributes.skinWeight;for(let a=0,s=e.count;a<s;a++){t.fromBufferAttribute(e,a);let i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(a,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===bi?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fu?this.bindMatrixInverse.copy(this.bindMatrix).invert():O1("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let a=this.skeleton,s=this.geometry;Ph.fromBufferAttribute(s.attributes.skinIndex,t),Zh.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(s9.copy(e),e.set(0,0,0,0)):(s9.set(e.x,e.y,e.z,1),e.set(0,0,0)),s9.applyMatrix4(this.bindMatrix);for(let i=0;i<4;i++){let r=Zh.getComponent(i);if(r!==0){let l=Ph.getComponent(i);Bh.copy(s9).applyMatrix4(a.boneInverses[l]).applyMatrix4(a.bones[l].matrixWorld),e.addScaledVector(Bh,r)}}return e.isVector4&&(e.w=s9.w),e.applyMatrix4(this.bindMatrixInverse)}},N7=class extends e2{constructor(){super(),this.isBone=!0,this.type="Bone"}},O7=class extends M2{constructor(t=null,e=1,a=1,s,i,r,l,n,o=P0,h=P0,p,u){super(null,r,l,n,o,h,s,i,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nh=new J1,pv=new J1,x9=class c{constructor(t=[],e=[]){this.uuid=k4(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){O1("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,s=this.bones.length;a<s;a++)this.boneInverses.push(new J1)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let a=new J1;this.bones[t]&&a.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let a=this.bones[t];a&&a.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let a=this.bones[t];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){let t=this.bones,e=this.boneInverses,a=this.boneMatrices,s=this.boneTexture;for(let i=0,r=t.length;i<r;i++){let l=t[i]?t[i].matrixWorld:pv;Nh.multiplyMatrices(l,e[i]),Nh.toArray(a,i*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new c(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let a=new O7(e,t,t,J3,n3);return a.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=a,this}getBoneByName(t){for(let e=0,a=this.bones.length;e<a;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let a=0,s=t.bones.length;a<s;a++){let i=t.bones[a],r=e[i];r===void 0&&(O1("Skeleton: No bone found with UUID:",i),r=new N7),this.bones.push(r),this.boneInverses.push(new J1().fromArray(t.boneInverses[a]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,a=this.boneInverses;for(let s=0,i=e.length;s<i;s++){let r=e[s];t.bones.push(r.uuid);let l=a[s];t.boneInverses.push(l.toArray())}return t}},c5=class extends z2{constructor(t,e,a,s=1){super(t,e,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},y7=new J1,Oh=new J1,_e=[],Uh=new F3,dv=new J1,i9=new o2,r9=new g3,M9=class extends o2{constructor(t,e,a){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new c5(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<a;s++)this.setMatrixAt(s,dv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new F3),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<e;a++)this.getMatrixAt(a,y7),Uh.copy(t.boundingBox).applyMatrix4(y7),this.boundingBox.union(Uh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new g3),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<e;a++)this.getMatrixAt(a,y7),r9.copy(t.boundingSphere).applyMatrix4(y7),this.boundingSphere.union(r9)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let a=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=a.length+1,r=t*i+1;for(let l=0;l<a.length;l++)a[l]=s[r+l]}raycast(t,e){let a=this.matrixWorld,s=this.count;if(i9.geometry=this.geometry,i9.material=this.material,i9.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),r9.copy(this.boundingSphere),r9.applyMatrix4(a),t.ray.intersectsSphere(r9)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,y7),Oh.multiplyMatrices(a,y7),i9.matrixWorld=Oh,i9.raycast(t,_e);for(let r=0,l=_e.length;r<l;r++){let n=_e[r];n.instanceId=i,n.object=this,e.push(n)}_e.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new c5(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let a=e.morphTargetInfluences,s=a.length+1;this.morphTexture===null&&(this.morphTexture=new O7(new Float32Array(s*this.count),s,this.count,za,n3));let i=this.morphTexture.source.data.data,r=0;for(let o=0;o<a.length;o++)r+=a[o];let l=this.geometry.morphTargetsRelative?1:1-r,n=s*t;return i[n]=l,i.set(a,n+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},w6=new g3,gv=new V1(.5,.5),Se=new Z,I5=class{constructor(t=new u4,e=new u4,a=new u4,s=new u4,i=new u4,r=new u4){this.planes=[t,e,a,s,i,r]}set(t,e,a,s,i,r){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(a),l[3].copy(s),l[4].copy(i),l[5].copy(r),this}copy(t){let e=this.planes;for(let a=0;a<6;a++)e[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,e=W3,a=!1){let s=this.planes,i=t.elements,r=i[0],l=i[1],n=i[2],o=i[3],h=i[4],p=i[5],u=i[6],m=i[7],d=i[8],z=i[9],g=i[10],v=i[11],x=i[12],y=i[13],M=i[14],A=i[15];if(s[0].setComponents(o-r,m-h,v-d,A-x).normalize(),s[1].setComponents(o+r,m+h,v+d,A+x).normalize(),s[2].setComponents(o+l,m+p,v+z,A+y).normalize(),s[3].setComponents(o-l,m-p,v-z,A-y).normalize(),a)s[4].setComponents(n,u,g,M).normalize(),s[5].setComponents(o-n,m-u,v-g,A-M).normalize();else if(s[4].setComponents(o-n,m-u,v-g,A-M).normalize(),e===W3)s[5].setComponents(o+n,m+u,v+g,A+M).normalize();else if(e===T7)s[5].setComponents(n,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),w6.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),w6.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(w6)}intersectsSprite(t){w6.center.set(0,0,0);let e=gv.distanceTo(t.center);return w6.radius=.7071067811865476+e,w6.applyMatrix4(t.matrixWorld),this.intersectsSphere(w6)}intersectsSphere(t){let e=this.planes,a=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(a)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let a=0;a<6;a++){let s=e[a];if(Se.x=s.normal.x>0?t.max.x:t.min.x,Se.y=s.normal.y>0?t.max.y:t.min.y,Se.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Se)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let a=0;a<6;a++)if(e[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new J1,Xe=class c{constructor(){this.coordinateSystem=W3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,a=this._frustums;for(let s=0;s<e.length;s++){let i=e[s];Gh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a[s]===void 0&&(a[s]=new I5),a[s].setFromProjectionMatrix(Gh,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,a=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new I5),e[s].copy(a[s]);return this._count=t._count,this}clone(){return new c().copy(this)}};var U7=class extends i3{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new W1(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},je=new Z,Ye=new Z,qh=new J1,l9=new B5,Le=new g3,gi=new Z,Wh=new Z,S6=class extends e2{constructor(t=new q2,e=new U7){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,a=[0];for(let s=1,i=e.count;s<i;s++)je.fromBufferAttribute(e,s-1),Ye.fromBufferAttribute(e,s),a[s]=a[s-1],a[s]+=je.distanceTo(Ye);t.setAttribute("lineDistance",new _2(a,1))}else O1("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,s=this.matrixWorld,i=t.params.Line.threshold,r=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Le.copy(a.boundingSphere),Le.applyMatrix4(s),Le.radius+=i,t.ray.intersectsSphere(Le)===!1)return;qh.copy(s).invert(),l9.copy(t.ray).applyMatrix4(qh);let l=i/s.getMaxScaleOnAxis(),n=l*l,o=this.isLineSegments?2:1,h=a.index,u=a.attributes.position;if(h!==null){let m=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let z=m,g=d-1;z<g;z+=o){let v=h.getX(z),x=h.getX(z+1),y=He(this,t,l9,n,v,x,z);y&&e.push(y)}if(this.isLineLoop){let z=h.getX(d-1),g=h.getX(m),v=He(this,t,l9,n,z,g,d-1);v&&e.push(v)}}else{let m=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let z=m,g=d-1;z<g;z+=o){let v=He(this,t,l9,n,z,z+1,z);v&&e.push(v)}if(this.isLineLoop){let z=He(this,t,l9,n,d-1,m,d-1);z&&e.push(z)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let s=e[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let l=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=i}}}}};function He(c,t,e,a,s,i,r){let l=c.geometry.attributes.position;if(je.fromBufferAttribute(l,s),Ye.fromBufferAttribute(l,i),e.distanceSqToSegment(je,Ye,gi,Wh)>a)return;gi.applyMatrix4(c.matrixWorld);let o=t.ray.origin.distanceTo(gi);if(!(o<t.near||o>t.far))return{distance:o,point:Wh.clone().applyMatrix4(c.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:c}}var Xh=new Z,jh=new Z,b9=class extends S6{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,a=[];for(let s=0,i=e.count;s<i;s+=2)Xh.fromBufferAttribute(e,s),jh.fromBufferAttribute(e,s+1),a[s]=s===0?0:a[s-1],a[s+1]=a[s]+Xh.distanceTo(jh);t.setAttribute("lineDistance",new _2(a,1))}else O1("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},w9=class extends S6{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},G7=class extends i3{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new W1(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yh=new J1,_i=new B5,Ee=new g3,Te=new Z,C9=class extends e2{constructor(t=new q2,e=new G7){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,s=this.matrixWorld,i=t.params.Points.threshold,r=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Ee.copy(a.boundingSphere),Ee.applyMatrix4(s),Ee.radius+=i,t.ray.intersectsSphere(Ee)===!1)return;Yh.copy(s).invert(),_i.copy(t.ray).applyMatrix4(Yh);let l=i/s.getMaxScaleOnAxis(),n=l*l,o=a.index,p=a.attributes.position;if(o!==null){let u=Math.max(0,r.start),m=Math.min(o.count,r.start+r.count);for(let d=u,z=m;d<z;d++){let g=o.getX(d);Te.fromBufferAttribute(p,g),Kh(Te,g,n,s,t,e,this)}}else{let u=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let d=u,z=m;d<z;d++)Te.fromBufferAttribute(p,d),Kh(Te,d,n,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let s=e[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let l=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=i}}}}};function Kh(c,t,e,a,s,i,r){let l=_i.distanceSqToPoint(c);if(l<e){let n=new Z;_i.closestPointToPoint(c,n),n.applyMatrix4(a);let o=s.ray.origin.distanceTo(n);if(o<s.near||o>s.far)return;i.push({distance:o,distanceToRay:Math.sqrt(l),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var y9=class extends M2{constructor(t=[],e=u5,a,s,i,r,l,n,o,h){super(t,e,a,s,i,r,l,n,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},A9=class extends M2{constructor(t,e,a,s,i,r,l,n,o){super(t,e,a,s,i,r,l,n,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var i5=class extends M2{constructor(t,e,a=m4,s,i,r,l=P0,n=P0,o,h=_4,p=1){if(h!==_4&&h!==V4)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,i,r,l,n,h,a,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new F7(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_9=class extends i5{constructor(t,e=m4,a=u5,s,i,r=P0,l=P0,n,o=_4){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,a,s,i,r,l,n,o),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},S9=class extends M2{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},q7=class c extends q2{constructor(t=1,e=1,a=1,s=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:a,widthSegments:s,heightSegments:i,depthSegments:r};let l=this;s=Math.floor(s),i=Math.floor(i),r=Math.floor(r);let n=[],o=[],h=[],p=[],u=0,m=0;d("z","y","x",-1,-1,a,e,t,r,i,0),d("z","y","x",1,-1,a,e,-t,r,i,1),d("x","z","y",1,1,t,a,e,s,r,2),d("x","z","y",1,-1,t,a,-e,s,r,3),d("x","y","z",1,-1,t,e,a,s,i,4),d("x","y","z",-1,-1,t,e,-a,s,i,5),this.setIndex(n),this.setAttribute("position",new _2(o,3)),this.setAttribute("normal",new _2(h,3)),this.setAttribute("uv",new _2(p,2));function d(z,g,v,x,y,M,A,b,f,C,H){let L=M/f,F=A/C,k=M/2,V=A/2,D=b/2,O=f+1,W=C+1,B=0,K=0,G=new Z;for(let E=0;E<W;E++){let u1=E*F-V;for(let M1=0;M1<O;M1++){let q1=M1*L-k;G[z]=q1*x,G[g]=u1*y,G[v]=D,o.push(G.x,G.y,G.z),G[z]=0,G[g]=0,G[v]=b>0?1:-1,h.push(G.x,G.y,G.z),p.push(M1/f),p.push(1-E/C),B+=1}}for(let E=0;E<C;E++)for(let u1=0;u1<f;u1++){let M1=u+u1+O*E,q1=u+u1+O*(E+1),Y=u+(u1+1)+O*(E+1),g1=u+(u1+1)+O*E;n.push(M1,q1,g1),n.push(q1,Y,g1),K+=6}l.addGroup(m,K,H),m+=K,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Y3=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){O1("Curve: .getPoint() not implemented.")}getPointAt(t,e){let a=this.getUtoTmapping(t);return this.getPoint(a,e)}getPoints(t=5){let e=[];for(let a=0;a<=t;a++)e.push(this.getPoint(a/t));return e}getSpacedPoints(t=5){let e=[];for(let a=0;a<=t;a++)e.push(this.getPointAt(a/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],a,s=this.getPoint(0),i=0;e.push(0);for(let r=1;r<=t;r++)a=this.getPoint(r/t),i+=a.distanceTo(s),e.push(i),s=a;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let a=this.getLengths(),s=0,i=a.length,r;e?r=e:r=t*a[i-1];let l=0,n=i-1,o;for(;l<=n;)if(s=Math.floor(l+(n-l)/2),o=a[s]-r,o<0)l=s+1;else if(o>0)n=s-1;else{n=s;break}if(s=n,a[s]===r)return s/(i-1);let h=a[s],u=a[s+1]-h,m=(r-h)/u;return(s+m)/(i-1)}getTangent(t,e){let s=t-1e-4,i=t+1e-4;s<0&&(s=0),i>1&&(i=1);let r=this.getPoint(s),l=this.getPoint(i),n=e||(r.isVector2?new V1:new Z);return n.copy(l).sub(r).normalize(),n}getTangentAt(t,e){let a=this.getUtoTmapping(t);return this.getTangent(a,e)}computeFrenetFrames(t,e=!1){let a=new Z,s=[],i=[],r=[],l=new Z,n=new J1;for(let m=0;m<=t;m++){let d=m/t;s[m]=this.getTangentAt(d,new Z)}i[0]=new Z,r[0]=new Z;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=o&&(o=h,a.set(1,0,0)),p<=o&&(o=p,a.set(0,1,0)),u<=o&&a.set(0,0,1),l.crossVectors(s[0],a).normalize(),i[0].crossVectors(s[0],l),r[0].crossVectors(s[0],i[0]);for(let m=1;m<=t;m++){if(i[m]=i[m-1].clone(),r[m]=r[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(e0(s[m-1].dot(s[m]),-1,1));i[m].applyMatrix4(n.makeRotationAxis(l,d))}r[m].crossVectors(s[m],i[m])}if(e===!0){let m=Math.acos(e0(i[0].dot(i[t]),-1,1));m/=t,s[0].dot(l.crossVectors(i[0],i[t]))>0&&(m=-m);for(let d=1;d<=t;d++)i[d].applyMatrix4(n.makeRotationAxis(s[d],m*d)),r[d].crossVectors(s[d],i[d])}return{tangents:s,normals:i,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},L9=class extends Y3{constructor(t=0,e=0,a=1,s=1,i=0,r=Math.PI*2,l=!1,n=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=a,this.yRadius=s,this.aStartAngle=i,this.aEndAngle=r,this.aClockwise=l,this.aRotation=n}getPoint(t,e=new V1){let a=e,s=Math.PI*2,i=this.aEndAngle-this.aStartAngle,r=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=s;for(;i>s;)i-=s;i<Number.EPSILON&&(r?i=0:i=s),this.aClockwise===!0&&!r&&(i===s?i=-s:i=i-s);let l=this.aStartAngle+t*i,n=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=n-this.aX,m=o-this.aY;n=u*h-m*p+this.aX,o=u*p+m*h+this.aY}return a.set(n,o)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ke=class extends L9{constructor(t,e,a,s,i,r){super(t,e,a,a,s,i,r),this.isArcCurve=!0,this.type="ArcCurve"}};function hr(){let c=0,t=0,e=0,a=0;function s(i,r,l,n){c=i,t=l,e=-3*i+3*r-2*l-n,a=2*i-2*r+l+n}return{initCatmullRom:function(i,r,l,n,o){s(r,l,o*(l-i),o*(n-r))},initNonuniformCatmullRom:function(i,r,l,n,o,h,p){let u=(r-i)/o-(l-i)/(o+h)+(l-r)/h,m=(l-r)/h-(n-r)/(h+p)+(n-l)/p;u*=h,m*=h,s(r,l,u,m)},calc:function(i){let r=i*i,l=r*i;return c+t*i+e*r+a*l}}}var Jh=new Z,$h=new Z,vi=new hr,fi=new hr,zi=new hr,W7=class extends Y3{constructor(t=[],e=!1,a="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=a,this.tension=s}getPoint(t,e=new Z){let a=e,s=this.points,i=s.length,r=(i-(this.closed?0:1))*t,l=Math.floor(r),n=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/i)+1)*i:n===0&&l===i-1&&(l=i-2,n=1);let o,h;this.closed||l>0?o=s[(l-1)%i]:($h.subVectors(s[0],s[1]).add(s[0]),o=$h);let p=s[l%i],u=s[(l+1)%i];if(this.closed||l+2<i?h=s[(l+2)%i]:(Jh.subVectors(s[i-1],s[i-2]).add(s[i-1]),h=Jh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(p),m),z=Math.pow(p.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(h),m);z<1e-4&&(z=1),d<1e-4&&(d=z),g<1e-4&&(g=z),vi.initNonuniformCatmullRom(o.x,p.x,u.x,h.x,d,z,g),fi.initNonuniformCatmullRom(o.y,p.y,u.y,h.y,d,z,g),zi.initNonuniformCatmullRom(o.z,p.z,u.z,h.z,d,z,g)}else this.curveType==="catmullrom"&&(vi.initCatmullRom(o.x,p.x,u.x,h.x,this.tension),fi.initCatmullRom(o.y,p.y,u.y,h.y,this.tension),zi.initCatmullRom(o.z,p.z,u.z,h.z,this.tension));return a.set(vi.calc(n),fi.calc(n),zi.calc(n)),a}copy(t){super.copy(t),this.points=[];for(let e=0,a=t.points.length;e<a;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,a=this.points.length;e<a;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,a=t.points.length;e<a;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qh(c,t,e,a,s){let i=(a-t)*.5,r=(s-e)*.5,l=c*c,n=c*l;return(2*e-2*a+i+r)*n+(-3*e+3*a-2*i-r)*l+i*c+e}function vv(c,t){let e=1-c;return e*e*t}function fv(c,t){return 2*(1-c)*c*t}function zv(c,t){return c*c*t}function u9(c,t,e,a){return vv(c,t)+fv(c,e)+zv(c,a)}function xv(c,t){let e=1-c;return e*e*e*t}function Mv(c,t){let e=1-c;return 3*e*e*c*t}function bv(c,t){return 3*(1-c)*c*c*t}function wv(c,t){return c*c*c*t}function m9(c,t,e,a,s){return xv(c,t)+Mv(c,e)+bv(c,a)+wv(c,s)}var Je=class extends Y3{constructor(t=new V1,e=new V1,a=new V1,s=new V1){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=a,this.v3=s}getPoint(t,e=new V1){let a=e,s=this.v0,i=this.v1,r=this.v2,l=this.v3;return a.set(m9(t,s.x,i.x,r.x,l.x),m9(t,s.y,i.y,r.y,l.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$e=class extends Y3{constructor(t=new Z,e=new Z,a=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=a,this.v3=s}getPoint(t,e=new Z){let a=e,s=this.v0,i=this.v1,r=this.v2,l=this.v3;return a.set(m9(t,s.x,i.x,r.x,l.x),m9(t,s.y,i.y,r.y,l.y),m9(t,s.z,i.z,r.z,l.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qe=class extends Y3{constructor(t=new V1,e=new V1){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new V1){let a=e;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V1){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Y3{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let a=e;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Y3{constructor(t=new V1,e=new V1,a=new V1){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=a}getPoint(t,e=new V1){let a=e,s=this.v0,i=this.v1,r=this.v2;return a.set(u9(t,s.x,i.x,r.x),u9(t,s.y,i.y,r.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},H9=class extends Y3{constructor(t=new Z,e=new Z,a=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=a}getPoint(t,e=new Z){let a=e,s=this.v0,i=this.v1,r=this.v2;return a.set(u9(t,s.x,i.x,r.x),u9(t,s.y,i.y,r.y),u9(t,s.z,i.z,r.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Y3{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new V1){let a=e,s=this.points,i=(s.length-1)*t,r=Math.floor(i),l=i-r,n=s[r===0?r:r-1],o=s[r],h=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return a.set(Qh(l,n.x,o.x,h.x,p.x),Qh(l,n.y,o.y,h.y,p.y)),a}copy(t){super.copy(t),this.points=[];for(let e=0,a=t.points.length;e<a;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,a=this.points.length;e<a;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,a=t.points.length;e<a;e++){let s=t.points[e];this.points.push(new V1().fromArray(s))}return this}},Cv=Object.freeze({__proto__:null,ArcCurve:Ke,CatmullRomCurve3:W7,CubicBezierCurve:Je,CubicBezierCurve3:$e,EllipseCurve:L9,LineCurve:Qe,LineCurve3:ta,QuadraticBezierCurve:ea,QuadraticBezierCurve3:H9,SplineCurve:aa});var L6=class c extends q2{constructor(t=1,e=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:a,heightSegments:s};let i=t/2,r=e/2,l=Math.floor(a),n=Math.floor(s),o=l+1,h=n+1,p=t/l,u=e/n,m=[],d=[],z=[],g=[];for(let v=0;v<h;v++){let x=v*u-r;for(let y=0;y<o;y++){let M=y*p-i;d.push(M,-x,0),z.push(0,0,1),g.push(y/l),g.push(1-v/n)}}for(let v=0;v<n;v++)for(let x=0;x<l;x++){let y=x+o*v,M=x+o*(v+1),A=x+1+o*(v+1),b=x+1+o*v;m.push(y,M,b),m.push(M,A,b)}this.setIndex(m),this.setAttribute("position",new _2(d,3)),this.setAttribute("normal",new _2(z,3)),this.setAttribute("uv",new _2(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.width,t.height,t.widthSegments,t.heightSegments)}};var E9=class c extends q2{constructor(t=new H9(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,a=1,s=8,i=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:a,radialSegments:s,closed:i};let r=t.computeFrenetFrames(e,i);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let l=new Z,n=new Z,o=new V1,h=new Z,p=[],u=[],m=[],d=[];z(),this.setIndex(d),this.setAttribute("position",new _2(p,3)),this.setAttribute("normal",new _2(u,3)),this.setAttribute("uv",new _2(m,2));function z(){for(let y=0;y<e;y++)g(y);g(i===!1?e:0),x(),v()}function g(y){h=t.getPointAt(y/e,h);let M=r.normals[y],A=r.binormals[y];for(let b=0;b<=s;b++){let f=b/s*Math.PI*2,C=Math.sin(f),H=-Math.cos(f);n.x=H*M.x+C*A.x,n.y=H*M.y+C*A.y,n.z=H*M.z+C*A.z,n.normalize(),u.push(n.x,n.y,n.z),l.x=h.x+a*n.x,l.y=h.y+a*n.y,l.z=h.z+a*n.z,p.push(l.x,l.y,l.z)}}function v(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let A=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),f=(s+1)*y+M,C=(s+1)*(y-1)+M;d.push(A,b,C),d.push(b,f,C)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)o.x=y/e,o.y=M/s,m.push(o.x,o.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new c(new Cv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function F6(c){let t={};for(let e in c){t[e]={};for(let a in c[e]){let s=c[e][a];if(tu(s))s.isRenderTargetTexture?(O1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][a]=null):t[e][a]=s.clone();else if(Array.isArray(s))if(tu(s[0])){let i=[];for(let r=0,l=s.length;r<l;r++)i[r]=s[r].clone();t[e][a]=i}else t[e][a]=s.slice();else t[e][a]=s}}return t}function W2(c){let t={};for(let e=0;e<c.length;e++){let a=F6(c[e]);for(let s in a)t[s]=a[s]}return t}function tu(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function yv(c){let t=[];for(let e=0;e<c.length;e++)t.push(c[e].clone());return t}function ur(c){let t=c.getRenderTarget();return t===null?c.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:l0.workingColorSpace}var Ku={clone:F6,merge:W2},Av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,v3=class extends i3{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Av,this.fragmentShader=_v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=F6(t.uniforms),this.uniformsGroups=yv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let a={};for(let s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(e.extensions=a),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let a in t.uniforms){let s=t.uniforms[a];switch(this.uniforms[a]={},s.type){case"t":this.uniforms[a].value=e[s.value]||null;break;case"c":this.uniforms[a].value=new W1().setHex(s.value);break;case"v2":this.uniforms[a].value=new V1().fromArray(s.value);break;case"v3":this.uniforms[a].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[a].value=new f0().fromArray(s.value);break;case"m3":this.uniforms[a].value=new K1().fromArray(s.value);break;case"m4":this.uniforms[a].value=new J1().fromArray(s.value);break;default:this.uniforms[a].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sa=class extends v3{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},H6=class extends i3{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new W1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new V1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new s5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},r3=class extends H6{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V1(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W1(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W1(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W1(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return e0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return X3('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){X3('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ca=class extends i3{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ia=class extends i3{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function D5(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function n9(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}function Sv(c){function t(s,i){return c[s]-c[i]}let e=c.length,a=new Array(e);for(let s=0;s!==e;++s)a[s]=s;return a.sort(t),a}function eu(c,t,e){let a=c.length,s=new c.constructor(a);for(let i=0,r=0;r!==a;++i){let l=e[i]*t;for(let n=0;n!==t;++n)s[r++]=c[l+n]}return s}function Lv(c,t,e,a){let s=1,i=c[0];for(;i!==void 0&&i[a]===void 0;)i=c[s++];if(i===void 0)return;let r=i[a];if(r!==void 0)if(Array.isArray(r))do r=i[a],r!==void 0&&(t.push(i.time),e.push(...r)),i=c[s++];while(i!==void 0);else if(r.toArray!==void 0)do r=i[a],r!==void 0&&(t.push(i.time),r.toArray(e,e.length)),i=c[s++];while(i!==void 0);else do r=i[a],r!==void 0&&(t.push(i.time),e.push(r)),i=c[s++];while(i!==void 0)}var L4=class{constructor(t,e,a,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(a),this.sampleValues=e,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,a=this._cachedIndex,s=e[a],i=e[a-1];a:{t:{let r;e:{s:if(!(t<s)){for(let l=a+2;;){if(s===void 0){if(t<i)break s;return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===l)break;if(i=s,s=e[++a],t<s)break t}r=e.length;break e}if(!(t>=i)){let l=e[1];t<l&&(a=2,i=l);for(let n=a-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===n)break;if(s=i,i=e[--a-1],t>=i)break t}r=a,a=0;break e}break a}for(;a<r;){let l=a+r>>>1;t<e[l]?r=l:a=l+1}if(s=e[a],i=e[a-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,i,s)}return this.interpolate_(a,i,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,s=this.valueSize,i=t*s;for(let r=0;r!==s;++r)e[r]=a[i+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ra=class extends L4{constructor(t,e,a,s){super(t,e,a,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ci,endingEnd:Ci}}intervalChanged_(t,e,a){let s=this.parameterPositions,i=t-2,r=t+1,l=s[i],n=s[r];if(l===void 0)switch(this.getSettings_().endingStart){case yi:i=t,l=2*e-a;break;case Ai:i=s.length-2,l=e+s[i]-s[i+1];break;default:i=t,l=a}if(n===void 0)switch(this.getSettings_().endingEnd){case yi:r=t,n=2*a-e;break;case Ai:r=1,n=a+s[1]-s[0];break;default:r=t-1,n=e}let o=(a-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(n-a),this._offsetPrev=i*h,this._offsetNext=r*h}interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=t*l,o=n-l,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(a-e)/(s-e),z=d*d,g=z*d,v=-u*g+2*u*z-u*d,x=(1+u)*g+(-1.5-2*u)*z+(-.5+u)*d+1,y=(-1-m)*g+(1.5+m)*z+.5*d,M=m*g-m*z;for(let A=0;A!==l;++A)i[A]=v*r[h+A]+x*r[o+A]+y*r[n+A]+M*r[p+A];return i}},la=class extends L4{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=t*l,o=n-l,h=(a-e)/(s-e),p=1-h;for(let u=0;u!==l;++u)i[u]=r[o+u]*p+r[n+u]*h;return i}},na=class extends L4{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oa=class extends L4{interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=t*l,o=n-l,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(a-e)/(s-e),z=1-d;for(let g=0;g!==l;++g)i[g]=r[o+g]*z+r[n+g]*d;return i}let u=l*2,m=t-1;for(let d=0;d!==l;++d){let z=r[o+d],g=r[n+d],v=m*u+d*2,x=p[v],y=p[v+1],M=t*u+d*2,A=h[M],b=h[M+1],f=Ev(a,e,x,A,s);i[d]=Ju(f,z,y,b,g)}return i}};function Ju(c,t,e,a,s){let i=1-c;return i*i*i*t+3*i*i*c*e+3*i*c*c*a+c*c*c*s}function Hv(c,t,e,a,s){let i=1-c;return 3*i*i*(e-t)+6*i*c*(a-e)+3*c*c*(s-a)}function Ev(c,t,e,a,s){let i=(c-t)/(s-t);for(let r=0;r<8;r++){let l=Ju(i,t,e,a,s)-c;if(Math.abs(l)<1e-10)break;let n=Hv(i,t,e,a,s);if(Math.abs(n)<1e-10)break;i=Math.max(0,Math.min(1,i-l/n))}return i}var f3=class{constructor(t,e,a,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=D5(e,this.TimeBufferType),this.values=D5(a,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,a;if(e.toJSON!==this.toJSON)a=e.toJSON(t);else{a={name:t.name,times:D5(t.times,Array),values:D5(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(a.interpolation=s),n9(t.settings)&&(a.settings={inTangents:D5(t.settings.inTangents,Array),outTangents:D5(t.settings.outTangents,Array)})}return a.type=t.ValueTypeName,a}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case C6:e=this.InterpolantFactoryMethodDiscrete;break;case y6:e=this.InterpolantFactoryMethodLinear;break;case Re:e=this.InterpolantFactoryMethodSmooth;break;case wi:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return O1("KeyframeTrack:",a),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C6;case this.InterpolantFactoryMethodLinear:return y6;case this.InterpolantFactoryMethodSmooth:return Re;case this.InterpolantFactoryMethodBezier:return wi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let a=0,s=e.length;a!==s;++a)e[a]+=t;n9(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let a=0,s=e.length;a!==s;++a)e[a]*=t;n9(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}trim(t,e){let a=this.times,s=a.length,i=0,r=s-1;for(;i!==s&&a[i]<t;)++i;for(;r!==-1&&a[r]>e;)--r;if(++r,i!==0||r!==s){i>=r&&(r=Math.max(r,1),i=r-1);let l=this.getValueSize();this.times=a.slice(i,r),this.values=this.values.slice(i*l,r*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(G1("KeyframeTrack: Invalid value size in track.",this),t=!1);let a=this.times,s=this.values,i=a.length;i===0&&(G1("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let l=0;l!==i;l++){let n=a[l];if(typeof n=="number"&&isNaN(n)){G1("KeyframeTrack: Time is not a valid number.",this,l,n),t=!1;break}if(r!==null&&r>n){G1("KeyframeTrack: Out of order keys.",this,l,n,r),t=!1;break}r=n}if(s!==void 0&&kg(s))for(let l=0,n=s.length;l!==n;++l){let o=s[l];if(isNaN(o)){G1("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),a=this.getValueSize(),s=this.getInterpolation()===Re,i=t.length-1,r=1;for(let l=1;l<i;++l){let n=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(s)n=!0;else{let p=l*a,u=p-a,m=p+a;for(let d=0;d!==a;++d){let z=e[p+d];if(z!==e[u+d]||z!==e[m+d]){n=!0;break}}}if(n){if(l!==r){t[r]=t[l];let p=l*a,u=r*a;for(let m=0;m!==a;++m)e[u+m]=e[p+m]}++r}}if(i>0){t[r]=t[i];for(let l=i*a,n=r*a,o=0;o!==a;++o)e[n+o]=e[l+o];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*a)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),a=this.constructor,s=new a(this.name,t,e);return s.createInterpolant=this.createInterpolant,n9(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function au(c,t){for(let e=0,a=c.length;e!==a;e+=2)c[e]+=t}function su(c,t){for(let e=0,a=c.length;e!==a;e+=2)c[e]*=t}f3.prototype.ValueTypeName="";f3.prototype.TimeBufferType=Float32Array;f3.prototype.ValueBufferType=Float32Array;f3.prototype.DefaultInterpolation=y6;var r5=class extends f3{constructor(t,e,a){super(t,e,a)}};r5.prototype.ValueTypeName="bool";r5.prototype.ValueBufferType=Array;r5.prototype.DefaultInterpolation=C6;r5.prototype.InterpolantFactoryMethodLinear=void 0;r5.prototype.InterpolantFactoryMethodSmooth=void 0;var T9=class extends f3{constructor(t,e,a,s){super(t,e,a,s)}};T9.prototype.ValueTypeName="color";var l5=class extends f3{constructor(t,e,a,s){super(t,e,a,s)}};l5.prototype.ValueTypeName="number";var ha=class extends L4{constructor(t,e,a,s){super(t,e,a,s)}interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=(a-e)/(s-e),o=t*l;for(let h=o+l;o!==h;o+=4)k3.slerpFlat(i,0,r,o-l,r,o,n);return i}},n5=class extends f3{constructor(t,e,a,s){super(t,e,a,s)}InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}};n5.prototype.ValueTypeName="quaternion";n5.prototype.InterpolantFactoryMethodSmooth=void 0;var o5=class extends f3{constructor(t,e,a){super(t,e,a)}};o5.prototype.ValueTypeName="string";o5.prototype.ValueBufferType=Array;o5.prototype.DefaultInterpolation=C6;o5.prototype.InterpolantFactoryMethodLinear=void 0;o5.prototype.InterpolantFactoryMethodSmooth=void 0;var N5=class extends f3{constructor(t,e,a,s){super(t,e,a,s)}};N5.prototype.ValueTypeName="vector";var V9=class{constructor(t="",e=-1,a=[],s=Ru){this.name=t,this.tracks=a,this.duration=e,this.blendMode=s,this.uuid=k4(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],a=t.tracks,s=1/(t.fps||1);for(let r=0,l=a.length;r!==l;++r)e.push(Vv(a[r]).scale(s));let i=new this(t.name,t.duration,e,t.blendMode);return i.uuid=t.uuid,i.userData=JSON.parse(t.userData||"{}"),i}static toJSON(t){let e=[],a=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let i=0,r=a.length;i!==r;++i)e.push(f3.toJSON(a[i]));return s}static CreateFromMorphTargetSequence(t,e,a,s){let i=e.length,r=[];for(let l=0;l<i;l++){let n=[],o=[];n.push((l+i-1)%i,l,(l+1)%i),o.push(0,1,0);let h=Sv(n);n=eu(n,1,h),o=eu(o,1,h),!s&&n[0]===0&&(n.push(i),o.push(o[0])),r.push(new l5(".morphTargetInfluences["+e[l].name+"]",n,o).scale(1/a))}return new this(t,-1,r)}static findByName(t,e){let a=t;if(!Array.isArray(t)){let s=t;a=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<a.length;s++)if(a[s].name===e)return a[s];return null}static CreateClipsFromMorphTargetSequences(t,e,a){let s={},i=/^([\w-]*?)([\d]+)$/;for(let l=0,n=t.length;l<n;l++){let o=t[l],h=o.name.match(i);if(h&&h.length>1){let p=h[1],u=s[p];u||(s[p]=u=[]),u.push(o)}}let r=[];for(let l in s)r.push(this.CreateFromMorphTargetSequence(l,s[l],e,a));return r}resetDuration(){let t=this.tracks,e=0;for(let a=0,s=t.length;a!==s;++a){let i=this.tracks[a];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let a=0;a<this.tracks.length;a++)t.push(this.tracks[a].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Tv(c){switch(c.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return l5;case"vector":case"vector2":case"vector3":case"vector4":return N5;case"color":return T9;case"quaternion":return n5;case"bool":case"boolean":return r5;case"string":return o5}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+c)}function Vv(c){if(c.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Tv(c.type);if(c.times===void 0){let a=[],s=[];Lv(c.keys,a,s,"value"),c.times=a,c.values=s}let e;return t.parse!==void 0?e=t.parse(c):e=new t(c.name,c.times,c.values,c.interpolation),n9(c.settings)&&(e.settings={inTangents:D5(c.settings.inTangents,Float32Array),outTangents:D5(c.settings.outTangents,Float32Array)}),e}var A4={enabled:!1,files:{},add:function(c,t){this.enabled!==!1&&(cu(c)||(this.files[c]=t))},get:function(c){if(this.enabled!==!1&&!cu(c))return this.files[c]},remove:function(c){delete this.files[c]},clear:function(){this.files={}}};function cu(c){try{let t=c.slice(c.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ua=class{constructor(t,e,a){let s=this,i=!1,r=0,l=0,n,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=a,this._abortController=null,this.itemStart=function(h){l++,i===!1&&s.onStart!==void 0&&s.onStart(h,r,l),i=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,l),r===l&&(i=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),n?n(h):h},this.setURLModifier=function(h){return n=h,this},this.addHandler=function(h,p){return o.push(h,p),this},this.removeHandler=function(h){let p=o.indexOf(h);return p!==-1&&o.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=o.length;p<u;p+=2){let m=o[p],d=o[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new ua,H4=class{constructor(t){this.manager=t!==void 0?t:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let a=this;return new Promise(function(s,i){a.load(t,s,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};H4.DEFAULT_MATERIAL_NAME="__DEFAULT";var e5={},Si=class extends Error{constructor(t,e){super(t),this.response=e}},X7=class extends H4{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,a,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=A4.get(`file:${t}`);if(i!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(i),this.manager.itemEnd(t)},0);return}if(e5[t]!==void 0){e5[t].push({onLoad:e,onProgress:a,onError:s});return}e5[t]=[],e5[t].push({onLoad:e,onProgress:a,onError:s});let r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,n=this.responseType;fetch(r).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&O1("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let h=e5[t],p=o.body.getReader(),u=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),m=u?parseInt(u):0,d=m!==0,z=0,g=new ReadableStream({start(v){x();function x(){p.read().then(({done:y,value:M})=>{if(y)v.close();else{z+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:d,loaded:z,total:m});for(let b=0,f=h.length;b<f;b++){let C=h[b];C.onProgress&&C.onProgress(A)}v.enqueue(M),x()}},y=>{v.error(y)})}}});return new Response(g)}else throw new Si(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(n){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return o.json();default:if(l==="")return o.text();{let p=/charset="?([^;"\s]*)"?/i.exec(l),u=p&&p[1]?p[1].toLowerCase():void 0,m=new TextDecoder(u);return o.arrayBuffer().then(d=>m.decode(d))}}}).then(o=>{A4.add(`file:${t}`,o);let h=e5[t];delete e5[t];for(let p=0,u=h.length;p<u;p++){let m=h[p];m.onLoad&&m.onLoad(o)}}).catch(o=>{let h=e5[t];if(h===void 0)throw this.manager.itemError(t),o;delete e5[t];for(let p=0,u=h.length;p<u;p++){let m=h[p];m.onError&&m.onError(o)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var A7=new WeakMap,ma=class extends H4{constructor(t){super(t)}load(t,e,a,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=this,r=A4.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)i.manager.itemStart(t),setTimeout(function(){e&&e(r),i.manager.itemEnd(t)},0);else{let p=A7.get(r);p===void 0&&(p=[],A7.set(r,p)),p.push({onLoad:e,onError:s})}return r}let l=V7("img");function n(){h(),e&&e(this);let p=A7.get(this)||[];for(let u=0;u<p.length;u++){let m=p[u];m.onLoad&&m.onLoad(this)}A7.delete(this),i.manager.itemEnd(t)}function o(p){h(),s&&s(p),A4.remove(`image:${t}`);let u=A7.get(this)||[];for(let m=0;m<u.length;m++){let d=u[m];d.onError&&d.onError(p)}A7.delete(this),i.manager.itemError(t),i.manager.itemEnd(t)}function h(){l.removeEventListener("load",n,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",n,!1),l.addEventListener("error",o,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),A4.add(`image:${t}`,l),i.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var k9=class extends H4{constructor(t){super(t)}load(t,e,a,s){let i=new M2,r=new ma(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(l){i.image=l,i.needsUpdate=!0,e!==void 0&&e(i)},a,s),i}},j7=class extends e2{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new W1(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var xi=new J1,iu=new Z,ru=new Z,Y7=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V1(512,512),this.mapType=x3,this.map=null,this.mapPass=null,this.matrix=new J1,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new I5,this._frameExtents=new V1(1,1),this._viewportCount=1,this._viewports=[new f0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(iu),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,a,s){xi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.setFromProjectionMatrix(xi,t.coordinateSystem,t.reversedDepth);let i=this._frameExtents,r=s?s.z/i.x:1,l=s?s.w/i.y:1,n=s?s.x/i.x:0,o=s?s.y/i.y:0;t.coordinateSystem===T7||t.reversedDepth?e.set(.5*r,0,0,.5*r+n,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+n,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),e.multiply(xi)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ve=new Z,ke=new k3,y4=new Z,F9=class extends e2{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new J1,this.projectionMatrix=new J1,this.projectionMatrixInverse=new J1,this.coordinateSystem=W3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ve,ke,y4),y4.x===1&&y4.y===1&&y4.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ve,ke,y4.set(1,1,1)).invert()}updateWorldMatrix(t,e,a=!1){let s=super.updateWorldMatrix(t,e,a);return this.matrixWorld.decompose(Ve,ke,y4),y4.x===1&&y4.y===1&&y4.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ve,ke,y4.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},R5=new Z,lu=new V1,nu=new V1,f2=class extends F9{constructor(t=50,e=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=A6*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(o9*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return A6*2*Math.atan(Math.tan(o9*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,a){R5.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(R5.x,R5.y).multiplyScalar(-t/R5.z),R5.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(R5.x,R5.y).multiplyScalar(-t/R5.z)}getViewSize(t,e){return this.getViewBounds(t,lu,nu),e.subVectors(nu,lu)}setViewOffset(t,e,a,s,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(o9*.5*this.fov)/this.zoom,a=2*e,s=this.aspect*a,i=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let n=r.fullWidth,o=r.fullHeight;i+=r.offsetX*s/n,e-=r.offsetY*a/o,s*=r.width/n,a*=r.height/o}let l=this.filmOffset;l!==0&&(i+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Li=class extends Y7{constructor(){super(new f2(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,a=A6*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,i=t.distance||e.far;(a!==e.fov||s!==e.aspect||i!==e.far)&&(e.fov=a,e.aspect=s,e.far=i,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},R9=class extends j7{constructor(t,e,a=0,s=Math.PI/3,i=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(e2.DEFAULT_UP),this.updateMatrix(),this.target=new e2,this.distance=a,this.angle=s,this.penumbra=i,this.decay=r,this.map=null,this.shadow=new Li}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Hi=class extends Y7{constructor(){super(new f2(90,1,.5,500)),this.isPointLightShadow=!0}},D9=class extends j7{constructor(t,e,a=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=s,this.shadow=new Hi}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},E6=class extends F9{constructor(t=-1,e=1,a=1,s=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=a,this.bottom=s,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,a,s,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2,i=a-t,r=a+t,l=s+e,n=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=o*this.view.offsetX,r=i+o*this.view.width,l-=h*this.view.offsetY,n=l-h*this.view.height}this.projectionMatrix.makeOrthographic(i,r,l,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ei=class extends Y7{constructor(){super(new E6(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},P9=class extends j7{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(e2.DEFAULT_UP),this.updateMatrix(),this.target=new e2,this.shadow=new Ei}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var h5=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Mi=new WeakMap,Z9=class extends H4{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&O1("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&O1("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,a,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let i=this,r=A4.get(`image-bitmap:${t}`);if(r!==void 0){if(i.manager.itemStart(t),r.then){r.then(o=>{Mi.has(r)===!0?(s&&s(Mi.get(r)),i.manager.itemError(t),i.manager.itemEnd(t)):(e&&e(o),i.manager.itemEnd(t))});return}setTimeout(function(){e&&e(r),i.manager.itemEnd(t)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let n=fetch(t,l).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign({},i.options,{colorSpaceConversion:"none"}))}).then(function(o){return A4.add(`image-bitmap:${t}`,o),e&&e(o),i.manager.itemEnd(t),o}).catch(function(o){s&&s(o),Mi.set(n,o),A4.remove(`image-bitmap:${t}`),i.manager.itemError(t),i.manager.itemEnd(t)});A4.add(`image-bitmap:${t}`,n),i.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _7=-90,S7=1,K7=class extends e2{constructor(t,e,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new f2(_7,S7,t,e);s.layers=this.layers,this.add(s);let i=new f2(_7,S7,t,e);i.layers=this.layers,this.add(i);let r=new f2(_7,S7,t,e);r.layers=this.layers,this.add(r);let l=new f2(_7,S7,t,e);l.layers=this.layers,this.add(l);let n=new f2(_7,S7,t,e);n.layers=this.layers,this.add(n);let o=new f2(_7,S7,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[a,s,i,r,l,n]=e;for(let o of e)this.remove(o);if(t===W3)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(t===T7)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,r,l,n,o,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let z=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(a,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(a,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(a,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(a,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(a,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),a.texture.mipmapsAutoUpdate=z,t.setRenderTarget(a,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,m),t.xr.enabled=d,a.texture.needsPMREMUpdate=!0}},pa=class extends f2{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mr="\\[\\]\\.:\\/",kv=new RegExp("["+mr+"]","g"),pr="[^"+mr+"]",Fv="[^"+mr.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",pr),Dv=/(WCOD+)?/.source.replace("WCOD",Fv),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pr),Zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pr),Bv=new RegExp("^"+Rv+Dv+Pv+Zv+"$"),Iv=["material","materials","bones","map"],Fe=["__proto__","constructor","prototype"],Ti=class{constructor(t,e,a){let s=a||F0.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let a=this._targetGroup.nCachedObjects_,s=this._bindings[a];s!==void 0&&s.getValue(t,e)}setValue(t,e){let a=this._bindings;for(let s=this._targetGroup.nCachedObjects_,i=a.length;s!==i;++s)a[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].unbind()}},F0=class c{constructor(t,e,a){this.path=e,this.parsedPath=a||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,a){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,a):new c(t,e,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kv,"")}static parseTrackName(t){let e=Bv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=a.nodeName&&a.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let i=a.nodeName.substring(s+1);Iv.indexOf(i)!==-1&&(a.nodeName=a.nodeName.substring(0,s),a.objectName=i)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(e);if(a!==void 0)return a}if(t.children){let a=function(i){for(let r=0;r<i.length;r++){let l=i[r];if(l.name===e||l.uuid===e)return l;let n=a(l.children);if(n)return n}return null},s=a(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)t[e++]=a[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let a=this.resolvedProperty;for(let s=0,i=a.length;s!==i;++s)a[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,a=e.objectName,s=e.propertyName,i=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){O1("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fe.includes(a)||Fe.includes(e.objectIndex)||Fe.includes(s)||Fe.includes(i)){G1("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let o=e.objectIndex;switch(a){case"materials":if(!t.material){G1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){G1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){G1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){G1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){G1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){G1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(o!==void 0){if(t[o]===void 0){G1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let r=t[s];if(r===void 0){let o=e.nodeName;G1("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let n=this.BindingType.Direct;if(i!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){G1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){G1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}if(r[i]===void 0){G1("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}n=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else r.fromArray!==void 0&&r.toArray!==void 0?(n=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(n=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[n],this.setValue=this.SetterByBindingTypeAndVersioning[n][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};F0.Composite=Ti;F0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};F0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};F0.prototype.GetterByBindingType=[F0.prototype._getValue_direct,F0.prototype._getValue_array,F0.prototype._getValue_arrayElement,F0.prototype._getValue_toArray];F0.prototype.SetterByBindingTypeAndVersioning=[[F0.prototype._setValue_direct,F0.prototype._setValue_direct_setNeedsUpdate,F0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[F0.prototype._setValue_array,F0.prototype._setValue_array_setNeedsUpdate,F0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[F0.prototype._setValue_arrayElement,F0.prototype._setValue_arrayElement_setNeedsUpdate,F0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[F0.prototype._setValue_fromArray,F0.prototype._setValue_fromArray_setNeedsUpdate,F0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ww=new Float32Array(1);var ou=new J1,B9=class{constructor(t,e,a=0,s=1/0){this.ray=new B5(t,e),this.near=a,this.far=s,this.camera=null,this.layers=new R7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):G1("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(t,e=!0,a=[]){return Vi(t,this,a,e),a.sort(hu),a}intersectObjects(t,e=!0,a=[]){for(let s=0,i=t.length;s<i;s++)Vi(t[s],this,a,e);return a.sort(hu),a}};function hu(c,t){return c.distance-t.distance}function Vi(c,t,e,a){let s=!0;if(c.layers.test(t.layers)&&c.raycast(t,e)===!1&&(s=!1),s===!0&&a===!0){let i=c.children;for(let r=0,l=i.length;r<l;r++)Vi(i[r],t,e,!0)}}var ki=class{static{this.prototype.isMatrix2=!0}constructor(t,e,a,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,a,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let a=0;a<4;a++)this.elements[a]=t[a+e];return this}set(t,e,a,s){let i=this.elements;return i[0]=t,i[2]=e,i[1]=a,i[3]=s,this}};function dr(c,t,e,a){let s=Nv(a);switch(e){case Qi:return c*t;case za:return c*t/s.components*s.byteLength;case xa:return c*t/s.components*s.byteLength;case U5:return c*t*2/s.components*s.byteLength;case Ma:return c*t*2/s.components*s.byteLength;case tr:return c*t*3/s.components*s.byteLength;case J3:return c*t*4/s.components*s.byteLength;case ba:return c*t*4/s.components*s.byteLength;case G9:case q9:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case W9:case X9:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Ca:case Aa:return Math.max(c,16)*Math.max(t,8)/4;case wa:case ya:return Math.max(c,8)*Math.max(t,8)/2;case _a:case Sa:case Ha:case Ea:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*8;case La:case j9:case Ta:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((c+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((c+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((c+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((c+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((c+5)/6)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((c+7)/8)*Math.floor((t+4)/5)*16;case Za:return Math.floor((c+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((c+7)/8)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((c+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((c+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((c+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((c+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((c+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((c+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Xa:case ja:return Math.ceil(c/4)*Math.ceil(t/4)*16;case Ya:case Ka:return Math.ceil(c/4)*Math.ceil(t/4)*8;case Y9:case Ja:return Math.ceil(c/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nv(c){switch(c){case x3:case Yi:return{byteLength:1,components:1};case t8:case Ki:case p4:return{byteLength:2,components:1};case va:case fa:return{byteLength:2,components:4};case m4:case ga:case n3:return{byteLength:4,components:1};case Ji:case $i:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${c}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?O1("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mm(){let c=null,t=!1,e=null,a=null;function s(i,r){a=c.requestAnimationFrame(s),e(i,r)}return{start:function(){t!==!0&&e!==null&&c!==null&&(a=c.requestAnimationFrame(s),t=!0)},stop:function(){c!==null&&c.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){c=i}}}function Uv(c){let t=new WeakMap;function e(n,o){let h=n.array,p=n.usage,u=h.byteLength,m=c.createBuffer();c.bindBuffer(o,m),c.bufferData(o,h,p),n.onUploadCallback();let d;if(h instanceof Float32Array)d=c.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=c.HALF_FLOAT;else if(h instanceof Uint16Array)d=c.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=c.SHORT;else if(h instanceof Uint32Array)d=c.UNSIGNED_INT;else if(h instanceof Int32Array)d=c.INT;else if(h instanceof Int8Array)d=c.BYTE;else if(h instanceof Uint8Array)d=c.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=c.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:n.version,size:u}}function a(n,o,h){let p=o.array,u=o.updateRanges;if(c.bindBuffer(h,n),u.length===0)c.bufferSubData(h,0,p);else{u.sort(s);let m=0;for(let d=1;d<u.length;d++){let z=u[m],g=u[d];g.start<=z.start+z.count+1?z.count=Math.max(z.count,g.start+g.count-z.start):(++m,u[m]=g)}u.length=m+1;for(let d=0,z=u.length;d<z;d++){let g=u[d];c.bufferSubData(h,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(n,o){return n.start-o.start}function i(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)}function r(n){n.isInterleavedBufferAttribute&&(n=n.data);let o=t.get(n);o&&(c.deleteBuffer(o.buffer),t.delete(n))}function l(n,o){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let p=t.get(n);(!p||p.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let h=t.get(n);if(h===void 0)t.set(n,e(n,o));else if(h.version<n.version){if(h.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(h.buffer,n,o),h.version=n.version}}return{get:i,remove:r,update:l}}var Gv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qv=`#ifdef USE_ALPHAHASH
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
#endif`,Wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kv=`#ifdef USE_AOMAP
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
#endif`,Jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,Qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,df=`#define PI 3.141592653589793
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
} // validated`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Df=`#ifdef USE_ANISOTROPY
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
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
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
#endif`,Of=`uniform sampler2D dfgLUT;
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
}`,Uf=`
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tz=`#if defined( USE_POINTS_UV )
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
#endif`,ez=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,az=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sz=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cz=`#if defined( USE_MORPHCOLORS )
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
#endif`,iz=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rz=`#ifdef USE_MORPHTARGETS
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
#endif`,lz=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nz=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oz=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hz=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uz=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mz=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pz=`#ifdef USE_NORMALMAP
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
#endif`,dz=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gz=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vz=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fz=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zz=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xz=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mz=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bz=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wz=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cz=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yz=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Az=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_z=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sz=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lz=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hz=`float getShadowMask() {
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
}`,Ez=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tz=`#ifdef USE_SKINNING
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
#endif`,Vz=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kz=`#ifdef USE_SKINNING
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
#endif`,Fz=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rz=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dz=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pz=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zz=`#ifdef USE_TRANSMISSION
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
#endif`,Bz=`#ifdef USE_TRANSMISSION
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
#endif`,Iz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uz=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gz=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qz=`uniform sampler2D t2D;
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
}`,Wz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xz=`uniform float backgroundBlurriness;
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
}`,jz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yz=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kz=`#include <common>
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
}`,Jz=`#if DEPTH_PACKING == 3200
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
}`,$z=`#define DISTANCE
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
}`,Qz=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,ix=`uniform vec3 diffuse;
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
}`,rx=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,dx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,fx=`#define TOON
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
}`,zx=`uniform float size;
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
}`,xx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,a0={alphahash_fragment:Gv,alphahash_pars_fragment:qv,alphamap_fragment:Wv,alphamap_pars_fragment:Xv,alphatest_fragment:jv,alphatest_pars_fragment:Yv,aomap_fragment:Kv,aomap_pars_fragment:Jv,batching_pars_vertex:$v,batching_vertex:Qv,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:af,iridescence_fragment:sf,bumpmap_pars_fragment:cf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:nf,clipping_planes_vertex:of,color_fragment:hf,color_pars_fragment:uf,color_pars_vertex:mf,color_vertex:pf,common:df,defaultnormal_vertex:gf,displacementmap_pars_vertex:vf,displacementmap_vertex:ff,emissivemap_fragment:zf,emissivemap_pars_fragment:xf,colorspace_fragment:Mf,colorspace_pars_fragment:bf,envmap_fragment:wf,envmap_common_pars_fragment:Cf,envmap_pars_fragment:yf,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Df,envmap_vertex:_f,fog_vertex:Sf,fog_pars_vertex:Lf,fog_fragment:Hf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:Vf,lights_lambert_fragment:kf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Rf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Bf,lights_phong_pars_fragment:If,lights_physical_fragment:Nf,lights_physical_pars_fragment:Of,lights_fragment_begin:Uf,lights_fragment_maps:Gf,lights_fragment_end:qf,lightprobes_pars_fragment:Wf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Kf,map_fragment:Jf,map_pars_fragment:$f,map_particle_fragment:Qf,map_particle_pars_fragment:tz,metalnessmap_fragment:ez,metalnessmap_pars_fragment:az,morphinstance_vertex:sz,morphcolor_vertex:cz,morphnormal_vertex:iz,morphtarget_pars_vertex:rz,morphtarget_vertex:lz,normal_fragment_begin:nz,normal_fragment_maps:oz,normal_pars_fragment:hz,normal_pars_vertex:uz,normal_vertex:mz,normalmap_pars_fragment:pz,clearcoat_normal_fragment_begin:dz,clearcoat_normal_fragment_maps:gz,clearcoat_pars_fragment:vz,iridescence_pars_fragment:fz,opaque_fragment:zz,packing:xz,premultiplied_alpha_fragment:Mz,project_vertex:bz,dithering_fragment:wz,dithering_pars_fragment:Cz,roughnessmap_fragment:yz,roughnessmap_pars_fragment:Az,shadowmap_pars_fragment:_z,shadowmap_pars_vertex:Sz,shadowmap_vertex:Lz,shadowmask_pars_fragment:Hz,skinbase_vertex:Ez,skinning_pars_vertex:Tz,skinning_vertex:Vz,skinnormal_vertex:kz,specularmap_fragment:Fz,specularmap_pars_fragment:Rz,tonemapping_fragment:Dz,tonemapping_pars_fragment:Pz,transmission_fragment:Zz,transmission_pars_fragment:Bz,uv_pars_fragment:Iz,uv_pars_vertex:Nz,uv_vertex:Oz,worldpos_vertex:Uz,background_vert:Gz,background_frag:qz,backgroundCube_vert:Wz,backgroundCube_frag:Xz,cube_vert:jz,cube_frag:Yz,depth_vert:Kz,depth_frag:Jz,distance_vert:$z,distance_frag:Qz,equirect_vert:tx,equirect_frag:ex,linedashed_vert:ax,linedashed_frag:sx,meshbasic_vert:cx,meshbasic_frag:ix,meshlambert_vert:rx,meshlambert_frag:lx,meshmatcap_vert:nx,meshmatcap_frag:ox,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:mx,meshphong_frag:px,meshphysical_vert:dx,meshphysical_frag:gx,meshtoon_vert:vx,meshtoon_frag:fx,points_vert:zx,points_frag:xx,shadow_vert:Mx,shadow_frag:bx,sprite_vert:wx,sprite_frag:Cx},tt=class extends c3{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let a={width:t,height:t,depth:1},s=[a,a,a,a,a,a];this.texture=new y9(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new q7(5,5,5),i=new v3({name:"CubemapFromEquirect",uniforms:F6(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:l3,blending:T6});i.uniforms.tEquirect.value=e;let r=new o2(s,i),l=e.minFilter;return e.minFilter===T4&&(e.minFilter=x2),new K7(1,10,this).update(t,r),e.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,a=!0,s=!0){let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,a,s);t.setRenderTarget(i)}},ss=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new K7(1,10,null),this._boxMesh=new o2(new q7(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let a;return t.mapping===u5||t.mapping===O5?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qu(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=t,this.render(e,0,a),e}render(t,e,a){let s=this._boxMesh,i=this._cubeCamera;s.material=a,i.renderTarget=t,i.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),i.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cs(c,t,e){return new tt(c,{minFilter:T4,generateMipmaps:t,type:p4,colorSpace:s3,depthBuffer:e})}function s8(c,t,e){return new v3({name:c,uniforms:t,vertexShader:a0.cube_vert,fragmentShader:e,side:l3,blending:T6,depthTest:!1,depthWrite:!1})}function Qu(c){return s8(c+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(c){return s8(c+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yx=256,em=256,Ax=512,fr=class{constructor(t){this._cubeMapGenerator=new ss(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,a=null){let s=e*9-1,i=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(J9(6/i),16),yx),l=Math.min(2*r,em),n=2/l,o=2/r,h=Math.max(Math.sqrt(Math.max(i*i-o*o/3-n*n/6,0)),.25*o);a!==null&&a.width!==r&&(a.dispose(),a=null),a===null&&(a=cs(r,!1,!1),a.texture.minFilter=x2);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_x());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/l),u.sourceSize.value=l,u.radius.value=r>16?Math.ceil(4*h/n):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===u5||t.mapping===O5?e[0].width||e[0].image.width:e.width/8,i=Math.min(Math.max(J9(s),em),Ax);return this._sourceTarget!==null&&this._sourceTarget.width!==i&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cs(i,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _x(){return s8("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var L1={common:{diffuse:{value:new W1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K1},alphaMap:{value:null},alphaMapTransform:{value:new K1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K1}},envmap:{envMap:{value:null},envMapRotation:{value:new K1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K1},normalScale:{value:new V1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W1(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K1},alphaTest:{value:0},uvTransform:{value:new K1}},sprite:{diffuse:{value:new W1(16777215)},opacity:{value:1},center:{value:new V1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K1},alphaMap:{value:null},alphaMapTransform:{value:new K1},alphaTest:{value:0}}},R4={basic:{uniforms:W2([L1.common,L1.specularmap,L1.envmap,L1.aomap,L1.lightmap,L1.fog]),vertexShader:a0.meshbasic_vert,fragmentShader:a0.meshbasic_frag},lambert:{uniforms:W2([L1.common,L1.specularmap,L1.envmap,L1.aomap,L1.lightmap,L1.emissivemap,L1.bumpmap,L1.normalmap,L1.displacementmap,L1.fog,L1.lights,{emissive:{value:new W1(0)},envMapIntensity:{value:1}}]),vertexShader:a0.meshlambert_vert,fragmentShader:a0.meshlambert_frag},phong:{uniforms:W2([L1.common,L1.specularmap,L1.envmap,L1.aomap,L1.lightmap,L1.emissivemap,L1.bumpmap,L1.normalmap,L1.displacementmap,L1.fog,L1.lights,{emissive:{value:new W1(0)},specular:{value:new W1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:a0.meshphong_vert,fragmentShader:a0.meshphong_frag},standard:{uniforms:W2([L1.common,L1.envmap,L1.aomap,L1.lightmap,L1.emissivemap,L1.bumpmap,L1.normalmap,L1.displacementmap,L1.roughnessmap,L1.metalnessmap,L1.fog,L1.lights,{emissive:{value:new W1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag},toon:{uniforms:W2([L1.common,L1.aomap,L1.lightmap,L1.emissivemap,L1.bumpmap,L1.normalmap,L1.displacementmap,L1.gradientmap,L1.fog,L1.lights,{emissive:{value:new W1(0)}}]),vertexShader:a0.meshtoon_vert,fragmentShader:a0.meshtoon_frag},matcap:{uniforms:W2([L1.common,L1.bumpmap,L1.normalmap,L1.displacementmap,L1.fog,{matcap:{value:null}}]),vertexShader:a0.meshmatcap_vert,fragmentShader:a0.meshmatcap_frag},points:{uniforms:W2([L1.points,L1.fog]),vertexShader:a0.points_vert,fragmentShader:a0.points_frag},dashed:{uniforms:W2([L1.common,L1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:a0.linedashed_vert,fragmentShader:a0.linedashed_frag},depth:{uniforms:W2([L1.common,L1.displacementmap]),vertexShader:a0.depth_vert,fragmentShader:a0.depth_frag},normal:{uniforms:W2([L1.common,L1.bumpmap,L1.normalmap,L1.displacementmap,{opacity:{value:1}}]),vertexShader:a0.meshnormal_vert,fragmentShader:a0.meshnormal_frag},sprite:{uniforms:W2([L1.sprite,L1.fog]),vertexShader:a0.sprite_vert,fragmentShader:a0.sprite_frag},background:{uniforms:{uvTransform:{value:new K1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:a0.background_vert,fragmentShader:a0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K1}},vertexShader:a0.backgroundCube_vert,fragmentShader:a0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:a0.cube_vert,fragmentShader:a0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:a0.equirect_vert,fragmentShader:a0.equirect_frag},distance:{uniforms:W2([L1.common,L1.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:a0.distance_vert,fragmentShader:a0.distance_frag},shadow:{uniforms:W2([L1.lights,L1.fog,{color:{value:new W1(0)},opacity:{value:1}}]),vertexShader:a0.shadow_vert,fragmentShader:a0.shadow_frag}};R4.physical={uniforms:W2([R4.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K1},clearcoatNormalScale:{value:new V1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K1},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K1},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K1},sheen:{value:0},sheenColor:{value:new W1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K1},transmissionSamplerSize:{value:new V1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K1},attenuationDistance:{value:0},attenuationColor:{value:new W1(0)},specularColor:{value:new W1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K1},anisotropyVector:{value:new V1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K1}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag};var es={r:0,b:0,g:0},Sx=new J1,bm=new K1;bm.set(-1,0,0,0,1,0,0,0,1);function Lx(c,t,e,a,s,i){let r=new W1(0),l=s===!0?0:1,n,o,h=null,p=0,u=null,m=new WeakMap,d=null;function z(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let f=b.mapping;(f===u5||f===O5||f===N9||f===O9)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(A):b=t.get(b)}return b}function g(A){let b=A.background,f=m.get(A);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(A,f));let C=A.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==C){let H=b.image;if(!(H&&(b.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;d===null&&(d=new fr(c)),f.renderTarget=d.fromTexture(b,C,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=C}return f.renderTarget.texture}function v(A){let b=!1,f=z(A);f===null?y(r,l):f&&f.isColor&&(y(f,1),b=!0);let C=c.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,i):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(c.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),c.clear(c.autoClearColor,c.autoClearDepth,c.autoClearStencil))}function x(A,b){let f=z(b);f&&f.isCubeTexture?(o===void 0&&(o=new o2(new q7(1,1,1),new v3({name:"BackgroundCubeMaterial",uniforms:F6(R4.backgroundCube.uniforms),vertexShader:R4.backgroundCube.vertexShader,fragmentShader:R4.backgroundCube.fragmentShader,side:l3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(C,H,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(o)),o.material.uniforms.envMap.value=f,o.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(bm),o.material.toneMapped=l0.getTransfer(f.colorSpace)!==w0,(h!==f||p!==f.version||u!==c.toneMapping)&&(o.material.needsUpdate=!0,h=f,p=f.version,u=c.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null)):f&&f.isTexture&&(n===void 0&&(n=new o2(new L6(2,2),new v3({name:"BackgroundMaterial",uniforms:F6(R4.background.uniforms),vertexShader:R4.background.vertexShader,fragmentShader:R4.background.fragmentShader,side:K3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),n.geometry.deleteAttribute("normal"),Object.defineProperty(n.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(n)),n.material.uniforms.t2D.value=f,n.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,n.material.toneMapped=l0.getTransfer(f.colorSpace)!==w0,f.matrixAutoUpdate===!0&&f.updateMatrix(),n.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||p!==f.version||u!==c.toneMapping)&&(n.material.needsUpdate=!0,h=f,p=f.version,u=c.toneMapping),n.layers.enableAll(),A.unshift(n,n.geometry,n.material,0,0,null))}function y(A,b){A.getRGB(es,ur(c)),e.buffers.color.setClear(es.r,es.g,es.b,b,i)}function M(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),n!==void 0&&(n.geometry.dispose(),n.material.dispose(),n=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return r},setClearColor:function(A,b=1){r.set(A),l=b,y(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,y(r,l)},render:v,addToRenderList:x,dispose:M}}function Hx(c,t){let e=c.getParameter(c.MAX_VERTEX_ATTRIBS),a={},s=u(null),i=s,r=!1;function l(F,k,V,D,O){let W=!1,B=p(F,D,V,k);i!==B&&(i=B,o(i.object)),W=m(F,D,V,O),W&&d(F,D,V,O),O!==null&&t.update(O,c.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,M(F,k,V,D),O!==null&&c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function n(){return c.createVertexArray()}function o(F){return c.bindVertexArray(F)}function h(F){return c.deleteVertexArray(F)}function p(F,k,V,D){let O=D.wireframe===!0,W=a[k.id];W===void 0&&(W={},a[k.id]=W);let B=F.isInstancedMesh===!0?F.id:0,K=W[B];K===void 0&&(K={},W[B]=K);let G=K[V.id];G===void 0&&(G={},K[V.id]=G);let E=G[O];return E===void 0&&(E=u(n()),G[O]=E),E}function u(F){let k=[],V=[],D=[];for(let O=0;O<e;O++)k[O]=0,V[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:D,object:F,attributes:{},index:null}}function m(F,k,V,D){let O=i.attributes,W=k.attributes,B=0,K=V.getAttributes();for(let G in K)if(K[G].location>=0){let u1=O[G],M1=W[G];if(M1===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(M1=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(M1=F.instanceColor)),u1===void 0||u1.attribute!==M1||M1&&u1.data!==M1.data)return!0;B++}return i.attributesNum!==B||i.index!==D}function d(F,k,V,D){let O={},W=k.attributes,B=0,K=V.getAttributes();for(let G in K)if(K[G].location>=0){let u1=W[G];u1===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(u1=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(u1=F.instanceColor));let M1={};M1.attribute=u1,u1&&u1.data&&(M1.data=u1.data),O[G]=M1,B++}i.attributes=O,i.attributesNum=B,i.index=D}function z(){let F=i.newAttributes;for(let k=0,V=F.length;k<V;k++)F[k]=0}function g(F){v(F,0)}function v(F,k){let V=i.newAttributes,D=i.enabledAttributes,O=i.attributeDivisors;V[F]=1,D[F]===0&&(c.enableVertexAttribArray(F),D[F]=1),O[F]!==k&&(c.vertexAttribDivisor(F,k),O[F]=k)}function x(){let F=i.newAttributes,k=i.enabledAttributes;for(let V=0,D=k.length;V<D;V++)k[V]!==F[V]&&(c.disableVertexAttribArray(V),k[V]=0)}function y(F,k,V,D,O,W,B){B===!0?c.vertexAttribIPointer(F,k,V,O,W):c.vertexAttribPointer(F,k,V,D,O,W)}function M(F,k,V,D){z();let O=D.attributes,W=V.getAttributes(),B=k.defaultAttributeValues;for(let K in W){let G=W[K];if(G.location>=0){let E=O[K];if(E===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(E=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(E=F.instanceColor)),E!==void 0){let u1=E.normalized,M1=E.itemSize,q1=t.get(E);if(q1===void 0)continue;let Y=q1.buffer,g1=q1.type,w1=q1.bytesPerElement,_1=g1===c.INT||g1===c.UNSIGNED_INT||E.gpuType===ga;if(E.isInterleavedBufferAttribute){let p1=E.data,k1=p1.isInterleavedBuffer===!0?p1.stride:p1.itemSize,p0=E.offset;if(p1.isInstancedInterleavedBuffer||p1.isInstancedBufferAttribute){for(let T1=0;T1<G.locationSize;T1++)v(G.location+T1,p1.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=p1.meshPerAttribute*p1.count)}else for(let T1=0;T1<G.locationSize;T1++)g(G.location+T1);c.bindBuffer(c.ARRAY_BUFFER,Y);for(let T1=0;T1<G.locationSize;T1++)y(G.location+T1,M1/G.locationSize,g1,u1,k1*w1,(p0+M1/G.locationSize*T1)*w1,_1)}else{if(E.isInstancedBufferAttribute){for(let p1=0;p1<G.locationSize;p1++)v(G.location+p1,E.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=E.meshPerAttribute*E.count)}else for(let p1=0;p1<G.locationSize;p1++)g(G.location+p1);c.bindBuffer(c.ARRAY_BUFFER,Y);for(let p1=0;p1<G.locationSize;p1++)y(G.location+p1,M1/G.locationSize,g1,u1,M1*w1,M1/G.locationSize*p1*w1,_1)}}else if(B!==void 0){let u1=B[K];if(u1!==void 0)switch(u1.length){case 2:c.vertexAttrib2fv(G.location,u1);break;case 3:c.vertexAttrib3fv(G.location,u1);break;case 4:c.vertexAttrib4fv(G.location,u1);break;default:c.vertexAttrib1fv(G.location,u1)}}}}x()}function A(){H();for(let F in a){let k=a[F];for(let V in k){let D=k[V];for(let O in D){let W=D[O];for(let B in W)h(W[B].object),delete W[B];delete D[O]}}delete a[F]}}function b(F){if(a[F.id]===void 0)return;let k=a[F.id];for(let V in k){let D=k[V];for(let O in D){let W=D[O];for(let B in W)h(W[B].object),delete W[B];delete D[O]}}delete a[F.id]}function f(F){for(let k in a){let V=a[k];for(let D in V){let O=V[D];if(O[F.id]===void 0)continue;let W=O[F.id];for(let B in W)h(W[B].object),delete W[B];delete O[F.id]}}}function C(F){for(let k in a){let V=a[k],D=F.isInstancedMesh===!0?F.id:0,O=V[D];if(O!==void 0){for(let W in O){let B=O[W];for(let K in B)h(B[K].object),delete B[K];delete O[W]}delete V[D],Object.keys(V).length===0&&delete a[k]}}}function H(){L(),r=!0,i!==s&&(i=s,o(i.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:H,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:C,releaseStatesOfProgram:f,initAttributes:z,enableAttribute:g,disableUnusedAttributes:x}}function Ex(c,t,e){let a;function s(n){a=n}function i(n,o){c.drawArrays(a,n,o),e.update(o,a,1)}function r(n,o,h){h!==0&&(c.drawArraysInstanced(a,n,o,h),e.update(o,a,h))}function l(n,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,n,0,o,0,h);let u=0;for(let m=0;m<h;m++)u+=o[m];e.update(u,a,1)}this.setMode=s,this.render=i,this.renderInstances=r,this.renderMultiDraw=l}function Tx(c,t,e,a){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=c.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(f){return!(f!==J3&&a.convert(f)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let C=f===p4&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==x3&&f!==n3&&!C&&a.convert(f)!==c.getParameter(c.IMPLEMENTATION_COLOR_READ_TYPE))}function n(f){if(f==="highp"){if(c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.HIGH_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&c.getShaderPrecisionFormat(c.VERTEX_SHADER,c.MEDIUM_FLOAT).precision>0&&c.getShaderPrecisionFormat(c.FRAGMENT_SHADER,c.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=n(o);h!==o&&(O1("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&O1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&O1("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=c.getParameter(c.MAX_TEXTURE_IMAGE_UNITS),d=c.getParameter(c.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=c.getParameter(c.MAX_TEXTURE_SIZE),g=c.getParameter(c.MAX_CUBE_MAP_TEXTURE_SIZE),v=c.getParameter(c.MAX_VERTEX_ATTRIBS),x=c.getParameter(c.MAX_VERTEX_UNIFORM_VECTORS),y=c.getParameter(c.MAX_VARYING_VECTORS),M=c.getParameter(c.MAX_FRAGMENT_UNIFORM_VECTORS),A=c.getParameter(c.MAX_SAMPLES),b=c.getParameter(c.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:n,textureFormatReadable:r,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:d,maxTextureSize:z,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:A,samples:b}}function Vx(c){let t=this,e=null,a=0,s=!1,i=!1,r=new u4,l=new K1,n={value:null,needsUpdate:!1};this.uniform=n,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||a!==0||s;return s=u,a=p.length,m},this.beginShadows=function(){i=!0,h(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,m){let d=p.clippingPlanes,z=p.clipIntersection,g=p.clipShadows,v=c.get(p);if(!s||d===null||d.length===0||i&&!g)i?h(null):o();else{let x=i?0:a,y=x*4,M=v.clippingState||null;n.value=M,M=h(d,u,y,m);for(let A=0;A!==y;++A)M[A]=e[A];v.clippingState=M,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=x}};function o(){n.value!==e&&(n.value=e,n.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function h(p,u,m,d){let z=p!==null?p.length:0,g=null;if(z!==0){if(g=n.value,d!==!0||g===null){let v=m+z*4,x=u.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<v)&&(g=new Float32Array(v));for(let y=0,M=m;y!==z;++y,M+=4)r.copy(p[y]).applyMatrix4(x,l),r.normal.toArray(g,M),g[M+3]=r.constant}n.value=g,n.needsUpdate=!0}return t.numPlanes=z,t.numIntersection=0,g}}var am=256,kx=3,Fx=20,wm=256,Cm=16,Rx=3,Dx=new Z,Px=new W1,is=class c{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ss(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,a=.1,s=100,i={}){let{size:r=256,position:l=Dx}=i,n=this._renderer;this._setSize(r);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=n.autoClear,u=n.autoClearColor,m=n.autoClearDepth,d=n.autoClearStencil,z=t.background;n.autoClear=!0,n.autoClearColor=!0,n.autoClearDepth=!0,n.autoClearStencil=!0,z===null&&(t.background=n.getClearColor(Px));let g=new K7(a,s,h);return g.position.copy(l),g.update(n,t),n.autoClear=p,n.autoClearColor=u,n.autoClearDepth=m,n.autoClearStencil=d,t.background=z,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(am,J9(t))}_fromTexture(t,e){t.mapping===u5||t.mapping===O5?this._setSize(t.image.length===0?am:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,e=cs(t,!1,!1),a=Math.log2(t)-kx;for(let s=0;s<=a;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==e||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=cs(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Bx());let e=this._cubeSize,a=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/Cm);for(let r=0;r<=a;r++){let l=c.lodToRoughness(r,a);if(r>a-Rx)i.roughness.value=l,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let n=l>0?Math.log2(e)+.5*Math.log2(6/(wm*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=n,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ix());let a=this._blurMaterial,s=a.uniforms,i=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=i.texture,this._cubeMapGenerator.render(t,0,a),s.envMap.value=t.texture,this._cubeMapGenerator.render(i,0,a)}};function Zx(){return s8("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wm}u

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
	`)}function Bx(){return s8("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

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
	`)}function Ix(){return s8("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fx}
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
	`)}function Nx(c){let t=new WeakMap,e=new WeakMap,a=null;function s(u,m=!1){return u==null?null:m?r(u):i(u)}function i(u){if(u&&u.isTexture){let m=u.mapping;if(m===N9||m===O9)if(t.has(u)){let d=t.get(u).texture;return l(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let z=new tt(d.height);return z.fromEquirectangularTexture(c,u),t.set(u,z),u.addEventListener("dispose",o),l(z.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===N9||m===O9,z=m===u5||m===O5;if(d||z){let g=e.get(u),v=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return a===null&&(a=new is(c)),g=d?a.fromEquirectangular(u,g):a.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return d&&x&&x.height>0||z&&x&&n(x)?(a===null&&(a=new is(c)),g=d?a.fromEquirectangular(u):a.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,m){return m===N9?u.mapping=u5:m===O9&&(u.mapping=O5),u}function n(u){let m=0,d=6;for(let z=0;z<d;z++)u[z]!==void 0&&m++;return m===d}function o(u){let m=u.target;m.removeEventListener("dispose",o);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:p}}function Ox(c){let t={};function e(a){if(t[a]!==void 0)return t[a];let s=c.getExtension(a);return t[a]=s,s}return{has:function(a){return e(a)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(a){let s=e(a);return s===null&&X3("WebGLRenderer: "+a+" extension not supported."),s}}}function Ux(c,t,e,a){let s={},i=new WeakMap,r=new FinalizationRegistry(d=>delete s[d]);function l(d){n(d.target)}function n(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",l),delete s[d.id],r.unregister(d);let z=i.get(d);z&&(t.remove(z),i.delete(d)),a.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(d,z){return s[z.id]!==void 0||(z.addEventListener("dispose",l),s[z.id]=new WeakRef(z),r.register(z,z.id,z),e.memory.geometries++),z}function h(d){let z=d.attributes;for(let g in z)t.update(z[g],c.ARRAY_BUFFER)}function p(d){let z=d.index,g=d.attributes.position,v=0;if(g===void 0)return;let x=z!==null?z.count:g.count-1,y=g.count>=65535?B7:Z7,M=new y(Math.ceil(x/3)*6,1),A=M.array;if(z!==null){let f=z.array;v=z.version;for(let C=0,H=0;C<x;C+=3){let L=f[C+0],F=f[C+1],k=f[C+2];A[H++]=L,A[H++]=F,A[H++]=F,A[H++]=k,A[H++]=k,A[H++]=L}}else{v=g.version;for(let f=0,C=0;f<x;f+=3){let H=f+0,L=f+1,F=f+2;A[C++]=H,A[C++]=L,A[C++]=L,A[C++]=F,A[C++]=F,A[C++]=H}}M.version=v;let b=i.get(d);b&&t.remove(b),i.set(d,M)}function u(d){let z=i.get(d);if(z){let g=d.index;g!==null&&z.version<g.version&&p(d)}else p(d);return i.get(d)}function m(){for(let d in s){let z=s[d].deref();z!==void 0&&n(z)}}return{get:o,update:h,getWireframeAttribute:u,dispose:m}}function Gx(c,t,e){let a;function s(p){a=p}let i,r;function l(p){i=p.type,r=p.bytesPerElement}function n(p,u){c.drawElements(a,u,i,p*r),e.update(u,a,1)}function o(p,u,m){m!==0&&(c.drawElementsInstanced(a,u,i,p*r,m),e.update(u,a,m))}function h(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,u,0,i,p,0,m);let z=0;for(let g=0;g<m;g++)z+=u[g];e.update(z,a,1)}this.setMode=s,this.setIndex=l,this.render=n,this.renderInstances=o,this.renderMultiDraw=h}function qx(c){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function a(i,r,l){switch(e.calls++,r){case c.TRIANGLES:e.triangles+=l*(i/3);break;case c.LINES:e.lines+=l*(i/2);break;case c.LINE_STRIP:e.lines+=l*(i-1);break;case c.LINE_LOOP:e.lines+=l*i;break;case c.POINTS:e.points+=l*i;break;default:G1("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:a}}function Wx(c,t,e){let a=new WeakMap,s=new f0;function i(r,l,n){let o=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0,u=a.get(l);if(u===void 0||u.count!==p){let H=function(){f.dispose(),a.delete(l),l.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let m=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,z=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],y=0;m===!0&&(y=1),d===!0&&(y=2),z===!0&&(y=3);let M=l.attributes.position.count*y,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*A*4*p),f=new g9(b,M,A,p);f.type=n3,f.needsUpdate=!0;let C=y*4;for(let L=0;L<p;L++){let F=g[L],k=v[L],V=x[L],D=M*A*4*L;for(let O=0;O<F.count;O++){let W=O*C;m===!0&&(s.fromBufferAttribute(F,O),b[D+W+0]=s.x,b[D+W+1]=s.y,b[D+W+2]=s.z,b[D+W+3]=0),d===!0&&(s.fromBufferAttribute(k,O),b[D+W+4]=s.x,b[D+W+5]=s.y,b[D+W+6]=s.z,b[D+W+7]=0),z===!0&&(s.fromBufferAttribute(V,O),b[D+W+8]=s.x,b[D+W+9]=s.y,b[D+W+10]=s.z,b[D+W+11]=V.itemSize===4?s.w:1)}}u={count:p,texture:f,size:new V1(M,A)},a.set(l,u),l.addEventListener("dispose",H)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)n.getUniforms().setValue(c,"morphTexture",r.morphTexture,e);else{let m=0;for(let z=0;z<o.length;z++)m+=o[z];let d=l.morphTargetsRelative?1:1-m;n.getUniforms().setValue(c,"morphTargetBaseInfluence",d),n.getUniforms().setValue(c,"morphTargetInfluences",o)}n.getUniforms().setValue(c,"morphTargetsTexture",u.texture,e),n.getUniforms().setValue(c,"morphTargetsTextureSize",u.size)}return{update:i}}function Xx(c,t,e,a,s){let i=new WeakMap;function r(o){let h=s.render.frame,p=o.geometry,u=t.get(o,p);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",n)===!1&&o.addEventListener("dispose",n),i.get(o)!==h&&(e.update(o.instanceMatrix,c.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,c.ARRAY_BUFFER),i.set(o,h))),o.isSkinnedMesh){let m=o.skeleton;i.get(m)!==h&&(m.update(),i.set(m,h))}return u}function l(){i=new WeakMap}function n(o){let h=o.target;h.removeEventListener("dispose",n),a.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:l}}var jx={[Ni]:"LINEAR_TONE_MAPPING",[Oi]:"REINHARD_TONE_MAPPING",[Ui]:"CINEON_TONE_MAPPING",[Gi]:"ACES_FILMIC_TONE_MAPPING",[Wi]:"AGX_TONE_MAPPING",[Xi]:"NEUTRAL_TONE_MAPPING",[qi]:"CUSTOM_TONE_MAPPING"};function Yx(c,t,e,a,s,i){let r=new c3(t,e,{type:c,depthBuffer:s,stencilBuffer:i,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,n=null,o=null,h=new q2;h.setAttribute("position",new _2([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _2([0,2,0,0,2,0],2));let p=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new o2(h,p),m=new E6(-1,1,1,-1,0,1),d=null,z=null,g=!1,v,x=null,y=[],M=!1,A=performance.now();this.setSize=function(b,f){r.setSize(b,f),l!==null&&l.setSize(b,f),n!==null&&n.setSize(b,f);for(let C=0;C<y.length;C++){let H=y[C];H.setSize&&H.setSize(b,f)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let f=r.width,C=r.height;y.length>0&&l===null&&(l=new c3(f,C,{type:p4,depthBuffer:!1,stencilBuffer:!1}),n=new c3(f,C,{type:p4,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&y.some(L=>L.needsDepthTexture===!0);H!==(r.depthTexture!==null)&&(H===!0&&o===null&&(o=new i5(f,C),i===!0&&(o.format=V4,o.type=k6)),r.dispose(),r.depthTexture=H?o:null,r.resolveDepthBuffer=H,r.storeMultisampledDepthBuffer=H);for(let L=0;L<y.length;L++){let F=y[L];F.setSize&&F.setSize(f,C),H&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(o)}},this.begin=function(b,f){if(g||b.toneMapping===E4&&y.length===0)return!1;if(x=f,f!==null){let C=f.width,H=f.height;(r.width!==C||r.height!==H)&&this.setSize(C,H)}return M===!1&&b.setRenderTarget(r),v=b.toneMapping,b.toneMapping=E4,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=v,g=!0;let f=performance.now(),C=(f-A)/1e3;A=f;let H=r,L=l;for(let F=0;F<y.length;F++){let k=y[F];k.enabled!==!1&&(k.render(b,L,H,C),k.needsSwap!==!1&&(H=L,L=L===l?n:l))}if(d!==b.outputColorSpace||z!==b.toneMapping){d=b.outputColorSpace,z=b.toneMapping,p.defines={},l0.getTransfer(d)===w0&&(p.defines.SRGB_TRANSFER="");let F=jx[z];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=H.texture,b.setRenderTarget(x),b.render(u,m),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),n!==null&&n.dispose(),o!==null&&o.dispose(),h.dispose(),p.dispose()}}var ym=new M2,Am=new i5(1,1),_m=new _9(1),Sm=new g9,Lm=new We,Hm=new y9,sm=[],cm=[],im=new Float32Array(16),rm=new Float32Array(9),lm=new Float32Array(4);function c8(c,t,e){let a=c[0];if(a<=0||a>0)return c;let s=t*e,i=sm[s];if(i===void 0&&(i=new Float32Array(s),sm[s]=i),t!==0){a.toArray(i,0);for(let r=1,l=0;r!==t;++r)l+=e,c[r].toArray(i,l)}return i}function b2(c,t){if(c.length!==t.length)return!1;for(let e=0,a=c.length;e<a;e++)if(c[e]!==t[e])return!1;return!0}function w2(c,t){for(let e=0,a=t.length;e<a;e++)c[e]=t[e]}function ls(c,t){let e=cm[t];e===void 0&&(e=new Int32Array(t),cm[t]=e);for(let a=0;a!==t;++a)e[a]=c.allocateTextureUnit();return e}function Kx(c,t){let e=this.cache;e[0]!==t&&(c.uniform1f(this.addr,t),e[0]=t)}function Jx(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(b2(e,t))return;c.uniform2fv(this.addr,t),w2(e,t)}}function $x(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(c.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(b2(e,t))return;c.uniform3fv(this.addr,t),w2(e,t)}}function Qx(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(b2(e,t))return;c.uniform4fv(this.addr,t),w2(e,t)}}function tM(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(b2(e,t))return;c.uniformMatrix2fv(this.addr,!1,t),w2(e,t)}else{if(b2(e,a))return;lm.set(a),c.uniformMatrix2fv(this.addr,!1,lm),w2(e,a)}}function eM(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(b2(e,t))return;c.uniformMatrix3fv(this.addr,!1,t),w2(e,t)}else{if(b2(e,a))return;rm.set(a),c.uniformMatrix3fv(this.addr,!1,rm),w2(e,a)}}function aM(c,t){let e=this.cache,a=t.elements;if(a===void 0){if(b2(e,t))return;c.uniformMatrix4fv(this.addr,!1,t),w2(e,t)}else{if(b2(e,a))return;im.set(a),c.uniformMatrix4fv(this.addr,!1,im),w2(e,a)}}function sM(c,t){let e=this.cache;t=Number(t),e[0]!==t&&(c.uniform1i(this.addr,t),e[0]=t)}function cM(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(b2(e,t))return;c.uniform2iv(this.addr,t),w2(e,t)}}function iM(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(b2(e,t))return;c.uniform3iv(this.addr,t),w2(e,t)}}function rM(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(b2(e,t))return;c.uniform4iv(this.addr,t),w2(e,t)}}function lM(c,t){let e=this.cache;e[0]!==t&&(c.uniform1ui(this.addr,t),e[0]=t)}function nM(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(c.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(b2(e,t))return;c.uniform2uiv(this.addr,t),w2(e,t)}}function oM(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(c.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(b2(e,t))return;c.uniform3uiv(this.addr,t),w2(e,t)}}function hM(c,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(c.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(b2(e,t))return;c.uniform4uiv(this.addr,t),w2(e,t)}}function ns(c){return c.version===0&&(c.compareFunction=cr,c.needsUpdate=!0),c}function uM(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s);let i;this.type===c.SAMPLER_2D_SHADOW?i=ns(Am):i=ym,e.setTexture2D(t||i,s)}function mM(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s),e.setTexture3D(t||Lm,s)}function pM(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s);let i;this.type===c.SAMPLER_CUBE_SHADOW?i=ns(_m):i=Hm,e.setTextureCube(t||i,s)}function dM(c,t,e){let a=this.cache,s=e.allocateTextureUnit();a[0]!==s&&(c.uniform1i(this.addr,s),a[0]=s),e.setTexture2DArray(t||Sm,s)}function gM(c){switch(c){case 5126:return Kx;case 35664:return Jx;case 35665:return $x;case 35666:return Qx;case 35674:return tM;case 35675:return eM;case 35676:return aM;case 5124:case 35670:return sM;case 35667:case 35671:return cM;case 35668:case 35672:return iM;case 35669:case 35673:return rM;case 5125:return lM;case 36294:return nM;case 36295:return oM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return dM}}function vM(c,t){c.uniform1fv(this.addr,t)}function fM(c,t){let e=c8(t,this.size,2);c.uniform2fv(this.addr,e)}function zM(c,t){let e=c8(t,this.size,3);c.uniform3fv(this.addr,e)}function xM(c,t){let e=c8(t,this.size,4);c.uniform4fv(this.addr,e)}function MM(c,t){let e=c8(t,this.size,4);c.uniformMatrix2fv(this.addr,!1,e)}function bM(c,t){let e=c8(t,this.size,9);c.uniformMatrix3fv(this.addr,!1,e)}function wM(c,t){let e=c8(t,this.size,16);c.uniformMatrix4fv(this.addr,!1,e)}function CM(c,t){c.uniform1iv(this.addr,t)}function yM(c,t){c.uniform2iv(this.addr,t)}function AM(c,t){c.uniform3iv(this.addr,t)}function _M(c,t){c.uniform4iv(this.addr,t)}function SM(c,t){c.uniform1uiv(this.addr,t)}function LM(c,t){c.uniform2uiv(this.addr,t)}function HM(c,t){c.uniform3uiv(this.addr,t)}function EM(c,t){c.uniform4uiv(this.addr,t)}function TM(c,t,e){let a=this.cache,s=t.length,i=ls(e,s);b2(a,i)||(c.uniform1iv(this.addr,i),w2(a,i));let r;this.type===c.SAMPLER_2D_SHADOW?r=ns(Am):r=ym;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||r,i[l])}function VM(c,t,e){let a=this.cache,s=t.length,i=ls(e,s);b2(a,i)||(c.uniform1iv(this.addr,i),w2(a,i));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Lm,i[r])}function kM(c,t,e){let a=this.cache,s=t.length,i=ls(e,s);b2(a,i)||(c.uniform1iv(this.addr,i),w2(a,i));let r;this.type===c.SAMPLER_CUBE_SHADOW?r=ns(_m):r=Hm;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||r,i[l])}function FM(c,t,e){let a=this.cache,s=t.length,i=ls(e,s);b2(a,i)||(c.uniform1iv(this.addr,i),w2(a,i));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Sm,i[r])}function RM(c){switch(c){case 5126:return vM;case 35664:return fM;case 35665:return zM;case 35666:return xM;case 35674:return MM;case 35675:return bM;case 35676:return wM;case 5124:case 35670:return CM;case 35667:case 35671:return yM;case 35668:case 35672:return AM;case 35669:case 35673:return _M;case 5125:return SM;case 36294:return LM;case 36295:return HM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return FM}}var zr=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.setValue=gM(e.type)}},xr=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=RM(e.type)}},Mr=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,a){let s=this.seq;for(let i=0,r=s.length;i!==r;++i){let l=s[i];l.setValue(t,e[l.id],a)}}},gr=/(\w+)(\])?(\[|\.)?/g;function nm(c,t){c.seq.push(t),c.map[t.id]=t}function DM(c,t,e){let a=c.name,s=a.length;for(gr.lastIndex=0;;){let i=gr.exec(a),r=gr.lastIndex,l=i[1],n=i[2]==="]",o=i[3];if(n&&(l=l|0),o===void 0||o==="["&&r+2===s){nm(e,o===void 0?new zr(l,c,t):new xr(l,c,t));break}else{let p=e.map[l];p===void 0&&(p=new Mr(l),nm(e,p)),e=p}}}var a8=class{constructor(t,e){this.seq=[],this.map={};let a=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<a;++r){let l=t.getActiveUniform(e,r),n=t.getUniformLocation(e,l.name);DM(l,n,this)}let s=[],i=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):i.push(r);s.length>0&&(this.seq=s.concat(i))}setValue(t,e,a,s){let i=this.map[e];i!==void 0&&i.setValue(t,a,s)}setOptional(t,e,a){let s=e[a];s!==void 0&&this.setValue(t,a,s)}static upload(t,e,a,s){for(let i=0,r=e.length;i!==r;++i){let l=e[i],n=a[l.id];n.needsUpdate!==!1&&l.setValue(t,n.value,s)}}static seqWithValue(t,e){let a=[];for(let s=0,i=t.length;s!==i;++s){let r=t[s];r.id in e&&a.push(r)}return a}};function om(c,t,e){let a=c.createShader(t);return c.shaderSource(a,e),c.compileShader(a),a}var PM=37297,ZM=0;function BM(c,t){let e=c.split(`
`),a=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=s;r<i;r++){let l=r+1;a.push(`${l===t?">":" "} ${l}: ${e[r]}`)}return a.join(`
`)}var hm=new K1;function IM(c){l0._getMatrix(hm,l0.workingColorSpace,c);let t=`mat3( ${hm.elements.map(e=>e.toFixed(4))} )`;switch(l0.getTransfer(c)){case p9:return[t,"LinearTransferOETF"];case w0:return[t,"sRGBTransferOETF"];default:return O1("WebGLProgram: Unsupported color space: ",c),[t,"LinearTransferOETF"]}}function um(c,t,e){let a=c.getShaderParameter(t,c.COMPILE_STATUS),i=(c.getShaderInfoLog(t)||"").trim();if(a&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let l=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+BM(c.getShaderSource(t),l)}else return i}function NM(c,t){let e=IM(t);return[`vec4 ${c}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var OM={[Ni]:"Linear",[Oi]:"Reinhard",[Ui]:"Cineon",[Gi]:"ACESFilmic",[Wi]:"AgX",[Xi]:"Neutral",[qi]:"Custom"};function UM(c,t){let e=OM[t];return e===void 0?(O1("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+c+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+c+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var as=new Z;function GM(){l0.getLuminanceCoefficients(as);let c=as.x.toFixed(4),t=as.y.toFixed(4),e=as.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${c}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(c){return[c.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",c.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Q9).join(`
`)}function WM(c){let t=[];for(let e in c){let a=c[e];a!==!1&&t.push("#define "+e+" "+a)}return t.join(`
`)}function XM(c,t){let e={},a=c.getProgramParameter(t,c.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){let i=c.getActiveAttrib(t,s),r=i.name,l=1;i.type===c.FLOAT_MAT2&&(l=2),i.type===c.FLOAT_MAT3&&(l=3),i.type===c.FLOAT_MAT4&&(l=4),e[r]={type:i.type,location:c.getAttribLocation(t,r),locationSize:l}}return e}function Q9(c){return c!==""}function mm(c,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return c.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pm(c,t){return c.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jM=/^[ \t]*#include +<([\w\d./]+)>/gm;function br(c){return c.replace(jM,YM)}function YM(c,t){let e=a0[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return br(e)}var KM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(c){return c.replace(KM,JM)}function JM(c,t,e,a){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function gm(c){let t=`precision ${c.precision} float;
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
#define LOW_PRECISION`),t}var $M={[I9]:"SHADOWMAP_TYPE_PCF",[J7]:"SHADOWMAP_TYPE_VSM"};function QM(c){return $M[c.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tb={[O5]:"ENVMAP_MODE_REFRACTION"};function eb(c){return c.envMap===!1?"ENVMAP_MODE_REFLECTION":tb[c.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ab={[Ii]:"ENVMAP_BLENDING_MULTIPLY",[Vu]:"ENVMAP_BLENDING_MIX",[ku]:"ENVMAP_BLENDING_ADD"};function sb(c){return c.envMap===!1?"ENVMAP_BLENDING_NONE":ab[c.combine]||"ENVMAP_BLENDING_NONE"}function cb(c,t,e,a){let s=c.getContext(),i=e.defines,r=e.vertexShader,l=e.fragmentShader,n=QM(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eb(e),p=sb(e),u=qM(e),m=WM(i),d=s.createProgram(),z,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(z=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Q9).join(`
`),z.length>0&&(z+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Q9).join(`
`),g.length>0&&(g+=`
`)):(z=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+n:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Q9).join(`
`),g=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+n:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==E4?"#define TONE_MAPPING":"",e.toneMapping!==E4?a0.tonemapping_pars_fragment:"",e.toneMapping!==E4?UM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",a0.colorspace_pars_fragment,NM("linearToOutputTexel",e.outputColorSpace),GM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Q9).join(`
`)),r=br(r),r=mm(r,e),r=pm(r,e),l=br(l),l=mm(l,e),l=pm(l,e),r=dm(r),l=dm(l),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,z=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+z,g=["#define varying in",e.glslVersion===rr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+z+r,y=v+g+l,M=om(s,s.VERTEX_SHADER,x),A=om(s,s.FRAGMENT_SHADER,y);s.attachShader(d,M),s.attachShader(d,A),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(L){if(c.debug.checkShaderErrors){let F=s.getProgramInfoLog(d)||"",k=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(A)||"",D=F.trim(),O=k.trim(),W=V.trim(),B=!0,K=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(B=!1,typeof c.debug.onShaderError=="function")c.debug.onShaderError(s,d,M,A);else{let G=um(s,M,"vertex"),E=um(s,A,"fragment");G1("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+G+`
`+E)}else D!==""?O1("WebGLProgram: Program Info Log:",D):(O===""||W==="")&&(K=!1);K&&(L.diagnostics={runnable:B,programLog:D,vertexShader:{log:O,prefix:z},fragmentShader:{log:W,prefix:g}})}s.deleteShader(M),s.deleteShader(A),f=new a8(s,d),C=XM(s,d)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let C;this.getAttributes=function(){return C===void 0&&b(this),C};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(d,PM)),H},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ZM++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=A,this}var ib=0,wr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,a){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let a of e)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,a=e.get(t);return a===void 0&&(a=new Set,e.set(t,a)),a}_getShaderStage(t){let e=this.shaderCache,a=e.get(t);return a===void 0&&(a=new Cr(t),e.set(t,a)),a}},Cr=class{constructor(t){this.id=ib++,this.code=t,this.usedTimes=0}};function rb(c){return c===U5||c===j9||c===Y9}function lb(c,t,e,a,s,i){let r=new R7,l=new wr,n=new Set,o=[],h=new Map,p=a.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return n.add(f),f===0?"uv":`uv${f}`}function d(f,C,H,L,F,k){let V=L.fog,D=F.geometry,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?L.environment:null,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,B=t.get(f.envMap||O,W),K=u[f.type],G=a.precision;f.precision!==null&&(G=a.getMaxPrecision(f.precision),G!==f.precision&&O1("WebGLProgram.getParameters:",f.precision,"not supported, using",G,"instead."));let E=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,u1=E!==void 0?E.length:0,M1=0;D.morphAttributes.position!==void 0&&(M1=1),D.morphAttributes.normal!==void 0&&(M1=2),D.morphAttributes.color!==void 0&&(M1=3);let q1,Y,g1,w1;if(K){let e1=R4[K];q1=e1.vertexShader,Y=e1.fragmentShader}else{q1=f.vertexShader,Y=f.fragmentShader;let e1=l.getVertexShaderStage(f),b1=l.getFragmentShaderStage(f);l.update(f,e1,b1),g1=e1.id,w1=b1.id}let _1=c.getRenderTarget(),p1=c.state.buffers.depth.getReversed(),k1=F.isInstancedMesh===!0,p0=F.isBatchedMesh===!0,T1=!!f.map,X1=!!f.matcap,Z1=!!B,B1=Z1&&B.isPMREMTexture===!0,d0=!!f.aoMap,s0=!!f.lightMap,X=!!f.bumpMap&&f.wireframe===!1,$1=!!f.normalMap,G0=!!f.displacementMap,y0=!!f.emissiveMap,h0=!!f.metalnessMap,z0=!!f.roughnessMap,B0=f.anisotropy>0,P=f.clearcoat>0,d1=f.diffuseRoughness>0,m1=f.dispersion>0,x1=f.retroreflectivity>0,c1=f.iridescence>0,N1=f.sheen>0,S1=f.transmission>0,F1=B0&&!!f.anisotropyMap,S=P&&!!f.clearcoatMap,w=P&&!!f.clearcoatNormalMap,I=P&&!!f.clearcoatRoughnessMap,a1=d1&&!!f.diffuseRoughnessMap,Q=c1&&!!f.iridescenceMap,v1=c1&&!!f.iridescenceThicknessMap,f1=N1&&!!f.sheenColorMap,U=N1&&!!f.sheenRoughnessMap,J=!!f.specularMap,l1=!!f.specularColorMap,C1=!!f.specularIntensityMap,T=S1&&!!f.transmissionMap,$=S1&&!!f.thicknessMap,r1=!!f.gradientMap,n1=!!f.alphaMap,z1=f.alphaTest>0,s1=!!f.alphaHash,o1=!!f.extensions,t1=E4;f.toneMapped&&(_1===null||_1.isXRRenderTarget===!0)&&(t1=c.toneMapping);let i1=B1?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,h1={shaderID:K,shaderType:f.type,shaderName:f.name,vertexShader:q1,fragmentShader:Y,defines:f.defines,customVertexShaderID:g1,customFragmentShaderID:w1,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:G,batching:p0,batchingColor:p0&&F._colorsTexture!==null,instancing:k1,instancingColor:k1&&F.instanceColor!==null,instancingMorph:k1&&F.morphTexture!==null,outputColorSpace:_1===null?c.outputColorSpace:_1.isXRRenderTarget===!0?_1.texture.colorSpace:l0.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:T1,matcap:X1,envMap:Z1,envMapMode:Z1&&B.mapping,envMapPMREM:B1,envMapMaxLod:B1?i1.length-1:null,envMapSize:B1?i1[0].width:null,aoMap:d0,lightMap:s0,bumpMap:X,normalMap:$1,displacementMap:G0,emissiveMap:y0,normalMapObjectSpace:$1&&f.normalMapType===Pu,normalMapTangentSpace:$1&&f.normalMapType===$a,packedNormalMap:$1&&f.normalMapType===$a&&rb(f.normalMap.format),metalnessMap:h0,roughnessMap:z0,anisotropy:B0,anisotropyMap:F1,clearcoat:P,clearcoatMap:S,clearcoatNormalMap:w,clearcoatRoughnessMap:I,diffuseRoughness:d1,diffuseRoughnessMap:a1,dispersion:m1,retroreflection:x1,iridescence:c1,iridescenceMap:Q,iridescenceThicknessMap:v1,sheen:N1,sheenColorMap:f1,sheenRoughnessMap:U,specularMap:J,specularColorMap:l1,specularIntensityMap:C1,transmission:S1,transmissionMap:T,thicknessMap:$,gradientMap:r1,opaque:f.transparent===!1&&f.blending===$7&&f.alphaToCoverage===!1,alphaMap:n1,alphaTest:z1,alphaHash:s1,combine:f.combine,mapUv:T1&&m(f.map.channel),aoMapUv:d0&&m(f.aoMap.channel),lightMapUv:s0&&m(f.lightMap.channel),bumpMapUv:X&&m(f.bumpMap.channel),normalMapUv:$1&&m(f.normalMap.channel),displacementMapUv:G0&&m(f.displacementMap.channel),emissiveMapUv:y0&&m(f.emissiveMap.channel),metalnessMapUv:h0&&m(f.metalnessMap.channel),roughnessMapUv:z0&&m(f.roughnessMap.channel),anisotropyMapUv:F1&&m(f.anisotropyMap.channel),clearcoatMapUv:S&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:a1&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:v1&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:f1&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:U&&m(f.sheenRoughnessMap.channel),specularMapUv:J&&m(f.specularMap.channel),specularColorMapUv:l1&&m(f.specularColorMap.channel),specularIntensityMapUv:C1&&m(f.specularIntensityMap.channel),transmissionMapUv:T&&m(f.transmissionMap.channel),thicknessMapUv:$&&m(f.thicknessMap.channel),alphaMapUv:n1&&m(f.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&($1||B0),vertexNormals:!!D.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(T1||n1),fog:!!V,useFog:f.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||D.attributes.normal===void 0&&$1===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:p1,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:u1,morphTextureStride:M1,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(e1=>e1.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:f.dithering,shadowMapEnabled:c.shadowMap.enabled&&H.length>0,shadowMapType:c.shadowMap.type,toneMapping:t1,decodeVideoTexture:T1&&f.map.isVideoTexture===!0&&l0.getTransfer(f.map.colorSpace)===w0,decodeVideoTextureEmissive:y0&&f.emissiveMap.isVideoTexture===!0&&l0.getTransfer(f.emissiveMap.colorSpace)===w0,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===z3,flipSided:f.side===l3,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:o1&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(o1&&f.extensions.multiDraw===!0||p0)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return h1.vertexUv1s=n.has(1),h1.vertexUv2s=n.has(2),h1.vertexUv3s=n.has(3),n.clear(),h1}function z(f){let C=[];if(f.shaderID?C.push(f.shaderID):(C.push(f.customVertexShaderID),C.push(f.customFragmentShaderID)),f.defines!==void 0)for(let H in f.defines)C.push(H),C.push(f.defines[H]);return f.isRawShaderMaterial===!1&&(g(C,f),v(C,f)),C.push(f.customProgramCacheKey),C.join()}function g(f,C){f.push(C.precision),f.push(C.outputColorSpace),f.push(C.envMapMode),f.push(C.envMapPMREM),f.push(C.envMapMaxLod),f.push(C.envMapSize),f.push(C.mapUv),f.push(C.alphaMapUv),f.push(C.lightMapUv),f.push(C.aoMapUv),f.push(C.bumpMapUv),f.push(C.normalMapUv),f.push(C.displacementMapUv),f.push(C.emissiveMapUv),f.push(C.metalnessMapUv),f.push(C.roughnessMapUv),f.push(C.anisotropyMapUv),f.push(C.clearcoatMapUv),f.push(C.clearcoatNormalMapUv),f.push(C.clearcoatRoughnessMapUv),f.push(C.diffuseRoughnessMapUv),f.push(C.iridescenceMapUv),f.push(C.iridescenceThicknessMapUv),f.push(C.sheenColorMapUv),f.push(C.sheenRoughnessMapUv),f.push(C.specularMapUv),f.push(C.specularColorMapUv),f.push(C.specularIntensityMapUv),f.push(C.transmissionMapUv),f.push(C.thicknessMapUv),f.push(C.combine),f.push(C.fogExp2),f.push(C.sizeAttenuation),f.push(C.morphTargetsCount),f.push(C.numSunLights),f.push(C.numDirLights),f.push(C.numPointLights),f.push(C.numSpotLights),f.push(C.numSpotLightMaps),f.push(C.numHemiLights),f.push(C.numRectAreaLights),f.push(C.numSunLightShadows),f.push(C.numDirLightShadows),f.push(C.numPointLightShadows),f.push(C.numSpotLightShadows),f.push(C.numSpotLightShadowsWithMaps),f.push(C.numLightProbeGrids),f.push(C.shadowMapType),f.push(C.toneMapping),f.push(C.numClippingPlanes),f.push(C.numClipIntersection),f.push(C.depthPacking)}function v(f,C){r.disableAll(),C.instancing&&r.enable(0),C.instancingColor&&r.enable(1),C.instancingMorph&&r.enable(2),C.matcap&&r.enable(3),C.envMap&&r.enable(4),C.normalMapObjectSpace&&r.enable(5),C.normalMapTangentSpace&&r.enable(6),C.clearcoat&&r.enable(7),C.iridescence&&r.enable(8),C.alphaTest&&r.enable(9),C.vertexColors&&r.enable(10),C.vertexAlphas&&r.enable(11),C.vertexUv1s&&r.enable(12),C.vertexUv2s&&r.enable(13),C.vertexUv3s&&r.enable(14),C.vertexTangents&&r.enable(15),C.anisotropy&&r.enable(16),C.alphaHash&&r.enable(17),C.batching&&r.enable(18),C.dispersion&&r.enable(19),C.retroreflection&&r.enable(24),C.diffuseRoughness&&r.enable(25),C.batchingColor&&r.enable(20),C.gradientMap&&r.enable(21),C.packedNormalMap&&r.enable(22),C.vertexNormals&&r.enable(23),f.push(r.mask),r.disableAll(),C.fog&&r.enable(0),C.useFog&&r.enable(1),C.flatShading&&r.enable(2),C.logarithmicDepthBuffer&&r.enable(3),C.reversedDepthBuffer&&r.enable(4),C.skinning&&r.enable(5),C.morphTargets&&r.enable(6),C.morphNormals&&r.enable(7),C.morphColors&&r.enable(8),C.premultipliedAlpha&&r.enable(9),C.shadowMapEnabled&&r.enable(10),C.doubleSided&&r.enable(11),C.flipSided&&r.enable(12),C.useDepthPacking&&r.enable(13),C.dithering&&r.enable(14),C.transmission&&r.enable(15),C.sheen&&r.enable(16),C.opaque&&r.enable(17),C.pointsUvs&&r.enable(18),C.decodeVideoTexture&&r.enable(19),C.decodeVideoTextureEmissive&&r.enable(20),C.alphaToCoverage&&r.enable(21),C.numLightProbeGrids>0&&r.enable(22),C.hasPositionAttribute&&r.enable(23),f.push(r.mask)}function x(f){let C=u[f.type],H;if(C){let L=R4[C];H=Ku.clone(L.uniforms)}else H=f.uniforms;return H}function y(f,C){let H=h.get(C);return H!==void 0?++H.usedTimes:(H=new cb(c,C,f,s),o.push(H),h.set(C,H)),H}function M(f){if(--f.usedTimes===0){let C=o.indexOf(f);o[C]=o[o.length-1],o.pop(),h.delete(f.cacheKey),f.destroy()}}function A(f){l.remove(f)}function b(){l.dispose()}return{getParameters:d,getProgramCacheKey:z,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:o,dispose:b}}function nb(){let c=new WeakMap;function t(r){return c.has(r)}function e(r){let l=c.get(r);return l===void 0&&(l={},c.set(r,l)),l}function a(r){c.delete(r)}function s(r,l,n){c.get(r)[l]=n}function i(){c=new WeakMap}return{has:t,get:e,remove:a,update:s,dispose:i}}function ob(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.material.id!==t.material.id?c.material.id-t.material.id:c.materialVariant!==t.materialVariant?c.materialVariant-t.materialVariant:c.z!==t.z?c.z-t.z:c.id-t.id}function vm(c,t){return c.groupOrder!==t.groupOrder?c.groupOrder-t.groupOrder:c.renderOrder!==t.renderOrder?c.renderOrder-t.renderOrder:c.z!==t.z?t.z-c.z:c.id-t.id}function fm(){let c=[],t=0,e=[],a=[],s=[];function i(){t=0,e.length=0,a.length=0,s.length=0}function r(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function l(u,m,d,z,g,v){let x=c[t];return x===void 0?(x={id:u.id,object:u,geometry:m,material:d,materialVariant:r(u),groupOrder:z,renderOrder:u.renderOrder,z:g,group:v},c[t]=x):(x.id=u.id,x.object=u,x.geometry=m,x.material=d,x.materialVariant=r(u),x.groupOrder=z,x.renderOrder=u.renderOrder,x.z=g,x.group=v),t++,x}function n(u,m,d,z,g,v,x){x.reversedDepth===!0&&(g=-g);let y=l(u,m,d,z,g,v);d.transmission>0?a.push(y):d.transparent===!0?s.push(y):e.push(y)}function o(u,m,d,z,g,v){let x=l(u,m,d,z,g,v);d.transmission>0?a.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,m){e.length>1&&e.sort(u||ob),a.length>1&&a.sort(m||vm),s.length>1&&s.sort(m||vm)}function p(){for(let u=t,m=c.length;u<m;u++){let d=c[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:a,transparent:s,init:i,push:n,unshift:o,finish:p,sort:h}}function hb(){let c=new WeakMap;function t(a,s){let i=c.get(a),r;return i===void 0?(r=new fm,c.set(a,[r])):s>=i.length?(r=new fm,i.push(r)):r=i[s],r}function e(){c=new WeakMap}return{get:t,dispose:e}}function ub(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new W1};break;case"SpotLight":e={position:new Z,direction:new Z,color:new W1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new W1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new W1,groundColor:new W1};break;case"RectAreaLight":e={color:new W1,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return c[t.id]=e,e}}}function mb(){let c={};return{get:function(t){if(c[t.id]!==void 0)return c[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V1,shadowCameraNear:1,shadowCameraFar:1e3};break}return c[t.id]=e,e}}}var pb=0;function db(c,t){return(t.castShadow?2:0)-(c.castShadow?2:0)+(t.map?1:0)-(c.map?1:0)}function gb(c){let t=new ub,e=mb(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,i=new J1,r=new J1;function l(o){let h=0,p=0,u=0,m=0,d=0,z=0,g=0,v=0,x=0,y=0,M=0,A=0,b=0,f=0,C=0,H=0;o.sort(db);for(let F=0,k=o.length;F<k;F++){let V=o[F],D=V.color,O=V.intensity,W=V.distance,B=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===U5?B=V.shadow.map.texture:B=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=D.r*O,p+=D.g*O,u+=D.b*O;else if(V.isSunLight){let K=t.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let G=V.shadow,E=e.get(V);E.shadowIntensity=G.intensity,E.shadowBias=G.bias,E.shadowNormalBias=G.normalBias,E.shadowRadius=G.radius,E.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),a.sunShadow[d]=E,a.sunShadowMap[d]=B;let u1=G.getViewportCount();for(let M1=0;M1<u1;M1++)a.sunShadowMatrix[z+M1]=G.getMatrix(M1),a.sunShadowCascade[z+M1]=G._cascadeData[M1];z+=u1,d++}a.sun[m]=K,m++}else if(V.isDirectionalLight){let K=t.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let G=V.shadow,E=e.get(V);E.shadowIntensity=G.intensity,E.shadowBias=G.bias,E.shadowNormalBias=G.normalBias,E.shadowRadius=G.radius,E.shadowMapSize=G.mapSize,a.directionalShadow[g]=E,a.directionalShadowMap[g]=B,a.directionalShadowMatrix[g]=V.shadow.matrix,A++}a.directional[g]=K,g++}else if(V.isSpotLight){let K=t.get(V);K.position.setFromMatrixPosition(V.matrixWorld),K.color.copy(D).multiplyScalar(O),K.distance=W,K.coneCos=Math.cos(V.angle),K.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),K.decay=V.decay,a.spot[x]=K;let G=V.shadow;if(V.map&&(a.spotLightMap[C]=V.map,C++,G.updateMatrices(V),V.castShadow&&H++),a.spotLightMatrix[x]=G.matrix,V.castShadow){let E=e.get(V);E.shadowIntensity=G.intensity,E.shadowBias=G.bias,E.shadowNormalBias=G.normalBias,E.shadowRadius=G.radius,E.shadowMapSize=G.mapSize,a.spotShadow[x]=E,a.spotShadowMap[x]=B,f++}x++}else if(V.isRectAreaLight){let K=t.get(V);K.color.copy(D).multiplyScalar(O),K.halfWidth.set(V.width*.5,0,0),K.halfHeight.set(0,V.height*.5,0),a.rectArea[y]=K,y++}else if(V.isPointLight){let K=t.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),K.distance=V.distance,K.decay=V.decay,V.castShadow){let G=V.shadow,E=e.get(V);E.shadowIntensity=G.intensity,E.shadowBias=G.bias,E.shadowNormalBias=G.normalBias,E.shadowRadius=G.radius,E.shadowMapSize=G.mapSize,E.shadowCameraNear=G.camera.near,E.shadowCameraFar=G.camera.far,a.pointShadow[v]=E,a.pointShadowMap[v]=B,a.pointShadowMatrix[v]=V.shadow.matrix,b++}a.point[v]=K,v++}else if(V.isHemisphereLight){let K=t.get(V);K.skyColor.copy(V.color).multiplyScalar(O),K.groundColor.copy(V.groundColor).multiplyScalar(O),a.hemi[M]=K,M++}}y>0&&(c.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=L1.LTC_FLOAT_1,a.rectAreaLTC2=L1.LTC_FLOAT_2):(a.rectAreaLTC1=L1.LTC_HALF_1,a.rectAreaLTC2=L1.LTC_HALF_2)),a.ambient[0]=h,a.ambient[1]=p,a.ambient[2]=u;let L=a.hash;(L.sunLength!==m||L.directionalLength!==g||L.pointLength!==v||L.spotLength!==x||L.rectAreaLength!==y||L.hemiLength!==M||L.numSunShadows!==d||L.numDirectionalShadows!==A||L.numPointShadows!==b||L.numSpotShadows!==f||L.numSpotMaps!==C)&&(a.sun.length=m,a.directional.length=g,a.spot.length=x,a.rectArea.length=y,a.point.length=v,a.hemi.length=M,a.sunShadow.length=d,a.sunShadowMap.length=d,a.sunShadowMatrix.length=z,a.sunShadowCascade.length=z,a.directionalShadow.length=A,a.directionalShadowMap.length=A,a.directionalShadowMatrix.length=A,a.pointShadow.length=b,a.pointShadowMap.length=b,a.pointShadowMatrix.length=b,a.spotShadow.length=f,a.spotShadowMap.length=f,a.spotLightMatrix.length=f+C-H,a.spotLightMap.length=C,a.numSpotLightShadowsWithMaps=H,L.sunLength=m,L.directionalLength=g,L.pointLength=v,L.spotLength=x,L.rectAreaLength=y,L.hemiLength=M,L.numSunShadows=d,L.numDirectionalShadows=A,L.numPointShadows=b,L.numSpotShadows=f,L.numSpotMaps=C,a.version=pb++)}function n(o,h){let p=0,u=0,m=0,d=0,z=0,g=0,v=h.matrixWorldInverse;for(let x=0,y=o.length;x<y;x++){let M=o[x];if(M.isSunLight){let A=a.sun[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(v),p++}else if(M.isDirectionalLight){let A=a.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(v),u++}else if(M.isSpotLight){let A=a.spot[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(v),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(v),d++}else if(M.isRectAreaLight){let A=a.rectArea[z];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(v),r.identity(),i.copy(M.matrixWorld),i.premultiply(v),r.extractRotation(i),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),z++}else if(M.isPointLight){let A=a.point[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(v),m++}else if(M.isHemisphereLight){let A=a.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(v),g++}}}return{setup:l,setupView:n,state:a}}function zm(c){let t=new gb(c),e=[],a=[],s=[];function i(p){h.camera=p,e.length=0,a.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){a.push(p)}function n(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function o(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:a,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:h,setupLights:n,setupLightsView:o,pushLight:r,pushShadow:l}}function vb(c){let t=new WeakMap;function e(s,i=0){let r=t.get(s),l;return r===void 0?(l=new zm(c),t.set(s,[l])):i>=r.length?(l=new zm(c),r.push(l)):l=r[i],l}function a(){t=new WeakMap}return{get:e,dispose:a}}var fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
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
}`,xb=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Mb=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],xm=new J1,$9=new Z,vr=new Z;function bb(c,t,e){let a=new I5,s=new V1,i=new V1,r=new f0,l=new ca,n=new ia,o={},h=e.maxTextureSize,p={[K3]:l3,[l3]:K3,[z3]:z3},u=new v3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V1},radius:{value:4}},vertexShader:fb,fragmentShader:zb}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new q2;d.setAttribute("position",new z2(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let z=new o2(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I9;let v=this.type;this.render=function(b,f,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===pu&&(O1("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=I9);let H=c.getRenderTarget(),L=c.getActiveCubeFace(),F=c.getActiveMipmapLevel(),k=c.state;k.setBlending(T6),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=v!==this.type;V&&f.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=b.length;D<O;D++){let W=b[D],B=W.shadow;if(B===void 0){O1("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),i.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(i.x=Math.floor(h/K.x),s.x=i.x*K.x,B.mapSize.x=i.x),s.y>h&&(i.y=Math.floor(h/K.y),s.y=i.y*K.y,B.mapSize.y=i.y));let G=c.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||V===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===J7){if(W.isPointLight){O1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new c3(s.x,s.y,{format:U5,type:p4,minFilter:x2,magFilter:x2,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new i5(s.x,s.y,n3),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=_4,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=P0,B.map.depthTexture.magFilter=P0}else W.isPointLight?(B.map=new tt(s.x),B.map.depthTexture=new _9(s.x,m4)):(B.map=new c3(s.x,s.y),B.map.depthTexture=new i5(s.x,s.y,m4)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=_4,this.type===I9?(B.map.depthTexture.compareFunction=G?sr:ar,B.map.depthTexture.minFilter=x2,B.map.depthTexture.magFilter=x2):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=P0,B.map.depthTexture.magFilter=P0);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let E=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,C);let u1=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:C.layers;for(let M1=0;M1<E;M1++){let q1=B.getCamera(M1);if(W.isPointLight){let Y=B.camera,g1=B.matrix,w1=W.distance||Y.far;w1!==Y.far&&(Y.far=w1,Y.updateProjectionMatrix()),$9.setFromMatrixPosition(W.matrixWorld),Y.position.copy($9),vr.copy(Y.position),vr.add(xb[M1]),Y.up.copy(Mb[M1]),Y.lookAt(vr),Y.updateMatrixWorld(),g1.makeTranslation(-$9.x,-$9.y,-$9.z),xm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(xm,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)c.setRenderTarget(B.map,M1),c.clear();else{M1===0&&(c.setRenderTarget(B.map),c.clear());let Y=B.getViewport(M1);r.set(i.x*Y.x,i.y*Y.y,i.x*Y.z,i.y*Y.w),k.viewport(r)}a=B.getFrustum(M1),M(f,C,q1,W,u1,this.type)}B.isPointLightShadow!==!0&&this.type===J7&&x(B,C),B.needsUpdate=!1}v=this.type,g.needsUpdate=!1,c.setRenderTarget(H,L,F)};function x(b,f){let C=t.update(z);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new c3(s.x,s.y,{format:U5,type:p4}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,c.setRenderTarget(b.mapPass),c.clear(),c.renderBufferDirect(f,null,C,u,z,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,c.setRenderTarget(b.map),c.clear(),c.renderBufferDirect(f,null,C,m,z,null)}function y(b,f,C,H){let L=null,F=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)L=F;else if(L=C.isPointLight===!0?n:l,c.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=L.uuid,V=f.uuid,D=o[k];D===void 0&&(D={},o[k]=D);let O=D[V];O===void 0&&(O=L.clone(),D[V]=O,f.addEventListener("dispose",A)),L=O}if(L.visible=f.visible,L.wireframe=f.wireframe,H===J7?L.side=f.shadowSide!==null?f.shadowSide:f.side:L.side=f.shadowSide!==null?f.shadowSide:p[f.side],L.alphaMap=f.alphaMap,L.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,L.map=f.map,L.clipShadows=f.clipShadows,L.clippingPlanes=f.clippingPlanes,L.clipIntersection=f.clipIntersection,L.displacementMap=f.displacementMap,L.displacementScale=f.displacementScale,L.displacementBias=f.displacementBias,L.wireframeLinewidth=f.wireframeLinewidth,L.linewidth=f.linewidth,C.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=c.properties.get(L);k.light=C}return L}function M(b,f,C,H,L,F){if(b.visible===!1)return;if(b.layers.test(L)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===J7)&&(!b.frustumCulled||b.intersectsFrustum(a))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let D=t.update(b),O=b.material;if(Array.isArray(O)){let W=D.groups;for(let B=0,K=W.length;B<K;B++){let G=W[B],E=O[G.materialIndex];if(E&&E.visible){let u1=y(b,E,H,F);b.onBeforeShadow(c,b,f,C,D,u1,G),c.renderBufferDirect(C,null,D,u1,b,G),b.onAfterShadow(c,b,f,C,D,u1,G)}}}else if(O.visible){let W=y(b,O,H,F);b.onBeforeShadow(c,b,f,C,D,W,null),c.renderBufferDirect(C,null,D,W,b,null),b.onAfterShadow(c,b,f,C,D,W,null)}}let V=b.children;for(let D=0,O=V.length;D<O;D++)M(V[D],f,C,H,L,F)}function A(b){b.target.removeEventListener("dispose",A);for(let C in o){let H=o[C],L=b.target.uuid;L in H&&(H[L].dispose(),delete H[L])}}}function wb(c,t){function e(){let T=!1,$=new f0,r1=null,n1=new f0(0,0,0,0);return{setMask:function(z1){r1!==z1&&!T&&(c.colorMask(z1,z1,z1,z1),r1=z1)},setLocked:function(z1){T=z1},setClear:function(z1,s1,o1,t1,i1){i1===!0&&(z1*=t1,s1*=t1,o1*=t1),$.set(z1,s1,o1,t1),n1.equals($)===!1&&(c.clearColor(z1,s1,o1,t1),n1.copy($))},reset:function(){T=!1,r1=null,n1.set(-1,0,0,0)}}}function a(){let T=!1,$=!1,r1=null,n1=null,z1=null;return{setReversed:function(s1){if($!==s1){let o1=t.get("EXT_clip_control");s1?o1.clipControlEXT(o1.LOWER_LEFT_EXT,o1.ZERO_TO_ONE_EXT):o1.clipControlEXT(o1.LOWER_LEFT_EXT,o1.NEGATIVE_ONE_TO_ONE_EXT),$=s1;let t1=z1;z1=null,this.setClear(t1)}},getReversed:function(){return $},setTest:function(s1){s1?p1(c.DEPTH_TEST):k1(c.DEPTH_TEST)},setMask:function(s1){r1!==s1&&!T&&(c.depthMask(s1),r1=s1)},setFunc:function(s1){if($&&(s1=Xu[s1]),n1!==s1){switch(s1){case Pe:c.depthFunc(c.NEVER);break;case Ze:c.depthFunc(c.ALWAYS);break;case Be:c.depthFunc(c.LESS);break;case H7:c.depthFunc(c.LEQUAL);break;case Ie:c.depthFunc(c.EQUAL);break;case Ne:c.depthFunc(c.GEQUAL);break;case Oe:c.depthFunc(c.GREATER);break;case Ue:c.depthFunc(c.NOTEQUAL);break;default:c.depthFunc(c.LEQUAL)}n1=s1}},setLocked:function(s1){T=s1},setClear:function(s1){z1!==s1&&(z1=s1,$&&(s1=1-s1),c.clearDepth(s1))},reset:function(){T=!1,r1=null,n1=null,z1=null,$=!1}}}function s(){let T=!1,$=null,r1=null,n1=null,z1=null,s1=null,o1=null,t1=null,i1=null;return{setTest:function(h1){T||(h1?p1(c.STENCIL_TEST):k1(c.STENCIL_TEST))},setMask:function(h1){$!==h1&&!T&&(c.stencilMask(h1),$=h1)},setFunc:function(h1,e1,b1){(r1!==h1||n1!==e1||z1!==b1)&&(c.stencilFunc(h1,e1,b1),r1=h1,n1=e1,z1=b1)},setOp:function(h1,e1,b1){(s1!==h1||o1!==e1||t1!==b1)&&(c.stencilOp(h1,e1,b1),s1=h1,o1=e1,t1=b1)},setLocked:function(h1){T=h1},setClear:function(h1){i1!==h1&&(c.clearStencil(h1),i1=h1)},reset:function(){T=!1,$=null,r1=null,n1=null,z1=null,s1=null,o1=null,t1=null,i1=null}}}let i=new e,r=new a,l=new s,n={},o=new WeakMap,h={},p={},u={},m=new WeakMap,d=[],z=null,g=!1,v=null,x=null,y=null,M=null,A=null,b=null,f=null,C=new W1(0,0,0),H=0,L=!1,F=null,k=null,V=null,D=null,O=null,W=c.getParameter(c.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,G=c.getParameter(c.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=K>=2);let E=null,u1={},M1=c.getParameter(c.SCISSOR_BOX),q1=c.getParameter(c.VIEWPORT),Y=new f0().fromArray(M1),g1=new f0().fromArray(q1);function w1(T,$,r1,n1){let z1=new Uint8Array(4),s1=c.createTexture();c.bindTexture(T,s1),c.texParameteri(T,c.TEXTURE_MIN_FILTER,c.NEAREST),c.texParameteri(T,c.TEXTURE_MAG_FILTER,c.NEAREST);for(let o1=0;o1<r1;o1++)T===c.TEXTURE_3D||T===c.TEXTURE_2D_ARRAY?c.texImage3D($,0,c.RGBA,1,1,n1,0,c.RGBA,c.UNSIGNED_BYTE,z1):c.texImage2D($+o1,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,z1);return s1}let _1={};_1[c.TEXTURE_2D]=w1(c.TEXTURE_2D,c.TEXTURE_2D,1),_1[c.TEXTURE_CUBE_MAP]=w1(c.TEXTURE_CUBE_MAP,c.TEXTURE_CUBE_MAP_POSITIVE_X,6),_1[c.TEXTURE_2D_ARRAY]=w1(c.TEXTURE_2D_ARRAY,c.TEXTURE_2D_ARRAY,1,1),_1[c.TEXTURE_3D]=w1(c.TEXTURE_3D,c.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),l.setClear(0),p1(c.DEPTH_TEST),r.setFunc(H7),$1(!1),G0(Fi),p1(c.CULL_FACE),s0(T6);function p1(T){h[T]!==!0&&(c.enable(T),h[T]=!0)}function k1(T){h[T]!==!1&&(c.disable(T),h[T]=!1)}function p0(T,$){return T===c.FRAMEBUFFER?u[c.DRAW_FRAMEBUFFER]===$&&u[c.READ_FRAMEBUFFER]===$?!1:(c.bindFramebuffer(c.FRAMEBUFFER,$),u[c.DRAW_FRAMEBUFFER]=$,u[c.READ_FRAMEBUFFER]=$,!0):u[T]===$?!1:(c.bindFramebuffer(T,$),u[T]=$,!0)}function T1(T){return T===c.FRAMEBUFFER&&(T=c.DRAW_FRAMEBUFFER),u[T]||null}function X1(T,$){let r1=d,n1=!1;if(T){r1=m.get($),r1===void 0&&(r1=[],m.set($,r1));let z1=T.textures;if(r1.length!==z1.length||r1[0]!==c.COLOR_ATTACHMENT0){for(let s1=0,o1=z1.length;s1<o1;s1++)r1[s1]=c.COLOR_ATTACHMENT0+s1;r1.length=z1.length,n1=!0}}else r1[0]!==c.BACK&&(r1[0]=c.BACK,n1=!0);n1&&c.drawBuffers(r1)}function Z1(T){return z!==T?(c.useProgram(T),z=T,!0):!1}let B1={[V6]:c.FUNC_ADD,[gu]:c.FUNC_SUBTRACT,[vu]:c.FUNC_REVERSE_SUBTRACT};B1[fu]=c.MIN,B1[zu]=c.MAX;let d0={[xu]:c.ZERO,[Mu]:c.ONE,[bu]:c.SRC_COLOR,[Zi]:c.SRC_ALPHA,[Su]:c.SRC_ALPHA_SATURATE,[Au]:c.DST_COLOR,[Cu]:c.DST_ALPHA,[wu]:c.ONE_MINUS_SRC_COLOR,[Bi]:c.ONE_MINUS_SRC_ALPHA,[_u]:c.ONE_MINUS_DST_COLOR,[yu]:c.ONE_MINUS_DST_ALPHA,[Lu]:c.CONSTANT_COLOR,[Hu]:c.ONE_MINUS_CONSTANT_COLOR,[Eu]:c.CONSTANT_ALPHA,[Tu]:c.ONE_MINUS_CONSTANT_ALPHA};function s0(T,$,r1,n1,z1,s1,o1,t1,i1,h1){if(T===T6){g===!0&&(k1(c.BLEND),g=!1);return}if(g===!1&&(p1(c.BLEND),g=!0),T!==du){if(T!==v||h1!==L){if((x!==V6||A!==V6)&&(c.blendEquation(c.FUNC_ADD),x=V6,A=V6),h1)switch(T){case $7:c.blendFuncSeparate(c.ONE,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Ri:c.blendFunc(c.ONE,c.ONE);break;case Di:c.blendFuncSeparate(c.ZERO,c.ONE_MINUS_SRC_COLOR,c.ZERO,c.ONE);break;case Pi:c.blendFuncSeparate(c.DST_COLOR,c.ONE_MINUS_SRC_ALPHA,c.ZERO,c.ONE);break;default:G1("WebGLState: Invalid blending: ",T);break}else switch(T){case $7:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA);break;case Ri:c.blendFuncSeparate(c.SRC_ALPHA,c.ONE,c.ONE,c.ONE);break;case Di:G1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pi:G1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:G1("WebGLState: Invalid blending: ",T);break}y=null,M=null,b=null,f=null,C.set(0,0,0),H=0,v=T,L=h1}return}z1=z1||$,s1=s1||r1,o1=o1||n1,($!==x||z1!==A)&&(c.blendEquationSeparate(B1[$],B1[z1]),x=$,A=z1),(r1!==y||n1!==M||s1!==b||o1!==f)&&(c.blendFuncSeparate(d0[r1],d0[n1],d0[s1],d0[o1]),y=r1,M=n1,b=s1,f=o1),(t1.equals(C)===!1||i1!==H)&&(c.blendColor(t1.r,t1.g,t1.b,i1),C.copy(t1),H=i1),v=T,L=!1}function X(T,$){T.side===z3?k1(c.CULL_FACE):p1(c.CULL_FACE);let r1=T.side===l3;$&&(r1=!r1),$1(r1),T.blending===$7&&T.transparent===!1?s0(T6):s0(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),r.setFunc(T.depthFunc),r.setTest(T.depthTest),r.setMask(T.depthWrite),i.setMask(T.colorWrite);let n1=T.stencilWrite;l.setTest(n1),n1&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),h0(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?p1(c.SAMPLE_ALPHA_TO_COVERAGE):k1(c.SAMPLE_ALPHA_TO_COVERAGE)}function $1(T){F!==T&&(T?c.frontFace(c.CW):c.frontFace(c.CCW),F=T)}function G0(T){T!==uu?(p1(c.CULL_FACE),T!==k&&(T===Fi?c.cullFace(c.BACK):T===mu?c.cullFace(c.FRONT):c.cullFace(c.FRONT_AND_BACK))):k1(c.CULL_FACE),k=T}function y0(T){T!==V&&(B&&c.lineWidth(T),V=T)}function h0(T,$,r1){T?(p1(c.POLYGON_OFFSET_FILL),(D!==$||O!==r1)&&(D=$,O=r1,r.getReversed()&&($=-$,r1=-r1),c.polygonOffset($,r1))):k1(c.POLYGON_OFFSET_FILL)}function z0(T){T?p1(c.SCISSOR_TEST):k1(c.SCISSOR_TEST)}function B0(T){T===void 0&&(T=c.TEXTURE0+W-1),E!==T&&(c.activeTexture(T),E=T)}function P(T,$,r1){r1===void 0&&(E===null?r1=c.TEXTURE0+W-1:r1=E);let n1=u1[r1];n1===void 0&&(n1={type:void 0,texture:void 0},u1[r1]=n1),(n1.type!==T||n1.texture!==$)&&(E!==r1&&(c.activeTexture(r1),E=r1),c.bindTexture(T,$||_1[T]),n1.type=T,n1.texture=$)}function d1(){let T=u1[E];T!==void 0&&T.type!==void 0&&(c.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function m1(){try{c.compressedTexImage2D(...arguments)}catch(T){G1("WebGLState:",T)}}function x1(){try{c.compressedTexImage3D(...arguments)}catch(T){G1("WebGLState:",T)}}function c1(){try{c.texSubImage2D(...arguments)}catch(T){G1("WebGLState:",T)}}function N1(){try{c.texSubImage3D(...arguments)}catch(T){G1("WebGLState:",T)}}function S1(){try{c.compressedTexSubImage2D(...arguments)}catch(T){G1("WebGLState:",T)}}function F1(){try{c.compressedTexSubImage3D(...arguments)}catch(T){G1("WebGLState:",T)}}function S(){try{c.texStorage2D(...arguments)}catch(T){G1("WebGLState:",T)}}function w(){try{c.texStorage3D(...arguments)}catch(T){G1("WebGLState:",T)}}function I(){try{c.texImage2D(...arguments)}catch(T){G1("WebGLState:",T)}}function a1(){try{c.texImage3D(...arguments)}catch(T){G1("WebGLState:",T)}}function Q(T){return p[T]!==void 0?p[T]:c.getParameter(T)}function v1(T,$){p[T]!==$&&(c.pixelStorei(T,$),p[T]=$)}function f1(T){Y.equals(T)===!1&&(c.scissor(T.x,T.y,T.z,T.w),Y.copy(T))}function U(T){g1.equals(T)===!1&&(c.viewport(T.x,T.y,T.z,T.w),g1.copy(T))}function J(T,$){let r1=o.get($);r1===void 0&&(r1=new WeakMap,o.set($,r1));let n1=r1.get(T);n1===void 0&&(n1=c.getUniformBlockIndex($,T.name),c.uniformBlockBinding($,n1,n1),r1.set(T,n1))}function l1(T,$,r1){let z1=o.get($).get(T);n[z1]!==r1&&(c.bindBufferBase(c.UNIFORM_BUFFER,z1,r1),n[z1]=r1)}function C1(){c.disable(c.BLEND),c.disable(c.CULL_FACE),c.disable(c.DEPTH_TEST),c.disable(c.POLYGON_OFFSET_FILL),c.disable(c.SCISSOR_TEST),c.disable(c.STENCIL_TEST),c.disable(c.SAMPLE_ALPHA_TO_COVERAGE),c.blendEquation(c.FUNC_ADD),c.blendFunc(c.ONE,c.ZERO),c.blendFuncSeparate(c.ONE,c.ZERO,c.ONE,c.ZERO),c.blendColor(0,0,0,0),c.colorMask(!0,!0,!0,!0),c.clearColor(0,0,0,0),c.depthMask(!0),c.depthFunc(c.LESS),r.setReversed(!1),c.clearDepth(1),c.stencilMask(4294967295),c.stencilFunc(c.ALWAYS,0,4294967295),c.stencilOp(c.KEEP,c.KEEP,c.KEEP),c.clearStencil(0),c.cullFace(c.BACK),c.frontFace(c.CCW),c.polygonOffset(0,0),c.activeTexture(c.TEXTURE0),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),c.bindFramebuffer(c.READ_FRAMEBUFFER,null),c.useProgram(null),c.lineWidth(1),c.scissor(0,0,c.canvas.width,c.canvas.height),c.viewport(0,0,c.canvas.width,c.canvas.height),c.pixelStorei(c.PACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,!1),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,c.BROWSER_DEFAULT_WEBGL),c.pixelStorei(c.PACK_ROW_LENGTH,0),c.pixelStorei(c.PACK_SKIP_PIXELS,0),c.pixelStorei(c.PACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_ROW_LENGTH,0),c.pixelStorei(c.UNPACK_IMAGE_HEIGHT,0),c.pixelStorei(c.UNPACK_SKIP_PIXELS,0),c.pixelStorei(c.UNPACK_SKIP_ROWS,0),c.pixelStorei(c.UNPACK_SKIP_IMAGES,0),h={},p={},E=null,u1={},u={},n={},m=new WeakMap,d=[],z=null,g=!1,v=null,x=null,y=null,M=null,A=null,b=null,f=null,C=new W1(0,0,0),H=0,L=!1,F=null,k=null,V=null,D=null,O=null,Y.set(0,0,c.canvas.width,c.canvas.height),g1.set(0,0,c.canvas.width,c.canvas.height),i.reset(),r.reset(),l.reset()}return{buffers:{color:i,depth:r,stencil:l},enable:p1,disable:k1,bindFramebuffer:p0,getBoundFramebuffer:T1,drawBuffers:X1,useProgram:Z1,setBlending:s0,setMaterial:X,setFlipSided:$1,setCullFace:G0,setLineWidth:y0,setPolygonOffset:h0,setScissorTest:z0,activeTexture:B0,bindTexture:P,unbindTexture:d1,compressedTexImage2D:m1,compressedTexImage3D:x1,texImage2D:I,texImage3D:a1,pixelStorei:v1,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:l1,texStorage2D:S,texStorage3D:w,texSubImage2D:c1,texSubImage3D:N1,compressedTexSubImage2D:S1,compressedTexSubImage3D:F1,scissor:f1,viewport:U,reset:C1}}function Cb(c,t,e,a,s,i,r){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,n=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new V1,h=new WeakMap,p=new Set,u,m=new WeakMap,d=new Set,z=new FinalizationRegistry(S=>d.delete(S)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(S,w){return g?new OffscreenCanvas(S,w):V7("canvas")}function x(S,w,I){let a1=1,Q=F1(S);if((Q.width>I||Q.height>I)&&(a1=I/Math.max(Q.width,Q.height)),a1<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let v1=Math.floor(a1*Q.width),f1=Math.floor(a1*Q.height);u===void 0&&(u=v(v1,f1));let U=w?v(v1,f1):u;return U.width=v1,U.height=f1,U.getContext("2d").drawImage(S,0,0,v1,f1),O1("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+v1+"x"+f1+")."),U}else return"data"in S&&O1("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),S;return S}function y(S){return S.type===n3&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function M(S){c.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?c.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?c.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?c.TEXTURE_2D_ARRAY:c.TEXTURE_2D}function b(S,w,I,a1,Q,v1=!1){if(S!==null){if(c[S]!==void 0)return c[S];O1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let f1;a1&&(f1=t.get("EXT_texture_norm16"),f1||O1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=w;if(w===c.RED&&(I===c.FLOAT&&(U=c.R32F),I===c.HALF_FLOAT&&(U=c.R16F),I===c.UNSIGNED_BYTE&&(U=c.R8),I===c.UNSIGNED_SHORT&&f1&&(U=f1.R16_EXT),I===c.SHORT&&f1&&(U=f1.R16_SNORM_EXT)),w===c.RED_INTEGER&&(I===c.UNSIGNED_BYTE&&(U=c.R8UI),I===c.UNSIGNED_SHORT&&(U=c.R16UI),I===c.UNSIGNED_INT&&(U=c.R32UI),I===c.BYTE&&(U=c.R8I),I===c.SHORT&&(U=c.R16I),I===c.INT&&(U=c.R32I)),w===c.RG&&(I===c.FLOAT&&(U=c.RG32F),I===c.HALF_FLOAT&&(U=c.RG16F),I===c.UNSIGNED_BYTE&&(U=c.RG8),I===c.UNSIGNED_SHORT&&f1&&(U=f1.RG16_EXT),I===c.SHORT&&f1&&(U=f1.RG16_SNORM_EXT)),w===c.RG_INTEGER&&(I===c.UNSIGNED_BYTE&&(U=c.RG8UI),I===c.UNSIGNED_SHORT&&(U=c.RG16UI),I===c.UNSIGNED_INT&&(U=c.RG32UI),I===c.BYTE&&(U=c.RG8I),I===c.SHORT&&(U=c.RG16I),I===c.INT&&(U=c.RG32I)),w===c.RGB_INTEGER&&(I===c.UNSIGNED_BYTE&&(U=c.RGB8UI),I===c.UNSIGNED_SHORT&&(U=c.RGB16UI),I===c.UNSIGNED_INT&&(U=c.RGB32UI),I===c.BYTE&&(U=c.RGB8I),I===c.SHORT&&(U=c.RGB16I),I===c.INT&&(U=c.RGB32I)),w===c.RGBA_INTEGER&&(I===c.UNSIGNED_BYTE&&(U=c.RGBA8UI),I===c.UNSIGNED_SHORT&&(U=c.RGBA16UI),I===c.UNSIGNED_INT&&(U=c.RGBA32UI),I===c.BYTE&&(U=c.RGBA8I),I===c.SHORT&&(U=c.RGBA16I),I===c.INT&&(U=c.RGBA32I)),w===c.RGB&&(I===c.UNSIGNED_SHORT&&f1&&(U=f1.RGB16_EXT),I===c.SHORT&&f1&&(U=f1.RGB16_SNORM_EXT),I===c.UNSIGNED_INT_5_9_9_9_REV&&(U=c.RGB9_E5),I===c.UNSIGNED_INT_10F_11F_11F_REV&&(U=c.R11F_G11F_B10F)),w===c.RGBA){let J=v1?p9:l0.getTransfer(Q);I===c.FLOAT&&(U=c.RGBA32F),I===c.HALF_FLOAT&&(U=c.RGBA16F),I===c.UNSIGNED_BYTE&&(U=J===w0?c.SRGB8_ALPHA8:c.RGBA8),I===c.UNSIGNED_SHORT&&f1&&(U=f1.RGBA16_EXT),I===c.SHORT&&f1&&(U=f1.RGBA16_SNORM_EXT),I===c.UNSIGNED_SHORT_4_4_4_4&&(U=c.RGBA4),I===c.UNSIGNED_SHORT_5_5_5_1&&(U=c.RGB5_A1)}return(U===c.R16F||U===c.R32F||U===c.RG16F||U===c.RG32F||U===c.RGBA16F||U===c.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function f(S,w){let I;return S?w===null||w===m4||w===k6?I=c.DEPTH24_STENCIL8:w===n3?I=c.DEPTH32F_STENCIL8:w===t8&&(I=c.DEPTH24_STENCIL8,O1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===m4||w===k6?I=c.DEPTH_COMPONENT24:w===n3?I=c.DEPTH_COMPONENT32F:w===t8&&(I=c.DEPTH_COMPONENT16),I}function C(S,w){return y(S)===!0||S.isFramebufferTexture&&S.minFilter!==P0&&S.minFilter!==x2?Math.log2(Math.max(w.width,w.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?w.mipmaps.length:1}function H(S){let w=new WeakRef(S);a.get(S).__ref=w,d.add(w),z.register(S,w,w)}function L(S){let w=a.get(S).__ref;w!==void 0&&(d.delete(w),z.unregister(w))}function F(S){V(S.target)}function k(S){D(S.target)}function V(S){S.removeEventListener("dispose",F),L(S),W(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&p.delete(S)}function D(S){S.removeEventListener("dispose",k),L(S),K(S)}function O(){for(let S of d){let w=S.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):V(w))}d.clear(),p.clear()}function W(S){let w=a.get(S);if(w.__webglInit===void 0)return;let I=S.source,a1=m.get(I);if(a1){let Q=a1[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(S),Object.keys(a1).length===0&&m.delete(I)}a.remove(S)}function B(S){let w=a.get(S);c.deleteTexture(w.__webglTexture);let I=S.source,a1=m.get(I);delete a1[w.__cacheKey],r.memory.textures--}function K(S){let w=a.get(S);w.__depthDisposeCallback&&w.__depthDisposeCallback();let I=S.depthTexture;if(I&&I.renderTarget===S&&V(I),S.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let v1=0;v1<w.__webglFramebuffer[Q].length;v1++)c.deleteFramebuffer(w.__webglFramebuffer[Q][v1]);else c.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&c.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)c.deleteFramebuffer(w.__webglFramebuffer[Q]);else c.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&c.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&c.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&c.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&c.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let a1=S.textures;for(let Q=0,v1=a1.length;Q<v1;Q++){let f1=a.get(a1[Q]);f1.__webglTexture&&(c.deleteTexture(f1.__webglTexture),r.memory.textures--),a.remove(a1[Q])}a.remove(S)}let G=0;function E(){G=0}function u1(){return G}function M1(S){G=S}function q1(){let S=G;return S>=s.maxTextures&&O1("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,S}function Y(S){let w=[];return w.push(S.wrapS),w.push(S.wrapT),w.push(S.wrapR||0),w.push(S.magFilter),w.push(S.minFilter),w.push(S.anisotropy),w.push(S.internalFormat),w.push(S.format),w.push(S.type),w.push(S.generateMipmaps),w.push(S.mipmapsAutoUpdate),w.push(S.premultiplyAlpha),w.push(S.flipY),w.push(S.unpackAlignment),w.push(S.colorSpace),w.join()}function g1(S,w){let I=a.get(S);if(S.isVideoTexture&&N1(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&I.__version!==S.version){let a1=S.image;if(a1===null)O1("WebGLRenderer: Texture marked for update but no image data found.");else if(a1.complete===!1)O1("WebGLRenderer: Texture marked for update but image is incomplete");else{s0(I,S,w);return}}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(c.TEXTURE_2D,I.__webglTexture,c.TEXTURE0+w)}function w1(S,w){let I=a.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){s0(I,S,w);return}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(c.TEXTURE_2D_ARRAY,I.__webglTexture,c.TEXTURE0+w)}function _1(S,w){let I=a.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){s0(I,S,w);return}e.bindTexture(c.TEXTURE_3D,I.__webglTexture,c.TEXTURE0+w)}function p1(S,w){let I=a.get(S);if(S.version>0&&I.__version!==S.version){X(I,S,w);return}e.bindTexture(c.TEXTURE_CUBE_MAP,I.__webglTexture,c.TEXTURE0+w)}let k1={[P5]:c.REPEAT,[q3]:c.CLAMP_TO_EDGE,[E7]:c.MIRRORED_REPEAT},p0={[P0]:c.NEAREST,[Q7]:c.NEAREST_MIPMAP_NEAREST,[U9]:c.NEAREST_MIPMAP_LINEAR,[x2]:c.LINEAR,[da]:c.LINEAR_MIPMAP_NEAREST,[T4]:c.LINEAR_MIPMAP_LINEAR},T1={[Bu]:c.NEVER,[cr]:c.ALWAYS,[Iu]:c.LESS,[ar]:c.LEQUAL,[Nu]:c.EQUAL,[sr]:c.GEQUAL,[Ou]:c.GREATER,[Uu]:c.NOTEQUAL};function X1(S,w){let I=w.magFilter,a1=w.minFilter;if(w.type===n3&&w.format!==_4&&w.format!==V4&&t.has("OES_texture_float_linear")===!1&&((I!==P0||a1!==P0&&a1!==Q7)&&X3("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=P0,a1=a1!==P0&&a1!==x2&&w.mipmaps.length>0?Q7:P0),c.texParameteri(S,c.TEXTURE_WRAP_S,k1[w.wrapS]),c.texParameteri(S,c.TEXTURE_WRAP_T,k1[w.wrapT]),(S===c.TEXTURE_3D||S===c.TEXTURE_2D_ARRAY)&&c.texParameteri(S,c.TEXTURE_WRAP_R,k1[w.wrapR]),c.texParameteri(S,c.TEXTURE_MAG_FILTER,p0[I]),c.texParameteri(S,c.TEXTURE_MIN_FILTER,p0[a1]),w.compareFunction&&(c.texParameteri(S,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE),c.texParameteri(S,c.TEXTURE_COMPARE_FUNC,T1[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===P0||w.minFilter!==U9&&w.minFilter!==T4||w.type===n3&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||a.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");c.texParameterf(S,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),a.get(w).__currentAnisotropy=w.anisotropy}}}function Z1(S,w){let I=!1;S.__webglInit===void 0&&(S.__webglInit=!0,w.addEventListener("dispose",F),H(w));let a1=w.source,Q=m.get(a1);Q===void 0&&(Q={},m.set(a1,Q));let v1=Y(w);if(v1!==S.__cacheKey){Q[v1]===void 0&&(Q[v1]={texture:c.createTexture(),usedTimes:0},r.memory.textures++,I=!0),Q[v1].usedTimes++;let f1=Q[S.__cacheKey];f1!==void 0&&(Q[S.__cacheKey].usedTimes--,f1.usedTimes===0&&B(w)),S.__cacheKey=v1,S.__webglTexture=Q[v1].texture}return I}function B1(S,w,I){return Math.floor(Math.floor(S/I)/w)}function d0(S,w,I,a1){let v1=S.updateRanges;if(v1.length===0)e.texSubImage2D(c.TEXTURE_2D,0,0,0,w.width,w.height,I,a1,w.data);else{v1.sort((C1,T)=>C1.start-T.start);let f1=0;for(let C1=1;C1<v1.length;C1++){let T=v1[f1],$=v1[C1],r1=T.start+T.count,n1=B1($.start,w.width,4),z1=B1(T.start,w.width,4);$.start<=r1+1&&n1===z1&&B1($.start+$.count-1,w.width,4)===n1?T.count=Math.max(T.count,$.start+$.count-T.start):(++f1,v1[f1]=$)}v1.length=f1+1;let U=e.getParameter(c.UNPACK_ROW_LENGTH),J=e.getParameter(c.UNPACK_SKIP_PIXELS),l1=e.getParameter(c.UNPACK_SKIP_ROWS);e.pixelStorei(c.UNPACK_ROW_LENGTH,w.width);for(let C1=0,T=v1.length;C1<T;C1++){let $=v1[C1],r1=Math.floor($.start/4),n1=Math.ceil($.count/4),z1=r1%w.width,s1=Math.floor(r1/w.width),o1=n1,t1=1;e.pixelStorei(c.UNPACK_SKIP_PIXELS,z1),e.pixelStorei(c.UNPACK_SKIP_ROWS,s1),e.texSubImage2D(c.TEXTURE_2D,0,z1,s1,o1,t1,I,a1,w.data)}S.clearUpdateRanges(),e.pixelStorei(c.UNPACK_ROW_LENGTH,U),e.pixelStorei(c.UNPACK_SKIP_PIXELS,J),e.pixelStorei(c.UNPACK_SKIP_ROWS,l1)}}function s0(S,w,I){let a1=c.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(a1=c.TEXTURE_2D_ARRAY),w.isData3DTexture&&(a1=c.TEXTURE_3D);let Q=Z1(S,w),v1=w.source;e.bindTexture(a1,S.__webglTexture,c.TEXTURE0+I);let f1=a.get(v1);if(v1.version!==f1.__version||Q===!0){if(e.activeTexture(c.TEXTURE0+I),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let t1=l0.getPrimaries(l0.workingColorSpace),i1=w.colorSpace===m5?null:l0.getPrimaries(w.colorSpace),h1=w.colorSpace===m5||t1===i1?c.NONE:c.BROWSER_DEFAULT_WEBGL;e.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,h1)}e.pixelStorei(c.UNPACK_ALIGNMENT,w.unpackAlignment);let J=x(w.image,!1,s.maxTextureSize);J=S1(w,J);let l1=i.convert(w.format,w.colorSpace),C1=i.convert(w.type),T=b(w.internalFormat,l1,C1,w.normalized,w.colorSpace,w.isVideoTexture);X1(a1,w);let $,r1=w.mipmaps,n1=w.isVideoTexture!==!0,z1=f1.__version===void 0||Q===!0,s1=v1.dataReady,o1=C(w,J);if(w.isDepthTexture)T=f(w.format===V4,w.type),z1&&(n1?e.texStorage2D(c.TEXTURE_2D,1,T,J.width,J.height):e.texImage2D(c.TEXTURE_2D,0,T,J.width,J.height,0,l1,C1,null));else if(w.isDataTexture)if(r1.length>0){n1&&z1&&e.texStorage2D(c.TEXTURE_2D,o1,T,r1[0].width,r1[0].height);for(let t1=0,i1=r1.length;t1<i1;t1++)$=r1[t1],n1?s1&&e.texSubImage2D(c.TEXTURE_2D,t1,0,0,$.width,$.height,l1,C1,$.data):e.texImage2D(c.TEXTURE_2D,t1,T,$.width,$.height,0,l1,C1,$.data);w.generateMipmaps=!1}else n1?(z1&&e.texStorage2D(c.TEXTURE_2D,o1,T,J.width,J.height),s1&&d0(w,J,l1,C1)):e.texImage2D(c.TEXTURE_2D,0,T,J.width,J.height,0,l1,C1,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){n1&&z1&&e.texStorage3D(c.TEXTURE_2D_ARRAY,o1,T,r1[0].width,r1[0].height,J.depth);for(let t1=0,i1=r1.length;t1<i1;t1++)if($=r1[t1],w.format!==J3)if(l1!==null)if(n1){if(s1)if(w.layerUpdates.size>0){let h1=dr($.width,$.height,w.format,w.type);for(let e1 of w.layerUpdates){let b1=$.data.subarray(e1*h1/$.data.BYTES_PER_ELEMENT,(e1+1)*h1/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,t1,0,0,e1,$.width,$.height,1,l1,b1)}}else e.compressedTexSubImage3D(c.TEXTURE_2D_ARRAY,t1,0,0,0,$.width,$.height,J.depth,l1,$.data)}else e.compressedTexImage3D(c.TEXTURE_2D_ARRAY,t1,T,$.width,$.height,J.depth,0,$.data,0,0);else O1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else n1?s1&&e.texSubImage3D(c.TEXTURE_2D_ARRAY,t1,0,0,0,$.width,$.height,J.depth,l1,C1,$.data):e.texImage3D(c.TEXTURE_2D_ARRAY,t1,T,$.width,$.height,J.depth,0,l1,C1,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{n1&&z1&&e.texStorage2D(c.TEXTURE_2D,o1,T,r1[0].width,r1[0].height);for(let t1=0,i1=r1.length;t1<i1;t1++)$=r1[t1],w.format!==J3?l1!==null?n1?s1&&e.compressedTexSubImage2D(c.TEXTURE_2D,t1,0,0,$.width,$.height,l1,$.data):e.compressedTexImage2D(c.TEXTURE_2D,t1,T,$.width,$.height,0,$.data):O1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):n1?s1&&e.texSubImage2D(c.TEXTURE_2D,t1,0,0,$.width,$.height,l1,C1,$.data):e.texImage2D(c.TEXTURE_2D,t1,T,$.width,$.height,0,l1,C1,$.data)}else if(w.isDataArrayTexture)if(n1){if(z1&&e.texStorage3D(c.TEXTURE_2D_ARRAY,o1,T,J.width,J.height,J.depth),s1)if(w.layerUpdates.size>0){let t1=dr(J.width,J.height,w.format,w.type);for(let i1 of w.layerUpdates){let h1=J.data.subarray(i1*t1/J.data.BYTES_PER_ELEMENT,(i1+1)*t1/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,i1,J.width,J.height,1,l1,C1,h1)}w.clearLayerUpdates()}else e.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,l1,C1,J.data)}else e.texImage3D(c.TEXTURE_2D_ARRAY,0,T,J.width,J.height,J.depth,0,l1,C1,J.data);else if(w.isData3DTexture)n1?(z1&&e.texStorage3D(c.TEXTURE_3D,o1,T,J.width,J.height,J.depth),s1&&e.texSubImage3D(c.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,l1,C1,J.data)):e.texImage3D(c.TEXTURE_3D,0,T,J.width,J.height,J.depth,0,l1,C1,J.data);else if(w.isFramebufferTexture){if(z1)if(n1)e.texStorage2D(c.TEXTURE_2D,o1,T,J.width,J.height);else{let t1=J.width,i1=J.height;for(let h1=0;h1<o1;h1++)e.texImage2D(c.TEXTURE_2D,h1,T,t1,i1,0,l1,C1,null),t1>>=1,i1>>=1}}else if(w.isHTMLTexture){if(typeof c.texElementSubImage2D=="function"){let t1=c.canvas;if(t1.getAttribute("content")!=="drawable"&&t1.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==t1){t1.appendChild(J),p.add(w),t1.onpaint=b1=>{let c0=b1.changedElements;for(let Y1 of p)c0.includes(Y1.image)&&(Y1.needsUpdate=!0)},t1.requestPaint();return}let i1;try{i1=t1.getElementImageDefaultSize(J)}catch(b1){if(b1.name!=="InvalidStateError")throw b1;t1.requestPaint();return}let h1=Math.ceil(i1.width),e1=Math.ceil(i1.height);if(h1===0||e1===0)return;(z1||S.__width!==h1||S.__height!==e1)&&(e.texImage2D(c.TEXTURE_2D,0,c.RGBA8,h1,e1,0,c.RGBA,c.UNSIGNED_BYTE,null),S.__width=h1,S.__height=e1),c.texElementSubImage2D(c.TEXTURE_2D,0,0,0,J,{width:h1,height:e1}),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)}}else if(r1.length>0){if(n1&&z1){let t1=F1(r1[0]);e.texStorage2D(c.TEXTURE_2D,o1,T,t1.width,t1.height)}for(let t1=0,i1=r1.length;t1<i1;t1++)$=r1[t1],n1?s1&&e.texSubImage2D(c.TEXTURE_2D,t1,0,0,l1,C1,$):e.texImage2D(c.TEXTURE_2D,t1,T,l1,C1,$);w.generateMipmaps=!1}else if(n1){if(z1){let t1=F1(J);e.texStorage2D(c.TEXTURE_2D,o1,T,t1.width,t1.height)}s1&&e.texSubImage2D(c.TEXTURE_2D,0,0,0,l1,C1,J)}else e.texImage2D(c.TEXTURE_2D,0,T,l1,C1,J);y(w)&&w.mipmapsAutoUpdate===!0&&M(a1),f1.__version=v1.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function X(S,w,I){if(w.image.length!==6)return;let a1=Z1(S,w),Q=w.source;e.bindTexture(c.TEXTURE_CUBE_MAP,S.__webglTexture,c.TEXTURE0+I);let v1=a.get(Q);if(Q.version!==v1.__version||a1===!0){e.activeTexture(c.TEXTURE0+I);let f1=l0.getPrimaries(l0.workingColorSpace),U=w.colorSpace===m5?null:l0.getPrimaries(w.colorSpace),J=w.colorSpace===m5||f1===U?c.NONE:c.BROWSER_DEFAULT_WEBGL;e.pixelStorei(c.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(c.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(c.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let l1=w.isCompressedTexture||w.image[0].isCompressedTexture,C1=w.image[0]&&w.image[0].isDataTexture,T=[];for(let e1=0;e1<6;e1++)!l1&&!C1?T[e1]=x(w.image[e1],!0,s.maxCubemapSize):T[e1]=C1?w.image[e1].image:w.image[e1],T[e1]=S1(w,T[e1]);let $=T[0],r1=i.convert(w.format,w.colorSpace),n1=i.convert(w.type),z1=b(w.internalFormat,r1,n1,w.normalized,w.colorSpace),s1=w.isVideoTexture!==!0,o1=v1.__version===void 0||a1===!0,t1=Q.dataReady,i1=C(w,$);X1(c.TEXTURE_CUBE_MAP,w);let h1;if(w.isDepthTexture){if(z1=f(w.format===V4,w.type),o1)if(s1)e.texStorage2D(c.TEXTURE_CUBE_MAP,1,z1,$.width,$.height);else for(let e1=0;e1<6;e1++)e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,z1,$.width,$.height,0,r1,n1,null)}else if(l1){s1&&o1&&e.texStorage2D(c.TEXTURE_CUBE_MAP,i1,z1,$.width,$.height);for(let e1=0;e1<6;e1++){h1=T[e1].mipmaps;for(let b1=0;b1<h1.length;b1++){let c0=h1[b1];w.format!==J3?r1!==null?s1?t1&&e.compressedTexSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,b1,0,0,c0.width,c0.height,r1,c0.data):e.compressedTexImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,b1,z1,c0.width,c0.height,0,c0.data):O1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):s1?t1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,b1,0,0,c0.width,c0.height,r1,n1,c0.data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,b1,z1,c0.width,c0.height,0,r1,n1,c0.data)}}}else{if(h1=w.mipmaps,s1&&o1){h1.length>0&&i1++;let e1=F1(T[0]);e.texStorage2D(c.TEXTURE_CUBE_MAP,i1,z1,e1.width,e1.height)}for(let e1=0;e1<6;e1++)if(C1){s1?t1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,0,0,T[e1].width,T[e1].height,r1,n1,T[e1].data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,z1,T[e1].width,T[e1].height,0,r1,n1,T[e1].data);for(let b1=0;b1<h1.length;b1++){let Y1=h1[b1].image[e1].image;s1?t1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,b1+1,0,0,Y1.width,Y1.height,r1,n1,Y1.data):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,b1+1,z1,Y1.width,Y1.height,0,r1,n1,Y1.data)}}else{s1?t1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,0,0,r1,n1,T[e1]):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,0,z1,r1,n1,T[e1]);for(let b1=0;b1<h1.length;b1++){let c0=h1[b1];s1?t1&&e.texSubImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,b1+1,0,0,r1,n1,c0.image[e1]):e.texImage2D(c.TEXTURE_CUBE_MAP_POSITIVE_X+e1,b1+1,z1,r1,n1,c0.image[e1])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(c.TEXTURE_CUBE_MAP),v1.__version=Q.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function $1(S,w,I,a1,Q,v1){let f1=i.convert(I.format,I.colorSpace),U=i.convert(I.type),J=b(I.internalFormat,f1,U,I.normalized,I.colorSpace),l1=a.get(w),C1=a.get(I);if(C1.__renderTarget=w,!l1.__hasExternalTextures){let T=Math.max(1,w.width>>v1),$=Math.max(1,w.height>>v1);Q===c.TEXTURE_3D||Q===c.TEXTURE_2D_ARRAY?e.texImage3D(Q,v1,J,T,$,w.depth,0,f1,U,null):e.texImage2D(Q,v1,J,T,$,0,f1,U,null)}e.bindFramebuffer(c.FRAMEBUFFER,S),c1(w)?l.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,a1,Q,C1.__webglTexture,0,x1(w)):(Q===c.TEXTURE_2D||Q>=c.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=c.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&c.framebufferTexture2D(c.FRAMEBUFFER,a1,Q,C1.__webglTexture,v1),e.bindFramebuffer(c.FRAMEBUFFER,null)}function G0(S,w,I){if(c.bindRenderbuffer(c.RENDERBUFFER,S),w.depthBuffer){let a1=w.depthTexture,Q=a1&&a1.isDepthTexture?a1.type:null,v1=f(w.stencilBuffer,Q),f1=w.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;c1(w)?l.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,x1(w),v1,w.width,w.height):I?c.renderbufferStorageMultisample(c.RENDERBUFFER,x1(w),v1,w.width,w.height):c.renderbufferStorage(c.RENDERBUFFER,v1,w.width,w.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,f1,c.RENDERBUFFER,S)}else{let a1=w.textures;for(let Q=0;Q<a1.length;Q++){let v1=a1[Q],f1=i.convert(v1.format,v1.colorSpace),U=i.convert(v1.type),J=b(v1.internalFormat,f1,U,v1.normalized,v1.colorSpace);c1(w)?l.renderbufferStorageMultisampleEXT(c.RENDERBUFFER,x1(w),J,w.width,w.height):I?c.renderbufferStorageMultisample(c.RENDERBUFFER,x1(w),J,w.width,w.height):c.renderbufferStorage(c.RENDERBUFFER,J,w.width,w.height)}}c.bindRenderbuffer(c.RENDERBUFFER,null)}function y0(S,w,I){let a1=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(c.FRAMEBUFFER,S),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=a.get(w.depthTexture);Q.__renderTarget=w;let v1=a1?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||v1.width!==w.width||v1.height!==w.height)&&(v1.width=w.width,v1.height=w.height,w.depthTexture.needsUpdate=!0),a1?p1(w.depthTexture,0):g1(w.depthTexture,0);let f1=Q.__webglTexture,U=x1(w),J=a1?c.TEXTURE_CUBE_MAP_POSITIVE_X+I:c.TEXTURE_2D,l1=w.depthTexture.format===V4?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;if(w.depthTexture.format===_4)c1(w)?l.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,l1,J,f1,0,U):c.framebufferTexture2D(c.FRAMEBUFFER,l1,J,f1,0);else if(w.depthTexture.format===V4)c1(w)?l.framebufferTexture2DMultisampleEXT(c.FRAMEBUFFER,l1,J,f1,0,U):c.framebufferTexture2D(c.FRAMEBUFFER,l1,J,f1,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function h0(S){let w=a.get(S),I=S.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==S.depthTexture){let a1=S.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),a1){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,a1.removeEventListener("dispose",Q)};a1.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=a1}if(S.depthTexture&&!w.__autoAllocateDepthBuffer)if(I)for(let a1=0;a1<6;a1++)y0(w.__webglFramebuffer[a1],S,a1);else S.texture.mipmaps.length>0?y0(w.__webglFramebuffer[0],S,0):y0(w.__webglFramebuffer,S,0);else if(I){w.__webglDepthbuffer=[];for(let a1=0;a1<6;a1++)if(e.bindFramebuffer(c.FRAMEBUFFER,w.__webglFramebuffer[a1]),w.__webglDepthbuffer[a1]===void 0)w.__webglDepthbuffer[a1]=c.createRenderbuffer(),G0(w.__webglDepthbuffer[a1],S,!1);else{let Q=S.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,v1=w.__webglDepthbuffer[a1];c.bindRenderbuffer(c.RENDERBUFFER,v1),c.framebufferRenderbuffer(c.FRAMEBUFFER,Q,c.RENDERBUFFER,v1)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(c.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(c.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=c.createRenderbuffer(),G0(w.__webglDepthbuffer,S,!1);else{let Q=S.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,v1=w.__webglDepthbuffer;c.bindRenderbuffer(c.RENDERBUFFER,v1),c.framebufferRenderbuffer(c.FRAMEBUFFER,Q,c.RENDERBUFFER,v1)}e.bindFramebuffer(c.FRAMEBUFFER,null)}function z0(S,w,I){let a1=a.get(S);w!==void 0&&$1(a1.__webglFramebuffer,S,S.texture,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,0),I!==void 0&&h0(S)}function B0(S){let w=S.texture,I=a.get(S),a1=a.get(w);S.addEventListener("dispose",k),H(S);let Q=S.textures,v1=S.isWebGLCubeRenderTarget===!0,f1=Q.length>1;if(f1||(a1.__webglTexture===void 0&&(a1.__webglTexture=c.createTexture()),a1.__version=w.version,r.memory.textures++),v1){I.__webglFramebuffer=[];for(let U=0;U<6;U++)if(w.mipmaps.length>0){I.__webglFramebuffer[U]=[];for(let J=0;J<w.mipmaps.length;J++)I.__webglFramebuffer[U][J]=c.createFramebuffer()}else I.__webglFramebuffer[U]=c.createFramebuffer()}else{if(w.mipmaps.length>0){I.__webglFramebuffer=[];for(let U=0;U<w.mipmaps.length;U++)I.__webglFramebuffer[U]=c.createFramebuffer()}else I.__webglFramebuffer=c.createFramebuffer();if(f1)for(let U=0,J=Q.length;U<J;U++){let l1=a.get(Q[U]);l1.__webglTexture===void 0&&(l1.__webglTexture=c.createTexture(),r.memory.textures++)}if(S.samples>0&&c1(S)===!1){I.__webglMultisampledFramebuffer=c.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(c.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let U=0;U<Q.length;U++){let J=Q[U];I.__webglColorRenderbuffer[U]=c.createRenderbuffer(),c.bindRenderbuffer(c.RENDERBUFFER,I.__webglColorRenderbuffer[U]);let l1=i.convert(J.format,J.colorSpace),C1=i.convert(J.type),T=b(J.internalFormat,l1,C1,J.normalized,J.colorSpace,S.isXRRenderTarget===!0),$=x1(S);c.renderbufferStorageMultisample(c.RENDERBUFFER,$,T,S.width,S.height),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+U,c.RENDERBUFFER,I.__webglColorRenderbuffer[U])}c.bindRenderbuffer(c.RENDERBUFFER,null),S.depthBuffer&&(I.__webglDepthRenderbuffer=c.createRenderbuffer(),G0(I.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(c.FRAMEBUFFER,null)}}if(v1){e.bindTexture(c.TEXTURE_CUBE_MAP,a1.__webglTexture),X1(c.TEXTURE_CUBE_MAP,w);for(let U=0;U<6;U++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)$1(I.__webglFramebuffer[U][J],S,w,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+U,J);else $1(I.__webglFramebuffer[U],S,w,c.COLOR_ATTACHMENT0,c.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);y(w)?M(c.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&c.texParameteri(c.TEXTURE_CUBE_MAP,c.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(f1){for(let U=0,J=Q.length;U<J;U++){let l1=Q[U],C1=a.get(l1),T=c.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(T=S.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),e.bindTexture(T,C1.__webglTexture),X1(T,l1),$1(I.__webglFramebuffer,S,l1,c.COLOR_ATTACHMENT0+U,T,0),y(l1)&&M(T)}e.unbindTexture()}else{let U=c.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(U=S.isWebGL3DRenderTarget?c.TEXTURE_3D:c.TEXTURE_2D_ARRAY),e.bindTexture(U,a1.__webglTexture),X1(U,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)$1(I.__webglFramebuffer[J],S,w,c.COLOR_ATTACHMENT0,U,J);else $1(I.__webglFramebuffer,S,w,c.COLOR_ATTACHMENT0,U,0);y(w)?M(U):w.mipmaps.length>0&&c.texParameteri(U,c.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&h0(S)}function P(S){let w=S.textures;for(let I=0,a1=w.length;I<a1;I++){let Q=w[I];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let v1=A(S),f1=a.get(Q).__webglTexture;e.bindTexture(v1,f1),M(v1),e.unbindTexture()}}}let d1=[];function m1(S){if(S.samples>0){if(c1(S)===!1){let w=S.textures,I=S.width,a1=S.height,Q=c.COLOR_BUFFER_BIT,v1=S.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT,f1=a.get(S),U=w.length>1;if(U)for(let l1=0;l1<w.length;l1++)e.bindFramebuffer(c.FRAMEBUFFER,f1.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+l1,c.RENDERBUFFER,null),e.bindFramebuffer(c.FRAMEBUFFER,f1.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+l1,c.TEXTURE_2D,null,0);e.bindFramebuffer(c.READ_FRAMEBUFFER,f1.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(c.DRAW_FRAMEBUFFER,f1.__webglFramebuffer[0]):e.bindFramebuffer(c.DRAW_FRAMEBUFFER,f1.__webglFramebuffer);for(let l1=0;l1<w.length;l1++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Q|=c.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Q|=c.STENCIL_BUFFER_BIT)),U){c.framebufferRenderbuffer(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.RENDERBUFFER,f1.__webglColorRenderbuffer[l1]);let C1=a.get(w[l1]).__webglTexture;c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,C1,0)}c.blitFramebuffer(0,0,I,a1,0,0,I,a1,Q,c.NEAREST),n===!0&&(d1.length=0,d1.push(c.COLOR_ATTACHMENT0+l1),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&d1.push(v1),c.invalidateFramebuffer(c.READ_FRAMEBUFFER,d1))}if(e.bindFramebuffer(c.READ_FRAMEBUFFER,null),e.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),U)for(let l1=0;l1<w.length;l1++){e.bindFramebuffer(c.FRAMEBUFFER,f1.__webglMultisampledFramebuffer),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0+l1,c.RENDERBUFFER,f1.__webglColorRenderbuffer[l1]);let C1=a.get(w[l1]).__webglTexture;e.bindFramebuffer(c.FRAMEBUFFER,f1.__webglFramebuffer),c.framebufferTexture2D(c.DRAW_FRAMEBUFFER,c.COLOR_ATTACHMENT0+l1,c.TEXTURE_2D,C1,0)}e.bindFramebuffer(c.DRAW_FRAMEBUFFER,f1.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&n){let w=S.stencilBuffer?c.DEPTH_STENCIL_ATTACHMENT:c.DEPTH_ATTACHMENT;c.invalidateFramebuffer(c.DRAW_FRAMEBUFFER,[w])}}}function x1(S){return Math.min(s.maxSamples,S.samples)}function c1(S){let w=a.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function N1(S){let w=r.render.frame;h.get(S)!==w&&(h.set(S,w),S.update())}function S1(S,w){let I=S.colorSpace,a1=S.format,Q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||I!==s3&&I!==m5&&(l0.getTransfer(I)===w0?(a1!==J3||Q!==x3)&&O1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):G1("WebGLTextures: Unsupported texture color space:",I)),w}function F1(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(o.width=S.naturalWidth||S.width,o.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(o.width=S.displayWidth,o.height=S.displayHeight):(o.width=S.width,o.height=S.height),o}this.allocateTextureUnit=q1,this.resetTextureUnits=E,this.getTextureUnits=u1,this.setTextureUnits=M1,this.setTexture2D=g1,this.setTexture2DArray=w1,this.setTexture3D=_1,this.setTextureCube=p1,this.rebindTextures=z0,this.setupRenderTarget=B0,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=m1,this.setupDepthRenderbuffer=h0,this.setupFrameBufferTexture=$1,this.useMultisampledRTT=c1,this.dispose=O}function yb(c,t){function e(a,s=m5){let i,r=l0.getTransfer(s);if(a===x3)return c.UNSIGNED_BYTE;if(a===va)return c.UNSIGNED_SHORT_4_4_4_4;if(a===fa)return c.UNSIGNED_SHORT_5_5_5_1;if(a===Ji)return c.UNSIGNED_INT_5_9_9_9_REV;if(a===$i)return c.UNSIGNED_INT_10F_11F_11F_REV;if(a===Yi)return c.BYTE;if(a===Ki)return c.SHORT;if(a===t8)return c.UNSIGNED_SHORT;if(a===ga)return c.INT;if(a===m4)return c.UNSIGNED_INT;if(a===n3)return c.FLOAT;if(a===p4)return c.HALF_FLOAT;if(a===Qi)return c.ALPHA;if(a===tr)return c.RGB;if(a===J3)return c.RGBA;if(a===_4)return c.DEPTH_COMPONENT;if(a===V4)return c.DEPTH_STENCIL;if(a===za)return c.RED;if(a===xa)return c.RED_INTEGER;if(a===U5)return c.RG;if(a===Ma)return c.RG_INTEGER;if(a===ba)return c.RGBA_INTEGER;if(a===G9||a===q9||a===W9||a===X9)if(r===w0)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(a===G9)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===q9)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===W9)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===X9)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(a===G9)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===q9)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===W9)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===X9)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===wa||a===Ca||a===ya||a===Aa)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(a===wa)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Ca)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===ya)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Aa)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===_a||a===Sa||a===La||a===Ha||a===Ea||a===j9||a===Ta)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(a===_a||a===Sa)return r===w0?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(a===La)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(a===Ha)return i.COMPRESSED_R11_EAC;if(a===Ea)return i.COMPRESSED_SIGNED_R11_EAC;if(a===j9)return i.COMPRESSED_RG11_EAC;if(a===Ta)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===Va||a===ka||a===Fa||a===Ra||a===Da||a===Pa||a===Za||a===Ba||a===Ia||a===Na||a===Oa||a===Ua||a===Ga||a===qa)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(a===Va)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===ka)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Fa)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Ra)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Da)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Pa)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Za)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Ba)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Ia)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Na)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Oa)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ua)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Ga)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===qa)return r===w0?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Wa||a===Xa||a===ja)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(a===Wa)return r===w0?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Xa)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===ja)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Ya||a===Ka||a===Y9||a===Ja)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(a===Ya)return i.COMPRESSED_RED_RGTC1_EXT;if(a===Ka)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Y9)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Ja)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===k6?c.UNSIGNED_INT_24_8:c[a]!==void 0?c[a]:null}return{convert:e}}var Ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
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

}`,yr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let a=new S9(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,a=new v3({vertexShader:Ab,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new o2(new L6(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ar=class extends S4{constructor(t,e){super();let a=this,s=null,i=1,r=null,l="local-floor",n=1,o=null,h=null,p=null,u=null,m=null,d=null,z=typeof XRWebGLBinding<"u",g=new yr,v={},x=e.getContextAttributes(),y=null,M=null,A=[],b=[],f=new V1,C=null,H=null,L=new f2;L.viewport=new f0;let F=new f2;F.viewport=new f0;let k=[L,F],V=new pa,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let g1=A[Y];return g1===void 0&&(g1=new D7,A[Y]=g1),g1.getTargetRaySpace()},this.getControllerGrip=function(Y){let g1=A[Y];return g1===void 0&&(g1=new D7,A[Y]=g1),g1.getGripSpace()},this.getHand=function(Y){let g1=A[Y];return g1===void 0&&(g1=new D7,A[Y]=g1),g1.getHandSpace()};function W(Y){let g1=b.indexOf(Y.inputSource);if(g1===-1)return;let w1=A[g1];w1!==void 0&&(w1.update(Y.inputSource,Y.frame,o||r),w1.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<A.length;Y++){let g1=b[Y];g1!==null&&(b[Y]=null,A[Y].disconnect(g1))}D=null,O=null,g.reset();for(let Y in v)delete v[Y];if(t.setRenderTarget(y),m=null,u=null,p=null,s=null,M=null,q1.stop(),a.isPresenting=!1,t.setPixelRatio(C),t.setSize(f.width,f.height,!1),H!==null){let Y=H.camera;Y.fov=H.fov,Y.zoom=H.zoom,Y.updateProjectionMatrix(),H=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){i=Y,a.isPresenting===!0&&O1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,a.isPresenting===!0&&O1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||r},this.setReferenceSpace=function(Y){o=Y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p===null&&z&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(f),z&&"createProjectionLayer"in XRWebGLBinding.prototype){let w1=null,_1=null,p1=null;x.depth&&(p1=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,w1=x.stencil?V4:_4,_1=x.stencil?k6:m4);let k1={colorFormat:e.RGBA8,depthFormat:p1,scaleFactor:i};p=this.getBinding(),u=p.createProjectionLayer(k1),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new c3(u.textureWidth,u.textureHeight,{format:J3,type:x3,depthTexture:new i5(u.textureWidth,u.textureHeight,_1,void 0,void 0,void 0,void 0,void 0,void 0,w1),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let w1={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(s,e,w1),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new c3(m.framebufferWidth,m.framebufferHeight,{format:J3,type:x3,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(n),o=null,r=await s.requestReferenceSpace(l),q1.setContext(s),q1.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let g1=0;g1<Y.removed.length;g1++){let w1=Y.removed[g1],_1=b.indexOf(w1);_1>=0&&(b[_1]=null,A[_1].disconnect(w1))}for(let g1=0;g1<Y.added.length;g1++){let w1=Y.added[g1],_1=b.indexOf(w1);if(_1===-1){for(let k1=0;k1<A.length;k1++)if(k1>=b.length){b.push(w1),_1=k1;break}else if(b[k1]===null){b[k1]=w1,_1=k1;break}if(_1===-1)break}let p1=A[_1];p1&&p1.connect(w1)}}function G(Y,g1){g1===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(g1.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let g1=Y.near,w1=Y.far;g.texture!==null&&(g.depthNear>0&&(g1=g.depthNear),g.depthFar>0&&(w1=g.depthFar)),V.near=F.near=L.near=g1,V.far=F.far=L.far=w1,(D!==V.near||O!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,O=V.far),V.layers.mask=Y.layers.mask|6,L.layers.mask=V.layers.mask&-5,F.layers.mask=V.layers.mask&-3;let _1=Y.parent,p1=V.cameras;G(V,_1);for(let k1=0;k1<p1.length;k1++)G(p1[k1],_1);V.projectionMatrix.copy(L.projectionMatrix),V.projectionMatrixInverse.copy(L.projectionMatrixInverse),H===null&&Y.isPerspectiveCamera&&(H={camera:Y,fov:Y.fov,zoom:Y.zoom}),E(Y,V,_1)};function E(Y,g1,w1){w1===null?Y.matrix.copy(g1.matrixWorld):(Y.matrix.copy(w1.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(g1.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(g1.projectionMatrix),Y.projectionMatrixInverse.copy(g1.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=A6*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&m===null))return n},this.setFoveation=function(Y){n=Y,u!==null&&(u.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(Y){return v[Y]};let u1=null;function M1(Y,g1){if(h=g1.getViewerPose(o||r),d=g1,h!==null){let w1=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let _1=!1;w1.length!==V.cameras.length&&(V.cameras.length=0,_1=!0);for(let T1=0;T1<w1.length;T1++){let X1=w1[T1],Z1=null;if(m!==null)Z1=m.getViewport(X1);else{let d0=p.getViewSubImage(u,X1);Z1=d0.viewport,T1===0&&(t.setRenderTargetTextures(M,d0.colorTexture,d0.depthStencilTexture),t.setRenderTarget(M))}let B1=k[T1];B1===void 0&&(B1=new f2,B1.layers.enable(T1),B1.viewport=new f0,k[T1]=B1),B1.matrix.fromArray(X1.transform.matrix),B1.matrix.decompose(B1.position,B1.quaternion,B1.scale),B1.projectionMatrix.fromArray(X1.projectionMatrix),B1.projectionMatrixInverse.copy(B1.projectionMatrix).invert(),B1.viewport.set(Z1.x,Z1.y,Z1.width,Z1.height),T1===0&&(V.matrix.copy(B1.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),_1===!0&&V.cameras.push(B1)}let p1=s.enabledFeatures;if(p1&&p1.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&z){p=a.getBinding();let T1=p.getDepthInformation(w1[0]);T1&&T1.isValid&&T1.texture&&g.init(T1,s.renderState)}if(p1&&p1.includes("camera-access")&&z){t.state.unbindTexture(),p=a.getBinding();for(let T1=0;T1<w1.length;T1++){let X1=w1[T1].camera;if(X1){let Z1=v[X1];Z1||(Z1=new S9,v[X1]=Z1);let B1=p.getCameraImage(X1);Z1.sourceTexture=B1}}}}for(let w1=0;w1<A.length;w1++){let _1=b[w1],p1=A[w1];_1!==null&&p1!==void 0&&p1.update(_1,g1,o||r)}u1&&u1(Y,g1),g1.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:g1}),d=null}let q1=new Mm;q1.setAnimationLoop(M1),this.setAnimationLoop=function(Y){u1=Y},this.dispose=function(){}}},Sb=new J1,Em=new K1;Em.set(-1,0,0,0,1,0,0,0,1);function Lb(c,t){function e(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function a(g,v){v.color.getRGB(g.fogColor.value,ur(c)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,x,y,M){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?i(g,v):v.isMeshLambertMaterial?(i(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(i(g,v),p(g,v)):v.isMeshPhongMaterial?(i(g,v),h(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(i(g,v),u(g,v),v.isMeshPhysicalMaterial&&m(g,v,M)):v.isMeshMatcapMaterial?(i(g,v),d(g,v)):v.isMeshDepthMaterial?i(g,v):v.isMeshDistanceMaterial?(i(g,v),z(g,v)):v.isMeshNormalMaterial?i(g,v):v.isLineBasicMaterial?(r(g,v),v.isLineDashedMaterial&&l(g,v)):v.isPointsMaterial?n(g,v,x,y):v.isSpriteMaterial?o(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function i(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,e(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===l3&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,e(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===l3&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,e(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,e(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let x=t.get(v),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Em),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,g.aoMapTransform))}function r(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform))}function l(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function n(g,v,x,y){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*x,g.scale.value=y*.5,v.map&&(g.map.value=v.map,e(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function p(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function u(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function m(g,v,x){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===l3&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,v){v.matcap&&(g.matcap.value=v.matcap)}function z(g,v){let x=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function Hb(c,t,e,a){let s={},i={};function r(x,y){let M=y.program;a.uniformBlockBinding(x,M,s[x.id])}function l(x,y){let M=s[x.id];M===void 0&&(d(x),M=n(x),s[x.id]=M,x.addEventListener("dispose",g));let A=y.program;a.updateUBOMapping(x,A);let b=t.render.frame;i[x.id]!==b&&(o(x),i[x.id]=b)}function n(x){let y=c.createBuffer(),M=x.__size,A=x.usage;return c.bindBuffer(c.UNIFORM_BUFFER,y),c.bufferData(c.UNIFORM_BUFFER,M,A),c.bindBuffer(c.UNIFORM_BUFFER,null),y}function o(x){let y=s[x.id],M=x.uniforms,A=x.__cache;c.bindBuffer(c.UNIFORM_BUFFER,y);for(let b=0,f=M.length;b<f;b++){let C=M[b];if(Array.isArray(C))for(let H=0,L=C.length;H<L;H++)h(C[H],b,H,A);else h(C,b,0,A)}c.bindBuffer(c.UNIFORM_BUFFER,null)}function h(x,y,M,A){if(u(x,y,M,A)===!0){let b=x.__offset,f=x.value;if(Array.isArray(f)){let C=0;for(let H=0;H<f.length;H++){let L=f[H],F=z(L,!0);p(L,x.__data,C),C+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,x.__data,0);c.bufferSubData(c.UNIFORM_BUFFER,b,x.__data)}}function p(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function u(x,y,M,A){let b=x.value,f=y+"_"+M;if(Array.isArray(b)){A[f]===void 0&&(A[f]=[]);let C=A[f],H=!1;for(let L=0;L<b.length;L++)m(b[L],C,L)===!0&&(H=!0);return H}return m(b,A,f)}function m(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{let A=y[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function d(x){let y=x.uniforms,M=0,A=16;for(let f=0,C=y.length;f<C;f++){let H=Array.isArray(y[f])?y[f]:[y[f]];for(let L=0,F=H.length;L<F;L++){let k=H[L],V=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(y[f])||Array.isArray(k.value),O=M;for(let B=0,K=V.length;B<K;B++){let G=V[B],E=z(G,D),u1=M%A,M1=u1%E.boundary,q1=u1+M1;M+=M1,q1!==0&&A-q1<E.storage&&(M+=A-q1),B===0&&(O=M),M+=E.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((M-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}let b=M%A;return b>0&&(M+=A-b),x.__size=M,x.__cache={},this}function z(x,y){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?O1("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):O1("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let y=x.target;y.removeEventListener("dispose",g),c.deleteBuffer(s[y.id]),delete s[y.id],delete i[y.id]}function v(){for(let x in s)c.deleteBuffer(s[x]);s={},i={}}return{bind:r,update:l,dispose:v}}var Eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),F4=null;function Tb(){return F4===null&&(F4=new O7(Eb,16,16,U5,p4),F4.name="DFG_LUT",F4.minFilter=x2,F4.magFilter=x2,F4.wrapS=q3,F4.wrapT=q3,F4.generateMipmaps=!1,F4.needsUpdate=!0),F4}var rs=class{constructor(t={}){let{canvas:e=Gu(),context:a=null,depth:s=!0,stencil:i=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:m=x3}=t;this.isWebGLRenderer=!0;let d;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=a.getContextAttributes().alpha}else d=r;let z=m,g=new Set([ba,Ma,xa]),v=new Set([x3,m4,t8,k6,va,fa]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,f=[],C=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=E4,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,k=null,V=null,D=null,O=null;this._outputColorSpace=s2;let W=0,B=0,K=null,G=-1,E=null,u1=new f0,M1=new f0,q1=null,Y=new W1(0),g1=0,w1=e.width,_1=e.height,p1=1,k1=null,p0=null,T1=new f0(0,0,w1,_1),X1=new f0(0,0,w1,_1),Z1=!1,B1=new I5,d0=new Xe,s0=!1,X=!1,$1=new J1,G0=new Z,y0=new f0,h0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z0=!1;function B0(){return K===null?p1:1}let P=a;function d1(_,R){return e.getContext(_,R)}let m1,x1,c1,N1,S1,F1,S,w,I,a1,Q,v1,f1,U,J,l1,C1,T,$,r1,n1,z1,s1;try{let _={alpha:!0,depth:s,stencil:i,antialias:l,premultipliedAlpha:n,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",i1,!1),e.addEventListener("webglcontextrestored",h1,!1),e.addEventListener("webglcontextcreationerror",e1,!1),P===null){let R="webgl2";if(P=d1(R,_),P===null)throw d1(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}o1()}catch(_){throw e.removeEventListener("webglcontextlost",i1,!1),e.removeEventListener("webglcontextrestored",h1,!1),e.removeEventListener("webglcontextcreationerror",e1,!1),G1("WebGLRenderer: "+_.message),_}function o1(){m1=new Ox(P),m1.init(),n1=new yb(P,m1),x1=new Tx(P,m1,t,n1),c1=new wb(P,m1),x1.reversedDepthBuffer&&u&&c1.buffers.depth.setReversed(!0),V=P.createFramebuffer(),D=P.createFramebuffer(),O=P.createFramebuffer(),N1=new qx(P),S1=new nb,F1=new Cb(P,m1,c1,S1,x1,n1,N1),S=new Nx(L),w=new Uv(P),z1=new Hx(P,w),I=new Ux(P,w,N1,z1),a1=new Xx(P,I,w,z1,N1),T=new Wx(P,x1,F1),J=new Vx(S1),Q=new lb(L,S,m1,x1,z1,J),v1=new Lb(L,S1),f1=new hb,U=new vb(m1),C1=new Lx(L,S,c1,a1,d,n),l1=new bb(L,a1,x1),s1=new Hb(P,N1,x1,c1),$=new Ex(P,m1,N1),r1=new Gx(P,m1,N1),N1.programs=Q.programs,L.capabilities=x1,L.extensions=m1,L.properties=S1,L.renderLists=f1,L.shadowMap=l1,L.state=c1,L.info=N1}z!==x3&&(H=new Yx(z,e.width,e.height,l,s,i));let t1=new Ar(L,P);this.xr=t1,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=m1.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=m1.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return p1},this.setPixelRatio=function(_){_===void 0||_===p1||(p1=_,this.setSize(w1,_1,!1))},this.getSize=function(_){return _.set(w1,_1)},this.setSize=function(_,R,j=!0){if(t1.isPresenting){O1("WebGLRenderer: Can't change size while VR device is presenting.");return}w1=_,_1=R,e.width=Math.floor(_*p1),e.height=Math.floor(R*p1),j===!0&&(e.style.width=_+"px",e.style.height=R+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,_,R)},this.getDrawingBufferSize=function(_){return _.set(w1*p1,_1*p1).floor()},this.setDrawingBufferSize=function(_,R,j){w1=_,_1=R,p1=j,e.width=Math.floor(_*j),e.height=Math.floor(R*j),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,_,R)},this.setEffects=function(_){if(z===x3){G1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let R=0;R<_.length;R++)if(_[R].isOutputPass===!0){O1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(u1)},this.getViewport=function(_){return _.copy(T1)},this.setViewport=function(_,R,j,N){_.isVector4?T1.set(_.x,_.y,_.z,_.w):T1.set(_,R,j,N),c1.viewport(u1.copy(T1).multiplyScalar(B0()).round())},this.getScissor=function(_){return _.copy(X1)},this.setScissor=function(_,R,j,N){_.isVector4?X1.set(_.x,_.y,_.z,_.w):X1.set(_,R,j,N),c1.scissor(M1.copy(X1).multiplyScalar(B0()).round())},this.getScissorTest=function(){return Z1},this.setScissorTest=function(_){c1.setScissorTest(Z1=_)},this.setOpaqueSort=function(_){k1=_},this.setTransparentSort=function(_){p0=_},this.getClearColor=function(_){return _.copy(C1.getClearColor())},this.setClearColor=function(){C1.setClearColor(...arguments)},this.getClearAlpha=function(){return C1.getClearAlpha()},this.setClearAlpha=function(){C1.setClearAlpha(...arguments)},this.clear=function(_=!0,R=!0,j=!0){let N=0;if(_){let q=!1;if(K!==null){let y1=K.texture.format;q=g.has(y1)}if(q){let y1=K.texture.type,D1=v.has(y1),A1=C1.getClearColor(),H1=C1.getClearAlpha(),U1=A1.r,j1=A1.g,m0=A1.b;D1?(x[0]=U1,x[1]=j1,x[2]=m0,x[3]=H1,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=U1,y[1]=j1,y[2]=m0,y[3]=H1,P.clearBufferiv(P.COLOR,0,y))}else N|=P.COLOR_BUFFER_BIT}R&&(N|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(N|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&P.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),k=_},this.dispose=function(){e.removeEventListener("webglcontextlost",i1,!1),e.removeEventListener("webglcontextrestored",h1,!1),e.removeEventListener("webglcontextcreationerror",e1,!1),H!==null&&H.dispose(),C1.dispose(),f1.dispose(),U.dispose(),F1.dispose(),S1.dispose(),S.dispose(),a1.dispose(),I.dispose(),z1.dispose(),s1.dispose(),Q.dispose(),t1.dispose(),t1.removeEventListener("sessionstart",E0),t1.removeEventListener("sessionend",M0),u2.stop()};function i1(_){_.preventDefault(),d9("WebGLRenderer: Context Lost."),F=!0}function h1(){d9("WebGLRenderer: Context Restored."),F=!1;let _=N1.autoReset,R=l1.enabled,j=l1.autoUpdate,N=l1.needsUpdate,q=l1.type;o1(),N1.autoReset=_,l1.enabled=R,l1.autoUpdate=j,l1.needsUpdate=N,l1.type=q}function e1(_){G1("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function b1(_){let R=_.target;R.removeEventListener("dispose",b1),c0(R)}function c0(_){Y1(_),S1.remove(_)}function Y1(_){let R=S1.get(_).programs;R!==void 0&&(R.forEach(function(j){Q.releaseProgram(j)}),(_.isShaderMaterial||_.isNodeMaterial)&&Q.releaseShaderCache(_))}this.renderBufferDirect=function(_,R,j,N,q,y1){R===null&&(R=h0);let D1=q.isMesh&&q.matrixWorld.determinantAffine()<0,A1=P3(_,R,j,N,q);c1.setMaterial(N,D1);let H1=j.index,U1=1;if(N.wireframe===!0){if(H1=I.getWireframeAttribute(j),H1===void 0)return;U1=2}let j1=j.drawRange,m0=j.attributes.position,I1=j1.start*U1,o0=(j1.start+j1.count)*U1;y1!==null&&(I1=Math.max(I1,y1.start*U1),o0=Math.min(o0,(y1.start+y1.count)*U1)),H1!==null?(I1=Math.max(I1,0),o0=Math.min(o0,H1.count)):m0!=null&&(I1=Math.max(I1,0),o0=Math.min(o0,m0.count));let J0=o0-I1;if(J0<0||J0===1/0)return;z1.setup(q,N,A1,j,H1);let D0,V0=$;if(H1!==null&&(D0=w.get(H1),V0=r1,V0.setIndex(D0)),q.isMesh)N.wireframe===!0?(c1.setLineWidth(N.wireframeLinewidth*B0()),V0.setMode(P.LINES)):V0.setMode(P.TRIANGLES);else if(q.isLine){let F2=N.linewidth;F2===void 0&&(F2=1),c1.setLineWidth(F2*B0()),q.isLineSegments?V0.setMode(P.LINES):q.isLineLoop?V0.setMode(P.LINE_LOOP):V0.setMode(P.LINE_STRIP)}else q.isPoints?V0.setMode(P.POINTS):q.isSprite&&V0.setMode(P.TRIANGLES);if(q.isBatchedMesh)if(m1.get("WEBGL_multi_draw"))V0.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let F2=q._multiDrawStarts,P1=q._multiDrawCounts,X2=q._multiDrawCount,x0=H1?w.get(H1).bytesPerElement:1,J5=S1.get(N).currentProgram.getUniforms();for(let R2=0;R2<X2;R2++)J5.setValue(P,"_gl_DrawID",R2),V0.render(F2[R2]/x0,P1[R2])}else if(q.isInstancedMesh)V0.renderInstances(I1,J0,q.count);else if(j.isInstancedBufferGeometry){let F2=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,P1=Math.min(j.instanceCount,F2);V0.renderInstances(I1,J0,P1)}else V0.render(I1,J0)};function N0(_,R,j,N){k!==null&&_.isNodeMaterial&&k.setObject(N,_),s0===!0&&J.setState(_,j,!1),_.transparent===!0&&_.side===z3&&_.forceSinglePass===!1?(_.side=l3,_.needsUpdate=!0,w3(_,R,N),_.side=K3,_.needsUpdate=!0,w3(_,R,N),_.side=z3):w3(_,R,N)}this.compile=function(_,R,j=null){j===null&&(j=_),k!==null&&k.renderStart(_,R,j),b=U.get(j),b.init(R),C.push(b),j.traverseVisible(function(q){q.isLight&&q.layers.test(R.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),_!==j&&_.traverseVisible(function(q){q.isLight&&q.layers.test(R.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),X=this.localClippingEnabled,s0=J.init(this.clippingPlanes,X),s0===!0&&J.setGlobalState(this.clippingPlanes,R),k!==null&&l1.render(b.state.shadowsArray,j,R);let N=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let y1=q.material;if(y1)if(Array.isArray(y1))for(let D1=0;D1<y1.length;D1++){let A1=y1[D1];N0(A1,j,R,q),N.add(A1)}else N0(y1,j,R,q),N.add(y1)}),b=C.pop(),k!==null&&k.renderEnd(),N},this.compileAsync=function(_,R,j=null){let N=this.compile(_,R,j);return new Promise(q=>{function y1(){if(N.forEach(function(D1){let H1=S1.get(D1).currentProgram;(H1===void 0||H1.isReady())&&N.delete(D1)}),N.size===0){q(_);return}setTimeout(y1,10)}m1.get("KHR_parallel_shader_compile")!==null?y1():setTimeout(y1,10)})};let c2=null;function O0(_){c2&&c2(_)}function E0(){u2.stop()}function M0(){u2.start()}let u2=new Mm;u2.setAnimationLoop(O0),typeof self<"u"&&u2.setContext(self),this.setAnimationLoop=function(_){c2=_,t1.setAnimationLoop(_),_===null?u2.stop():u2.start()},t1.addEventListener("sessionstart",E0),t1.addEventListener("sessionend",M0),this.render=function(_,R){if(R!==void 0&&R.isCamera!==!0){G1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(_,R);let j=t1.enabled===!0&&t1.isPresenting===!0,N=H!==null&&(K===null||j)&&H.begin(L,K);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),t1.enabled===!0&&t1.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(t1.cameraAutoUpdate===!0&&t1.updateCamera(R),R=t1.getCamera()),_.isScene===!0&&_.onBeforeRender(L,_,R,K),b=U.get(_,C.length),b.init(R),b.state.textureUnits=F1.getTextureUnits(),C.push(b),$1.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?d0.setFromArrayCamera(R):B1.setFromProjectionMatrix($1,W3,R.reversedDepth),X=this.localClippingEnabled,s0=J.init(this.clippingPlanes,X),A=f1.get(_,f.length),A.init(),f.push(A),this.info.render.frame++,t1.enabled===!0&&t1.isPresenting===!0){let D1=L.xr.getDepthSensingMesh();D1!==null&&T0(D1,R,-1/0,L.sortObjects)}T0(_,R,0,L.sortObjects),A.finish(),k!==null&&k.updateLights(b.state.lightsArray),L.sortObjects===!0&&A.sort(k1,p0),z0=t1.enabled===!1||t1.isPresenting===!1||t1.hasDepthSensing()===!1,z0&&C1.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),s0===!0&&J.beginShadows();let q=b.state.shadowsArray;if(l1.render(q,_,R),s0===!0&&J.endShadows(),(N&&H.hasRenderPass())===!1){let D1=A.opaque,A1=A.transmissive;if(b.setupLights(),R.isArrayCamera){let H1=R.cameras;if(A1.length>0)for(let U1=0,j1=H1.length;U1<j1;U1++){let m0=H1[U1];b3(D1,A1,_,m0)}z0&&C1.render(_);for(let U1=0,j1=H1.length;U1<j1;U1++){let m0=H1[U1];k2(A,_,m0,m0.viewport)}}else A1.length>0&&b3(D1,A1,_,R),z0&&C1.render(_),k2(A,_,R)}K!==null&&B===0&&(F1.updateMultisampleRenderTarget(K),F1.updateRenderTargetMipmap(K)),N&&H.end(L),_.isScene===!0&&_.onAfterRender(L,_,R),z1.resetDefaultState(),G=-1,E=null,C.pop(),C.length>0?(b=C[C.length-1],F1.setTextureUnits(b.state.textureUnits),s0===!0&&J.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,k!==null&&k.renderEnd()};function T0(_,R,j,N){if(_.visible===!1)return;if(_.layers.test(R.layers)){if(_.isGroup)j=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(R);else if(_.isLight)b.pushLight(_),_.castShadow&&b.pushShadow(_);else if(_.isSprite){let D1=R.isArrayCamera?d0:B1;if(!_.frustumCulled||_.intersectsFrustum(D1)){N&&y0.setFromMatrixPosition(_.matrixWorld).applyMatrix4($1);let A1=a1.update(_),H1=_.material;H1.visible&&A.push(_,A1,H1,j,y0.z,null,R)}}else if(_.isMesh||_.isLine||_.isPoints){let D1=R.isArrayCamera?d0:B1;if(!_.frustumCulled||_.intersectsFrustum(D1)){let A1=a1.update(_),H1=_.material;if(N&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),y0.copy(_.boundingSphere.center)):(A1.boundingSphere===null&&A1.computeBoundingSphere(),y0.copy(A1.boundingSphere.center)),y0.applyMatrix4(_.matrixWorld).applyMatrix4($1)),Array.isArray(H1)){let U1=A1.groups;for(let j1=0,m0=U1.length;j1<m0;j1++){let I1=U1[j1],o0=H1[I1.materialIndex];o0&&o0.visible&&A.push(_,A1,o0,j,y0.z,I1,R)}}else H1.visible&&A.push(_,A1,H1,j,y0.z,null,R)}}}let y1=_.children;for(let D1=0,A1=y1.length;D1<A1;D1++)T0(y1[D1],R,j,N)}function k2(_,R,j,N){let{opaque:q,transmissive:y1,transparent:D1}=_;b.setupLightsView(j),s0===!0&&J.setGlobalState(L.clippingPlanes,j),N&&c1.viewport(u1.copy(N)),q.length>0&&Y0(q,R,j),y1.length>0&&Y0(y1,R,j),D1.length>0&&Y0(D1,R,j),c1.buffers.depth.setTest(!0),c1.buffers.depth.setMask(!0),c1.buffers.color.setMask(!0),c1.setPolygonOffset(!1)}function b3(_,R,j,N){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[N.id]===void 0){let I1=m1.has("EXT_color_buffer_half_float")||m1.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[N.id]=new c3(1,1,{generateMipmaps:!0,type:I1?p4:x3,minFilter:T4,samples:Math.max(4,x1.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:l0.workingColorSpace})}let y1=b.state.transmissionRenderTarget[N.id],D1=N.viewport||u1;y1.setSize(D1.z*L.transmissionResolutionScale,D1.w*L.transmissionResolutionScale);let A1=L.getRenderTarget(),H1=L.getActiveCubeFace(),U1=L.getActiveMipmapLevel();L.setRenderTarget(y1),L.getClearColor(Y),g1=L.getClearAlpha(),g1<1&&L.setClearColor(16777215,.5),L.clear(),z0&&C1.render(j);let j1=L.toneMapping;L.toneMapping=E4;let m0=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),b.setupLightsView(N),s0===!0&&J.setGlobalState(L.clippingPlanes,N),Y0(_,j,N),F1.updateMultisampleRenderTarget(y1),F1.updateRenderTargetMipmap(y1),m1.has("WEBGL_multisampled_render_to_texture")===!1){let I1=!1;for(let o0=0,J0=R.length;o0<J0;o0++){let D0=R[o0],{object:V0,geometry:F2,material:P1,group:X2}=D0;if(P1.side===z3&&V0.layers.test(N.layers)){let x0=P1.side;P1.side=l3,P1.needsUpdate=!0,i2(V0,j,N,F2,P1,X2),P1.side=x0,P1.needsUpdate=!0,I1=!0}}I1===!0&&(F1.updateMultisampleRenderTarget(y1),F1.updateRenderTargetMipmap(y1))}L.setRenderTarget(A1,H1,U1),L.setClearColor(Y,g1),m0!==void 0&&(N.viewport=m0),L.toneMapping=j1}function Y0(_,R,j){let N=R.isScene===!0?R.overrideMaterial:null;for(let q=0,y1=_.length;q<y1;q++){let D1=_[q],{object:A1,geometry:H1,group:U1}=D1,j1=D1.material;j1.allowOverride===!0&&N!==null&&(j1=N),A1.layers.test(j.layers)&&i2(A1,R,j,H1,j1,U1)}}function i2(_,R,j,N,q,y1){k!==null&&q.isNodeMaterial&&k.setObject(_,q),_.onBeforeRender(L,R,j,N,q,y1),_.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(L,R,j,N,_,y1),q.transparent===!0&&q.side===z3&&q.forceSinglePass===!1?(q.side=l3,q.needsUpdate=!0,L.renderBufferDirect(j,R,N,q,_,y1),q.side=K3,q.needsUpdate=!0,L.renderBufferDirect(j,R,N,q,_,y1),q.side=z3):L.renderBufferDirect(j,R,N,q,_,y1),_.onAfterRender(L,R,j,N,q,y1)}function m2(_){let R=0;for(let j of _)j.texture!==null&&R++;return R}function w3(_,R,j){R.isScene!==!0&&(R=h0);let N=S1.get(_),q=b.state.lights,y1=b.state.shadowsArray,D1=q.state.version,A1=Q.getParameters(_,q.state,y1,R,j,b.state.lightProbeGridArray),H1=Q.getProgramCacheKey(A1),U1=N.programs;N.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,N.fog=R.fog;let j1=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;N.envMap=S.get(_.envMap||N.environment,j1),N.envMapRotation=N.environment!==null&&_.envMap===null?R.environmentRotation:_.envMapRotation,U1===void 0&&(_.addEventListener("dispose",b1),U1=new Map,N.programs=U1,N.programVariants=new Map);let m0=U1.get(H1);if(m0!==void 0){if(N.currentProgram===m0&&N.lightsStateVersion===D1)return K0(_,A1),m0}else A1.uniforms=Q.getUniforms(_),k!==null&&_.isNodeMaterial&&k.build(_,j,A1),_.onBeforeCompile(A1,L),m0=Q.acquireProgram(A1,H1),U1.set(H1,m0),N.uniforms=A1.uniforms;let I1=N.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(I1.clippingPlanes=J.uniform),K0(_,A1),N.needsLights=ut(_),N.lightsStateVersion=D1,N.needsLights&&(I1.ambientLightColor.value=q.state.ambient,I1.sunLights.value=q.state.sun,I1.sunLightShadows.value=q.state.sunShadow,I1.directionalLights.value=q.state.directional,I1.directionalLightShadows.value=q.state.directionalShadow,I1.spotLights.value=q.state.spot,I1.spotLightShadows.value=q.state.spotShadow,I1.rectAreaLights.value=q.state.rectArea,I1.ltc_1.value=q.state.rectAreaLTC1,I1.ltc_2.value=q.state.rectAreaLTC2,I1.pointLights.value=q.state.point,I1.pointLightShadows.value=q.state.pointShadow,I1.hemisphereLights.value=q.state.hemi,I1.sunShadowMatrix.value=q.state.sunShadowMatrix,I1.sunShadowCascade.value=q.state.sunShadowCascade,I1.directionalShadowMatrix.value=q.state.directionalShadowMatrix,I1.spotLightMatrix.value=q.state.spotLightMatrix,I1.spotLightMap.value=q.state.spotLightMap,I1.pointShadowMatrix.value=q.state.pointShadowMatrix),N.numLightProbeGrids=m2(b.state.lightProbeGridArray),N.currentProgram=m0,N.uniformsList=null,m0}function O6(_,R,j,N,q){let y1=S1.get(_),D1=y1.currentProgram.id+","+N+","+q,A1=y1.programVariants.get(D1);return A1===void 0?(A1=w3(_,R,j),y1.programVariants.set(D1,A1)):(y1.currentProgram=A1,y1.uniformsList=null,y1.outputColorSpace=N,y1.toneMapping=q),A1}function p2(_){if(_.uniformsList===null){let R=_.currentProgram.getUniforms();_.uniformsList=a8.seqWithValue(R.seq,_.uniforms)}return _.uniformsList}function K0(_,R){let j=S1.get(_);j.outputColorSpace=R.outputColorSpace,j.batching=R.batching,j.batchingColor=R.batchingColor,j.instancing=R.instancing,j.instancingColor=R.instancingColor,j.instancingMorph=R.instancingMorph,j.skinning=R.skinning,j.morphTargets=R.morphTargets,j.morphNormals=R.morphNormals,j.morphColors=R.morphColors,j.morphTargetsCount=R.morphTargetsCount,j.numClippingPlanes=R.numClippingPlanes,j.numIntersection=R.numClipIntersection,j.vertexAlphas=R.vertexAlphas,j.vertexTangents=R.vertexTangents,j.toneMapping=R.toneMapping}function P3(_,R,j,N,q){R.isScene!==!0&&(R=h0),F1.resetTextureUnits();let y1=R.fog,D1=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?R.environment:null,A1=K===null?L.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:l0.workingColorSpace,H1=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,U1=S.get(N.envMap||D1,H1),j1=N.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,m0=!!j.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),I1=!!j.morphAttributes.position,o0=!!j.morphAttributes.normal,J0=!!j.morphAttributes.color,D0=E4;N.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(D0=L.toneMapping);let V0=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,F2=V0!==void 0?V0.length:0,P1=S1.get(N),X2=b.state.lights;if(s0===!0&&(X===!0||_!==E)){let I0=_===E&&N.id===G;J.setState(N,_,I0)}let x0=!1,J5=!1;N.version===P1.__version?P1.needsLights&&P1.lightsStateVersion!==X2.state.version||q.isBatchedMesh&&P1.batching===!1||!q.isBatchedMesh&&P1.batching===!0||q.isBatchedMesh&&P1.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&P1.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&P1.instancing===!1||!q.isInstancedMesh&&P1.instancing===!0||q.isSkinnedMesh&&P1.skinning===!1||!q.isSkinnedMesh&&P1.skinning===!0||q.isInstancedMesh&&P1.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&P1.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&P1.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&P1.instancingMorph===!1&&q.morphTexture!==null||P1.envMap!==U1||N.fog===!0&&P1.fog!==y1||P1.numClippingPlanes!==void 0&&(P1.numClippingPlanes!==J.numPlanes||P1.numIntersection!==J.numIntersection)||P1.vertexAlphas!==j1||P1.vertexTangents!==m0||P1.morphTargets!==I1||P1.morphNormals!==o0||P1.morphColors!==J0||P1.morphTargetsCount!==F2||P1.numLightProbeGrids!==m2(b.state.lightProbeGridArray)?x0=!0:(P1.outputColorSpace!==A1||P1.toneMapping!==D0)&&(J5=!0):(x0=!0,P1.__version=N.version);let R2=P1.currentProgram;(x0===!0||J5===!0)&&(R2=J5===!0?O6(N,R,q,A1,D0):w3(N,R,q),k&&N.isNodeMaterial&&k.onUpdateProgram(N,R2,P1));let mt=!1,f5=!1,$5=!1,v0=R2.getUniforms(),C2=P1.uniforms;if(c1.useProgram(R2.program)&&(mt=!0,f5=!0,$5=!0),N.id!==G&&(G=N.id,f5=!0),mt||E!==_){c1.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),v0.setValue(P,"projectionMatrix",_.projectionMatrix),v0.setValue(P,"viewMatrix",_.matrixWorldInverse);let d2=v0.map.cameraPosition;d2!==void 0&&d2.setValue(P,G0.setFromMatrixPosition(_.matrixWorld)),x1.logarithmicDepthBuffer&&v0.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&v0.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),E!==_&&(E=_,f5=!0,$5=!0)}if(P1.needsLights&&(X2.state.sunShadowMap.length>0&&v0.setValue(P,"sunShadowMap",X2.state.sunShadowMap,F1),X2.state.directionalShadowMap.length>0&&v0.setValue(P,"directionalShadowMap",X2.state.directionalShadowMap,F1),X2.state.spotShadowMap.length>0&&v0.setValue(P,"spotShadowMap",X2.state.spotShadowMap,F1),X2.state.pointShadowMap.length>0&&v0.setValue(P,"pointShadowMap",X2.state.pointShadowMap,F1)),q.isSkinnedMesh){v0.setOptional(P,q,"bindMatrix"),v0.setOptional(P,q,"bindMatrixInverse");let I0=q.skeleton;I0&&(I0.boneTexture===null&&I0.computeBoneTexture(),v0.setValue(P,"boneTexture",I0.boneTexture,F1))}q.isBatchedMesh&&(v0.setOptional(P,q,"batchingTexture"),v0.setValue(P,"batchingTexture",q._matricesTexture,F1),v0.setOptional(P,q,"batchingIdTexture"),v0.setValue(P,"batchingIdTexture",q._indirectTexture,F1),v0.setOptional(P,q,"batchingColorTexture"),q._colorsTexture!==null&&v0.setValue(P,"batchingColorTexture",q._colorsTexture,F1));let c4=j.morphAttributes;if((c4.position!==void 0||c4.normal!==void 0||c4.color!==void 0)&&T.update(q,j,R2),(f5||P1.receiveShadow!==q.receiveShadow)&&(P1.receiveShadow=q.receiveShadow,v0.setValue(P,"receiveShadow",q.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&R.environment!==null&&(C2.envMapIntensity.value=R.environmentIntensity),C2.dfgLUT!==void 0&&(C2.dfgLUT.value=Tb()),f5){if(v0.setValue(P,"toneMappingExposure",L.toneMappingExposure),P1.needsLights&&v8(C2,$5),y1&&N.fog===!0&&v1.refreshFogUniforms(C2,y1),v1.refreshMaterialUniforms(C2,N,p1,_1,b.state.transmissionRenderTarget[_.id]),P1.needsLights&&P1.numLightProbeGrids>0){let I0=M,d2=0;for(let v4 of b.state.lightProbeGridArray)v4.texture!==null&&(I0.textures[d2]=v4.texture,I0.min[d2]=v4.boundingBox.min,I0.max[d2]=v4.boundingBox.max,I0.resolution[d2]=v4.resolution,I0.intensity[d2]=v4.intensity,d2++);for(let v4 in I0)I0[v4].length=d2;C2.probesSH.value=I0.textures,C2.probesMin.value=I0.min,C2.probesMax.value=I0.max,C2.probesResolution.value=I0.resolution,C2.probesIntensity.value=I0.intensity}a8.upload(P,p2(P1),C2,F1)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(a8.upload(P,p2(P1),C2,F1),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&v0.setValue(P,"center",q.center),v0.setValue(P,"modelViewMatrix",q.modelViewMatrix),v0.setValue(P,"normalMatrix",q.normalMatrix),v0.setValue(P,"modelMatrix",q.matrixWorld),N.uniformsGroups!==void 0){let I0=N.uniformsGroups;for(let d2=0,v4=I0.length;d2<v4;d2++){let hn=I0[d2];s1.update(hn,R2),s1.bind(hn,R2)}}return R2}function v8(_,R){_.ambientLightColor.needsUpdate=R,_.sunLights.needsUpdate=R,_.sunLightShadows.needsUpdate=R,_.directionalLights.needsUpdate=R,_.directionalLightShadows.needsUpdate=R,_.pointLights.needsUpdate=R,_.pointLightShadows.needsUpdate=R,_.spotLights.needsUpdate=R,_.spotLightShadows.needsUpdate=R,_.rectAreaLights.needsUpdate=R,_.hemisphereLights.needsUpdate=R}function ut(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(_,R,j){let N=S1.get(_);N.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),S1.get(_.texture).__webglTexture=R,S1.get(_.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:j,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,R){let j=S1.get(_);j.__webglFramebuffer=R,j.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(_,R=0,j=0){K=_,W=R,B=j;let N=null,q=!1,y1=!1;if(_){let A1=S1.get(_);if(A1.__useDefaultFramebuffer!==void 0){c1.bindFramebuffer(P.FRAMEBUFFER,A1.__webglFramebuffer),u1.copy(_.viewport),M1.copy(_.scissor),q1=_.scissorTest,c1.viewport(u1),c1.scissor(M1),c1.setScissorTest(q1),G=-1;return}else if(A1.__webglFramebuffer===void 0)F1.setupRenderTarget(_);else if(A1.__hasExternalTextures)F1.rebindTextures(_,S1.get(_.texture).__webglTexture,S1.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let j1=_.depthTexture;if(A1.__boundDepthTexture!==j1){if(j1!==null&&S1.has(j1)&&(_.width!==j1.image.width||_.height!==j1.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F1.setupDepthRenderbuffer(_)}}let H1=_.texture;(H1.isData3DTexture||H1.isDataArrayTexture||H1.isCompressedArrayTexture)&&(y1=!0);let U1=S1.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(U1[R])?N=U1[R][j]:N=U1[R],q=!0):_.samples>0&&F1.useMultisampledRTT(_)===!1?N=S1.get(_).__webglMultisampledFramebuffer:Array.isArray(U1)?N=U1[j]:N=U1,u1.copy(_.viewport),M1.copy(_.scissor),q1=_.scissorTest}else u1.copy(T1).multiplyScalar(p1).round(),M1.copy(X1).multiplyScalar(p1).round(),q1=Z1;if(j!==0&&(N=V),c1.bindFramebuffer(P.FRAMEBUFFER,N)&&c1.drawBuffers(_,N),c1.viewport(u1),c1.scissor(M1),c1.setScissorTest(q1),q){let A1=S1.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+R,A1.__webglTexture,j)}else if(y1){let A1=R;for(let H1=0;H1<_.textures.length;H1++){let U1=S1.get(_.textures[H1]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+H1,U1.__webglTexture,j,A1)}}else if(_!==null&&j!==0){let A1=S1.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,A1.__webglTexture,j)}G=-1};function v5(_){let R=S1.get(_);return(R.__readFormat!==_.format||R.__readType!==_.type)&&(R.__readFormat=_.format,R.__readType=_.type,R.__formatReadable=x1.textureFormatReadable(_.format),R.__typeReadable=x1.textureTypeReadable(_.type)),R}this.readRenderTargetPixels=function(_,R,j,N,q,y1,D1,A1=0){if(!(_&&_.isWebGLRenderTarget)){G1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H1=S1.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&D1!==void 0&&(H1=H1[D1]),Array.isArray(H1)&&(H1=H1[0]),H1){let U1=c1.getBoundFramebuffer(P.READ_FRAMEBUFFER);c1.bindFramebuffer(P.READ_FRAMEBUFFER,H1);try{let j1=_.textures[A1],m0=j1.format,I1=j1.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+A1);let o0=v5(j1);if(o0.__formatReadable===!1){G1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(o0.__typeReadable===!1){G1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=_.width-N&&j>=0&&j<=_.height-q&&P.readPixels(R,j,N,q,n1.convert(m0),n1.convert(I1),y1)}finally{c1.bindFramebuffer(P.READ_FRAMEBUFFER,U1)}}},this.readRenderTargetPixelsAsync=async function(_,R,j,N,q,y1,D1,A1=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H1=S1.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&D1!==void 0&&(H1=H1[D1]),Array.isArray(H1)&&(H1=H1[0]),H1)if(R>=0&&R<=_.width-N&&j>=0&&j<=_.height-q){let U1=c1.getBoundFramebuffer(P.READ_FRAMEBUFFER);c1.bindFramebuffer(P.READ_FRAMEBUFFER,H1);let j1=_.textures[A1],m0=j1.format,I1=j1.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+A1);let o0=v5(j1);if(o0.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(o0.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let J0=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,J0),P.bufferData(P.PIXEL_PACK_BUFFER,y1.byteLength,P.STREAM_READ),P.readPixels(R,j,N,q,n1.convert(m0),n1.convert(I1),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),c1.bindFramebuffer(P.READ_FRAMEBUFFER,U1);let D0=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wu(P,D0,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,J0),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,y1),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(J0),P.deleteSync(D0),y1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,R=null,j=0){let N=Math.pow(2,-j),q=Math.floor(_.image.width*N),y1=Math.floor(_.image.height*N),D1=R!==null?R.x:0,A1=R!==null?R.y:0;F1.setTexture2D(_,0),c1.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,D1,A1,q,y1),c1.unbindTexture()},this.copyTextureToTexture=function(_,R,j=null,N=null,q=0,y1=0){let D1,A1,H1,U1,j1,m0,I1,o0,J0,D0=_.isCompressedTexture?_.mipmaps[y1]:_.image;if(j!==null)D1=j.max.x-j.min.x,A1=j.max.y-j.min.y,H1=j.isBox3?j.max.z-j.min.z:1,U1=j.min.x,j1=j.min.y,m0=j.isBox3?j.min.z:0;else{let v0=Math.pow(2,-q);D1=Math.floor(_.width*v0),A1=Math.floor(_.height*v0),_.isDataArrayTexture?H1=D0.depth:_.isData3DTexture?H1=Math.floor(D0.depth*v0):H1=1,U1=0,j1=0,m0=0}N!==null?(I1=N.x,o0=N.y,J0=N.z):(I1=0,o0=0,J0=0);let V0=n1.convert(R.format),F2=n1.convert(R.type),P1;R.isData3DTexture?(F1.setTexture3D(R,0),P1=P.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(F1.setTexture2DArray(R,0),P1=P.TEXTURE_2D_ARRAY):(F1.setTexture2D(R,0),P1=P.TEXTURE_2D),c1.activeTexture(P.TEXTURE0),c1.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,R.flipY),c1.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),c1.pixelStorei(P.UNPACK_ALIGNMENT,R.unpackAlignment);let X2=c1.getParameter(P.UNPACK_ROW_LENGTH),x0=c1.getParameter(P.UNPACK_IMAGE_HEIGHT),J5=c1.getParameter(P.UNPACK_SKIP_PIXELS),R2=c1.getParameter(P.UNPACK_SKIP_ROWS),mt=c1.getParameter(P.UNPACK_SKIP_IMAGES);c1.pixelStorei(P.UNPACK_ROW_LENGTH,D0.width),c1.pixelStorei(P.UNPACK_IMAGE_HEIGHT,D0.height),c1.pixelStorei(P.UNPACK_SKIP_PIXELS,U1),c1.pixelStorei(P.UNPACK_SKIP_ROWS,j1),c1.pixelStorei(P.UNPACK_SKIP_IMAGES,m0);let f5=_.isDataArrayTexture||_.isData3DTexture,$5=R.isDataArrayTexture||R.isData3DTexture;if(_.isDepthTexture){let v0=S1.get(_),C2=S1.get(R),c4=S1.get(v0.__renderTarget),I0=S1.get(C2.__renderTarget);c1.bindFramebuffer(P.READ_FRAMEBUFFER,c4.__webglFramebuffer),c1.bindFramebuffer(P.DRAW_FRAMEBUFFER,I0.__webglFramebuffer);for(let d2=0;d2<H1;d2++)f5&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S1.get(_).__webglTexture,q,m0+d2),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S1.get(R).__webglTexture,y1,J0+d2)),P.blitFramebuffer(U1,j1,U1+D1,j1+A1,I1,o0,I1+D1,o0+A1,P.DEPTH_BUFFER_BIT,P.NEAREST);c1.bindFramebuffer(P.READ_FRAMEBUFFER,null),c1.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||S1.has(_)){let v0=S1.get(_),C2=S1.get(R);c1.bindFramebuffer(P.READ_FRAMEBUFFER,D),c1.bindFramebuffer(P.DRAW_FRAMEBUFFER,O);for(let c4=0;c4<H1;c4++)f5?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,v0.__webglTexture,q,m0+c4):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,v0.__webglTexture,q),$5?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,C2.__webglTexture,y1,J0+c4):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,C2.__webglTexture,y1),q!==0?P.blitFramebuffer(U1,j1,U1+D1,j1+A1,I1,o0,I1+D1,o0+A1,P.COLOR_BUFFER_BIT,P.NEAREST):$5?P.copyTexSubImage3D(P1,y1,I1,o0,J0+c4,U1,j1,D1,A1):P.copyTexSubImage2D(P1,y1,I1,o0,U1,j1,D1,A1);c1.bindFramebuffer(P.READ_FRAMEBUFFER,null),c1.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else $5?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(P1,y1,I1,o0,J0,D1,A1,H1,V0,F2,D0.data):R.isCompressedArrayTexture?P.compressedTexSubImage3D(P1,y1,I1,o0,J0,D0.width,D0.height,H1,V0,D0.data):P.texSubImage3D(P1,y1,I1,o0,J0,D1,A1,H1,V0,F2,D0):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,y1,I1,o0,D1,A1,V0,F2,D0.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,y1,I1,o0,D0.width,D0.height,V0,D0.data):P.texSubImage2D(P.TEXTURE_2D,y1,I1,o0,D1,A1,V0,F2,D0);c1.pixelStorei(P.UNPACK_ROW_LENGTH,X2),c1.pixelStorei(P.UNPACK_IMAGE_HEIGHT,x0),c1.pixelStorei(P.UNPACK_SKIP_PIXELS,J5),c1.pixelStorei(P.UNPACK_SKIP_ROWS,R2),c1.pixelStorei(P.UNPACK_SKIP_IMAGES,mt),y1===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&P.generateMipmap(P1),c1.unbindTexture()},this.initRenderTarget=function(_){S1.get(_).__webglFramebuffer===void 0&&F1.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?F1.setTextureCube(_,0):_.isData3DTexture?F1.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?F1.setTexture2DArray(_,0):F1.setTexture2D(_,0),c1.unbindTexture()},this.resetState=function(){W=0,B=0,K=null,c1.reset(),z1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return W3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=l0._getDrawingBufferColorSpace(t),e.unpackColorSpace=l0._getUnpackColorSpace()}};var kb=new Float64Array(1),fA=new Int32Array(kb.buffer);function _r(c,t){if(t===er)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),c;if(t===e8||t===K9){let e=c.getIndex();if(e===null){let i=[],r=c.getAttribute("position");if(r!==void 0){for(let l=0;l<r.count;l++)i.push(l);c.setIndex(i),e=c.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),c}let a=e.count-2,s=[];if(t===e8)for(let i=1;i<=a;i++)s.push(e.getX(0)),s.push(e.getX(i)),s.push(e.getX(i+1));else for(let i=0;i<a;i++)i%2===0?(s.push(e.getX(i)),s.push(e.getX(i+1)),s.push(e.getX(i+2))):(s.push(e.getX(i+2)),s.push(e.getX(i+1)),s.push(e.getX(i)));return s.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),c.setIndex(s),c.clearGroups(),c}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),c}function Tm(c){let t=new Map,e=new Map,a=c.clone();return Vm(c,a,function(s,i){t.set(i,s),e.set(s,i)}),a.traverse(function(s){if(!s.isSkinnedMesh)return;let i=s,r=t.get(s),l=r.skeleton.bones;i.skeleton=r.skeleton.clone(),i.bindMatrix.copy(r.bindMatrix),i.skeleton.bones=l.map(function(n){return e.get(n)}),i.bind(i.skeleton,i.bindMatrix)}),a}function Vm(c,t,e){e(c,t);for(let a=0;a<c.children.length;a++)Vm(c.children[a],t.children[a],e)}var os=class extends H4{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new kr(e)}),this.register(function(e){return new Fr(e)}),this.register(function(e){return new Rr(e)}),this.register(function(e){return new Gr(e)}),this.register(function(e){return new qr(e)}),this.register(function(e){return new Wr(e)}),this.register(function(e){return new Pr(e)}),this.register(function(e){return new Zr(e)}),this.register(function(e){return new Br(e)}),this.register(function(e){return new Ir(e)}),this.register(function(e){return new Vr(e)}),this.register(function(e){return new Nr(e)}),this.register(function(e){return new Dr(e)}),this.register(function(e){return new Ur(e)}),this.register(function(e){return new Or(e)}),this.register(function(e){return new Er(e)}),this.register(function(e){return new hs(e,n0.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new hs(e,n0.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Xr(e)})}load(t,e,a,s){let i=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let o=h5.extractUrlBase(t);r=h5.resolveURL(o,this.path)}else r=h5.extractUrlBase(t);this.manager.itemStart(t);let l=function(o){s?s(o):console.error(o),i.manager.itemError(t),i.manager.itemEnd(t)},n=new X7(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setResponseType("arraybuffer"),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(t,function(o){try{i.parse(o,r,function(h){e(h),i.manager.itemEnd(t)},l)}catch(h){l(h)}},a,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,a,s){let i,r={},l={},n=new TextDecoder;if(typeof t=="string")i=JSON.parse(t);else if(t instanceof ArrayBuffer)if(n.decode(new Uint8Array(t,0,4))===Pm){try{r[n0.KHR_BINARY_GLTF]=new jr(t)}catch(p){s&&s(p);return}i=JSON.parse(r[n0.KHR_BINARY_GLTF].content)}else i=JSON.parse(n.decode(t));else i=t;if(i.asset===void 0||i.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new el(i,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let p=this.pluginCallbacks[h](o);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[p.name]=p,r[p.name]=!0}if(i.extensionsUsed)for(let h=0;h<i.extensionsUsed.length;++h){let p=i.extensionsUsed[h],u=i.extensionsRequired||[];switch(p){case n0.KHR_MATERIALS_UNLIT:r[p]=new Tr;break;case n0.KHR_DRACO_MESH_COMPRESSION:r[p]=new Yr(i,this.dracoLoader);break;case n0.KHR_TEXTURE_TRANSFORM:r[p]=new Kr;break;case n0.KHR_MESH_QUANTIZATION:r[p]=new Jr;break;default:u.indexOf(p)>=0&&l[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}o.setExtensions(r),o.setPlugins(l),o.parse(a,s)}parseAsync(t,e){let a=this;return new Promise(function(s,i){a.parse(t,e,s,i)})}};function Fb(){let c={};return{get:function(t){return c[t]},add:function(t,e){c[t]=e},remove:function(t){delete c[t]},removeAll:function(){c={}}}}function j0(c,t,e){let a=c.json.materials[t];return a.extensions&&a.extensions[e]?a.extensions[e]:null}var n0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Er=class{constructor(t){this.parser=t,this.name=n0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let a=0,s=e.length;a<s;a++){let i=e[a];i.extensions&&i.extensions[this.name]&&i.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,i.extensions[this.name].light)}}_loadLight(t){let e=this.parser,a="light:"+t,s=e.cache.get(a);if(s)return s;let i=e.json,n=((i.extensions&&i.extensions[this.name]||{}).lights||[])[t],o,h=new W1(16777215);n.color!==void 0&&h.setRGB(n.color[0],n.color[1],n.color[2],s3);let p=n.range!==void 0?n.range:0;switch(n.type){case"directional":o=new P9(h),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new D9(h),o.distance=p;break;case"spot":o=new R9(h),o.distance=p,n.spot=n.spot||{},n.spot.innerConeAngle=n.spot.innerConeAngle!==void 0?n.spot.innerConeAngle:0,n.spot.outerConeAngle=n.spot.outerConeAngle!==void 0?n.spot.outerConeAngle:Math.PI/4,o.angle=n.spot.outerConeAngle,o.penumbra=1-n.spot.innerConeAngle/n.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+n.type)}return o.position.set(0,0,0),D4(o,n),n.intensity!==void 0&&(o.intensity=n.intensity),o.name=e.createUniqueName(n.name||"light_"+t),s=Promise.resolve(o),e.cache.add(a,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,a=this.parser,i=a.json.nodes[t],l=(i.extensions&&i.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(n){return a._getNodeRef(e.cache,l,n)})}},Tr=class{constructor(){this.name=n0.KHR_MATERIALS_UNLIT}getMaterialType(){return j3}extendParams(t,e,a){let s=[];t.color=new W1(1,1,1),t.opacity=1;let i=e.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let r=i.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],s3),t.opacity=r[3]}i.baseColorTexture!==void 0&&s.push(a.assignTexture(t,"map",i.baseColorTexture,s2))}return Promise.all(s)}},Vr=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);return a===null||a.emissiveStrength!==void 0&&(e.emissiveIntensity=a.emissiveStrength),Promise.resolve()}},kr=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let i=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new V1(i,i)}return Promise.all(s)}},Fr=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return e.diffuseRoughness=a.diffuseRoughnessFactor!==void 0?a.diffuseRoughnessFactor:0,a.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",a.diffuseRoughnessTexture)),Promise.all(s)}},Rr=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_DISPERSION}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);return a===null||(e.dispersion=a.dispersion!==void 0?a.dispersion:0),Promise.resolve()}},Dr=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Pr=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_SHEEN}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];if(e.sheenColor=new W1(0,0,0),e.sheenRoughness=0,e.sheen=1,a.sheenColorFactor!==void 0){let i=a.sheenColorFactor;e.sheenColor.setRGB(i[0],i[1],i[2],s3)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",a.sheenColorTexture,s2)),a.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Zr=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Br=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_VOLUME}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;let i=a.attenuationColor||[1,1,1];return e.attenuationColor=new W1().setRGB(i[0],i[1],i[2],s3),Promise.all(s)}},Ir=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_IOR}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);return a===null||(e.ior=a.ior!==void 0?a.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Nr=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_SPECULAR}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",a.specularTexture));let i=a.specularColorFactor||[1,1,1];return e.specularColor=new W1().setRGB(i[0],i[1],i[2],s3),a.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",a.specularColorTexture,s2)),Promise.all(s)}},Or=class{constructor(t){this.parser=t,this.name=n0.EXT_MATERIALS_BUMP}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}},Ur=class{constructor(t){this.parser=t,this.name=n0.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return j0(this.parser,t,this.name)!==null?r3:null}extendMaterialParams(t,e){let a=j0(this.parser,t,this.name);if(a===null)return Promise.resolve();let s=[];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Gr=class{constructor(t){this.parser=t,this.name=n0.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,a=e.json,s=a.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let i=s.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,i.source,r)}},qr=class{constructor(t){this.parser=t,this.name=n0.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,a=this.parser,s=a.json,i=s.textures[t];if(!i.extensions||!i.extensions[e])return null;let r=i.extensions[e],l=s.images[r.source],n=a.textureLoader;if(l.uri){let o=a.options.manager.getHandler(l.uri);o!==null&&(n=o)}return a.loadTextureImage(t,r.source,n)}},Wr=class{constructor(t){this.parser=t,this.name=n0.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,a=this.parser,s=a.json,i=s.textures[t];if(!i.extensions||!i.extensions[e])return null;let r=i.extensions[e],l=s.images[r.source],n=a.textureLoader;if(l.uri){let o=a.options.manager.getHandler(l.uri);o!==null&&(n=o)}return a.loadTextureImage(t,r.source,n)}},hs=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,a=e.bufferViews[t];if(a.extensions&&a.extensions[this.name]){let s=a.extensions[this.name],i=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return i.then(function(l){let n=s.byteOffset||0,o=s.byteLength||0,h=s.count,p=s.byteStride,u=new Uint8Array(l,n,o);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,p,u,s.mode,s.filter).then(function(m){return m.buffer}):r.ready.then(function(){let m=new ArrayBuffer(h*p);return r.decodeGltfBuffer(new Uint8Array(m),h,p,u,s.mode,s.filter),m})})}else return null}},Xr=class{constructor(t){this.name=n0.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,a=e.nodes[t];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;let s=e.meshes[a.mesh];for(let o of s.primitives)if(o.mode!==$3.TRIANGLES&&o.mode!==$3.TRIANGLE_STRIP&&o.mode!==$3.TRIANGLE_FAN&&o.mode!==void 0)return null;let r=a.extensions[this.name].attributes,l=[],n={};for(let o in r)l.push(this.parser.getDependency("accessor",r[o]).then(h=>(n[o]=h,n[o])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(o=>{let h=o.pop(),p=h.isGroup?h.children:[h],u=o[0].count,m=[];for(let d of p){let z=new J1,g=new Z,v=new k3,x=new Z(1,1,1),y=new M9(d.geometry,d.material,u);for(let A=0;A<u;A++)n.TRANSLATION&&g.fromBufferAttribute(n.TRANSLATION,A),n.ROTATION&&v.fromBufferAttribute(n.ROTATION,A),n.SCALE&&x.fromBufferAttribute(n.SCALE,A),y.setMatrixAt(A,z.compose(g,v,x));let M=null;for(let A in n)if(A==="_COLOR_0"){let b=n[A];y.instanceColor=new c5(b.array,b.itemSize,b.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let f=y.geometry;M=new q2,M.name=f.name;for(let C in f.attributes)M.setAttribute(C,f.attributes[C]);for(let C in f.morphAttributes)M.morphAttributes[C]=f.morphAttributes[C];f.index!==null&&M.setIndex(f.index),M.morphTargetsRelative=f.morphTargetsRelative;for(let C of f.groups)M.addGroup(C.start,C.count,C.materialIndex);f.boundingBox!==null&&(M.boundingBox=f.boundingBox.clone()),f.boundingSphere!==null&&(M.boundingSphere=f.boundingSphere.clone()),M.drawRange.start=f.drawRange.start,M.drawRange.count=f.drawRange.count,M.userData=Object.assign({},f.userData),y.geometry=M}let b=n[A];M.setAttribute(A,new c5(b.array,b.itemSize,b.normalized))}e2.prototype.copy.call(y,d),this.parser.assignFinalMaterial(y),m.push(y)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},Pm="glTF",et=12,km={JSON:1313821514,BIN:5130562},jr=class{constructor(t){this.name=n0.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,et),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Pm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-et,i=new DataView(t,et),r=0;for(;r<s;){let l=i.getUint32(r,!0);r+=4;let n=i.getUint32(r,!0);if(r+=4,n===km.JSON){let o=new Uint8Array(t,et+r,l);this.content=a.decode(o)}else if(n===km.BIN){let o=et+r;this.body=t.slice(o,o+l)}r+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yr=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=n0.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let a=this.json,s=this.dracoLoader,i=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,l={},n={},o={};for(let h in r){let p=Qr[h]||h.toLowerCase();l[p]=r[h]}for(let h in t.attributes){let p=Qr[h]||h.toLowerCase();if(r[h]!==void 0){let u=a.accessors[t.attributes[h]],m=i8[u.componentType];o[p]=m.name,n[p]=u.normalized===!0}}return e.getDependency("bufferView",i).then(function(h){return new Promise(function(p,u){s.decodeDracoFile(h,function(m){for(let d in m.attributes){let z=m.attributes[d],g=n[d];g!==void 0&&(z.normalized=g)}p(m)},l,o,s3,u)})})}},Kr=class{constructor(){this.name=n0.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let a=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*a,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*a,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Jr=class{constructor(){this.name=n0.KHR_MESH_QUANTIZATION}},us=class extends L4{constructor(t,e,a,s){super(t,e,a,s)}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,s=this.valueSize,i=t*s*3+s;for(let r=0;r!==s;r++)e[r]=a[i+r];return e}interpolate_(t,e,a,s){let i=this.resultBuffer,r=this.sampleValues,l=this.valueSize,n=l*2,o=l*3,h=s-e,p=(a-e)/h,u=p*p,m=u*p,d=t*o,z=d-o,g=-2*m+3*u,v=m-u,x=1-g,y=v-u+p;for(let M=0;M!==l;M++){let A=r[z+M+l],b=r[z+M+n]*h,f=r[d+M+l],C=r[d+M]*h;i[M]=x*A+y*b+g*f+v*C}return i}},Rb=new k3,$r=class extends us{interpolate_(t,e,a,s){let i=super.interpolate_(t,e,a,s);return Rb.fromArray(i).normalize().toArray(i),i}},$3={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},i8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fm={9728:P0,9729:x2,9984:Q7,9985:da,9986:U9,9987:T4},Rm={33071:q3,33648:E7,10497:P5},Sr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},G5={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Db={CUBICSPLINE:void 0,LINEAR:y6,STEP:C6},Lr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Pb(c){return c.DefaultMaterial===void 0&&(c.DefaultMaterial=new H6({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:K3})),c.DefaultMaterial}function R6(c,t,e){for(let a in e.extensions)c[a]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[a]=e.extensions[a])}function D4(c,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(c.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Zb(c,t,e){let a=!1,s=!1,i=!1;for(let o=0,h=t.length;o<h;o++){let p=t[o];if(p.POSITION!==void 0&&(a=!0),p.NORMAL!==void 0&&(s=!0),p.COLOR_0!==void 0&&(i=!0),a&&s&&i)break}if(!a&&!s&&!i)return Promise.resolve(c);let r=[],l=[],n=[];for(let o=0,h=t.length;o<h;o++){let p=t[o];if(a){let u=p.POSITION!==void 0?e.getDependency("accessor",p.POSITION):c.attributes.position;r.push(u)}if(s){let u=p.NORMAL!==void 0?e.getDependency("accessor",p.NORMAL):c.attributes.normal;l.push(u)}if(i){let u=p.COLOR_0!==void 0?e.getDependency("accessor",p.COLOR_0):c.attributes.color;n.push(u)}}return Promise.all([Promise.all(r),Promise.all(l),Promise.all(n)]).then(function(o){let h=o[0],p=o[1],u=o[2];return a&&(c.morphAttributes.position=h),s&&(c.morphAttributes.normal=p),i&&(c.morphAttributes.color=u),c.morphTargetsRelative=!0,c})}function Bb(c,t){if(c.updateMorphTargets(),t.weights!==void 0)for(let e=0,a=t.weights.length;e<a;e++)c.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(c.morphTargetInfluences.length===e.length){c.morphTargetDictionary={};for(let a=0,s=e.length;a<s;a++)c.morphTargetDictionary[e[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ib(c){let t,e=c.extensions&&c.extensions[n0.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Hr(e.attributes):t=c.indices+":"+Hr(c.attributes)+":"+c.mode,c.targets!==void 0)for(let a=0,s=c.targets.length;a<s;a++)t+=":"+Hr(c.targets[a]);return t}function Hr(c){let t="",e=Object.keys(c).sort();for(let a=0,s=e.length;a<s;a++)t+=e[a]+":"+c[e[a]]+";";return t}function tl(c){switch(c){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nb(c){return c.search(/\.jpe?g($|\?)/i)>0||c.search(/^data\:image\/jpeg/)===0?"image/jpeg":c.search(/\.webp($|\?)/i)>0||c.search(/^data\:image\/webp/)===0?"image/webp":c.search(/\.ktx2($|\?)/i)>0||c.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ob=new J1,el=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Fb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let a=!1,s=-1,i=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(l)===!0;let n=l.match(/Version\/(\d+)/);s=a&&n?parseInt(n[1],10):-1,i=l.indexOf("Firefox")>-1,r=i?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&s<17||i&&r<98?(this.textureLoader=new k9(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Z9(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new X7(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let a=this,s=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(r){let l={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:a,userData:{}};return R6(i,l,s),D4(l,s),Promise.all(a._invokeAll(function(n){return n.afterRoot&&n.afterRoot(l)})).then(function(){for(let n of l.scenes)n.updateMatrixWorld();t(l)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],a=this.json.meshes||[];for(let s=0,i=e.length;s<i;s++){let r=e[s].joints;for(let l=0,n=r.length;l<n;l++)t[r[l]].isBone=!0}for(let s=0,i=t.length;s<i;s++){let r=t[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(a[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,a){if(t.refs[e]<=1)return a;let s=a.clone(),i=(r,l)=>{let n=this.associations.get(r);n!=null&&this.associations.set(l,n);for(let[o,h]of r.children.entries())i(h,l.children[o])};return i(a,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let a=0;a<e.length;a++){let s=t(e[a]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let a=[];for(let s=0;s<e.length;s++){let i=t(e[s]);i&&a.push(i)}return a}getDependency(t,e){let a=t+":"+e,s=this.cache.get(a);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(i){return i.loadNode&&i.loadNode(e)});break;case"mesh":s=this._invokeOne(function(i){return i.loadMesh&&i.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(i){return i.loadBufferView&&i.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(i){return i.loadMaterial&&i.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(i){return i.loadTexture&&i.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(i){return i.loadAnimation&&i.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(i){return i!=this&&i.getDependency&&i.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(a,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let a=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(i,r){return a.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],a=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[n0.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(i,r){a.load(h5.resolveURL(e.uri,s.path),i,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(a){let s=e.byteLength||0,i=e.byteOffset||0;return a.slice(i,i+s)})}loadAccessor(t){let e=this,a=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let r=Sr[s.type],l=i8[s.componentType],n=s.normalized===!0,o=new l(s.count*r);return Promise.resolve(new z2(o,r,n))}let i=[];return s.bufferView!==void 0?i.push(this.getDependency("bufferView",s.bufferView)):i.push(null),s.sparse!==void 0&&(i.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),i.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(i).then(function(r){let l=r[0],n=Sr[s.type],o=i8[s.componentType],h=o.BYTES_PER_ELEMENT,p=h*n,u=s.byteOffset||0,m=s.bufferView!==void 0?a.bufferViews[s.bufferView].byteStride:void 0,d=s.normalized===!0,z,g;if(m&&m!==p){let v=Math.floor(u/m),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+v+":"+s.count,y=e.cache.get(x);y||(z=new o(l,v*m,s.count*m/h),y=new _6(z,m/h),e.cache.add(x,y)),g=new Z5(y,n,u%m/h,d)}else l===null?z=new o(s.count*n):z=new o(l,u,s.count*n),g=new z2(z,n,d);if(s.sparse!==void 0){let v=Sr.SCALAR,x=i8[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new x(r[1],y,s.sparse.count*v),b=new o(r[2],M,s.sparse.count*n);l!==null&&(g=new z2(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let f=0,C=A.length;f<C;f++){let H=A[f];if(g.setX(H,b[f*n]),n>=2&&g.setY(H,b[f*n+1]),n>=3&&g.setZ(H,b[f*n+2]),n>=4&&g.setW(H,b[f*n+3]),n>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(t){let e=this.json,a=this.options,i=e.textures[t].source,r=e.images[i],l=this.textureLoader;if(r.uri){let n=a.manager.getHandler(r.uri);n!==null&&(l=n)}return this.loadTextureImage(t,i,l)}loadTextureImage(t,e,a){let s=this,i=this.json,r=i.textures[t],l=i.images[e],n=(l.uri||l.bufferView)+":"+r.sampler;if(this.textureCache[n])return this.textureCache[n];let o=this.loadImageSource(e,a).then(function(h){h.flipY=!1,h.name=r.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let u=(i.samplers||{})[r.sampler]||{};return h.magFilter=Fm[u.magFilter]||x2,h.minFilter=Fm[u.minFilter]||T4,h.wrapS=Rm[u.wrapS]||P5,h.wrapT=Rm[u.wrapT]||P5,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==P0&&h.minFilter!==x2,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[n]=o,o}loadImageSource(t,e){let a=this,s=this.json,i=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let r=s.images[t],l=self.URL||self.webkitURL,n=r.uri||"",o=!1,h;if(e.isKTX2Loader===!0&&r.bufferView!==void 0)h=a.getDependency("bufferView",r.bufferView).then(function(u){return new Promise(function(m,d){e.parse(u,m,d)})});else{if(r.bufferView!==void 0)n=a.getDependency("bufferView",r.bufferView).then(function(u){o=!0;let m=new Blob([u],{type:r.mimeType});return n=l.createObjectURL(m),n});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(n).then(function(u){return new Promise(function(m,d){let z=m;e.isImageBitmapLoader===!0&&(z=function(g){let v=new M2(g);v.needsUpdate=!0,m(v)}),e.load(h5.resolveURL(u,i.path),z,void 0,d)})})}let p=h.then(function(u){return o===!0&&l.revokeObjectURL(n),D4(u,r),u.userData.mimeType=r.mimeType||Nb(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",n),u});return this.sourceCache[t]=p,p}assignTexture(t,e,a,s){let i=this;return this.getDependency("texture",a.index).then(function(r){if(!r)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(r=r.clone(),r.channel=a.texCoord),i.extensions[n0.KHR_TEXTURE_TRANSFORM]){let l=a.extensions!==void 0?a.extensions[n0.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let n=i.associations.get(r);r=i.extensions[n0.KHR_TEXTURE_TRANSFORM].extendTexture(r,l),i.associations.set(r,n)}}return s!==void 0&&(r.colorSpace=s),t[e]=r,r})}assignFinalMaterial(t){let e=t.geometry,a=t.material,s=e.attributes.tangent===void 0,i=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){let l="PointsMaterial:"+a.uuid,n=this.cache.get(l);n||(n=new G7,i3.prototype.copy.call(n,a),n.color.copy(a.color),n.map=a.map,n.sizeAttenuation=!1,this.cache.add(l,n)),a=n}else if(t.isLine){let l="LineBasicMaterial:"+a.uuid,n=this.cache.get(l);n||(n=new U7,i3.prototype.copy.call(n,a),n.color.copy(a.color),n.map=a.map,this.cache.add(l,n)),a=n}if(s||i||r){let l="ClonedMaterial:"+a.uuid+":";s&&(l+="derivative-tangents:"),i&&(l+="vertex-colors:"),r&&(l+="flat-shading:");let n=this.cache.get(l);n||(n=a.clone(),i&&(n.vertexColors=!0),r&&(n.flatShading=!0),s&&(n.normalScale&&(n.normalScale.y*=-1),n.clearcoatNormalScale&&(n.clearcoatNormalScale.y*=-1)),this.cache.add(l,n),this.associations.set(n,this.associations.get(a))),a=n}t.material=a}getMaterialType(){return H6}loadMaterial(t){let e=this,a=this.json,s=this.extensions,i=a.materials[t],r,l={},n=i.extensions||{},o=[];if(n[n0.KHR_MATERIALS_UNLIT]){let p=s[n0.KHR_MATERIALS_UNLIT];r=p.getMaterialType(),o.push(p.extendParams(l,i,e))}else{let p=i.pbrMetallicRoughness||{};if(l.color=new W1(1,1,1),l.opacity=1,Array.isArray(p.baseColorFactor)){let u=p.baseColorFactor;l.color.setRGB(u[0],u[1],u[2],s3),l.opacity=u[3]}p.baseColorTexture!==void 0&&o.push(e.assignTexture(l,"map",p.baseColorTexture,s2)),l.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,l.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(o.push(e.assignTexture(l,"metalnessMap",p.metallicRoughnessTexture)),o.push(e.assignTexture(l,"roughnessMap",p.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),o.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,l)})))}i.doubleSided===!0&&(l.side=z3);let h=i.alphaMode||Lr.OPAQUE;if(h===Lr.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===Lr.MASK&&(l.alphaTest=i.alphaCutoff!==void 0?i.alphaCutoff:.5)),i.normalTexture!==void 0&&r!==j3&&(o.push(e.assignTexture(l,"normalMap",i.normalTexture)),l.normalScale=new V1(1,1),i.normalTexture.scale!==void 0)){let p=i.normalTexture.scale;l.normalScale.set(p,p)}if(i.occlusionTexture!==void 0&&r!==j3&&(o.push(e.assignTexture(l,"aoMap",i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&r!==j3){let p=i.emissiveFactor;l.emissive=new W1().setRGB(p[0],p[1],p[2],s3)}return i.emissiveTexture!==void 0&&r!==j3&&o.push(e.assignTexture(l,"emissiveMap",i.emissiveTexture,s2)),Promise.all(o).then(function(){let p=new r(l);return i.name&&(p.name=i.name),D4(p,i),e.associations.set(p,{materials:t}),i.extensions&&R6(s,p,i),p})}createUniqueName(t){let e=F0.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let a=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,a),e+"_"+a}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,a=this.extensions,s=this.primitiveCache;function i(l){return a[n0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,e).then(function(n){return Dm(n,l,e)})}let r=[];for(let l=0,n=t.length;l<n;l++){let o=t[l],h=Ib(o),p=s[h];if(p)r.push(p.promise);else{let u;o.extensions&&o.extensions[n0.KHR_DRACO_MESH_COMPRESSION]?u=i(o):u=Dm(new q2,o,e),o.mode===$3.TRIANGLE_STRIP?u=u.then(m=>_r(m,K9)):o.mode===$3.TRIANGLE_FAN&&(u=u.then(m=>_r(m,e8))),s[h]={primitive:o,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(t){let e=this,a=this.json,s=this.extensions,i=a.meshes[t],r=i.primitives,l=[];for(let n=0,o=r.length;n<o;n++){let h=r[n].material===void 0?Pb(this.cache):this.getDependency("material",r[n].material);l.push(h)}return l.push(e.loadGeometries(r)),Promise.all(l).then(async function(n){let o=n.slice(0,n.length-1),h=n[n.length-1],p=[];for(let m=0,d=h.length;m<d;m++){let z=h[m],g=r[m],v,x=o[m];if(g.mode===$3.TRIANGLES||g.mode===$3.TRIANGLE_STRIP||g.mode===$3.TRIANGLE_FAN||g.mode===void 0){let y=i.isSkinnedMesh===!0,M=z.hasAttribute("skinIndex")&&z.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=y&&M?new z9(z,x):new o2(z,x),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(g.mode===$3.LINES)v=new b9(z,x);else if(g.mode===$3.LINE_STRIP)v=new S6(z,x);else if(g.mode===$3.LINE_LOOP)v=new w9(z,x);else if(g.mode===$3.POINTS)v=new C9(z,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&Bb(v,i),v.name=e.createUniqueName(i.name||"mesh_"+t),D4(v,i),g.extensions&&R6(s,v,g),e.assignFinalMaterial(v),p.push(v)}for(let m=0,d=p.length;m<d;m++)e.associations.set(p[m],{meshes:t,primitives:m});if(p.length===1)return i.extensions&&R6(s,p[0],i),p[0];let u=new V3;i.extensions&&R6(s,u,i),e.associations.set(u,{meshes:t});for(let m=0,d=p.length;m<d;m++)u.add(p[m]);return u})}loadCamera(t){let e,a=this.json.cameras[t],s=a[a.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?e=new f2(ts.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):a.type==="orthographic"&&(e=new E6(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),a.name&&(e.name=this.createUniqueName(a.name)),D4(e,a),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],a=[];for(let s=0,i=e.joints.length;s<i;s++)a.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",e.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(s){let i=s.pop(),r=s,l=[],n=[];for(let o=0,h=r.length;o<h;o++){let p=r[o];if(p){l.push(p);let u=new J1;i!==null&&u.fromArray(i.array,o*16),n.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[o])}return new x9(l,n)})}loadAnimation(t){let e=this.json,a=this,s=e.animations[t],i=s.name?s.name:"animation_"+t,r=[],l=[],n=[],o=[],h=[];for(let p=0,u=s.channels.length;p<u;p++){let m=s.channels[p],d=s.samplers[m.sampler],z=m.target,g=z.node,v=s.parameters!==void 0?s.parameters[d.input]:d.input,x=s.parameters!==void 0?s.parameters[d.output]:d.output;z.node!==void 0&&(r.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",v)),n.push(this.getDependency("accessor",x)),o.push(d),h.push(z))}return Promise.all([Promise.all(r),Promise.all(l),Promise.all(n),Promise.all(o),Promise.all(h)]).then(function(p){let u=p[0],m=p[1],d=p[2],z=p[3],g=p[4],v=[];for(let y=0,M=u.length;y<M;y++){let A=u[y],b=m[y],f=d[y],C=z[y],H=g[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let L=a._createAnimationTracks(A,b,f,C,H);if(L)for(let F=0;F<L.length;F++)v.push(L[F])}let x=new V9(i,void 0,v);return D4(x,s),x})}createNodeMesh(t){let e=this.json,a=this,s=e.nodes[t];return s.mesh===void 0?null:a.getDependency("mesh",s.mesh).then(function(i){let r=a._getNodeRef(a.meshCache,s.mesh,i);return s.weights!==void 0&&r.traverse(function(l){if(l.isMesh)for(let n=0,o=s.weights.length;n<o;n++)l.morphTargetInfluences[n]=s.weights[n]}),r})}loadNode(t){let e=this.json,a=this,s=e.nodes[t],i=a._loadNodeShallow(t),r=[],l=s.children||[];for(let o=0,h=l.length;o<h;o++)r.push(a.getDependency("node",l[o]));let n=s.skin===void 0?Promise.resolve(null):a.getDependency("skin",s.skin);return Promise.all([i,Promise.all(r),n]).then(function(o){let h=o[0],p=o[1],u=o[2];u!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(u,Ob)});for(let m=0,d=p.length;m<d;m++)h.add(p[m]);if(h.userData.pivot!==void 0&&p.length>0){let m=h.userData.pivot,d=p[0];h.pivot=new Z().fromArray(m),h.position.x-=m[0],h.position.y-=m[1],h.position.z-=m[2],d.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,a=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let i=e.nodes[t],r=i.name?s.createUniqueName(i.name):"",l=[],n=s._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(t)});return n&&l.push(n),i.camera!==void 0&&l.push(s.getDependency("camera",i.camera).then(function(o){return s._getNodeRef(s.cameraCache,i.camera,o)})),s._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(t)}).forEach(function(o){l.push(o)}),this.nodeCache[t]=Promise.all(l).then(function(o){let h;if(i.isBone===!0?h=new N7:o.length>1?h=new V3:o.length===1?h=o[0]:h=new e2,h!==o[0])for(let p=0,u=o.length;p<u;p++)h.add(o[p]);if(i.name&&(h.userData.name=i.name,h.name=r),D4(h,i),i.extensions&&R6(a,h,i),i.matrix!==void 0){let p=new J1;p.fromArray(i.matrix),h.applyMatrix4(p)}else i.translation!==void 0&&h.position.fromArray(i.translation),i.rotation!==void 0&&h.quaternion.fromArray(i.rotation),i.scale!==void 0&&h.scale.fromArray(i.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(i.mesh!==void 0&&s.meshCache.refs[i.mesh]>1){let p=s.associations.get(h);s.associations.set(h,{...p})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,a=this.json.scenes[t],s=this,i=new V3;a.name&&(i.name=s.createUniqueName(a.name)),D4(i,a),a.extensions&&R6(e,i,a);let r=a.nodes||[],l=[];for(let n=0,o=r.length;n<o;n++)l.push(s.getDependency("node",r[n]));return Promise.all(l).then(function(n){for(let h=0,p=n.length;h<p;h++){let u=n[h];u.parent!==null?i.add(Tm(u)):i.add(u)}let o=h=>{let p=new Map;for(let[u,m]of s.associations)(u instanceof i3||u instanceof M2)&&p.set(u,m);return h.traverse(u=>{let m=s.associations.get(u);m!=null&&p.set(u,m)}),p};return s.associations=o(i),i})}_createAnimationTracks(t,e,a,s,i){let r=[],l=t.name?t.name:t.uuid,n=[];function o(m){m.morphTargetInfluences&&n.push(m.name?m.name:m.uuid)}G5[i.path]===G5.weights?(o(t),t.isGroup&&t.children.forEach(o)):n.push(l);let h;switch(G5[i.path]){case G5.weights:h=l5;break;case G5.rotation:h=n5;break;case G5.translation:case G5.scale:h=N5;break;default:a.itemSize===1?h=l5:h=N5;break}let p=s.interpolation!==void 0?Db[s.interpolation]:y6,u=this._getArrayFromAccessor(a);for(let m=0,d=n.length;m<d;m++){let z=new h(n[m]+"."+G5[i.path],e.array,u,p);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(z),r.push(z)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let a=tl(e.constructor),s=new Float32Array(e.length);for(let i=0,r=e.length;i<r;i++)s[i]=e[i]*a;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(a){let s=this instanceof n5?$r:us;return new s(this.times,this.values,this.getValueSize()/3,a)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ub(c,t,e){let a=t.attributes,s=new F3;if(a.POSITION!==void 0){let l=e.json.accessors[a.POSITION],n=l.min,o=l.max;if(n!==void 0&&o!==void 0){if(s.set(new Z(n[0],n[1],n[2]),new Z(o[0],o[1],o[2])),l.normalized){let h=tl(i8[l.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let i=t.targets;if(i!==void 0){let l=new Z,n=new Z;for(let o=0,h=i.length;o<h;o++){let p=i[o];if(p.POSITION!==void 0){let u=e.json.accessors[p.POSITION],m=u.min,d=u.max;if(m!==void 0&&d!==void 0){if(n.setX(Math.max(Math.abs(m[0]),Math.abs(d[0]))),n.setY(Math.max(Math.abs(m[1]),Math.abs(d[1]))),n.setZ(Math.max(Math.abs(m[2]),Math.abs(d[2]))),u.normalized){let z=tl(i8[u.componentType]);n.multiplyScalar(z)}l.max(n)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}c.boundingBox=s;let r=new g3;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,c.boundingSphere=r}function Dm(c,t,e){let a=t.attributes,s=[];function i(r,l){return e.getDependency("accessor",r).then(function(n){c.setAttribute(l,n)})}for(let r in a){let l=Qr[r]||r.toLowerCase();l in c.attributes||s.push(i(a[r],l))}if(t.indices!==void 0&&!c.index){let r=e.getDependency("accessor",t.indices).then(function(l){c.setIndex(l)});s.push(r)}return l0.workingColorSpace!==s3&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${l0.workingColorSpace}" not supported.`),D4(c,t),Ub(c,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Zb(c,t.targets,e):c})}var q5='<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>',W5='</title><path d="',X5='"/></svg>';var ms={title:"Asana",slug:"asana",get svg(){return q5+"Asana"+W5+this.path+X5},path:"M18.78 12.653c-2.882 0-5.22 2.336-5.22 5.22s2.338 5.22 5.22 5.22 5.22-2.34 5.22-5.22-2.336-5.22-5.22-5.22zm-13.56 0c-2.88 0-5.22 2.337-5.22 5.22s2.338 5.22 5.22 5.22 5.22-2.338 5.22-5.22-2.336-5.22-5.22-5.22zm12-6.525c0 2.883-2.337 5.22-5.22 5.22-2.882 0-5.22-2.337-5.22-5.22 0-2.88 2.338-5.22 5.22-5.22 2.883 0 5.22 2.34 5.22 5.22z",source:"https://asana.com/brand",hex:"F06A6A",guidelines:"https://asana.com/brand"};var Zm={title:"Dropbox",slug:"dropbox",get svg(){return q5+"Dropbox"+W5+this.path+X5},path:"M6 1.807L0 5.629l6 3.822 6.001-3.822L6 1.807zM18 1.807l-6 3.822 6 3.822 6-3.822-6-3.822zM0 13.274l6 3.822 6.001-3.822L6 9.452l-6 3.822zM18 9.452l-6 3.822 6 3.822 6-3.822-6-3.822zM6 18.371l6.001 3.822 6-3.822-6-3.822L6 18.371z",source:"https://www.dropbox.com/branding",hex:"0061FF"};var Bm={title:"GitHub",slug:"github",get svg(){return q5+"GitHub"+W5+this.path+X5},path:"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",source:"https://github.com/logos",hex:"181717",guidelines:"https://github.com/logos"};var Im={title:"Gmail",slug:"gmail",get svg(){return q5+"Gmail"+W5+this.path+X5},path:"M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",source:"https://fonts.gstatic.com/s/i/productlogos/gmail_2020q4/v8/192px.svg",hex:"EA4335"};var Nm={title:"Google Docs",slug:"googledocs",get svg(){return q5+"Google Docs"+W5+this.path+X5},path:"M14.727 6.727H14V0H4.91c-.905 0-1.637.732-1.637 1.636v20.728c0 .904.732 1.636 1.636 1.636h14.182c.904 0 1.636-.732 1.636-1.636V6.727h-6zm-.545 10.455H7.09v-1.364h7.09v1.364zm2.727-3.273H7.091v-1.364h9.818v1.364zm0-3.273H7.091V9.273h9.818v1.363zM14.727 6h6l-6-6v6z",source:"https://www.google.com/docs/about",hex:"4285F4"},ps={title:"Google Drive",slug:"googledrive",get svg(){return q5+"Google Drive"+W5+this.path+X5},path:"M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z",source:"https://developers.google.com/drive/web/branding",hex:"4285F4"};var ds={title:"Linear",slug:"linear",get svg(){return q5+"Linear"+W5+this.path+X5},path:"M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z",source:"https://linear.app",hex:"5E6AD2"};var gs={title:"Notion",slug:"notion",get svg(){return q5+"Notion"+W5+this.path+X5},path:"M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z",source:"https://www.notion.so",hex:"000000"};var D6=[ps,Nm,Im,gs,ds,ms],al=["#2684fc","#376fff","#ed574a","#121523","#5251ea","#ff576a"],Om=`
 varying vec3 v,n,w;
 void main(){w=(modelMatrix*vec4(position,1.)).xyz;v=position;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,Gb=`
 varying vec3 v,n,w;
 uniform float time,flash;uniform int kind;
 float ga(float x,float softness){return exp(-x*x/(softness*softness));}
 float rect(vec2 p,float b,float r){vec2 d=abs(p)-vec2(b-r);return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
 void main(){
 vec3 N=normalize(n);
 vec3 V=normalize(cameraPosition-w);
 vec3 R=reflect(-V,N);
 float fr=pow(1.-abs(dot(V,N)),3.);
 float k=R.x*.89-R.y*.37+R.z*.28;
 float l=R.y*.84+R.z*.16-R.x*.41;
 float beam=ga(k-.42,.22)*.46+ga(k-.42,.055)*.72+ga(k+.8,.36)*.9+ga(l-.76,.095)*.64+ga(l+.32,.035);
 float lit=.56+.36*dot(N,normalize(vec3(-.46,.86,.22)))+.11*N.y;
 float d=rect(v.xz,1.509,.334);
 float p=v.x*.94+v.z*.46+.23*sin(time*.62);
 float r=length(v.xz);
 vec3 color=vec3(.05,.17,.38);
 if(kind==0||kind==1||kind==6){
 float ref=.15+.24*lit+.32*fr+beam*.69+.35*ga(R.y+.69,.09);
 color=vec3(.79,.88,1.)*ref+vec3(.11,.12,.14)*N.y;
 if(kind==1)color*=vec3(.5,.6,.79);
 if(kind==6)color*=vec3(.16,.22,.37);
 color+=vec3(.01,.12,.46)*ga(v.y-.67,.21);
 }
 if(kind==2){
 vec3 top=mix(vec3(.055,.08,.63),vec3(.16,.43,1.),.5-.27*v.x-.18*v.z);
 top+=vec3(.16,.28,.38)*ga(p+.87,.38)+vec3(.2,.26,.32)*ga(d+.026,.021)+vec3(.21,.29,.32)*ga(d+.003,.012);
 top+=vec3(.026,.082,.16)*ga(p-.4,.6);
 top+=vec3(.15,.35,.4)*ga(d+.087,.006)*.62;
 top+=vec3(.24,.33,.38)*ga(r-mod(time*.45,3.),.15)*flash;
 float cut=1.-smoothstep(.8,1.,N.y);
 color=mix(top,vec3(.04,.22,1.)+beam*.38+vec3(.42,.74,.89)*fr,cut);
 }
 if(kind==3){color=mix(vec3(.43,.89,1.),vec3(.97,1.,1.),.5+.5*cos(time*2.));}
 if(kind==4){
 float y=fract(v.y*3.2-.5);
 color=vec3(.03,.12,.81)+vec3(.07,.49,.42)*(ga(y-.32,.1)+.43*ga(k,.5))+.46*beam+fr*.7;
 color+=vec3(.32,.84,.99)*ga(v.y-1.13,.02);
 }
 if(kind==5){
 float edge=rect(v.xz,.77,.36);
 color=vec3(.955,.976,1.)*(.59+.47*lit)+vec3(.24,.17,.1)*beam*(1.-N.y);
 color+=ga(edge+.066,.04)*.14;
 }
 if(kind==7){color=vec3(.91,.97,1.)*(.59+.5*lit)+.32*fr+beam*.34;}
 gl_FragColor=vec4(color,1.);
 }`;function at(c,t=256){let e=document.createElement("canvas");e.width=e.height=t,c(e.getContext("2d"),t);let a=new A9(e);return a.colorSpace=s2,a.anisotropy=8,a}function qb(c){return at((t,e)=>{t.scale(e/24,e/24);let a=new Path2D(D6[c].path);if(t.fillStyle=al[c],t.fill(a),c===0||c===2){t.save(),t.clip(a);let s=(i,...r)=>{t.beginPath(),t.moveTo(...r[0]),r.slice(1).forEach(l=>t.lineTo(...l)),t.closePath(),t.fillStyle=i,t.fill()};c?(s("#4285f4",[0,6],[5,9],[5,24],[0,24]),s("#169b58",[19,9],[24,6],[24,24],[19,24]),s("#f7b400",[19,4],[24,2],[24,6],[19,10])):(s("#12a561",[0,0],[8,0],[13,8],[4,23],[0,16]),s("#f7b719",[6,0],[18,0],[25,16],[16,16]),s("#128449",[0,16],[8,16],[4,24]),s("#ed4938",[16,16],[25,16],[21,24])),t.restore()}},512)}function Um({root:c,model:t,focus:e,select:a,reduce:s}){let i=c.querySelector("canvas"),r=new rs({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"}),l=new v9,n=new f2(28,2,.1,65),o={value:0},h={value:0},p=()=>new V3,u=p(),m=[p(),p(),p()],d=[],z=[],g=[...c.querySelectorAll(".pin")],v=Math,x=(...d1)=>new Z(...d1);l.add(u),u.add(...m),u.rotation.y=-.65;let y={time:o,flash:h},M=["silver","chrome","blue","core","sapphire","frost","graphite","snow"],A=M.map((d1,m1)=>new v3({uniforms:{...y,kind:{value:m1}},vertexShader:Om,fragmentShader:Gb,side:z3})),b=at((d1,m1)=>{d1.filter="blur(17px)",d1.fillStyle="#112450",d1.beginPath(),d1.roundRect(44,44,m1-88,m1-88,38),d1.fill()}),f=at((d1,m1)=>{d1.filter="blur(6px)",d1.fillStyle="#041342",d1.beginPath(),d1.roundRect(30,30,m1-60,m1-60,24),d1.fill()}),C=at((d1,m1)=>{d1.filter="blur(17px)",d1.fillStyle="#355cff",d1.beginPath(),d1.roundRect(45,45,m1-90,m1-90,32),d1.fill()});function H(d1,m1,x1,c1,N1,S1=0,F1=0){let S=new j3({map:m1,transparent:!0,depthWrite:!1,opacity:N1}),w=new o2(new L6(x1,x1),S);return w.rotation.x=-v.PI/2,w.position.set(S1,c1,F1),d1.add(w),w}H(u,b,6.5,.001,.32,.3,.33),H(u,f,4.77,.006,.44),H(u,C,6,.004,.45);let L=new c3(2,2,{samples:0}),F={value:new V1(1,1)},k={value:0},V=new v3({uniforms:{tMap:{value:L.texture},res:F,time:o,flash:h,night:k},transparent:!0,depthWrite:!1,side:K3,vertexShader:Om,fragmentShader:`
 varying vec3 v,n,w;uniform vec2 res;uniform float time,flash,night;uniform sampler2D tMap;
 void main(){
 vec3 d=normalize(cameraPosition-w),N=normalize(n);
 float F=pow(1.-abs(dot(d,N)),3.);
 vec2 co=gl_FragCoord.xy/res;
 vec2 off=vec2(-N.x,N.z-.1)*.01+vec2(.0008,.0016);
 vec4 body=texture2D(tMap,co+off);
 vec3 diff=vec3(texture2D(tMap,co+off*1.11).r,body.g,texture2D(tMap,co+off*.87).b);
 float light=dot(reflect(-d,N),vec3(.83,.47,.32));
 float k=v.x*.72-v.z*.54-.9*sin(time*.58);
 float spec=.26*exp(-k*k*11.)+.092*exp(-k*k*155.)+.62*F;
 vec3 outside=mix(vec3(.58,.74,.98),vec3(.11,.29,.78),night);
 vec3 col=mix(mix(outside,diff,body.a),vec3(.74,.93,1.),.09+F*.47);
 col+=vec3(.58,.83,1.)*spec+pow(max(light,0.),18.)*.33;
 gl_FragColor=vec4(col,.78);
 }`}),D,O=p(),W=!1;new os().load("assets/engine.glb",d1=>{d1.scene.traverse(m1=>{if(!m1.isMesh)return;let x1=A[M.indexOf(m1.material.name)]||A[0],c1=new o2(m1.geometry,x1);m1.name==="cap_glass"&&(D=new o2(m1.geometry,V),D.position.y=.49,D.scale.set(1.022,.77,1.022),D.position.y=.58,D.renderOrder=12,m[2].add(D)),m1.name.startsWith("cap_mark")&&(c1.rotation.y=.14);let[N1]=m1.name.split("_");(N1==="pad"?O:m[{base:0,mid:1,cap:2}[N1]]).add(c1)}),d.forEach(({cap:m1})=>m1.add(O.clone())),W=!0,c.classList.add("loaded")},void 0,()=>c.classList.add("flat"));let B=`
 attribute float u;
 varying float f;
 void main(){f=u;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,K=`
 varying float f;
 uniform float time,offset,power,phase,direction;
 void main(){
 float pos=fract(f*.93+.07-time*.36+offset);
 float spike=smoothstep(.71,.99,pos);
 float activeWave=exp(-pow(abs(f-phase)*5.,2.));
 vec3 col=mix(vec3(.59,.67,.83),vec3(.20,.32,.99),.14+.86*power);
 col=mix(col,vec3(.29,.53,1.),spike);
 col=mix(col,vec3(.09,.42,1.),activeWave);
 gl_FragColor=vec4(col,.18+power*.65+spike*.39);
 }`,G=at((d1,m1)=>{let x1=m1/2,c1=d1.createRadialGradient(x1,x1,0,x1,x1,x1);c1.addColorStop(0,"white"),c1.addColorStop(.12,"#b6eeff"),c1.addColorStop(.28,"#568cff"),c1.addColorStop(.59,"#304cff66"),c1.addColorStop(1,"#2042ff00"),d1.fillStyle=c1,d1.fillRect(0,0,m1,m1)},64);function E(d1,m1,x1,c1){let N1=new W7(d1),S1=new E9(N1,64,x1===0?.021:.011,5,!1),F1=S1.getAttribute("uv"),S=new Float32Array(F1.count);for(let Q=0;Q<S.length;Q++)S[Q]=F1.getX(Q);S1.setAttribute("u",new z2(S,1));let w={time:o,power:{value:0},offset:{value:x1*.048+m1*.1},phase:{value:-1},direction:{value:m1}},I=new o2(S1,new v3({uniforms:w,transparent:!0,depthWrite:!1,vertexShader:B,fragmentShader:K}));l.add(I);let a1=new f9(new I7({map:G,transparent:!0,depthWrite:!1}));l.add(a1),z.push({line:N1,uniforms:w,i:m1,j:x1,spr:a1,tail:c1})}for(let d1=0;d1<6;d1++){let m1=d1<3?-1:1,x1=d1%3-1,c1=m1*(x1===0?5.97:x1===1?4.78:5.28),N1=p(),S1=p();N1.position.set(c1,0,x1*2.87),N1.rotation.y=-.43,l.add(N1),N1.add(S1);let F1=H(N1,C,3.52,.003,.44);H(N1,b,3.23,.001,.39,.14,.18),H(N1,f,2.08,.006,.4),H(S1,qb(d1),.83,.411,1),d.push({pad:N1,cap:S1,halo:F1});for(let S=-3;S<=3;S++){let w=S*.083,I=x1*2.87+w,a1=[x(m1*1.24,.25,x1*.78+w),x(m1*2.5,.22,x1*1.05+w),x(m1*3.8,.19,I-.26*x1),x(c1,.18,I)];x1||(a1[2]=x(m1*4.32,.18,I));let Q=[x(c1,.18,I),x(c1+m1*1.5,.14,I),x(9*m1,.09,I+x1*.83+w*.86),x(15*m1,.04,I+x1*1.28+w*2)];d1<3&&(a1.reverse(),Q.reverse()),E(a1,d1,S,!1),E(Q,d1,S,!0)}}let u1=0,M1=0,q1=0,Y=0,g1=0,w1=!0,_1=0,p1=0,k1,p0,T1=!0,X1=new V1,Z1=new B9;function B1(d1){let m1=i.getBoundingClientRect();return X1.x=(d1.clientX-m1.left)*2/m1.width-1,X1.y=1-(d1.clientY-m1.top)*2/m1.height,Z1.setFromCamera(X1,n),Z1.intersectObjects([...d.map(x1=>x1.cap),...m],!0)[0]?.object}function d0(d1){let m1=B1(d1);if(!m1)return-1;for(;m1&&m1.parent!==l;)m1=m1.parent;return m1===u?6:d.findIndex(x1=>x1.pad===m1)}i.addEventListener("pointermove",d1=>{u1=d1.clientX/innerWidth-.5,M1=d1.clientY/innerHeight-.5,d1.pointerType==="mouse"&&(t.hover=d0(d1),i.style.cursor=t.hover===-1?"default":"pointer")}),i.addEventListener("pointerleave",()=>{t.hover=-1,u1=M1=0}),i.addEventListener("click",d1=>{let m1=d0(d1);m1!==-1&&a(m1)});let s0=()=>{k1=c.clientWidth,p0=c.clientHeight,!(!k1||!p0)&&(r.setPixelRatio(v.min(1.65,devicePixelRatio,2e3/k1)),r.setSize(k1,p0,!1),n.aspect=k1/p0,L.setSize(i.width,i.height),F.value.set(i.width,i.height),T1=!0)};new ResizeObserver(s0).observe(c),s0(),new IntersectionObserver(([d1])=>w1=d1.isIntersecting).observe(c),i.addEventListener("webglcontextlost",()=>c.classList.add("flat")),i.addEventListener("webglcontextrestored",()=>{T1=!0,c.classList.remove("flat")});let X=document.createElement("div");X.className="cargo glass",X.hidden=!0,c.appendChild(X);let $1="";function G0(d1,m1){let x1=d1<.41,c1=d1>.59,N1=z.find(a1=>a1.i===(x1?t.src:t.dst)&&!a1.j&&!a1.tail),S1=x1?d1/.41:c1?(d1-.59)/.41:0,F1=x1||c1?N1.line.getPointAt(v.min(1,v.max(0,S1))):x(0,.45,0);F1.y+=.89+v.sin(v.PI*S1)*.86;let S=F1.project(n),w=x1?t.label:c1?t.ship:t.count+" action items";$1!==w&&($1=w,X.textContent=w);let I=v.min(k1-(m1?122:106),v.max(m1?122:106,(S.x+1)*k1*.5));X.style.transform="translate3d("+I+"px,"+v.max(55,(1-S.y)*p0*.5-28)+"px,0) translate(-50%,-50%)",X.hidden=!1}let y0="",h0=-1,z0=(d1,m1,x1)=>d1+(m1-d1)*(1-v.exp(-B0*x1)),B0=0;function P(d1){if(requestAnimationFrame(P),!w1||!W||document.hidden||!k1||d1-_1<16||document.querySelector("dialog[open]"))return;let m1=t.play,x1=t.dark,c1=t.stage,N1=c1>0&&c1<4,S1=[m1,c1,t.src,t.dst,t.zoom,t.explode,x1,t.hover].join("-");if(s&&y0===S1&&!T1)return;y0=S1,T1=!1,B0=s?1:v.min(.055,(d1-_1)*.001),_1=d1,p1+=s?0:B0,o.value=p1,h.value=z0(h.value,N1?1:0,5);let F1=t.zoom,S=t.focus||0;Y=z0(Y,s?0:u1,3),g1=z0(g1,s?0:M1,3);let w=innerWidth<=740,I=v.max(17.8/(n.aspect*2),4.04)/v.tan(n.fov*v.PI/360),a1=.648+F1*.054+.035*g1+(w?.15:0),Q=s?0:.046*v.sin(p1*.35)+Y*.12+F1*.073+h.value*.075*v.sin(m1*6.28);w&&(I=v.max(8.64,4.35*n.aspect)/v.tan(n.fov*v.PI/360)/n.aspect);let v1=.3+F1*.21,f1=x(0,v1,0);n.position.copy(f1).add(x(v.sin(Q)*v.cos(a1),v.sin(a1),v.cos(Q)*v.cos(a1)).multiplyScalar(I*(1+.092*F1-.093*h.value*v.sin(v.PI*m1)))),n.lookAt(f1),n.updateProjectionMatrix(),n.updateMatrixWorld(),w?u.scale.setScalar(1.18):u.scale.setScalar(1),u.rotation.y=-.62+.12*v.sin(.42*p1)+F1*.41+h.value*.21+h.value*.62*v.sin(v.PI*m1);let U=v.min(1,t.explode+h.value*.87+(t.hover===6?.44:0));m[2].position.y=z0(m[2].position.y,.098+.045*v.sin(p1*1.55)+U*.72,6),m[1].position.y=z0(m[1].position.y,.041+.025*v.sin(p1*1.55)+U*.39,6);for(let J=0;J<6;J++){let{pad:l1,cap:C1,halo:T}=d[J],$=J===t.src||J===t.dst;C1.position.y=z0(C1.position.y,($?.14:0)+.02*(1+v.sin(p1*2+J))+(t.hover===J?.31:0),8),T.material.opacity=z0(T.material.opacity,$?.86:.04,5),l1.rotation.y=z0(l1.rotation.y,(t.hover===J?-.15:-.44)+.1*F1,6)}for(let J of z){let{i:l1,j:C1,line:T,spr:$,uniforms:r1}=J,n1=l1===t.src||l1===t.dst,z1=l1<3?m1/.41:(m1-.59)/.41,s1=z1>=0&&z1<=1&&!J.tail,o1=n1?N1?s1?1:.35:.89:N1?.005:.065;r1.power.value=z0(r1.power.value,o1,8),r1.phase.value=s1&&n1?z1:-1;let t1=N1&&s1&&n1?v.max(0,v.min(1,z1+.03*C1)):(p1*(.18+.024*v.cos(l1))+.15*l1+v.cos(C1*7.8+l1)*.028+.3)%1;$.position.copy(T.getPointAt(t1)),$.scale.setScalar((.11+.21*o1)*(N1&&s1?1.75:1)),$.material.opacity=o1*(C1===0?1:.49)}N1&&!s?G0(m1,w):X.hidden=!0,k.value=x1?1:0,D&&(D.position.y=.58+U*.27,D.visible=!1,r.setRenderTarget(L),r.render(l,n),r.setRenderTarget(null),D.visible=!0),r.render(l,n)}requestAnimationFrame(P)}var sl=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];var cl=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var il=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var rl=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var ll=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var nl=[["path",{d:"M12 8V4H8"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2"}],["path",{d:"M2 14h2"}],["path",{d:"M20 14h2"}],["path",{d:"M15 13v2"}],["path",{d:"M9 13v2"}]];var ol=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];var hl=[["path",{d:"M12 16v5"}],["path",{d:"M16 14v7"}],["path",{d:"M20 10v11"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18v3"}],["path",{d:"M8 14v7"}]];var ul=[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]];var ml=[["path",{d:"M20 6 9 17l-5-5"}]];var pl=[["path",{d:"m6 9 6 6 6-6"}]];var dl=[["path",{d:"m9 18 6-6-6-6"}]];var vs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];var gl=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var vl=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];var fs=[["path",{d:"M12 13v8"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"m8 17 4-4 4 4"}]];var fl=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var zl=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var zs=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]];var xs=[["path",{d:"M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m14 20 2 2 4-4"}]];var xl=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["circle",{cx:"11.5",cy:"14.5",r:"2.5"}],["path",{d:"M13.3 16.3 15 18"}]];var Ml=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];var bl=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 12v6"}],["path",{d:"m15 15-3-3-3 3"}]];var wl=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}]];var Cl=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var yl=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var Al=[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}]];var Ms=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var _l=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];var Sl=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];var Ll=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];var Hl=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];var El=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]];var Tl=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Vl=[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"}]];var kl=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Fl=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];var Rl=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Dl=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Pl=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];var Zl=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Bl=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];var Il=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var bs=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var Nl=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Ol=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var Ul=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var ws=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var Gl=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var ql=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2"}]];var Wl=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Wb={ChevronDown:pl,ArrowUpRight:rl,ArrowRight:il,Menu:Hl,LayoutDashboard:_l,Workflow:ql,ChartNoAxesCombined:hl,Sparkles:bs,Play:Rl,Maximize2:Ll,Plus:Dl,Check:ml,FileText:Ml,Calendar:ol,Inbox:Al,Mail:Sl,MessagesSquare:El,CheckCheck:ul,Layers:Ms,Upload:Ul,FileUp:bl,SlidersHorizontal:Il,X:Wl,ChevronRight:dl,Send:Bl,Download:zl,Clock3:vl,Pause:kl,RotateCcw:Zl,ArrowUp:ll,ArrowDown:sl,Trash2:Ol,CircleCheck:vs,Copy:fl,FileSearch:xl,FolderOpen:yl,Bot:nl,Users:Gl,Flag:Cl,FileCheck2:xs,RefreshCw:Pl,CloudUpload:fs,File:wl,ClipboardList:gl,Pencil:Fl,Ellipsis:zs,Paperclip:Vl,Sun:Nl,Moon:Tl,ArrowLeft:cl,UserRound:ws},E1=(c,t=document)=>t.querySelector(c),u8=(c,t=document)=>[...t.querySelectorAll(c)],_0=c=>String(c).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),u0=c=>`<svg data-name="${c}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Wb[c].map(([t,e])=>"<"+t+" "+Object.entries(e).map(([a,s])=>a+'="'+s+'"').join(" ")+"/>").join("")}</svg>`,tn=c=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${c.path}"/></svg>`,Xm=[gs,ps,ds,Zm,Bm,ms];E1("#brands").innerHTML=Xm.map((c,t)=>'<button data-act="integration:'+t+'" title="Preview a '+c.title+' draft">'+tn(c)+(t===5?"asana":c.title)+"</button>").join("");u8("[i]").forEach(c=>c.outerHTML=u0(c.getAttribute("i")));var g4=matchMedia("(prefers-reduced-motion:reduce)").matches;E2.registerPlugin(Q1);var B6=new zn({smoothWheel:!g4,lerp:.108,anchors:!0,allowNestedScroll:!0});B6.on("scroll",Q1.update);E2.ticker.add(c=>B6.raf(c*1e3));E2.ticker.lagSmoothing(0);var Hs=[["Launch planning","Product teams","Turn a meeting transcript into assigned tasks and a launch update.","Calendar","MessagesSquare","Launch meeting.txt","Launch meeting","We agreed to launch the mobile app on May 16. Beta access stays private until review.",["Polish the onboarding screens","Maya Chen","May 09"],["Run the accessibility review","Eli Brooks","May 12"],["Prepare the launch email","Ava Reed","May 14"]],["Creative review","Design studios","Collect feedback from a client brief and build a design review checklist.","Layers","CheckCheck","Studio brief.txt","Studio brief","The client approved the midnight palette for the new identity. The product page needs a clearer mobile layout before approval.",["Update the mobile prototype","Noah Jones","Jun 03"],["Export the new brand assets","Eli Brooks","Jun 05"],["Send the preview for approval","Zoe Mills","Jun 06"]],["Support triage","Customer support","Extract requests from a support thread and draft a handoff for engineering.","Inbox","Mail","Support thread.txt","Support thread","Customers cannot export large workspaces on mobile. The support team confirmed the issue on two devices. Engineering will investigate.",["Reproduce the export issue","Ivy Shah","Jul 17"],["Check mobile memory usage","Kai Fox","Jul 18"],["Share a customer update","Maya Chen","Jul 19"]]],en=["Free","Pro","Team"],H0=E1("#app"),R3=E1("#modal"),jm=E1("#sample"),ct="Alex",it="Free",e4="overview",M3=-1,I6=!1,jl,l8=0,Xb=0,Yl=0,g5=0,a4="",h2="",d8=[],jb="",R0=[],C0,D3=[],ys="",Z6=7,Y5=[],S2=0,L0=["review","assign","draft"],Xl={review:["FileSearch","Review decisions","Highlight the main points from the document."],assign:["Users","Collect action items","List open tasks, owners and due dates."],risk:["Flag","Check for gaps","Flag tasks without an owner or due date."],draft:["MessagesSquare","Compose update","Prepare a concise team handoff."]},an=["Notion page","Drive document","Linear project","Dropbox note","GitHub issue","Asana project"];function s4(c){Y5.unshift([new Date,c]),Y5=Y5.slice(0,50)}function sn(c){let t=Hs[c],e=t.slice(8).map(([a,s,i])=>s+" will "+a.charAt(0).toLowerCase()+a.slice(1)+" by "+i+".");return{id:c,name:t[5],title:t[6],summary:t[7],source:[t[7],...e].join(`
`),items:t.slice(8).map(([a,s,i])=>({name:a,owner:s,date:i,done:!1}))}}function nt(c){C0=c,R0=c.items,d8=[],jb="",ys="",B4()}function B4(){Yl++,g5=0,a4="",h2=""}D3=Hs.map((c,t)=>sn(t));nt(D3[0]);var Z0=(c,t,e="btn dark")=>`<button class="${e}" data-act="${c}">${t}</button>`,Q3=(c,t,e)=>`<button data-act="${c}" title="${e}" aria-label="${e}" class="icon">${u0(t)}</button>`,Ym=Q3("close","X","Close"),Yb=[["What can I try in the demo?","Explore three example documents, inspect their source text, edit tasks, ask questions and rearrange workflow steps. You can also try a file from your own device."],["Does Aeris use a live AI model?","This is an interactive product concept. Sample documents have curated results. Your files use local sentence matching, pattern detection and extractive summaries. Review every result before using it."],["What happens to my files?","Text is processed in this browser tab. Files and results stay in memory until you clear the session or reload. Only your optional workspace nickname and plan are stored locally. Use non-sensitive samples."],["Which formats can I use?","Choose a TXT, CSV, Markdown or text-based PDF up to 5 MB. The demo reads up to 20 pages or 60,000 characters. Scanned documents require OCR elsewhere. English works best."],["Can I connect my team\u2019s tools?","Integration previews show a draft for a chosen destination. No messages are sent, no third-party accounts are connected and nothing is billed. You can copy or download the output."]];E1("#questions").innerHTML=Yb.map(([c,t])=>`<details><summary>${c}${u0("Plus")}</summary><p>${t}</p></details>`).join("");E1("#examples").innerHTML=Hs.map(([c,t,e,a,s],i)=>`<button data-act="case:${i}" class="card"><div class="flowPic" style="--hue:${["#234db45c","#4932b255","#0c70a15c"][i]}">${u0(a)}<div class="wire"></div>${u0("Sparkles")}<div class="wire"></div>${u0(s)}</div><h3>${c}</h3><p>${e}</p><span>Try workflow &nbsp; ${u0("ArrowRight")}</span></button>`).join("");function Km(c){u8("#billing button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.act==="cycle:"+c)),E1("#prices").innerHTML=en.map((t,e)=>`<div class="card ${e===1?"focus":""}"><h3>${t}</h3><p><strong style="color:white">$${[0,15,30][e]*(c==="year"?.8:1)}</strong> / seat per month</p><p>${e===0?"Personal workspace":c==="year"?"Billed yearly":"Billed monthly"}</p><ul>${[["5 documents a month","Document chat","1 saved workflow"],["100 documents a month","Unlimited workflows","Exportable reports"],["Shared document library","Team permissions","Workspace analytics"]][e].map(a=>"<li>"+u0("Check")+a+"</li>").join("")}</ul>${Z0("signup:"+e,"Try "+t+" plan","btn "+(e===1?"primary":"dark"))}</div>`).join("")}Km("month");var Jm={overview:["LayoutDashboard","Overview"],upload:["FolderOpen","Documents"],ask:["Sparkles","Ask Aeris"],flow:["Workflow","Workflows"],insights:["ChartNoAxesCombined","Analytics"]},Kb=()=>Object.entries(Jm).map(([c,[t,e]])=>Z0("open:"+c,u0(t)+"<span>"+e+"</span>",c===e4?"on":"")).join("");function $m(c,t=!1){return`<div class="shell ${t?"mini":""}"><aside><div class="brand"><img src="assets/mark.svg" alt="">Aeris<span>AI</span></div><nav class="side">${Kb()}</nav><div class="person"><b>${_0(ct[0].toUpperCase())}</b><span>${_0(ct)}<small>${it} workspace</small></span></div></aside><div class="body"><div class="head"><span>Workspace ${u0("ChevronRight")} <strong>${Jm[e4][1]}</strong></span><div class="row"><small class="signal">Demo</small>${t?Q3("open:overview","Maximize2","Open workspace"):Ym}</div></div><div class="scroll">${c}</div></div></div>`}function Qm(c=!1){let t=Array(Z6).fill(0);for(let[l]of Y5){let n=Math.floor((Date.now()-l.getTime())/6e4);n>=0&&n<Z6&&t[Z6-n-1]++}let e=500,a=c?100:172,s=t.map((l,n)=>[e*n/(t.length-1),a-(a-14)*l/Math.max(5,...t)]),i=c?"min":"full",r="M0 "+s[0][1]+s.slice(1).map(([l,n],o)=>{let[h,p]=s[o],u=(h+l)/2;return" C"+u+" "+p+" "+u+" "+n+" "+l+" "+n}).join("");return`<div class="chart"><svg preserveAspectRatio="none" viewBox="0 0 500 ${a+6}" role="img" aria-label="Activity trends, ${t.join(", ")}"><defs><linearGradient id="${i}G" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#597bff" stop-opacity=".56"/><stop offset="1" stop-color="#5475fc" stop-opacity="0"/></linearGradient></defs>${[0,1,2,3].map(l=>'<path d="M0 '+(a*l/3+4)+'h500" stroke="#ffffff15" stroke-dasharray="4 4"/>').join("")}<path d="${r} V${a} H0 Z" fill="url(#${i}G)"/><path d="${r}" fill="none" stroke="#799aff" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><div class="row">${(Z6===7?["\u22126m","\u22125m","\u22124m","\u22123m","\u22122m","\u22121m","Now"]:["\u221229m","\u221220m","\u221210m","Now"]).map(l=>"<small>"+l+"</small>").join("")}</div></div>`}function Jb(){return R0.map((c,t)=>`<div class="task ${c.done?"checked":""}"><button class="check" aria-label="Toggle task ${t+1}" aria-pressed="${c.done}" data-act="check:${t}">${c.done?u0("Check"):""}</button><button class="taskname" data-act="edit:${t}">${_0(c.name)}</button><span class="by"><b class="avatar c${t%3}">${_0(c.owner.split(" ").map(e=>e[0]).join("").slice(0,2))}</b>${_0(c.owner)}</span><small>${_0(c.date)}</small>${Q3("edit:"+t,"Pencil","Edit task")}</div>`).join("")||"<p>No tasks detected. Add an action item to get started.</p>"}function tp(c){return`<div class="row dashTitle"><div><h3>${c?_0(C0.title)+" workspace":_0(C0.title)}</h3><p>${c?"Review your notes and what comes next.":_0(C0.name)+" \xB7 "+(C0.id<3?"Sample analysis":"Local extraction")}</p></div>${Z0("open:upload",u0("Plus")+" Add document","btn primary")}</div>
 <div class="duo"><section class="block report"><div class="row"><h4>${u0("Sparkles")} Aeris summary</h4>${Z0("source","Source "+u0("ArrowUpRight"),"link")}</div><p>${_0(C0.summary)}</p>${Z0("open:ask",u0("MessagesSquare")+" Ask about this document","link")}</section>
 <section class="block"><div class="row"><h4>Session activity</h4>${Z0("open:insights",Z6+" min "+u0("ArrowUpRight"),"link")}</div>${Qm(!0)}</section></div>
 <section class="block list"><div class="row"><h4>Action items <small>${R0.filter(t=>t.done).length} / ${R0.length}</small></h4>${Z0("edit:new",u0("Plus")+" Add task","link")}</div>${Jb()}</section>
 <div class="row tail"><small>Simulated AI \xB7 Review before sharing</small>${Z0("open:flow","Build workflow "+u0("ArrowRight"),"btn primary")}</div>`}function $b(){return`<h3>Documents</h3><p>Try a sample or analyze your own file in this tab.</p>
<label id="filedrop"><input type="file" id="file" accept=".txt,.md,.pdf,.csv" aria-label="Choose document">${u0("CloudUpload")}<strong>Drop a file or <em>browse files</em></strong><small>TXT, MD, CSV or text PDF \xB7 5 MB max \xB7 first 20 pages or 60k characters</small></label>
<p id="note" role="status">${_0(ys)}</p><small>Local processing only. No OCR or live AI. Use non-sensitive sample files.</small>
<div class="block list"><div class="row"><h4>In this session</h4>${Z0("clear","Reset session","link")}</div>${D3.map((c,t)=>Z0("pick:"+t,u0("FileText")+"<span>"+_0(c.name)+"</span><small>"+(c.id<3?"Sample":"Local")+"</small>"+u0("ChevronRight"),"fileRow")).join("")}</div>`}function Qb(){return`<h3>Ask Aeris</h3><div class="row"><p>${_0(C0.name)} \xB7 Simulated answers from your document</p>${Z0("source","Source \u2197","link")}</div>
<div id="thread" aria-live="polite"><div class="answer">${u0("Sparkles")} I found ${R0.length} action items. Ask about a deadline, an owner, or a phrase from the document.</div>${d8.map(([c,t])=>'<div class="bubble">'+_0(c)+'</div><div class="answer">'+u0("Sparkles")+" "+_0(t)+"</div>").join("")}</div>
<div class="prompts">${["Summarize this","Who owns each task?","Show deadlines"].map((c,t)=>Z0("prompt:"+t,c,"chip")).join("")}</div>
<form id="chat"><input required maxlength="450" aria-label="Question" placeholder="Ask about this document\u2026" autocomplete="off"><button aria-label="Send question" class="btn primary">${u0("Send")}</button></form>
<div class="row tail">${Z0("open:overview","\u2190 Review tasks","link")}${Z0("open:flow","Build workflow "+u0("ArrowRight"),"link")}</div>`}function ep(c){if(c=c.trim(),!c)return;let t=C0.source.split(/\n|(?<=[.!?])\s+/).filter(Boolean),e=c.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(r=>r.length>2&&!["who","the","are","does","what","when","tell","this","with","how","will","and","for","about","was","did","have"].includes(r)),a=R0.filter(r=>r.owner!=="Unassigned"&&r.owner.toLowerCase().split(/\s+/).some(l=>e.includes(l))),s=t.map((r,l)=>[r,l,e.filter(n=>r.toLowerCase().includes(n)).length]).filter(r=>r[2]).sort((r,l)=>l[2]-r[2]).slice(0,3),i=/summar|overview|brief|decision|요약/i.test(c)?C0.summary:/owner|owns|tasks?|action items|deadline|dates?|due|담당|마감/i.test(c)?R0.map(r=>r.owner+" \xB7 "+r.name+" \u2014 "+r.date).join(`
`):s.map(([r,l])=>"[Passage "+(l+1)+"] "+r.slice(0,340)).join(`
`);a.length&&(i=a.map(r=>r.owner+" \xB7 "+r.name+" \u2014 "+r.date).join(`
`)),d8.push([c,i||"I couldn\u2019t find a match. Try a keyword from the source or check the action items."]),s4("Question answered"),K5()}function tw(){let c=a4==="busy";return`<h3>Workflow builder</h3><p>${_0(C0.name)} \xB7 Edit the sequence, then run a simulation.</p>
 <div class="flowarea"><div class="node"><span class="symbol">${u0("FileText")}</span><div><strong>Document ready</strong><p>${_0(C0.name)}</p></div></div>
 ${L0.map((t,e)=>{let[a,s,i]=Xl[t];return`<div class="node ${g5>e?"ok":c&&g5===e?"busy":""}"><span class="symbol">${u0(g5>e?"CircleCheck":a)}</span><div><strong>${s}</strong><p>${i}</p></div><div class="tools">${e?Q3("up:"+e,"ArrowUp","Move up"):""}${e<L0.length-1?Q3("down:"+e,"ArrowDown","Move down"):""}${Q3("remove:"+e,"Trash2","Remove step")}</div></div>`}).join("")}
 <div class="node"><span class="symbol">${tn(Xm[S2])}</span><label>Draft destination<select id="dest">${an.map((t,e)=>[0,2,5].includes(e)?"<option "+(S2===e?"selected":"")+' value="'+e+'">'+t+"</option>":"").join("")}</select></label></div></div>
 <div class="row tail"><select id="step" aria-label="Add step" ${L0.length===4?"disabled":""}><option value="">+ Add step</option>${Object.keys(Xl).filter(t=>!L0.includes(t)).map(t=>'<option value="'+t+'">'+Xl[t][1]+"</option>").join("")}</select>
 ${c?Z0("stop","Stop run"):Z0("run",u0("Play")+(a4==="done"?"Run again":"Run workflow"),"btn primary")}</div>
 <small>Preview only \xB7 No accounts connected. Nothing is sent.</small>
 ${h2?`<div class="block output"><div class="row"><h4>${u0("CircleCheck")} Draft ready</h4><div>${Q3("copy","Copy","Copy draft")}${Q3("download","Download","Download draft")}</div></div><textarea id="draft" aria-label="Edit draft">${_0(h2)}</textarea><small role="status" id="copied"></small></div>`:""}`}function cn(){let c=R0.filter(a=>!a.done),t=c.filter(a=>a.owner==="Unassigned"||a.date==="No date"),e={review:`Key points
`+C0.summary,assign:`Action items
`+(c.map(a=>"\u2022 "+a.name+" \u2014 "+a.owner+", "+a.date).join(`
`)||"No tasks pending."),risk:`Needs review
`+(t.map(a=>"\u2022 "+a.name).join(`
`)||"All open items have owners and dates."),draft:`Team update
`+(c.length?"Please check the "+c.length+" open item"+(c.length===1?"":"s")+" for "+C0.title+". Next up, "+c[0].name+".":"The task list is clear. Please review "+C0.title+".")};return an[S2]+" \xB7 "+C0.title+`

`+L0.map(a=>e[a]).join(`

`)}async function ew(){if(!L0.length||a4==="busy")return;B4();let c=Yl;a4="busy",K5();for(let t=0;t<L0.length;t++){if(await new Promise(e=>setTimeout(e,g4?80:620)),c!==Yl)return;g5++,K5()}a4="done",h2=cn(),s4("Workflow completed"),K5(),E1(".output",H0)?.scrollIntoView({block:"nearest",behavior:g4?"instant":"smooth"})}function aw(){return`<h3>Analytics</h3><p>Actions per minute in this tab, updated as you work.</p><div class="block"><div class="row"><h4>Workspace activity</h4><div class="prompts">${[7,30].map(c=>Z0("period:"+c,c+" min","chip "+(c===Z6?"on":""))).join("")}</div></div>${Qm()}</div><div class="stats">${[["Documents",D3.length],["Tasks completed",D3.flatMap(c=>c.items).filter(c=>c.done).length],["Workflow runs",Y5.filter(c=>c[1]==="Workflow completed").length]].map(([c,t])=>'<div class="block"><small>'+c+"</small><h3>"+t+"</h3></div>").join("")}</div><div class="block list"><h4>Recent activity</h4>${Y5.length?Y5.slice(0,6).map(([c,t])=>'<div class="fileRow">'+u0("Clock3")+_0(t)+"<small>"+c.toLocaleTimeString("en-US")+"</small></div>").join(""):"<p>Review a task or run a workflow to see activity here.</p>"}</div>`}var j5,Kl;try{j5=JSON.parse(localStorage.getItem("aerisProfile")),j5?.name&&(ct=j5.name,it=en.includes(j5.plan)?j5.plan:"Free")}catch{}function n8(c){R3.innerHTML=Ym+c,R3.open||R3.showModal(),B6.stop()}function rn(){R3.open||H0.open?B6.stop():B6.start()}R3.onclose=rn;function ot(){let c=e4,t=C0,e=R0;e4="overview",jm.innerHTML=$m(tp(!0),!0),C0=t,R0=e,e4=c}function K5(){let c=E1(".scroll",H0)?.scrollTop||0;H0.innerHTML=(M3>=0?sw():"")+$m({overview:()=>tp(!1),upload:$b,ask:Qb,flow:tw,insights:aw}[e4]()),H0.open||H0.showModal(),rn(),E1(".scroll",H0).scrollTop=c;let t=E1("#thread");t&&(t.scrollTop=t.scrollHeight)}function P4(c){H0.open||(Ss(),p8()),a4==="busy"&&c!=="flow"&&B4(),e4=c,K5(),E1(".scroll",H0).scrollTop=0,location.hash!=="#workspace"&&M3<0&&window.history.replaceState(null,"","#workspace")}function st(c){nt(D3[c]),L0=["review","assign","draft"],S2=[0,5,2][c]||0}function ap(c){let t=R0[c]||{name:"",owner:"",date:""};n8(`<h3>${c==="new"?"Add action item":"Edit action item"}</h3><form id="taskForm" data-id="${c}"><label>Task<input required maxlength="180" name="task" value="${_0(t.name)}"></label><label>Owner<input maxlength="45" name="owner" value="${_0(t.owner)}"></label><label>Due date<input maxlength="24" name="due" placeholder="May 12" value="${_0(t.date)}"></label><div class="row">${c==="new"?"":Z0("delete:"+c,"Remove","link")}<button type="submit" class="btn primary">Save task</button></div></form>`)}function Gm(c,t=!1){Kl=c===void 0?it:en[+c],n8(`<img width="38" src="assets/mark.svg" alt=""><h3>${t?"Open demo workspace":"Try Aeris "+Kl}</h3><p>${t?"Use a local nickname to enter the demo.":"Choose a nickname for this workspace."} No real account, password or payment. Your nickname and plan are saved only on this device.</p><form id="profile"><label>Workspace nickname<input maxlength="26" name="name" required placeholder="Alex" value="${_0(j5?.name||"")}"></label><button class="btn primary">Open workspace ${u0("ArrowRight")}</button></form>${Z0("guest","Continue as guest","link")}`)}var p5;var As=[["overview","01","Start with a launch meeting."],["upload","02","Choose a meeting transcript."],["overview","03","Review key decisions and owners."],["ask","04","Ask who owns each task."],["flow","05","Turn the answers into a workflow."],["flow","06","Generate a team update."],["flow","07","Edit or export the draft."]];function sw(){return`<div class="tourbar"><b>${As[M3][1]} / 07</b><span>${As[M3][2]}</span><div>${M3?Q3("prev","ArrowLeft","Previous step"):""}${Q3("pause",I6?"Play":"Pause",I6?"Play":"Pause")}${M3<6?Q3("next","ArrowRight","Next step"):Z0("takeover","Try it","chip on")}${Q3("close","X","Close overview")}</div></div>`}function r8(c){if(clearTimeout(jl),c<0||c>=As.length)return;M3=c,nt(sn(0)),L0=["review","assign","draft"],S2=0,e4=As[c][0],c===3&&(d8=[["Who owns each task?",R0.map(a=>a.owner+" \xB7 "+a.name+" \u2014 "+a.date).join(`
`)]]),(c===5||c===6)&&(g5=3,a4="done",h2=cn()),c===6&&(I6=!0),H0.classList.add("tour"),K5(),E1(".shell",H0).inert=!0,E1([".report","#filedrop",".list","#thread",".flowarea",".node.ok",".output"][c],H0)?.classList.add("spotlight");let e=E1(".scroll",H0);e.scrollTop=0,c===6?e.scrollTop=e.scrollHeight:c===5&&(e.scrollTop=125),c===2&&innerWidth<750&&E1(".list",H0).scrollIntoView({block:"center"}),g4||E2.from(E1(".scroll",H0),{y:10,opacity:.2,duration:.45}),I6||(jl=setTimeout(()=>r8(c+1),3800))}function sp(){M3<0||(clearTimeout(jl),M3=-1,H0.classList.remove("tour"),C0=p5.d,R0=C0.items,d8=p5.msg,L0=p5.steps,S2=p5.target,h2=p5.out,a4=p5.status,g5=p5.progress,e4=p5.page,I6=!1)}function Es(){H0.close(),sp(),a4==="busy"&&B4(),l8++,rn(),ot(),ht(),location.hash==="#workspace"&&window.history.replaceState(null,"",location.pathname+location.search)}H0.oncancel=c=>{c.preventDefault(),Es()};function cp(){let c=URL.createObjectURL(new Blob([h2],{type:"text/plain;charset=utf-8"})),t=document.createElement("a");t.href=c,t.download="Aeris-draft.txt",t.click(),setTimeout(()=>URL.revokeObjectURL(c),3e3)}function d5(){B4(),H0.open?K5():(nn(),ht())}var ln={menu:()=>E1("nav").classList.toggle("active"),product:()=>{E1("#drop").hidden=!E1("#drop").hidden,E1("[data-act=product]").setAttribute("aria-expanded",!E1("#drop").hidden)},news:()=>n8('<div class="eyebrow">Aeris 1.0</div><h3>From notes to next steps.</h3><p>Explore local document analysis, task editing and workflow drafts in a single interactive demo. AI responses and app connections are simulated.</p>'+Z0("guest","Start with a sample "+u0("ArrowRight"),"btn primary")),login:()=>Gm(void 0,!0),signup:Gm,guest:()=>{R3.close(),P4("overview")},close:()=>R3.open?R3.close():Es(),open:P4,cycle:Km,integration:c=>{S2=+c,B4(),P4("flow")},case:c=>{st(+c),P4("flow")},pick:c=>{st(+c),P4("overview")},edit:ap,delete:c=>{R0.splice(+c,1),s4("Task removed"),R3.close(),d5()},check:c=>{let t=R0[c];t.done=!t.done,s4(t.done?"Task completed":"Task reopened"),d5()},source:()=>n8("<h3>Source document</h3><p>"+_0(C0.name)+"</p><pre>"+_0(C0.source)+"</pre>"),clear:()=>n8("<h3>Reset session?</h3><p>Local documents, draft edits, questions and activity will be cleared. The original examples will return.</p>"+Z0("reset","Reset demo","btn primary")),reset:()=>{l8++,D3=Hs.map((c,t)=>sn(t)),Y5=[],st(0),R3.close(),P4("overview")},prompt:c=>ep(["Summarize this","Who owns each task?","Show deadlines"][c]),up:c=>{c=+c,c>0&&([L0[c],L0[c-1]]=[L0[c-1],L0[c]],d5())},down:c=>{c=+c,c<L0.length-1&&([L0[c],L0[c+1]]=[L0[c+1],L0[c]],d5())},remove:c=>{L0.splice(+c,1),d5()},run:()=>L0.length?ew():n8("<h3>Add a step first</h3><p>Select a step from the menu to build a workflow.</p>"),stop:d5,period:c=>{Z6=+c,K5()},download:cp,copy:async()=>{try{await navigator.clipboard.writeText(h2),E1("#copied").textContent="Copied to clipboard."}catch{E1("#draft").select(),E1("#copied").textContent="Text selected. Use your device\u2019s copy command."}},tour:()=>{p5={d:C0,msg:d8,steps:L0,target:S2,out:h2,status:a4,progress:g5,page:e4},r8(0)},prev:()=>r8(M3-1),next:()=>r8(M3+1),pause:()=>{I6=!I6,r8(M3===6?0:M3)},takeover:()=>{sp(),P4("overview")}};document.addEventListener("click",c=>{let t=c.target.closest("[data-act]"),e=t?.dataset.act;if(c.target.closest(".route")||Ts(),e!=="menu"&&e!=="product"&&E1("#nav").classList.remove("active"),!t)return;c.preventDefault(),jm.contains(t)&&!H0.open&&P4("overview");let[a,s]=e.split(":");ln[a]?.(s)});document.addEventListener("keydown",c=>{c.key==="Escape"&&(Ts(),E1("#nav").classList.remove("active"))});for(let c of[H0,R3])c.addEventListener("click",t=>{if(t.target===c){let e=c.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&(c===H0?Es():c.close())}});document.addEventListener("submit",c=>{let t=c.target;c.preventDefault();let e=a=>t.elements.namedItem(a).value.trim();if(t.id==="chat"&&(ep(E1("input",t).value),E1("#chat input")?.focus()),t.id==="profile"){ct=e("name")||"Alex",it=Kl,j5={name:ct,plan:it};try{localStorage.setItem("aerisProfile",JSON.stringify(j5))}catch{}R3.close(),P4("overview")}if(t.id==="taskForm"){let a=t.dataset.id,s=e("task");if(!s)return;R0[a==="new"?R0.length:+a]={name:s,owner:e("owner")||"Unassigned",date:e("due")||"No date",done:R0[a]?.done||!1},s4("Task saved"),R3.close(),d5()}});document.addEventListener("input",c=>{c.target.id==="draft"&&(h2=c.target.value)});document.addEventListener("change",c=>{let t=c.target;t.id==="step"&&t.value&&(L0.push(t.value),d5()),t.id==="dest"&&(S2=+t.value,d5()),t.id==="file"&&t.files.length&&(rp(t.files[0]),t.value="")});H0.ondragover=c=>{c.preventDefault()};H0.ondrop=c=>{c.preventDefault(),M3<0&&e4==="upload"&&c.dataTransfer.files[0]&&rp(c.dataTransfer.files[0])};function ip(c,t){let e=c.split(/\r?\n|(?<=[.!?])\s+/).map(r=>r.trim()).filter(r=>r.length>3),s=e.filter(r=>/agreed|confirm|decid|focus|summary|launch|schedule|approved|budget|goal|결정|확정|목표/i.test(r)).filter(r=>!/\b(will|should|must|by|needs to)\b|까지/i.test(r)).slice(0,3).join(" ").slice(0,385),i=[];for(let r of e){if(i.length>=20)break;if(!/^(?:[-*•]|task|todo|action|please|send|review|check|build|update|write|submit|create|prepare|assign|test|schedule|deliver|follow up)|\b(will|must|should|needs? to|due|by)\b|담당|기한|까지|예정|마감/i.test(r))continue;let l=r.match(/\b(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2}|(?:mon|tues|wednes|thurs|fri|satur|sun)day|tomorrow|today)\b|\d{1,2}월\s*\d{1,2}일/i)?.[0]||"No date",n=r.match(/(?:^|[-*•]\s*)([A-Z][a-z]+(?: [A-Z][a-z]+)?) (?:will|must|should|needs? to)\b/)?.[1]||r.match(/(?:@|owner[: ]+|담당[: ]+)([\p{L}\d_-]+)/iu)?.[1]||"Unassigned",o=r.replace(/^[-*•]\s*/,"").replace(/[.。]$/,"");n==="Unassigned"&&(n=o.match(/^([가-힣]{2,5})(?:님)?(?:은|는|이|가) /u)?.[1]||"Unassigned"),n!=="Unassigned"&&o.startsWith(n)&&(o=o.slice(n.length).replace(/^(?:님)?(?:은|는|이|가)?\s*(?:(?:will|must|should|needs? to)\s+)?/i,"")),l!=="No date"&&(o=o.replace(l,"").replace(/(?:\s+(?:by|due|on)\s*$)|(?:^까지\s*)/i,"").trim()),o=o.replace(/(?:@|owner[: ]+|담당[: ]+)[\p{L}\d_-]+/iu,"").replace(/\s+/g," ").trim()||r,i.push({name:(o[0].toUpperCase()+o.slice(1)).slice(0,165),owner:n,date:l,done:!1})}return{id:3+Xb++,name:t,title:t.replace(/\.[^.]*$/,"").slice(0,55),source:c,summary:s||(i.length?i.length+" action items identified. Check the assignments and deadlines.":c.slice(0,260)),items:i}}async function rp(c){let t=++l8;function e(a){l8===t&&(ys=a,E1("#note")&&(E1("#note").textContent=a))}if(c.size>5*1024*1024)return e("Choose a file smaller than 5 MB.");if(!/\.(txt|md|csv|pdf)$/i.test(c.name))return e("Please choose a TXT, CSV, MD or PDF file.");e("Reading your document locally\u2026");try{let a="";if(/\.pdf$/i.test(c.name)){let i=await import("./assets/pdf.min.mjs");i.GlobalWorkerOptions.workerSrc=new URL("assets/pdf.worker.min.mjs",document.baseURI).href;let r=await i.getDocument({data:await c.arrayBuffer(),isEvalSupported:!1}).promise;try{for(let l=1;l<=Math.min(20,r.numPages)&&a.length<6e4&&l8===t;l++){let n=await r.getPage(l),o=await n.getTextContent();a+=o.items.map(h=>(h.str||"")+(h.hasEOL?`
`:" ")).join("")+`
`}}finally{await r.destroy()}}else a=await c.text();if(!a.trim())return e("No readable text found. Try a text-based file.");if(e("Finding decisions, owners and deadlines\u2026"),await new Promise(i=>setTimeout(i,g4?0:780)),l8!==t)return;let s=ip(a.slice(0,6e4),c.name);D3.push(s),s4("Document analyzed"),e4==="upload"&&H0.open?(st(D3.length-1),Es(),h8(!1,!0)):ys="Your document is ready."}catch{e("Unable to read this document. Try an unlocked PDF or a TXT file.")}}function lp(){location.hash==="#demo"&&!H0.open&&h8(!0),location.hash==="#workspace"&&!H0.open&&P4("overview")}var V2={src:1,dst:4,stage:0,play:0,hover:-1,zoom:0,explode:0,dark:!1},N6=E1("#notes"),Z4=E1("#result"),Jl=E1("#lab"),np=u8(".route"),rt=E1("#stage"),o8=E1("#engine"),op=[1,0,2],$l=[0,2,5],lt=!1,t4=!1,hp=null,Cs=0,Ql=!1,_s=!1;S2=2;function up(c){document.documentElement.dataset.theme=c?"dark":"light",V2.dark=c,E1("#theme").innerHTML=u0(c?"Sun":"Moon"),E1("#theme").setAttribute("aria-pressed",c),E1("meta[name=theme-color]").content=c?"#050917":"#f6f8fd";try{localStorage.setItem("aerisV2Theme",c?"dark":"light")}catch{}}var mp=!1;try{mp=localStorage.getItem("aerisV2Theme")==="dark"}catch{}up(mp);function P6(c){Cs=+c,u8("#columns section").forEach((t,e)=>t.classList.toggle("selected",e===Cs)),u8("#subtabs button").forEach((t,e)=>{t.classList.toggle("selected",e===Cs),t.setAttribute("aria-pressed",e===Cs)})}function Ts(){u8(".route ul").forEach(c=>c.hidden=!0)}var qm=c=>'<span style="display:inline-flex;color:'+(c===3?"var(--fg)":al[c])+'">'+tn(D6[c])+"</span>";function cw(){np.forEach((c,t)=>{let e=t?V2.dst:V2.src;c.innerHTML=Z0("route:"+t,qm(e)+(e===1?"Docs":e===0?"Drive":D6[e].title)+u0("ChevronDown"),"routeMain")+"<ul hidden>"+[0,1,2].map(a=>{let s=a+t*3;return"<li>"+Z0("tile:"+s,qm(s)+D6[s].title+(s===e?" \u2713":""),"")+"</li>"}).join("")+"</ul>"}),E1("#outputName").textContent=an[S2]+" draft"}function g8(c="No tasks detected. Add one manually or paste a sentence such as \u201CAlex will review the proposal by Friday.\u201D"){E1("#counter").textContent="Action items"+(R0.length?" \xB7 "+R0.length:""),E1("#items").innerHTML=R0.map((t,e)=>`<div class="item"><button data-act="flip:${e}" class="check" aria-label="Toggle task ${e+1}" aria-pressed="${t.done}">${t.done?u0("Check"):""}</button><button data-act="edit:${e}">${_0(t.name)}<small>${_0(t.owner)} \xB7 ${_0(t.date)}</small></button></div>`).join("")||"<p>"+c+"</p>"}function nn(){L0.length||(L0=["review","assign","draft"]);let c=cn(),t=R0.filter(a=>!a.done),e=S2===2?"# "+C0.title+`

`+(L0.includes("assign")?t.map(a=>"- [ ] "+a.name+" \xB7 "+a.owner+" \xB7 "+a.date).join(`
`)+`

`:"")+c.split(`

`).slice(1).filter(a=>!a.startsWith("Action items")).join(`

`):S2===5&&L0.includes("assign")?`Task,Assignee,Due date
`+t.map(a=>[a.name,a.owner,a.date].map(s=>'"'+s.replaceAll('"','""')+'"').join(",")).join(`
`)+`

`+c.split(`

`).slice(1).filter(a=>!a.startsWith("Action items")).join(`

`):c;h2=e,a4="done",g5=L0.length,Z4.value=e,E1("#exports").hidden=!1}function d4(c){E1("#state").textContent=c}function m8(){E1("#runline").innerHTML=t4?Z0("cancel","Stop","btn dark"):Z0("try",u0("Play")+(h2?"Run again":"Run workflow"),"btn primary"),Jl.toggleAttribute("data-busy",t4),Z4.readOnly=N6.readOnly=t4,E1(".fan").classList.toggle("live",t4)}function ht(){C0.id<3&&(V2.src=op.indexOf(C0.id)),$l.includes(S2)||(S2=2,B4()),V2.dst=3+$l.indexOf(S2),lt=!1,N6.value=C0.source,cw(),g8(),P6(h2?2:0),Z4.value=h2,E1("#exports").hidden=!h2,E1("#indicator").textContent=h2?"Draft ready":"Ready",d4(h2?"Saved in this tab":"Edit the notes or run the sample"),m8(),ot()}function p8(){if(!lt)return;let c=N6.value.trim();if(!c)return;let t=ip(c,"My notes.txt");C0.custom?D3.splice(D3.indexOf(C0),1,t):D3.push(t),t.custom=!0,nt(t),lt=!1,s4("Notes analyzed"),g8()}var Wm;N6.oninput=()=>{clearTimeout(Wm),Wm=setTimeout(()=>{!lt||t4||!N6.value.trim()||H0.open||(p8(),g8(),ot(),d4(R0.length+" tasks detected \xB7 preview ready"),E1("#indicator").textContent="Analyzed",V2.play=0,V2.stage=0)},480),lt=!0,B4(),E1("#items").innerHTML="<p>Run your notes to extract action items.</p>",E1("#counter").textContent="Action items",Z4.value="",E1("#exports").hidden=!0,E1("#indicator").textContent="Edited",d4("Input changed"),m8()};Z4.oninput=()=>{h2=Z4.value,E1("#exports").hidden=!h2,d4("Draft edited locally")};function Ss(){t4&&(hp?.kill(),t4=!1,V2.stage=V2.play=0,m8(),d4("Stopped \xB7 ready to retry"),E1("#indicator").textContent="Ready",g8(),E1("#progress div").style.width="0")}function pp(c){if(c===6){ln.explode();return}Ss(),c<3?(p8(),nt(D3[op[c]]),V2.src=c,s4("Sample selected")):(p8(),S2=$l[c-3],V2.dst=c,B4(),s4("Destination changed")),ht(),V2.zoom<.5&&h8(),c>=3&&dp()}function dp(){if(t4)return;if(!N6.value.trim()){P6(0),d4("Add notes first"),N6.focus();return}p8(),B4(),t4=!0,P6(0),m8(),Ts(),E1("#exports").hidden=!0;let c=V2,t=["Reading notes","Finding owners","Preparing draft","Draft ready"];c.label=C0.name,c.count=R0.filter(l=>!l.done).length,c.ship=(c.count?c.count+" tasks":"Update")+" \u2192 "+D6[c.dst].title;let e=D6[c.dst].title;function a(l){c.stage=l+1,d4(l===3?"Local preview \xB7 nothing sent":t[l]),E1("#indicator").textContent=t[l]}a(0),c.play=0,Z4.value="",E1("#items").innerHTML="<p>Reading "+_0(C0.name)+"\u2026</p>";let s=E1("#progress div"),i={f:0},r=g4?.26:5.15;hp=E2.timeline().to(i,{f:1,duration:r,ease:"none",onUpdate:()=>{c.play=i.f,s.style.width=i.f*100+"%",i.f>.41&&c.stage===1&&(a(1),P6(1),g8(),g4||E2.fromTo("#items .item",{opacity:0,x:-9},{opacity:1,x:0,stagger:.05,duration:.23,clearProps:"opacity,transform"})),i.f>.59&&c.stage===2&&(a(2),P6(2),Z4.value="Formatting for "+e+"\u2026")},onComplete:()=>{a(3),t4=!1,nn(),P6(2),m8(),s4("Workflow completed"),ot(),g4||E2.fromTo(Z4,{opacity:.28,y:6},{opacity:1,y:0,duration:.36})}})}var gp=0;function h8(c=!1,t=!1){let e=E1("#pin").offsetHeight,a=rt.offsetTop,s=a+rt.offsetHeight-e,i=()=>{Ql=!1,t&&dp()};if(_s){gp=1,Ls(1),B6.scrollTo(a,{immediate:!0}),i();return}if(Math.abs(scrollY-s)<3){i();return}Ql=t,B6.scrollTo(s,{immediate:c||g4,force:!0,duration:.78,lock:!0,onComplete:i})}function Ls(c){let t=innerWidth<=740,e=E1("#pin").offsetHeight,a=E2.utils.clamp(0,1,c);V2.zoom=a;let s=E1("#pin .intro"),i=Jl.offsetHeight,l=e-(t?.02:.034)*e-i-E1("#console").offsetHeight-(t?10:14),n=l-E1(".bar").offsetHeight,o=Math.min(1.07,(n+6)/o8.offsetHeight);E2.set(o8,{y:a*(E1(".bar").offsetHeight+n*.5-o8.offsetTop-o8.offsetHeight/2),scale:1+(o-1)*a}),E2.set(s,{autoAlpha:Math.max(0,1-2.45*a),y:-a*135,scale:1-a*.12}),E2.set("#bottomhint",{autoAlpha:Math.max(0,1-a*3)}),E2.set("#console",{y:a*(l-E1("#console").offsetTop)}),E2.set(Jl,{y:(1-a)*(i+.07*e),autoAlpha:E2.utils.clamp(0,1,(a-.32)*1.9)})}function on(){if(_s=innerHeight<=580,_s){Ls(gp);return}Ls(Math.min(1,Math.max(0,(scrollY-rt.offsetTop)/(rt.offsetHeight-E1("#pin").offsetHeight))))}Object.assign(ln,{theme:()=>up(!V2.dark),playground:()=>h8(),try:()=>{!t4&&!Ql&&h8(!1,!0)},view:P6,explode:()=>{let c=V2;c.explode=1-c.explode,E1("#explode").setAttribute("aria-pressed",c.explode===1),E1("#explode").innerHTML=u0("Layers")+(c.explode?"Assemble":"Explode view")},tile:c=>pp(+c),route:c=>{let t=E1("ul",np[c]),e=t.hidden;Ts(),t.hidden=!e},cancel:Ss,flip:c=>{t4||(R0[c].done=!R0[c].done,s4(R0[c].done?"Task completed":"Task reopened"),g8(),nn(),m8(),ot(),d4("Draft updated"),E1("#indicator").textContent="Updated")},newtask:()=>{p8(),ap("new")},copytext:async()=>{try{await navigator.clipboard.writeText(h2),d4("Draft copied")}catch{Z4.select(),d4("Select Copy on your device")}},export:()=>{cp(),s4("Draft downloaded"),d4("Downloaded \xB7 nothing sent")},case:c=>{Ss(),st(+c),S2=[2,0,5][+c],ht(),h8(!1,!0)}});ht();try{Um({root:o8,model:V2,select:pp,reduce:g4})}catch(c){console.warn("Using static view",c.message),o8.classList.add("flat")}g4||E2.from("#pin .intro>*",{y:21,opacity:0,duration:.74,stagger:.1,ease:"power3.out"});Q1.create({trigger:rt,start:"top top",end:"bottom bottom",onUpdate:c=>{_s||Ls(c.progress)},onRefresh:on});window.addEventListener("resize",on);on();document.fonts.ready.then(()=>Q1.refresh());lp();window.addEventListener("hashchange",lp);
