"use strict";

document.documentElement.classList.add("js");
document.getElementById("year").textContent = String(new Date().getFullYear());

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("main-nav");
menuToggle.hidden = false;

function closeMenu() {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    closeMenu();
    menuToggle.focus();
  }
});

const vehicle = document.getElementById("vehicle");
function updatePrices() {
  document.querySelectorAll("[data-prices]").forEach((price) => {
    price.textContent = `\u00a3${price.dataset.prices.split(",")[Number(vehicle.value)]}`;
  });
  document.getElementById("price-context").textContent = `Showing prices for: ${vehicle.selectedOptions[0].textContent}.`;
}
vehicle.addEventListener("change", updatePrices);
updatePrices();

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("service").value = link.dataset.service;
  });
});

const form = document.getElementById("quote-form");
const submitButton = form.querySelector('button[type="submit"]');
const formStatus = document.getElementById("form-status");
const hostingNotice = document.getElementById("hosting-notice");
const previewHost = location.hostname.endsWith(".github.io") ||
  ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) ||
  location.protocol === "file:";

// Pages cannot receive Netlify submissions. Never report a demo request as delivered.
hostingNotice.hidden = !previewHost;
submitButton.disabled = previewHost;
if (previewHost) {
  submitButton.textContent = "Demo only \u2014 call for a quote";
  submitButton.setAttribute("aria-describedby", "hosting-notice");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (previewHost) {
    formStatus.textContent = "This demo cannot send enquiries. Please call 07985 611793 or use the email link.";
    formStatus.classList.add("is-error");
    return;
  }
  if (submitButton.disabled || !form.reportValidity()) return;
  submitButton.disabled = true;
  submitButton.textContent = "Sending your request...";
  formStatus.textContent = "";
  formStatus.classList.remove("is-error");
  form.setAttribute("aria-busy", "true");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, value));
    const response = await fetch("./", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Quote submission failed with HTTP ${response.status}.`);
    form.reset();
    form.hidden = true;
    hostingNotice.hidden = true;
    const success = document.getElementById("form-success");
    success.hidden = false;
    success.focus();
  } catch (error) {
    console.error("Quote form submission error:", error);
    formStatus.textContent = "We couldn't confirm your request was sent. Your details are still here. Please try again, or call 07985 611793.";
    formStatus.classList.add("is-error");
  } finally {
    clearTimeout(timeout);
    form.removeAttribute("aria-busy");
    submitButton.disabled = false;
    submitButton.textContent = "Send my quote request \u2197";
  }
});

document.getElementById("management-banner").hidden = !SITE_CONFIG.showManagementBanner;
document.querySelector(".management-slot").hidden = !SITE_CONFIG.showManagementBanner;

if (SITE_CONFIG.tiktokUrl) {
  const tiktok = new URL(SITE_CONFIG.tiktokUrl);
  if (tiktok.protocol !== "https:" || !["tiktok.com", "www.tiktok.com"].includes(tiktok.hostname) || !tiktok.pathname.startsWith("/@")) {
    throw new Error("tiktokUrl must be an HTTPS TikTok profile URL beginning with /@.");
  }
  document.querySelectorAll('[data-social="tiktok"]').forEach((link) => {
    link.href = tiktok.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "LS Mobile Valeting on TikTok");
    if (link.textContent.trim() === "TikTok preview") link.textContent = "TikTok \u2197";
  });
  document.querySelector("[data-tiktok-label]").textContent = "TikTok \u2197";
}

const today = new Date();
const years = today.getFullYear() - 2008 - (today.getMonth() < 2 ? 1 : 0);
const counters = [
  { element: document.querySelector('[data-counter="years"]'), value: years, decimals: 0 },
  { element: document.querySelector('[data-counter="rating"]'), value: SITE_CONFIG.googleRating, decimals: 1 }
];
if (!Number.isFinite(SITE_CONFIG.googleRating) || SITE_CONFIG.googleRating < 1 || SITE_CONFIG.googleRating > 5) {
  throw new Error("googleRating must be a verified rating between 1 and 5.");
}
document.getElementById("years-stat").setAttribute("aria-label", `${years} years in business`);
document.getElementById("rating-stat").setAttribute("aria-label", `Google rating: ${SITE_CONFIG.googleRating} out of 5`);
if (SITE_CONFIG.carsDetailed !== null) {
  if (!Number.isSafeInteger(SITE_CONFIG.carsDetailed) || SITE_CONFIG.carsDetailed < 0) {
    throw new Error("carsDetailed must be null or a verified non-negative integer.");
  }
  counters.push({ element: document.querySelector('[data-counter="cars"]'), value: SITE_CONFIG.carsDetailed, decimals: 0 });
  document.getElementById("cars-stat").setAttribute("aria-label", `${SITE_CONFIG.carsDetailed} cars detailed`);
  document.getElementById("cars-note").textContent = "Cars detailed. Every one treated like our own.";
}

function counterText(value, decimals) {
  return value.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

const comparison = document.getElementById("comparison");
const comparisonRange = document.getElementById("comparison-range");
comparisonRange.disabled = false;
function updateComparison() {
  comparison.style.setProperty("--position", `${comparisonRange.value}%`);
  comparisonRange.setAttribute("aria-valuetext", `${comparisonRange.value} percent before photo visible`);
}
comparisonRange.addEventListener("input", updateComparison);
let comparisonPointer = null;
function compareAt(clientX) {
  const bounds = comparison.getBoundingClientRect();
  comparisonRange.value = String(Math.round(Math.max(0, Math.min(100, (clientX - bounds.left) / bounds.width * 100))));
  updateComparison();
}
comparisonRange.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  comparisonPointer = event.pointerId;
  comparisonRange.setPointerCapture(event.pointerId);
  comparisonRange.focus({ preventScroll: true });
  compareAt(event.clientX);
});
comparisonRange.addEventListener("pointermove", (event) => {
  if (comparisonPointer === event.pointerId) compareAt(event.clientX);
});
function finishComparison(event) {
  if (comparisonPointer !== event.pointerId) return;
  if (comparisonRange.hasPointerCapture(event.pointerId)) comparisonRange.releasePointerCapture(event.pointerId);
  comparisonPointer = null;
}
comparisonRange.addEventListener("pointerup", finishComparison);
comparisonRange.addEventListener("pointercancel", finishComparison);
updateComparison();

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const motionToggle = document.getElementById("motion-toggle");
const reviewViewport = document.getElementById("review-viewport");
const reviewTrack = document.getElementById("review-grid");
const reviewPause = document.getElementById("reviews-pause");
const animationsAvailable = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
let manuallyPaused = false;
let motionPaused = reducedMotion.matches;
let reviewsPaused = false;
let reviewsHovered = false;
let reviewsFocused = false;
let reviewsInView = false;
let reviewLoopWidth = 0;
let reviewRemainder = 0;
let animationContext;
let lenis;

motionToggle.hidden = false;
document.getElementById("carousel-controls").hidden = false;

function updateReviewControl() {
  reviewPause.disabled = motionPaused;
  reviewPause.setAttribute("aria-pressed", String(reviewsPaused || motionPaused));
  reviewPause.textContent = motionPaused ? "Motion paused" : reviewsPaused ? "Play reviews" : "Pause reviews";
}
reviewPause.addEventListener("click", () => {
  reviewsPaused = !reviewsPaused;
  updateReviewControl();
});
function pauseReviews() {
  reviewsPaused = true;
  updateReviewControl();
}
reviewViewport.addEventListener("pointerdown", pauseReviews);
reviewViewport.addEventListener("wheel", pauseReviews, { passive: true });
reviewViewport.addEventListener("keydown", pauseReviews);
reviewViewport.addEventListener("mouseenter", () => { reviewsHovered = true; });
reviewViewport.addEventListener("mouseleave", () => { reviewsHovered = false; });
reviewViewport.addEventListener("focusin", () => { reviewsFocused = true; });
reviewViewport.addEventListener("focusout", (event) => { reviewsFocused = reviewViewport.contains(event.relatedTarget); });

function moveReview(direction) {
  pauseReviews();
  const width = reviewTrack.firstElementChild.getBoundingClientRect().width + 18;
  reviewViewport.scrollBy({ left: direction * width, behavior: motionPaused ? "instant" : "smooth" });
}
document.getElementById("reviews-prev").addEventListener("click", () => moveReview(-1));
document.getElementById("reviews-next").addEventListener("click", () => moveReview(1));
new IntersectionObserver(([entry]) => { reviewsInView = entry.isIntersecting; }, { threshold: .1 }).observe(reviewViewport);
new ResizeObserver(() => {
  const firstCopy = reviewTrack.querySelector("[data-review-copy]");
  reviewLoopWidth = firstCopy ? firstCopy.offsetLeft - reviewTrack.firstElementChild.offsetLeft : 0;
}).observe(reviewTrack);

function applyMotionPreferences() {
  motionPaused = reducedMotion.matches || manuallyPaused;
  document.documentElement.classList.toggle("motion-paused", motionPaused);
  document.documentElement.classList.toggle("motion-enabled", !motionPaused && animationsAvailable);
  motionToggle.disabled = reducedMotion.matches;
  motionToggle.setAttribute("aria-pressed", String(motionPaused));
  motionToggle.textContent = reducedMotion.matches ? "Reduced motion" : motionPaused ? "Resume motion \u25b7" : "Pause motion \u2161";
  updateReviewControl();
  if (animationContext) animationContext.revert();
  if (lenis) {
    lenis.destroy();
    lenis = undefined;
  }
  counters.forEach(({ element, value, decimals }) => { element.textContent = counterText(value, decimals); });
  if (motionPaused || !animationsAvailable) return;

  // Keep native touch scrolling; smooth only wheel input on fine-pointer devices.
  if (typeof Lenis !== "undefined" && finePointer.matches) {
    lenis = new Lenis({ lerp: .09, smoothWheel: true, syncTouch: false, anchors: { offset: -110 } });
    lenis.on("scroll", ScrollTrigger.update);
  }
  animationContext = gsap.context((context) => {
    ScrollTrigger.batch(".reveal", {
      start: "top 96%",
      once: true,
      interval: .04,
      onEnter: (elements) => context.add(() => {
        gsap.fromTo(elements, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .06, ease: "power3.out", overwrite: true });
      })
    });
    counters.forEach(({ element, value, decimals }) => {
      const count = { value: 0 };
      gsap.to(count, {
        value, duration: 1.7, ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 95%", once: true },
        onUpdate: () => { element.textContent = counterText(count.value, decimals); }
      });
    });
    const cleanups = [];
    if (finePointer.matches) {
      document.querySelectorAll(".magnetic").forEach((button) => {
        const moveX = gsap.quickTo(button, "x", { duration: .4, ease: "power3.out" });
        const moveY = gsap.quickTo(button, "y", { duration: .4, ease: "power3.out" });
        let bounds;
        const enter = () => { bounds = button.getBoundingClientRect(); };
        const move = (event) => {
          if (!bounds) return;
          moveX((event.clientX - bounds.left - bounds.width / 2) * .07);
          moveY((event.clientY - bounds.top - bounds.height / 2) * .15);
        };
        const leave = () => { moveX(0); moveY(0); bounds = undefined; };
        button.addEventListener("pointerenter", enter);
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          button.removeEventListener("pointerenter", enter);
          button.removeEventListener("pointermove", move);
          button.removeEventListener("pointerleave", leave);
        });
      });
    }
    return () => cleanups.forEach(cleanup => cleanup());
  });
}

if (animationsAvailable) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.ticker.add((time, deltaTime) => {
    if (document.hidden) return;
    if (lenis) lenis.raf(time * 1000);
    if (motionPaused || reviewsPaused || reviewsHovered || reviewsFocused || !reviewsInView || reviewLoopWidth <= 0) return;
    const distance = reviewRemainder + Math.min(deltaTime, 64) * .035;
    const step = Math.floor(distance);
    reviewRemainder = distance - step;
    if (step === 0) return;
    const next = reviewViewport.scrollLeft + step;
    reviewViewport.scrollLeft = next >= reviewLoopWidth ? next - reviewLoopWidth : next;
  });
} else {
  console.warn("GSAP is unavailable. Content remains visible and the review carousel can be scrolled manually.");
}
if (typeof Lenis === "undefined") console.warn("Lenis is unavailable. Native browser scrolling remains enabled.");

motionToggle.addEventListener("click", () => {
  manuallyPaused = !manuallyPaused;
  applyMotionPreferences();
});
reducedMotion.addEventListener("change", applyMotionPreferences);
finePointer.addEventListener("change", applyMotionPreferences);
document.addEventListener("visibilitychange", () => {
  document.documentElement.classList.toggle("page-idle", document.hidden);
});
document.querySelectorAll("details").forEach((details) => {
  details.addEventListener("toggle", () => {
    if (animationsAvailable) ScrollTrigger.refresh();
    if (lenis) lenis.resize();
  });
});
applyMotionPreferences();
document.fonts.ready.then(() => {
  if (animationsAvailable) ScrollTrigger.refresh();
});
