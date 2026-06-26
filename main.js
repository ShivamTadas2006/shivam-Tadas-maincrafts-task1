/* ═══════════════════════════════════════════════════════
   MAINCRAFTS — main.js
   Handles: sticky nav, mobile menu, scroll reveal, toast
═══════════════════════════════════════════════════════ */

/* ── Sticky Header ───────────────────────────────────── */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });


/* ── Mobile Menu Toggle ──────────────────────────────── */
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  // Prevent body scroll when menu is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu when a link is clicked
navMenu.querySelectorAll('.nav__link:not(.nav__link--dropdown)').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Mobile dropdown toggle (tap on Services)
const dropdownItem = document.querySelector('.nav__item--dropdown');
const dropdownLink = dropdownItem?.querySelector('.nav__link--dropdown');

if (dropdownLink) {
  dropdownLink.addEventListener('click', (e) => {
    // Only intercept on mobile (menu is open full-screen)
    if (navMenu.classList.contains('open')) {
      e.preventDefault();
      dropdownItem.classList.toggle('mobile-open');
    }
  });
}


/* ── Active Nav Link on Scroll ───────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link[href^="#"]');

const activateLink = () => {
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav__link[href="#${id}"]`);

    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
};

window.addEventListener('scroll', activateLink, { passive: true });


/* ── Scroll Reveal ───────────────────────────────────── */
const revealEls = document.querySelectorAll(
  '.feature-card, .service-item, .section__header, .stat, .hero__stats, .cta__content'
);

// Add reveal class to elements
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  // Stagger cards in grids
  if (el.classList.contains('feature-card') || el.classList.contains('service-item')) {
    const delayClass = `reveal-delay-${(i % 4) + 1}`;
    el.classList.add(delayClass);
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ── Smooth Scroll for anchor links ─────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerH = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ── CTA Form & Toast ────────────────────────────────── */
function handleSubmit(e) {
  e.preventDefault();
  const input = e.target.querySelector('.cta__input');
  const email = input.value.trim();

  if (!email) return;

  // Show toast
  showToast();
  input.value = '';
}

function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}


/* ── Navbar logo scroll to top ───────────────────────── */
document.querySelector('.nav__logo')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
