const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');

function syncHeader() {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 8);
}

function setNavOpen(open) {
  if (!nav || !navToggle) return;
  nav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setNavOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('is-open')) return;
    if (!nav.contains(event.target) && !navToggle.contains(event.target)) setNavOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setNavOpen(false);
      navToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setNavOpen(false);
  });
}

syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

const revealItems = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!('IntersectionObserver' in window) || reduceMotion) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
  );
  revealItems.forEach((item) => observer.observe(item));
}

document.querySelectorAll('[data-year]').forEach((item) => {
  item.textContent = String(new Date().getFullYear());
});

function buildContactMailto(form) {
  const data = new FormData(form);
  const name = data.get('name').trim();
  const message = data.get('message').trim();
  const subject = `Prehistoric Man: ${data.get('topic')}`;
  const body = (name ? `${message}\n\n${name}` : message).replace(/\r?\n/g, '\r\n');
  return `${form.action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const contactForm = document.querySelector('[data-contact-form]');

if (contactForm) {
  const { message } = contactForm.elements;

  message.addEventListener('input', () => message.setCustomValidity(''));

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!message.value.trim()) {
      message.setCustomValidity('Please write a message.');
      message.reportValidity();
      return;
    }
    window.location.href = buildContactMailto(contactForm);
  });
}
