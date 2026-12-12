(() => {
  "use strict";

  if (location.protocol !== "https:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) return;

  const measurementId = "G-Q41C7MWC8G";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  let pageReferrer = "";
  try { pageReferrer = new URL(document.referrer).origin; } catch {}

  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: pageReferrer
  });

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.append(tag);
})();
