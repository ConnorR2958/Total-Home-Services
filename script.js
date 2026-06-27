const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll('.fade-up').forEach((element) => observer.observe(element));

const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 420) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const faqButtons = document.querySelectorAll('.faq-item');
faqButtons.forEach((button) => {
  button.addEventListener('click', () => {
    faqButtons.forEach((item) => item.classList.remove('active'));
    faqButtons.forEach((item) => item.setAttribute('aria-expanded', 'false'));
    button.classList.add('active');
    button.setAttribute('aria-expanded', 'true');
  });
});

const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.carousel-dot');
let currentTestimonial = 0;

function updateTestimonial(index) {
  testimonials.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === index);
    dots[idx].classList.toggle('active', idx === index);
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentTestimonial = index;
    updateTestimonial(index);
  });
});

setInterval(() => {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  updateTestimonial(currentTestimonial);
}, 6500);

const form = document.getElementById('estimate-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const service = form.service.value;
  alert(`Thank you, ${name}. Your request for ${service || 'a service'} has been received. We will contact you shortly.`);
  form.reset();
});

window.addEventListener('load', () => {
  document.querySelector('.page-loader').classList.add('hidden');
  setTimeout(() => {
    document.querySelector('.page-loader').remove();
  }, 400);
});
