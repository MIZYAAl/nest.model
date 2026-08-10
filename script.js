const root = document.documentElement;

const initTheme = () => {
  const lightBtn = document.getElementById('themeLight');
  const darkBtn = document.getElementById('themeDark');

  if (!lightBtn || !darkBtn) return;

  const savedMode = localStorage.getItem('nest-theme') || 'light';

  const applyTheme = (mode) => {
    const isDark = mode === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    lightBtn.classList.toggle('active', !isDark);
    darkBtn.classList.toggle('active', isDark);
  };

  applyTheme(savedMode);

  lightBtn.addEventListener('click', () => {
    applyTheme('light');
    localStorage.setItem('nest-theme', 'light');
  });

  darkBtn.addEventListener('click', () => {
    applyTheme('dark');
    localStorage.setItem('nest-theme', 'dark');
  });
};

const initBurger = () => {
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  if (!burger || !navLinks) return;

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    burger.classList.toggle('open');
  });
};

const initSliders = () => {
  const sliders = document.querySelectorAll('[class*="slider"]');

  sliders.forEach((slider) => {
    const slides = slider.querySelectorAll(':scope > .slider-track > .slide');
    const dotsWrap = slider.querySelector(':scope > .slider-dots');

    if (slides.length === 0) return;

    let activeIndex = 0;

    if (dotsWrap) {
      slides.forEach((_, index) => {
        const dot = document.createElement('span');
        if (index === 0) dot.classList.add('active');
        dotsWrap.appendChild(dot);
      });
    }

    const dots = Array.from(slider.querySelectorAll(':scope > .slider-dots > span'));

    const goToSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    };

    const intervalValue = Number(slider.dataset.interval || 4200);

    if (slides.length > 1) {
      setInterval(() => {
        activeIndex = (activeIndex + 1) % slides.length;
        goToSlide(activeIndex);
      }, intervalValue);
    }
  });
};

const initVideoModal = () => {
  const playButtons = document.querySelectorAll('[data-video]');
  const modal = document.getElementById('videoModal');
  const close = document.getElementById('videoClose');
  const video = document.getElementById('modalVideo');

  if (!modal || !video || !playButtons.length) return;

  playButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const src = button.getAttribute('data-video');

      if (src) {
        video.setAttribute('src', src);
      }

      modal.classList.add('open');
      video.play();
    });
  });

  if (close) {
    close.addEventListener('click', () => {
      modal.classList.remove('open');
      if (!video.paused) {
        video.pause();
      }
      video.removeAttribute('src');
    });
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.remove('open');
      if (!video.paused) {
        video.pause();
      }
      video.removeAttribute('src');
    }
  });
};

const initContactForm = () => {
  const form = document.getElementById('contactForm');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');

    if (button) {
      const originalText = button.textContent;
      button.textContent = 'Thanks — we will reach out soon.';

      window.setTimeout(() => {
        button.textContent = originalText;
        form.reset();
      }, 1800);
    }
  });
};

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initBurger();
  initSliders();
  initVideoModal();
  initContactForm();
});
