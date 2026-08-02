// Auto year
document.getElementById('year').textContent = '2022 · ' + new Date().getFullYear();

// Typewriter
const phrases = ['.NET Developer', 'GIS Specialist', 'Claude AI Developer', 'ASP.NET Core Expert', 'Cesium & Potree Dev', 'Full Stack Developer', 'Freelancer'];
let pi = 0, ci = 0, deleting = false;
const el = document.getElementById('typewriter');
function type() {
  const phrase = phrases[pi];
  el.textContent = deleting ? phrase.slice(0, ci--) : phrase.slice(0, ci++);
  let delay = deleting ? 55 : 95;
  if (!deleting && ci > phrase.length)  { deleting = true; delay = 2000; }
  if (deleting  && ci < 0)             { deleting = false; pi = (pi + 1) % phrases.length; delay = 400; }
  setTimeout(type, delay);
}
type();

// Nav scroll
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));

// Hamburger
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'))
);

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Counter animation
function runCounter(el) {
  if (el.dataset.animated === '1') return;
  el.dataset.animated = '1';
  const target = +el.dataset.target;
  let count = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count;
    if (count >= target) clearInterval(timer);
  }, 40);
}
const counters = document.querySelectorAll('.stat-n');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    runCounter(e.target);
    counterObserver.unobserve(e.target);
  });
}, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
counters.forEach(c => {
  const r = c.getBoundingClientRect();
  if (r.top < window.innerHeight && r.bottom > 0) {
    runCounter(c);
  } else {
    counterObserver.observe(c);
  }
});

// Contact form handled by Formspree @formspree/ajax CDN

// Active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
});
