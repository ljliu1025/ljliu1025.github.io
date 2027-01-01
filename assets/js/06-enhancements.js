(() => {
  const topButton = document.querySelector('.back-top');
  const progress = document.querySelector('.reading-progress');
  const header = document.querySelector('header');
  function updateProgress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? Math.min(100,scrollY/max*100) : 0) + '%';
    topButton.hidden = scrollY < 450;
    header.classList.toggle('scrolled',scrollY > 8);
  }
  addEventListener('scroll',updateProgress,{passive:true});
  addEventListener('resize',updateProgress);
  if ('ResizeObserver' in window) new ResizeObserver(updateProgress).observe(document.querySelector('main'));
  updateProgress();
  topButton.onclick = () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});

  const toast = document.querySelector('.interaction-toast');
  let timeout;
  const zh = () => document.documentElement.lang === 'zh-CN';
  async function copy(value, message, label) {
    try {
      await navigator.clipboard.writeText(value);
      toast.textContent = message;
      toast.hidden = false;
      clearTimeout(timeout);
      timeout = setTimeout(() => toast.hidden = true, 2200);
    } catch {
      window.prompt(label, value);
    }
  }
  document.querySelectorAll('.bib-copy').forEach(b => b.onclick = () =>
    copy(b.dataset.bib, zh() ? '引用已复制' : 'Citation copied', 'BibTeX'));
  const email = document.querySelector('#contact a[href^="mailto:"]').getAttribute('href').slice(7);
  document.querySelector('#copy-email').onclick = () =>
    copy(email, zh() ? '邮箱已复制' : 'Email address copied', zh() ? '复制邮箱地址' : 'Copy email address');
})();
