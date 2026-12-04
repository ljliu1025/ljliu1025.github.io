
// V5.0 interactions: project filters, image lightbox, keyboard close and active navigation.
document.querySelectorAll('[data-project-filter]').forEach(button=>{
  button.addEventListener('click',()=>{
    const selected=button.dataset.projectFilter;
    document.querySelectorAll('[data-project-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    document.querySelectorAll('.interactive-project').forEach(card=>{
      card.hidden=selected!=='all' && card.dataset.projectType!==selected;
    });
  });
});
const lightbox=document.getElementById('image-lightbox');
const lightboxImage=document.getElementById('lightbox-image');
const lightboxCaption=document.getElementById('lightbox-caption');
function closeLightbox(){lightbox.hidden=true;document.body.classList.remove('lightbox-open');lightboxImage.src='';}
document.querySelectorAll('.static-photo img').forEach(img=>{
  img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label',(img.alt||'Image')+' — open larger preview');
  const open=()=>{
    lightboxImage.src=img.currentSrc||img.src;
    lightboxImage.alt=img.alt||'Image preview';
    lightboxCaption.textContent=img.alt||'';
    lightbox.hidden=false;document.body.classList.add('lightbox-open');
  };
  img.addEventListener('click',open);
  img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
});
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!lightbox.hidden)closeLightbox();});
