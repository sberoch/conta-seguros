// Header scroll effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Mobile submenu toggle
document.querySelectorAll('.has-submenu > a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (window.innerWidth <= 767) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

// Close mobile menu on link click
document.querySelectorAll('.nav a:not(.has-submenu > a)').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 767) {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

// Parallax scrolling
const parallaxElements = document.querySelectorAll('[data-parallax]');

function updateParallax() {
  const scrollY = window.scrollY;

  parallaxElements.forEach(el => {
    const speed = parseFloat(el.dataset.parallax);
    const rect = el.parentElement.getBoundingClientRect();
    const parentTop = rect.top + scrollY;
    const offset = (scrollY - parentTop) * speed;
    el.style.transform = `translate3d(0, ${offset}px, 0)`;
  });
}

window.addEventListener('scroll', updateParallax, { passive: true });
updateParallax();

// Scroll reveal with IntersectionObserver
const revealElements = document.querySelectorAll('[data-reveal], [data-stagger]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// Smooth scroll to anchor on page load
if (window.location.hash) {
  setTimeout(() => {
    const target = document.querySelector(window.location.hash);
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  }, 100);
}

// Contact form (mailto fallback — no backend on static deploy)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const success = document.getElementById('formSuccess');
  const error = document.getElementById('formError');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const nombre = data.get('nombre') || '';
    const email = data.get('email') || '';
    const telefono = data.get('telefono') || '';
    const area = data.get('area') || '';
    const mensaje = data.get('mensaje') || '';

    const subject = encodeURIComponent(`Consulta web — ${nombre}`);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nEmail: ${email}\nTeléfono: ${telefono}\nÁrea: ${area}\n\nMensaje:\n${mensaje}`
    );

    try {
      window.location.href = `mailto:micaela@estudiocontableyseguros.com?subject=${subject}&body=${body}`;
      success.classList.add('visible');
      error.classList.remove('visible');
      contactForm.reset();
    } catch (err) {
      error.classList.add('visible');
      success.classList.remove('visible');
    }
  });
}
