// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 100) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Advanced scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe all animation elements
document
  .querySelectorAll(".animate-on-scroll, .slide-in-left, .slide-in-right")
  .forEach((el) => {
    observer.observe(el);
  });

// Enhanced interactions
document.querySelectorAll(".involvement-item").forEach((item) => {
  item.addEventListener("mouseenter", function () {
    this.style.transform = "translateX(15px) scale(1.02)";
  });

  item.addEventListener("mouseleave", function () {
    this.style.transform = "translateX(0) scale(1)";
  });
});

document.querySelectorAll(".athlete-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    const isEven = Array.from(this.parentNode.children).indexOf(this) % 2 === 1;
    const rotation = isEven ? "rotate(-3deg)" : "rotate(3deg)";
    this.style.transform = `translateY(-15px) ${rotation} scale(1.02)`;
  });

  card.addEventListener("mouseleave", function () {
    const isEven = Array.from(this.parentNode.children).indexOf(this) % 2 === 1;
    const baseTransform = isEven ? "translateY(20px)" : "translateY(0px)";
    this.style.transform = baseTransform;
  });
});

// Geometric elements animation
document.querySelectorAll(".geometric-element").forEach((element, index) => {
  element.addEventListener("mouseenter", function () {
    this.style.transform = `scale(1.1) rotate(${index * 15}deg)`;
  });

  element.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1) rotate(0deg)";
  });
});

// Dynamic text effect
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// Parallax effect for background elements
window.addEventListener("scroll", function () {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll(
    ".hero::after, .what-is-section::before, .athletes-section::after"
  );

  parallaxElements.forEach((element) => {
    const speed = 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Loading animation
window.addEventListener("load", function () {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// Slideshow Auto-rotation - AGREGAR AL FINAL DEL SCRIPT EXISTENTE
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function nextSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

// Cambiar slide cada 4 segundos
setInterval(nextSlide, 4000);

// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("mobile-active");
  this.classList.toggle("active");
});

// Cerrar menú al hacer click en un link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("mobile-active");
    menuToggle.classList.remove("active");
  });
});

// ============================================================
// CONTACT SECTION – Stats CountUp
// ============================================================
function countUp(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1400;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

// Trigger countUp when the stats bar enters the viewport
const statsSection = document.querySelector(".contact-stats");
if (statsSection) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          document.querySelectorAll(".stat-number").forEach((el) => countUp(el));
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  statsObserver.observe(statsSection);
}

// ============================================================
// CONTACT SECTION – Role Chips Visual Feedback
// ============================================================
document.querySelectorAll(".role-chip input[type='radio']").forEach((radio) => {
  radio.addEventListener("change", function () {
    // Remove active class from siblings
    document.querySelectorAll(".role-chip input[type='radio']").forEach((r) => {
      r.closest(".role-chip").classList.remove("chip-active");
    });
    // Add to the selected one
    this.closest(".role-chip").classList.add("chip-active");
    // Clear role error if any
    clearError("roleError", "role");
  });
});

// ============================================================
// CONTACT SECTION – Form Validation & Submission
// ============================================================
const form = document.getElementById("participationForm");
const formSuccess = document.getElementById("formSuccess");
const formReset = document.getElementById("formReset");
const submitBtn = document.getElementById("submitBtn");

function setError(errorId, inputId, message) {
  const errorEl = document.getElementById(errorId);
  if (errorEl) errorEl.textContent = message;
  if (inputId) {
    const inputEl = document.getElementById(inputId) || document.querySelector(`[name="${inputId}"]`);
    if (inputEl) inputEl.classList.add("input-error");
  }
}

function clearError(errorId, inputId) {
  const errorEl = document.getElementById(errorId);
  if (errorEl) errorEl.textContent = "";
  if (inputId) {
    const inputEl = document.getElementById(inputId) || document.querySelector(`[name="${inputId}"]`);
    if (inputEl) inputEl.classList.remove("input-error");
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validateForm() {
  let valid = true;

  // Clear all errors first
  ["nameError", "emailError", "regionError", "roleError", "messageError", "privacyError"].forEach((id) =>
    clearError(id, null)
  );
  document.querySelectorAll(".form-input").forEach((el) => el.classList.remove("input-error"));

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const region = document.getElementById("region").value;
  const message = document.getElementById("message").value.trim();
  const role = document.querySelector('input[name="role"]:checked');
  const privacy = document.getElementById("privacy").checked;

  if (!name) {
    setError("nameError", "name", "Por favor ingresa tu nombre completo.");
    valid = false;
  }

  if (!email) {
    setError("emailError", "email", "Por favor ingresa tu correo electrónico.");
    valid = false;
  } else if (!validateEmail(email)) {
    setError("emailError", "email", "Ingresa un correo electrónico válido.");
    valid = false;
  }

  if (!region) {
    setError("regionError", "region", "Selecciona tu región.");
    valid = false;
  }

  if (!role) {
    setError("roleError", null, "Selecciona al menos una forma de participación.");
    valid = false;
  }

  if (!message) {
    setError("messageError", "message", "Por favor escribe tu consulta o mensaje.");
    valid = false;
  }

  if (!privacy) {
    setError("privacyError", null, "Debes aceptar la autorización de datos para continuar.");
    valid = false;
  }

  return valid;
}

// Clear errors on input
["name", "email", "region", "message"].forEach((fieldId) => {
  const el = document.getElementById(fieldId);
  if (el) {
    el.addEventListener("input", () => {
      clearError(`${fieldId}Error`, fieldId);
    });
  }
});

document.getElementById("privacy")?.addEventListener("change", () => {
  clearError("privacyError", null);
});

// Submit handler
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to first error
      const firstError = form.querySelector(".input-error");
      if (firstError) firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Show loading state
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;

    // Simulate async submission (replace with real fetch/endpoint)
    setTimeout(() => {
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;

      // Show success screen
      form.style.display = "none";
      formSuccess.classList.add("visible");
    }, 1200);
  });
}

// Reset back to form
if (formReset) {
  formReset.addEventListener("click", function () {
    form.reset();
    document.querySelectorAll(".role-chip").forEach((c) => c.classList.remove("chip-active"));
    document.querySelectorAll(".form-input").forEach((el) => el.classList.remove("input-error"));
    ["nameError", "emailError", "regionError", "roleError", "messageError", "privacyError"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });
    formSuccess.classList.remove("visible");
    form.style.display = "";
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
