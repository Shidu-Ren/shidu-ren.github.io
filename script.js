const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const sectionLinks = document.querySelectorAll(".nav-links a");

const photoLinks = [...document.querySelectorAll(".photo-gallery a")];
const viewer = document.querySelector(".photo-viewer");

if (viewer?.showModal && photoLinks.length) {
  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("p");
  const [previous, next] = viewer.querySelectorAll(".photo-controls button");
  let current = 0;

  function showPhoto(index) {
    current = (index + photoLinks.length) % photoLinks.length;
    const link = photoLinks[current];
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    const label = link.closest("figure").querySelector("figcaption");
    caption.textContent = label.firstChild.textContent.trim() + " · " + label.querySelector("em").textContent;
  }

  photoLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      viewer.showModal();
    });
  });

  previous.addEventListener("click", () => showPhoto(current - 1));
  next.addEventListener("click", () => showPhoto(current + 1));
  viewer.querySelector(".photo-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(current - 1);
    if (event.key === "ArrowRight") showPhoto(current + 1);
  });
}

const newsItems = Array.from(document.querySelectorAll("#news-list > .news-item"));
const newsToggle = document.querySelector(".news-toggle");
const newsPreviewLimit = 10;

if (newsToggle && newsItems.length > newsPreviewLimit) {
  const olderNews = newsItems.slice(newsPreviewLimit);
  const setNewsExpanded = (expanded) => {
    olderNews.forEach((item) => {
      item.hidden = !expanded;
    });
    newsToggle.setAttribute("aria-expanded", String(expanded));
    newsToggle.textContent = expanded
      ? "Show less"
      : `Show more (${olderNews.length})`;
  };

  setNewsExpanded(false);
  newsToggle.hidden = false;
  newsToggle.addEventListener("click", () => {
    const expanded = newsToggle.getAttribute("aria-expanded") !== "true";
    setNewsExpanded(expanded);
    if (!expanded) {
      newsToggle.focus({ preventScroll: true });
      newsToggle.scrollIntoView({ block: "nearest" });
    }
  });
}

function setHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 16);
}

function closeMenu() {
  menuToggle.classList.remove("open");
  navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

sectionLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      sectionLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0,
  }
);

document.querySelectorAll("main section[id]").forEach((section) => {
  observer.observe(section);
});

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 820) {
    closeMenu();
  }
});
