(() => {
  const langButton = document.getElementById('lang');
  const themeButton = document.getElementById('theme');
  const header = document.querySelector('header');
  const labels = [...document.querySelectorAll('[data-label-zh]')];
  labels.forEach(el => el.dataset.labelEn = el.getAttribute('aria-label'));
  const stored = key => { try { return localStorage.getItem(key); } catch { return null; } };
  function save(key, value) { try { localStorage.setItem(key, value); } catch {} }

  function setLanguage(zh, preserveScroll = false) {
    // Reflow can shift later sections substantially. Keep the visible heading in place.
    const sections = [...document.querySelectorAll('main > section')];
    const anchor = preserveScroll && sections.find(section => section.getBoundingClientRect().bottom > header.offsetHeight + 20);
    const top = anchor && anchor.getBoundingClientRect().top - header.offsetHeight;
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.title = zh ? '刘罗杰 | 产品与运营作品集' : 'Luojie Liu | Product & Operations Portfolio';
    document.querySelectorAll('[data-en][data-zh]').forEach(el => {
      el.textContent = zh ? el.dataset.zh : el.dataset.en;
    });
    labels.forEach(el => el.setAttribute('aria-label', zh ? el.dataset.labelZh : el.dataset.labelEn));
    langButton.textContent = zh ? 'English' : '中文';
    langButton.lang = zh ? 'en' : 'zh-CN';
    document.querySelector('.portrait img').alt = zh ? '刘罗杰' : 'Luojie Liu';
    document.dispatchEvent(new Event('languagechange'));
    if (preserveScroll && atEnd) {
      window.scrollTo({top:document.documentElement.scrollHeight, behavior:'instant'});
    } else if (anchor && window.scrollY > 0 && top < innerHeight / 2) {
      window.scrollBy({top:anchor.getBoundingClientRect().top - header.offsetHeight - top, behavior:'instant'});
    }
  }
  function setTheme(dark) {
    document.body.classList.toggle('dark', dark);
    themeButton.textContent = dark ? '☾' : '☀';
    themeButton.setAttribute('aria-pressed', String(dark));
  }
  langButton.addEventListener('click', () => {
    setLanguage(document.documentElement.lang !== 'zh-CN', true);
    save('lj-language', document.documentElement.lang);
  });
  themeButton.addEventListener('click', () => {
    setTheme(!document.body.classList.contains('dark'));
    save('lj-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const flash = document.createElement('div');
      flash.className = 'theme-flash';
      document.body.append(flash);
      setTimeout(() => flash.remove(), 700);
    }
  });
  setLanguage(stored('lj-language') === 'zh-CN');
  setTheme(stored('lj-theme') === 'dark');
})();
