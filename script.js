// Mobile nav toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Video modal (plays demo clip when a work item's play button is clicked)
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
