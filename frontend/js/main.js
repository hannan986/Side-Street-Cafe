/* ── CONFIG ──────────────────────────────────────────────────────────────────── */
const API = 'http://127.0.0.1:8000/api';

/* ── NAVBAR ──────────────────────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when any nav link is clicked
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── SCROLL REVEAL ───────────────────────────────────────────────────────────── */
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── MENU ────────────────────────────────────────────────────────────────────── */
let menuData = {};
let activeCategory = 'starters';

async function loadMenu() {
  try {
    const res  = await fetch(`${API}/menu`);
    menuData   = await res.json();
    renderMenuCategory(activeCategory);
  } catch {
    document.getElementById('menu-loading').textContent = 'Failed to load menu. Is the server running?';
  }
}

function renderMenuCategory(cat) {
  const grid    = document.getElementById('menu-grid');
  const loading = document.getElementById('menu-loading');
  const items   = menuData[cat] || [];
  loading.style.display = 'none';
  grid.innerHTML = '';
  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card reveal';
    card.style.transitionDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="menu-card-body">
        <div class="menu-card-header">
          <span class="menu-card-name">${item.name}</span>
          <span class="menu-card-price">$${item.price.toFixed(2)}</span>
        </div>
        <p class="menu-card-desc">${item.description}</p>
      </div>`;
    grid.appendChild(card);
    // Trigger reveal
    setTimeout(() => observer.observe(card), 10);
  });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cat;
    renderMenuCategory(activeCategory);
  });
});

/* ── GALLERY ─────────────────────────────────────────────────────────────────── */
async function loadGallery() {
  try {
    const res   = await fetch(`${API}/gallery`);
    const items = await res.json();
    const grid  = document.getElementById('gallery-grid');
    document.getElementById('gallery-loading').style.display = 'none';
    items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'gallery-item';
      el.innerHTML = `
        <img src="${item.src}" alt="${item.alt}" loading="lazy" />
        <div class="gallery-overlay"><span>+</span></div>`;
      el.addEventListener('click', () => openLightbox(item.src, item.alt));
      grid.appendChild(el);
    });
  } catch {
    document.getElementById('gallery-loading').textContent = 'Gallery unavailable.';
  }
}

/* ── LIGHTBOX ────────────────────────────────────────────────────────────────── */
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* ── RESERVATION FORM ────────────────────────────────────────────────────────── */
// Set min date to today
const dateInput = document.querySelector('input[name="date"]');
if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

document.getElementById('reservation-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg  = document.getElementById('reservation-msg');
  const btn  = e.target.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(e.target).entries());
  data.guests = Number(data.guests) || 2;

  btn.disabled = true;
  btn.textContent = 'Sending…';
  msg.className = 'form-msg';
  msg.textContent = '';

  try {
    const res  = await fetch(`${API}/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    msg.className = 'form-msg success';
    msg.textContent = json.message;
    e.target.reset();
  } catch {
    msg.className = 'form-msg error';
    msg.textContent = 'Something went wrong. Please call us directly.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Confirm Reservation';
  }
});

/* ── CONTACT FORM ────────────────────────────────────────────────────────────── */
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg  = document.getElementById('contact-msg');
  const btn  = e.target.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(e.target).entries());

  btn.disabled = true;
  btn.textContent = 'Sending…';
  msg.className = 'form-msg';
  msg.textContent = '';

  try {
    const res  = await fetch(`${API}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    msg.className = 'form-msg success';
    msg.textContent = json.message;
    e.target.reset();
  } catch {
    msg.className = 'form-msg error';
    msg.textContent = 'Could not send message. Please email us directly.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }
});

/* ── SMOOTH ACTIVE NAV ───────────────────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${entry.target.id}` ? 'var(--gold)' : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);
sections.forEach(s => sectionObserver.observe(s));

/* ── INIT ────────────────────────────────────────────────────────────────────── */
loadMenu();
loadGallery();
