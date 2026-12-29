/* ===== Theme Toggle ===== */
(function() {
  const themeToggle = document.getElementById('themeToggle');
  const moonIcon = document.getElementById('moonIcon');
  const sunIcon = document.getElementById('sunIcon');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Check saved theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  const isLight = savedTheme === 'light';

  // Apply theme based on save or preference
  if (isLight) {
    document.documentElement.setAttribute('data-theme', 'light');
    moonIcon.style.display = 'none';
    sunIcon.style.display = 'block';
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    moonIcon.style.display = 'block';
    sunIcon.style.display = 'none';
  }

  themeToggle.addEventListener('click', function() {
    const docEl = document.documentElement;
    const isDark = docEl.getAttribute('data-theme') === 'dark';

    if (isDark) {
      // Switch to light theme
      docEl.setAttribute('data-theme', 'light');
      moonIcon.style.display = 'none';
      sunIcon.style.display = 'block';
      localStorage.setItem('theme', 'light');
    } else {
      // Switch to dark theme
      docEl.setAttribute('data-theme', 'dark');
      moonIcon.style.display = 'block';
      sunIcon.style.display = 'none';
      localStorage.setItem('theme', 'dark');
    }
  });
})();

/* ===== Nav Hide/Show on Scroll ===== */
let lastScrollTop = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', function() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  if (scrollTop > lastScrollTop && scrollTop > 100) {
    header.style.transform = 'translateY(-100%)';
  } else {
    header.style.transform = 'translateY(0)';
  }
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

/* ===== Scroll Reveal with Intersection Observer ===== */
(function() {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('body-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => {
    revealObserver.observe(el);
  });

  // Initialize all reveals as hidden
  reveals.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
  });
})();

/* ===== Active Nav Link on Scroll ===== */
const sections = document.querySelectorAll('section[id]');
function setNavActive() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const fromTop = scrollTop + 150;
  const fromBottom = fromTop + window.innerHeight / 2;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.clientHeight;
    const id = section.getAttribute('id');

    if (fromTop >= top && fromBottom <= top + height) {
      document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}
window.addEventListener('scroll', setNavActive);

/* ===== Mobile Nav Toggle (for hamburger) ===== */
(function() {
  // Only add mobile nav for small screens
  const maxWidth = 768;

  function checkWidth() {
    if (window.innerWidth <= maxWidth) {
      const navLinks = document.querySelector('.nav-links');
      if (!navLinks.classList.contains('mobile-open')) {
        const burger = document.createElement('div');
        burger.className = 'burger';
        burger.innerHTML = `<span></span><span></span><span></span>`;
        burger.addEventListener('click', function() {
          navLinks.classList.toggle('mobile-open');
        });
        document.querySelector('.nav-actions').prepend(burger);
      }
    } else {
      // Remove burger for larger screens
      const existingBurger = document.querySelector('.burger');
      if (existingBurger) existingBurger.remove();
    }
  }
  checkWidth();
  window.addEventListener('resize', checkWidth);
})();
