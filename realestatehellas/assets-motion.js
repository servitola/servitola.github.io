(function(d){
var h=d.documentElement;h.classList.add('js-motion');
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.IntersectionObserver)return;
var Q='.sppb-addon-title,.sppb-addon-text-block,.sppb-addon-single-image,.article-details,.article-list .article,.spproperty .row>[class*=spproperty-col-sm],#sp-footer .sp-column',
 H=innerHeight,seen={},n=0;
var io=new IntersectionObserver(function(es){
 n++;
 es=es.filter(function(e){return e.isIntersecting}).sort(function(a,b){var x=a.boundingClientRect,y=b.boundingClientRect;return x.top-y.top||x.left-y.left});
 es.forEach(function(e,i){
  var t=e.target;io.unobserve(t);
  t.style.setProperty('--mo-d',Math.min(i,5)*70+'ms');t.classList.add('mo-in');
  setTimeout(function(){t.classList.remove('mo','mo-s','mo-in');t.style.removeProperty('--mo-d')},1200+Math.min(i,5)*70);
 });
},{threshold:.01});
d.querySelectorAll(Q).forEach(function(t){
 var r=t.getBoundingClientRect();
 if(r.bottom<0||r.top<H||t.parentElement.closest('.mo'))return;
 t.classList.add('mo');
 if(t.matches('.sppb-addon-single-image'))t.classList.add('mo-s');
 io.observe(t);
});
setTimeout(function(){if(!n)d.querySelectorAll('.mo').forEach(function(t){t.classList.remove('mo','mo-s')})},2500);
new MutationObserver(function(ms){
 ms.forEach(function(m){m.addedNodes.forEach(function(a){
  if(a.nodeType!=1)return;
  (a.matches('.sp-properties-wrapper')?[a]:a.querySelectorAll?a.querySelectorAll('.sp-properties-wrapper'):[]).forEach(function(c){
   var l=c.querySelector('.property-title a'),k=l&&l.getAttribute('href');
   if(!k||seen[k])return;seen[k]=1;
   c.classList.add('mo-pop');c.addEventListener('animationend',function(){c.classList.remove('mo-pop')},{once:true});
  });
 })});
}).observe(d.body,{childList:true,subtree:true});
})(document);
