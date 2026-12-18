// One-click email copy: shows "✓ Copied!" for 2s, or selects the address if the clipboard is unavailable.
document.querySelectorAll(".pf-copy").forEach((btn) => {
  const label = btn.querySelector(".pf-copy__action");
  const addr = btn.querySelector(".pf-copy__addr");
  let timer;

  const reset = () => {
    btn.dataset.state = "idle";
    label.textContent = "Copy";
  };

  const copied = () => {
    btn.dataset.state = "copied";
    label.textContent = "✓ Copied!";
    clearTimeout(timer);
    timer = setTimeout(reset, 2000);
  };

  const selectAddress = () => {
    const range = document.createRange();
    range.selectNodeContents(addr);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = "Selected";
    clearTimeout(timer);
    timer = setTimeout(reset, 2000);
  };

  btn.addEventListener("click", () => {
    const email = btn.dataset.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(copied, selectAddress);
    } else {
      selectAddress();
    }
  });
});

// Mark the nav link for the section in view as current.
const navLinks = [...document.querySelectorAll('.pf-nav__link[href^="#"]')];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (sections.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((section) => observer.observe(section));
}

// Logo banner: Pause / Play button (motion that runs longer than 5s needs a way to stop it).
document.querySelectorAll("[data-marquee-toggle]").forEach((btn) => {
  const marquee = btn.closest(".clients").querySelector("[data-marquee]");
  btn.addEventListener("click", () => {
    const paused = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", String(paused));
    btn.textContent = paused ? "Play" : "Pause";
    marquee.toggleAttribute("data-paused", paused);
  });
});

// Testimonials carousel: native horizontal scroll + snap; arrows page one card,
// the centred dots (display only) mark the first card in view.
document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector(".carousel__track");
  const cards = [...track.children];
  const dots = [...carousel.querySelectorAll(".carousel__dot")];
  const prev = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth);

  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: smooth }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: smooth }));

  // Arrows switch off at either end.
  const updateArrows = () => {
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  };
  track.addEventListener("scroll", () => requestAnimationFrame(updateArrows), { passive: true });
  addEventListener("resize", updateArrows);
  updateArrows();

  // Which cards are at least 60% visible inside the track, as a set of indexes.
  const visible = new Set();
  // Light one dot: the first card in view. Mid-swipe the set can be briefly
  // empty, so keep the last dot lit until a card settles.
  let current = 0;
  const paintDots = (visibleIndexes) => {
    if (visibleIndexes.size) current = Math.min(...visibleIndexes);
    dots.forEach((dot, i) => dot.toggleAttribute("data-active", i === current));
  };
  paintDots(new Set([0]));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const i = cards.indexOf(e.target);
          if (e.isIntersecting) visible.add(i);
          else visible.delete(i);
        });
        paintDots(visible);
      },
      { root: track, threshold: 0.6 }
    );
    cards.forEach((card) => io.observe(card));
  }
});
