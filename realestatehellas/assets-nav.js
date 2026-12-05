(function(d,w){
var t=d.querySelector('.nav-top'),p=d.querySelector('.nav-prog'),a=d.querySelector('.article-details'),
 rm=matchMedia('(prefers-reduced-motion:reduce)'),busy=0;
function f(){
 busy=0;
 if(t)t.classList.toggle('on',w.scrollY>600);
 if(p&&a){var r=a.getBoundingClientRect(),m=r.height-w.innerHeight;
  p.style.transform='scaleX('+Math.max(0,Math.min(1,m>0?-r.top/m:1))+')'}
}
function q(){busy||(busy=requestAnimationFrame(f))}
addEventListener('scroll',q,{passive:true});addEventListener('resize',q);f();
t&&t.addEventListener('click',function(){w.scrollTo({top:0,behavior:rm.matches?'auto':'smooth'})});

var c=navigator.connection,seen={},tm;
if(c&&(c.saveData||/2g/.test(c.effectiveType)))return;
function pf(e){
 var l=e.target.closest&&e.target.closest('a[href]');
 if(!l||l.target==='_blank'||l.hasAttribute('download')||l.origin!==location.origin||!/^https?:/.test(l.protocol)||!/(\.html|\/)$/.test(l.pathname)||seen[l.pathname]||l.pathname===location.pathname)return;
 seen[l.pathname]=1;
 var k=d.createElement('link');k.rel='prefetch';k.href=l.href;d.head.appendChild(k);
}
d.addEventListener('pointerover',function(e){if(e.pointerType==='mouse'){clearTimeout(tm);tm=setTimeout(pf,65,e)}});
d.addEventListener('pointerout',function(){clearTimeout(tm)});
d.addEventListener('focusin',pf);
d.addEventListener('touchstart',pf,{passive:true});
})(document,window);
