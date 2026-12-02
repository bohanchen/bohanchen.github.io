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
