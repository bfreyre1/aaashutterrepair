"use client";

import { openCookieSettings } from "@/lib/consent";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="site-footer__cookie-settings"
      onClick={() => openCookieSettings()}
    >
      Cookie settings
    </button>
  );
}
