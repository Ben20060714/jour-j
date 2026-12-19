const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mainContent = document.querySelector('#main-content');

// The page stays server-rendered and dependency-free, while this small hash
// router gives it SPA navigation that also works when opened as a static file.
const routes = {
  home: { target: '#top', view: 'home', title: 'Jour-J — Organisez ce qui compte' },
  story: { target: '#story', view: 'story', title: 'Notre approche — Jour-J' },
  gallery: { target: '#gallery', view: 'gallery', title: 'Mariages réels — Jour-J' },
  vendors: { target: '#vendors', view: 'vendors', title: 'Notre annuaire — Jour-J' },
  tools: { target: '#tools', view: 'tools', title: 'Outils — Jour-J' },
  about: { target: '#about', view: 'about', title: 'À propos — Jour-J' },
  contact: { target: '#contact', view: 'contact', title: 'Commençons ensemble — Jour-J' }
};

const routeLinks = document.querySelectorAll('a[href^="#"]:not(.skip-link)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const routeTransitionDuration = 220;
let renderedRoute = null;
let routeTransitionTimer;

function routeFromLocation() {
  const requestedRoute = window.location.hash.replace(/^#/, '') || 'home';
  return routes[requestedRoute] ? requestedRoute : 'home';
}

function hasKnownRouteHash() {
  const requestedRoute = window.location.hash.replace(/^#/, '');
  return !requestedRoute || requestedRoute === 'top' || Boolean(routes[requestedRoute]);
}

function closeMobileMenu() {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Ouvrir le menu');
  mobileMenu.classList.remove('is-open');
  mobileMenu.setAttribute('aria-hidden', 'true');
}

function updateActiveRoute(route) {
  routeLinks.forEach((link) => {
    const isCurrent = (route === 'home' && link.getAttribute('href') === '#top')
      || link.getAttribute('href') === `#${route}`;
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function renderRoute(route, { replace = false, focus = false } = {}) {
  const nextRoute = routes[route] ? route : 'home';
  const routeConfig = routes[nextRoute];
  const target = document.querySelector(routeConfig.target);

  if (!target) return;

  const nextHash = nextRoute === 'home' ? '#top' : `#${nextRoute}`;
  if (window.location.hash !== nextHash) {
    const method = replace ? 'replaceState' : 'pushState';
    window.history[method]({}, '', nextHash);
  }

  const applyRoute = () => {
    document.title = routeConfig.title;
    document.body.dataset.route = nextRoute;
    document.querySelectorAll('[data-spa-route]').forEach((view) => {
      view.hidden = view.dataset.spaRoute !== routeConfig.view;
    });
    updateActiveRoute(nextRoute);
    closeMobileMenu();
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });

    if (focus) {
      const heading = target.querySelector('h1, h2, h3');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }
    renderedRoute = nextRoute;
  };

  const shouldTransition = mainContent && renderedRoute !== null
    && renderedRoute !== nextRoute && !reducedMotion;

  clearTimeout(routeTransitionTimer);
  if (!shouldTransition) {
    applyRoute();
    return;
  }

  mainContent.classList.add('is-route-leaving');
  routeTransitionTimer = window.setTimeout(() => {
    applyRoute();
    mainContent.classList.remove('is-route-leaving');
  }, routeTransitionDuration);
}

routeLinks.forEach((link) => link.addEventListener('click', (event) => {
  const requestedRoute = link.getAttribute('href').replace(/^#/, '');
  if (!routes[requestedRoute] && requestedRoute !== 'top') return;
  event.preventDefault();
  renderRoute(requestedRoute === 'top' ? 'home' : requestedRoute, { focus: true });
}));

window.addEventListener('popstate', () => renderRoute(routeFromLocation()));
window.addEventListener('hashchange', () => renderRoute(routeFromLocation()));
renderRoute(routeFromLocation(), { replace: !hasKnownRouteHash() || !window.location.hash });

// GSAP handles the high-signal editorial motion; CSS keeps interaction feedback lightweight.
// The reduced-motion branch renders everything in its final state immediately.
if (!reducedMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  const heroMotion = gsap.timeline({ defaults: { ease: 'power2.out' } });
  heroMotion
    .from('.hero-copy > *', { opacity: 0, y: 14, duration: 0.45, stagger: 0.07 })
    .from('.hero-visual', { opacity: 0, y: 18, duration: 0.65 }, '-=0.35')
    .from('.hero-sticker', { opacity: 0, scale: 0.86, rotate: -22, duration: 0.45 }, '-=0.3');

  const activeViews = document.querySelectorAll(`main [data-spa-route="${document.body.dataset.route}"]:not([hidden])`);
  activeViews.forEach((activeView) => {
    activeView.querySelectorAll('.intro-grid, .values-grid, .section-heading, .gallery-tabs, .gallery-card, .directory-photo, .directory-copy, .tools-head, .tool-card, .about-heading, .about-card, .quote-section > *, .contact-copy, .contact-form').forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: 16,
        duration: 0.45,
        ease: 'power1.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
      });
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
