/* ============================================
   PRATHAMESH S. — PORTFOLIO SCRIPTS
============================================ */

/* ============================================
   SHOW / HIDE MENU (MOBILE)
============================================ */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

navToggle?.addEventListener('click', () => navMenu.classList.add('open'));
navClose?.addEventListener('click', () => navMenu.classList.remove('open'));
document.querySelectorAll('.nav__link').forEach(link =>
   link.addEventListener('click', () => navMenu.classList.remove('open'))
);

/* ============================================
   SHADOW HEADER ON SCROLL
============================================ */
window.addEventListener('scroll', () => {
   const header = document.getElementById('header');
   header.classList.toggle('scrolled', window.scrollY > 40);

   // Scroll up button
   document.getElementById('scroll-up').classList.toggle('show', window.scrollY > 400);
});

/* ============================================
   ACTIVE NAV LINK ON SCROLL
============================================ */
const sections = document.querySelectorAll('section[id]');
function setActiveLink() {
   const scrollY = window.scrollY;
   sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav__link[href="#${id}"]`);
      if (link) link.classList.toggle('active-link', scrollY >= top && scrollY < top + height);
   });
}
window.addEventListener('scroll', setActiveLink);

/* ============================================
   DARK / LIGHT THEME
============================================ */
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle?.addEventListener('click', () => {
   const current = document.documentElement.getAttribute('data-theme');
   const next = current === 'dark' ? 'light' : 'dark';
   document.documentElement.setAttribute('data-theme', next);
   localStorage.setItem('theme', next);
   updateThemeIcon(next);
});

function updateThemeIcon(theme) {
   const icon = themeToggle?.querySelector('i');
   if (icon) icon.className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
}

/* ============================================
   SCROLL REVEAL ANIMATION
============================================ */
const revealObserver = new IntersectionObserver((entries) => {
   entries.forEach(entry => {
      if (entry.isIntersecting) {
         const el = entry.target;
         const delay = el.dataset.delay || 0;
         setTimeout(() => el.classList.add('revealed'), delay);
         revealObserver.unobserve(el);
      }
   });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el, i) => {
   el.dataset.delay = (i % 4) * 100;
   revealObserver.observe(el);
});

/* ============================================
   PROJECT FILTERS
============================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
   btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
         if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeInUp 0.4s ease forwards';
         } else {
            card.classList.add('hidden');
         }
      });
   });
});

/* ============================================
   CONTACT FORM
============================================ */
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
   e.preventDefault();
   const status = document.getElementById('form-status');
   status.textContent = 'Sending...';
   status.style.color = 'var(--clr-text-3)';
   setTimeout(() => {
      status.textContent = '✓ Message sent! I\'ll get back to you soon.';
      status.style.color = '#28a745';
      this.reset();
      setTimeout(() => { status.textContent = ''; }, 4000);
   }, 1200);
});