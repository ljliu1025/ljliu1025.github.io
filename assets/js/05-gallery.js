(() => {
  const dialog = document.getElementById('image-lightbox');
  const frame = dialog.querySelector('.lightbox-scroll');
  const img = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  const close = dialog.querySelector('.lightbox-close');
  const counter = document.getElementById('gallery-count');
  const prev = document.getElementById('gallery-prev');
  const next = document.getElementById('gallery-next');
  const zoom = document.getElementById('gallery-zoom');
  const photos = [...document.querySelectorAll('.static-photo img')];
  const zh = () => document.documentElement.lang === 'zh-CN';
  let gallery = [], position = 0, opener = null, enlarged = false;
  function title(photo) {
    const block = photo.closest('article,figure');
    return block?.querySelector('.project-competition, .honor-copy h3, .honor-copy h4, figcaption span')?.textContent
      || photo.alt || (zh() ? '图片' : 'Image');
  }
  function updateLabels() {
    photos.forEach(photo => {
      photo.setAttribute('aria-label', (zh() ? '放大查看 ' : 'Enlarge ') + title(photo));
    });
  }
  function setZoom(on, focusX = .5, focusY = .5) {
    enlarged = on;
    zoom.setAttribute('aria-pressed', String(on));
    zoom.textContent = on ? (zh() ? '还原' : 'Fit') : (zh() ? '放大' : 'Zoom');
    const fitWidth = img.clientWidth;
    frame.classList.toggle('zoomed', on);
    if (on) {
      // Render a larger image inside a scrollable surface, so tall certificates are readable.
      img.style.width = Math.min(fitWidth * 2.4, Math.max(fitWidth * 1.35, img.naturalWidth)) + 'px';
      frame.scrollLeft = focusX * frame.scrollWidth - frame.clientWidth / 2;
      frame.scrollTop = focusY * frame.scrollHeight - frame.clientHeight / 2;
    } else {
      img.style.removeProperty('width');
      frame.scrollTo(0,0);
    }
  }
  function show(index) {
    if (index < 0 || index >= gallery.length) return;
    position = index;
    const photo = gallery[index];
    setZoom(false);
    img.src = photo.currentSrc || photo.src;
    img.alt = caption.textContent = title(photo);
    counter.textContent = (index + 1) + ' / ' + gallery.length;
    prev.disabled = index === 0;
    next.disabled = index === gallery.length - 1;
    if (document.activeElement === prev && prev.disabled) next.focus();
    if (document.activeElement === next && next.disabled) prev.focus();
  }
  function open(photo) {
    opener = photo;
    const scope = photo.closest('#competition, section') || document;
    gallery = photos.filter(p => p.closest('#competition, section') === scope && p.getClientRects().length);
    if (!gallery.includes(photo)) gallery = [photo];
    dialog.hidden = false;
    document.body.classList.add('lightbox-open');
    show(gallery.indexOf(photo));
    close.focus({preventScroll:true});
  }
  function dismiss() {
    dialog.hidden = true;
    document.body.classList.remove('lightbox-open');
    img.removeAttribute('src');
    opener?.focus({preventScroll:true});
  }
  photos.forEach(photo => {
    photo.tabIndex = 0;
    photo.setAttribute('role','button');
    photo.setAttribute('aria-haspopup','dialog');
    photo.addEventListener('click', () => open(photo));
    photo.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {e.preventDefault(); open(photo);}
    });
  });
  updateLabels();
  document.addEventListener('languagechange', updateLabels);
  close.onclick = dismiss;
  prev.onclick = () => show(position-1);
  next.onclick = () => show(position+1);
  zoom.onclick = () => setZoom(!enlarged);
  img.onclick = event => {
    const bounds = img.getBoundingClientRect();
    setZoom(!enlarged, (event.clientX-bounds.left)/bounds.width, (event.clientY-bounds.top)/bounds.height);
  };
  dialog.addEventListener('click', e => {if (e.target === dialog || e.target === frame) dismiss();});
  document.addEventListener('keydown', event => {
    if (dialog.hidden) return;
    if (event.key === 'Escape') {dismiss(); return;}
    if (!enlarged && ['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      show(position + (event.key === 'ArrowLeft' ? -1 : 1));
    }
    if (enlarged && event.key.startsWith('Arrow')) {
      const directions = {ArrowLeft:[-80,0],ArrowRight:[80,0],ArrowUp:[0,-80],ArrowDown:[0,80]};
      event.preventDefault();
      frame.scrollBy(...directions[event.key]);
    }
    if (event.key === 'Tab') {
      const controls = [...dialog.querySelectorAll('button:not(:disabled)')];
      if (event.shiftKey && document.activeElement === controls[0]) {
        event.preventDefault(); controls.at(-1).focus();
      } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
        event.preventDefault(); controls[0].focus();
      }
    }
  });
  let start;
  frame.addEventListener('touchstart', e => {start = e.touches.length === 1 ? e.touches[0] : null;},{passive:true});
  frame.addEventListener('touchend', e => {
    if (!start || enlarged) return;
    const x = e.changedTouches[0].clientX - start.clientX;
    const y = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) show(position + (x > 0 ? -1 : 1));
    start = null;
  },{passive:true});
})();
