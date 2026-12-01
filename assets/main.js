const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileNav.hidden = true;
}

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  mobileNav.hidden = isExpanded;
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    closeMenu();
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 821px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

const filterGroup = document.querySelector('.publication-filters');
const filterButtons = Array.from(document.querySelectorAll('.filter-button'));
const publications = Array.from(document.querySelectorAll('.publication'));
const publicationStatus = document.querySelector('#publication-status');
filterGroup.hidden = false;
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  let visible = 0;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  publications.forEach(publication => {
    publication.hidden = filter !== 'all' && publication.dataset.type !== filter;
    if (!publication.hidden) visible += 1;
  });
  const labels = { all: 'selected works', journal: 'journal articles', conference: 'conference papers', preprint: 'preprints' };
  publicationStatus.textContent = `${visible} ${labels[filter]} shown.`;
}));
document.querySelector('#copyright-year').textContent = new Date().getFullYear();

const sectionLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sectionLinks.forEach(link => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
