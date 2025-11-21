# How to Test the Cookie Banner

## If the banner is not showing:

### 1. Clear localStorage
Open your browser's Developer Console (F12) and run:
```javascript
localStorage.removeItem('cookie-consent-preferences');
location.reload();
```

### 2. Check if component is rendering
Open Developer Console and check for any errors.

### 3. Force show banner (for testing)
Add this to your browser console:
```javascript
// Force show cookie banner
window.dispatchEvent(new CustomEvent('openCookieSettings'));
```

### 4. Verify the component is loaded
Check in React DevTools if `CookieConsent` component is mounted.

## Quick Test Steps:

1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Find "Local Storage" → your domain
4. Delete the key: `cookie-consent-preferences`
5. Refresh the page
6. Banner should appear at the bottom

## If still not showing:

Check:
- Is the component imported in App.tsx? ✅
- Are there any console errors?
- Is the z-index high enough? (now z-[9999])
- Is there CSS hiding it?

