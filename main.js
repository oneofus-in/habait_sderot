gsap.registerPlugin(ScrollTrigger);

/* ============ HERO ENTRANCE (GSAP — timeline מורכב) ============ */
gsap.from(".hero-content > *", {
  opacity: 0,
  y: 40,
  duration: 0.9,
  stagger: 0.12,
  ease: "power3.out",
  delay: 0.15
});

gsap.from(".hero-logo-disc", {
  opacity: 0,
  scale: 0.8,
  duration: 1.2,
  ease: "back.out(1.6)",
  delay: 0.4
});

gsap.from(".hero-floating", {
  opacity: 0,
  scale: 0.6,
  duration: 0.7,
  stagger: 0.15,
  ease: "back.out(1.7)",
  delay: 0.9
});

/* hero parallax scrub — מצדיק GSAP */
gsap.to(".hero-logo-disc", {
  scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
  y: 80,
  scale: 0.95
});

/* ============ REVEAL — CSS + IntersectionObserver ============ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add("visible");
      revealObserver.unobserve(el.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ============ COUNTER — vanilla JS ============ */
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1500;
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(progress * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".stat-num").forEach(el => counterObserver.observe(el));

/* ============ TESTIMONIALS SLIDER (GSAP — מצדיק) ============ */
const slides = gsap.utils.toArray(".slide");
const dotsWrap = document.querySelector(".slider-dots");
let current = 0;
let autoplayTimer;
const SPEED_NORMAL = 5000;
const SPEED_HOVER  = 15000;

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "slider-dot" + (i === 0 ? " active" : "");
  dot.setAttribute("aria-label", `שקופית ${i + 1}`);
  dot.addEventListener("click", () => goTo(i));
  dotsWrap.appendChild(dot);
});
const dots = gsap.utils.toArray(".slider-dot");

function goTo(index) {
  if (index === current) return;
  const prev = current;
  current = (index + slides.length) % slides.length;

  gsap.to(slides[prev], {
    opacity: 0,
    x: 40,
    duration: 0.45,
    ease: "power2.in",
    onComplete: () => slides[prev].classList.remove("active")
  });

  slides[current].classList.add("active");
  gsap.fromTo(slides[current],
    { opacity: 0, x: -40 },
    { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
  );

  dots.forEach((d, i) => d.classList.toggle("active", i === current));
}

function startAutoplay(interval = SPEED_NORMAL) {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(() => goTo(current + 1), interval);
}

const sliderWrap = document.querySelector(".slider-wrap");
sliderWrap.addEventListener("mouseenter", () => startAutoplay(SPEED_HOVER));
sliderWrap.addEventListener("mouseleave", () => startAutoplay(SPEED_NORMAL));

document.querySelector(".slider-prev").addEventListener("click", () => goTo(current - 1));
document.querySelector(".slider-next").addEventListener("click", () => goTo(current + 1));

document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") goTo(current + 1);
  if (e.key === "ArrowRight") goTo(current - 1);
});

startAutoplay();

/* ============ NAV SHADOW ============ */
ScrollTrigger.create({
  start: "top -50",
  end: 99999,
  toggleClass: { className: "scrolled", targets: ".nav-wrap" }
});
