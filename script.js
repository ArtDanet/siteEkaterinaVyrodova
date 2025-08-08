// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('primary-menu');

if (navToggle && menu) {
  navToggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
  const target = e.target;
  if (target instanceof HTMLAnchorElement && target.getAttribute('href')?.startsWith('#')) {
    const id = target.getAttribute('href');
    if (id && id.length > 1) {
      const section = document.querySelector(id);
      if (section) {
        e.preventDefault();
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
  // Lightbox open
  if (target instanceof HTMLImageElement && target.dataset.lightbox === 'true') {
    const fullSrc = target.dataset.fullsrc || target.src;
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    if (lb && lbImg) {
      lbImg.src = fullSrc;
      lb.setAttribute('aria-hidden', 'false');
      lb.classList.add('open');
    }
  }
});

// Current year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Lightbox close
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.querySelector('.lightbox-close');
if (lightbox && lightboxClose) {
  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
}

// VK Widgets
window.addEventListener('DOMContentLoaded', () => {
  const widgetContainer = document.getElementById('vk_group_widget');
  if (widgetContainer) {
    const vkScript = document.createElement('script');
    vkScript.src = 'https://vk.com/js/api/openapi.js?169';
    vkScript.async = true;
    vkScript.onload = () => {
      if (window.VK && window.VK.Widgets) {
        // Group: club225706690 — show last post
        window.VK.Widgets.Group('vk_group_widget', { mode: 4, width: 'auto', height: 420, color3: '4aa37c' }, 225706690);
      }
    };
    document.body.appendChild(vkScript);
  }
});

// Testimonials carousel scroll buttons
const scroller = document.getElementById('testimonials-scroller');
const prevBtn = document.getElementById('testimonials-prev');
const nextBtn = document.getElementById('testimonials-next');
if (scroller && prevBtn && nextBtn) {
  const scrollStep = 380; // px
  prevBtn.addEventListener('click', () => scroller.scrollBy({ left: -scrollStep, behavior: 'smooth' }));
  nextBtn.addEventListener('click', () => scroller.scrollBy({ left: scrollStep, behavior: 'smooth' }));
}


