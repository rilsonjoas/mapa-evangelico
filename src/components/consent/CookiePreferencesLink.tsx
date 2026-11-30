"use client";

import { ADSENSE_CLIENT_ID } from "@/lib/adsense";
import { openConsentPreferences } from "@/lib/consent";

export default function CookiePreferencesLink({ className }: { className?: string }) {
  if (!ADSENSE_CLIENT_ID) return null;

  return (
    <button type="button" onClick={openConsentPreferences} className={className}>
      Cookies
    </button>
  );
}
