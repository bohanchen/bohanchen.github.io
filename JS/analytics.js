// Google Analytics 4. Load this last on each page: JS/projects.js sets the
// case study's real <title> first, so page views are recorded under it.
(() => {
  const GA_ID = "G-4WXFBW76KB";

  // Count the live site only, not local previews.
  if (location.hostname !== "bohanchen.github.io") return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
})();
