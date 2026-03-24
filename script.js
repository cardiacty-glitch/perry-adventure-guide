// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// Season tabs
const stabs = document.querySelectorAll('.stab');
stabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const season = tab.dataset.season;
    stabs.forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.season-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById('season-' + season);
    if (panel) panel.classList.add('active');
  });
});

// Booking form submit
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = bookingForm.querySelector('button[type="submit"]');
    btn.textContent = '✓ Trip Request Sent!';
    btn.style.background = '#27ae60';
    btn.disabled = true;
    bookingForm.reset();
    setTimeout(() => {
      btn.textContent = 'Request My Trip';
      btn.style.background = '';
      btn.disabled = false;
    }, 5000);
  });
}

// Smooth scroll (offset for sticky nav)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 8;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }
  });
});
