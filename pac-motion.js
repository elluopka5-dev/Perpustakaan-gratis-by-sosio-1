/* PerpusPAC V3 — motion enhancement only, no navigation or data handlers replaced. */
(()=>{
 'use strict';
 const root=document.documentElement, body=document.body, mq=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>mq.matches||root.classList.contains('nomo');
 const heads='.hltx h3,.pxw h1,#lainnya>h2,#koleksi>h2,#driveCatalog>h2,#bbt,#topbox .kick,.hero h1,.pset-h b,#pane>h2,#pane>h3';
 const arts='.hlb .hlart,.pxhero>img,.pxhero>svg';
 const pages='#bb,#bd,#rd,#pxp,#faiDialog,#pacShareDialog,.pset';
 const shown=e=>!!(e&&e.isConnected&&!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
 const playing=new WeakMap(), watched=new WeakSet(), openState=new WeakMap();
 let activeArt=new Set(), raf=0, scanRaf=0, lastPage=body.dataset.pg||'';
 function animate(el,cls){if(!shown(el)||reduced())return;const old=playing.get(el);if(old){clearTimeout(old.timer);el.classList.remove(old.cls)}el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);const timer=setTimeout(()=>{el.classList.remove(cls);playing.delete(el)},450);playing.set(el,{timer,cls})}
 function updateArt(){raf=0;for(const el of activeArt){if(!el.isConnected){activeArt.delete(el);continue}if(reduced()||!shown(el)){el.style.removeProperty('--pac-parallax-y');continue}const frame=el.closest('.hlb,.pxhero');if(!frame)continue;const r=frame.getBoundingClientRect(),h=innerHeight||1;if(r.bottom<0||r.top>h)continue;const y=Math.max(-1,Math.min(1,(h/2-r.top-r.height/2)/(h/2)))*Math.min(8,r.height*.035);el.style.setProperty('--pac-parallax-y',y.toFixed(2)+'px')}}
 function requestArt(){if(!raf&&!document.hidden)raf=requestAnimationFrame(updateArt)}
 const io='IntersectionObserver'in window?new IntersectionObserver(entries=>{for(const {target,isIntersecting} of entries){if(target.matches(arts)){if(isIntersecting)activeArt.add(target);else{activeArt.delete(target);target.style.removeProperty('--pac-parallax-y')}}else if(isIntersecting){animate(target,'pac-mask-in');io.unobserve(target)}}requestArt()},{threshold:.12}):null;
 function observe(el){if(watched.has(el))return;watched.add(el);if(el.matches(arts))el.classList.add('pac-parallax-layer');if(io)io.observe(el);else if(el.matches(arts))activeArt.add(el);else if(shown(el))animate(el,'pac-mask-in')}
 function scan(scope){if(scope.nodeType!==1)return;if(scope.matches(heads+','+arts))observe(scope);scope.querySelectorAll(heads+','+arts).forEach(observe)}
 function pageCheck(){scanRaf=0;const now=body.dataset.pg||'';if(now!==lastPage){lastPage=now;const e=now?document.getElementById(now):document.querySelector('#topbox');animate(e,'pac-page-in');if(e)e.querySelectorAll(heads).forEach(x=>animate(x,'pac-mask-in'))}
 document.querySelectorAll(pages).forEach(e=>{const visible=e.tagName==='DIALOG'?e.open:e.matches('#bb,#bd,#rd')?e.classList.contains('show')&&shown(e):shown(e);const before=openState.get(e);openState.set(e,visible);if(visible&&!before){animate(e,'pac-page-in');e.querySelectorAll(heads).forEach(x=>animate(x,'pac-mask-in'))}});requestArt()}
 const schedule=()=>{if(!scanRaf)scanRaf=requestAnimationFrame(pageCheck)};
 // Only inspect newly inserted subtrees; do not re-scan hundreds of catalog cards per mutation.
 const pageObserver=new MutationObserver(schedule);
 const register=e=>{if(e.matches(pages)&&!openState.has(e)){openState.set(e,false);pageObserver.observe(e,{attributes:true,attributeFilter:['class','hidden','open','style']})}e.querySelectorAll(pages).forEach(x=>{if(!openState.has(x)){openState.set(x,false);pageObserver.observe(x,{attributes:true,attributeFilter:['class','hidden','open','style']})}})};
 const treeObserver=new MutationObserver(records=>{let changed=false;for(const r of records){for(const n of r.addedNodes){if(n.nodeType!==1)continue;scan(n);register(n);changed=true}for(const n of r.removedNodes){if(n.nodeType!==1)continue;for(const e of activeArt)if(n===e||n.contains(e)){activeArt.delete(e);io?.unobserve(e)}}}if(changed)schedule()});
 scan(body);register(body);treeObserver.observe(body,{childList:true,subtree:true});pageObserver.observe(body,{attributes:true,attributeFilter:['data-pg']});
 const onMotion=()=>{if(reduced()){for(const e of activeArt)e.style.removeProperty('--pac-parallax-y')}requestArt()};new MutationObserver(onMotion).observe(root,{attributes:true,attributeFilter:['class']});mq.addEventListener?.('change',onMotion);
 document.addEventListener('scroll',requestArt,{capture:true,passive:true});window.addEventListener('resize',requestArt,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)requestArt()});schedule();
})();
