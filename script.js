// Mobile nav toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Video modal (still used by MomFlex / My Trade Pal demo play buttons)
const modal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const videoClose = document.getElementById('videoClose');

document.querySelectorAll('.play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const src = btn.getAttribute('data-video');
    modalVideo.src = src;
    modal.classList.add('open');
    modalVideo.play();
  });
});

function closeModal() {
  modal.classList.remove('open');
  modalVideo.pause();
  modalVideo.src = '';
}

videoClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Auto-advancing project media sliders (image + overlaid text per slide)
document.querySelectorAll('.slider').forEach(slider => {
  const slides = Array.from(slider.querySelectorAll('.slide'));
  const dotsWrap = slider.querySelector('.slider-dots');
  const interval = parseInt(slider.getAttribute('data-interval'), 10) || 4000;
  let current = 0;
  let timer = null;

  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  function start() {
    timer = setInterval(next, interval);
  }
  function stop() {
    clearInterval(timer);
  }

  start();
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
});

// Demo-only contact form (no backend wired up in this model)
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('This is a model page — the send button is not wired to an email service yet.');
});

// Simple scroll-reveal for sections
const revealTargets = document.querySelectorAll('.section');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(section => {
  section.style.opacity = 0;
  section.style.transform = 'translateY(24px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  io.observe(section);
});
