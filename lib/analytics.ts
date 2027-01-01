// Google Analytics 4 (gtag.js), loaded directly rather than through Google Tag
// Manager. The site previously went through GTM container GTM-P8TCS2LZ, but
// that container never had a tag that actually sent hits, so GA4 received no
// data. Override the ID with NEXT_PUBLIC_GA_MEASUREMENT_ID if the property
// ever moves to a different Google account.

const DEFAULT_MEASUREMENT_ID = "G-XJ9VQ1HNEW";
const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,16}$/;

function resolveMeasurementId(): string {
  const fromEnv = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!fromEnv) return DEFAULT_MEASUREMENT_ID;
  if (MEASUREMENT_ID_PATTERN.test(fromEnv)) return fromEnv;
  console.error(
    `[analytics] Ignoring invalid NEXT_PUBLIC_GA_MEASUREMENT_ID "${fromEnv}", using ${DEFAULT_MEASUREMENT_ID}`,
  );
  return DEFAULT_MEASUREMENT_ID;
}

export const GA_MEASUREMENT_ID = resolveMeasurementId();

// Microsoft Clarity (heatmaps and session recordings). Override with
// NEXT_PUBLIC_CLARITY_PROJECT_ID if the Clarity project ever changes.
const DEFAULT_CLARITY_PROJECT_ID = "101xo9qd7k2";
const CLARITY_PROJECT_ID_PATTERN = /^[a-z0-9]{6,20}$/;

function resolveClarityProjectId(): string {
  const fromEnv = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();
  if (!fromEnv) return DEFAULT_CLARITY_PROJECT_ID;
  if (CLARITY_PROJECT_ID_PATTERN.test(fromEnv)) return fromEnv;
  console.error(
    `[analytics] Ignoring invalid NEXT_PUBLIC_CLARITY_PROJECT_ID "${fromEnv}", using ${DEFAULT_CLARITY_PROJECT_ID}`,
  );
  return DEFAULT_CLARITY_PROJECT_ID;
}

export const CLARITY_PROJECT_ID = resolveClarityProjectId();

// Must match the key CookieConsentBanner writes to localStorage.
export const CONSENT_STORAGE_KEY = "shiftos-cookie-consent";

export type ConsentChoice = {
  analytics: boolean;
  marketing: boolean;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

// gtag.js only reads commands pushed as an `arguments` object. A plain array
// such as ['consent', 'update', {...}] is silently ignored, which is why the
// cookie banner's choices previously had no effect.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]): void {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function updateConsent(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  const analytics = choice.analytics ? "granted" : "denied";
  const marketing = choice.marketing ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: analytics,
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
  });
  // Clarity's consent API. Its snippet defines window.clarity as a queue, so
  // this also works before clarity.js has finished loading.
  window.clarity?.("consentv2", {
    analytics_Storage: analytics,
    ad_Storage: marketing,
  });
}

// Microsoft's official Clarity snippet, followed by a returning visitor's
// stored cookie choice so Clarity respects it from the first page.
export function buildClarityScript(projectId: string): string {
  return `
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", ${JSON.stringify(projectId)});
try {
  var stored = JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)}) || 'null');
  if (stored && typeof stored.analytics === 'boolean' && typeof stored.marketing === 'boolean') {
    window.clarity('consentv2', {
      analytics_Storage: stored.analytics ? 'granted' : 'denied',
      ad_Storage: stored.marketing ? 'granted' : 'denied'
    });
  }
} catch (e) {}
`;
}

// Runs in <head> before hydration. Sets consent defaults, immediately applies a
// returning visitor's stored choice (so there is no race with React), then
// configures GA4. Page changes in this Next.js app are tracked by GA4's
// enhanced measurement ("page changes based on browser history events"), so
// no manual page_view calls are needed; adding them would double-count.
export function buildBootstrapScript(measurementId: string): string {
  return `
window.dataLayer = window.dataLayer || [];
function gtag(){ window.dataLayer.push(arguments); }
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
try {
  var stored = JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)}) || 'null');
  if (stored && typeof stored.analytics === 'boolean' && typeof stored.marketing === 'boolean') {
    var a = stored.analytics ? 'granted' : 'denied';
    var m = stored.marketing ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: a,
      ad_storage: m,
      ad_user_data: m,
      ad_personalization: m
    });
  }
} catch (e) {}
gtag('js', new Date());
gtag('config', ${JSON.stringify(measurementId)});
`;
}
