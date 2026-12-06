/* ==========================================================================
   Portfolio Interactions — Vinodhini V
   JavaScript is used only where needed:
   1. Mobile navigation menu toggle
   2. Active section highlighting in navigation
   3. Subtle scroll-reveal animations
   4. Accessible project preview modal
   5. Honest frontend contact form validation
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-enabled");

  initFooterYear();
  initMobileNav();
  initActiveNavOnScroll();
  initScrollReveal();
  initProjectModal();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Footer Year
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");

  if (!navToggle || !primaryNav) return;

  const closeMenu = () => {
    navToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  };

  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  // Close mobile menu when a navigation link is clicked
  primaryNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Active Navigation Link Highlighting on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const currentId = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${currentId}`;
          link.classList.toggle("active", isMatch);
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   4. Subtle Scroll Reveal
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealVisibleAndAbove = () => {
    const viewportBottom = window.innerHeight + 60;
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewportBottom) {
        el.classList.add("is-visible");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px 60px 0px" }
  );

  revealElements.forEach((el) => observer.observe(el));
  revealVisibleAndAbove();
  window.addEventListener("hashchange", revealVisibleAndAbove);
}

/* --------------------------------------------------------------------------
   5. Project Details Modal (with placeholder repository link)
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalFeatures = document.getElementById("modal-features");
  const modalTech = document.getElementById("modal-tech");
  const modalNote = document.getElementById("modal-note");
  const modalRepoLink = document.getElementById("modal-repo-link");
  const closeIconBtn = document.getElementById("modal-close");
  const closeTextBtn = document.getElementById("modal-close-btn");
  const triggerButtons = document.querySelectorAll(".view-project-btn");

  if (!modal || !triggerButtons.length) return;

  const projectData = {
    civicai: {
      title: "CivicAI – AI-Powered Government Scheme and Complaint Assistance Platform",
      description:
        "A bilingual Tamil and English platform that helps users explore government schemes and submit complaints.",
      features: [],
      tech: ["Bilingual (EN / தமிழ்)", "AI Assistance", "Government Schemes", "Complaint Portal"],
      note: "Placeholder repository link: replace the URL in script.js with your CivicAI repository and implemented stack tags when published.",
      repoUrl: "https://github.com/vinodhiniy37-sketch",
    },
    jobshield: {
      title: "JobShield AI",
      description:
        "An AI-powered career intelligence and recruitment fraud detection platform helping users verify job offers, analyze resumes, and improve job-search safety.",
      features: [
        "Multi-vector job offer, URL, and recruiter risk analysis",
        "Screenshot and PDF offer letter scanning",
        "ATS resume compatibility scanner and job description matching",
        "Kanban job application tracker backed by MongoDB",
        "AI assistant and interactive 5-question interview coach",
      ],
      tech: ["Flutter", "Node.js", "Express.js", "MongoDB"],
      note: "Placeholder repository link: replace the URL in script.js with your JobShield AI repository when published.",
      repoUrl: "https://github.com/vinodhiniy37-sketch",
    },
    aimonitor: {
      title: "AI Smart Monitoring and Automated Error Detection System",
      description:
        "An AI-powered monitoring system designed to continuously monitor application or system performance, identify unusual behaviour, detect potential errors automatically, and provide alerts to help improve system reliability.",
      features: [
        "Real-time system monitoring (CPU, memory, disk, network, and processes via psutil)",
        "Automated error detection with High, Medium, and Low severity scoring",
        "AI-based anomaly identification using environment-calibrated Isolation Forest models",
        "Error alerts and notifications with status tracking in MongoDB",
        "Monitoring dashboard with interactive Recharts visualizations and error reports",
      ],
      tech: ["React.js", "Python", "Flask", "Scikit-learn", "MongoDB", "Recharts", "psutil"],
      note: "Placeholder repository link: replace the URL in script.js with your AI Smart Monitoring GitHub repository when published.",
      repoUrl: "https://github.com/vinodhiniy37-sketch",
    },
  };

  let lastFocusedElement = null;

  const openModal = (projectKey, triggerEl) => {
    const project = projectData[projectKey];
    if (!project) return;

    lastFocusedElement = triggerEl;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalNote.textContent = project.note;
    modalRepoLink.href = project.repoUrl;

    modalFeatures.innerHTML = "";
    if (project.features && project.features.length > 0) {
      project.features.forEach((feature) => {
        const li = document.createElement("li");
        li.textContent = feature;
        modalFeatures.appendChild(li);
      });
      modalFeatures.hidden = false;
    } else {
      modalFeatures.hidden = true;
    }

    modalTech.innerHTML = "";
    project.tech.forEach((item) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = item;
      modalTech.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeIconBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  };

  triggerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.dataset.project, button);
    });
  });

  closeIconBtn.addEventListener("click", closeModal);
  closeTextBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   6. Contact Form Frontend Validation
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const statusBox = document.getElementById("form-status");

  const errors = {
    name: document.getElementById("name-error"),
    email: document.getElementById("email-error"),
    message: document.getElementById("message-error"),
  };

  const setFieldError = (input, errorEl, message) => {
    errorEl.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const validateForm = () => {
    let valid = true;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, errors.name, "Please enter your name (at least 2 characters).");
      valid = false;
    } else {
      setFieldError(nameInput, errors.name, "");
    }

    const emailVal = emailInput.value.trim();
    if (!isValidEmail(emailVal)) {
      setFieldError(emailInput, errors.email, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(emailInput, errors.email, "");
    }

    const messageVal = messageInput.value.trim();
    if (messageVal.length < 10) {
      setFieldError(
        messageInput,
        errors.message,
        "Please enter a message of at least 10 characters."
      );
      valid = false;
    } else {
      setFieldError(messageInput, errors.message, "");
    }

    return valid;
  };

  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      const errorEl = errors[input.id];
      if (errorEl && errorEl.textContent) {
        setFieldError(input, errorEl, "");
      }
      if (statusBox.classList.contains("is-visible")) {
        statusBox.classList.remove("is-visible");
        statusBox.innerHTML = "";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
      statusBox.classList.remove("is-visible");
      statusBox.innerHTML = "";
      return;
    }

    const senderName = nameInput.value.trim();
    const senderEmail = emailInput.value.trim();
    const messageBody = messageInput.value.trim();

    // Replace with your real email address when deploying
    const recipientEmail = "vinodhini.example@email.com";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageBody}`
    );
    const mailtoUrl = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

    // Honest status message: clearly states there is no backend sending the email
    statusBox.innerHTML = "";
    statusBox.classList.add("is-visible");

    const infoParagraph = document.createElement("p");
    infoParagraph.textContent =
      "Validation passed! Because this portfolio is a static HTML/CSS/JS site with no backend server, your message has not been sent automatically. Use the button below to open your email app with your draft ready.";

    const actionWrap = document.createElement("div");
    actionWrap.className = "form-status-actions";

    const mailLink = document.createElement("a");
    mailLink.href = mailtoUrl;
    mailLink.className = "btn btn-primary btn-sm";
    mailLink.textContent = "Open in Email App";

    actionWrap.appendChild(mailLink);
    statusBox.appendChild(infoParagraph);
    statusBox.appendChild(actionWrap);
  });
}
