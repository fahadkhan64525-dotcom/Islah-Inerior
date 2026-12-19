// Nav scroll effect
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Hamburger
document.getElementById('hamburger').onclick = () =>
  document.getElementById('mobileMenu').classList.add('open');
document.getElementById('closeMenu').onclick = () =>
  document.getElementById('mobileMenu').classList.remove('open');
function closeMob() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => obs.observe(el));

// Form submit
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = 'Sent ✓';
  btn.style.background = '#2A8A4A';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.textContent = 'Send Enquiry →';
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 3500);
}

// Loader: counts up, then the two doors open
(function () {
  const loader = document.getElementById('loader');
  const count = document.getElementById('loaderCount');
  let n = 0, loaded = false;
  window.addEventListener('load', () => { loaded = true; });
  const tick = setInterval(() => {
    n = Math.min(n + (loaded ? 6 : 1.4), loaded ? 100 : 90);
    count.textContent = Math.floor(n) + '%';
    if (n >= 100) {
      clearInterval(tick);
      setTimeout(() => loader.classList.add('hidden'), 250);
    }
  }, 30);
})();

// 3D tilt on room tiles
document.querySelectorAll('.tilt').forEach(el => {
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = `rotateY(${(x - .5) * 18}deg) rotateX(${(.5 - y) * 18}deg)`;
    el.style.setProperty('--mx', x * 100 + '%');
    el.style.setProperty('--my', y * 100 + '%');
  });
  el.addEventListener('pointerleave', () => { el.style.transform = ''; });
});


