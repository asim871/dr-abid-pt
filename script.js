const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealBlocks = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealBlocks.forEach((block) => revealObserver.observe(block));

const testimonials = [...document.querySelectorAll('.testimonial')];
const dots = [...document.querySelectorAll('.slider-dot')];

let currentSlide = 0;

function renderSlide(index) {
  testimonials.forEach((item, i) => {
    item.classList.toggle('active', i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

if (testimonials.length && dots.length) {
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentSlide = index;
      renderSlide(currentSlide);
    });
  });

  setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonials.length;
    renderSlide(currentSlide);
  }, 5000);
}

const contactForm = document.getElementById('contactForm');
const formSuccess = document.querySelector('.form-success');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const phone = formData.get('phone').trim();
    const email = formData.get('email').trim();
    const service = formData.get('service');
    const message = formData.get('message').trim();

    const whatsappMessage = [
      'Hello Rehave Physiotherapy,',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service Needed: ${service}`,
      `Message: ${message || 'Not provided'}`,
    ].join('\n');

    if (formSuccess) {
      formSuccess.textContent = `Thank you, ${name}! Opening WhatsApp to send your request...`;
    }

    window.location.href = `https://wa.me/923482628196?text=${encodeURIComponent(whatsappMessage)}`;
  });
}
