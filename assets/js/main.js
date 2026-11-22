const { projects, skillGroups } = window.PORTFOLIO_DATA;
const translations = window.PORTFOLIO_TRANSLATIONS;

const languageToggle = document.querySelector(".language-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector("#primary-navigation");
const projectList = document.querySelector("#project-list");
const skillsGrid = document.querySelector("#skills-grid");
const projectSliderError = document.querySelector("#project-slider-error");

const languageStorageKey = "fatmir-portfolio-language";
let currentLanguage = readSavedLanguage();
let projectSwipers = [];
let hoveredProjectCard = null;
let lightboxState = null;
let heroFocusTimer = null;
let heroFocusIndex = 0;

function readSavedLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(languageStorageKey);
    return savedLanguage === "en" ? "en" : "bs";
  } catch (error) {
    console.warn("Could not read the saved language preference.", error);
    return "bs";
  }
}

function saveLanguage(language) {
  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch (error) {
    console.warn("Could not save the language preference.", error);
  }
}

function translate(key) {
  return key.split(".").reduce((value, part) => value?.[part], translations[currentLanguage]);
}

function formatSlideCounter(current, total) {
  return `${String(current).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translate(element.dataset.i18n);
    if (value) {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = translate(element.dataset.i18nAria);
    if (value) {
      element.setAttribute("aria-label", value);
    }
  });

  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    const value = translate(element.dataset.i18nContent);
    if (value) {
      element.setAttribute("content", value);
    }
  });

  document.querySelectorAll("[data-language]").forEach((element) => {
    const isCurrent = element.dataset.language === currentLanguage;
    element.classList.toggle("is-current", isCurrent);
    element.setAttribute("aria-current", isCurrent ? "true" : "false");
  });

  document.title = translate("meta.title");
  menuToggle.setAttribute(
    "aria-label",
    translate(menuToggle.getAttribute("aria-expanded") === "true" ? "nav.closeMenu" : "nav.openMenu"),
  );
}

function createProjectCard(project, index) {
  const projectTitle = project.title[currentLanguage];
  const status = project.id === "ld-rental"
    ? `<span class="project-status"><span class="status-dot" aria-hidden="true"></span>${translate("projects.inProgress")}</span>`
    : "";
  const tags = project.technologies.map((technology) => `<li>${technology}</li>`).join("");
  const projectCarouselLabel = translate("projects.carousel").replace("{title}", projectTitle);
  const firstPageName = project.screenshots[0].name[currentLanguage];
  const highlights = (project.highlights?.[currentLanguage] ?? []).map((item) => `<li>${item}</li>`).join("");
  const repositoryAction = project.repoUrl
    ? `<a class="project-github-link" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">
        <i data-lucide="git-branch" aria-hidden="true"></i>
        <span>${translate("projects.viewSource")}</span>
        <i data-lucide="arrow-up-right" aria-hidden="true"></i>
      </a>`
    : project.isPrivate
      ? `<span class="project-private-badge"><i data-lucide="lock" aria-hidden="true"></i>${translate("projects.privateRepo")} · ${project.role[currentLanguage]}</span>`
      : "";
  const screenshotSlides = project.screenshots.map((screenshot, slideIndex) => {
    const pageName = screenshot.name[currentLanguage];
    const content = screenshot.type === "progress"
      ? `
        <div class="project-progress-slide">
          <i data-lucide="code-2" aria-hidden="true"></i>
          <h4>${translate("projects.inProgress")}</h4>
          <p>${translate("projects.progress")}</p>
        </div>`
      : `
        <div class="project-image-wrap">
          <img
            src="${screenshot.src}"
            alt="${pageName}"
            loading="${slideIndex === 0 ? "eager" : "lazy"}"
            decoding="async"
          >
          <span class="project-zoom-hint" aria-hidden="true"><i data-lucide="maximize-2"></i></span>
        </div>`;

    return `<div class="swiper-slide project-inline-slide">${content}</div>`;
  }).join("");

  return `
    <article class="project-card" aria-labelledby="project-title-${index}">
      <div class="row g-0 align-items-stretch">
        <div class="col-12 col-lg-7 project-showcase">
          <div class="project-browser">
            <div class="project-browser-bar">
              <div class="project-browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <p class="project-page-name">${firstPageName}</p>
              <p class="project-slide-count" aria-live="polite">${formatSlideCounter(1, project.screenshots.length)}</p>
            </div>
            <div class="swiper project-inline-swiper" aria-label="${projectCarouselLabel}">
              <div class="swiper-wrapper">${screenshotSlides}</div>
              <button
                class="project-slider-arrow project-slider-prev"
                type="button"
                aria-label="${translate("projects.previous")}"
              ><span aria-hidden="true">‹</span></button>
              <button
                class="project-slider-arrow project-slider-next"
                type="button"
                aria-label="${translate("projects.next")}"
              ><span aria-hidden="true">›</span></button>
            </div>
            <div class="swiper-pagination project-pagination" aria-label="${translate("projects.pagination")}"></div>
          </div>
        </div>
        <div class="col-12 col-lg-5 project-details">
          <div class="project-card-meta">
            <span class="project-category">${project.category[currentLanguage]}</span>
            ${status}
          </div>
          <h3 id="project-title-${index}">${projectTitle}</h3>
          <p class="project-card-description">${project.description[currentLanguage]}</p>
          <ul class="project-highlights">${highlights}</ul>
          <ul class="project-tags" aria-label="${translate("projects.technologies")}">
            ${tags}
          </ul>
          ${repositoryAction}
        </div>
      </div>
    </article>`;
}

function renderProjectCards(initialSlideIndices = []) {
  projectSwipers.forEach((swiper) => swiper.destroy(true, true));
  projectSwipers = [];
  projectList.innerHTML = projects.map(createProjectCard).join("");
  initializeProjectSliders(initialSlideIndices);
  window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
}

function renderSkillCards() {
  skillsGrid.innerHTML = skillGroups
    .map(
      (group) => {
        const iconNames = {
          languages: "code-2",
          frameworks: "layers",
          databases: "database",
          tools: "wrench",
        };
        return `
        <div class="col-12 col-md-6 col-lg-3">
          <article class="skill-card">
            <div class="skill-card-header">
              <h3>${group.title[currentLanguage]}</h3>
              <span class="skill-category-badge" aria-hidden="true">
                <i data-lucide="${iconNames[group.id] ?? group.icon}"></i>
              </span>
            </div>
            <ul class="skill-tags">
              ${group.items.map((skill) => `<li>${skill}</li>`).join("")}
            </ul>
          </article>
        </div>`;
      },
    )
    .join("");
}

function updateProjectSliderHeader(swiper, project, card) {
  const pageName = project.screenshots[swiper.activeIndex]?.name[currentLanguage];
  if (pageName) {
    card.querySelector(".project-page-name").textContent = pageName;
  }
  card.querySelector(".project-slide-count").textContent = formatSlideCounter(
    swiper.activeIndex + 1,
    project.screenshots.length,
  );
}

function initializeProjectSliders(initialSlideIndices = []) {
  if (!window.Swiper) {
    projectSliderError.textContent = translate("projects.sliderUnavailable");
    projectSliderError.hidden = false;
    projectList.classList.add("swiper-fallback");
    return;
  }

  projectSliderError.hidden = true;
  projectList.classList.remove("swiper-fallback");
  projectSwipers = [...projectList.querySelectorAll(".project-card")].map((card, index) => {
    const project = projects[index];
    const initialSlide = Math.min(
      Math.max(initialSlideIndices[index] ?? 0, 0),
      project.screenshots.length - 1,
    );
    const swiper = new window.Swiper(card.querySelector(".project-inline-swiper"), {
      initialSlide,
      slidesPerView: 1,
      spaceBetween: 0,
      loop: false,
      speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350,
      a11y: {
        enabled: true,
        prevSlideMessage: translate("projects.previous"),
        nextSlideMessage: translate("projects.next"),
        slideLabelMessage: currentLanguage === "bs"
          ? "{{index}} od {{slidesLength}}"
          : "Slide {{index}} of {{slidesLength}}",
      },
      navigation: {
        prevEl: card.querySelector(".project-slider-prev"),
        nextEl: card.querySelector(".project-slider-next"),
      },
      pagination: {
        el: card.querySelector(".project-pagination"),
        clickable: true,
      },
      on: {
        slideChange(instance) {
          updateProjectSliderHeader(instance, project, card);
        },
      },
    });
    updateProjectSliderHeader(swiper, project, card);
    card.addEventListener("mouseenter", () => { hoveredProjectCard = card; });
    card.addEventListener("mouseleave", () => { hoveredProjectCard = null; });
    card.addEventListener("focusin", () => { hoveredProjectCard = card; });
    card.addEventListener("focusout", (event) => {
      if (!card.contains(event.relatedTarget)) hoveredProjectCard = null;
    });
    card.querySelectorAll(".project-inline-slide img").forEach((image) => {
      image.addEventListener("click", () => {
        openImageLightbox(project, index, project.screenshots.findIndex((item) => item.src === image.getAttribute("src")), card);
      });
    });
    return swiper;
  });
}

function refreshLocalizedViews() {
  const projectSlideIndices = projectSwipers.map((swiper) => swiper.activeIndex);
  renderProjectCards(projectSlideIndices);
  renderSkillCards();
  initializeCardSpotlights();
  window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
}

function setLanguage(lang) {
  currentLanguage = lang === "en" ? "en" : "bs";
  saveLanguage(currentLanguage);
  applyStaticTranslations();
  refreshLocalizedViews();
  initializeHeroFocusRotation();

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.gsap && !prefersReducedMotion) {
    window.gsap.fromTo(
      ".hero-copy, #about, #skills, #projects, #contact",
      { opacity: 0.35 },
      { opacity: 1, duration: 0.22, clearProps: "opacity" },
    );
  }
}

function initializeNavigation() {
  menuToggle.addEventListener("click", () => {
    const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    menuToggle.setAttribute("aria-label", translate(willOpen ? "nav.closeMenu" : "nav.openMenu"));
    navPanel.classList.toggle("is-open", willOpen);
  });

  navPanel.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", translate("nav.openMenu"));
      navPanel.classList.remove("is-open");
    }
  });

  languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "bs" ? "en" : "bs");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", translate("nav.openMenu"));
      navPanel.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

function initializeCardSpotlights() {
  document.querySelectorAll(".skill-card, .project-card").forEach((card) => {
    if (card.dataset.spotlightBound) return;
    card.dataset.spotlightBound = "true";
    card.addEventListener("mousemove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
    });
  });
}

function initializeScrollProgress() {
  const progressBar = document.querySelector("#scroll-progress");
  if (!progressBar) return;

  let ticking = false;
  const updateScrollProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    progressBar.style.transform = `scale3d(${progress}, 1, 1)`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", updateScrollProgress, { passive: true });
  updateScrollProgress();
}

function initializeMotion() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  initializeScrollProgress();

  if (!window.gsap || prefersReducedMotion) {
    return;
  }

  const heroTimeline = window.gsap.timeline({
    defaults: { duration: 0.55, ease: "power2.out" },
  });
  heroTimeline
    .from(".hero-eyebrow", { y: 14, opacity: 0 })
    .from("#hero-title", { y: 20, opacity: 0 }, "-=0.3")
    .from(".hero-role", { y: 14, opacity: 0 }, "-=0.28")
    .from(".hero-description", { y: 14, opacity: 0 }, "-=0.28")
    .from(".hero-tech-list li", { y: 10, opacity: 0, stagger: 0.07 }, "-=0.25")
    .from(".hero-actions > *", { y: 10, opacity: 0, stagger: 0.08 }, "-=0.25")
    .from(".hero-availability", { y: 10, opacity: 0 }, "-=0.2");

  if (window.ScrollTrigger) {
    window.gsap.from(".education-card", {
      y: 12,
      opacity: 0,
      duration: 0.32,
      stagger: 0.05,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: ".education-stack",
        start: "top 95%",
        once: true,
      },
    });
    window.gsap.from(".skill-card", {
      y: 12,
      opacity: 0,
      duration: 0.32,
      stagger: 0.05,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "#skills",
        start: "top 95%",
        once: true,
      },
    });
  }
}

function updateLightbox() {
  if (!lightboxState) return;
  const { project, index } = lightboxState;
  const screenshot = project.screenshots[index];
  const lightbox = document.querySelector("#image-lightbox");
  lightbox.querySelector(".image-lightbox-project").textContent = project.title[currentLanguage];
  lightbox.querySelector(".image-lightbox-page").textContent = screenshot.name[currentLanguage];
  lightbox.querySelector(".image-lightbox-count").textContent = formatSlideCounter(index + 1, project.screenshots.length);
  const image = lightbox.querySelector(".image-lightbox-image");
  image.src = screenshot.src;
  image.alt = screenshot.name[currentLanguage];
  lightbox.querySelector(".image-lightbox-prev").disabled = index === 0;
  lightbox.querySelector(".image-lightbox-next").disabled = index === project.screenshots.length - 1;
  if (index === project.screenshots.length - 1 && screenshot.type === "progress") {
    lightbox.querySelector(".image-lightbox-next").disabled = true;
  }
}

function openImageLightbox(project, projectIndex, screenshotIndex) {
  if (project.screenshots[screenshotIndex]?.type === "progress") return;
  lightboxState = { project, projectIndex, index: screenshotIndex };
  const lightbox = document.querySelector("#image-lightbox");
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  updateLightbox();
  window.history.pushState({ portfolioImageLightbox: true }, "", window.location.href);
  lightbox.querySelector(".image-lightbox-close").focus();
  window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
}

function closeImageLightbox() {
  if (!lightboxState) return;
  lightboxState = null;
  const lightbox = document.querySelector("#image-lightbox");
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
}

function requestLightboxClose() {
  if (window.history.state?.portfolioImageLightbox) {
    window.history.back();
  } else {
    closeImageLightbox();
  }
}

function stepLightbox(direction) {
  if (!lightboxState) return;
  for (
    let nextIndex = lightboxState.index + direction;
    nextIndex >= 0 && nextIndex < lightboxState.project.screenshots.length;
    nextIndex += direction
  ) {
    if (lightboxState.project.screenshots[nextIndex].type !== "progress") {
      lightboxState.index = nextIndex;
      break;
    }
  }
  updateLightbox();
}

function initializeImageLightbox() {
  const lightbox = document.querySelector("#image-lightbox");
  lightbox.querySelectorAll("[data-lightbox-close]").forEach((element) => {
    element.addEventListener("click", requestLightboxClose);
  });
  lightbox.querySelector(".image-lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  lightbox.querySelector(".image-lightbox-next").addEventListener("click", () => stepLightbox(1));

  window.addEventListener("popstate", () => {
    closeImageLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (lightboxState) {
      if (event.key === "Escape") requestLightboxClose();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
      return;
    }
    if (!hoveredProjectCard) return;
    const cardIndex = [...document.querySelectorAll(".project-card")].indexOf(hoveredProjectCard);
    if (event.key === "ArrowLeft") projectSwipers[cardIndex]?.slidePrev();
    if (event.key === "ArrowRight") projectSwipers[cardIndex]?.slideNext();
  });
}

function initializeScrollSpyAndHeader() {
  const header = document.querySelector(".site-header");
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  const links = [...document.querySelectorAll(".nav-links a")];
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach((link) => {
      const active = link.getAttribute("href") === `#${visible.target.id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-20% 0px -55%", threshold: [0.05, 0.25, 0.5] });
  ["about", "skills", "projects", "contact"].forEach((id) => {
    const section = document.querySelector(`#${id}`);
    if (section) observer.observe(section);
  });
}

function initializeCopyEmail() {
  const button = document.querySelector(".copy-email-button");
  let resetTimer;
  button?.addEventListener("click", async () => {
    await navigator.clipboard.writeText("kurtisifatmir48@gmail.com");
    const label = button.querySelector(".copy-email-label");
    button.classList.add("is-copied");
    label.textContent = currentLanguage === "bs" ? "Kopirano!" : "Copied!";
    button.setAttribute("aria-label", label.textContent);
    const icon = button.querySelector("svg, i");
    if (icon) icon.outerHTML = '<i data-lucide="check" aria-hidden="true"></i>';
    window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      button.classList.remove("is-copied");
      label.textContent = "";
      button.setAttribute("aria-label", currentLanguage === "bs" ? "Kopiraj e-mail" : "Copy email");
      const icon = button.querySelector("svg, i");
      if (icon) icon.outerHTML = '<i data-lucide="copy" aria-hidden="true"></i>';
      window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
    }, 2000);
  });
}

function initializeHeroFocusRotation() {
  const text = document.querySelector("#hero-focus-text");
  if (!text) return;

  window.clearInterval(heroFocusTimer);
  heroFocusTimer = null;
  heroFocusIndex = 0;
  const items = translations[currentLanguage].hero.focusItems;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  text.textContent = items[0];
  if (prefersReducedMotion) return;

  heroFocusTimer = window.setInterval(() => {
    heroFocusIndex = (heroFocusIndex + 1) % items.length;
    const nextItem = items[heroFocusIndex];

    if (window.gsap) {
      window.gsap.to(text, {
        opacity: 0,
        y: 6,
        duration: 0.35,
        onComplete: () => {
          text.textContent = nextItem;
          window.gsap.fromTo(text, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 });
        },
      });
    } else {
      text.textContent = nextItem;
    }
  }, 3800);
}

function initializeDynamicEffects(prefersReducedMotion) {
  if (prefersReducedMotion || !window.gsap) {
    initializeHeroFocusRotation();
    return;
  }

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer) {
    const aura = document.querySelector(".ambient-cursor-aura");
    if (aura) {
      document.addEventListener(
        "mousemove",
        (event) => {
          document.body.classList.add("has-pointer-aura");
          aura.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        },
        { passive: true },
      );
      document.documentElement.addEventListener("mouseleave", () => {
        document.body.classList.remove("has-pointer-aura");
      });
    }

  }

  initializeHeroFocusRotation();
}

function initialize() {
  applyStaticTranslations();
  renderProjectCards();
  renderSkillCards();
  initializeCardSpotlights();
  initializeNavigation();
  initializeMotion();
  initializeDynamicEffects(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  initializeImageLightbox();
  initializeScrollSpyAndHeader();
  initializeCopyEmail();
  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
  window.lucide?.createIcons({ attrs: { "stroke-width": 1.8 } });
}

initialize();
