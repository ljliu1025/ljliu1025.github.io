
(()=>{
 const topButton=document.querySelector('.back-top'), progress=document.querySelector('.reading-progress');
 function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';topButton.hidden=scrollY<450}
 addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
 topButton.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 const lang=document.getElementById('lang'),theme=document.getElementById('theme');
 try{if(localStorage.getItem('lj-language')==='zh-CN')lang.click();if(localStorage.getItem('lj-theme')==='dark')theme.click()}catch(e){}
 lang.addEventListener('click',()=>{try{localStorage.setItem('lj-language',document.documentElement.lang)}catch(e){}});
 theme.addEventListener('click',()=>{try{localStorage.setItem('lj-theme',document.body.classList.contains('dark')?'dark':'light')}catch(e){}});
 const dialog=document.getElementById('image-lightbox'),prev=document.getElementById('gallery-prev'),next=document.getElementById('gallery-next'),count=document.getElementById('gallery-count');
 let gallery=[],index=0,opener=null;
 const imgs=[...document.querySelectorAll('.static-photo img')];
 function show(){const im=gallery[index];if(!im)return;lightboxImage.src=im.currentSrc||im.src;lightboxImage.alt=im.alt;lightboxCaption.textContent=im.alt;count.textContent=(index+1)+' / '+gallery.length;prev.disabled=index===0;next.disabled=index===gallery.length-1;}
 function step(n){index=Math.max(0,Math.min(gallery.length-1,index+n));show()}
 imgs.forEach(im=>{
  const prepare=()=>{opener=im;const scope=im.closest('section')||im.closest('.hero')||document;gallery=[...scope.querySelectorAll('.static-photo img')].filter(x=>x.getClientRects().length);index=gallery.indexOf(im);if(index<0){gallery=[im];index=0}show();dialog.querySelector('.lightbox-close').focus()};
  im.addEventListener('click',prepare);im.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')prepare()});
 });
 prev.onclick=()=>step(-1);next.onclick=()=>step(1);
 document.addEventListener('keydown',e=>{if(dialog.hidden)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}if(e.key==='Tab'){const controls=[...dialog.querySelectorAll('button:not(:disabled)')];if(e.shiftKey&&document.activeElement===controls[0]){e.preventDefault();controls.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===controls.at(-1)){e.preventDefault();controls[0].focus()}}});
 new MutationObserver(()=>{if(dialog.hidden&&opener){opener.focus({preventScroll:true});opener=null}}).observe(dialog,{attributes:true,attributeFilter:['hidden']});
 let touchX=0;dialog.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX},{passive:true});dialog.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-touchX;if(Math.abs(d)>50)step(d>0?-1:1)},{passive:true});
 const toast=document.querySelector('.interaction-toast');let timeout;
 function notify(message){toast.textContent=message;toast.hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>toast.hidden=true,2200)}
 document.querySelectorAll('.bib-copy').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.bib);notify(document.documentElement.lang==='zh-CN'?'引用已复制':'Citation copied')}catch(e){window.prompt('BibTeX',b.dataset.bib)}});
})();
