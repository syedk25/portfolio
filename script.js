const menuToggle = document.querySelector("[data-nav-toggle]");
const routeNav = document.querySelector("[data-nav]");
const routeLinks = [...document.querySelectorAll(".route-link")];
const routeStops = [...document.querySelectorAll("[data-route-stop]")];
const yearLabel = document.querySelector("[data-year]");

document.body.classList.add("js-enabled");

function setActiveRoute(targetId) {
  routeLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${targetId}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function closeMenu(returnFocus = false) {
  if (!menuToggle || !routeNav) return;

  menuToggle.setAttribute("aria-expanded", "false");
  routeNav.classList.remove("is-open");
  if (returnFocus) menuToggle.focus();
}

if (menuToggle && routeNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    routeNav.classList.toggle("is-open", !isExpanded);
  });

  routeLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveRoute(link.hash.slice(1));
      closeMenu();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });
}

if ("IntersectionObserver" in window && routeStops.length > 0) {
  const routeObserver = new IntersectionObserver(
    (entries) => {
      const visibleStops = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio);

      if (visibleStops[0]) setActiveRoute(visibleStops[0].target.id);
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.35, 0.6] },
  );

  routeStops.forEach((stop) => routeObserver.observe(stop));
}

if (yearLabel) {
  yearLabel.textContent = String(new Date().getFullYear());
}