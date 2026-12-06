// Basic mobile menu for all pages
document.querySelectorAll('.hamburger').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('active');
  });
});