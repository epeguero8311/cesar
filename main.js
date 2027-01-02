const io = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') }),
  { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
// ─── NAV BURGER (mobile) ───────────────────────────
(function () {
  const burger = document.getElementById('navBurger');
  const links = document.getElementById('navLinks');
  const overlay = document.getElementById('navOverlay');
  if (!burger || !links) return;
  function closeMenu() {
    burger.classList.remove('active');
    links.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  }
  function toggleMenu() {
    const isOpen = links.classList.toggle('active');
    burger.classList.toggle('active', isOpen);
    if (overlay) overlay.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  }
  burger.addEventListener('click', toggleMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
})();

(function () {
  const cards = document.querySelectorAll('.team-card');
  if (!cards.length || !window.HTMLDialogElement) return;
  document.documentElement.classList.add('js-pop');
  const pop = document.createElement('dialog');
  pop.className = 'team-pop';
  pop.innerHTML = '<button type="button" class="team-pop-close" aria-label="Close">&times;</button><div class="team-pop-photo"></div><div class="team-pop-body" tabindex="-1"></div>';
  document.body.appendChild(pop);
  const photo = pop.querySelector('.team-pop-photo');
  const body = pop.querySelector('.team-pop-body');
  function open(card) {
    photo.replaceChildren(...[...card.querySelector('.team-photo').children].map(n => n.cloneNode(true)));
    body.replaceChildren(...[...card.querySelectorAll('.team-name,.team-role,.team-school,.team-bio')].map(n => n.cloneNode(true)));
    pop.setAttribute('aria-label', card.querySelector('.team-name').textContent.trim());
    document.documentElement.classList.add('pop-open');
    pop.showModal();
    body.scrollTop = 0;
    pop.scrollTop = 0;
  }
  cards.forEach(card => card.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    e.preventDefault();
    open(card);
  }));
  pop.addEventListener('click', e => {
    if (e.target === pop || e.target.closest('.team-pop-close')) pop.close();
  });
  pop.addEventListener('close', () => document.documentElement.classList.remove('pop-open'));
})();

// ─── PRICING: tabs and plan pop-up ─────────────────
(function () {
  const tabs = [...document.querySelectorAll('.price-tabs [role="tab"]')];
  if (!tabs.length) return;
  document.documentElement.classList.add('js-tabs');
  const panelOf = t => document.getElementById(t.getAttribute('aria-controls'));
  function show(tab, focus) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panelOf(t).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      show(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });
  // links such as fullaxiscc.com/#high-school open the right tab
  function fromHash(scroll) {
    const t = tabs.find(x => '#' + x.getAttribute('aria-controls') === location.hash);
    if (t) { show(t); if (scroll) document.querySelector('.price-tabs').scrollIntoView({ block: 'center' }); }
    return t;
  }
  show(tabs[0]);
  fromHash(true);
  window.addEventListener('hashchange', () => fromHash(true));
  // clicking a link to the section already in the address bar doesn't change the hash, so catch that click too
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]');
    if (a && a.hash === location.hash && a.pathname === location.pathname) fromHash(true);
  });

  if (!window.HTMLDialogElement) return;
  const pop = document.createElement('dialog');
  pop.className = 'plan-pop';
  document.body.appendChild(pop);
  document.querySelectorAll('.plan-more').forEach(btn => btn.addEventListener('click', () => {
    const plan = btn.closest('.plan');
    const x = document.createElement('button');
    x.type = 'button'; x.className = 'team-pop-close'; x.setAttribute('aria-label', 'Close'); x.textContent = '\u00d7';
    pop.replaceChildren(x, ...['.plan-name', '.plan-price', '.plan-term', '.plan-full'].map(s => plan.querySelector(s).cloneNode(true)));
    pop.setAttribute('aria-label', plan.querySelector('.plan-name').textContent + ' plan details');
    document.documentElement.classList.add('pop-open');
    pop.showModal();
    pop.scrollTop = 0;
  }));
  pop.addEventListener('click', e => { if (e.target === pop || e.target.closest('.team-pop-close, .plan-cta')) pop.close(); });
  pop.addEventListener('close', () => document.documentElement.classList.remove('pop-open'));
})();

// ─── PRICING: "Ways to save" pop-ups (reuse the plan pop-up) ───
(function () {
  const pop = document.querySelector('.plan-pop');
  if (!pop) return;
  document.querySelectorAll('.save-more').forEach(btn => btn.addEventListener('click', () => {
    const x = document.createElement('button');
    x.type = 'button'; x.className = 'team-pop-close'; x.setAttribute('aria-label', 'Close'); x.textContent = '\u00d7';
    const full = btn.parentElement.querySelector('.save-full').cloneNode(true);
    pop.replaceChildren(x, full);
    pop.setAttribute('aria-label', full.querySelector('.plan-name').textContent);
    document.documentElement.classList.add('pop-open');
    pop.showModal();
    pop.scrollTop = 0;
  }));
})();

// ─── WHY NOT $30,000: card pop-up ──────────────────
(function () {
  const cards = [...document.querySelectorAll('.why-card')];
  if (!cards.length || !window.HTMLDialogElement) return;
  const pop = document.createElement('dialog');
  pop.className = 'why-pop';
  document.body.appendChild(pop);
  cards.forEach(card => card.addEventListener('click', e => {
    e.preventDefault();
    const x = document.createElement('button');
    x.type = 'button'; x.className = 'team-pop-close'; x.setAttribute('aria-label', 'Close'); x.textContent = '\u00d7';
    pop.replaceChildren(x, ...[...card.querySelectorAll('h3, p')].map(n => n.cloneNode(true)));
    pop.setAttribute('aria-label', card.querySelector('h3').textContent);
    document.documentElement.classList.add('pop-open');
    pop.showModal();
    pop.scrollTop = 0;
  }));
  pop.addEventListener('click', e => {
    if (e.target === pop || e.target.closest('.team-pop-close')) pop.close();
  });
  pop.addEventListener('close', () => document.documentElement.classList.remove('pop-open'));
})();

// Footer copyright year
document.querySelectorAll(".foot-year").forEach(function(e){e.textContent=Math.max(2027,new Date().getFullYear())});
