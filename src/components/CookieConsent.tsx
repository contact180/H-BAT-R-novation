import React, { useState, useEffect } from 'react';
import { Cookie, Settings, X, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import {
  getCookiePreferences,
  saveCookiePreferences,
  acceptAllCookies,
  rejectAllCookies,
  type CookiePreferences,
} from '../utils/cookieConsent';
import { reinitializeAnalytics } from '../utils/analytics';

interface CookieConsentProps {
  googleAnalyticsId?: string;
  facebookPixelId?: string;
  inline?: boolean; // If true, renders inline instead of fixed
}

export function CookieConsent({ googleAnalyticsId, facebookPixelId, inline = false }: CookieConsentProps) {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
    functional: false,
    timestamp: Date.now(),
  });

  useEffect(() => {
    // Check if user has already given consent
    const stored = getCookiePreferences();
    if (!stored) {
      // Show banner immediately (no delay)
      setShowBanner(true);
    } else {
      setPreferences(stored);
      // Initialize analytics if consent was already given
      if (googleAnalyticsId && stored.analytics) {
        import('../utils/analytics').then(({ initializeGoogleAnalytics }) => {
          initializeGoogleAnalytics(googleAnalyticsId);
        });
      }
      if (facebookPixelId && stored.marketing) {
        import('../utils/analytics').then(({ initializeFacebookPixel }) => {
          initializeFacebookPixel(facebookPixelId);
        });
      }
    }

    // Listen for custom event to reopen cookie settings
    const handleOpenSettings = () => {
      setShowSettings(true);
      setShowBanner(false);
    };

    window.addEventListener('openCookieSettings', handleOpenSettings);
    return () => {
      window.removeEventListener('openCookieSettings', handleOpenSettings);
    };
  }, [googleAnalyticsId, facebookPixelId]);

  const handleAcceptAll = () => {
    acceptAllCookies();
    const newPrefs = {
      essential: true,
      analytics: true,
      marketing: true,
      functional: true,
      timestamp: Date.now(),
    };
    setPreferences(newPrefs);
    setShowBanner(false);
    setShowSettings(false);
    
    // Initialize analytics
    reinitializeAnalytics(googleAnalyticsId, facebookPixelId);
  };

  const handleRejectAll = () => {
    rejectAllCookies();
    const newPrefs = {
      essential: true,
      analytics: false,
      marketing: false,
      functional: false,
      timestamp: Date.now(),
    };
    setPreferences(newPrefs);
    setShowBanner(false);
    setShowSettings(false);
    
    // Reinitialize (will not load if consent not given)
    reinitializeAnalytics(googleAnalyticsId, facebookPixelId);
  };

  const handleSaveSettings = () => {
    saveCookiePreferences(preferences);
    setShowBanner(false);
    setShowSettings(false);
    
    // Reinitialize analytics based on new preferences
    reinitializeAnalytics(googleAnalyticsId, facebookPixelId);
  };

  const handleToggleCategory = (category: keyof CookiePreferences) => {
    if (category === 'essential' || category === 'timestamp') return;
    
    setPreferences((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  if (!showBanner && !showSettings) {
    return null;
  }

  return (
    <>
      {/* Cookie Banner */}
      {showBanner && !showSettings && (
        <div className={inline ? "w-full mb-6" : "fixed z-[9999]"} style={inline ? {} : { top: '400px', left: '50%', transform: 'translateX(-50%)', maxWidth: '600px', width: '90%' }}>
          <div className={inline ? "bg-white border-2 border-gray-200 rounded-lg shadow-xl p-6 md:p-8" : "max-w-7xl mx-auto bg-white border-2 border-gray-200 rounded-lg shadow-2xl p-6 md:p-8"}>
            <div className="flex flex-col md:flex-row gap-4 md:items-center">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Cookie className="w-6 h-6 text-orange-500" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Gestion des cookies
                  </h3>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Nous utilisons des cookies pour améliorer votre expérience sur notre site, 
                  analyser le trafic et personnaliser le contenu. Vous pouvez accepter tous les cookies 
                  ou personnaliser vos préférences.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={handleAcceptAll}
                    className="bg-blue-900 hover:bg-blue-800 text-white"
                  >
                    <Check className="w-4 h-4" />
                    Tout accepter
                  </Button>
                  <Button
                    onClick={handleRejectAll}
                    variant="outline"
                    className="border-gray-300"
                  >
                    Tout refuser
                  </Button>
                  <Button
                    onClick={() => {
                      setShowSettings(true);
                      setShowBanner(false);
                    }}
                    variant="ghost"
                    className="text-blue-900 hover:text-blue-800"
                  >
                    <Settings className="w-4 h-4" />
                    Personnaliser
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cookie Settings Panel */}
      {showSettings && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-end md:items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Cookie className="w-6 h-6 text-orange-500" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Paramètres des cookies
                </h2>
              </div>
              <button
                onClick={() => {
                  setShowSettings(false);
                  if (!getCookiePreferences()) {
                    setShowBanner(true);
                  }
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Fermer les paramètres des cookies"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm text-gray-600">
                Gérez vos préférences de cookies. Vous pouvez activer ou désactiver chaque type de cookie ci-dessous.
              </p>

              {/* Essential Cookies */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">Cookies essentiels</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Nécessaires au fonctionnement du site. Ils ne peuvent pas être désactivés.
                    </p>
                  </div>
                  <Switch checked={true} disabled className="opacity-50" />
                </div>
              </div>

              {/* Analytics Cookies */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Cookies analytiques</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Nous permettent d'analyser l'utilisation du site pour améliorer nos services 
                      (Google Analytics).
                    </p>
                  </div>
                  <Switch
                    checked={preferences.analytics}
                    onCheckedChange={() => handleToggleCategory('analytics')}
                  />
                </div>
              </div>

              {/* Marketing Cookies */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Cookies marketing</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Utilisés pour vous proposer des publicités personnalisées 
                      (Facebook Pixel, réseaux publicitaires).
                    </p>
                  </div>
                  <Switch
                    checked={preferences.marketing}
                    onCheckedChange={() => handleToggleCategory('marketing')}
                  />
                </div>
              </div>

              {/* Functional Cookies */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Cookies fonctionnels</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Permettent de mémoriser vos préférences et d'améliorer votre expérience 
                      (langue, région, etc.).
                    </p>
                  </div>
                  <Switch
                    checked={preferences.functional}
                    onCheckedChange={() => handleToggleCategory('functional')}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                <Button
                  onClick={handleSaveSettings}
                  className="flex-1 bg-blue-900 hover:bg-blue-800 text-white"
                >
                  Enregistrer les préférences
                </Button>
                <Button
                  onClick={handleAcceptAll}
                  variant="outline"
                  className="flex-1"
                >
                  Tout accepter
                </Button>
                <Button
                  onClick={handleRejectAll}
                  variant="outline"
                  className="flex-1"
                >
                  Tout refuser
                </Button>
              </div>

              <p className="text-xs text-gray-500 text-center">
                Vos préférences seront sauvegardées pendant 12 mois. 
                Vous pouvez les modifier à tout moment.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

