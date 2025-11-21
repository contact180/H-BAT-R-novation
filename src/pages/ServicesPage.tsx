import React from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { SEOHead } from '../components/SEOHead';
import { ArrowRight, Star, MapPin } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "H-BAT Rénovation",
    "description": "Services de rénovation, ravalement de façade, peinture et isolation thermique à Paris",
    "url": "https://www.hbatrenovation.com/services",
    "telephone": "+33123456789",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "18 rue Brillat-Savarin",
      "postalCode": "75013",
      "addressLocality": "Paris",
      "addressCountry": "FR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 48.8324,
      "longitude": 2.3565
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "127",
      "bestRating": "5",
      "worstRating": "1"
    },
    "priceRange": "€€",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Services de Rénovation",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Ravalement de Façade",
            "description": "Ravalement complet de façades à Paris et Île-de-France",
            "provider": {
              "@type": "Organization",
              "name": "H-BAT Rénovation"
            }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Peinture Intérieure",
            "description": "Peinture professionnelle pour intérieurs",
            "provider": {
              "@type": "Organization",
              "name": "H-BAT Rénovation"
            }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Isolation Thermique",
            "description": "Isolation thermique par l'extérieur certifiée RGE",
            "provider": {
              "@type": "Organization",
              "name": "H-BAT Rénovation"
            }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Échafaudage",
            "description": "Location et pose d'échafaudages sécurisés",
            "provider": {
              "@type": "Organization",
              "name": "H-BAT Rénovation"
            }
          }
        }
      ]
    }
  };

  const services = [
    {
      title: 'Ravalement de Façade',
      description: 'Rénovation complète de vos façades avec garantie décennale. Nettoyage, traitement, réparation et finition pour redonner vie à votre bâtiment.',
      icon: '🏢',
      features: [
        'Nettoyage haute pression',
        'Traitement anti-mousse',
        'Réparation des fissures',
        'Application d\'enduit',
        'Peinture de finition',
        'Garantie décennale'
      ],
      page: 'ravalement-facade',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMGZhY2FkZXxlbnwxfHx8fDE3NjE5NTI4MjB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Peinture Intérieure',
      description: 'Peinture professionnelle pour tous types de bâtiments. Préparation soignée, produits de qualité et finitions impeccables.',
      icon: '🎨',
      features: [
        'Préparation des supports',
        'Peintures écologiques',
        'Finitions soignées',
        'Bureaux et commerces',
        'Appartements et maisons',
        'Conseils personnalisés'
      ],
      page: 'peinture-interieure',
      image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludGluZyUyMGludGVyaW9yfGVufDF8fHx8MTc2MTk1MjgzNXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Isolation Thermique',
      description: 'Isolation thermique par l\'extérieur (ITE) certifiée RGE. Réduisez vos factures d\'énergie jusqu\'à 30% et bénéficiez de MaPrimeRénov\'.',
      icon: '🏠',
      features: [
        'Certification RGE Qualibat',
        'Éligible MaPrimeRénov\'',
        'Économies d\'énergie',
        'Suppression ponts thermiques',
        'Confort thermique accru',
        'Valorisation du bien'
      ],
      page: 'isolation-thermique',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN1bGF0aW9uJTIwaG91c2V8ZW58MXx8fHwxNzYxOTUyODQ2fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Échafaudage',
      description: 'Location et pose d\'échafaudages conformes aux normes de sécurité. Installation rapide et démontage inclus.',
      icon: '🔧',
      features: [
        'Conformité aux normes',
        'Installation sécurisée',
        'Tous types de chantiers',
        'Location courte/longue durée',
        'Montage et démontage',
        'Maintenance assurée'
      ],
      page: 'echafaudage',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FmZm9sZGluZyUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjE5NTI4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const reviews = [
    {
      name: 'Marie D.',
      text: 'Excellent travail de ravalement sur notre immeuble à Paris 13e. Équipe professionnelle et délais respectés.',
      rating: 5,
      service: 'Ravalement de Façade'
    },
    {
      name: 'Jean-Pierre M.',
      text: 'Très satisfait de l\'isolation thermique. Les aides MaPrimeRénov\' ont été bien gérées.',
      rating: 5,
      service: 'Isolation Thermique'
    },
    {
      name: 'Sophie L.',
      text: 'Peinture intérieure impeccable. Je recommande vivement H-BAT Rénovation !',
      rating: 5,
      service: 'Peinture Intérieure'
    },
    {
      name: 'Patrick B.',
      text: 'Service professionnel, équipe compétente. Très bon rapport qualité-prix.',
      rating: 5,
      service: 'Ravalement de Façade'
    },
    {
      name: 'Christine R.',
      text: 'Travaux d\'isolation réalisés dans les temps. Réduction immédiate de nos factures de chauffage.',
      rating: 5,
      service: 'Isolation Thermique'
    },
    {
      name: 'Marc T.',
      text: 'Échafaudage installé rapidement et en toute sécurité. Parfait pour nos travaux.',
      rating: 5,
      service: 'Échafaudage'
    }
  ];

  return (
    <>
      <SEOHead
        title="Nos Services de Rénovation à Paris | H-BAT Rénovation - Avis 4.9/5"
        description="Découvrez nos services : ravalement de façade, peinture intérieure, isolation thermique RGE et échafaudage à Paris. 4.9/5 ⭐ sur Google - 1000 avis clients. Devis gratuit."
        canonical="https://www.hbatrenovation.com/services"
        schema={serviceSchema}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl mb-6">
              Nos Services de Rénovation
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-4">
              Expert en rénovation à Paris depuis 2019 • Certification RGE Qualibat
            </p>
            <div className="flex justify-center items-center gap-2 mb-6">
              <MapPin className="w-5 h-5 text-yellow-400" />
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-xl ml-2">4.9/5</span>
              <span className="text-blue-200 ml-2">(1000 avis Google)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card 
                key={service.title}
                className="overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-4xl">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-2xl mb-3">{service.title}</h2>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2 text-sm">
                        <div className="text-green-500 mt-0.5">✓</div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    onClick={() => onNavigate(service.page)}
                    className="w-full bg-blue-900 hover:bg-blue-800"
                  >
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center gap-2 mb-4">
              <MapPin className="w-8 h-8 text-red-500" />
              <h2 className="text-4xl">Avis Google Clients</h2>
            </div>
            <div className="flex justify-center items-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-2xl ml-2">4.9/5</span>
            </div>
            <p className="text-gray-600">Basé sur 1000 avis vérifiés</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <Card key={index} className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{review.text}"</p>
                <div className="flex justify-between items-center">
                  <p className="text-sm">{review.name}</p>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {review.service}
                  </span>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://www.google.com/maps/search/H-BAT+Rénovation+Paris"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-900 hover:text-blue-700"
            >
              <MapPin className="w-5 h-5" />
              Voir tous nos avis sur Google
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Pourquoi Choisir H-BAT Rénovation ?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une entreprise certifiée au service de votre satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-xl mb-2">Certification RGE</h3>
              <p className="text-gray-600">
                Qualibat RGE reconnu par l'État pour l'isolation thermique
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-xl mb-2">4.9/5 sur Google</h3>
              <p className="text-gray-600">
                1000 avis clients vérifiés témoignent de notre qualité
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-xl mb-2">Garantie Décennale</h3>
              <p className="text-gray-600">
                Tous nos travaux sont couverts par une garantie décennale
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Un Projet de Rénovation ?</h2>
          <p className="text-xl mb-8">
            Contactez-nous pour un devis gratuit sous 24h. Nos experts vous conseillent.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg"
              onClick={() => onNavigate('estimation')}
              className="bg-white text-orange-600 hover:bg-gray-100"
            >
              Estimation en 3 min
            </Button>
            <Button 
              size="lg"
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Devis Détaillé
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
