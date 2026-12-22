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
  const form = e.currentTarget;
  const data = new FormData(form);
  const name = [data.get('firstName'), data.get('lastName')].filter(Boolean).join(' ');
  const message = [
    `New enquiry from ${name}`,
    `Phone: ${data.get('phone') || 'Not provided'}`,
    `Email: ${data.get('email') || 'Not provided'}`,
    `Project type: ${data.get('projectType') || 'Not specified'}`,
    `Project details: ${data.get('projectDetails') || 'Not provided'}`
  ].join('\n');

  window.open(`https://wa.me/919811932393?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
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
    title: 'Living Room',
    images: [
      ['Living%20room/WhatsApp%20Image%202026-12-21%20at%204.50.32%20PM%20%281%29.jpeg', 'Living room interior 1'],
      ['Living%20room/WhatsApp%20Image%202026-12-21%20at%204.50.32%20PM.jpeg', 'Living room interior 2'],
      ['Living%20room/WhatsApp%20Image%202026-12-21%20at%204.50.33%20PM%20%281%29.jpeg', 'Living room interior 3'],
      ['Living%20room/WhatsApp%20Image%202026-12-21%20at%204.50.33%20PM%20%282%29.jpeg', 'Living room interior 4'],
      ['Living%20room/WhatsApp%20Image%202026-12-21%20at%204.50.33%20PM%20%283%29.jpeg', 'Living room interior 5'],
      ['Living%20room/WhatsApp%20Image%202026-12-21%20at%204.50.33%20PM.jpeg', 'Living room interior 6'],
      ['Living%20room/WhatsApp%20Image%202026-12-21%20at%204.50.34%20PM.jpeg', 'Living room interior 7']
    ]
  },
  'drawing-room': {
    title: 'Drawing Room',
    images: [
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.41%20PM%20%281%29.jpeg', 'Drawing room interior 1'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.41%20PM%20%282%29.jpeg', 'Drawing room interior 2'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.41%20PM.jpeg', 'Drawing room interior 3'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.42%20PM%20%281%29.jpeg', 'Drawing room interior 4'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.42%20PM%20%282%29.jpeg', 'Drawing room interior 5'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.42%20PM.jpeg', 'Drawing room interior 6'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.43%20PM%20%281%29.jpeg', 'Drawing room interior 7'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.43%20PM%20%282%29.jpeg', 'Drawing room interior 8'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.43%20PM%20%283%29.jpeg', 'Drawing room interior 9'],
      ['drawing%20room/WhatsApp%20Image%202026-12-21%20at%204.51.43%20PM.jpeg', 'Drawing room interior 10']
    ]
  },
  'master-bedroom': {
    title: 'Master Bedroom',
    images: [
      ['Master%20bedroom/WhatsApp%20Image%202026-12-21%20at%204.52.57%20PM%20%281%29.jpeg', 'Master bedroom interior 1'],
      ['Master%20bedroom/WhatsApp%20Image%202026-12-21%20at%204.52.57%20PM.jpeg', 'Master bedroom interior 2'],
      ['Master%20bedroom/WhatsApp%20Image%202026-12-21%20at%204.52.58%20PM%20%281%29.jpeg', 'Master bedroom interior 3'],
      ['Master%20bedroom/WhatsApp%20Image%202026-12-21%20at%204.52.58%20PM.jpeg', 'Master bedroom interior 4']
    ]
  },
  'guest-bedroom': {
    title: 'Guest Bedroom',
    images: [
      ['Guest%20Bedroom/WhatsApp%20Image%202026-12-21%20at%204.53.57%20PM.jpeg', 'Guest bedroom interior 1'],
      ['Guest%20Bedroom/WhatsApp%20Image%202026-12-21%20at%204.53.58%20PM%20%281%29.jpeg', 'Guest bedroom interior 2'],
      ['Guest%20Bedroom/WhatsApp%20Image%202026-12-21%20at%204.53.58%20PM%20%282%29.jpeg', 'Guest bedroom interior 3'],
      ['Guest%20Bedroom/WhatsApp%20Image%202026-12-21%20at%204.53.58%20PM%20%283%29.jpeg', 'Guest bedroom interior 4'],
      ['Guest%20Bedroom/WhatsApp%20Image%202026-12-21%20at%204.53.58%20PM.jpeg', 'Guest bedroom interior 5']
    ]
  },
  kitchen: {
    title: 'Modular Kitchen',
    images: [
      ['Modeller%20Kitchen/WhatsApp%20Image%202026-12-21%20at%204.55.27%20PM%20%281%29.jpeg', 'Modular kitchen interior 1'],
      ['Modeller%20Kitchen/WhatsApp%20Image%202026-12-21%20at%204.55.27%20PM%20%282%29.jpeg', 'Modular kitchen interior 2'],
      ['Modeller%20Kitchen/WhatsApp%20Image%202026-12-21%20at%204.55.27%20PM%20%283%29.jpeg', 'Modular kitchen interior 3'],
      ['Modeller%20Kitchen/WhatsApp%20Image%202026-12-21%20at%204.55.27%20PM.jpeg', 'Modular kitchen interior 4'],
      ['Modeller%20Kitchen/WhatsApp%20Image%202026-12-21%20at%204.55.28%20PM%20%281%29.jpeg', 'Modular kitchen interior 5'],
      ['Modeller%20Kitchen/WhatsApp%20Image%202026-12-21%20at%204.55.28%20PM%20%282%29.jpeg', 'Modular kitchen interior 6'],
      ['Modeller%20Kitchen/WhatsApp%20Image%202026-12-21%20at%204.55.28%20PM.jpeg', 'Modular kitchen interior 7']
    ]
  },
  dining: {
    title: 'Dining Area',
    images: [
      ['Dining%20Area/WhatsApp%20Image%202026-12-21%20at%204.56.47%20PM%20%281%29.jpeg', 'Dining area interior 1'],
      ['Dining%20Area/WhatsApp%20Image%202026-12-21%20at%204.56.47%20PM%20%282%29.jpeg', 'Dining area interior 2'],
      ['Dining%20Area/WhatsApp%20Image%202026-12-21%20at%204.56.47%20PM.jpeg', 'Dining area interior 3'],
      ['Dining%20Area/WhatsApp%20Image%202026-12-21%20at%204.56.48%20PM%20%281%29.jpeg', 'Dining area interior 4'],
      ['Dining%20Area/WhatsApp%20Image%202026-12-21%20at%204.56.48%20PM%20%282%29.jpeg', 'Dining area interior 5'],
      ['Dining%20Area/WhatsApp%20Image%202026-12-21%20at%204.56.48%20PM%20%283%29.jpeg', 'Dining area interior 6'],
      ['Dining%20Area/WhatsApp%20Image%202026-12-21%20at%204.56.48%20PM.jpeg', 'Dining area interior 7']
    ]
  },
  bathroom: {
    title: 'Bathroom',
    images: [
      ['Bathroom%20Design/WhatsApp%20Image%202026-12-21%20at%204.58.10%20PM.jpeg', 'Bathroom design 1'],
      ['Bathroom%20Design/WhatsApp%20Image%202026-12-21%20at%204.58.11%20PM%20%281%29.jpeg', 'Bathroom design 2'],
      ['Bathroom%20Design/WhatsApp%20Image%202026-12-21%20at%204.58.11%20PM%20%282%29.jpeg', 'Bathroom design 3'],
      ['Bathroom%20Design/WhatsApp%20Image%202026-12-21%20at%204.58.11%20PM.jpeg', 'Bathroom design 4'],
      ['Bathroom%20Design/WhatsApp%20Image%202026-12-21%20at%204.58.12%20PM%20%281%29.jpeg', 'Bathroom design 5'],
      ['Bathroom%20Design/WhatsApp%20Image%202026-12-21%20at%204.58.12%20PM%20%282%29.jpeg', 'Bathroom design 6'],
      ['Bathroom%20Design/WhatsApp%20Image%202026-12-21%20at%204.58.12%20PM.jpeg', 'Bathroom design 7']
    ]
  },
  foyer: {
    title: 'Entrance & Foyer',
    images: [
      ['Entrance%20Foyer/WhatsApp%20Image%202026-12-21%20at%204.59.23%20PM.jpeg', 'Entrance foyer design 1'],
      ['Entrance%20Foyer/WhatsApp%20Image%202026-12-21%20at%204.59.24%20PM%20%281%29.jpeg', 'Entrance foyer design 2'],
      ['Entrance%20Foyer/WhatsApp%20Image%202026-12-21%20at%204.59.24%20PM%20%282%29.jpeg', 'Entrance foyer design 3'],
      ['Entrance%20Foyer/WhatsApp%20Image%202026-12-21%20at%204.59.24%20PM.jpeg', 'Entrance foyer design 4'],
      ['Entrance%20Foyer/WhatsApp%20Image%202026-12-21%20at%204.59.25%20PM%20%281%29.jpeg', 'Entrance foyer design 5'],
      ['Entrance%20Foyer/WhatsApp%20Image%202026-12-21%20at%204.59.25%20PM%20%282%29.jpeg', 'Entrance foyer design 6'],
      ['Entrance%20Foyer/WhatsApp%20Image%202026-12-21%20at%204.59.25%20PM.jpeg', 'Entrance foyer design 7']
    ]
  },
  pooja: {
    title: 'Pooja Room',
    images: [
      ['Pooja%20Room/WhatsApp%20Image%202026-12-21%20at%205.00.02%20PM%20%281%29.jpeg', 'Pooja room interior 1'],
      ['Pooja%20Room/WhatsApp%20Image%202026-12-21%20at%205.00.02%20PM%20%282%29.jpeg', 'Pooja room interior 2'],
      ['Pooja%20Room/WhatsApp%20Image%202026-12-21%20at%205.00.02%20PM.jpeg', 'Pooja room interior 3'],
      ['Pooja%20Room/WhatsApp%20Image%202026-12-21%20at%205.00.03%20PM%20%281%29.jpeg', 'Pooja room interior 4'],
      ['Pooja%20Room/WhatsApp%20Image%202026-12-21%20at%205.00.03%20PM%20%282%29.jpeg', 'Pooja room interior 5'],
      ['Pooja%20Room/WhatsApp%20Image%202026-12-21%20at%205.00.03%20PM%20%283%29.jpeg', 'Pooja room interior 6'],
      ['Pooja%20Room/WhatsApp%20Image%202026-12-21%20at%205.00.03%20PM.jpeg', 'Pooja room interior 7']
    ]
  },
  wardrobe: {
    title: 'Wardrobe & Dressing',
    images: [
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.03%20PM%20%281%29.jpeg', 'Wardrobe design 1'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.03%20PM.jpeg', 'Wardrobe design 2'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.04%20PM%20%281%29.jpeg', 'Wardrobe design 3'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.04%20PM%20%282%29.jpeg', 'Wardrobe design 4'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.04%20PM%20%283%29.jpeg', 'Wardrobe design 5'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.04%20PM.jpeg', 'Wardrobe design 6'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.05%20PM%20%281%29.jpeg', 'Wardrobe design 7'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.05%20PM%20%282%29.jpeg', 'Wardrobe design 8'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.05%20PM%20%283%29.jpeg', 'Wardrobe design 9'],
      ['Wardrobe%20Design/WhatsApp%20Image%202026-12-21%20at%205.01.05%20PM.jpeg', 'Wardrobe design 10']
    ]
  },
  staircase: {
    title: 'Staircase',
    images: [
      ['Stairscase/WhatsApp%20Image%202026-12-21%20at%205.02.01%20PM.jpeg', 'Staircase design 1'],
      ['Stairscase/WhatsApp%20Image%202026-12-21%20at%205.02.02%20PM%20%281%29.jpeg', 'Staircase design 2'],
      ['Stairscase/WhatsApp%20Image%202026-12-21%20at%205.02.02%20PM%20%282%29.jpeg', 'Staircase design 3'],
      ['Stairscase/WhatsApp%20Image%202026-12-21%20at%205.02.02%20PM%20%283%29.jpeg', 'Staircase design 4'],
      ['Stairscase/WhatsApp%20Image%202026-12-21%20at%205.02.02%20PM.jpeg', 'Staircase design 5'],
      ['Stairscase/WhatsApp%20Image%202026-12-21%20at%205.02.03%20PM%20%281%29.jpeg', 'Staircase design 6'],
      ['Stairscase/WhatsApp%20Image%202026-12-21%20at%205.02.03%20PM.jpeg', 'Staircase design 7']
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
      ['Showroom/WhatsApp%20Image%202026-12-21%20at%205.13.12%20PM%20%281%29.jpeg', 'Showroom interior 1'],
      ['Showroom/WhatsApp%20Image%202026-12-21%20at%205.13.12%20PM%20%282%29.jpeg', 'Showroom interior 2'],
      ['Showroom/WhatsApp%20Image%202026-12-21%20at%205.13.12%20PM.jpeg', 'Showroom interior 3'],
      ['Showroom/WhatsApp%20Image%202026-12-21%20at%205.13.13%20PM%20%281%29.jpeg', 'Showroom interior 4'],
      ['Showroom/WhatsApp%20Image%202026-12-21%20at%205.13.13%20PM%20%282%29.jpeg', 'Showroom interior 5'],
      ['Showroom/WhatsApp%20Image%202026-12-21%20at%205.13.13%20PM%20%283%29.jpeg', 'Showroom interior 6'],
      ['Showroom/WhatsApp%20Image%202026-12-21%20at%205.13.13%20PM.jpeg', 'Showroom interior 7']
    ]
  },
  salon: {
    title: 'Salon & Spa',
    images: [
      ['salon%20%20spa/WhatsApp%20Image%202026-12-21%20at%205.18.06%20PM%20%281%29.jpeg', 'Salon and spa interior 1'],
      ['salon%20%20spa/WhatsApp%20Image%202026-12-21%20at%205.18.06%20PM%20%282%29.jpeg', 'Salon and spa interior 2'],
      ['salon%20%20spa/WhatsApp%20Image%202026-12-21%20at%205.18.06%20PM%20%283%29.jpeg', 'Salon and spa interior 3'],
      ['salon%20%20spa/WhatsApp%20Image%202026-12-21%20at%205.18.06%20PM.jpeg', 'Salon and spa interior 4'],
      ['salon%20%20spa/WhatsApp%20Image%202026-12-21%20at%205.18.07%20PM%20%281%29.jpeg', 'Salon and spa interior 5'],
      ['salon%20%20spa/WhatsApp%20Image%202026-12-21%20at%205.18.07%20PM.jpeg', 'Salon and spa interior 6']
    ]
  },
  restaurant: {
    title: 'Restaurant & Café',
    images: [
      ['Restaurant%20Cafe/WhatsApp%20Image%202026-12-21%20at%205.23.06%20PM.jpeg', 'Restaurant and cafe interior 1'],
      ['Restaurant%20Cafe/WhatsApp%20Image%202026-12-21%20at%205.23.07%20PM%20%281%29.jpeg', 'Restaurant and cafe interior 2'],
      ['Restaurant%20Cafe/WhatsApp%20Image%202026-12-21%20at%205.23.07%20PM%20%282%29.jpeg', 'Restaurant and cafe interior 3'],
      ['Restaurant%20Cafe/WhatsApp%20Image%202026-12-21%20at%205.23.07%20PM%20%283%29.jpeg', 'Restaurant and cafe interior 4'],
      ['Restaurant%20Cafe/WhatsApp%20Image%202026-12-21%20at%205.23.07%20PM.jpeg', 'Restaurant and cafe interior 5'],
      ['Restaurant%20Cafe/WhatsApp%20Image%202026-12-21%20at%205.23.08%20PM.jpeg', 'Restaurant and cafe interior 6']
    ]
  },
  hotel: {
    title: 'Hotel Interior',
    images: [
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.00%20PM%20%281%29.jpeg', 'Hotel interior 1'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.00%20PM.jpeg', 'Hotel interior 2'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.01%20PM%20%281%29.jpeg', 'Hotel interior 3'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.01%20PM%20%282%29.jpeg', 'Hotel interior 4'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.01%20PM.jpeg', 'Hotel interior 5'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.02%20PM%20%281%29.jpeg', 'Hotel interior 6'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.02%20PM%20%282%29.jpeg', 'Hotel interior 7'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.02%20PM.jpeg', 'Hotel interior 8'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.03%20PM%20%281%29.jpeg', 'Hotel interior 9'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.03%20PM%20%282%29.jpeg', 'Hotel interior 10'],
      ['Hotel%20Interior/WhatsApp%20Image%202026-12-21%20at%205.26.03%20PM.jpeg', 'Hotel interior 11']
    ]
  },
  reception: {
    title: 'Reception Area',
    images: [
      ['Reception%20Area/WhatsApp%20Image%202026-12-21%20at%205.31.22%20PM%20%281%29.jpeg', 'Reception area interior 1'],
      ['Reception%20Area/WhatsApp%20Image%202026-12-21%20at%205.31.22%20PM.jpeg', 'Reception area interior 2'],
      ['Reception%20Area/WhatsApp%20Image%202026-12-21%20at%205.31.23%20PM%20%281%29.jpeg', 'Reception area interior 3'],
      ['Reception%20Area/WhatsApp%20Image%202026-12-21%20at%205.31.23%20PM.jpeg', 'Reception area interior 4'],
      ['Reception%20Area/WhatsApp%20Image%202026-12-21%20at%205.31.24%20PM%20%281%29.jpeg', 'Reception area interior 5'],
      ['Reception%20Area/WhatsApp%20Image%202026-12-21%20at%205.31.24%20PM%20%282%29.jpeg', 'Reception area interior 6'],
      ['Reception%20Area/WhatsApp%20Image%202026-12-21%20at%205.31.24%20PM.jpeg', 'Reception area interior 7'],
      ['Reception%20Area/WhatsApp%20Image%202026-12-21%20at%205.31.25%20PM.jpeg', 'Reception area interior 8']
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


