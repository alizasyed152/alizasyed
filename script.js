const root = document.documentElement;
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
  }), { threshold: 0.05 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    const link = nav.querySelector(`a[href="#${e.target.id}"]`);
    if (link) link.classList.toggle('active', e.isIntersecting);
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section').forEach(el => spy.observe(el));
}
document.getElementById('year').textContent = new Date().getFullYear();