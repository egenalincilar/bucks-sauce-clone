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

  // Interactive 3D tilt on hero bottle
  const heroSection = document.getElementById("heroSection");
  const bottleBox = document.getElementById("bottleShowcase");
  if (heroSection && bottleBox) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      bottleBox.style.transform = `perspective(700px) rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
    });
    heroSection.addEventListener("mouseleave", () => {
      bottleBox.style.transform = "";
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
  }
});
