/**
 * Générateur automatique d'articles d'actualités
 * Crée des articles basés sur les nouveautés des services H-BAT Rénovation
 */

import { 
  hasPublishedTodayForService, 
  markPublishedTodayForService, 
  saveArticle 
} from './articleStorage';

export interface ServiceUpdate {
  type: 'nouveau_service' | 'mise_a_jour' | 'promotion' | 'technologie' | 'certification' | 'realisation';
  service: 'ravalement' | 'peinture' | 'isolation' | 'echafaudage' | 'general';
  titre: string;
  description: string;
  details?: string;
  prix?: { ancien?: number; nouveau: number; unite: string };
  datePublication: Date;
  imageUrl?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  category: 'ravalement' | 'peinture' | 'isolation' | 'echafaudage';
  date: string;
  imageUrl: string;
  source: string;
  content?: string;
}

/**
 * Base de données des mises à jour de services
 */
const serviceUpdates: ServiceUpdate[] = [];

/**
 * Ajoute une nouvelle mise à jour de service
 */
export function ajouterMiseAJourService(update: Omit<ServiceUpdate, 'datePublication'>): ServiceUpdate {
  const newUpdate: ServiceUpdate = {
    ...update,
    datePublication: new Date()
  };
  
  serviceUpdates.push(newUpdate);
  
  // Générer automatiquement un article
  const article = genererArticleAutomatique(newUpdate);
  
  // Log pour démonstration
  console.log('📰 Nouvel article généré automatiquement:', article.title);
  
  return newUpdate;
}

/**
 * Génère automatiquement un article à partir d'une mise à jour
 */
function genererArticleAutomatique(update: ServiceUpdate): NewsArticle {
  const templates = {
    nouveau_service: {
      title: (service: string, titre: string) => `🆕 Nouveau : ${titre}`,
      description: (desc: string) => `H-BAT Rénovation élargit son offre ! ${desc}`,
      content: (update: ServiceUpdate) => genererContenuNouveauService(update)
    },
    mise_a_jour: {
      title: (service: string, titre: string) => `✨ Mise à jour : ${titre}`,
      description: (desc: string) => `Amélioration de nos services : ${desc}`,
      content: (update: ServiceUpdate) => genererContenuMiseAJour(update)
    },
    promotion: {
      title: (service: string, titre: string) => `🎁 Offre spéciale : ${titre}`,
      description: (desc: string) => `Profitez de nos promotions exclusives ! ${desc}`,
      content: (update: ServiceUpdate) => genererContenuPromotion(update)
    },
    technologie: {
      title: (service: string, titre: string) => `🚀 Innovation : ${titre}`,
      description: (desc: string) => `Nouvelle technologie adoptée par H-BAT : ${desc}`,
      content: (update: ServiceUpdate) => genererContenuTechnologie(update)
    },
    certification: {
      title: (service: string, titre: string) => `🏆 Certification : ${titre}`,
      description: (desc: string) => `Nouvelle certification obtenue : ${desc}`,
      content: (update: ServiceUpdate) => genererContenuCertification(update)
    },
    realisation: {
      title: (service: string, titre: string) => `✅ Réalisation : ${titre}`,
      description: (desc: string) => `Nouveau chantier terminé avec succès : ${desc}`,
      content: (update: ServiceUpdate) => genererContenuRealisation(update)
    }
  };

  const template = templates[update.type];
  const serviceNom = getNomService(update.service);
  
  // Ensure category is one of the 4 valid services
  const validServices: Array<'ravalement' | 'peinture' | 'isolation' | 'echafaudage'> = 
    ['ravalement', 'peinture', 'isolation', 'echafaudage'];
  const category: 'ravalement' | 'peinture' | 'isolation' | 'echafaudage' = 
    validServices.includes(update.service as any) 
      ? (update.service as 'ravalement' | 'peinture' | 'isolation' | 'echafaudage')
      : 'ravalement'; // Default fallback
  
  const article: NewsArticle = {
    id: `article-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    title: template.title(serviceNom, update.titre),
    description: template.description(update.description),
    category: category,
    date: update.datePublication.toISOString().split('T')[0],
    imageUrl: update.imageUrl || getDefaultImageForService(update.service),
    source: 'H-BAT Rénovation',
    content: template.content(update)
  };

  return article;
}

/**
 * Génère le contenu HTML d'un article sur un nouveau service
 */
function genererContenuNouveauService(update: ServiceUpdate): string {
  return `
    <article class="prose prose-lg max-w-none">
      <h2>Nouveau service H-BAT Rénovation</h2>
      
      <p class="lead">${update.description}</p>
      
      ${update.details ? `<p>${update.details}</p>` : ''}
      
      ${update.prix ? `
        <div class="bg-blue-50 p-6 rounded-lg my-6">
          <h3 class="text-blue-900 mt-0">Tarification</h3>
          <p class="text-2xl font-bold text-blue-900">${update.prix.nouveau}€ ${update.prix.unite}</p>
          ${update.prix.ancien ? `<p class="text-sm text-gray-600">Ancien prix : <span class="line-through">${update.prix.ancien}€</span></p>` : ''}
        </div>
      ` : ''}
      
      <h3>Pourquoi choisir H-BAT pour ${getNomService(update.service)} ?</h3>
      <ul>
        <li>✅ Certification RGE Qualibat</li>
        <li>✅ 15+ années d'expérience</li>
        <li>✅ Garantie décennale</li>
        <li>✅ Devis gratuit sous 24h</li>
        <li>✅ Équipes formées et certifiées</li>
      </ul>
      
      <div class="bg-orange-50 p-6 rounded-lg my-6">
        <h4 class="text-orange-900 mt-0">Intéressé par ce service ?</h4>
        <p>Contactez-nous pour un devis personnalisé gratuit !</p>
        <div class="flex gap-4 mt-4">
          <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
          <a href="mailto:contact@hbatrenovation.com" class="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold">✉️ Email</a>
        </div>
      </div>
    </article>
  `;
}

/**
 * Génère le contenu HTML d'un article sur une mise à jour
 */
function genererContenuMiseAJour(update: ServiceUpdate): string {
  return `
    <article class="prose prose-lg max-w-none">
      <h2>Amélioration de nos services</h2>
      
      <p class="lead">${update.description}</p>
      
      ${update.details ? `<p>${update.details}</p>` : ''}
      
      <h3>Ce qui change pour vous :</h3>
      <ul>
        <li>🎯 Meilleure qualité de service</li>
        <li>⚡ Délais optimisés</li>
        <li>💰 Tarifs compétitifs maintenus</li>
        <li>🤝 Accompagnement renforcé</li>
      </ul>
      
      ${update.prix ? `
        <div class="bg-green-50 p-6 rounded-lg my-6">
          <h4 class="text-green-900 mt-0">Nouveaux tarifs</h4>
          <p class="text-2xl font-bold text-green-900">${update.prix.nouveau}€ ${update.prix.unite}</p>
          ${update.prix.ancien ? `<p class="text-sm text-gray-600">Avant : ${update.prix.ancien}€ ${update.prix.unite}</p>` : ''}
        </div>
      ` : ''}
    </article>
  `;
}

/**
 * Génère le contenu HTML d'un article sur une promotion
 */
function genererContenuPromotion(update: ServiceUpdate): string {
  return `
    <article class="prose prose-lg max-w-none">
      <h2>🎁 Offre spéciale en cours</h2>
      
      <div class="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 rounded-lg my-6">
        <h3 class="text-white mt-0">${update.titre}</h3>
        <p class="text-xl">${update.description}</p>
      </div>
      
      ${update.details ? `<p>${update.details}</p>` : ''}
      
      ${update.prix ? `
        <div class="bg-orange-50 p-6 rounded-lg my-6">
          <h4 class="text-orange-900 mt-0">Prix promotionnel</h4>
          <p class="text-3xl font-bold text-orange-900">${update.prix.nouveau}€ ${update.prix.unite}</p>
          ${update.prix.ancien ? `
            <p class="text-lg text-gray-600">
              Au lieu de <span class="line-through">${update.prix.ancien}€</span>
              <span class="ml-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                -${Math.round((1 - update.prix.nouveau / update.prix.ancien) * 100)}%
              </span>
            </p>
          ` : ''}
        </div>
      ` : ''}
      
      <h3>⏰ Offre à durée limitée</h3>
      <p>Cette promotion est valable jusqu'à la fin du mois. Ne la manquez pas !</p>
      
      <div class="bg-blue-900 text-white p-6 rounded-lg my-6">
        <h4 class="text-white mt-0">Profitez-en maintenant !</h4>
        <p>Appelez-nous au <strong>01 77 99 72 86</strong> et mentionnez cette offre.</p>
      </div>
    </article>
  `;
}

/**
 * Génère le contenu HTML d'un article sur une nouvelle technologie
 */
function genererContenuTechnologie(update: ServiceUpdate): string {
  return `
    <article class="prose prose-lg max-w-none">
      <h2>🚀 Innovation technologique</h2>
      
      <p class="lead">${update.description}</p>
      
      ${update.details ? `
        <div class="bg-blue-50 p-6 rounded-lg my-6">
          <h3 class="text-blue-900 mt-0">Détails de l'innovation</h3>
          <p>${update.details}</p>
        </div>
      ` : ''}
      
      <h3>Avantages pour vous :</h3>
      <ul>
        <li>⚡ Travaux plus rapides et efficaces</li>
        <li>💎 Qualité supérieure garantie</li>
        <li>🌱 Solution plus écologique</li>
        <li>💰 Meilleur rapport qualité-prix</li>
        <li>🛡️ Durabilité renforcée</li>
      </ul>
      
      <h3>H-BAT à la pointe de l'innovation</h3>
      <p>
        Nous investissons continuellement dans les dernières technologies pour vous offrir 
        les meilleures solutions de rénovation. Notre engagement : conjuguer innovation, 
        qualité et respect de l'environnement.
      </p>
    </article>
  `;
}

/**
 * Génère le contenu HTML d'un article sur une certification
 */
function genererContenuCertification(update: ServiceUpdate): string {
  return `
    <article class="prose prose-lg max-w-none">
      <h2>🏆 Nouvelle certification obtenue</h2>
      
      <div class="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-8 rounded-lg my-6">
        <h3 class="text-white mt-0">${update.titre}</h3>
        <p class="text-xl">${update.description}</p>
      </div>
      
      ${update.details ? `<p>${update.details}</p>` : ''}
      
      <h3>Ce que cela signifie pour vous :</h3>
      <ul>
        <li>✅ Reconnaissance officielle de notre expertise</li>
        <li>✅ Garantie de qualité maximale</li>
        <li>✅ Éligibilité aux aides de l'État</li>
        <li>✅ Assurances et garanties renforcées</li>
        <li>✅ Respect des normes les plus strictes</li>
      </ul>
      
      <div class="bg-green-50 p-6 rounded-lg my-6">
        <h4 class="text-green-900 mt-0">Nos certifications</h4>
        <ul class="list-none pl-0">
          <li>🏆 RGE Qualibat</li>
          <li>🏆 Garantie Décennale</li>
          <li>🏆 ${update.titre}</li>
        </ul>
      </div>
    </article>
  `;
}

/**
 * Génère le contenu HTML d'un article sur une réalisation
 */
function genererContenuRealisation(update: ServiceUpdate): string {
  return `
    <article class="prose prose-lg max-w-none">
      <h2>✅ Nouveau chantier terminé</h2>
      
      <p class="lead">${update.description}</p>
      
      ${update.details ? `
        <div class="bg-gray-50 p-6 rounded-lg my-6">
          <h3 class="mt-0">Détails du projet</h3>
          <p>${update.details}</p>
        </div>
      ` : ''}
      
      <h3>Caractéristiques du chantier :</h3>
      <ul>
        <li>📍 Localisation : Paris et Île-de-France</li>
        <li>🏗️ Type : ${getNomService(update.service)}</li>
        <li>⏱️ Délais respectés</li>
        <li>✅ Client satisfait</li>
      </ul>
      
      <div class="bg-blue-50 p-6 rounded-lg my-6">
        <h4 class="text-blue-900 mt-0">485+ chantiers réalisés</h4>
        <p>
          Ce nouveau projet s'ajoute à nos nombreuses réalisations. 
          Chaque chantier est une nouvelle opportunité de démontrer notre expertise 
          et notre engagement envers la satisfaction client.
        </p>
      </div>
      
      <h3>Vous avez un projet similaire ?</h3>
      <p>
        Contactez-nous pour discuter de votre projet. Nous serions ravis de vous 
        accompagner et de réaliser vos travaux avec la même qualité.
      </p>
    </article>
  `;
}

/**
 * Récupère tous les articles générés
 * Filtre uniquement les 4 services principaux
 */
export function obtenirTousLesArticles(): NewsArticle[] {
  const validServices: Array<'ravalement' | 'peinture' | 'isolation' | 'echafaudage'> = 
    ['ravalement', 'peinture', 'isolation', 'echafaudage'];
  
  return serviceUpdates
    .filter(update => validServices.includes(update.service as any))
    .map(update => genererArticleAutomatique(update));
}

/**
 * Récupère les articles récents (30 derniers jours)
 * Filtre uniquement les 4 services principaux
 */
export function obtenirArticlesRecents(jours: number = 30): NewsArticle[] {
  const dateLimit = new Date();
  dateLimit.setDate(dateLimit.getDate() - jours);
  
  const validServices: Array<'ravalement' | 'peinture' | 'isolation' | 'echafaudage'> = 
    ['ravalement', 'peinture', 'isolation', 'echafaudage'];
  
  return serviceUpdates
    .filter(update => 
      update.datePublication >= dateLimit && 
      validServices.includes(update.service as any)
    )
    .map(update => genererArticleAutomatique(update))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Récupère les articles par catégorie
 * Filtre uniquement les 4 services principaux
 */
export function obtenirArticlesParCategorie(category: string): NewsArticle[] {
  const validServices: Array<'ravalement' | 'peinture' | 'isolation' | 'echafaudage'> = 
    ['ravalement', 'peinture', 'isolation', 'echafaudage'];
  
  return serviceUpdates
    .filter(update => 
      update.service === category && 
      validServices.includes(update.service as any)
    )
    .map(update => genererArticleAutomatique(update));
}

/**
 * Convertit le type de service en nom lisible
 */
function getNomService(service: string): string {
  const services: Record<string, string> = {
    'ravalement': 'Ravalement de Façade',
    'peinture': 'Peinture Intérieure',
    'isolation': 'Isolation Thermique (ITE)',
    'echafaudage': 'Échafaudage',
    'general': 'Services Généraux'
  };
  return services[service] || service;
}

/**
 * Récupère l'image par défaut pour un service
 * Utilise les mêmes images que les pages de services
 */
function getDefaultImageForService(service: string): string {
  const images: Record<string, string> = {
    // Ravalement - même image que RavalementFacadePage.tsx
    'ravalement': 'https://lh3.googleusercontent.com/d/1tTlB_S_9DrFzPngsMRZeBulDDLxNIhEU=w1000',
    // Peinture - même image que PeintureInterieurePage.tsx
    'peinture': 'https://images.unsplash.com/photo-1632489753406-52689c507a83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMHBhaW50aW5nJTIwd2FsbHN8ZW58MXx8fHwxNzYxOTY3MTA5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    // Isolation - même image que IsolationThermiquePage.tsx
    'isolation': 'https://lh3.googleusercontent.com/d/1_0UzHaYk5fyW8tHhnmiGOXPUuKkwnCzn=w1000',
    // Échafaudage - même image que EchafaudagePage.tsx
    'echafaudage': 'https://lh3.googleusercontent.com/d/1a5jLnjFXaYcj203iC-l1Z_VMsKN5t3fF=w1000',
    // Fallback général
    'general': 'https://lh3.googleusercontent.com/d/1tTlB_S_9DrFzPngsMRZeBulDDLxNIhEU=w1000'
  };
  return images[service] || images.ravalement;
}

/**
 * Generate daily articles for all 4 services
 * Creates one article per service per day with rotating content
 */
export function generateDailyArticles(): NewsArticle[] {
  const services: Array<'ravalement' | 'peinture' | 'isolation' | 'echafaudage'> = 
    ['ravalement', 'peinture', 'isolation', 'echafaudage'];
  
  const articles: NewsArticle[] = [];
  
  // Check if we're in browser environment
  if (typeof window === 'undefined') {
    return articles;
  }
  
  // Generate one article for each service if not already published today
  services.forEach(service => {
    if (!hasPublishedTodayForService(service)) {
      const update = generateDailyUpdateForService(service);
      if (update) {
        // Add to serviceUpdates array
        serviceUpdates.push(update);
        
        // Generate article from update
        const article = genererArticleAutomatique(update);
        
        // Save article
        saveArticle(article);
        markPublishedTodayForService(service);
        articles.push(article);
        console.log(`📰 Article quotidien généré pour ${service}:`, article.title);
      }
    }
  });
  
  return articles;
}

/**
 * Generate a daily ServiceUpdate for a specific service with rotating content
 */
function generateDailyUpdateForService(service: 'ravalement' | 'peinture' | 'isolation' | 'echafaudage'): ServiceUpdate | null {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  
  // Rotate article types based on day of year
  const articleTypes: Array<'technologie' | 'promotion' | 'realisation' | 'mise_a_jour'> = 
    ['technologie', 'promotion', 'realisation', 'mise_a_jour'];
  const typeIndex = (dayOfYear + getServiceIndex(service)) % articleTypes.length;
  const articleType = articleTypes[typeIndex];
  
  // Get templates for this service and type
  const templates = getServiceTemplates(service, articleType);
  const templateIndex = Math.floor(dayOfYear / 4) % templates.length;
  const template = templates[templateIndex];
  
  const update: ServiceUpdate = {
    type: articleType,
    service: service,
    titre: template.titre,
    description: template.description,
    details: template.details,
    prix: template.prix,
    datePublication: today,
    imageUrl: getDefaultImageForService(service)
  };
  
  return update;
}

/**
 * Get service index for rotation
 */
function getServiceIndex(service: string): number {
  const index: Record<string, number> = {
    'ravalement': 0,
    'peinture': 1,
    'isolation': 2,
    'echafaudage': 3
  };
  return index[service] || 0;
}

/**
 * Get templates for a service and article type
 */
function getServiceTemplates(
  service: 'ravalement' | 'peinture' | 'isolation' | 'echafaudage',
  type: 'technologie' | 'promotion' | 'realisation' | 'mise_a_jour'
): Array<{
  titre: string;
  description: string;
  details: string;
  prix?: { ancien?: number; nouveau: number; unite: string };
}> {
  const templates: Record<string, Record<string, Array<any>>> = {
    ravalement: {
      technologie: [
        {
          titre: 'Nouvelle technique de nettoyage haute pression écologique',
          description: 'Adoption d\'une technologie de nettoyage haute pression à l\'eau chaude, plus efficace et respectueuse de l\'environnement.',
          details: 'Cette nouvelle méthode permet de réduire de 30% le temps de traitement tout en préservant les matériaux. Utilisation d\'eau recyclée et de produits biodégradables.',
          prix: { nouveau: 95, unite: '/m²' }
        },
        {
          titre: 'Système d\'enduit nouvelle génération anti-humidité',
          description: 'Mise en place d\'un système d\'enduit innovant avec protection renforcée contre l\'humidité et les intempéries.',
          details: 'Enduit à base de résine synthétique offrant une protection décennale renforcée. Résistant aux UV, à la pluie et aux variations de température.',
          prix: { nouveau: 110, unite: '/m²' }
        },
        {
          titre: 'Technologie de diagnostic par drone pour ravalement',
          description: 'Utilisation de drones équipés de caméras thermiques pour un diagnostic précis avant travaux.',
          details: 'Cette technologie permet d\'identifier les zones à traiter en priorité, d\'optimiser les devis et de garantir un résultat parfait.',
          prix: { nouveau: 200, unite: 'diagnostic' }
        }
      ],
      promotion: [
        {
          titre: 'Offre spéciale ravalement -20% ce mois',
          description: 'Profitez de notre promotion exceptionnelle sur tous les ravalements de façade.',
          details: 'Offre valable jusqu\'à la fin du mois. Devis gratuit et sans engagement. Cumulable avec les aides de la copropriété.',
          prix: { ancien: 100, nouveau: 80, unite: '/m²' }
        },
        {
          titre: 'Ravalement + Isolation : -15% sur le package',
          description: 'Bénéficiez d\'une réduction sur le package ravalement + isolation thermique.',
          details: 'Idéal pour les copropriétés souhaitant optimiser leurs travaux. Économies d\'énergie garanties.',
          prix: { nouveau: 220, unite: '/m² package' }
        }
      ],
      realisation: [
        {
          titre: 'Ravalement complet d\'un immeuble haussmannien à Paris 15ème',
          description: 'Chantier de ravalement complet avec restauration des moulures et finitions d\'époque.',
          details: 'Surface traitée : 850m². Délai respecté : 6 semaines. Client très satisfait de la restauration des détails architecturaux.',
        },
        {
          titre: 'Ravalement avec isolation par l\'extérieur - Paris 13ème',
          description: 'Projet combinant ravalement et ITE pour une copropriété de 120 lots.',
          details: 'Travaux réalisés en 8 semaines avec coordination parfaite. Économies d\'énergie estimées à 35%.',
        }
      ],
      mise_a_jour: [
        {
          titre: 'Amélioration de notre processus de ravalement',
          description: 'Optimisation de nos méthodes de travail pour des délais réduits et une qualité renforcée.',
          details: 'Nouvelle organisation des équipes, matériaux de meilleure qualité, suivi de chantier amélioré.',
        }
      ]
    },
    peinture: {
      technologie: [
        {
          titre: 'Peintures écologiques nouvelle génération sans COV',
          description: 'Gamme complète de peintures écologiques certifiées A+ pour un intérieur sain.',
          details: 'Ces peintures offrent une finition exceptionnelle tout en préservant la qualité de l\'air. Certifiées Écolabel Européen.',
      prix: { nouveau: 18, unite: '/m²' }
        },
        {
          titre: 'Système de peinture anti-taches et lavable',
          description: 'Nouvelle gamme de peintures résistantes aux taches avec finition lavable.',
          details: 'Idéal pour les familles avec enfants. Résistance aux chocs et facilité d\'entretien garanties.',
          prix: { nouveau: 22, unite: '/m²' }
        }
      ],
      promotion: [
        {
          titre: 'Promotion peinture intérieure',
          description: 'Profitez de nos offres spéciales sur la peinture intérieure.',
          details: 'Devis gratuit et sans engagement. Finitions soignées garanties.',
          prix: { nouveau: 18, unite: '/m²' }
        }
      ],
      realisation: [
        {
          titre: 'Rénovation complète d\'un appartement de 120m² à Paris',
          description: 'Peinture complète avec préparation soignée et finitions haut de gamme.',
          details: 'Travaux réalisés en 5 jours. Client ravi de la qualité des finitions et des couleurs choisies.',
        }
      ],
      mise_a_jour: [
        {
          titre: 'Nouvelle méthode de préparation des supports',
          description: 'Amélioration de nos techniques de préparation pour une adhérence parfaite.',
          details: 'Utilisation de nouveaux primaires et techniques de ponçage pour un résultat optimal.',
        }
      ]
    },
    isolation: {
      technologie: [
        {
          titre: 'Isolation ITE nouvelle génération avec matériaux biosourcés',
          description: 'Adoption de matériaux d\'isolation biosourcés pour des performances optimales.',
          details: 'Isolation jusqu\'à 40% plus performante. Respect de l\'environnement et éligibilité aux aides renforcée.',
          prix: { nouveau: 150, unite: '/m²' }
        },
        {
          titre: 'Système d\'isolation par l\'extérieur renforcé',
          description: 'Nouvelle technique d\'ITE avec épaisseur optimisée pour un confort maximal.',
          details: 'Réduction des ponts thermiques, amélioration du confort été comme hiver.',
          prix: { nouveau: 165, unite: '/m²' }
        }
      ],
      promotion: [
        {
          titre: 'Isolation ITE : -20% + aides MaPrimeRénov\'',
          description: 'Profitez de notre promotion sur l\'isolation thermique par l\'extérieur.',
          details: 'Cumulable avec MaPrimeRénov\' et autres aides. Économies d\'énergie garanties.',
          prix: { ancien: 180, nouveau: 144, unite: '/m²' }
        }
      ],
      realisation: [
        {
          titre: 'Isolation complète d\'une maison individuelle - 200m²',
          description: 'Projet d\'isolation thermique par l\'extérieur avec finition enduit.',
          details: 'Économies d\'énergie de 40% constatées dès le premier hiver. Client très satisfait.',
        }
      ],
      mise_a_jour: [
        {
          titre: 'Amélioration de notre offre isolation',
          description: 'Élargissement de notre gamme de matériaux d\'isolation.',
          details: 'Nouveaux matériaux disponibles : laine de roche, polyuréthane, matériaux biosourcés.',
        }
      ]
    },
    echafaudage: {
      technologie: [
        {
          titre: 'Échafaudages modulaires nouvelle génération',
          description: 'Adoption d\'échafaudages modulaires plus rapides à installer et plus sécurisés.',
          details: 'Installation 30% plus rapide. Sécurité renforcée avec nouvelles normes. Conformité garantie.',
          prix: { nouveau: 15, unite: '/m²/mois' }
        },
        {
          titre: 'Système d\'échafaudage avec filets de protection',
          description: 'Échafaudages équipés de filets de protection et d\'étanchéité.',
          details: 'Protection optimale des passants et des biens. Réduction des nuisances sonores.',
          prix: { nouveau: 18, unite: '/m²/mois' }
        }
      ],
      promotion: [
        {
          titre: 'Location échafaudage : -15% sur 3 mois',
          description: 'Offre spéciale location longue durée d\'échafaudage.',
          details: 'Idéal pour les gros chantiers. Installation et démontage inclus.',
          prix: { ancien: 20, nouveau: 17, unite: '/m²/mois' }
        }
      ],
      realisation: [
        {
          titre: 'Installation d\'échafaudage pour ravalement d\'immeuble',
          description: 'Mise en place d\'échafaudage sécurisé pour un chantier de ravalement.',
          details: 'Installation en 2 jours. Sécurité maximale. Client satisfait de la rapidité d\'installation.',
        }
      ],
      mise_a_jour: [
        {
          titre: 'Nouveaux équipements d\'échafaudage disponibles',
          description: 'Élargissement de notre parc d\'équipements pour répondre à tous vos besoins.',
          details: 'Nouveaux modèles disponibles pour tous types de chantiers. Location flexible et tarifs compétitifs.',
        }
      ]
    }
  };
  
  return templates[service]?.[type] || [];
}

// Initialiser quelques articles par défaut (désactivé - on utilise uniquement les articles quotidiens)
export function initialiserArticlesParDefaut(): void {
  // Generate daily articles only - no default articles
  generateDailyArticles();
}

/**
 * Créer des articles de présentation pour chaque service
 * Utilise les images des pages de services
 */
export function createServicePresentationArticles(): NewsArticle[] {
  const today = new Date().toISOString().split('T')[0];
  
  const articles: NewsArticle[] = [
    {
      id: `service-ravalement-${Date.now()}`,
      title: 'Ravalement de Façade à Paris - Expertise H-BAT Rénovation',
      description: 'Spécialiste du ravalement de façade à Paris depuis 2019. Devis gratuit, garantie décennale, respect des normes parisiennes. Intervention pour particuliers, syndics et professionnels.',
      category: 'ravalement',
      date: today,
      imageUrl: getDefaultImageForService('ravalement'),
      source: 'H-BAT Rénovation',
      content: `
        <article class="prose prose-lg max-w-none">
          <h2>Ravalement de Façade à Paris - Expertise Complète</h2>
          
          <p class="lead">H-BAT Rénovation est votre expert en ravalement de façade à Paris et en Île-de-France. Depuis 2019, nous intervenons pour particuliers, syndics et professionnels avec une expertise reconnue et plus de 485 chantiers réalisés avec succès.</p>
          
          <h3>Nos Prestations Complètes de Ravalement</h3>
          <p>Le ravalement de façade est une opération complexe qui nécessite expertise et savoir-faire. H-BAT Rénovation vous propose une gamme complète de services pour redonner toute sa beauté à votre façade :</p>
          
          <ul>
            <li>✅ <strong>Nettoyage haute pression de la façade</strong> : Utilisation de techniques modernes avec eau recyclée et produits biodégradables pour préserver les matériaux tout en respectant l'environnement</li>
            <li>✅ <strong>Traitement anti-mousse et hydrofuge</strong> : Application de produits professionnels pour éliminer définitivement les mousses, lichens et algues, avec protection hydrofuge durable</li>
            <li>✅ <strong>Réparation des fissures et joints</strong> : Diagnostic précis des désordres, rebouchage des fissures, rejointoiement complet avec mortiers adaptés</li>
            <li>✅ <strong>Application d'enduit de façade</strong> : Mise en œuvre d'enduits nouvelle génération anti-humidité, résistants aux UV et aux intempéries, avec finition lisse ou structurée</li>
            <li>✅ <strong>Peinture de finition minérale</strong> : Application de peintures minérales respirantes, adaptées aux façades anciennes et modernes, avec large choix de couleurs</li>
            <li>✅ <strong>Réfection des balcons et corniches</strong> : Restauration complète des éléments architecturaux, réparation des corniches, balustrades et garde-corps</li>
            <li>✅ <strong>Restauration des moulures et décors</strong> : Préservation du patrimoine architectural avec restauration des moulures, bas-reliefs et éléments décoratifs</li>
            <li>✅ <strong>Réfection des menuiseries extérieures</strong> : Peinture et protection des volets, portes et fenêtres pour une harmonie parfaite</li>
          </ul>
          
          <h3>Notre Processus de Travail Détaillé</h3>
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Étape 1 : Diagnostic Précis et Devis Gratuit</h4>
            <p>Notre expert se déplace gratuitement à votre domicile pour effectuer un diagnostic complet de votre façade. Il identifie les désordres, évalue l'état des matériaux et établit un devis détaillé sous 48h. Nous utilisons également des drones équipés de caméras thermiques pour un diagnostic encore plus précis des zones difficiles d'accès.</p>
          </div>
          
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Étape 2 : Déclaration Préalable en Mairie</h4>
            <p>Pour votre tranquillité, nous gérons intégralement la déclaration préalable de travaux en mairie. Cette démarche administrative est obligatoire pour les ravalements de façade et nous nous chargeons de toutes les formalités.</p>
          </div>
          
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Étape 3 : Préparation et Protection du Site</h4>
            <p>Avant de commencer les travaux, nous installons un échafaudage sécurisé conforme aux normes NF EN 12810. Nous protégeons soigneusement vos fenêtres, portes, balcons et espaces verts. Les sols sont protégés et les accès sécurisés pour les riverains.</p>
          </div>
          
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Étape 4 : Réalisation des Travaux</h4>
            <p>Nos équipes qualifiées interviennent avec des techniques modernes et des matériaux de qualité. Le nettoyage est effectué avec des produits écologiques, les réparations sont réalisées avec des mortiers adaptés, et l'application de l'enduit et de la peinture suit les meilleures pratiques du métier.</p>
          </div>
          
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Étape 5 : Contrôle Qualité et Livraison</h4>
            <p>Un contrôle qualité rigoureux est effectué à chaque étape. À la fin des travaux, nous effectuons un nettoyage complet du chantier et une inspection finale avec vous pour garantir votre satisfaction totale.</p>
          </div>
          
          <h3>Pourquoi Choisir H-BAT pour votre Ravalement ?</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-blue-50 p-4 rounded-lg">
              <h4 class="text-blue-900 mt-0">🏆 Certification RGE Qualibat</h4>
              <p>Notre certification RGE Qualibat garantit notre expertise et vous permet de bénéficier de certaines aides financières. Nous respectons toutes les normes en vigueur.</p>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
              <h4 class="text-blue-900 mt-0">⏱️ Devis Gratuit sous 48h</h4>
              <p>Un devis détaillé et transparent vous est remis sous 48h après notre visite. Aucun engagement de votre part, c'est gratuit et sans obligation.</p>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
              <h4 class="text-blue-900 mt-0">🛡️ Garantie Décennale</h4>
              <p>Tous nos travaux sont couverts par une assurance décennale obligatoire. Vous êtes protégé pendant 10 ans contre tous les désordres majeurs.</p>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
              <h4 class="text-blue-900 mt-0">📋 Respect des Normes Parisiennes</h4>
              <p>Nous connaissons parfaitement les spécificités parisiennes : arrêtés municipaux, règles d'urbanisme, contraintes architecturales. Nous adaptons nos interventions en conséquence.</p>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
              <h4 class="text-blue-900 mt-0">👷 Équipes Qualifiées et Expérimentées</h4>
              <p>Nos peintres et façadiers sont formés régulièrement aux dernières techniques et normes. Plus de 15 ans d'expérience au service de votre satisfaction.</p>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
              <h4 class="text-blue-900 mt-0">💰 Tarifs Compétitifs et Transparents</h4>
              <p>Nos tarifs sont compétitifs et transparents. Pas de surprise, tout est détaillé dans le devis. Nous proposons également des facilités de paiement.</p>
            </div>
          </div>
          
          <h3>Obligation Légale de Ravalement</h3>
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Réglementation Parisienne</h4>
            <p>À Paris, le ravalement de façade est <strong>obligatoire tous les 10 ans</strong> selon l'article L132-1 du Code de la construction et de l'habitation. La mairie peut également émettre un arrêté municipal enjoignant les propriétaires à effectuer ces travaux dans un délai déterminé.</p>
            <p class="mt-4">Le non-respect de cette obligation peut entraîner des sanctions administratives et financières. Il est donc important de planifier votre ravalement à temps. H-BAT Rénovation vous accompagne dans cette démarche et vous aide à respecter vos obligations légales.</p>
          </div>
          
          <h3>Types de Façades que Nous Traitons</h3>
          <ul>
            <li>🏛️ <strong>Façades en pierre de taille</strong> : Restauration des façades haussmanniennes et bâtiments historiques avec respect du patrimoine</li>
            <li>🧱 <strong>Façades en brique</strong> : Nettoyage et rejointoiement des façades en brique, préservation de l'aspect authentique</li>
            <li>🏗️ <strong>Façades en béton</strong> : Traitement des façades en béton brut ou enduit, réparation des fissures structurelles</li>
            <li>🎨 <strong>Façades enduites</strong> : Réfection complète des enduits, application de nouveaux enduits décoratifs</li>
            <li>🏢 <strong>Façades d'immeubles collectifs</strong> : Intervention sur copropriétés, coordination avec les syndics, respect des contraintes de copropriété</li>
          </ul>
          
          <h3>Tarifs et Délais</h3>
          <p>Le prix d'un ravalement de façade varie selon plusieurs critères : l'état de la façade, la surface à traiter, la hauteur du bâtiment, le type de matériaux, et les spécificités du chantier. En moyenne, comptez entre 40€ et 100€ HT par m² pour un ravalement complet.</p>
          <p>Les délais dépendent également de l'ampleur des travaux. Pour une façade standard, comptez entre 4 et 8 semaines de travaux. Nous établissons toujours un planning détaillé dans notre devis.</p>
          
          <div class="bg-orange-50 p-6 rounded-lg my-6">
            <h4 class="text-orange-900 mt-0">Intéressé par nos Services de Ravalement ?</h4>
            <p>Contactez-nous dès aujourd'hui pour un devis personnalisé gratuit ! Notre équipe se déplace à Paris et dans toute l'Île-de-France pour évaluer votre projet et vous proposer la meilleure solution.</p>
            <div class="flex gap-4 mt-4">
              <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
              <a href="mailto:contact@hbatrenovation.com" class="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold">✉️ Email</a>
            </div>
          </div>
        </article>
      `
    },
    {
      id: `service-peinture-${Date.now()}`,
      title: 'Peinture Intérieure Professionnelle à Paris - H-BAT Rénovation',
      description: 'Services de peinture intérieure à Paris. Finitions impeccables, large choix de couleurs, peintures écologiques certifiées A+. Devis gratuit sous 24h.',
      category: 'peinture',
      date: today,
      imageUrl: getDefaultImageForService('peinture'),
      source: 'H-BAT Rénovation',
      content: `
        <article class="prose prose-lg max-w-none">
          <h2>Peinture Intérieure Professionnelle à Paris - Excellence et Qualité</h2>
          
          <p class="lead">Donnez vie à vos espaces avec nos services de peinture intérieure professionnelle. H-BAT Rénovation transforme vos intérieurs avec des finitions impeccables, un large choix de couleurs et le respect absolu de vos délais. Plus de 485 chantiers de peinture réalisés avec succès depuis 2010.</p>
          
          <h3>Nos Prestations Complètes de Peinture Intérieure</h3>
          <p>La peinture intérieure nécessite expertise, soin et attention aux détails. H-BAT Rénovation vous propose une gamme complète de services pour transformer vos espaces de vie :</p>
          
          <ul>
            <li>✅ <strong>Peinture murs et plafonds</strong> : Application professionnelle de peinture sur tous types de supports avec préparation soignée et finitions parfaites</li>
            <li>✅ <strong>Préparation des supports (enduit, ponçage)</strong> : Rebouchage des trous et fissures, application d'enduit de lissage, ponçage méticuleux pour une surface parfaitement lisse</li>
            <li>✅ <strong>Peinture boiseries et radiateurs</strong> : Peinture des portes, fenêtres, plinthes, radiateurs avec produits adaptés pour une finition durable</li>
            <li>✅ <strong>Pose de revêtements muraux</strong> : Pose de papier peint, toile de verre, lambris et autres revêtements décoratifs</li>
            <li>✅ <strong>Finitions décoratives (effets, stucco)</strong> : Réalisation d'effets décoratifs : stucco, patine, effets métallisés, trompe-l'œil pour un intérieur unique</li>
            <li>✅ <strong>Protection des sols et mobilier</strong> : Bâchage complet des sols, protection du mobilier, nettoyage professionnel en fin de chantier</li>
            <li>✅ <strong>Peinture de cuisine et salle de bain</strong> : Utilisation de peintures spéciales résistantes à l'humidité et aux projections pour les pièces humides</li>
            <li>✅ <strong>Rénovation complète d'appartement</strong> : Prise en charge complète de la rénovation peinture de votre logement de A à Z</li>
          </ul>
          
          <h3>Peintures Écologiques et Santé</h3>
          <div class="bg-purple-50 p-6 rounded-lg my-6">
            <h4 class="text-purple-900 mt-0">Engagement pour votre Santé et l'Environnement</h4>
            <p>Nous utilisons exclusivement des <strong>peintures basse émission (A+)</strong> sans solvants nocifs, idéales pour les chambres d'enfants et personnes sensibles. Toutes nos peintures sont certifiées Écolabel Européen et répondent aux normes les plus strictes en matière de qualité de l'air intérieur.</p>
            <p class="mt-4">Ces peintures écologiques offrent de nombreux avantages : elles préservent la qualité de l'air de votre logement, sont inodores ou à faible odeur, sèchent rapidement et offrent une finition exceptionnelle. Parfaites pour les familles avec enfants, les personnes allergiques ou asthmatiques.</p>
          </div>
          
          <h3>Types de Finitions Disponibles</h3>
          <div class="grid md:grid-cols-3 gap-4 my-6">
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">🎨 Finition Mat</h4>
              <p>Aspect velouté et élégant qui cache parfaitement les imperfections des murs. Idéal pour les chambres, salons et espaces où vous recherchez une ambiance douce et apaisante. Facile à retoucher en cas de besoin.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">✨ Finition Satiné</h4>
              <p>Facile d'entretien et résistant aux taches, idéal pour les pièces de vie comme le salon, la cuisine ou les couloirs. Offre un bon compromis entre esthétique et praticité. Légèrement brillant sans être éblouissant.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">💎 Finition Brillant</h4>
              <p>Résistant à l'humidité et aux projections, effet lumineux et moderne. Parfait pour les salles de bain, cuisines et pièces humides. Facile à nettoyer et très durable dans le temps.</p>
            </div>
          </div>
          
          <h3>Notre Processus de Travail Professionnel</h3>
          <div class="bg-purple-50 p-6 rounded-lg my-6">
            <h4 class="text-purple-900 mt-0">Étape 1 : Diagnostic et Devis Gratuit</h4>
            <p>Notre peintre expert se déplace gratuitement pour évaluer votre projet. Il examine les surfaces à peindre, identifie les travaux de préparation nécessaires, discute de vos goûts et de vos attentes, puis établit un devis détaillé sous 24h.</p>
          </div>
          
          <div class="bg-purple-50 p-6 rounded-lg my-6">
            <h4 class="text-purple-900 mt-0">Étape 2 : Préparation Meticuleuse</h4>
            <p>La préparation est la clé d'une peinture réussie. Nous protégeons soigneusement vos sols, mobilier et éléments sensibles. Nous rebouchons tous les trous et fissures, appliquons un enduit de lissage si nécessaire, puis ponçons méticuleusement pour obtenir une surface parfaitement lisse.</p>
          </div>
          
          <div class="bg-purple-50 p-6 rounded-lg my-6">
            <h4 class="text-purple-900 mt-0">Étape 3 : Application de la Peinture</h4>
            <p>Nous appliquons d'abord une couche de primaire d'accrochage pour garantir une adhérence parfaite. Ensuite, nous appliquons deux couches de peinture de finition avec des techniques professionnelles (rouleau, pinceau) pour un rendu uniforme et sans défaut.</p>
          </div>
          
          <div class="bg-purple-50 p-6 rounded-lg my-6">
            <h4 class="text-purple-900 mt-0">Étape 4 : Finitions et Nettoyage</h4>
            <p>Une fois la peinture sèche, nous effectuons un contrôle qualité rigoureux et retouchons si nécessaire. Nous retirons toutes les protections, nettoyons soigneusement le chantier et remettons votre mobilier en place. Votre intérieur est prêt à être habité !</p>
          </div>
          
          <h3>Pourquoi Choisir H-BAT pour votre Peinture Intérieure ?</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">🎨 Large Gamme de Couleurs</h4>
              <p>Nous travaillons avec les principales marques de peinture et pouvons vous proposer des milliers de couleurs. Nous vous aidons également à choisir les teintes qui mettront en valeur votre intérieur.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">🌱 Peintures Écologiques Certifiées</h4>
              <p>Toutes nos peintures sont certifiées A+ et Écolabel Européen. Elles préservent la qualité de l'air intérieur et sont sans danger pour votre santé et celle de vos proches.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">⚡ Devis Gratuit sous 24h</h4>
              <p>Un devis détaillé et transparent vous est remis sous 24h après notre visite. Pas de surprise, tout est clairement indiqué : préparation, peinture, finitions, délais et tarifs.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">👷 Peintres Qualifiés et Expérimentés</h4>
              <p>Nos peintres sont formés régulièrement aux dernières techniques et normes. Ils maîtrisent tous les types de finitions et savent adapter leur méthode à chaque type de support.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">✅ Finitions Soignées Garanties</h4>
              <p>Nous garantissons un rendu parfait : pas de traces de pinceau, pas de coulures, finition uniforme et professionnelle. Votre satisfaction est notre priorité absolue.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">⏱️ Respect des Délais</h4>
              <p>Nous respectons toujours les délais convenus. Que ce soit pour un appartement complet ou une seule pièce, nous nous organisons pour terminer dans les temps.</p>
            </div>
          </div>
          
          <h3>Tarifs et Délais</h3>
          <p>Le prix d'une peinture intérieure dépend de plusieurs facteurs : la surface à peindre, l'état des murs (nécessité de préparation), le nombre de couches, le type de finition souhaité, et les spécificités du chantier. En moyenne, comptez entre 15€ et 25€ HT par m² pour une peinture complète avec préparation.</p>
          <p>Les délais varient selon l'ampleur des travaux. Pour un appartement de 80m², comptez entre 5 et 10 jours de travaux. Pour une seule pièce, 2 à 3 jours suffisent généralement. Nous établissons toujours un planning détaillé dans notre devis.</p>
          
          <div class="bg-orange-50 p-6 rounded-lg my-6">
            <h4 class="text-orange-900 mt-0">Un Projet de Peinture Intérieure ?</h4>
            <p>Contactez-nous dès aujourd'hui pour un devis personnalisé gratuit ! Notre équipe de peintres professionnels se déplace à Paris et dans toute l'Île-de-France pour transformer vos intérieurs avec expertise et soin.</p>
            <div class="flex gap-4 mt-4">
              <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
              <a href="mailto:contact@hbatrenovation.com" class="bg-purple-900 text-white px-6 py-3 rounded-lg font-semibold">✉️ Email</a>
            </div>
          </div>
        </article>
      `
    },
    {
      id: `service-isolation-${Date.now()}`,
      title: 'Isolation Thermique par l\'Extérieur (ITE) à Paris - H-BAT Rénovation',
      description: 'Spécialiste ITE à Paris. Certification RGE, éligible MaPrimeRénov\' 2025. Jusqu\'à 75% d\'aides. Réduisez vos factures d\'énergie jusqu\'à 30%. Devis gratuit.',
      category: 'isolation',
      date: today,
      imageUrl: getDefaultImageForService('isolation'),
      source: 'H-BAT Rénovation',
      content: `
        <article class="prose prose-lg max-w-none">
          <h2>Isolation Thermique par l'Extérieur (ITE) à Paris - Économies et Confort</h2>
          
          <p class="lead">Réduisez vos factures d'énergie jusqu'à 30% avec notre expertise en isolation thermique par l'extérieur (ITE). H-BAT Rénovation, certifié RGE Qualibat, vous accompagne dans votre projet d'isolation et vous aide à bénéficier des aides MaPrimeRénov' 2025 - jusqu'à 75% de prise en charge des travaux.</p>
          
          <h3>Nos Prestations Complètes d'Isolation Thermique</h3>
          <p>L'isolation thermique par l'extérieur est la solution la plus efficace pour améliorer le confort de votre logement tout en réduisant significativement vos factures d'énergie. H-BAT Rénovation vous propose une gamme complète de services :</p>
          
          <ul>
            <li>✅ <strong>Isolation thermique par l'extérieur (ITE)</strong> : Mise en œuvre complète d'un système d'isolation par l'extérieur avec matériaux performants et durables</li>
            <li>✅ <strong>Pose d'enduit isolant</strong> : Application d'enduit isolant avec finition esthétique, disponible en plusieurs textures et couleurs</li>
            <li>✅ <strong>Bardage isolant (bois, composite)</strong> : Installation de bardage en bois ou composite avec isolation intégrée pour un rendu moderne et naturel</li>
            <li>✅ <strong>Traitement des ponts thermiques</strong> : Identification et traitement de tous les ponts thermiques pour une isolation optimale</li>
            <li>✅ <strong>Déclaration préalable en mairie</strong> : Gestion complète des démarches administratives pour votre tranquillité</li>
            <li>✅ <strong>Accompagnement aides financières</strong> : Aide au montage des dossiers MaPrimeRénov', CEE, Éco-PTZ et autres aides disponibles</li>
            <li>✅ <strong>Diagnostic énergétique</strong> : Réalisation d'un diagnostic complet pour évaluer les gains énergétiques potentiels</li>
            <li>✅ <strong>Isolation des combles perdus</strong> : Complément d'isolation des combles pour une performance énergétique maximale</li>
          </ul>
          
          <h3>Avantages Majeurs de l'ITE</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">💰 Économies d'Énergie Importantes</h4>
              <p>Jusqu'à 30% de réduction sur votre facture énergétique. L'ITE permet de réduire significativement vos besoins en chauffage l'hiver et en climatisation l'été. Les économies sont visibles dès le premier hiver après les travaux.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🌡️ Confort Thermique Optimal</h4>
              <p>Température stable été comme hiver dans toutes les pièces. Plus de parois froides l'hiver, plus de surchauffe l'été. Un confort de vie incomparable toute l'année.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🏆 MaPrimeRénov' 2025</h4>
              <p>Jusqu'à 75% de prise en charge des travaux selon vos revenus. Cette aide de l'État est cumulable avec les Certificats d'Économies d'Énergie (CEE) et l'Éco-PTZ pour réduire encore plus votre reste à charge.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">✅ Certification RGE Obligatoire</h4>
              <p>Notre certification RGE Qualibat est obligatoire pour bénéficier des aides. Elle garantit également la qualité des travaux et vous protège en cas de problème.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🏠 Préservation de l'Espace Intérieur</h4>
              <p>Contrairement à l'isolation intérieure, l'ITE ne réduit pas la surface habitable. Vous gardez tout votre espace de vie intact.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🌱 Impact Environnemental Positif</h4>
              <p>En réduisant votre consommation d'énergie, vous participez activement à la protection de l'environnement et à la lutte contre le réchauffement climatique.</p>
            </div>
          </div>
          
          <h3>Matériaux d'Isolation Disponibles</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🌿 Matériaux Biosourcés</h4>
              <p>Isolation jusqu'à 40% plus performante avec des matériaux naturels (fibre de bois, chanvre, ouate de cellulose). Respect de l'environnement et éligibilité aux aides renforcée. Parfaits pour une démarche écologique.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🧱 Laine de Roche</h4>
              <p>Excellente isolation thermique et phonique. Résistant au feu (incombustible) et à l'humidité. Très durable dans le temps. Idéal pour les bâtiments exposés aux risques d'incendie.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🧱 Polyuréthane</h4>
              <p>Haute performance thermique avec épaisseur réduite. Idéal pour les espaces limités ou les contraintes architecturales. Excellent rapport performance/épaisseur.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🧱 Enduit Isolant</h4>
              <p>Solution complète avec finition esthétique intégrée. Réduction des ponts thermiques, amélioration du confort été comme hiver. Disponible en plusieurs textures et couleurs.</p>
            </div>
          </div>
          
          <h3>Notre Processus de Travail Complet</h3>
          <div class="bg-green-50 p-6 rounded-lg my-6">
            <h4 class="text-green-900 mt-0">Étape 1 : Diagnostic Énergétique et Devis Gratuit</h4>
            <p>Notre expert RGE se déplace gratuitement pour effectuer un diagnostic complet de votre logement. Il évalue les déperditions thermiques, identifie les ponts thermiques, et établit un devis détaillé avec simulation des aides financières sous 24h.</p>
          </div>
          
          <div class="bg-green-50 p-6 rounded-lg my-6">
            <h4 class="text-green-900 mt-0">Étape 2 : Accompagnement pour les Aides Financières</h4>
            <p>Nous vous accompagnons dans toutes les démarches pour bénéficier des aides : MaPrimeRénov' 2025, Certificats d'Économies d'Énergie (CEE), Éco-PTZ, et aides locales. Nous vous aidons à monter votre dossier et à optimiser vos aides.</p>
          </div>
          
          <div class="bg-green-50 p-6 rounded-lg my-6">
            <h4 class="text-green-900 mt-0">Étape 3 : Déclaration Préalable et Autorisations</h4>
            <p>Nous gérons intégralement la déclaration préalable de travaux en mairie et toutes les autorisations nécessaires. Pour votre tranquillité, nous nous chargeons de toutes les formalités administratives.</p>
          </div>
          
          <div class="bg-green-50 p-6 rounded-lg my-6">
            <h4 class="text-green-900 mt-0">Étape 4 : Installation de l'Isolation</h4>
            <p>Nos équipes certifiées RGE installent l'isolation avec soin et précision. Nous traitons tous les ponts thermiques, posons les matériaux isolants selon les normes, et appliquons la finition (enduit ou bardage) pour un rendu esthétique parfait.</p>
          </div>
          
          <div class="bg-green-50 p-6 rounded-lg my-6">
            <h4 class="text-green-900 mt-0">Étape 5 : Contrôle Qualité et Réception</h4>
            <p>Un contrôle qualité rigoureux est effectué à chaque étape. À la fin des travaux, nous effectuons une réception des travaux avec vous et vous remettons tous les documents nécessaires (attestation RGE, garanties, etc.).</p>
          </div>
          
          <h3>Pourquoi Choisir H-BAT pour votre Isolation ?</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🏆 Certifié RGE Qualibat</h4>
              <p>Notre certification RGE Qualibat est obligatoire pour bénéficier des aides financières. Elle garantit également la qualité des travaux et votre protection en cas de problème.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">💰 Accompagnement Complet pour les Aides</h4>
              <p>Nous vous aidons à monter votre dossier MaPrimeRénov', à optimiser vos aides, et à réduire au maximum votre reste à charge. Simulation gratuite disponible.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">⚡ Devis Gratuit sous 24h</h4>
              <p>Un devis détaillé avec simulation des aides financières vous est remis sous 24h après notre visite. Transparence totale sur les coûts et les économies réalisables.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">👷 Équipes Formées et Certifiées</h4>
              <p>Nos équipes sont formées régulièrement aux dernières techniques d'isolation et aux normes en vigueur. Elles maîtrisent tous les types de matériaux et de finitions.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">✅ Garantie Décennale</h4>
              <p>Tous nos travaux d'isolation sont couverts par une assurance décennale obligatoire. Vous êtes protégé pendant 10 ans contre tous les désordres majeurs.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">📊 Suivi des Performances</h4>
              <p>Nous vous fournissons une attestation de performance énergétique et vous aidons à suivre vos économies d'énergie après les travaux.</p>
            </div>
          </div>
          
          <h3>Tarifs et Aides Financières</h3>
          <p>Le prix d'une isolation thermique par l'extérieur varie selon plusieurs critères : la surface à isoler, l'épaisseur d'isolation nécessaire, le type de matériau choisi, et la finition souhaitée. En moyenne, comptez entre 100€ et 200€ HT par m² pour une ITE complète avec finition enduit.</p>
          <p>Grâce aux aides financières disponibles (MaPrimeRénov' 2025, CEE, Éco-PTZ), votre reste à charge peut être réduit jusqu'à 75% selon vos revenus. Nous vous proposons une simulation gratuite pour évaluer précisément le montant de vos aides.</p>
          
          <div class="bg-orange-50 p-6 rounded-lg my-6">
            <h4 class="text-orange-900 mt-0">Simulation Aides Gratuite</h4>
            <p>Contactez-nous dès aujourd'hui pour une simulation personnalisée de vos aides financières ! Notre équipe RGE se déplace à Paris et dans toute l'Île-de-France pour évaluer votre projet et vous accompagner dans votre démarche d'isolation.</p>
            <div class="flex gap-4 mt-4">
              <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
              <a href="mailto:contact@hbatrenovation.com" class="bg-green-900 text-white px-6 py-3 rounded-lg font-semibold">✉️ Email</a>
            </div>
          </div>
        </article>
      `
    },
    {
      id: `service-echafaudage-${Date.now()}`,
      title: 'Location Échafaudage à Paris - Installation Sécurisée - H-BAT Rénovation',
      description: 'Location et installation d\'échafaudages à Paris. Normes de sécurité respectées, tarifs compétitifs. Pour tous types de chantiers : ravalement, peinture, rénovation.',
      category: 'echafaudage',
      date: today,
      imageUrl: getDefaultImageForService('echafaudage'),
      source: 'H-BAT Rénovation',
      content: `
        <article class="prose prose-lg max-w-none">
          <h2>Location Échafaudage à Paris - Sécurité et Professionnalisme</h2>
          
          <p class="lead">Location et installation d'échafaudages conformes aux normes de sécurité les plus strictes. H-BAT Rénovation met à votre disposition un matériel certifié et des équipes qualifiées pour tous vos chantiers : ravalement de façade, peinture extérieure, rénovation, isolation thermique par l'extérieur.</p>
          
          <h3>Nos Services Complets d'Échafaudage</h3>
          <p>Un échafaudage sécurisé est essentiel pour la réussite de vos travaux en hauteur. H-BAT Rénovation vous propose une gamme complète de services de location et d'installation d'échafaudages :</p>
          
          <ul>
            <li>✅ <strong>Location échafaudage fixe et roulant</strong> : Location d'échafaudages modulaires fixes pour travaux de longue durée ou échafaudages roulants pour travaux nécessitant un déplacement</li>
            <li>✅ <strong>Installation par équipe qualifiée</strong> : Installation professionnelle par nos équipes formées et certifiées, respectant toutes les normes de sécurité en vigueur</li>
            <li>✅ <strong>Échafaudages conformes NF EN 12810</strong> : Matériel certifié conforme à la norme européenne NF EN 12810 pour échafaudages modulaires et norme R408 pour la sécurité</li>
            <li>✅ <strong>Dépose et enlèvement après chantier</strong> : Dépose complète de l'échafaudage et enlèvement du matériel une fois vos travaux terminés, sans intervention de votre part</li>
            <li>✅ <strong>Matériel régulièrement contrôlé</strong> : Tous nos échafaudages sont contrôlés régulièrement par nos équipes et des organismes certifiés pour garantir leur conformité et leur sécurité</li>
            <li>✅ <strong>Assurance responsabilité civile incluse</strong> : Tous nos contrats incluent une assurance responsabilité civile pour vous protéger en cas d'incident</li>
            <li>✅ <strong>Filets de protection et étanchéité</strong> : Installation de filets de protection pour sécuriser le chantier et protéger les passants et les biens</li>
            <li>✅ <strong>Échafaudages pour façades hautes</strong> : Solutions adaptées pour les immeubles de grande hauteur avec échafaudages renforcés et sécurisés</li>
          </ul>
          
          <h3>Sécurité et Conformité aux Normes</h3>
          <div class="grid md:grid-cols-3 gap-4 my-6">
            <div class="bg-gray-50 p-4 rounded-lg text-center">
              <h4 class="text-gray-900 mt-0">🛡️ Normes Respectées</h4>
              <p>Conformité totale avec la norme NF EN 12810 pour échafaudages modulaires et la norme R408 pour les règles de sécurité. Tous nos équipements sont certifiés et régulièrement contrôlés.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg text-center">
              <h4 class="text-gray-900 mt-0">🔧 Installation Professionnelle</h4>
              <p>Installation réalisée par des équipes formées et certifiées, maîtrisant toutes les techniques d'assemblage et de sécurisation. Plan de montage établi selon les normes.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg text-center">
              <h4 class="text-gray-900 mt-0">✅ Contrôles Réguliers</h4>
              <p>Vérifications périodiques du matériel avant, pendant et après installation. Contrôles de conformité et de sécurité effectués par nos équipes qualifiées.</p>
            </div>
          </div>
          
          <h3>Types d'Échafaudages Disponibles</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🏗️ Échafaudages Modulaires</h4>
              <p>Installation 30% plus rapide grâce à notre système modulaire nouvelle génération. Sécurité renforcée avec nouvelles normes. Conformité garantie NF EN 12810. Idéal pour les travaux de ravalement et isolation thermique.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🏗️ Échafaudages Roulants</h4>
              <p>Idéal pour les travaux nécessitant un déplacement régulier (peinture de façades longues, travaux ponctuels). Sécurisé avec freins et stabilisateurs. Facile à manœuvrer et à déplacer.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🏗️ Avec Filets de Protection</h4>
              <p>Échafaudages équipés de filets de protection et d'étanchéité pour protéger les passants, les biens et réduire les nuisances sonores. Obligatoire en zone urbaine dense.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🏗️ Pour Façades Hautes</h4>
              <p>Échafaudages adaptés aux immeubles de grande hauteur (jusqu'à 30 mètres et plus). Structure renforcée, sécurité maximale garantie. Installation par équipes spécialisées.</p>
            </div>
          </div>
          
          <h3>Notre Processus d'Installation Professionnel</h3>
          <div class="bg-gray-50 p-6 rounded-lg my-6">
            <h4 class="text-gray-900 mt-0">Étape 1 : Diagnostic du Site et Devis Gratuit</h4>
            <p>Notre expert se déplace gratuitement pour évaluer votre projet. Il examine le site, identifie les contraintes (hauteur, accès, environnement), détermine le type d'échafaudage adapté, et établit un devis détaillé sous 24h avec planning d'installation.</p>
          </div>
          
          <div class="bg-gray-50 p-6 rounded-lg my-6">
            <h4 class="text-gray-900 mt-0">Étape 2 : Planification et Autorisations</h4>
            <p>Nous établissons un plan de montage détaillé conforme aux normes. Si nécessaire, nous gérons les autorisations de stationnement pour le matériel et les véhicules. Nous planifions l'installation en fonction de vos contraintes et de votre planning de travaux.</p>
          </div>
          
          <div class="bg-gray-50 p-6 rounded-lg my-6">
            <h4 class="text-gray-900 mt-0">Étape 3 : Installation par Équipe Qualifiée</h4>
            <p>Nos équipes qualifiées installent l'échafaudage en respectant toutes les normes de sécurité. Installation rapide (2 jours en moyenne pour un échafaudage standard), avec vérification de conformité à chaque étape. Filets de protection installés si nécessaire.</p>
          </div>
          
          <div class="bg-gray-50 p-6 rounded-lg my-6">
            <h4 class="text-gray-900 mt-0">Étape 4 : Contrôles Périodiques</h4>
            <p>Pendant toute la durée de location, nous effectuons des contrôles réguliers de l'échafaudage pour garantir sa sécurité et sa conformité. Vérifications après intempéries ou événements particuliers.</p>
          </div>
          
          <div class="bg-gray-50 p-6 rounded-lg my-6">
            <h4 class="text-gray-900 mt-0">Étape 5 : Dépose et Enlèvement</h4>
            <p>Une fois vos travaux terminés, nous déposons complètement l'échafaudage et enlevons tout le matériel. Nous nettoyons le site et remettons tout en état. Aucune intervention de votre part nécessaire.</p>
          </div>
          
          <h3>Pourquoi Choisir H-BAT pour votre Échafaudage ?</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🛡️ Matériel Conforme et Sécurisé</h4>
              <p>Tous nos échafaudages sont conformes aux normes NF EN 12810 et R408. Matériel régulièrement contrôlé et certifié. Sécurité maximale garantie pour vos équipes et les riverains.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">⚡ Installation Rapide</h4>
              <p>Installation rapide et efficace : 2 jours en moyenne pour un échafaudage standard. Nos équipes expérimentées maîtrisent toutes les techniques d'installation pour minimiser les délais.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">💰 Tarifs Compétitifs</h4>
              <p>Tarifs compétitifs et transparents. Location à la journée, à la semaine ou au mois selon vos besoins. Devis détaillé sans surprise avec tous les coûts clairement indiqués.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">👷 Équipes Qualifiées et Expérimentées</h4>
              <p>Nos équipes sont formées régulièrement aux dernières normes et techniques. Plus de 15 ans d'expérience dans l'installation d'échafaudages pour tous types de chantiers.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">✅ Assurance Responsabilité Civile Incluse</h4>
              <p>Tous nos contrats incluent une assurance responsabilité civile complète. Vous êtes protégé en cas d'incident lié à l'échafaudage pendant toute la durée de location.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">📋 Contrôles Réguliers du Matériel</h4>
              <p>Contrôles périodiques effectués par nos équipes qualifiées. Vérifications de conformité et de sécurité avant, pendant et après installation. Matériel toujours en parfait état.</p>
            </div>
          </div>
          
          <h3>Tarifs et Délais</h3>
          <p>Le prix de location d'un échafaudage dépend de plusieurs facteurs : la hauteur nécessaire, la surface à couvrir, la durée de location, le type d'échafaudage (fixe ou roulant), et les options (filets de protection, etc.). En moyenne, comptez entre 15€ et 25€ HT par m² et par mois pour un échafaudage modulaire standard.</p>
          <p>Les délais d'installation varient selon la complexité du chantier. Pour un échafaudage standard, comptez 2 jours d'installation. Pour un échafaudage de grande hauteur ou complexe, 3 à 5 jours peuvent être nécessaires. Nous établissons toujours un planning détaillé dans notre devis.</p>
          
          <div class="bg-orange-50 p-6 rounded-lg my-6">
            <h4 class="text-orange-900 mt-0">Besoin d'un Échafaudage pour vos Travaux ?</h4>
            <p>Installation rapide, matériel certifié et sécurisé, tarifs compétitifs. Contactez-nous dès aujourd'hui pour un devis gratuit ! Notre équipe se déplace à Paris et dans toute l'Île-de-France pour évaluer votre projet et vous proposer la solution d'échafaudage adaptée à vos besoins.</p>
            <div class="flex gap-4 mt-4">
              <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
              <a href="mailto:contact@hbatrenovation.com" class="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold">✉️ Email</a>
            </div>
          </div>
        </article>
      `
    }
  ];
  
  return articles;
}

/**
 * Créer un deuxième article pour chaque service avec un contenu différent
 * Utilise les images des pages de services
 */
export function createSecondServiceArticles(): NewsArticle[] {
  const today = new Date().toISOString().split('T')[0];
  
  const articles: NewsArticle[] = [
    {
      id: `service-ravalement-2-${Date.now()}`,
      title: 'Techniques Modernes de Ravalement - Innovation H-BAT Rénovation',
      description: 'Découvrez nos techniques innovantes de ravalement : nettoyage haute pression écologique, enduits nouvelle génération, diagnostic par drone. Expertise et qualité garanties.',
      category: 'ravalement',
      date: today,
      imageUrl: getDefaultImageForService('ravalement'),
      source: 'H-BAT Rénovation',
      content: `
        <article class="prose prose-lg max-w-none">
          <h2>Techniques Modernes de Ravalement</h2>
          
          <p class="lead">H-BAT Rénovation utilise les dernières technologies pour garantir un ravalement de façade efficace, durable et respectueux de l'environnement.</p>
          
          <h3>Innovations Technologiques</h3>
          <ul>
            <li>🚀 Nettoyage haute pression à l'eau chaude recyclée</li>
            <li>🚀 Diagnostic par drone avec caméras thermiques</li>
            <li>🚀 Enduits nouvelle génération anti-humidité</li>
            <li>🚀 Produits biodégradables et respectueux de l'environnement</li>
            <li>🚀 Réduction de 30% du temps de traitement</li>
          </ul>
          
          <h3>Processus de Travail</h3>
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Étape 1 : Diagnostic Précis</h4>
            <p>Utilisation de drones équipés de caméras thermiques pour identifier les zones à traiter en priorité et optimiser les devis.</p>
          </div>
          
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Étape 2 : Nettoyage Écologique</h4>
            <p>Nettoyage haute pression avec eau recyclée et produits biodégradables, préservant les matériaux tout en étant respectueux de l'environnement.</p>
          </div>
          
          <div class="bg-blue-50 p-6 rounded-lg my-6">
            <h4 class="text-blue-900 mt-0">Étape 3 : Application d'Enduit Moderne</h4>
            <p>Enduit à base de résine synthétique offrant une protection décennale renforcée, résistant aux UV, à la pluie et aux variations de température.</p>
          </div>
          
          <div class="bg-orange-50 p-6 rounded-lg my-6">
            <h4 class="text-orange-900 mt-0">Résultat Garanti</h4>
            <p>Une façade rénovée, protégée et esthétique qui respecte les normes parisiennes et dure dans le temps.</p>
            <div class="flex gap-4 mt-4">
              <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
            </div>
          </div>
        </article>
      `
    },
    {
      id: `service-peinture-2-${Date.now()}`,
      title: 'Peintures Écologiques et Finitions Premium - H-BAT Rénovation',
      description: 'Gamme complète de peintures écologiques certifiées A+ sans COV. Finitions premium : mat, satiné, brillant. Idéal pour familles et personnes sensibles.',
      category: 'peinture',
      date: today,
      imageUrl: getDefaultImageForService('peinture'),
      source: 'H-BAT Rénovation',
      content: `
        <article class="prose prose-lg max-w-none">
          <h2>Peintures Écologiques et Finitions Premium</h2>
          
          <p class="lead">H-BAT Rénovation propose une gamme complète de peintures écologiques certifiées A+ pour un intérieur sain et des finitions exceptionnelles.</p>
          
          <h3>Avantages des Peintures Écologiques</h3>
          <ul>
            <li>🌱 Certifiées A+ (faible émission de COV)</li>
            <li>🌱 Sans solvants nocifs</li>
            <li>🌱 Idéales pour chambres d'enfants</li>
            <li>🌱 Certifiées Écolabel Européen</li>
            <li>🌱 Qualité de l'air préservée</li>
            <li>🌱 Finition exceptionnelle garantie</li>
          </ul>
          
          <h3>Types de Finitions Disponibles</h3>
          <div class="grid md:grid-cols-3 gap-4 my-6">
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">🎨 Finition Mat</h4>
              <p>Aspect velouté qui cache les imperfections. Idéal pour les murs avec quelques défauts.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">✨ Finition Satiné</h4>
              <p>Facile d'entretien, idéal pour les pièces de vie. Résistant aux taches.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <h4 class="text-purple-900 mt-0">💎 Finition Brillant</h4>
              <p>Résistant à l'humidité, effet lumineux. Parfait pour salles de bain et cuisines.</p>
            </div>
          </div>
          
          <h3>Notre Processus</h3>
          <ul>
            <li>✅ Préparation soignée des supports (enduit, ponçage)</li>
            <li>✅ Application de primaires adaptés</li>
            <li>✅ Peinture en 2 couches minimum</li>
            <li>✅ Finitions soignées et protection des sols</li>
          </ul>
          
          <div class="bg-purple-50 p-6 rounded-lg my-6">
            <h4 class="text-purple-900 mt-0">Pourquoi Choisir nos Peintures Écologiques ?</h4>
            <p>Nos peintures garantissent un intérieur sain tout en offrant une finition exceptionnelle. Parfaites pour les familles avec enfants et les personnes sensibles aux produits chimiques.</p>
            <div class="flex gap-4 mt-4">
              <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
            </div>
          </div>
        </article>
      `
    },
    {
      id: `service-isolation-2-${Date.now()}`,
      title: 'Isolation ITE : Économies d\'Énergie et Aides Financières - H-BAT Rénovation',
      description: 'Isolation thermique par l\'extérieur avec matériaux biosourcés. Jusqu\'à 40% d\'économies d\'énergie. Accompagnement complet pour MaPrimeRénov\' 2025 et autres aides.',
      category: 'isolation',
      date: today,
      imageUrl: getDefaultImageForService('isolation'),
      source: 'H-BAT Rénovation',
      content: `
        <article class="prose prose-lg max-w-none">
          <h2>Isolation ITE : Économies d'Énergie et Aides Financières</h2>
          
          <p class="lead">L'isolation thermique par l'extérieur (ITE) est la solution la plus efficace pour réduire vos factures d'énergie tout en améliorant votre confort de vie.</p>
          
          <h3>Économies Réalisables</h3>
          <div class="bg-green-50 p-6 rounded-lg my-6">
            <h4 class="text-green-900 mt-0">💰 Réduction des Factures</h4>
            <p class="text-2xl font-bold text-green-900">Jusqu'à 30% d'économies sur votre facture énergétique</p>
            <p>L'ITE permet de réduire significativement vos besoins en chauffage et climatisation, avec des économies visibles dès le premier hiver.</p>
          </div>
          
          <h3>Aides Financières Disponibles</h3>
          <ul>
            <li>🏆 <strong>MaPrimeRénov' 2025</strong> : Jusqu'à 75% de prise en charge</li>
            <li>🏆 <strong>Certificats d'Économies d'Énergie (CEE)</strong> : Aides complémentaires</li>
            <li>🏆 <strong>Éco-PTZ</strong> : Prêt à taux zéro</li>
            <li>🏆 <strong>Aides locales</strong> : Selon votre région</li>
          </ul>
          
          <h3>Matériaux d'Isolation</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🌿 Matériaux Biosourcés</h4>
              <p>Isolation jusqu'à 40% plus performante. Respect de l'environnement et éligibilité aux aides renforcée.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🧱 Laine de Roche</h4>
              <p>Excellente isolation thermique et phonique. Résistant au feu et à l'humidité.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🧱 Polyuréthane</h4>
              <p>Haute performance thermique avec épaisseur réduite. Idéal pour les espaces limités.</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
              <h4 class="text-green-900 mt-0">🧱 Enduit Isolant</h4>
              <p>Solution complète avec finition esthétique. Réduction des ponts thermiques.</p>
            </div>
          </div>
          
          <div class="bg-green-50 p-6 rounded-lg my-6">
            <h4 class="text-green-900 mt-0">Accompagnement Complet</h4>
            <p>H-BAT Rénovation vous accompagne dans toutes les démarches administratives pour bénéficier des aides financières. Simulation gratuite disponible.</p>
            <div class="flex gap-4 mt-4">
              <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
            </div>
          </div>
        </article>
      `
    },
    {
      id: `service-echafaudage-2-${Date.now()}`,
      title: 'Échafaudages Sécurisés : Normes et Installation Professionnelle - H-BAT Rénovation',
      description: 'Échafaudages conformes NF EN 12810. Installation rapide par équipe qualifiée. Matériel régulièrement contrôlé. Assurance responsabilité civile incluse.',
      category: 'echafaudage',
      date: today,
      imageUrl: getDefaultImageForService('echafaudage'),
      source: 'H-BAT Rénovation',
      content: `
        <article class="prose prose-lg max-w-none">
          <h2>Échafaudages Sécurisés : Normes et Installation Professionnelle</h2>
          
          <p class="lead">H-BAT Rénovation garantit une installation d'échafaudage sécurisée, conforme aux normes en vigueur, pour tous vos chantiers de rénovation.</p>
          
          <h3>Conformité aux Normes</h3>
          <div class="bg-gray-50 p-6 rounded-lg my-6">
            <h4 class="text-gray-900 mt-0">🛡️ Normes Respectées</h4>
            <ul>
              <li>✅ Conformité NF EN 12810 (échafaudages modulaires)</li>
              <li>✅ Conformité R408 (règles de sécurité)</li>
              <li>✅ Contrôles réguliers du matériel</li>
              <li>✅ Vérifications périodiques par équipe qualifiée</li>
            </ul>
          </div>
          
          <h3>Types d'Échafaudages Disponibles</h3>
          <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🏗️ Échafaudages Modulaires</h4>
              <p>Installation 30% plus rapide. Sécurité renforcée avec nouvelles normes. Conformité garantie.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🏗️ Échafaudages Roulants</h4>
              <p>Idéal pour les travaux nécessitant un déplacement. Sécurisé et facile à manœuvrer.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🏗️ Avec Filets de Protection</h4>
              <p>Protection optimale des passants et des biens. Réduction des nuisances sonores.</p>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="text-gray-900 mt-0">🏗️ Pour Façades Hautes</h4>
              <p>Échafaudages adaptés aux immeubles de grande hauteur. Sécurité maximale garantie.</p>
            </div>
          </div>
          
          <h3>Processus d'Installation</h3>
          <ul>
            <li>✅ Diagnostic du site et planification</li>
            <li>✅ Installation par équipe qualifiée (2 jours en moyenne)</li>
            <li>✅ Vérification de conformité</li>
            <li>✅ Contrôles réguliers pendant le chantier</li>
            <li>✅ Dépose et enlèvement après travaux</li>
          </ul>
          
          <div class="bg-gray-50 p-6 rounded-lg my-6">
            <h4 class="text-gray-900 mt-0">Sécurité Garantie</h4>
            <p>Notre matériel est régulièrement contrôlé et notre équipe est formée aux dernières normes de sécurité. Assurance responsabilité civile incluse dans tous nos contrats.</p>
            <div class="flex gap-4 mt-4">
              <a href="tel:+33177997286" class="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">📞 01 77 99 72 86</a>
            </div>
          </div>
        </article>
      `
    }
  ];
  
  return articles;
}
