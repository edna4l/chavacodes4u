"use client";

import { useEffect } from "react";
import { browserAllowsAnalytics, publicReferrer, trackEvent, validAnalyticsId } from "@/lib/analytics";

export default function ConversionAnalytics() {
  useEffect(() => {
    const id = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
    if (!validAnalyticsId(id) || !browserAllowsAnalytics()) return;
    const analyticsWindow = window as Window & {
      chavaAnalyticsBeforeSend?: (type: string, payload: Record<string, unknown>) => Record<string, unknown> | false;
    };
    analyticsWindow.chavaAnalyticsBeforeSend = (type, payload) => {
      if (!browserAllowsAnalytics() || type === "error") return false;
      // Strip referrer paths and queries and avoid collecting URL query strings or fragments.
      const safe = { ...payload };
      if (typeof safe.url === "string") safe.url = safe.url.split(/[?#]/, 1)[0];
      if ("referrer" in safe) safe.referrer = publicReferrer(safe.referrer);
      return safe;
    };
    if (!document.getElementById("chava-conversion-analytics")) {
      const script = document.createElement("script");
      script.id = "chava-conversion-analytics";
      script.src = "https://cloud.umami.is/script.js";
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.dataset.websiteId = id;
      script.dataset.domains = "chavacodes4u.com,www.chavacodes4u.com";
      script.dataset.excludeSearch = "true";
      script.dataset.excludeHash = "true";
      script.dataset.doNotTrack = "true";
      script.dataset.beforeSend = "chavaAnalyticsBeforeSend";
      document.head.appendChild(script);
    }
    function quoteClick(event: MouseEvent) {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.origin === location.origin && link.pathname === "/contact") trackEvent("quote_click");
    }
    document.addEventListener("click", quoteClick, true);
    return () => document.removeEventListener("click", quoteClick, true);
  }, []);
  return null;
}
