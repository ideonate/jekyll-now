// The little behaviour the old jQuery/Bootstrap theme provided.

// Shrink the navbar once the page has scrolled.
const nav = document.querySelector('.navbar-fixed-top');
const onScroll = () => nav?.classList.toggle('navbar-shrink', window.scrollY >= 100);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu toggle; close it after picking a link.
const collapse = document.querySelector('.navbar-collapse');
document.querySelector('.navbar-toggle')?.addEventListener('click', () => collapse?.classList.toggle('in'));
collapse?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => collapse.classList.remove('in')));

// Highlight the nav link for the section in view.
const navItems = [...document.querySelectorAll<HTMLAnchorElement>('.navbar-nav a')];
const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navItems.forEach((a) => a.parentElement?.classList.toggle('active', a.hash === `#${e.target.id}`));
    }
  },
  { rootMargin: '-40% 0px -55% 0px' },
);
document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));

// Project modals, driven by the URL hash so links and the back button work.
const syncModal = () => {
  document.querySelectorAll('.portfolio-modal.in').forEach((m) => m.classList.remove('in'));
  const modal = location.hash.startsWith('#project-') ? document.querySelector(location.hash) : null;
  modal?.classList.add('in');
  document.body.classList.toggle('modal-open', !!modal);
};
const closeModal = () => {
  if (!location.hash.startsWith('#project-')) return;
  history.pushState(null, '', location.pathname + location.search + '#portfolio');
  syncModal();
};
window.addEventListener('hashchange', syncModal);
document.querySelectorAll('[data-dismiss="modal"]').forEach((el) => el.addEventListener('click', closeModal));
document.addEventListener('keydown', (e) => e.key === 'Escape' && closeModal());
syncModal();
