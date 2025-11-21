// Cookie consent types
export type CookieCategory = 'essential' | 'analytics' | 'marketing' | 'functional';

export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
  timestamp: number;
}

const STORAGE_KEY = 'cookie-consent-preferences';
const CONSENT_DURATION = 365 * 24 * 60 * 60 * 1000; // 12 months in milliseconds

// Essential cookies are always enabled
const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
  functional: false,
  timestamp: Date.now(),
};

/**
 * Get stored cookie preferences from localStorage
 */
export function getCookiePreferences(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const preferences: CookiePreferences = JSON.parse(stored);
    
    // Check if consent has expired (older than 12 months)
    const isExpired = Date.now() - preferences.timestamp > CONSENT_DURATION;
    if (isExpired) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    // Ensure essential is always true
    preferences.essential = true;
    return preferences;
  } catch (error) {
    console.error('Error reading cookie preferences:', error);
    return null;
  }
}

/**
 * Save cookie preferences to localStorage
 */
export function saveCookiePreferences(preferences: Partial<CookiePreferences>): void {
  if (typeof window === 'undefined') return;

  try {
    const current = getCookiePreferences() || DEFAULT_PREFERENCES;
    const updated: CookiePreferences = {
      ...current,
      ...preferences,
      essential: true, // Always true
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving cookie preferences:', error);
  }
}

/**
 * Check if user has given consent
 */
export function hasConsent(): boolean {
  const preferences = getCookiePreferences();
  return preferences !== null;
}

/**
 * Check if a specific category is allowed
 */
export function isCategoryAllowed(category: CookieCategory): boolean {
  const preferences = getCookiePreferences();
  if (!preferences) return false;
  
  // Essential is always allowed
  if (category === 'essential') return true;
  
  return preferences[category] === true;
}

/**
 * Accept all cookies
 */
export function acceptAllCookies(): void {
  saveCookiePreferences({
    essential: true,
    analytics: true,
    marketing: true,
    functional: true,
  });
}

/**
 * Reject all non-essential cookies
 */
export function rejectAllCookies(): void {
  saveCookiePreferences({
    essential: true,
    analytics: false,
    marketing: false,
    functional: false,
  });
}

/**
 * Reset cookie preferences (remove from storage)
 */
export function resetCookiePreferences(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

