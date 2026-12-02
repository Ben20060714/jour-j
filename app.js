const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

// GSAP handles the high-signal editorial motion; CSS keeps interaction feedback lightweight.
// The reduced-motion branch renders everything in its final state immediately.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  const heroMotion = gsap.timeline({ defaults: { ease: 'power2.out' } });
  heroMotion
    .from('.hero-copy > *', { opacity: 0, y: 14, duration: 0.45, stagger: 0.07 })
    .from('.hero-visual', { opacity: 0, y: 18, duration: 0.65 }, '-=0.35')
    .from('.hero-sticker', { opacity: 0, scale: 0.86, rotate: -22, duration: 0.45 }, '-=0.3');

  gsap.utils.toArray('.intro-grid, .values-grid, .section-heading, .gallery-tabs, .gallery-card, .directory-photo, .directory-copy, .tools-head, .tool-card, .quote-section > *, .contact-copy, .contact-form').forEach((element) => {
    gsap.from(element, {
      opacity: 0,
      y: 16,
      duration: 0.45,
      ease: 'power1.out',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true }
    });
  });
}

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
  mobileMenu.classList.toggle('is-open', !isOpen);
  mobileMenu.setAttribute('aria-hidden', String(isOpen));
});
document.querySelectorAll('.mobile-menu a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu.classList.remove('is-open');
  mobileMenu.setAttribute('aria-hidden', 'true');
}));

const tabs = document.querySelectorAll('.gallery-tabs button');
const cards = document.querySelectorAll('.gallery-card');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  const filter = tab.dataset.filter;
  tabs.forEach((item) => { item.classList.remove('active'); item.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  cards.forEach((card) => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter));
}));

document.querySelector('.contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = event.currentTarget.querySelector('.form-status');
  status.textContent = 'Merci — votre message a bien été envoyé. Nous vous répondrons bientôt.';
  event.currentTarget.reset();
});
