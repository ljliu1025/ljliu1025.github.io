(() => {
  const tabs = [...document.querySelectorAll('.case-tabs [role="tab"]')];
  function selectTab(active) {
    for (const tab of tabs) {
      const selected = tab === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    }
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      const keys = {Home: 0, End: tabs.length - 1, ArrowLeft: i-1, ArrowRight: i+1};
      if (!(event.key in keys)) return;
      event.preventDefault();
      const target = tabs[(keys[event.key] + tabs.length) % tabs.length];
      selectTab(target);
      target.focus({preventScroll: true});
    });
  });
  selectTab(tabs[0]);

  const filters = [...document.querySelectorAll('#competition [data-project-filter]')];
  filters.forEach(button => button.addEventListener('click', () => {
    const type = button.dataset.projectFilter;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelectorAll('#competition .interactive-project').forEach(card => {
      card.hidden = type !== 'all' && type !== card.dataset.projectType;
    });
  }));
})();

(() => {
  const row = document.getElementById('competition-cards');
  const controls = document.querySelector('.rail-controls');
  const prev = controls.querySelector('.competition-prev');
  const next = controls.querySelector('.competition-next');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  function update() {
    const max = row.scrollWidth - row.clientWidth;
    controls.hidden = max < 2;
    prev.disabled = row.scrollLeft <= 1;
    next.disabled = max - row.scrollLeft <= 1;
  }
  function step(direction) {
    const card = row.querySelector('.project:not([hidden])');
    if (!card) return;
    const by = card.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap);
    row.scrollBy({left: direction * by, behavior: reduce.matches ? 'instant' : 'smooth'});
  }
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  document.querySelectorAll('[data-project-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      row.scrollLeft = 0;
      update();
    });
  });
  row.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(row);
  update();
})();
