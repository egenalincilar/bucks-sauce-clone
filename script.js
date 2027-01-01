// Interactive state for Buck's Sauce
const flavors = [
  {
    kicker: "SWEET &",
    name: "ORIGINAL",
    color: "#E8823A",
    subtitle: "Rich, smoky, and balanced with real ingredients. Crafted for ribs, wings, and everything off the grill."
  },
  {
    kicker: "WILDFLOWER",
    name: "HONEY JALAPENO",
    color: "#68B665",
    subtitle: "Pure wildflower honey paired with fire-roasted jalapeño for a bright, sweet-heat glaze."
  },
  {
    kicker: "BOLD &",
    name: "SPICY SMOKE",
    color: "#D9483B",
    subtitle: "Crushed cayenne, black peppercorn, and charred chipotle built for serious heat lovers."
  },
  {
    kicker: "CAROLINA",
    name: "SWEET & TANGY",
    color: "#E6B84C",
    subtitle: "Golden mustard-tomato balance with apple cider tang. Made for pulled pork and smash burgers."
  }
];

const reviews = [
  {
    quote: "\"Finally a BBQ sauce without corn syrup that still tastes rich and smoky. Honey Jalapeño is unbeatable on wings.\"",
    author: "— Marcus T., Austin TX"
  },
  {
    quote: "\"Spicy Smoke has the exact kick our weekend brisket needed. Clean ingredients and zero weird aftertaste.\"",
    author: "— Elena R., Nashville TN"
  },
  {
    quote: "\"Ordered the 4-pack for a family cookout and every single bottle was empty before Sunday night.\"",
    author: "— Devon K., Denver CO"
  }
];

let currentFlavorIndex = 0;
let currentReviewIndex = 0;
let cartItems = Number(localStorage.getItem("bucksCartCount") || 0);

function updateCartBadge() {
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = cartItems;
}

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderFlavor(index) {
  const f = flavors[index];
  const outlineEl = document.querySelector(".outline-text");
  const nameEl = document.getElementById("heroFlavorName");
  const subEl = document.getElementById("heroSubtitle");
  const bandEl = document.getElementById("bottleLabelBand");
  const titleEl = document.getElementById("bottleLabelTitle");
  const capEl = document.querySelector("#bottleShowcase rect");

  if (!nameEl) return;

  outlineEl.textContent = f.kicker;
  nameEl.textContent = f.name;
  nameEl.style.color = f.color;
  subEl.textContent = f.subtitle;
  if (bandEl) bandEl.setAttribute("fill", f.color);
  if (capEl) capEl.setAttribute("fill", f.color);
  if (titleEl) {
    titleEl.textContent = f.name.split(" ")[0];
  }

  document.documentElement.style.setProperty("--accent", f.color);

  const aura = document.querySelector(".hero-aura");
  if (aura) {
    aura.style.background = `radial-gradient(circle, ${f.color}48 0%, transparent 70%)`;
  }
  const showcase = document.getElementById("bottleShowcase");
  if (showcase) {
    showcase.classList.remove("bottle-pop");
    void showcase.offsetWidth;
    showcase.classList.add("bottle-pop");
  }

  const bgText = document.querySelector(".hero-bg-text");
  if (bgText) {
    bgText.classList.remove("text-switch");
    void bgText.offsetWidth;
    bgText.classList.add("text-switch");
  }
  if (subEl) {
    subEl.classList.remove("subtitle-switch");
    void subEl.offsetWidth;
    subEl.classList.add("subtitle-switch");
  }
}

function renderReview(index) {
  const r = reviews[index];
  const quoteEl = document.querySelector(".review-quote");
  const authorEl = document.querySelector(".review-author");
  if (!quoteEl || !authorEl) return;
  quoteEl.textContent = r.quote;
  authorEl.textContent = r.author;
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();

  // Intro curtain reveal
  const curtain = document.getElementById("introCurtain");
  if (curtain) {
    setTimeout(() => curtain.classList.add("hide"), 450);
  }

  // Promo close
  const promoClose = document.getElementById("promoClose");
  const promoBar = document.getElementById("promoBar");
  if (promoClose && promoBar) {
    promoClose.addEventListener("click", () => {
      promoBar.style.display = "none";
    });
  }

  // Slide-out drawer
  const menuOpen = document.getElementById("menuOpen");
  const menuClose = document.getElementById("menuClose");
  const drawer = document.getElementById("menuDrawer");
  const backdrop = document.getElementById("drawerBackdrop");

  function toggleDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
  }

  if (menuOpen) menuOpen.addEventListener("click", () => toggleDrawer(true));
  if (menuClose) menuClose.addEventListener("click", () => toggleDrawer(false));
  if (backdrop) backdrop.addEventListener("click", () => toggleDrawer(false));

  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => toggleDrawer(false));
  });

  // Hero flavor switcher
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
  if (heroPrev && heroNext) {
    heroPrev.addEventListener("click", () => {
      currentFlavorIndex = (currentFlavorIndex - 1 + flavors.length) % flavors.length;
      renderFlavor(currentFlavorIndex);
    });
    heroNext.addEventListener("click", () => {
      currentFlavorIndex = (currentFlavorIndex + 1) % flavors.length;
      renderFlavor(currentFlavorIndex);
    });
  }

  // Review carousel
  const reviewPrev = document.getElementById("reviewPrev");
  const reviewNext = document.getElementById("reviewNext");
  if (reviewPrev && reviewNext) {
    reviewPrev.addEventListener("click", () => {
      currentReviewIndex = (currentReviewIndex - 1 + reviews.length) % reviews.length;
      renderReview(currentReviewIndex);
    });
    reviewNext.addEventListener("click", () => {
      currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
      renderReview(currentReviewIndex);
    });
  }

  // Add to cart buttons
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      cartItems += 1;
      localStorage.setItem("bucksCartCount", String(cartItems));
      updateCartBadge();
      const name = btn.getAttribute("data-name") || "Sauce";
      showToast(`${name} added to cart`);
    });
  });

  // Shop category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const shopCards = document.querySelectorAll("#shopGrid .product-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      shopCards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.style.display = match ? "flex" : "none";
      });
    });
  });

  // Scroll reveal animations
  const revealTargets = document.querySelectorAll(".callout-card, .product-card, .story-card, .review-box");
  revealTargets.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }

  // Interactive 3D tilt on hero bottle + floating ingredient parallax
  const heroSection = document.getElementById("heroSection");
  const bottleBox = document.getElementById("bottleShowcase");
  const floaters = document.querySelectorAll(".floater");
  if (heroSection && bottleBox) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      bottleBox.style.transform = `perspective(700px) rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
      floaters.forEach((el) => {
        const d = Number(el.getAttribute("data-depth") || 20);
        el.style.transform = `translate(${-x * d}px, ${-y * d}px)`;
      });
    });
    heroSection.addEventListener("mouseleave", () => {
      bottleBox.style.transform = "";
      floaters.forEach((el) => { el.style.transform = ""; });
    });
  }

  // Glowing ember particles canvas in hero
  const canvas = document.getElementById("heroCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const embers = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 2.4 + 0.8,
      speed: Math.random() * 0.0014 + 0.0005,
      alpha: Math.random() * 0.5 + 0.15
    }));

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function drawEmbers() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const color = flavors[currentFlavorIndex]?.color || "#E8823A";
      embers.forEach((p) => {
        p.y -= p.speed;
        if (p.y < 0) {
          p.y = 1;
          p.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawEmbers);
    }
    drawEmbers();

    // Mouse trail sparkles + click burst
    const bursts = [];
    function spawnParticles(x, y, count, speedMul) {
      const color = flavors[currentFlavorIndex]?.color || "#E8823A";
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const spd = (Math.random() * 2.5 + 0.8) * speedMul;
        bursts.push({
          x, y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          life: 1,
          r: Math.random() * 3.5 + 1.5,
          color: i % 3 === 0 ? "#F3E7CD" : color
        });
      }
    }

    if (heroSection) {
      heroSection.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        spawnParticles(e.clientX - rect.left, e.clientY - rect.top, 2, 0.7);
      });
      heroSection.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        spawnParticles(e.clientX - rect.left, e.clientY - rect.top, 18, 2.1);
      });
    }

    function drawBursts() {
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.life -= 0.032;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.globalAlpha = b.life;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawBursts);
    }
    drawBursts();
  }

  // Hero ambient aura
  if (heroSection && !heroSection.querySelector(".hero-aura")) {
    const aura = document.createElement("div");
    aura.className = "hero-aura";
    heroSection.insertBefore(aura, heroSection.firstChild);
  }

  // Top scroll progress bar
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  document.body.appendChild(progressBar);
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressBar.style.width = `${pct}%`;

    const bgText = document.querySelector(".hero-bg-text");
    if (bgText && window.scrollY < 700) {
      bgText.style.transform = `translateY(${window.scrollY * 0.14}px)`;
    }
  });

  // Custom glowing cursor
  const cursor = document.createElement("div");
  cursor.className = "cursor-glow";
  document.body.appendChild(cursor);
  window.addEventListener("mousemove", (e) => {
    cursor.classList.add("active");
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });
  document.querySelectorAll("a, button, .product-card, .story-card").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("hovering"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("hovering"));
  });

  // Card 3D tilt + spotlight sheen
  document.querySelectorAll(".product-card, .callout-card, .story-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rx = ((y / r.height) - 0.5) * -8;
      const ry = ((x / r.width) - 0.5) * 8;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // Magnetic pill buttons
  document.querySelectorAll(".btn-pill").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.22;
      const dy = (e.clientY - r.top - r.height / 2) * 0.22;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
});
