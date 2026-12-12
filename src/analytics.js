const GA_ID = process.env.REACT_APP_GA_ID;
const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]"];

/**
 * Loads Google Analytics 4 (gtag.js) once, when the app starts.
 *
 * Behaviour:
 * - Requires REACT_APP_GA_ID (e.g. "G-XXXXXXXXXX") at build time. Without it
 *   nothing is loaded and trackEvent() is a no-op.
 * - Skipped on localhost so local development does not count as visits.
 * - Ignores IDs that do not look like a GA4 Measurement ID.
 * - If the script is blocked (ad blockers, offline) the site keeps working;
 *   queued events are simply never sent. Nothing is thrown.
 */
export const initAnalytics = () => {
  if (!GA_ID || !/^G-[A-Z0-9]+$/.test(GA_ID)) return;
  if (LOCAL_HOSTS.includes(window.location.hostname)) return;
  if (window.gtag) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
};

/**
 * Sends a custom event to Google Analytics (visible under Reports > Events).
 *
 * @param {string} name   event name, e.g. "resume_download"
 * @param {object} params optional extra fields, e.g. {platform: "github"}
 * No-op when analytics is not loaded. Never throws.
 */
export const trackEvent = (name, params = {}) => {
  if (typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, params);
  } catch (error) {
    // Tracking must never break the page
  }
};
