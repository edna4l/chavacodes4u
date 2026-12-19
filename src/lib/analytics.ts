export const analyticsEvents = ["quote_click", "form_start", "form_submit_attempt", "form_accepted"] as const;
export type AnalyticsEvent = (typeof analyticsEvents)[number];

export function isPublicHost(host: string) {
  return host === "chavacodes4u.com" || host === "www.chavacodes4u.com";
}

export function analyticsAllowed(host: string, doNotTrack: string | null, globalPrivacyControl: boolean) {
  return isPublicHost(host) && doNotTrack !== "1" && doNotTrack !== "yes" && !globalPrivacyControl;
}

export function validAnalyticsId(value: string | undefined): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export function publicReferrer(value: unknown) {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : "";
  } catch { return ""; }
}

type TrackingWindow = Window & {
  umami?: { track: (event: AnalyticsEvent) => unknown };
  chavaAnalyticsBeforeSend?: (type: string, payload: Record<string, unknown>) => Record<string, unknown> | false;
};

export function browserAllowsAnalytics() {
  return typeof window !== "undefined" && analyticsAllowed(window.location.hostname, navigator.doNotTrack, (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
}

export function trackEvent(event: AnalyticsEvent) {
  // Never send form values, user IDs, budget, selected service, or free text.
  if (!browserAllowsAnalytics() || !analyticsEvents.includes(event)) return;
  try {
    void Promise.resolve((window as TrackingWindow).umami?.track(event)).catch(() => {});
  } catch { /* Tracking cannot interrupt the inquiry. */ }
}
