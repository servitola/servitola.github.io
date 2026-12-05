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

var o=d.querySelector('.offcanvas-init'),tg=d.getElementById('offcanvas-toggler'),was=0;
function oc(){return o&&o.classList.contains('offcanvas-active')}
if(o){
 new MutationObserver(function(){
  var on=oc();d.documentElement.classList.toggle('nav-lock',on);
  tg&&tg.setAttribute('aria-expanded',on?'true':'false');
  if(on){var x=d.querySelector('.close-offcanvas');x&&x.focus({preventScroll:true})}
  else if(was&&tg)tg.focus({preventScroll:true});
  was=on;
 }).observe(o,{attributes:true,attributeFilter:['class']});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&oc())o.classList.remove('offcanvas-active')});
 d.addEventListener('click',function(e){
  var l=e.target.closest&&e.target.closest('.offcanvas-menu a[href]');
  if(l&&oc()&&!e.target.closest('.menu-toggler')&&l.getAttribute('href')!=='#')o.classList.remove('offcanvas-active');
 });
}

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

document.addEventListener('click', function (e) {
  var card = e.target.closest('.sp-properties-wrapper');
  if (!card || e.target.closest('a, button, .owl-dots, .owl-nav, .property-favourite')) return;
  var link = card.querySelector('.property-title a');
  if (link) location.href = link.href;
});
