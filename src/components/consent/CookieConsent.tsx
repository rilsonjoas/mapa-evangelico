"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { ADSENSE_CLIENT_ID } from "@/lib/adsense";
import {
  ConsentValue,
  getConsent,
  onConsentChange,
  onConsentOpen,
  setConsent,
} from "@/lib/consent";

/**
 * Banner de consentimento + carregamento condicional do AdSense.
 * Hoje o único recurso que usa cookies de terceiros é o AdSense, então sem
 * NEXT_PUBLIC_ADSENSE_CLIENT_ID nada é exibido nem carregado.
 */
export default function CookieConsent() {
  const [consent, setConsentState] = useState<ConsentValue | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!ADSENSE_CLIENT_ID) return;
    const stored = getConsent();
    setConsentState(stored);
    setIsOpen(stored === null);
    const offChange = onConsentChange((value) => {
      setConsentState(value);
      setIsOpen(false);
    });
    const offOpen = onConsentOpen(() => setIsOpen(true));
    return () => {
      offChange();
      offOpen();
    };
  }, []);

  if (!ADSENSE_CLIENT_ID) return null;

  return (
    <>
      {consent === "accepted" && (
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADSENSE_CLIENT_ID)}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Preferências de cookies"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur shadow-lg"
        >
          <div className="container mx-auto flex flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-muted-foreground max-w-3xl">
              Usamos cookies de terceiros (Google AdSense) para exibir anúncios que ajudam a manter o
              site. Você pode aceitar ou recusar; o site funciona normalmente nos dois casos. Saiba mais
              na nossa{" "}
              <Link href="/privacidade" className="underline hover:text-foreground">
                Política de Privacidade
              </Link>
              .
            </p>
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="sm" onClick={() => setConsent("rejected")}>
                Recusar
              </Button>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => setConsent("accepted")}>
                Aceitar
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
