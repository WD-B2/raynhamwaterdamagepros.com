(function(){
var d=document.getElementById('drawer'),b=document.getElementById('menu-btn'),c=document.getElementById('drawer-close');
if(!d||!b)return;
var mq=window.matchMedia('(max-width: 768px)');
function open(){d.classList.add('open');d.setAttribute('aria-hidden','false');b.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';}
function close(){d.classList.remove('open');d.setAttribute('aria-hidden','true');b.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';}
b.addEventListener('click',open);c.addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
d.addEventListener('click',function(e){if(e.target.tagName==='A')close();});
var h=function(e){if(!e.matches)close();};
if(mq.addEventListener)mq.addEventListener('change',h);else mq.addListener(h);
})();
