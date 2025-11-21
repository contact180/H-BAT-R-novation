import { isCategoryAllowed } from './cookieConsent';

// Google Analytics configuration
let gaInitialized = false;
let gaMeasurementId: string | null = null;

// Facebook Pixel configuration
let fbPixelInitialized = false;
let fbPixelId: string | null = null;

/**
 * Initialize Google Analytics (GA4)
 * Only loads if analytics cookies are allowed
 */
export function initializeGoogleAnalytics(measurementId: string): void {
  if (gaInitialized || !isCategoryAllowed('analytics')) {
    return;
  }

  gaMeasurementId = measurementId;
  gaInitialized = true;

  // Load gtag script
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  // Initialize gtag
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]) {
    window.dataLayer.push(args);
  }
  (window as any).gtag = gtag;

  gtag('js', new Date());
  gtag('config', measurementId, {
    page_path: window.location.pathname,
  });
}

/**
 * Track page view with Google Analytics
 */
export function trackPageView(path: string): void {
  if (!gaInitialized || !isCategoryAllowed('analytics')) {
    return;
  }

  if ((window as any).gtag && gaMeasurementId) {
    (window as any).gtag('config', gaMeasurementId, {
      page_path: path,
    });
  }
}

/**
 * Track event with Google Analytics
 */
export function trackEvent(
  eventName: string,
  eventParams?: Record<string, any>
): void {
  if (!gaInitialized || !isCategoryAllowed('analytics')) {
    return;
  }

  if ((window as any).gtag) {
    (window as any).gtag('event', eventName, eventParams);
  }
}

/**
 * Initialize Facebook Pixel
 * Only loads if marketing cookies are allowed
 */
export function initializeFacebookPixel(pixelId: string): void {
  if (fbPixelInitialized || !isCategoryAllowed('marketing')) {
    return;
  }

  fbPixelId = pixelId;
  fbPixelInitialized = true;

  // Facebook Pixel code
  !(function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(
    window,
    document,
    'script',
    'https://connect.facebook.net/en_US/fbevents.js'
  );

  (window as any).fbq('init', pixelId);
  (window as any).fbq('track', 'PageView');
}

/**
 * Track Facebook Pixel event
 */
export function trackFacebookEvent(eventName: string, params?: Record<string, any>): void {
  if (!fbPixelInitialized || !isCategoryAllowed('marketing')) {
    return;
  }

  if ((window as any).fbq) {
    (window as any).fbq('track', eventName, params);
  }
}

/**
 * Reinitialize analytics when consent changes
 * Call this after user updates cookie preferences
 */
export function reinitializeAnalytics(
  gaId?: string,
  fbId?: string
): void {
  // Reset flags to allow reinitialization
  gaInitialized = false;
  fbPixelInitialized = false;

  // Remove existing scripts
  const gaScripts = document.querySelectorAll('script[src*="googletagmanager.com"]');
  gaScripts.forEach(script => script.remove());

  const fbScripts = document.querySelectorAll('script[src*="facebook.net"]');
  fbScripts.forEach(script => script.remove());

  // Clear global functions
  delete (window as any).gtag;
  delete (window as any).dataLayer;
  delete (window as any).fbq;

  // Reinitialize if IDs are provided and consent is given
  if (gaId && isCategoryAllowed('analytics')) {
    initializeGoogleAnalytics(gaId);
  }

  if (fbId && isCategoryAllowed('marketing')) {
    initializeFacebookPixel(fbId);
  }
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
  }
}

