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

const galleries = {
  'living-room': {
    title: 'Living & Drawing Room',
    images: [
      ['assets/IMG-20261220-WA0063.jpg', 'Contemporary living room design'],
      ['siteworking/IMG_20211004_115312.jpg', 'Completed living room project'],
      ['siteworking/IMG_20221110_173146.jpg', 'Living and dining interior detail']
    ]
  },
  'master-bedroom': {
    title: 'Master Bedroom',
    images: [
      ['assets/IMG-20261216-WA0050.jpg', 'Warm master bedroom with layered lighting'],
      ['assets/IMG-20261216-WA0051.jpg', 'Modern bedroom with a feature headboard'],
      ['siteworking/IMG_20211004_124357.jpg', 'Completed bedroom project']
    ]
  },
  'guest-bedroom': {
    title: 'Guest Bedroom',
    images: [
      ['assets/IMG-20261216-WA0052.jpg', 'Neutral guest bedroom design'],
      ['assets/IMG-20261216-WA0054.jpg', 'Contemporary bedroom with a blue accent wall'],
      ['siteworking/IMG_20211118_172042.jpg', 'Completed bedroom interior']
    ]
  },
  kitchen: {
    title: 'Modular Kitchen',
    images: [
      ['assets/IMG-20261216-WA0010.jpg', 'Modern modular kitchen'],
      ['assets/IMG-20261216-WA0012.jpg', 'Kitchen with a stone island'],
      ['siteworking/IMG_20230129_112330.jpg', 'Completed kitchen project']
    ]
  },
  dining: {
    title: 'Dining Area',
    images: [
      ['assets/IMG-20261220-WA0047.jpg', 'Bright dining area with pendant lighting'],
      ['assets/IMG-20261220-WA0049.jpg', 'Dining room with a warm wood table'],
      ['siteworking/IMG_20220926_211306.jpg', 'Completed dining and kitchen project']
    ]
  },
  bathroom: {
    title: 'Bathroom',
    images: [
      ['assets/IMG-20261216-WA0021.jpg', 'Calm, spa-inspired bathroom'],
      ['assets/IMG-20261216-WA0022.jpg', 'Bathroom vanity with warm finishes'],
      ['siteworking/IMG_20220905_152715.jpg', 'Completed bathroom detail']
    ]
  },
  foyer: {
    title: 'Entrance & Foyer',
    images: [
      ['assets/IMG-20261220-WA0033.jpg', 'Statement entrance with a staircase'],
      ['siteworking/IMG_20220212_145634.jpg', 'Custom foyer partition on site'],
      ['siteworking/IMG_20220212_145640.jpg', 'Completed foyer and partition detail']
    ]
  },
  pooja: {
    title: 'Pooja Room',
    images: [
      ['assets/IMG-20261220-WA0028.jpg', 'Traditional pooja room with carved detailing'],
      ['assets/IMG-20261220-WA0029.jpg', 'Compact pooja space in a light palette'],
      ['assets/IMG-20261220-WA0031.jpg', 'Pooja room with a warm wood backdrop']
    ]
  },
  wardrobe: {
    title: 'Wardrobe & Dressing',
    images: [
      ['assets/IMG-20261220-WA0018.jpg', 'Dressing area with a lit mirror'],
      ['assets/IMG-20261220-WA0019.jpg', 'Walk-in wardrobe with display lighting'],
      ['siteworking/IMG_20211102_170807.jpg', 'Completed storage and dressing detail']
    ]
  },
  staircase: {
    title: 'Staircase',
    images: [
      ['assets/IMG-20261220-WA0012.jpg', 'Staircase with integrated lighting'],
      ['assets/IMG-20261220-WA0013.jpg', 'Modern staircase with a wood handrail'],
      ['assets/IMG-20261220-WA0017.jpg', 'Curved staircase design']
    ]
  },
  balcony: {
    title: 'Balcony',
    images: [
      ['blacony%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.03.49%20PM.jpeg', 'Balcony seating with plants and sunset views'],
      ['blacony%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.03.48%20PM.jpeg', 'Balcony swing chair with an evening city view'],
      ['blacony%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.03.48%20PM%20%281%29.jpeg', 'Balcony lounge with a hanging chair and city view'],
      ['blacony%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.03.48%20PM%20%282%29.jpeg', 'Compact balcony with a cozy seating area'],
      ['blacony%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.03.47%20PM.jpeg', 'Wood-finish balcony with outdoor lounge seating'],
      ['blacony%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.03.47%20PM%20%281%29.jpeg', 'Balcony with vertical garden and seating'],
      ['blacony%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.03.46%20PM.jpeg', 'Contemporary balcony with lounge chairs']
    ]
  },
  office: {
    title: 'Office Interior',
    images: [
      ['office%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.08.31%20PM.jpeg', 'Contemporary executive office with city views'],
      ['office%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.08.31%20PM%20%281%29.jpeg', 'Executive desk with certificate display'],
      ['office%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.08.31%20PM%20%282%29.jpeg', 'Private office with illuminated feature wall'],
      ['office%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.08.30%20PM.jpeg', 'Customer care office workstation'],
      ['office%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.08.30%20PM%20%281%29.jpeg', 'Executive office with lounge seating'],
      ['office%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.08.30%20PM%20%282%29.jpeg', 'Modern office meeting room'],
      ['office%20-%20Copy/WhatsApp%20Image%202026-12-20%20at%208.08.29%20PM.jpeg', 'Office workspace with collaborative seating']
    ]
  },
  showroom: {
    title: 'Showroom',
    images: [
      ['siteworking/IMG_20220212_145634.jpg', 'Custom feature partition and entrance'],
      ['siteworking/IMG_20211118_172016.jpg', 'Completed custom display cabinetry']
    ]
  },
  salon: {
    title: 'Salon & Spa',
    images: [
      ['assets/IMG-20261216-WA0020.jpg', 'Spa-inspired bathroom finishes'],
      ['assets/IMG-20261216-WA0026.jpg', 'Vanity and mirror lighting detail']
    ]
  },
  restaurant: {
    title: 'Restaurant & Café',
    images: [
      ['assets/IMG-20261220-WA0045.jpg', 'Dining area with pendant lighting'],
      ['assets/IMG-20261220-WA0049.jpg', 'Warm dining room design'],
      ['siteworking/IMG_20221110_173146.jpg', 'Completed dining interior']
    ]
  },
  hotel: {
    title: 'Hotel Interior',
    images: [
      ['assets/IMG-20261220-WA0004.jpg', 'Hotel-style bedroom interior'],
      ['assets/IMG-20261216-WA0035.jpg', 'Refined lounge interior'],
      ['assets/IMG-20261216-WA0036.jpg', 'Contemporary sitting area']
    ]
  },
  reception: {
    title: 'Reception Area',
    images: [
      ['assets/IMG-20261220-WA0033.jpg', 'Grand entrance and reception concept'],
      ['siteworking/IMG_20220212_145643.jpg', 'On-site foyer and divider detail'],
      ['siteworking/IMG_20230129_112356.jpg', 'Completed entrance detail']
    ]
  }
};

const galleryDialog = document.getElementById('galleryDialog');
const galleryTitle = document.getElementById('galleryTitle');
const galleryGrid = document.getElementById('galleryGrid');

function openGallery(key) {
  const gallery = galleries[key];
  if (!gallery) {
    console.error(`Missing gallery data for "${key}"`);
    return;
  }

  galleryTitle.textContent = gallery.title;
  galleryGrid.replaceChildren(...gallery.images.map(([src, alt]) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery-item';
    const image = document.createElement('img');
    image.src = src;
    image.alt = alt;
    image.loading = 'lazy';
    const caption = document.createElement('figcaption');
    caption.textContent = alt;
    figure.append(image, caption);
    return figure;
  }));
  galleryDialog.showModal();
}

document.querySelectorAll('.space-tile').forEach(tile => {
  tile.addEventListener('click', () => openGallery(tile.dataset.gallery));
});

document.querySelectorAll('.port-item[data-gallery]').forEach(item => {
  item.addEventListener('click', () => openGallery(item.dataset.gallery));
  item.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openGallery(item.dataset.gallery);
    }
  });
});

document.querySelector('.gallery-close').addEventListener('click', () => galleryDialog.close());
galleryDialog.addEventListener('click', event => {
  if (event.target === galleryDialog) galleryDialog.close();
});


