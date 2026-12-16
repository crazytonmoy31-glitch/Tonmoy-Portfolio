// Homepage-only script (landing page has no nav / menu / year / reveal sections)
const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeToggle.textContent = isLight ? '☾' : '☼';
    themeToggle.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark theme' : 'Switch to light theme'
    );
  });
}

// ===== Left panels: Home / Skill / Hobby + picture sweep (left -> right) =====
(function () {
  const panels = document.querySelectorAll('.panel');
  const items = document.querySelectorAll('.nav-item[data-panel]');
  const logo = document.querySelector('.logo');
  const art = document.querySelector('.hero-art');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Picture glides in from the far left to its place on the right
  function sweep() {
    if (!art || reduce || !art.animate) return;
    art.animate(
      [
        { transform: 'translateX(-110vw) scale(.92)', opacity: 0 },
        { opacity: 1, offset: .25 },
        { transform: 'translateX(0) scale(1)', opacity: 1 }
      ],
      { duration: 1000, easing: 'cubic-bezier(.16,.8,.25,1)' }
    );
  }

  function show(name) {
    if (!document.getElementById('panel-' + name)) name = 'home';
    panels.forEach(p => p.classList.toggle('active', p.id === 'panel-' + name));
    items.forEach(i => {
      const on = i.dataset.panel === name;
      i.classList.toggle('active', on);
      if (on) i.setAttribute('aria-current', 'page'); else i.removeAttribute('aria-current');
    });
    const box = document.querySelector('.hero-copy');
    if (box) box.scrollTop = 0;
  }

  function go(name) {
    show(name);
    sweep();
    if (location.hash !== '#' + name) history.pushState(null, '', '#' + name);
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const name = a.getAttribute('href').slice(1);
      if (!name) return;
      e.preventDefault();
      go(name);
    });
  });

  // Contact Me: same sweep, then open the contact page
  document.querySelectorAll('a[href="contact.html"]').forEach(a => {
    a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      sweep();
      setTimeout(() => { window.location.href = a.href; }, reduce ? 0 : 750);
    });
  });

  window.addEventListener('popstate', () => { show(location.hash.replace('#', '') || 'home'); sweep(); });
  show(location.hash.replace('#', '') || 'home');
})();
