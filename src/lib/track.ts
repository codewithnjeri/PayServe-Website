// Sends a named event to whichever analytics tool is switched on (see src/components/analytics.tsx).
// Safe to call anywhere in the browser: does nothing when analytics is off.
type Props = Record<string, string | number>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, props?: Props) {
  if (typeof window === "undefined") return;
  window.plausible?.(event, props ? { props } : undefined);
  window.gtag?.("event", event.toLowerCase().replace(/\s+/g, "_"), props ?? {});
}
