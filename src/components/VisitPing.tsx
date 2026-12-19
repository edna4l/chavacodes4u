"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { browserAllowsAnalytics, publicReferrer } from "@/lib/analytics";

export default function VisitPing() {
  const pathname = usePathname();
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_VISIT_EMAILS === "false" || !browserAllowsAnalytics()) return;
    try {
      const key = `pinged_${pathname}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      void fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page: pathname, referrer: publicReferrer(document.referrer) }),
      }).catch(() => {});
    } catch { /* Privacy settings can disable session storage. */ }
  }, [pathname]);
  return null;
}
