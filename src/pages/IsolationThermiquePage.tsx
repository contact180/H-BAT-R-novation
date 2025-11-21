import React from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { SEOHead } from '../components/SEOHead';
import { Check, Phone, ThermometerSun, Euro, Award, TrendingDown } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

interface IsolationThermiquePageProps {
  onNavigate: (page: string) => void;
}

export function IsolationThermiquePage({ onNavigate }: IsolationThermiquePageProps) {
  const avantages = [
    { icon: TrendingDown, title: 'Jusqu\'à 30% d\'économies', desc: 'Réduction significative de votre facture énergétique' },
    { icon: ThermometerSun, title: 'Confort thermique', desc: 'Température stable été comme hiver' },
    { icon: Euro, title: 'MaPrimeRénov\' 2025', desc: 'Jusqu\'à 75% de prise en charge des travaux' },
    { icon: Award, title: 'Certification RGE', desc: 'Garantie qualité et accès aux aides' },
  ];

  const services = [
    'Isolation thermique par l\'extérieur (ITE)',
    'Pose d\'enduit isolant',
    'Bardage isolant (bois, composite)',
    'Traitement des ponts thermiques',
    'Déclaration préalable en mairie',
    'Accompagnement aides financières'
  ];

  return (
    <>
      <SEOHead
        title="Isolation Thermique Extérieure Paris | ITE RGE - H-BAT"
        description="Spécialiste ITE à Paris. Certification RGE, éligible MaPrimeRénov' 2025. Jusqu'à 75% d'aides. Devis gratuit ☎ 01 77 99 72 86"
        canonical="https://www.hbatrenovation.com/services/isolation-thermique-exterieure"
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-green-900 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-green-600 px-4 py-2 rounded-full mb-4">
              <Award className="w-5 h-5" />
              <span>Certifié RGE Qualibat</span>
            </div>
            <h1 className="text-5xl mb-6">
              Isolation Thermique par l'Extérieur (ITE) à Paris
            </h1>
            <p className="text-xl text-green-100 mb-8">
              Réduisez vos factures d'énergie jusqu'à 30% avec notre expertise en ITE. 
              Profitez des aides MaPrimeRénov' 2025 - jusqu'à 75% de prise en charge.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg"
                onClick={() => onNavigate('contact')}
                className="bg-orange-500 hover:bg-orange-600"
              >
                Simulation Aides Gratuite
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                En savoir plus
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Pourquoi l'Isolation Thermique par l'Extérieur ?</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {avantages.map((avantage) => (
              <Card key={avantage.title} className="p-6 text-center hover:shadow-xl transition-shadow">
                <div className="bg-green-100 p-4 rounded-full w-fit mx-auto mb-4">
                  <avantage.icon className="w-8 h-8 text-green-900" />
                </div>
                <h3 className="text-lg mb-2">{avantage.title}</h3>
                <p className="text-sm text-gray-600">{avantage.desc}</p>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl mb-6">Nos Prestations ITE</h3>
              <div className="space-y-3">
                {services.map((service) => (
                  <div key={service} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-96 lg:h-auto rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://lh3.googleusercontent.com/d/1_0UzHaYk5fyW8tHhnmiGOXPUuKkwnCzn=w1000"
                alt="Isolation thermique par l'extérieur (ITE) à Paris - H-BAT Rénovation certifié RGE"
                width={1000}
                height={750}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MaPrimeRénov */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6">MaPrimeRénov' 2025 : Profitez des Aides</h2>
              <p className="text-xl text-blue-100 mb-6">
                L'isolation thermique par l'extérieur est l'un des travaux les plus aidés par l'État. 
                Nos travaux sont éligibles à MaPrimeRénov' grâce à notre certification RGE.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                  <p className="text-2xl mb-1">Jusqu'à 75 €/m²</p>
                  <p className="text-blue-100">Pour les ménages modestes</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                  <p className="text-2xl mb-1">Jusqu'à 60 €/m²</p>
                  <p className="text-blue-100">Pour les revenus intermédiaires</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                  <p className="text-2xl mb-1">Jusqu'à 40 €/m²</p>
                  <p className="text-blue-100">Pour les revenus supérieurs</p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>Nous gérons toutes vos démarches administratives</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>Simulation gratuite du montant de vos aides</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>Possibilité de cumuler avec d'autres aides (CEE, Éco-PTZ)</span>
                </li>
              </ul>

              <Button 
                size="lg"
                onClick={() => onNavigate('contact')}
                className="bg-orange-500 hover:bg-orange-600"
              >
                Estimer Mes Aides Gratuitement
              </Button>
            </div>

            <Card className="bg-white p-8">
              <h3 className="text-2xl text-gray-900 mb-6">Exemple de Projet</h3>
              <div className="space-y-4 text-gray-700">
                <div className="flex justify-between pb-3 border-b">
                  <span>Surface à isoler</span>
                  <span className="font-semibold">100 m²</span>
                </div>
                <div className="flex justify-between pb-3 border-b">
                  <span>Coût des travaux</span>
                  <span className="font-semibold">15 000 €</span>
                </div>
                <div className="flex justify-between pb-3 border-b text-green-700">
                  <span>MaPrimeRénov'</span>
                  <span className="font-semibold">- 7 500 €</span>
                </div>
                <div className="flex justify-between pb-3 border-b text-green-700">
                  <span>CEE (Certificats d'Économie)</span>
                  <span className="font-semibold">- 2 500 €</span>
                </div>
                <div className="flex justify-between text-xl pt-3">
                  <span className="font-semibold">Reste à charge</span>
                  <span className="font-semibold text-blue-900">5 000 €</span>
                </div>
                <p className="text-sm text-gray-600 pt-3">
                  Soit seulement 33% du coût total ! Économies d'énergie : ~500€/an
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Questions Fréquentes</h2>
          
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Qu'est-ce que l'isolation thermique par l'extérieur (ITE) ?
              </AccordionTrigger>
              <AccordionContent>
                L'ITE consiste à envelopper votre bâtiment d'un isolant thermique posé sur les 
                murs extérieurs. Cette technique supprime les ponts thermiques et améliore les 
                performances énergétiques de 25 à 30%.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quelles sont les conditions pour bénéficier de MaPrimeRénov' ?
              </AccordionTrigger>
              <AccordionContent>
                Votre logement doit avoir plus de 15 ans et les travaux doivent être réalisés 
                par une entreprise RGE comme H-BAT Rénovation. Le montant dépend de vos revenus 
                et de la localisation du bien.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Combien de temps durent les travaux d'ITE ?
              </AccordionTrigger>
              <AccordionContent>
                Pour une maison individuelle, comptez 2-3 semaines. Pour un immeuble, 4-8 semaines 
                selon la surface. Nous établissons un planning détaillé lors du devis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Faut-il une autorisation pour faire une ITE ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, une déclaration préalable de travaux est obligatoire car l'ITE modifie 
                l'aspect extérieur du bâtiment. Nous nous occupons de toutes les démarches.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quel est le prix d'une ITE au m² ?
              </AccordionTrigger>
              <AccordionContent>
                Le coût varie entre 120€ et 200€ HT/m² selon le type d'isolant et la finition 
                (enduit ou bardage). Avec les aides MaPrimeRénov', le reste à charge peut être 
                divisé par 3 !
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quel isolant choisir pour une ITE ?
              </AccordionTrigger>
              <AccordionContent>
                Les isolants les plus courants sont la laine de roche, le polystyrène expansé, 
                et le polyuréthane. Le choix dépend de votre budget, des performances recherchées 
                et des contraintes techniques. Nos experts vous conseillent.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                L'ITE modifie-t-elle l'aspect extérieur du bâtiment ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, l'ITE ajoute une épaisseur d'environ 10 à 20 cm selon l'isolant. L'aspect 
                extérieur est renouvelé avec un enduit ou un bardage. C'est l'occasion de moderniser 
                votre façade.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Peut-on faire une ITE en copropriété ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, l'ITE peut être réalisée en copropriété. Une décision en assemblée générale 
                est nécessaire. Nous accompagnons les syndics dans les démarches et la coordination 
                des travaux.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Quelle est la durée de vie d'une ITE ?
              </AccordionTrigger>
              <AccordionContent>
                Une ITE bien réalisée dure 30 à 50 ans. La garantie décennale couvre les désordres 
                majeurs pendant 10 ans. L'entretien de la finition (enduit ou bardage) peut être 
                nécessaire tous les 15-20 ans.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-10" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                L'ITE est-elle éligible à l'éco-PTZ ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, l'ITE est éligible à l'éco-prêt à taux zéro (éco-PTZ) sous certaines conditions. 
                Elle est également éligible à MaPrimeRénov' et aux aides de l'ANAH. Nous vous aidons 
                à monter votre dossier.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Projet d'Isolation Thermique ?</h2>
          <p className="text-xl mb-8">
            Bénéficiez de notre expertise RGE et des aides MaPrimeRénov' 2025. Simulation gratuite !
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg"
              onClick={() => onNavigate('contact')}
              className="bg-white text-orange-600 hover:bg-gray-100"
            >
              Simuler Mes Aides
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
