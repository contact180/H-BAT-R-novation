# 🤖 Systèmes Automatiques H-BAT Rénovation

Ce document décrit les 3 systèmes automatiques intelligents intégrés au site web H-BAT Rénovation.

---

## 📧 1. Système d'Emails Automatiques de Suivi

### 📋 Description
Système d'envoi automatique d'emails tous les 2 jours après qu'un client ait demandé un devis, pour confirmer le devis et suivre le paiement.

### ✨ Fonctionnalités
- ✅ **Email de confirmation immédiat** après la demande
- ⏰ **Envoi automatique tous les 2 jours** pendant 10 jours maximum
- 📊 **5 emails personnalisés** avec contenu progressif
- 🛑 **Arrêt automatique** si le devis est confirmé ou payé
- 📱 **Templates HTML responsive** optimisés mobile
- 🎯 **Call-to-actions** adaptés à chaque étape

### 📅 Planning d'Envoi

| Email | Délai | Objet | Objectif |
|-------|-------|-------|----------|
| 1 | Immédiat | Confirmation de demande | Rassurer le client |
| 2 | +2 jours | Votre devis est prêt | Présenter le devis |
| 3 | +4 jours | Rappel avant expiration | Créer l'urgence |
| 4 | +6 jours | Offre spéciale -10% | Inciter à l'action |
| 5 | +8 jours | Dernière relance | Ultime rappel |

### 💻 Utilisation

```typescript
import { enregistrerDevis } from './utils/emailAutoFollowup';

// Enregistrer un nouveau devis
const devis = enregistrerDevis({
  nom: 'Jean Dupont',
  email: 'jean.dupont@example.com',
  telephone: '06 12 34 56 78',
  typeTravaux: 'ravalement',
  estimationTotal: 8500
});

// Le système s'occupe du reste automatiquement !
```

### 🔧 Mise à Jour du Statut

```typescript
import { mettreAJourStatutDevis } from './utils/emailAutoFollowup';

// Quand le client confirme
mettreAJourStatutDevis(devis.id, 'confirme');

// Quand le client paie
mettreAJourStatutDevis(devis.id, 'paye');

// Les emails automatiques s'arrêtent automatiquement
```

### 🌐 Intégration avec Services d'Email

Pour une utilisation en production, intégrez avec :

**SendGrid (Recommandé)**
```typescript
await fetch('https://api.sendgrid.com/v3/mail/send', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    personalizations: [{ to: [{ email: devis.email }] }],
    from: { email: 'contact@hbatrenovation.com' },
    subject: emailContent.subject,
    content: [{ type: 'text/html', value: emailContent.html }]
  })
});
```

**Alternatives:**
- Mailgun
- AWS SES
- Brevo (ex-Sendinblue)
- Postmark

---

## 📰 2. Générateur Automatique d'Articles

### 📋 Description
Système qui génère automatiquement des articles d'actualités chaque fois qu'il y a une nouveauté dans vos services (nouveau service, technologie, promotion, certification, etc.).

### ✨ Fonctionnalités
- 🤖 **Génération automatique** d'articles complets
- 🎨 **Templates HTML** préformatés et stylés
- 📸 **Images associées** automatiquement
- 🏷️ **Catégorisation** intelligente
- 📅 **Datation** automatique
- 🔍 **SEO optimisé** (meta descriptions, titres)
- 📊 **Affichage temps réel** sur la page News

### 🎯 Types d'Articles Supportés

| Type | Usage | Exemple |
|------|-------|---------|
| `nouveau_service` | Lancement d'un service | "Nouveau: Service peinture décorative" |
| `mise_a_jour` | Amélioration de service | "Amélioration: Délais raccourcis de 30%" |
| `promotion` | Offre commerciale | "Promo: -20% sur l'ITE ce mois-ci" |
| `technologie` | Innovation technique | "Innovation: Nettoyage par cryogénie" |
| `certification` | Certification obtenue | "Certification ISO 9001 obtenue" |
| `realisation` | Chantier terminé | "Réalisation: Immeuble Haussmannien" |

### 💻 Utilisation

```typescript
import { ajouterMiseAJourService } from './utils/newsArticleGenerator';

// Exemple 1: Nouveau service
ajouterMiseAJourService({
  type: 'nouveau_service',
  service: 'peinture',
  titre: 'Service de peinture décorative premium',
  description: 'Nouvelle gamme de peintures décoratives haut de gamme',
  details: 'Textures béton, effet métallisé, peinture magnétique...',
  prix: { nouveau: 35, unite: '/m²' }
});

// Exemple 2: Promotion
ajouterMiseAJourService({
  type: 'promotion',
  service: 'isolation',
  titre: 'Isolation ITE -20%',
  description: 'Profitez de -20% sur l\'ITE ce mois-ci',
  prix: { ancien: 180, nouveau: 144, unite: '/m²' }
});

// Exemple 3: Nouvelle technologie
ajouterMiseAJourService({
  type: 'technologie',
  service: 'ravalement',
  titre: 'Nettoyage par cryogénie',
  description: 'Technologie écologique sans produits chimiques'
});

// L'article apparaît automatiquement sur la page News !
```

### 📊 Récupération des Articles

```typescript
import { 
  obtenirTousLesArticles,
  obtenirArticlesRecents,
  obtenirArticlesParCategorie 
} from './utils/newsArticleGenerator';

// Tous les articles
const tous = obtenirTousLesArticles();

// Articles des 30 derniers jours
const recents = obtenirArticlesRecents(30);

// Articles d'une catégorie
const isolation = obtenirArticlesParCategorie('isolation');
```

### 🎨 Personnalisation des Templates

Les templates sont dans `newsArticleGenerator.ts` :
- `genererContenuNouveauService()`
- `genererContenuPromotion()`
- `genererContenuTechnologie()`
- etc.

Modifiez-les pour adapter le style et le contenu !

---

## 🤖 3. Chatbot IA Intelligent

### 📋 Description
Assistant virtuel intelligent avec analyse sémantique des questions et réponses contextuelles personnalisées.

### ✨ Fonctionnalités
- 🧠 **Analyse sémantique** des questions
- 🎯 **Détection d'intention** automatique
- 💬 **Réponses contextuelles** personnalisées
- ⚡ **Temps réel** avec indicateur de frappe
- 📱 **Responsive** (mobile & desktop)
- 🔘 **Suggestions rapides** intelligentes
- 📞 **Actions directes** (appel, email)
- ⏰ **Disponible 24/7**

### 🎓 Base de Connaissances

Le chatbot comprend et répond sur :

| Catégorie | Mots-clés | Type de réponse |
|-----------|-----------|-----------------|
| **Tarifs** | prix, tarif, coût, budget | Grilles tarifaires par service |
| **Délais** | délai, durée, temps, quand | Planning détaillé |
| **Aides** | aide, prime, MaPrimeRénov' | Montants et conditions |
| **Services** | service, proposer, travaux | Liste complète des prestations |
| **Qualité** | garantie, certification, RGE | Certifications et garanties |
| **Zone** | où, zone, Paris, région | Zone d'intervention |
| **Technique** | comment, méthode, processus | Étapes de réalisation |

### 💬 Exemples de Questions Comprises

Le chatbot comprend le langage naturel :

- ❓ "Combien coûte un ravalement de façade ?"
  → Réponse avec tarifs 40-140€/m²

- ❓ "Quels sont vos délais ?"
  → Planning complet (devis 24h, travaux 2-6 semaines)

- ❓ "Je peux avoir MaPrimeRénov' ?"
  → Explication des aides jusqu'à 75%

- ❓ "C'est urgent !"
  → Procédure express 48h

- ❓ "Vous êtes certifiés RGE ?"
  → Liste des certifications

### 🔧 Personnalisation

Modifiez `/components/Chatbot.tsx` pour :

**Ajouter des connaissances :**
```typescript
const knowledgeBase = {
  // ... existing categories
  nouveauSujet: {
    keywords: ['mot1', 'mot2', 'mot3'],
    response: "Votre réponse personnalisée..."
  }
};
```

**Intégrer une vraie IA :**

**OpenAI GPT-4**
```typescript
const analyzeMessageWithAI = async (userMessage: string) => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'Tu es un assistant virtuel pour H-BAT Rénovation...'
        },
        {
          role: 'user',
          content: userMessage
        }
      ]
    })
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
};
```

**Anthropic Claude**
```typescript
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: {
    'x-api-key': process.env.ANTHROPIC_API_KEY,
    'anthropic-version': '2023-06-01',
    'content-type': 'application/json'
  },
  body: JSON.stringify({
    model: 'claude-3-opus-20240229',
    max_tokens: 1024,
    messages: [
      { role: 'user', content: userMessage }
    ]
  })
});
```

---

## 🚀 Démarrage Rapide

### 1. Tester les Systèmes

Ouvrez la console navigateur (F12) et tapez :

```javascript
// Voir la démonstration des emails
demonstrationEmailsAutomatiques();

// Voir la démonstration des articles
demonstrationArticlesAutomatiques();

// Voir la démonstration du chatbot
demonstrationChatbotIA();

// Guide complet
guideUtilisation();
```

### 2. Remplir un Devis

1. Allez sur la page **Estimation**
2. Remplissez les 4 étapes
3. Observez la console :
   - ✅ Devis enregistré
   - 📧 Email de confirmation envoyé
   - ⏰ Programmation activée

### 3. Ajouter un Article

```typescript
import { ajouterMiseAJourService } from './utils/newsArticleGenerator';

ajouterMiseAJourService({
  type: 'promotion',
  service: 'peinture',
  titre: 'Peinture écologique -15%',
  description: 'Offre spéciale ce mois',
  prix: { ancien: 20, nouveau: 17, unite: '/m²' }
});
```

4. Allez sur **Actualités** → Filtrez "Nos Services"
5. Voyez l'article généré !

### 4. Tester le Chatbot

1. Cliquez sur le bouton bleu 💬 en bas à droite
2. Posez des questions :
   - "Prix ravalement ?"
   - "Délais ?"
   - "MaPrimeRénov' ?"
3. Observez les réponses intelligentes

---

## 📊 Fichiers Concernés

```
/
├── components/
│   └── Chatbot.tsx                    # 🤖 Chatbot IA
├── pages/
│   ├── EstimationPage.tsx             # 📋 Formulaire avec emails auto
│   └── NewsPage.tsx                   # 📰 Page actualités
├── utils/
│   ├── emailAutoFollowup.ts           # 📧 Système emails
│   ├── newsArticleGenerator.ts        # 📰 Générateur articles
│   └── demoSystemes.ts                # 🎮 Démos et guide
└── SYSTEMES_AUTOMATIQUES.md           # 📖 Ce document
```

---

## 🔐 Variables d'Environnement

Pour la production, créez `.env.local` :

```bash
# Emails
SENDGRID_API_KEY=your_sendgrid_api_key
# ou
MAILGUN_API_KEY=your_mailgun_api_key
MAILGUN_DOMAIN=mg.yourdomain.com

# Base de données
DATABASE_URL=postgresql://user:password@host:5432/dbname
# ou
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key

# IA Chatbot (optionnel)
OPENAI_API_KEY=sk-...
# ou
ANTHROPIC_API_KEY=sk-ant-...
```

---

## 📞 Support

Pour toute question :

- 📧 **Email**: contact@hbatrenovation.com
- 📱 **Téléphone**: 01 77 99 72 86
- 💬 **Chat**: Utilisez le chatbot sur le site !

---

## 📝 Notes Importantes

### Sécurité
- ⚠️ **Ne jamais** stocker de données sensibles (PII) sans consentement
- ✅ Respecter le RGPD
- ✅ Chiffrer les données personnelles
- ✅ Prévoir un système de désinscription

### Performance
- 🚀 Les emails sont envoyés de manière asynchrone
- 📊 Les articles sont mis en cache
- ⚡ Le chatbot répond en temps réel

### Évolutivité
- 📈 Le système supporte des milliers de devis
- 🔄 Les articles sont illimités
- 💬 Le chatbot peut gérer plusieurs conversations

---

**Dernière mise à jour**: 6 novembre 2025
**Version**: 1.0.0
**Status**: ✅ Prêt pour production (après intégration services externes)
