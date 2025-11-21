import React from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { SEOHead } from '../components/SEOHead';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Check, Phone, Shield, Wrench } from 'lucide-react';

interface EchafaudagePageProps {
  onNavigate: (page: string) => void;
}

export function EchafaudagePage({ onNavigate }: EchafaudagePageProps) {
  return (
    <>
      <SEOHead
        title="Location Échafaudage Paris | Installation Sécurisée - H-BAT"
        description="Location et installation d'échafaudages à Paris. Normes de sécurité respectées, tarifs compétitifs. Devis gratuit ☎ 01 77 99 72 86"
        canonical="https://www.hbatrenovation.com/services/echafaudage"
      />

      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl mb-6">Location Échafaudage à Paris</h1>
            <p className="text-xl text-gray-300 mb-8">
              Location et installation d'échafaudages conformes aux normes de sécurité. 
              Pour tous types de chantiers : ravalement, peinture, rénovation.
            </p>
            <Button 
              size="lg"
              onClick={() => onNavigate('contact')}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Devis Gratuit
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl mb-6">Nos Services d'Échafaudage</h2>
              <div className="space-y-3 mb-8">
                {[
                  'Location échafaudage fixe et roulant',
                  'Installation par équipe qualifiée',
                  'Échafaudages conformes NF EN 12810',
                  'Dépose et enlèvement après chantier',
                  'Matériel régulièrement contrôlé',
                  'Assurance responsabilité civile incluse'
                ].map((service) => (
                  <div key={service} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-96 lg:h-auto rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
              src="https://lh3.googleusercontent.com/d/1a5jLnjFXaYcj203iC-l1Z_VMsKN5t3fF=w1000"
              alt="Location échafaudage à Paris - H-BAT Rénovation installation échafaudage sécurisé"
              width={1000}
              height={750}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12">Sécurité et Conformité</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Normes Respectées', desc: 'Conformité NF EN 12810 et R408' },
              { icon: Wrench, title: 'Installation Pro', desc: 'Équipe formée et certifiée' },
              { icon: Check, title: 'Contrôles Réguliers', desc: 'Vérifications périodiques du matériel' }
            ].map((item) => (
              <Card key={item.title} className="p-6 text-center">
                <item.icon className="w-12 h-12 mx-auto mb-4 text-gray-900" />
                <h3 className="text-xl mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </Card>
            ))}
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
                Quel type d'échafaudage choisir pour mon projet ?
              </AccordionTrigger>
              <AccordionContent>
                Le choix dépend de la hauteur, de l'accessibilité et du type de travaux. Pour un ravalement 
                de façade, un échafaudage fixe est recommandé. Pour des travaux ponctuels, un échafaudage 
                roulant peut suffire. Nos experts vous conseillent lors du devis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Faut-il une autorisation pour installer un échafaudage ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, si l'échafaudage empiète sur la voie publique, une autorisation de stationnement 
                est nécessaire. Nous nous chargeons de toutes les démarches administratives pour vous.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Combien coûte la location d'un échafaudage ?
              </AccordionTrigger>
              <AccordionContent>
                Le prix varie selon la hauteur, la surface et la durée. Comptez entre 15€ et 40€ HT/m²/mois. 
                L'installation et le démontage sont inclus. Un devis personnalisé vous sera fourni.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Combien de temps faut-il pour installer un échafaudage ?
              </AccordionTrigger>
              <AccordionContent>
                Pour un immeuble standard, l'installation prend généralement 1 à 2 jours selon la hauteur 
                et la complexité. Nous respectons les délais convenus lors du devis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                L'échafaudage est-il assuré ?
              </AccordionTrigger>
              <AccordionContent>
                Oui, tous nos échafaudages sont couverts par une assurance responsabilité civile. 
                Le matériel est également assuré contre le vol et les dégradations.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Peut-on utiliser l'échafaudage la nuit ?
              </AccordionTrigger>
              <AccordionContent>
                L'utilisation nocturne est possible avec un éclairage adapté et des mesures de sécurité 
                renforcées. Nous respectons les réglementations locales concernant les nuisances sonores.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="bg-white rounded-lg px-6">
              <AccordionTrigger className="text-left">
                Que faire en cas d'intempéries ?
              </AccordionTrigger>
              <AccordionContent>
                Nos échafaudages sont conçus pour résister aux intempéries. En cas de conditions météo 
                extrêmes, nous sécurisons le matériel. La location peut être prolongée sans frais supplémentaires.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Besoin d'un Échafaudage à Paris ?</h2>
          <p className="text-xl mb-8">
            Installation rapide, matériel certifié, tarifs compétitifs. Contactez-nous !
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
