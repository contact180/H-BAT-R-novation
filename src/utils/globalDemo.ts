/**
 * Exposition globale des fonctions de démonstration
 * Pour utilisation directe dans la console du navigateur
 */

import {
  demoEmails,
  demoArticles,
  demoChatbot,
  guide
} from './demoSystemes';

// Note: scenarioComplet import removed as the file doesn't exist
// This is optional and won't affect the app functionality

// Exposer les fonctions globalement
if (typeof window !== 'undefined') {
  (window as any).demonstrationEmailsAutomatiques = demoEmails;
  (window as any).demonstrationArticlesAutomatiques = demoArticles;
  (window as any).demonstrationChatbotIA = demoChatbot;
  (window as any).guideUtilisation = guide;
  
  // Afficher un message de bienvenue dans la console
  console.log('%c🤖 H-BAT Rénovation - Systèmes Automatiques', 'font-size: 20px; font-weight: bold; color: #1e3a8a;');
  console.log('%c═══════════════════════════════════════════════', 'color: #1e3a8a;');
  console.log('\n%c📚 Fonctions disponibles:', 'font-size: 14px; font-weight: bold; color: #059669;');
  console.log('%c  → demonstrationEmailsAutomatiques()', 'color: #6b7280;');
  console.log('%c  → demonstrationArticlesAutomatiques()', 'color: #6b7280;');
  console.log('%c  → demonstrationChatbotIA()', 'color: #6b7280;');
  console.log('%c  → guideUtilisation()', 'color: #6b7280;');
  console.log('\n%c💡 Pour démarrer:', 'font-size: 14px; font-weight: bold; color: #f97316;');
  console.log('%c  Tapez: guideUtilisation()', 'font-size: 12px; color: #f97316;');
  console.log('\n%c═══════════════════════════════════════════════', 'color: #1e3a8a;');
}

export {};
