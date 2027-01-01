
const navLinks=[...document.querySelectorAll('.nav-links a')];
const sections=[...document.querySelectorAll('#home, main section')];
let target=null, release=0;
function select(id){navLinks.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
function highlight(){if(target){select(target);return}const offset=document.querySelector('header').offsetHeight+30;let current='';for(const section of sections){if(section.getBoundingClientRect().top<=offset)current=section.id}
const root=document.scrollingElement;if(root.scrollHeight-root.clientHeight-root.scrollTop<=8)current='contact';select(current)}
navLinks.forEach(a=>a.addEventListener('click',()=>{target=a.hash.slice(1);select(target);clearTimeout(release);release=setTimeout(()=>{target=null;highlight()},1400)}));
function unlock(){target=null;clearTimeout(release);highlight()}
window.addEventListener('wheel',unlock,{passive:true});window.addEventListener('touchstart',unlock,{passive:true});window.addEventListener('keydown',e=>{if(['PageUp','PageDown','Home','End','ArrowUp','ArrowDown',' '].includes(e.key))unlock()});
const navBox = document.querySelector('header nav');
function resizeNav() {
  // Start with the CSS padding for the current breakpoint. Keep the top and all
  // grid items fixed, removing 5% of the natural height from the bottom only.
  navBox.style.removeProperty('padding-bottom');
  const fullHeight = navBox.getBoundingClientRect().height;
  const bottom = parseFloat(getComputedStyle(navBox).paddingBottom);
  navBox.style.paddingBottom = Math.max(0, bottom - fullHeight * .05) + 'px';
  const height = navBox.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--header-space', height + 'px');
  document.documentElement.style.scrollPaddingTop = (height + 16) + 'px';
  highlight();
}
window.addEventListener('scroll',highlight,{passive:true});window.addEventListener('resize',resizeNav);window.addEventListener('hashchange',highlight);resizeNav();
// Content-box observation also handles translated labels wrapping onto another row.
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resizeNav).observe(navBox);
document.addEventListener('languagechange', resizeNav);

/* Recompute the profile's original dimensions whenever its text reflows.
   The initial inline padding is also the original top and bottom padding. */
(() => {
  const card = document.querySelector('#profile');
  const stacked = matchMedia('(max-width: 760px)');
  function sizeProfile() {
    const basePad = parseFloat(getComputedStyle(card).paddingLeft);
    card.style.setProperty('--profile-pad', basePad + 'px');
    card.style.setProperty('--profile-gap-cut', '0px');
    const original = card.getBoundingClientRect().height;
    const reduction = original * .07;
    const outer = Math.min(basePad - 8, reduction / 2);
    card.style.setProperty('--profile-pad', (basePad - outer) + 'px');
    if (stacked.matches && reduction > outer * 2) {
      // Two heading margins, three paragraph margins, the grid gap, two
      // portrait gaps and two contact gaps. Keep text and links fully visible.
      const trim = Math.min(8, (reduction - 2 * outer) / 10);
      card.style.setProperty('--profile-gap-cut', trim + 'px');
    }
  }
  window.addEventListener('resize', sizeProfile);
  document.addEventListener('languagechange', sizeProfile);
  document.fonts?.ready.then(sizeProfile);
  document.fonts?.addEventListener('loadingdone', sizeProfile);
  sizeProfile();
})();
