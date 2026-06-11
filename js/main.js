// ============================================
// LA ASCENSIÓN S.A. — main.js
// ============================================


// --- Topbar: ocultar al hacer scroll ---
const topbar  = document.getElementById('topbar');
const navbar  = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    topbar.classList.add('hidden');
    navbar.classList.add('scrolled');
  } else {
    topbar.classList.remove('hidden');
    navbar.classList.remove('scrolled');
  }
}, { passive: true });


// --- Buscador accesible ---
const searchBtn   = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

if (searchBtn && searchInput) {
  searchBtn.addEventListener('click', () => {
    const isActive = searchInput.classList.toggle('active');
    searchBtn.setAttribute('aria-expanded', isActive);
    if (isActive) {
      searchInput.focus();
    } else {
      searchBtn.focus();
    }
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.classList.remove('active');
      searchBtn.setAttribute('aria-expanded', 'false');
      searchBtn.focus();
    }
  });
}


// --- Parallax en sección de cifras ---
const statsBg      = document.getElementById('statsBg');
const statsSection = document.getElementById('statsSection');

if (statsBg && statsSection) {
  window.addEventListener('scroll', () => {
    const rect = statsSection.getBoundingClientRect();
    const rate = (window.scrollY - (rect.top + window.scrollY - window.innerHeight)) * 0.15;
    statsBg.style.transform = `translateY(${rate}px)`;
  }, { passive: true });
}


// --- Contadores animados ---
function formatNum(n, suffix) {
  if (suffix === '%') return n + '%';
  if (n >= 1000000) return '+' + (n / 1000000).toFixed(1).replace('.0', '') + 'M';
  if (n >= 1000) return '+' + Math.round(n / 1000) + '.000';
  return '+' + n;
}

function animateCounter(el, target, suffix, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = formatNum(Math.round(start), suffix);
  }, 16);
}

if (statsSection) {
  let statsAnimated = false;
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll('.stats__num').forEach(el => {
          animateCounter(el, parseInt(el.dataset.target), el.dataset.suffix, 2000);
        });
      }
    });
  }, { threshold: 0.3 });

  statsObserver.observe(statsSection);
}

// --- Slider Hero ---
const slides = document.querySelectorAll('.hero__slide');
const dots   = document.querySelectorAll('.hero__dot');
const prev   = document.querySelector('.hero__arrow--prev');
const next   = document.querySelector('.hero__arrow--next');
let current  = 0;

function goTo(index) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (index + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

prev.addEventListener('click', () => goTo(current - 1));
next.addEventListener('click', () => goTo(current + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

// Auto-play cada 5 segundos
setInterval(() => goTo(current + 1), 5000);