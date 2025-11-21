/**
 * EXEMPLE COMPLET D'INTÉGRATION DES 3 SYSTÈMES
 * 
 * Ce fichier montre comment utiliser ensemble:
 * 1. Système d'emails automatiques
 * 2. Générateur d'articles automatiques  
 * 3. Chatbot IA
 */

import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { 
  enregistrerDevis, 
  mettreAJourStatutDevis,
  obtenirTousLesDevis 
} from '../utils/emailAutoFollowup';
import { 
  ajouterMiseAJourService,
  obtenirArticlesRecents 
} from '../utils/newsArticleGenerator';

/**
 * EXEMPLE 1: Page d'Administration
 * Gérer les devis et publier des actualités
 */
export function PageAdministration() {
  const [devis, setDevis] = useState(obtenirTousLesDevis());
  const [articles, setArticles] = useState(obtenirArticlesRecents(30));

  // Publier une nouvelle promotion
  const publierPromotion = () => {
    ajouterMiseAJourService({
      type: 'promotion',
      service: 'ravalement',
      titre: 'Promotion Flash Ravalement -25%',
      description: 'Offre exclusive 48h seulement !',
      details: 'Profitez de -25% sur tous nos forfaits ravalement. Valable uniquement ce week-end.',
      prix: { ancien: 100, nouveau: 75, unite: '/m²' }
    });
    
    // Rafraîchir la liste
    setArticles(obtenirArticlesRecents(30));
    
    alert('✅ Article publié ! Visible sur la page Actualités');
  };

  // Confirmer un devis
  const confirmerDevis = (devisId: string) => {
    mettreAJourStatutDevis(devisId, 'confirme');
    setDevis(obtenirTousLesDevis());
    alert('✅ Devis confirmé ! Emails automatiques arrêtés.');
  };

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">Administration H-BAT</h1>
      
      {/* Section Actualités */}
      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-4">📰 Publier une Actualité</h2>
        <Button onClick={publierPromotion} className="bg-blue-900">
          Publier Promotion Flash
        </Button>
        <p className="text-sm text-gray-500 mt-2">
          {articles.length} articles publiés ce mois
        </p>
      </Card>

      {/* Section Devis */}
      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-4">📋 Devis en Cours</h2>
        <div className="space-y-3">
          {devis.map(d => (
            <div key={d.id} className="flex items-center justify-between border-b pb-2">
              <div>
                <p className="font-semibold">{d.nom}</p>
                <p className="text-sm text-gray-600">
                  {d.typeTravaux} - {d.estimationTotal}€ - {d.statut}
                </p>
                <p className="text-xs text-gray-400">
                  Emails envoyés: {d.nombreEmailsEnvoyes}
                </p>
              </div>
              {d.statut === 'en_attente' && (
                <Button 
                  size="sm" 
                  onClick={() => confirmerDevis(d.id)}
                  className="bg-green-600"
                >
                  Confirmer
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/**
 * EXEMPLE 2: Formulaire Intelligent
 * Avec emails automatiques et article automatique
 */
export function FormulaireIntelligent() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    typeTravaux: 'ravalement' as const,
    budget: 5000
  });

  const handleSubmit = () => {
    // 1. Enregistrer le devis (déclenche les emails automatiques)
    const devis = enregistrerDevis({
      nom: formData.nom,
      email: formData.email,
      telephone: formData.telephone,
      typeTravaux: formData.typeTravaux,
      estimationTotal: formData.budget
    });

    console.log('✅ Devis enregistré:', devis.id);
    console.log('📧 Email de confirmation envoyé');
    console.log('⏰ Programmation: email tous les 2 jours');

    // 2. Si c'est une grosse demande (>10k€), publier un article
    if (formData.budget > 10000) {
      ajouterMiseAJourService({
        type: 'realisation',
        service: formData.typeTravaux,
        titre: `Nouveau projet ${formData.typeTravaux} d'envergure`,
        description: `Nous avons le plaisir d'accompagner un nouveau client pour un projet de ${formData.budget}€`,
        details: 'Chantier à venir dans les prochaines semaines.'
      });
      
      console.log('📰 Article publié automatiquement (gros projet)');
    }

    alert(`
✅ Demande enregistrée !

Voici ce qui va se passer :

📧 Email 1 : Confirmation immédiate
⏰ Email 2 : Dans 2 jours - Devis détaillé  
⏰ Email 3 : Dans 4 jours - Rappel
⏰ Email 4 : Dans 6 jours - Offre -10%
⏰ Email 5 : Dans 8 jours - Dernière relance

💬 Le chatbot reste disponible 24/7 !
    `);
  };

  return (
    <Card className="p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Demande de Devis Rapide</h2>
      
      <div className="space-y-4">
        <Input
          placeholder="Nom"
          value={formData.nom}
          onChange={(e) => setFormData({...formData, nom: e.target.value})}
        />
        
        <Input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        
        <Input
          type="tel"
          placeholder="Téléphone"
          value={formData.telephone}
          onChange={(e) => setFormData({...formData, telephone: e.target.value})}
        />
        
        <select 
          className="w-full p-2 border rounded"
          value={formData.typeTravaux}
          onChange={(e) => setFormData({...formData, typeTravaux: e.target.value as any})}
        >
          <option value="ravalement">Ravalement de Façade</option>
          <option value="peinture">Peinture Intérieure</option>
          <option value="isolation">Isolation Thermique</option>
          <option value="echafaudage">Échafaudage</option>
        </select>
        
        <Input
          type="number"
          placeholder="Budget estimé (€)"
          value={formData.budget}
          onChange={(e) => setFormData({...formData, budget: Number(e.target.value)})}
        />
        
        <Button 
          onClick={handleSubmit} 
          className="w-full bg-blue-900"
          disabled={!formData.nom || !formData.email}
        >
          Envoyer la demande
        </Button>
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm">
        <p className="font-semibold text-blue-900 mb-2">
          🤖 Ce qui se passe automatiquement :
        </p>
        <ul className="space-y-1 text-blue-800">
          <li>✅ Email de confirmation immédiat</li>
          <li>📧 Suivi automatique tous les 2 jours</li>
          <li>📰 Article si projet {'>'} 10 000€</li>
          <li>💬 Chatbot disponible 24/7</li>
        </ul>
      </div>
    </Card>
  );
}

/**
 * EXEMPLE 3: Dashboard Temps Réel
 * Affiche les statistiques en temps réel
 */
export function DashboardTempsReel() {
  const [stats, setStats] = useState({
    devisTotal: 0,
    devisEnAttente: 0,
    devisConfirmes: 0,
    emailsEnvoyes: 0,
    articlesPublies: 0
  });

  const rafraichirStats = () => {
    const devis = obtenirTousLesDevis();
    const articles = obtenirArticlesRecents(30);
    
    setStats({
      devisTotal: devis.length,
      devisEnAttente: devis.filter(d => d.statut === 'en_attente').length,
      devisConfirmes: devis.filter(d => d.statut === 'confirme').length,
      emailsEnvoyes: devis.reduce((sum, d) => sum + d.nombreEmailsEnvoyes, 0),
      articlesPublies: articles.length
    });
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">📊 Dashboard</h1>
        <Button onClick={rafraichirStats} className="bg-blue-900">
          Rafraîchir
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <p className="text-4xl font-bold text-blue-900">{stats.devisTotal}</p>
          <p className="text-gray-600 mt-2">Devis Total</p>
        </Card>

        <Card className="p-6 text-center">
          <p className="text-4xl font-bold text-orange-600">{stats.devisEnAttente}</p>
          <p className="text-gray-600 mt-2">En Attente</p>
          <p className="text-xs text-gray-400 mt-1">
            {stats.emailsEnvoyes} emails envoyés
          </p>
        </Card>

        <Card className="p-6 text-center">
          <p className="text-4xl font-bold text-green-600">{stats.devisConfirmes}</p>
          <p className="text-gray-600 mt-2">Confirmés</p>
        </Card>

        <Card className="p-6 text-center col-span-full">
          <p className="text-4xl font-bold text-purple-600">{stats.articlesPublies}</p>
          <p className="text-gray-600 mt-2">Articles ce mois</p>
        </Card>
      </div>

      <Card className="mt-6 p-6">
        <h3 className="text-xl font-semibold mb-4">🤖 Systèmes Actifs</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span>📧 Emails automatiques</span>
            <span className="text-green-600 font-semibold">✓ Actif</span>
          </div>
          <div className="flex items-center justify-between">
            <span>📰 Générateur d'articles</span>
            <span className="text-green-600 font-semibold">✓ Actif</span>
          </div>
          <div className="flex items-center justify-between">
            <span>💬 Chatbot IA</span>
            <span className="text-green-600 font-semibold">✓ En ligne</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

/**
 * EXEMPLE 4: Scénario Complet
 * Simulation d'un parcours client complet
 */
export async function scenarioComplet() {
  console.log('🎬 SCÉNARIO COMPLET: Parcours Client');
  console.log('='.repeat(60));

  // JOUR 1: Le client demande un devis
  console.log('\n📅 JOUR 1 - 10h00');
  console.log('👤 Client: Marie Martin visite le site');
  console.log('💻 Action: Remplit le formulaire d\'estimation');
  
  const devis = enregistrerDevis({
    nom: 'Marie Martin',
    email: 'marie.martin@example.com',
    telephone: '06 98 76 54 32',
    typeTravaux: 'isolation',
    estimationTotal: 15000
  });
  
  console.log('✅ Devis enregistré:', devis.id);
  console.log('📧 Email 1 envoyé: "Confirmation de demande"');
  console.log('💬 Le chatbot l\'aide à comprendre MaPrimeRénov\'');

  // JOUR 1: Publication automatique d'un article
  console.log('\n📰 Publication automatique');
  ajouterMiseAJourService({
    type: 'realisation',
    service: 'isolation',
    titre: 'Nouveau projet ITE de 15 000€',
    description: 'Un nouveau client nous fait confiance pour une ITE complète',
  });
  console.log('✅ Article publié sur la page Actualités');

  // JOUR 3: Email automatique #2
  console.log('\n📅 JOUR 3 - 10h00');
  console.log('📧 Email 2 envoyé automatiquement: "Votre devis est prêt"');
  console.log('📱 Le client ouvre l\'email et consulte le devis');

  // JOUR 4: Le client utilise le chatbot
  console.log('\n📅 JOUR 4 - 15h30');
  console.log('💬 Le client ouvre le chatbot');
  console.log('❓ Question: "Je peux cumuler MaPrimeRénov\' et votre offre ?"');
  console.log('🤖 Réponse IA: "Oui ! MaPrimeRénov\' jusqu\'à 75% + notre accompagnement..."');

  // JOUR 5: Email automatique #3
  console.log('\n📅 JOUR 5 - 10h00');
  console.log('📧 Email 3 envoyé automatiquement: "Rappel avant expiration"');
  console.log('⏰ Création d\'urgence pour inciter à l\'action');

  // JOUR 6: Le client confirme
  console.log('\n📅 JOUR 6 - 11h20');
  console.log('📞 Le client appelle: 01 77 99 72 86');
  console.log('✅ Confirmation du devis par téléphone');
  
  mettreAJourStatutDevis(devis.id, 'confirme');
  
  console.log('⛔ Emails automatiques arrêtés');
  console.log('📧 Email de confirmation envoyé');

  // JOUR 6: Publication d'un article
  console.log('\n📰 Publication automatique');
  ajouterMiseAJourService({
    type: 'certification',
    service: 'general',
    titre: 'Nouveau client satisfait !',
    description: '486ème chantier confirmé en 2025',
  });

  // JOUR 20: Fin des travaux
  console.log('\n📅 JOUR 20 - Fin des travaux');
  mettreAJourStatutDevis(devis.id, 'paye');
  console.log('✅ Travaux terminés');
  console.log('💰 Paiement reçu');
  console.log('📧 Email de satisfaction envoyé');

  // Publication de la réalisation
  ajouterMiseAJourService({
    type: 'realisation',
    service: 'isolation',
    titre: 'ITE réussie pour Marie Martin',
    description: 'Chantier terminé avec succès. Client satisfait 5/5.',
    details: '120m² d\'ITE, 15 000€, économies estimées: 40% sur facture énergie'
  });

  console.log('📰 Article de réalisation publié');
  console.log('\n' + '='.repeat(60));
  console.log('🎉 SCÉNARIO TERMINÉ: Client satisfait, article publié !');
  console.log('='.repeat(60));
}

/**
 * EXEMPLE 5: Intégration API Externe
 * Connecter avec un vrai service d'emails
 */
export async function integrationSendGrid(devis: any) {
  // Configuration SendGrid
  const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
  const FROM_EMAIL = 'contact@hbatrenovation.com';
  
  try {
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        personalizations: [{
          to: [{ email: devis.email, name: devis.nom }],
          subject: `Confirmation de votre devis #${devis.id}`
        }],
        from: {
          email: FROM_EMAIL,
          name: 'H-BAT Rénovation'
        },
        content: [{
          type: 'text/html',
          value: `
            <h1>Bonjour ${devis.nom},</h1>
            <p>Votre devis #${devis.id} a bien été enregistré.</p>
            <p>Montant: ${devis.estimationTotal}€</p>
            <p>Nous vous recontactons sous 24h.</p>
          `
        }]
      })
    });

    if (response.ok) {
      console.log('✅ Email envoyé via SendGrid');
    } else {
      console.error('❌ Erreur SendGrid:', await response.text());
    }
  } catch (error) {
    console.error('❌ Erreur:', error);
  }
}

/**
 * EXEMPLE 6: Webhook pour Supabase
 * Synchroniser avec une base de données
 */
export async function syncAvecSupabase() {
  // Exemple de synchronisation
  const devis = obtenirTousLesDevis();
  
  // Envoyer vers Supabase
  /*
  const { data, error } = await supabase
    .from('devis')
    .upsert(devis.map(d => ({
      id: d.id,
      nom: d.nom,
      email: d.email,
      telephone: d.telephone,
      type_travaux: d.typeTravaux,
      montant: d.estimationTotal,
      statut: d.statut,
      created_at: d.dateCreation,
      emails_envoyes: d.nombreEmailsEnvoyes
    })));
  
  if (error) {
    console.error('❌ Erreur Supabase:', error);
  } else {
    console.log('✅ Synchronisé avec Supabase:', data.length, 'devis');
  }
  */
}

// Export de tous les exemples
export default {
  PageAdministration,
  FormulaireIntelligent,
  DashboardTempsReel,
  scenarioComplet,
  integrationSendGrid,
  syncAvecSupabase
};
