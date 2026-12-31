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
