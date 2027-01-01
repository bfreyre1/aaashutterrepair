/**
 * Runs in <head> before gtag config. Consent Mode v2 defaults stay denied
 * until a saved Accept (and no GPC signal) updates them.
 */
export const CONSENT_BOOT_SCRIPT = `(function () {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    wait_for_update: 500
  });
  var gpc = false;
  try { gpc = navigator.globalPrivacyControl === true; } catch (e) {}
  var saved = null;
  try { saved = localStorage.getItem("aaa_consent"); } catch (e2) {}
  if (!gpc && saved === "granted") {
    window.gtag("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted"
    });
  }
})();`;
