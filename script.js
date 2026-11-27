/* =========================================
   NEXACORE TECHNOLOGY — JavaScript
   ========================================= */

// ---- NAVBAR SCROLL BEHAVIOR ----
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar scroll class
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top button
  if (scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  // Active nav link on scroll
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ---- MOBILE MENU ----
const hamburger = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ---- SMOOTH SCROLL for all anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- SCROLL REVEAL ANIMATION ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 0);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Add reveal classes and observe elements
function addRevealToElements() {
  // Section headers
  document.querySelectorAll('.section-header').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  // Service cards with stagger
  document.querySelectorAll('.service-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
    revealObserver.observe(el);
  });

  // Team cards
  document.querySelectorAll('.team-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });

  // Stat cards
  document.querySelectorAll('.stat-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });

  // Testimonial cards
  document.querySelectorAll('.testimonial-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.12}s`;
    revealObserver.observe(el);
  });

  // About grid
  const aboutVisual = document.getElementById('about-visual');
  const aboutContent = document.getElementById('about-content');
  if (aboutVisual) { aboutVisual.classList.add('reveal-left'); revealObserver.observe(aboutVisual); }
  if (aboutContent) { aboutContent.classList.add('reveal-right'); revealObserver.observe(aboutContent); }

  // Contact grid
  const contactInfo = document.getElementById('contact-info');
  const contactForm = document.getElementById('contact-form-wrap');
  if (contactInfo) { contactInfo.classList.add('reveal-left'); revealObserver.observe(contactInfo); }
  if (contactForm) { contactForm.classList.add('reveal-right'); revealObserver.observe(contactForm); }

  // Value items
  document.querySelectorAll('.value-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });
}

// ---- COUNTER ANIMATION ----
function animateCounter(el, target, suffix, duration = 2000) {
  const start = performance.now();
  const startVal = 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (target - startVal) * eased);
    el.textContent = current.toLocaleString('id-ID') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Observe stats section for counter trigger
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = document.querySelectorAll('.stat-num');
      statNums.forEach(num => {
        const target = parseInt(num.getAttribute('data-target'));
        const suffix = num.getAttribute('data-suffix') || '';
        animateCounter(num, target, suffix);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsSection = document.getElementById('stats');
if (statsSection) statsObserver.observe(statsSection);

// ---- FORM SUBMIT ----
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('form-submit-btn');
  const btnText = document.getElementById('btn-text');
  const successMsg = document.getElementById('form-success');

  // Loading state
  btn.disabled = true;
  btnText.textContent = 'Mengirim...';

  // Simulate API call
  setTimeout(() => {
    btn.disabled = false;
    btnText.textContent = 'Pesan Terkirim ✓';
    btn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
    successMsg.style.display = 'block';

    // Reset after 5s
    setTimeout(() => {
      btnText.textContent = 'Kirim Pesan';
      btn.style.background = '';
      successMsg.style.display = 'none';
      e.target.reset();
    }, 5000);
  }, 1500);
}

// ---- NEWSLETTER ----
function handleNewsletter() {
  const input = document.getElementById('newsletter-email');
  const btn = document.getElementById('newsletter-btn');

  if (!input.value || !input.value.includes('@')) {
    input.style.borderColor = '#EF4444';
    setTimeout(() => { input.style.borderColor = ''; }, 2000);
    return;
  }

  btn.textContent = '✓ Done';
  btn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'Subscribe';
    btn.style.background = '';
  }, 3000);
}

// ---- HEX HOVER EFFECT ----
document.querySelectorAll('.hex').forEach((hex, i) => {
  hex.style.animationDelay = `${i * 0.3}s`;
});

// ---- PARTNER LOGOS HOVER TILT ----
document.querySelectorAll('.partner-logo').forEach(logo => {
  logo.addEventListener('mousemove', (e) => {
    const rect = logo.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    logo.style.transform = `translateY(-2px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
  });
  logo.addEventListener('mouseleave', () => {
    logo.style.transform = '';
  });
});

// ---- SERVICE CARD MOUSE PARALLAX ----
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  addRevealToElements();

  // Trigger hero entrance
  const heroContent = document.getElementById('hero-content');
  const heroVisual = document.getElementById('hero-visual');
  if (heroContent) heroContent.style.animation = 'fadeSlideUp 0.8s ease both';
  if (heroVisual) heroVisual.style.animation = 'fadeSlideUp 0.8s 0.2s ease both';
});

// ---- CURSOR SPOTLIGHT EFFECT on CARDS ----
document.querySelectorAll('.service-card, .team-card, .testimonial-card, .stat-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

// ---- TYPED TEXT EFFECT for Hero (subtle word cycling) ----
const cycleWords = ['Transformasi Digital', 'Inovasi Software', 'Solusi Cloud', 'Kecerdasan AI'];
let wordIdx = 0;
const heroTitleGradient = document.querySelector('.hero-title .gradient-text');

if (heroTitleGradient) {
  setInterval(() => {
    heroTitleGradient.style.opacity = '0';
    heroTitleGradient.style.transform = 'translateY(10px)';
    heroTitleGradient.style.transition = 'all 0.4s ease';

    setTimeout(() => {
      wordIdx = (wordIdx + 1) % cycleWords.length;
      heroTitleGradient.textContent = cycleWords[wordIdx];
      heroTitleGradient.style.opacity = '1';
      heroTitleGradient.style.transform = 'translateY(0)';
    }, 400);
  }, 3500);
}

console.log('%c NexaCore Technology 🚀 ', 'background: linear-gradient(135deg, #4F46E5, #7C3AED); color: white; font-size: 14px; padding: 8px 16px; border-radius: 8px; font-weight: bold;');
