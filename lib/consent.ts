/** Saved advertising/analytics choice. GPC always wins over a stored grant. */
export const CONSENT_STORAGE_KEY = "aaa_consent";
export const CONSENT_CHANGE_EVENT = "aaa-consent-change";
export const COOKIE_SETTINGS_EVENT = "aaa-open-cookie-settings";

export type ConsentChoice = "granted" | "denied";

export const CONSENT_DENIED = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
} as const;

export const CONSENT_GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
} as const;

export function isGlobalPrivacyControlOn(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }
  return navigator.globalPrivacyControl === true;
}

export function readSavedConsent(): ConsentChoice | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "granted" || value === "denied") {
      return value;
    }
  } catch {
    // Private mode should not break the banner.
  }
  return null;
}

/** True only when the visitor accepted and GPC is off. */
export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  if (isGlobalPrivacyControlOn()) {
    return false;
  }
  return readSavedConsent() === "granted";
}

export function saveConsentChoice(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Banner still hides for this visit if storage is blocked.
  }
}

export function applyConsentUpdate(choice: ConsentChoice): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag(
    "consent",
    "update",
    choice === "granted" ? CONSENT_GRANTED : CONSENT_DENIED,
  );
}

export function notifyConsentChange(): void {
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}
