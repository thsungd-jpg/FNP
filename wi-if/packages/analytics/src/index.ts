/**
 * wi-if Analytics — Plausible Integration
 * Privacy-first, cookieless, GDPR-compliant analytics.
 *
 * Add the Plausible script to your app's layout:
 *   <Script defer data-domain="wi-if.com" src="https://plausible.io/js/script.js" />
 *
 * For subdomain editions:
 *   data-domain="cosmetology.wi-if.com"
 *   data-domain="vitality.wi-if.com"
 */

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string | number | boolean> }
    ) => void;
  }
}

/**
 * Track a custom event in Plausible.
 * No-ops gracefully if Plausible isn't loaded.
 */
export function trackEvent(
  event: string,
  props?: Record<string, string | number | boolean>
) {
  if (typeof window !== "undefined" && window.plausible) {
    window.plausible(event, { props });
  }
}

// Pre-defined event helpers
export const analytics = {
  /** User viewed an ingredient profile */
  ingredientView: (slug: string, edition: string) =>
    trackEvent("Ingredient View", { slug, edition }),

  /** User initiated a synthesis */
  synthesisStart: (count: number, edition: string) =>
    trackEvent("Synthesis Start", { ingredient_count: count, edition }),

  /** Synthesis result returned (with tier info) */
  synthesisComplete: (tier: number, edition: string) =>
    trackEvent("Synthesis Complete", { tier, edition }),

  /** User searched for something */
  search: (query: string, results: number) =>
    trackEvent("Search", { query, results }),

  /** User saved to collection */
  collectionSave: (itemType: string, edition: string) =>
    trackEvent("Collection Save", { item_type: itemType, edition }),

  /** Edition switch in hub navigation */
  editionSwitch: (from: string, to: string) =>
    trackEvent("Edition Switch", { from, to }),

  /** Dark mode toggle */
  darkModeToggle: (enabled: boolean) =>
    trackEvent("Dark Mode", { enabled }),
};

/**
 * Report Core Web Vitals to analytics.
 * Call this in your app's root layout (client component) or via `useReportWebVitals`.
 * Compatible with Next.js `useReportWebVitals` metric shape.
 */
export function reportWebVital(metric: {
  id: string;
  name: string;
  value: number;
  rating?: string;
}) {
  trackEvent("Web Vital", {
    metric_name: metric.name,
    metric_value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    metric_rating: metric.rating ?? "unknown",
  });
}
