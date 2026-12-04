
const navLinks=[...document.querySelectorAll('.nav-links a')];
const sections=[...document.querySelectorAll('#home, main section')];
let target=null, release=0;
function select(id){navLinks.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
function highlight(){if(target){select(target);return}const offset=document.querySelector('header').offsetHeight+30;let current='';for(const section of sections){if(section.getBoundingClientRect().top<=offset)current=section.id}
const root=document.scrollingElement;if(root.scrollHeight-root.clientHeight-root.scrollTop<=8)current='contact';select(current)}
navLinks.forEach(a=>a.addEventListener('click',()=>{target=a.hash.slice(1);select(target);clearTimeout(release);release=setTimeout(()=>{target=null;highlight()},1400)}));
function unlock(){target=null;clearTimeout(release);highlight()}
window.addEventListener('wheel',unlock,{passive:true});window.addEventListener('touchstart',unlock,{passive:true});window.addEventListener('keydown',e=>{if(['PageUp','PageDown','Home','End','ArrowUp','ArrowDown',' '].includes(e.key))unlock()});
function resizeNav(){const height=document.querySelector('header').offsetHeight;document.documentElement.style.setProperty('--header-space',height+'px');document.documentElement.style.scrollPaddingTop=(height+16)+'px';highlight()}
window.addEventListener('scroll',highlight,{passive:true});window.addEventListener('resize',resizeNav);window.addEventListener('hashchange',highlight);resizeNav();
if(typeof ResizeObserver!=='undefined')new ResizeObserver(resizeNav).observe(document.querySelector('header'));
