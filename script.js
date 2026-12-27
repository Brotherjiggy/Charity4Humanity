
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    
  // HERO SLIDESHOW

  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slide-dot");

  const heroEyebrow = document.getElementById("heroEyebrow");
  const heroTitle = document.getElementById("heroTitle");
  const heroDescription = document.getElementById("heroDescription");

  const heroContent = [
    {
      eyebrow: "A WORLD BUILT ON COMPASSION",
      title: 'Humanity begins<br>with <span>one act</span><br>of kindness.',
      description: "Every life matters. Every act of kindness counts. Together, we are building opportunities, restoring hope and creating a brighter future."
    },
    {
      eyebrow: "HOPE FOR EVERY CHILD",
      title: 'Every child deserves<br>a <span>brighter</span><br>tomorrow.',
      description: "Education, opportunity and support can transform young lives. Together, let's create a future where every child has a chance to thrive."
    },
    {
      eyebrow: "STRONGER COMMUNITIES",
      title: 'Together we can<br>make a <span>difference.</span>',
      description: "When communities come together, meaningful change becomes possible. Let's turn compassion into action and build lasting impact."
    },
    {
      eyebrow: "GIVE HOPE. CHANGE LIVES.",
      title: 'Your kindness<br>can <span>change</span><br>everything.',
      description: "A helping hand can bring hope to someone who needs it most. Be part of a movement that puts humanity first."
    }
  ];

  let currentSlide = 0;
  let slideshowTimer;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });

    const content = heroContent[currentSlide];

    heroEyebrow.textContent = content.eyebrow;
    heroTitle.innerHTML = content.title;
    heroDescription.textContent = content.description;
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function startSlideshow() {
    clearInterval(slideshowTimer);
    slideshowTimer = setInterval(nextSlide, 5500);
  }

  document.getElementById("nextSlide").addEventListener("click", () => {
    nextSlide();
    startSlideshow();
  });

  document.getElementById("prevSlide").addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startSlideshow();
  });

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slide));
      startSlideshow();
    });
  });

  showSlide(0);
  startSlideshow();

  });

  // CLOSE MOBILE MENU AFTER CLICKING A LINK
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // HEADER SHADOW ON SCROLL
  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    header.style.boxShadow =
      window.scrollY > 30
        ? "0 5px 25px rgba(0,0,0,0.07)"
        : "none";
  }, { passive: true });

  // NOTIFICATION SYSTEM
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }

  // DONATION AMOUNT SELECTION
  const amountButtons = document.querySelectorAll(".amount");
  const customAmount = document.getElementById("customAmount");
  const displayAmount = document.getElementById("displayAmount");

  let selectedAmount = 25;

  function updateDonation(amount) {
    selectedAmount = amount;
    displayAmount.textContent = "$" + amount.toLocaleString("en-US");

    amountButtons.forEach(button => {
      button.classList.toggle(
        "active",
        Number(button.dataset.amount) === amount
      );
    });
  }

  amountButtons.forEach(button => {
    button.addEventListener("click", () => {
      customAmount.value = "";
      updateDonation(Number(button.dataset.amount));
    });
  });

  customAmount.addEventListener("input", () => {
    const amount = Number(customAmount.value);

    amountButtons.forEach(button => {
      button.classList.remove("active");
    });

    if (amount > 0 && Number.isFinite(amount)) {
      updateDonation(amount);
    } else {
      displayAmount.textContent = "Enter an amount";
    }
  });

  // DONATION BUTTON
  const donateButton = document.getElementById("donateButton");

  donateButton.addEventListener("click", () => {
    if (!Number.isFinite(selectedAmount) || selectedAmount <= 0) {
      showToast("Please enter a valid donation amount.");
      return;
    }

    showToast(
      "Thank you for your generosity! Online payment is not yet connected."
    );
  });

  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".intro-grid, .mission-grid > div, .section-heading, " +
    ".cause-card, .impact-heading, .stat, .donation-grid, " +
    ".volunteer-grid, .contact-grid"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // COUNTER ANIMATION
  const counters = document.querySelectorAll(".counter");

  function animateCounter(counter) {
    const target = Number(counter.dataset.target);

    if (!Number.isFinite(target) || target <= 0) {
      counter.textContent = "0";
      return;
    }

    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      counter.textContent = Math.floor(target * eased)
        .toLocaleString("en-US");

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  }

  // CONTACT FORM VALIDATION
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formMessage.textContent =
      "Your details are valid. Connect a form service or backend to receive messages.";

    formMessage.style.color = "#1e5942";
  });

  // AUTOMATIC COPYRIGHT YEAR
  document.getElementById("year").textContent =
    new Date().getFullYear();

});
