import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { GA_MEASUREMENT_ID } from "@/lib/site";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const initialized = useRef(false);
  const lastPath = useRef<string | null>(null);

  // Initialize gtag.js once on the client.
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (initialized.current) return;
    initialized.current = true;

    window.dataLayer = window.dataLayer || [];
    // IMPORTANT: gtag.js requires the raw `arguments` object to be pushed,
    // not a rest-parameter array — arrays are silently ignored and no hits are sent.
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag as unknown as Window["gtag"];

    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: true });
    // config already sends the first page_view for the entry route.
    lastPath.current = window.location.pathname;

    const selector = `script[src*="googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"]`;
    if (!document.querySelector(selector)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }
  }, []);

  // Track SPA route changes as page views.
  useEffect(() => {
    if (typeof window === "undefined" || !window.gtag) return;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
      send_to: GA_MEASUREMENT_ID,
    });
  }, [pathname]);

  return null;
}
