# Cookie Consent System - Setup Guide

## Overview

A GDPR-compliant cookie consent system has been integrated into your website with the following features:

- ✅ Simple Accept/Reject banner
- ✅ Detailed settings panel with granular controls
- ✅ LocalStorage persistence (remembers choices for 12 months)
- ✅ Integration hooks for Google Analytics and Facebook Pixel
- ✅ Styling that matches your site (blue-900, orange-500)

## Configuration

### Environment Variables

Create a `.env` file in the root of your project with the following variables:

```env
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_FACEBOOK_PIXEL_ID=XXXXXXXXXXXXXXX
```

**Note:** These are optional. If not provided, the cookie consent will still work, but analytics won't be initialized.

### How to Get Your IDs

1. **Google Analytics (GA4):**
   - Go to [Google Analytics](https://analytics.google.com/)
   - Create a property or use an existing one
   - Go to Admin → Data Streams
   - Copy your Measurement ID (format: G-XXXXXXXXXX)

2. **Facebook Pixel:**
   - Go to [Facebook Events Manager](https://business.facebook.com/events_manager)
   - Create a new Pixel or use an existing one
   - Copy your Pixel ID (numeric ID)

## How It Works

### Cookie Categories

1. **Essential Cookies** (Always enabled)
   - Required for the website to function
   - Cannot be disabled

2. **Analytics Cookies**
   - Google Analytics tracking
   - Only loads if user accepts

3. **Marketing Cookies**
   - Facebook Pixel
   - Advertising networks
   - Only loads if user accepts

4. **Functional Cookies**
   - User preferences
   - Language settings
   - Currently available for future use

### User Flow

1. On first visit, a cookie banner appears after 1 second
2. User can:
   - Accept all cookies
   - Reject all cookies
   - Customize preferences (opens settings panel)
3. Preferences are saved to localStorage for 12 months
4. User can reopen settings anytime via footer link

## Usage in Code

### Track Events

```typescript
import { trackEvent } from './utils/analytics';

// Track a custom event
trackEvent('button_click', {
  button_name: 'contact_form',
  page: 'home'
});
```

### Track Facebook Pixel Events

```typescript
import { trackFacebookEvent } from './utils/analytics';

// Track a Facebook event
trackFacebookEvent('Lead', {
  content_name: 'Contact Form'
});
```

### Check Consent Status

```typescript
import { isCategoryAllowed } from './utils/cookieConsent';

if (isCategoryAllowed('analytics')) {
  // User has accepted analytics cookies
}
```

### Open Cookie Settings

```typescript
import { openCookieSettings } from './utils/cookieHelpers';

// Open the cookie settings panel
openCookieSettings();
```

## Files Created

- `src/components/CookieConsent.tsx` - Main cookie consent component
- `src/utils/cookieConsent.ts` - Cookie preference management
- `src/utils/analytics.ts` - Analytics integration (GA4 & Facebook Pixel)
- `src/utils/cookieHelpers.ts` - Helper functions

## Customization

### Styling

The cookie banner uses your site's color scheme:
- Primary: `bg-blue-900` (matches header)
- Accent: `text-orange-500` (matches brand)
- Background: White with gray borders

To customize, edit `src/components/CookieConsent.tsx`.

### Text Content

All text is in French. To change, edit the strings in `src/components/CookieConsent.tsx`:
- Banner message
- Settings panel descriptions
- Button labels

### Consent Duration

Default is 12 months. To change, edit `CONSENT_DURATION` in `src/utils/cookieConsent.ts`.

## GDPR Compliance

✅ Users can accept or reject cookies  
✅ Granular control over cookie categories  
✅ Easy access to change preferences  
✅ Clear information about what each cookie type does  
✅ Consent stored locally (no server tracking)  
✅ Analytics only load after consent  

## Testing

1. Clear your browser's localStorage
2. Refresh the page
3. Cookie banner should appear
4. Test Accept/Reject/Customize buttons
5. Check that analytics scripts load only after consent
6. Verify preferences persist after page reload

## Support

For questions or issues, refer to:
- Cookie consent component: `src/components/CookieConsent.tsx`
- Analytics utilities: `src/utils/analytics.ts`
- Cookie management: `src/utils/cookieConsent.ts`

