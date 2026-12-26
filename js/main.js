const navbar = document.getElementById('navbar');
function handleScroll() {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// Mobile menu drawer is handled by js/train.js (#menuDrawer).

const THEME_STORAGE_KEY = 'portfolio-theme';
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to light mode');
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to dark mode');
  }
}

try {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  }
} catch (_) {
  // Ignore storage access errors in restricted contexts.
}

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const nextTheme = isDark ? 'light' : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (_) {
    // Ignore storage access errors in restricted contexts.
  }
});

function copyEmail() {
  navigator.clipboard.writeText('subadeep.c@gmail.com').then(() => {
    const t = document.getElementById('toastMsg');
    t.style.opacity = '1';
    setTimeout(() => {
      t.style.opacity = '0';
    }, 1600);
  }).catch(() => {});
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', copyEmail);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add('in');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
