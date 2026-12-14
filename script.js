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

// Content is visible by default; animation is an enhancement, never a dependency.
if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray(".reveal").forEach((element) => {
      gsap.from(element, {
        y: 18,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 94%", once: true }
      });
    });
    document.querySelectorAll("details").forEach((details) => {
      details.addEventListener("toggle", refreshScroll);
    });
    return () => {
      document.querySelectorAll("details").forEach((details) => {
        details.removeEventListener("toggle", refreshScroll);
      });
    };
  });
} else {
  console.warn("GSAP is unavailable. All content remains visible without scroll animations.");
}

function refreshScroll() {
  ScrollTrigger.refresh();
}
