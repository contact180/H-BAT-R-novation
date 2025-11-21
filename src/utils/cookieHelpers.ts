/**
 * Helper functions to interact with the cookie consent system
 */

/**
 * Open the cookie settings panel
 * Can be called from anywhere in the app
 */
export function openCookieSettings(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('openCookieSettings'));
  }
}

/**
 * Check if user has given consent for analytics
 */
export function hasAnalyticsConsent(): boolean {
  const { isCategoryAllowed } = require('./cookieConsent');
  return isCategoryAllowed('analytics');
}

/**
 * Check if user has given consent for marketing
 */
export function hasMarketingConsent(): boolean {
  const { isCategoryAllowed } = require('./cookieConsent');
  return isCategoryAllowed('marketing');
}

