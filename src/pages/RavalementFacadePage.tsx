import React from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { SEOHead } from '../components/SEOHead';
import { Check, Phone, Euro, Clock, Shield, FileText } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

interface RavalementFacadePageProps {
  onNavigate: (page: string) => void;
}

export function RavalementFacadePage({ onNavigate }: RavalementFacadePageProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Quand est-il obligatoire de ravaler sa façade à Paris ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "À Paris, le ravalement de façade est obligatoire tous les 10 ans selon l'article L132-1 du Code de la construction. Un arrêté municipal peut enjoindre les propriétaires à effectuer ces travaux."
        }
      },
      {
        "@type": "Question",
        "name": "Quel est le prix d'un ravalement de façade au m² à Paris ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le prix d'un ravalement de façade varie entre 40€ et 100€ HT par m² selon l'état de la façade, le type d'enduit et la hauteur du bâtiment. Un devis personnalisé est nécessaire."
        }
      },
      {
        "@type": "Question",
        "name": "Faut-il une autorisation pour ravaler une façade ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Oui, une déclaration préalable de travaux doit être déposée en mairie avant de commencer le ravalement. H-BAT Rénovation s'occupe de toutes vos démarches administratives."
        }
      },
      {
        "@type": "Question",
        "name": "Combien de temps durent les travaux de ravalement ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "La durée dépend de la surface et de l'état de la façade. Comptez généralement entre 2 et 6 semaines pour un immeuble classique. Nous établissons un planning précis lors du devis."
        }
      },
      {
        "@type": "Question",
        "name": "Existe-t-il des aides pour le ravalement de façade ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Si le ravalement inclut une isolation thermique par l'extérieur (ITE), vous pouvez bénéficier de MaPrimeRénov' et d'autres aides de l'ANAH. Nous sommes certifiés RGE pour vous accompagner."
        }
      }
    ]
  };

  const services = [
    'Nettoyage haute pression de la façade',
    'Traitement anti-mousse et hydrofuge',
    'Réparation des fissures et joints',
    'Application d\'enduit de façade',
    'Peinture de finition minérale',
    'Réfection des balcons et corniches'
  ];

  const steps = [
    { title: 'Diagnostic', description: 'Visite technique et analyse de l\'état de la façade' },
    { title: 'Devis', description: 'Proposition détaillée sous 48h' },
    { title: 'Déclaration', description: 'Dépôt de la déclaration préalable en mairie' },
    { title: 'Travaux', description: 'Réalisation par notre équipe qualifiée' },
  ];

  return (
    <>
      <SEOHead
        title="Ravalement Façade Paris | Devis Gratuit - H-BAT Rénovation"
        description="Entreprise spécialisée en ravalement de façade à Paris. Devis gratuit, garantie décennale, respect des normes. Contactez-nous au 01 77 99 72 86."
        canonical="https://www.hbatrenovation.com/services/ravalement-facade"
        schema={faqSchema}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl mb-6">
              Ravalement de Façade à Paris
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Expert en ravalement de façade depuis 2019, H-BAT Rénovation intervient sur Paris et Île-de-France 
              pour particuliers, syndics et professionnels. Garantie décennale et respect des normes parisiennes.
            </p>
            <Button 
              size="lg"
              onClick={() => onNavigate('contact')}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Devis Gratuit sous 48h
            </Button>
          </div>
        </div>
      </section>

      {/* Services détaillés */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl mb-6">Nos Prestations de Ravalement</h2>
              <p className="text-lg text-gray-600 mb-6">
                Le ravalement de façade englobe l'ensemble des travaux visant à remettre en état et 
                protéger les murs extérieurs de votre bâtiment. Notre expertise couvre tous les aspects 
                de cette opération complexe.
              </p>

              <div className="space-y-3">
                {services.map((service) => (
                  <div key={service} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                <h3 className="text-xl mb-3">Obligation Légale à Paris</h3>
                <p className="text-gray-700">
                  À Paris, le ravalement est <strong>obligatoire tous les 10 ans</strong> selon 
                  l'article L132-1 du Code de la construction. Nous vous accompagnons dans toutes 
                  vos démarches administratives.
                </p>
              </div>
            </div>

            <div className="relative h-96 lg:h-auto rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://lh3.googleusercontent.com/d/1tTlB_S_9DrFzPngsMRZeBulDDLxNIhEU=w1000"
                alt="Ravalement de façade à Paris - H-BAT Rénovation expert en ravalement immeuble"
                className="w-full h-full object-cover"
                width={1000}
                height={750}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Étapes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Les Étapes d'un Ravalement Réussi</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <Card key={step.title} className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-900 text-white rounded-full flex items-center justify-center text-xl mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Prix & Tarifs */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Tarifs Ravalement Façade Paris</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6">
              <Euro className="w-10 h-10 text-blue-900 mb-4" />
              <h3 className="text-xl mb-3">Simple</h3>
              <div className="text-3xl text-blue-900 mb-2">40-80€</div>
              <div className="text-gray-600 mb-4">par m²</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Nettoyage façade</li>
                <li>• Petites réparations</li>
                <li>• Peinture simple</li>
              </ul>
            </Card>

            <Card className="p-6 border-2 border-blue-900">
              <Shield className="w-10 h-10 text-blue-900 mb-4" />
              <h3 className="text-xl mb-3">Complet</h3>
              <div className="text-3xl text-blue-900 mb-2">80-100€</div>
              <div className="text-gray-600 mb-4">par m²</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Traitement anti-mousse</li>
                <li>• Réparation fissures</li>
                <li>• Enduit + peinture</li>
              </ul>
            </Card>

            <Card className="p-6">
              <FileText className="w-10 h-10 text-blue-900 mb-4" />
              <h3 className="text-xl mb-3">Rénovation</h3>
              <div className="text-3xl text-blue-900 mb-2">100-140€</div>
              <div className="text-gray-600 mb-4">par m²</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Rénovation complète</li>
                <li>• Isolation thermique</li>
                <li>• Finitions haut de gamme</li>
              </ul>
            </Card>
          </div>

          <p className="text-center text-gray-600">
            *Prix indicatifs TTC. Devis personnalisé gratuit selon l'état de votre façade.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Questions Fréquentes</h2>
          
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quand est-il obligatoire de ravaler sa façade à Paris ?
              </AccordionTrigger>
              <AccordionContent>
                À Paris, le ravalement de façade est obligatoire tous les 10 ans selon l'article L132-1 
                du Code de la construction. Un arrêté municipal peut enjoindre les propriétaires à effectuer 
                ces travaux. En cas de non-respect, une amende peut être appliquée.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quel est le prix d'un ravalement de façade au m² à Paris ?
              </AccordionTrigger>
              <AccordionContent>
                Le prix d'un ravalement de façade varie entre 40€ et 100€ HT par m² selon l'état de la façade, 
                le type d'enduit, la hauteur du bâtiment et les finitions souhaitées. Un devis personnalisé 
                est nécessaire pour obtenir un tarif précis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Faut-il une autorisation pour ravaler une façade ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, une déclaration préalable de travaux doit être déposée en mairie avant de commencer 
                le ravalement. H-BAT Rénovation s'occupe de toutes vos démarches administratives.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Combien de temps durent les travaux de ravalement ?
              </AccordionTrigger>
              <AccordionContent>
                La durée dépend de la surface et de l'état de la façade. Comptez généralement entre 2 et 6 
                semaines pour un immeuble classique. Nous établissons un planning précis lors du devis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Existe-t-il des aides pour le ravalement de façade ?
              </AccordionTrigger>
              <AccordionContent>
                Si le ravalement inclut une isolation thermique par l'extérieur (ITE), vous pouvez bénéficier 
                de MaPrimeRénov' et d'autres aides de l'ANAH. Nous sommes certifiés RGE pour vous accompagner.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quel est le meilleur moment pour ravaler une façade ?
              </AccordionTrigger>
              <AccordionContent>
                Le printemps et l'été sont les périodes idéales car les conditions météo sont favorables. 
                Cependant, nous intervenons toute l'année en adaptant nos techniques aux conditions climatiques.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Faut-il quitter son logement pendant les travaux ?
              </AccordionTrigger>
              <AccordionContent>
                Non, vous pouvez rester dans votre logement. Les travaux se déroulent à l'extérieur. 
                Nous protégeons vos fenêtres et accès. Seuls les bruits peuvent être gênants en journée.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quelle est la garantie sur un ravalement de façade ?
              </AccordionTrigger>
              <AccordionContent>
                Nous offrons une garantie décennale obligatoire sur tous nos travaux de ravalement. 
                Cette garantie couvre les désordres majeurs pendant 10 ans après la fin des travaux.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Peut-on choisir la couleur de la façade ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, nous proposons un large choix de couleurs. Cependant, à Paris, certaines couleurs 
                peuvent être réglementées selon le secteur. Nous vous conseillons sur les choix autorisés.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-10" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Que faire si ma façade présente des fissures importantes ?
              </AccordionTrigger>
              <AccordionContent>
                Les fissures doivent être analysées par un expert. Si elles sont structurelles, des travaux 
                de consolidation peuvent être nécessaires avant le ravalement. Nous effectuons un diagnostic 
                complet lors de la visite.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Besoin d'un Ravalement de Façade à Paris ?</h2>
          <p className="text-xl mb-8">
            Obtenez votre devis gratuit sous 48h. Intervention rapide sur Paris et Île-de-France.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg"
              onClick={() => onNavigate('contact')}
              className="bg-white text-orange-600 hover:bg-gray-100"
            >
              Demander un Devis
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => {
                const phone = document.createElement('a');
                phone.href = 'tel:+33177997286';
                phone.click();
              }}
            >
              <Phone className="mr-2 h-5 w-5" />
              01 77 99 72 86
            </Button>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl mb-6 text-center">Services Complémentaires</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              variant="outline"
              onClick={() => onNavigate('isolation-thermique')}
            >
              Isolation Thermique par l'Extérieur
            </Button>
            <Button 
              variant="outline"
              onClick={() => onNavigate('peinture-interieure')}
            >
              Peinture Intérieure
            </Button>
            <Button 
              variant="outline"
              onClick={() => onNavigate('echafaudage')}
            >
              Location Échafaudage
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
