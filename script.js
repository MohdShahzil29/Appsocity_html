// ---------- NAVBAR TOGGLE ----------
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
menuToggle?.addEventListener("click", () => {
  mobileMenu.style.display =
    mobileMenu.style.display === "flex" ? "none" : "flex";
});

// ---------- HERO CAROUSEL ----------
let heroIndex = 0;
const heroTrack = document.querySelector(".hero-track");
const heroSlides = heroTrack
  ? heroTrack.querySelectorAll(".carousel-slide")
  : [];
const heroPrev = document.querySelector(".carousel-control.prev");
const heroNext = document.querySelector(".carousel-control.next");
const heroIntervalTime = 5000;
let heroSlideInterval;

function showHeroSlide(idx) {
  if (!heroTrack || heroSlides.length === 0) return;
  const clamped =
    ((idx % heroSlides.length) + heroSlides.length) % heroSlides.length;
  heroIndex = clamped;
  heroSlides.forEach((s, i) => s.classList.toggle("active", i === clamped));
  const offset = clamped * (heroTrack.clientWidth || window.innerWidth);
  heroTrack.scrollTo({ left: offset, behavior: "smooth" });
}
function heroNextSlide() {
  showHeroSlide(heroIndex + 1);
}
function heroPrevSlide() {
  showHeroSlide(heroIndex - 1);
}
function startHeroAuto() {
  stopHeroAuto();
  heroSlideInterval = setInterval(heroNextSlide, heroIntervalTime);
}
function stopHeroAuto() {
  if (heroSlideInterval) clearInterval(heroSlideInterval);
}

heroNext?.addEventListener("click", () => {
  heroNextSlide();
  startHeroAuto();
});
heroPrev?.addEventListener("click", () => {
  heroPrevSlide();
  startHeroAuto();
});
window.addEventListener("resize", () => showHeroSlide(heroIndex));
showHeroSlide(0);
startHeroAuto();

// ---------- TABS (replace the old block with this) ----------
(function () {
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanes = Array.from(document.querySelectorAll(".tab-pane"));
  if (!tabButtons.length || !tabPanes.length) return;

  // Initial setup: hide all panes except the one with .is-active (or first)
  let activeBtn =
    tabButtons.find((b) => b.classList.contains("is-active")) || tabButtons[0];
  tabButtons.forEach((btn) => {
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", btn === activeBtn ? "true" : "false");
    btn.setAttribute("tabindex", btn === activeBtn ? "0" : "-1");
  });

  tabPanes.forEach((p) => {
    if (p.id === (activeBtn?.dataset?.tab || tabPanes[0].id)) {
      p.classList.add("is-active");
      p.style.display = "block";
      p.setAttribute("tabindex", "-1");
    } else {
      p.classList.remove("is-active");
      p.style.display = "none";
    }
  });

  function activateTab(clickedBtn) {
    const targetId = clickedBtn.getAttribute("data-tab");

    // update buttons
    tabButtons.forEach((b) => {
      const isActive = b === clickedBtn;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-selected", isActive ? "true" : "false");
      b.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    // update panes: show only target
    tabPanes.forEach((p) => {
      const isTarget = p.id === targetId;
      p.classList.toggle("is-active", isTarget);
      p.style.display = isTarget ? "block" : "none";
      if (isTarget) {
        p.setAttribute("tabindex", "-1");
      }
    });
  }

  // click & keyboard handlers
  tabButtons.forEach((btn, i) => {
    btn.addEventListener("click", () => activateTab(btn));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (i + dir + tabButtons.length) % tabButtons.length;
        tabButtons[nextIndex].focus();
        activateTab(tabButtons[nextIndex]);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateTab(btn);
      }
    });
  });
})();

// ---------- FEATURES DATA (your array) ----------
const features = [
  {
    title: "Maintenance Bills",
    description:
      "Generate Maintenance Bills within seconds for all billing frequency and send to members via SMS/email.",
    icon: "assets/icons/Home/1.png",
    colorClass: "feature-orange",
    colorHex: "#ff7c00",
  },
  {
    title: "End-to-End Accounting",
    description:
      "From billing to expenses, year-end transactions, audit, and statutory, you get control of Society Accounts.",
    icon: "assets/icons/Home/2.png",
    colorClass: "feature-red",
    colorHex: "#b52020",
  },
  {
    title: "Create & Serve Notes",
    description:
      "Use AppSociety to create polite or urgent specific notices with attachments and ability to reach to applicable members.",
    icon: "assets/icons/Home/3.png",
    colorClass: "feature-teal",
    colorHex: "#00748c",
  },
  {
    title: "Visitor Management",
    description:
      "Secure your premises by verifying every visitor directly with residents seamlessly using Visitor Management.",
    icon: "assets/icons/Home/4.png",
    colorClass: "feature-salmon",
    colorHex: "#c54e5a",
  },
  {
    title: "Document Library",
    description:
      "Securely store all important documents, correspondence, forms, certificates, etc. in a repository and access it at ease.",
    icon: "assets/icons/Home/5.png",
    colorClass: "feature-purple",
    colorHex: "#6657a1",
  },
  {
    title: "Member Helpdesk/Support",
    description:
      "Members can raise service requests, complaints or share feedback & track the status through AppSociety's mobile app.",
    icon: "assets/icons/Home/6.png",
    colorClass: "feature-yellow",
    colorHex: "#ecad30",
  },
  {
    title: "Handy Contacts",
    description:
      "No need to separately store society contact directory anymore. Make calls directly from the app.",
    icon: "assets/icons/Home/7.png",
    colorClass: "feature-pink",
    colorHex: "#d22c7a",
  },
  {
    title: "Conduct Polls",
    description:
      "Let every voice count. Conduct fair & anonymous polls within your community in seconds. Share results instantly.",
    icon: "assets/icons/Home/8.png",
    colorClass: "feature-green",
    colorHex: "#3ca381",
  },
];

// createFeatureCard remains same (template)
function createFeatureCard(feature, index, isTopBlue) {
  return `
      <div class="feature-card">
        <div class="feature-card-top ${
          isTopBlue
            ? `bottom-curve ${feature.colorClass}`
            : "bg-white bottom-curve"
        }">
          <div class="feature-icon">
            <img src="${feature.icon}" alt="${feature.title}">
          </div>
        </div>
        <div class="feature-card-bottom text-center position-relative ${
          isTopBlue ? "bg-white" : feature.colorClass
        }">
          ${
            !isTopBlue
              ? `<div class="svg-top-curve">
              <svg viewBox="0 0 500 100" preserveAspectRatio="none" width="100%" height="50">
                <path d="M0,0 C150,100 350,100 500,0 L500,100 L0,100 Z" fill="${feature.colorHex}"></path>
              </svg>
            </div>`
              : ""
          }
          <h5 class="fw-bold ${isTopBlue ? "textcolor" : "text-white"}">${
    feature.title
  }</h5>
          <p class="small ${isTopBlue ? "text-black" : "text-light"}">${
    feature.description
  }</p>
        </div>
      </div>
    `;
}

// ---------- RENDER DESKTOP GRID ----------
const featuresGrid = document.querySelector(".features-grid");
if (featuresGrid) {
  featuresGrid.innerHTML = ""; // clear first
  features.forEach((feature, index) => {
    const isTopBlue = index % 2 !== 0;
    featuresGrid.innerHTML += createFeatureCard(feature, index, isTopBlue);
  });
}

// ---------- RENDER MOBILE CAROUSEL ----------
const carouselContainer = document.querySelector(".carousel-container");
const dotsContainer = document.querySelector(".carousel-dots");
if (carouselContainer && dotsContainer) {
  carouselContainer.innerHTML = "";
  dotsContainer.innerHTML = "";

  features.forEach((feature, index) => {
    const isTopBlue = index % 2 !== 0;
    const slideHTML = `<div class="feature-mobile-slide" data-index="${index}">${createFeatureCard(
      feature,
      index,
      isTopBlue
    )}</div>`;
    carouselContainer.innerHTML += slideHTML;
    dotsContainer.innerHTML += `<div class="carousel-dot" data-index="${index}"></div>`;
  });

  // IMPORTANT: scope queries AFTER DOM insertion
  const featureSlides = carouselContainer.querySelectorAll(
    ".feature-mobile-slide"
  );
  const dots = dotsContainer.querySelectorAll(".carousel-dot");
  const totalFeatureSlides = featureSlides.length;
  let currentFeature = 0;

  // ensure container styles - (you may already have these in CSS)
  carouselContainer.style.display = "flex";
  carouselContainer.style.transition = "transform 0.4s ease";
  carouselContainer.style.width = "100%";
  // each slide should be full width (CSS variant), or we ensure it via inline:
  featureSlides.forEach((s) => {
    s.style.minWidth = "100%";
    s.style.boxSizing = "border-box";
  });

  // init dots
  if (dots.length > 0) dots[0].classList.add("active");

  function showFeatureSlide(index) {
    if (totalFeatureSlides === 0) return;
    if (index < 0) index = totalFeatureSlides - 1;
    else if (index >= totalFeatureSlides) index = 0;
    carouselContainer.style.transform = `translateX(-${index * 100}%)`;
    currentFeature = index;
    dots.forEach((d, i) => d.classList.toggle("active", i === currentFeature));
  }

  // autoplay and interactions
  let autoplayFeature = setInterval(
    () => showFeatureSlide(currentFeature + 1),
    3000
  );

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-index"));
      showFeatureSlide(idx);
      clearInterval(autoplayFeature);
      autoplayFeature = setInterval(
        () => showFeatureSlide(currentFeature + 1),
        3000
      );
    });
  });

  carouselContainer.addEventListener("mouseenter", () =>
    clearInterval(autoplayFeature)
  );
  carouselContainer.addEventListener("mouseleave", () => {
    clearInterval(autoplayFeature);
    autoplayFeature = setInterval(
      () => showFeatureSlide(currentFeature + 1),
      3000
    );
  });

  // touch support
  let tStart = 0,
    tEnd = 0;
  carouselContainer.addEventListener("touchstart", (e) => {
    tStart = e.changedTouches[0].screenX;
    clearInterval(autoplayFeature);
  });
  carouselContainer.addEventListener("touchend", (e) => {
    tEnd = e.changedTouches[0].screenX;
    handleSwipe();
    autoplayFeature = setInterval(
      () => showFeatureSlide(currentFeature + 1),
      3000
    );
  });
  function handleSwipe() {
    const minSwipe = 50;
    if (tStart - tEnd > minSwipe) showFeatureSlide(currentFeature + 1);
    else if (tEnd - tStart > minSwipe) showFeatureSlide(currentFeature - 1);
  }

  // start at first slide
  showFeatureSlide(0);
}
