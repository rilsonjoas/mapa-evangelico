// Consentimento de cookies (LGPD), guardado só no navegador do visitante.
export type ConsentValue = "accepted" | "rejected";

const STORAGE_KEY = "mapa-evangelico:cookie-consent";
const CHANGE_EVENT = "mapa-evangelico:consent-change";
const OPEN_EVENT = "mapa-evangelico:consent-open";

export function getConsent(): ConsentValue | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Sem localStorage (modo privado etc.): a escolha vale só nesta página.
  }
  window.dispatchEvent(new CustomEvent<ConsentValue>(CHANGE_EVENT, { detail: value }));
}

export function onConsentChange(listener: (value: ConsentValue) => void) {
  const handler = (event: Event) => listener((event as CustomEvent<ConsentValue>).detail);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

/** Reabre o banner para o visitante mudar a escolha. */
export function openConsentPreferences() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onConsentOpen(listener: () => void) {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
