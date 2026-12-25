type EventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProps }) => void;
  }
}

/**
 * Privacy-friendly conversion tracking. Sends to Plausible when its script is installed
 * (NEXT_PUBLIC_PLAUSIBLE_DOMAIN); otherwise a no-op. No personal data is sent.
 */
export function trackEvent(name: string, props?: EventProps) {
  if (typeof window === "undefined") return;
  window.plausible?.(name, props ? { props } : undefined);
}
