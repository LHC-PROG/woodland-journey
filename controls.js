"use strict";
(()=>{
 const sections=[...document.querySelectorAll('[data-stage]')],previous=document.getElementById('section-prev'),next=document.getElementById('section-next'),meter=document.querySelector('.reading-progress'),bar=meter.firstElementChild,reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let height=Math.max(innerHeight,620),active=0,target=null,direction='down',lastY=scrollY,sign=0,distance=0,queued=false,ignoreUntil=0;
 function update(){queued=false;const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight)),delta=y-lastY;lastY=y;if(target!==null&&Math.abs(y-sections[target].offsetTop)<6)target=null;
 if(target===null&&performance.now()>ignoreUntil&&Math.abs(delta)>.5){if(Math.sign(delta)!==sign){sign=Math.sign(delta);distance=0}distance+=Math.abs(delta);if(distance>=Math.max(48,Math.min(72,innerHeight*.08))){direction=sign<0?'up':'down';distance=0}}
 active=Math.max(0,Math.min(7,Math.round(y/height)));if(y<=2)direction='down';else if(y>=sections[7].offsetTop-innerHeight*.12)direction='up';previous.hidden=direction!=='up';next.hidden=direction!=='down';document.querySelector('.section-controls').dataset.direction=direction;previous.disabled=y<=2;next.disabled=y>=sections[7].offsetTop-2;
 const progress=Math.max(0,Math.min(1,y/Math.max(1,document.documentElement.scrollHeight-innerHeight)));bar.style.transform=`scaleX(${progress})`;meter.setAttribute('aria-valuenow',String(Math.round(progress*100)));
 }
 function jump(step){target=Math.max(0,Math.min(7,(target??active)+step));direction=step<0?'up':'down';distance=0;sign=0;sections[target].scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});update()}
 previous.addEventListener('click',()=>jump(-1));next.addEventListener('click',()=>jump(1));
 for(const type of ['wheel','touchstart','pointerdown'])addEventListener(type,e=>{if(!e.target.closest?.('.section-controls'))target=null},{passive:true});
 addEventListener('keydown',e=>{if(['PageDown','PageUp','Home','End','ArrowDown','ArrowUp'].includes(e.key))target=null});
 function resize(){const fraction=scrollY/height;height=Math.max(innerHeight,620);document.documentElement.style.setProperty('--module-height',height+'px');scrollTo({top:fraction*height,behavior:'instant'});lastY=scrollY;distance=0;sign=0;ignoreUntil=performance.now()+150;update();document.dispatchEvent(new CustomEvent('journey-layoutchange'))}
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',resize);resize();
})();
