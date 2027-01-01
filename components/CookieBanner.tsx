"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  COOKIE_SETTINGS_EVENT,
  applyConsentUpdate,
  hasAnalyticsConsent,
  isGlobalPrivacyControlOn,
  notifyConsentChange,
  readSavedConsent,
  saveConsentChoice,
  type ConsentChoice,
} from "@/lib/consent";

const BANNER_TEXT =
  "We use cookies to see which ads and pages bring in calls and quote requests. Accept to allow analytics and ad cookies, or Decline to keep them off. The site works either way.";

type BannerMode = "hidden" | "choice" | "gpc";

function persistAttribution(): void {
  try {
    window.__aaaAttrCapture?.();
  } catch {
    // Attribution boot script may not have run yet.
  }
}

function subscribeNoop() {
  return () => {};
}

function clientReady() {
  return true;
}

function serverReady() {
  return false;
}

function currentMode(forceOpen: boolean): BannerMode {
  if (isGlobalPrivacyControlOn()) {
    return "gpc";
  }
  if (forceOpen || readSavedConsent() === null) {
    return "choice";
  }
  return "hidden";
}

export function CookieBanner() {
  const ready = useSyncExternalStore(subscribeNoop, clientReady, serverReady);
  const [forceOpen, setForceOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const openSettings = () => {
      setDismissed(false);
      setForceOpen(true);
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, openSettings);
    return () => {
      window.removeEventListener(COOKIE_SETTINGS_EVENT, openSettings);
    };
  }, []);

  function choose(choice: ConsentChoice) {
    const nextChoice =
      choice === "granted" && isGlobalPrivacyControlOn() ? "denied" : choice;
    saveConsentChoice(nextChoice);
    applyConsentUpdate(nextChoice);
    persistAttribution();
    notifyConsentChange();
    setForceOpen(false);
    setDismissed(true);
  }

  if (!ready || dismissed) {
    return null;
  }

  const mode = currentMode(forceOpen);
  if (mode === "hidden") {
    return null;
  }

  if (mode === "gpc") {
    return (
      <div
        className="cookie-banner cookie-banner--note"
        role="status"
        aria-live="polite"
      >
        <p>
          Your browser sent a Global Privacy Control signal, so advertising and
          analytics cookies stay off.{" "}
          <Link href="/privacy">Privacy policy</Link>
        </p>
      </div>
    );
  }

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-text"
    >
      <p id="cookie-banner-title" className="cookie-banner__title">
        Cookies
      </p>
      <p id="cookie-banner-text">
        {BANNER_TEXT} <Link href="/privacy">Privacy policy</Link>
      </p>
      <div className="cookie-banner__actions">
        <button
          type="button"
          className="btn cookie-banner__btn"
          onClick={() => choose("granted")}
        >
          Accept
        </button>
        <button
          type="button"
          className="btn cookie-banner__btn"
          onClick={() => choose("denied")}
        >
          Decline
        </button>
      </div>
      {forceOpen && hasAnalyticsConsent() ? (
        <p className="cookie-banner__status">
          Analytics and ad cookies are currently allowed.
        </p>
      ) : forceOpen && readSavedConsent() === "denied" ? (
        <p className="cookie-banner__status">
          Analytics and ad cookies are currently off.
        </p>
      ) : null}
    </div>
  );
}
