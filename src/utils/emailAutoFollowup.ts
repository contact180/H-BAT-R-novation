/**
 * Système d'envoi automatique d'emails de suivi de devis
 * Envoie un email tous les 2 jours pour confirmer le devis et le paiement
 */

export interface DevisRequest {
  id: string;
  nom: string;
  email: string;
  telephone: string;
  typeTravaux: string;
  estimationTotal: number;
  dateCreation: Date;
  statut: 'en_attente' | 'confirme' | 'paye' | 'annule';
  dernierEmailEnvoye?: Date;
  nombreEmailsEnvoyes: number;
}

// Stockage local des demandes de devis (dans une vraie app, utiliser une base de données)
let devisDatabase: DevisRequest[] = [];

/**
 * Enregistre une nouvelle demande de devis
 */
export function enregistrerDevis(devis: Omit<DevisRequest, 'id' | 'dateCreation' | 'statut' | 'nombreEmailsEnvoyes'>): DevisRequest {
  const nouveauDevis: DevisRequest = {
    ...devis,
    id: `DEV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    dateCreation: new Date(),
    statut: 'en_attente',
    nombreEmailsEnvoyes: 0
  };

  devisDatabase.push(nouveauDevis);
  
  // Déclencher le premier email immédiatement
  envoyerEmailConfirmation(nouveauDevis);
  
  // Programmer les envois automatiques tous les 2 jours
  programmerEmailsAutomatiques(nouveauDevis.id);
  
  return nouveauDevis;
}

/**
 * Envoie un email de confirmation de devis
 */
async function envoyerEmailConfirmation(devis: DevisRequest): Promise<void> {
  const emailContent = genererEmailConfirmation(devis);
  
  try {
    // Dans une vraie application, utiliser un service d'email comme SendGrid, Mailgun, etc.
    // Exemple avec l'API Fetch vers votre backend :
    /*
    await fetch('https://api.hbatrenovation.com/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: devis.email,
        subject: emailContent.subject,
        html: emailContent.html,
        cc: 'contact@hbatrenovation.com'
      })
    });
    */
    
    // Pour la démonstration, on log dans la console
    console.log('📧 Email envoyé à:', devis.email);
    console.log('Sujet:', emailContent.subject);
    console.log('Contenu:', emailContent.html);
    
    // Mettre à jour la base de données
    const devisIndex = devisDatabase.findIndex(d => d.id === devis.id);
    if (devisIndex !== -1) {
      devisDatabase[devisIndex].dernierEmailEnvoye = new Date();
      devisDatabase[devisIndex].nombreEmailsEnvoyes++;
    }
    
    // Envoyer une notification au système (optionnel)
    envoyerNotificationInterne(devis);
    
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);
  }
}

/**
 * Génère le contenu HTML de l'email selon le nombre d'envois
 */
function genererEmailConfirmation(devis: DevisRequest): { subject: string; html: string } {
  const numeroEmail = devis.nombreEmailsEnvoyes + 1;
  
  // Personnalisation selon le numéro d'email
  let subject = '';
  let message = '';
  let cta = '';
  
  switch (numeroEmail) {
    case 1:
      subject = `✅ Confirmation de votre demande de devis #${devis.id}`;
      message = `Nous avons bien reçu votre demande de devis pour vos travaux de ${getNomService(devis.typeTravaux)}.`;
      cta = 'Nous vous recontactons sous 24h avec un devis détaillé.';
      break;
    
    case 2:
      subject = `📋 Votre devis H-BAT Rénovation est prêt - ${devis.nom}`;
      message = `Votre devis personnalisé pour vos travaux de ${getNomService(devis.typeTravaux)} est disponible.`;
      cta = 'Consultez votre devis et réservez votre créneau de travaux.';
      break;
    
    case 3:
      subject = `⏰ Rappel : Validez votre devis avant expiration`;
      message = `Votre devis de ${devis.estimationTotal}€ pour ${getNomService(devis.typeTravaux)} expire bientôt.`;
      cta = 'Validez maintenant et bénéficiez de nos meilleurs tarifs.';
      break;
    
    case 4:
      subject = `🎁 Offre spéciale : -10% sur votre projet de rénovation`;
      message = `Dernière chance ! Validez votre devis cette semaine et bénéficiez de 10% de réduction.`;
      cta = 'Profitez de cette offre exclusive limitée.';
      break;
    
    default:
      subject = `💼 H-BAT Rénovation : Toujours intéressé par votre projet ?`;
      message = `Nous restons à votre disposition pour votre projet de ${getNomService(devis.typeTravaux)}.`;
      cta = 'Contactez-nous pour rediscuter de votre projet.';
  }

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%); padding: 40px 30px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: bold;">H-BAT Rénovation</h1>
              <p style="color: #93c5fd; margin: 10px 0 0 0; font-size: 14px;">Expert en rénovation depuis 2019</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <h2 style="color: #1e3a8a; margin: 0 0 20px 0; font-size: 24px;">Bonjour ${devis.nom},</h2>
              
              <p style="color: #4b5563; line-height: 1.6; margin: 0 0 20px 0; font-size: 16px;">
                ${message}
              </p>
              
              <!-- Devis Summary -->
              <table width="100%" cellpadding="15" cellspacing="0" style="background-color: #f9fafb; border-radius: 8px; margin: 30px 0;">
                <tr>
                  <td>
                    <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 14px;">Numéro de devis</p>
                    <p style="margin: 0; color: #1e3a8a; font-weight: bold; font-size: 18px;">#${devis.id}</p>
                  </td>
                </tr>
                <tr>
                  <td style="border-top: 1px solid #e5e7eb; padding-top: 15px;">
                    <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 14px;">Type de travaux</p>
                    <p style="margin: 0; color: #111827; font-weight: 600; font-size: 16px;">${getNomService(devis.typeTravaux)}</p>
                  </td>
                </tr>
                <tr>
                  <td style="border-top: 1px solid #e5e7eb; padding-top: 15px;">
                    <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 14px;">Estimation</p>
                    <p style="margin: 0; color: #059669; font-weight: bold; font-size: 24px;">${devis.estimationTotal.toLocaleString('fr-FR')} €</p>
                  </td>
                </tr>
              </table>
              
              <p style="color: #4b5563; line-height: 1.6; margin: 20px 0; font-size: 16px;">
                ${cta}
              </p>
              
              <!-- CTA Buttons -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                <tr>
                  <td align="center">
                    <a href="tel:+33177997286" style="display: inline-block; background-color: #f97316; color: #ffffff; padding: 16px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; margin: 0 5px;">
                      📞 01 77 99 72 86
                    </a>
                    <a href="mailto:contact@hbatrenovation.com?subject=Devis ${devis.id}" style="display: inline-block; background-color: #1e3a8a; color: #ffffff; padding: 16px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; margin: 0 5px;">
                      ✉️ Répondre
                    </a>
                  </td>
                </tr>
              </table>
              
              <!-- Avantages -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0; border-top: 2px solid #e5e7eb; padding-top: 30px;">
                <tr>
                  <td>
                    <h3 style="color: #1e3a8a; margin: 0 0 20px 0; font-size: 18px;">✅ Pourquoi choisir H-BAT ?</h3>
                    <ul style="color: #4b5563; line-height: 1.8; margin: 0; padding-left: 20px;">
                      <li>Devis gratuit sous 24h</li>
                      <li>Certification RGE Qualibat</li>
                      <li>Garantie décennale</li>
                      <li>15+ années d'expérience</li>
                      <li>485+ chantiers réalisés</li>
                      <li>Accompagnement MaPrimeRénov'</li>
                    </ul>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0 0 10px 0; color: #6b7280; font-size: 14px;">
                <strong>H-BAT Rénovation</strong><br>
                Expert en rénovation à Paris et Île-de-France
              </p>
              <p style="margin: 10px 0; color: #6b7280; font-size: 14px;">
                📞 01 77 99 72 86 | 06 05 66 21 58<br>
                📧 contact@hbatrenovation.com<br>
                🌐 www.hbatrenovation.com
              </p>
              <p style="margin: 20px 0 0 0; color: #9ca3af; font-size: 12px;">
                © 2025 H-BAT Rénovation - Tous droits réservés<br>
                <a href="#" style="color: #9ca3af; text-decoration: underline;">Se désabonner</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  return { subject, html };
}

/**
 * Programme l'envoi automatique tous les 2 jours
 */
function programmerEmailsAutomatiques(devisId: string): void {
  // Vérifier tous les 2 jours (172800000 ms = 48 heures)
  const intervalDeuxJours = 2 * 24 * 60 * 60 * 1000;
  
  const intervalId = setInterval(() => {
    const devis = devisDatabase.find(d => d.id === devisId);
    
    if (!devis) {
      clearInterval(intervalId);
      return;
    }
    
    // Arrêter si le devis est confirmé, payé ou annulé
    if (devis.statut !== 'en_attente') {
      clearInterval(intervalId);
      return;
    }
    
    // Arrêter après 5 emails (10 jours)
    if (devis.nombreEmailsEnvoyes >= 5) {
      clearInterval(intervalId);
      // Marquer comme annulé automatiquement
      devis.statut = 'annule';
      return;
    }
    
    // Vérifier si 2 jours se sont écoulés depuis le dernier email
    const maintenant = new Date();
    const dernierEmail = devis.dernierEmailEnvoye || devis.dateCreation;
    const diffTemps = maintenant.getTime() - dernierEmail.getTime();
    
    if (diffTemps >= intervalDeuxJours) {
      envoyerEmailConfirmation(devis);
    }
  }, 60 * 60 * 1000); // Vérifier toutes les heures
  
  // Stocker l'ID de l'interval pour pouvoir l'arrêter
  console.log(`⏰ Programmation automatique activée pour le devis ${devisId}`);
}

/**
 * Met à jour le statut d'un devis
 */
export function mettreAJourStatutDevis(devisId: string, nouveauStatut: DevisRequest['statut']): void {
  const devis = devisDatabase.find(d => d.id === devisId);
  if (devis) {
    devis.statut = nouveauStatut;
    
    // Envoyer un email de confirmation selon le nouveau statut
    if (nouveauStatut === 'confirme') {
      envoyerEmailConfirmation({
        ...devis,
        nombreEmailsEnvoyes: -1 // Pour déclencher un email spécial de confirmation
      });
    } else if (nouveauStatut === 'paye') {
      envoyerEmailConfirmation({
        ...devis,
        nombreEmailsEnvoyes: -2 // Pour déclencher un email spécial de paiement
      });
    }
  }
}

/**
 * Récupère tous les devis
 */
export function obtenirTousLesDevis(): DevisRequest[] {
  return devisDatabase;
}

/**
 * Récupère un devis par ID
 */
export function obtenirDevisParId(devisId: string): DevisRequest | undefined {
  return devisDatabase.find(d => d.id === devisId);
}

/**
 * Convertit le type de travaux en nom lisible
 */
function getNomService(typeTravaux: string): string {
  const services: Record<string, string> = {
    'ravalement': 'Ravalement de Façade',
    'peinture': 'Peinture Intérieure',
    'isolation': 'Isolation Thermique (ITE)',
    'echafaudage': 'Location d\'Échafaudage'
  };
  return services[typeTravaux] || typeTravaux;
}

/**
 * Envoie une notification interne à l'équipe
 */
function envoyerNotificationInterne(devis: DevisRequest): void {
  // Dans une vraie application, envoyer un email ou notification Slack à l'équipe
  console.log(`📬 Notification interne : Nouveau devis ${devis.id} pour ${devis.nom}`);
  
  /*
  // Exemple avec Slack webhook
  fetch('https://hooks.slack.com/services/YOUR_WEBHOOK_URL', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: `🆕 Nouveau devis #${devis.id}`,
      attachments: [{
        color: '#1e3a8a',
        fields: [
          { title: 'Client', value: devis.nom, short: true },
          { title: 'Email', value: devis.email, short: true },
          { title: 'Service', value: getNomService(devis.typeTravaux), short: true },
          { title: 'Montant', value: `${devis.estimationTotal}€`, short: true }
        ]
      }]
    })
  });
  */
}

// Export pour utilisation dans les tests
export const testUtils = {
  clearDatabase: () => { devisDatabase = []; },
  getDatabase: () => devisDatabase
};
