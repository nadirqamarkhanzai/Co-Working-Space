const loader = document.querySelector(".page-loader");
window.addEventListener("load", () => setTimeout(() => loader.classList.add("hidden"), 350));

const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 80);
  document.querySelector(".back-top").classList.toggle("visible", window.scrollY > 500);
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("open");
  navMenu.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-link, .nav-book").forEach(link => link.addEventListener("click", () => {
  menuToggle.classList.remove("open");
  navMenu.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll(".slider-dots button")];
let currentSlide = 0;
let sliderTimer;

function showSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}
function startSlider() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(() => showSlide(currentSlide + 1), 6000);
}
document.querySelector(".slider-btn.prev").addEventListener("click", () => { showSlide(currentSlide - 1); startSlider(); });
document.querySelector(".slider-btn.next").addEventListener("click", () => { showSlide(currentSlide + 1); startSlider(); });
dots.forEach((dot, index) => dot.addEventListener("click", () => { showSlide(index); startSlider(); }));
startSlider();

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll(".gallery-item").forEach(item => item.addEventListener("click", () => {
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector("img").alt;
  lightbox.classList.add("open");
}));
function closeLightbox() { lightbox.classList.remove("open"); lightboxImage.src = ""; }
document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });

document.querySelector(".back-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelectorAll(".price-btn").forEach(button => button.addEventListener("click", () => {
  document.querySelector("#subject").value = `${button.dataset.package} inquiry`;
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.querySelector("#name").focus(), 700);
}));

const form = document.querySelector("#contact-form");
const status = document.querySelector(".form-status");
form.addEventListener("submit", event => {
  event.preventDefault();
  status.className = "form-status";
  status.textContent = "";
  const requiredFields = [...form.querySelectorAll("[required]")];
  let valid = true;
  requiredFields.forEach(field => {
    const fieldValid = Boolean(field.value.trim()) && (field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
    field.classList.toggle("invalid", !fieldValid);
    if (!fieldValid) valid = false;
  });
  const phone = form.querySelector("#phone");
  const phoneValid = /^[+()\d\s-]{7,20}$/.test(phone.value.trim());
  phone.classList.toggle("invalid", !phoneValid);
  if (!phoneValid) valid = false;
  if (form.querySelector("#website").value) return;
  if (!valid) {
    status.className = "form-status error";
    status.textContent = "Please complete all fields with valid information.";
    return;
  }
  status.className = "form-status error";
  status.textContent = "Online submission is not configured yet. Please call or email us, or use WhatsApp.";
});
