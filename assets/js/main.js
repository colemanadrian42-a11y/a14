(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function seg(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var T='down',FP=700,FW=150,BF=1;function fl(){$('fl-pv').textContent=FP;$('fl-wv').textContent=FW+' g';$('fl-pw').style.display=T==='down'?'':'none';
 var loft=T==='down'?FW*FP/650:FW*0.62,sc=Math.max(1,Math.min(10,Math.round(loft*BF/32*10)/10));$('fl-s').textContent=sc.toFixed(1).replace('.0','');$('fl-bar').style.width=(sc*10)+'%';
 var lo=Math.round(14-sc*2.6),hi=Math.round(lo+12);$('fl-r').textContent='Comfortable for everyday wear from about '+lo+'°C to '+hi+'°C';$('fl-body').style.transform='scale('+(0.88+sc*0.022)+')';
 var g='';var n=Math.round(3+sc/2);for(var i=1;i<=n;i++){var y=40+i*(150/(n+1));g+='<line x1="56" y1="'+y.toFixed(0)+'" x2="144" y2="'+y.toFixed(0)+'"/>';}$('fl-lines').innerHTML=g;
 $('fl-x').textContent=(T==='syn'?'Synthetic fill stays warm when damp, which suits wet weather. ':'')+(BF>1?'Box baffles avoid cold spots along the seams. ':'')+'Add a base layer and mid layer for colder days; standing still feels colder than walking.';}
if($('fl-s')){seg('fl-t',function(v){T=v;},fl);seg('fl-b',function(v){BF=+v;},fl);$('fl-p').addEventListener('input',function(){FP=+this.value;fl();});$('fl-w').addEventListener('input',function(){FW=+this.value;fl();});fl();}
var ST=1,IN=1,OBJ=[[1,'a large coffee mug'],[2,'a 1.5 litre water bottle'],[3.5,'a loaf of bread'],[6,'a football'],[99,'a small daypack']];
function pk(){var l=Math.round(2.4*ST*IN*10)/10;$('pk-l').textContent=l;var s=Math.round(50+Math.sqrt(l)*42);var b=$('pk-ball');b.style.width=s+'px';b.style.height=Math.round(s*0.85)+'px';
 var o=OBJ[0][1];for(var i=0;i<OBJ.length;i++){if(l<=OBJ[i][0]){o=OBJ[i][1];break;}}$('pk-c').textContent='About the size of '+o+'.';
 $('pk-x').textContent=IN>1.2?'Synthetic fill is bulkier when packed but dries faster on the trail.':'High fill-power down squashes smallest. Unpack it as soon as you arrive so the loft recovers.';}
if($('pk-l')){seg('pk-s',function(v){ST=+v;},pk);seg('pk-i',function(v){IN=+v;},pk);pk();}
})();
