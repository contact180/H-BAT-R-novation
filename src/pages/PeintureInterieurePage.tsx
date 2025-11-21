import React from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { SEOHead } from '../components/SEOHead';
import { Check, Phone, Palette, Paintbrush, Droplet, Star } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

interface PeintureInterieurePageProps {
  onNavigate: (page: string) => void;
}

export function PeintureInterieurePage({ onNavigate }: PeintureInterieurePageProps) {
  const services = [
    'Peinture murs et plafonds',
    'Préparation des supports (enduit, ponçage)',
    'Peinture boiseries et radiateurs',
    'Pose de revêtements muraux',
    'Finitions décoratives (effets, stucco)',
    'Protection des sols et mobilier'
  ];

  const finishes = [
    { name: 'Mat', desc: 'Aspect velouté, cache les imperfections', icon: Droplet },
    { name: 'Satiné', desc: 'Facile d\'entretien, idéal pièces de vie', icon: Star },
    { name: 'Brillant', desc: 'Résistant à l\'humidité, effet lumineux', icon: Paintbrush },
  ];

  return (
    <>
      <SEOHead
        title="Peinture Intérieure Paris | Peintre Professionnel - H-BAT"
        description="Entreprise de peinture intérieure à Paris. Devis gratuit, finitions impeccables, respect des délais. Peintre qualifié RGE. ☎ 01 77 99 72 86"
        canonical="https://www.hbatrenovation.com/services/peinture-interieure"
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-purple-900 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-10 h-10" />
              <span className="text-lg text-purple-200">Service Premium</span>
            </div>
            <h1 className="text-5xl mb-6">
              Peinture Intérieure Professionnelle à Paris
            </h1>
            <p className="text-xl text-purple-100 mb-8">
              Donnez vie à vos espaces avec nos services de peinture intérieure. 
              Finitions impeccables, large choix de couleurs, respect de vos délais.
            </p>
            <Button 
              size="lg"
              onClick={() => onNavigate('contact')}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Devis Gratuit sous 24h
            </Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl mb-6">Nos Prestations de Peinture</h2>
              <p className="text-lg text-gray-600 mb-6">
                Que ce soit pour rafraîchir un appartement, rénover des bureaux ou peindre 
                une maison complète, notre équipe de peintres qualifiés assure un travail soigné.
              </p>

              <div className="space-y-3 mb-8">
                {services.map((service) => (
                  <div key={service} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-xl mb-3">Peintures Écologiques</h3>
                <p className="text-gray-700">
                  Nous utilisons des <strong>peintures basse émission (A+)</strong> sans 
                  solvants nocifs, idéales pour les chambres d'enfants et personnes sensibles.
                </p>
              </div>
            </div>

            <div className="relative h-96 lg:h-auto rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1632489753406-52689c507a83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMHBhaW50aW5nJTIwd2FsbHN8ZW58MXx8fHwxNzYxOTY3MTA5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Peinture intérieure à Paris - H-BAT Rénovation spécialiste peinture appartement et maison"
                width={1000}
                height={750}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Finitions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Types de Finitions</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {finishes.map((finish) => (
              <Card key={finish.name} className="p-6 text-center hover:shadow-xl transition-shadow">
                <finish.icon className="w-12 h-12 mx-auto mb-4 text-purple-900" />
                <h3 className="text-xl mb-3">{finish.name}</h3>
                <p className="text-gray-600">{finish.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Prix */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Tarifs Peinture Intérieure</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6">
              <h3 className="text-xl mb-3">Murs</h3>
              <div className="text-3xl text-purple-900 mb-2">15-20€</div>
              <div className="text-gray-600 mb-4">par m²</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Préparation basique</li>
                <li>• 2 couches peinture</li>
                <li>• Finition mate ou satinée</li>
              </ul>
            </Card>

            <Card className="p-6 border-2 border-purple-900">
              <h3 className="text-xl mb-3">Plafonds</h3>
              <div className="text-3xl text-purple-900 mb-2">20-25€</div>
              <div className="text-gray-600 mb-4">par m²</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Ponçage et enduit</li>
                <li>• 2 couches peinture</li>
                <li>• Finition impeccable</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl mb-3">Boiseries</h3>
              <div className="text-3xl text-purple-900 mb-2">25-30€</div>
              <div className="text-gray-600 mb-4">par ml</div>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Portes et fenêtres</li>
                <li>• Plinthes et encadrements</li>
                <li>• Finition laquée</li>
              </ul>
            </Card>
          </div>

          <p className="text-center text-gray-600">
            *Prix indicatifs TTC. Devis personnalisé gratuit selon surface et état.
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
                Combien de temps pour peindre un appartement ?
              </AccordionTrigger>
              <AccordionContent>
                Pour un appartement de 50-70m², comptez 3-5 jours selon l'état des supports 
                et le nombre de pièces. Nous établissons un planning précis lors du devis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Faut-il vider les pièces avant les travaux ?
              </AccordionTrigger>
              <AccordionContent>
                Idéalement, les pièces doivent être vidées. Si ce n'est pas possible, nous 
                protégeons et déplaçons les meubles au centre de la pièce avec bâches de protection.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quelle est la garantie sur vos travaux de peinture ?
              </AccordionTrigger>
              <AccordionContent>
                Nous offrons une garantie de parfait achèvement d'1 an sur tous nos travaux 
                de peinture intérieure. Satisfaction garantie.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Utilisez-vous des peintures sans odeur ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, nous proposons des peintures A+ faible émission de COV, sans odeur forte, 
                permettant de réintégrer rapidement les lieux.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quel est le prix au m² pour une peinture intérieure ?
              </AccordionTrigger>
              <AccordionContent>
                Le prix varie entre 15€ et 35€ HT/m² selon l'état des murs, le nombre de couches, 
                et les finitions souhaitées. Un devis personnalisé est nécessaire pour un tarif précis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Faut-il préparer les murs avant la peinture ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, la préparation est essentielle pour un résultat durable. Nous effectuons le rebouchage 
                des fissures, le ponçage, et l'application d'une sous-couche si nécessaire. Tout est inclus 
                dans notre devis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Peut-on peindre sur du papier peint ?
              </AccordionTrigger>
              <AccordionContent>
                Il est préférable de retirer le papier peint pour un résultat optimal. Si le papier est 
                en bon état et adhère bien, une peinture spéciale peut être appliquée, mais le résultat 
                sera moins durable.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Combien de couches de peinture sont nécessaires ?
              </AccordionTrigger>
              <AccordionContent>
                Généralement 2 couches sont nécessaires pour un résultat uniforme et durable. Pour un changement 
                de couleur foncée vers claire, 3 couches peuvent être nécessaires. Nous adaptons selon le support.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Travaillez-vous le week-end ?
              </AccordionTrigger>
              <AccordionContent>
                Nous travaillons du lundi au vendredi. Les travaux le week-end sont possibles sur demande 
                pour un supplément, en respectant les réglementations sur les nuisances sonores.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Un Projet de Peinture à Paris ?</h2>
          <p className="text-xl mb-8">
            Demandez votre devis gratuit. Intervention rapide sur Paris et Île-de-France.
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
    </>
  );
}
