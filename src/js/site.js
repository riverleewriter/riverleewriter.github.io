// Header tucks away on scroll down and returns on scroll up; marquee motion and
// pause; Writing page filters. The site works without this file: the phone menu
// is a native popover, and browsers without popover show the nav inline (CSS).

const header = document.querySelector("[data-header]");
let lastY = window.scrollY;
let ticking = false;
const updateHeader = () => {
  const y = window.scrollY;
  const scrolled = y > 10;
  const tucked = y > lastY && y > 200;
  // Only touch the DOM when the state actually changes.
  if (header.classList.contains("is-scrolled") !== scrolled)
    header.classList.toggle("is-scrolled", scrolled);
  if (header.classList.contains("is-tucked") !== tucked)
    header.classList.toggle("is-tucked", tucked);
  lastY = y;
  ticking = false;
};
window.addEventListener(
  "scroll",
  () => {
    if (header && !ticking) {
      ticking = true;
      requestAnimationFrame(updateHeader);
    }
  },
  { passive: true },
);
// A reload or Back can restore the page mid-scroll; start in the right state.
if (header) updateHeader();

// WCAG 2.2.2: the marquee only moves once its Pause control works.
const marquee = document.querySelector("[data-marquee]");
const marqueeToggle = document.querySelector("[data-marquee-toggle]");
if (marquee && marqueeToggle) {
  marquee.classList.add("is-live");
  marqueeToggle.hidden = false;
  marqueeToggle.addEventListener("click", () => {
    const paused = marquee.classList.toggle("is-paused");
    marqueeToggle.textContent = paused ? "Play" : "Pause";
  });
}

const filters = document.querySelector("[data-filters]");
if (filters) {
  const rows = document.querySelectorAll("[data-group]");
  filters.hidden = false;
  filters.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-filter]");
    if (!chip) return;
    const group = chip.dataset.filter;
    filters
      .querySelectorAll("[data-filter]")
      .forEach((c) => c.setAttribute("aria-pressed", c === chip));
    rows.forEach(
      (row) => (row.hidden = group !== "all" && row.dataset.group !== group),
    );
  });
}
