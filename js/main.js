// Theme — light/dark toggle, persisted in localStorage
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
}

themeToggle.addEventListener('click', () => {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const topnav = document.querySelector('.topnav');
const scrim = document.getElementById('scrim');

function setMenu(open) {
  topnav.classList.toggle('open', open);
  scrim.classList.toggle('show', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '✕' : '☰';
}

menuToggle.addEventListener('click', () => setMenu(!topnav.classList.contains('open')));
scrim.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});
topnav.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});

// Scroll progress bar
const progress = document.getElementById('scrollProgress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
}
addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Reveal animations + skill bars + active nav link
const revealEls = document.querySelectorAll(
  '.section-head, .about-grid > *, .skills-grid, .project-card, .timeline, .contact-card'
);
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 3) * 90}ms`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach((el) => revealObserver.observe(el));

// Active section highlight in nav
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.topnav a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach((s) => sectionObserver.observe(s));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Graceful fallback for missing project screenshots
const shots = document.querySelectorAll('.project-shot img');
shots.forEach((img) => {
  img.addEventListener('error', () => {
    const wrap = img.closest('.project-shot');
    wrap.classList.add('project-shot--empty');
    wrap.innerHTML = '<span class="hand">screenshot coming soon…</span>';
  });
});

// Initialize theme on load (inline script in <head> sets it pre-paint)
applyTheme(root.dataset.theme || 'light');
