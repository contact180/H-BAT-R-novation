import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { SEOHead } from '../components/SEOHead';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { enregistrerDevis } from '../utils/emailAutoFollowup';
import { 
  Calculator, 
  Home, 
  Euro, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Phone,
  Mail,
  FileText
} from 'lucide-react';

interface EstimationPageProps {
  onNavigate: (page: string) => void;
}

interface FormData {
  typeClient: string;
  typeTravaux: string;
  surface: number;
  etages: number;
  etat: string;
  urgence: string;
  aides: boolean;
  nom: string;
  email: string;
  telephone: string;
  ville: string;
  codePostal: string;
}

export function EstimationPage({ onNavigate }: EstimationPageProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    typeClient: '',
    typeTravaux: '',
    surface: 50,
    etages: 1,
    etat: '',
    urgence: '',
    aides: false,
    nom: '',
    email: '',
    telephone: '',
    ville: '',
    codePostal: ''
  });

  const [estimation, setEstimation] = useState<number | null>(null);

  // Calcul de l'estimation
  const calculateEstimation = () => {
    let basePrice = 0;
    let min = 0;
    let max = 0;

    switch (formData.typeTravaux) {
      case 'ravalement':
        min = 40;
        max = 100;
        basePrice = formData.surface * ((min + max) / 2);
        break;
      case 'peinture':
        min = 15;
        max = 25;
        basePrice = formData.surface * ((min + max) / 2);
        break;
      case 'isolation':
        min = 120;
        max = 200;
        basePrice = formData.surface * ((min + max) / 2);
        break;
      case 'echafaudage':
        min = 10;
        max = 25;
        basePrice = formData.surface * ((min + max) / 2);
        break;
      default:
        basePrice = 5000;
    }

    // Ajustements selon l'état
    if (formData.etat === 'mauvais') {
      basePrice *= 1.3;
    } else if (formData.etat === 'moyen') {
      basePrice *= 1.15;
    }

    // Ajustements selon l'urgence
    if (formData.urgence === 'urgent') {
      basePrice *= 1.2;
    }

    // Ajustements selon les étages
    if (formData.etages > 2) {
      basePrice *= (1 + (formData.etages - 2) * 0.1);
    }

    // Déduction si éligible aux aides
    let estimationFinale = basePrice;
    let montantAides = 0;
    
    if (formData.aides && formData.typeTravaux === 'isolation') {
      montantAides = basePrice * 0.5; // Jusqu'à 50% d'aides
      estimationFinale = basePrice - montantAides;
    }

    return {
      total: Math.round(basePrice),
      aides: Math.round(montantAides),
      final: Math.round(estimationFinale),
      min: Math.round(formData.surface * min),
      max: Math.round(formData.surface * max)
    };
  };

  const handleNext = () => {
    if (step === 3) {
      const result = calculateEstimation();
      setEstimation(result.total);
    }
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    // Enregistrer le devis et déclencher le système d'emails automatiques
    const result = calculateEstimation();
    
    try {
      const devisEnregistre = enregistrerDevis({
        nom: formData.nom,
        email: formData.email,
        telephone: formData.telephone,
        typeTravaux: formData.typeTravaux,
        estimationTotal: result.total
      });
      
      console.log('✅ Devis enregistré:', devisEnregistre.id);
      console.log('📧 Système d\'emails automatiques activé');
      
      alert(`Merci ${formData.nom} ! Votre demande de devis #${devisEnregistre.id} a été enregistrée.\n\nVous recevrez :\n✅ Un email de confirmation immédiat\n📧 Des suivis automatiques tous les 2 jours\n📞 Un appel de nos experts sous 24h\n\nConsultez la console pour voir les détails.`);
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      alert('Merci ! Nous vous contactons sous 24h avec un devis détaillé.');
    }
    
    onNavigate('home');
  };

  return (
    <>
      <SEOHead
        title="Estimation Gratuite en Ligne | Calculateur de Devis H-BAT"
        description="Obtenez une estimation gratuite et instantanée pour vos travaux de rénovation à Paris. Calculateur en ligne pour ravalement, peinture, isolation."
        canonical="https://www.hbatrenovation.com/estimation"
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-orange-500 px-4 py-2 rounded-full mb-4">
              <Calculator className="w-5 h-5" />
              <span>Estimation Instantanée</span>
            </div>
            <h1 className="text-5xl mb-6">Estimez Votre Projet en 3 Minutes</h1>
            <p className="text-xl text-blue-100">
              Obtenez une estimation gratuite et sans engagement pour vos travaux de rénovation
            </p>
          </div>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="bg-white border-b py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex items-center flex-1">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  step >= num ? 'bg-blue-900 text-white' : 'bg-gray-200 text-gray-400'
                }`}>
                  {step > num ? <CheckCircle className="w-5 h-5" /> : num}
                </div>
                {num < 4 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    step > num ? 'bg-blue-900' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className={step >= 1 ? 'text-blue-900' : 'text-gray-400'}>Projet</span>
            <span className={step >= 2 ? 'text-blue-900' : 'text-gray-400'}>Détails</span>
            <span className={step >= 3 ? 'text-blue-900' : 'text-gray-400'}>Estimation</span>
            <span className={step >= 4 ? 'text-blue-900' : 'text-gray-400'}>Contact</span>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            {/* Étape 1: Type de projet */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl mb-2">Quel est votre projet ?</h2>
                  <p className="text-gray-600">Sélectionnez le type de travaux souhaité</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { value: 'ravalement', label: 'Ravalement de Façade', desc: '40-100€/m²' },
                    { value: 'peinture', label: 'Peinture Intérieure', desc: '15-25€/m²' },
                    { value: 'isolation', label: 'Isolation Thermique ITE', desc: '120-200€/m²' },
                    { value: 'echafaudage', label: 'Location Échafaudage', desc: '10-25€/m²' }
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setFormData({ ...formData, typeTravaux: type.value })}
                      className={`p-6 border-2 rounded-lg text-left transition-all ${
                        formData.typeTravaux === type.value
                          ? 'border-blue-900 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <h3 className="text-lg mb-1">{type.label}</h3>
                      <p className="text-sm text-gray-600">{type.desc}</p>
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  <Label>Vous êtes :</Label>
                  <Select
                    value={formData.typeClient}
                    onValueChange={(value) => setFormData({ ...formData, typeClient: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez votre profil" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="particulier">Particulier</SelectItem>
                      <SelectItem value="syndic">Syndic de copropriété</SelectItem>
                      <SelectItem value="professionnel">Professionnel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Étape 2: Détails du projet */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl mb-2">Détails de votre projet</h2>
                  <p className="text-gray-600">Quelques informations pour affiner l'estimation</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Surface à traiter : {formData.surface} m²</Label>
                    <Slider
                      value={[formData.surface]}
                      onValueChange={(value) => setFormData({ ...formData, surface: value[0] })}
                      min={10}
                      max={500}
                      step={10}
                      className="mt-2"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-1">
                      <span>10 m²</span>
                      <span>500 m²</span>
                    </div>
                  </div>

                  <div>
                    <Label>Nombre d'étages</Label>
                    <Select
                      value={formData.etages.toString()}
                      onValueChange={(value) => setFormData({ ...formData, etages: parseInt(value) })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 étage (RDC)</SelectItem>
                        <SelectItem value="2">2 étages</SelectItem>
                        <SelectItem value="3">3 étages</SelectItem>
                        <SelectItem value="4">4 étages</SelectItem>
                        <SelectItem value="5">5+ étages</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>État actuel</Label>
                    <Select
                      value={formData.etat}
                      onValueChange={(value) => setFormData({ ...formData, etat: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bon">Bon état (rafraîchissement)</SelectItem>
                        <SelectItem value="moyen">État moyen (rénovation partielle)</SelectItem>
                        <SelectItem value="mauvais">Mauvais état (rénovation complète)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Délai souhaité</Label>
                    <Select
                      value={formData.urgence}
                      onValueChange={(value) => setFormData({ ...formData, urgence: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="flexible">Flexible (+ de 3 mois)</SelectItem>
                        <SelectItem value="normal">Normal (1-3 mois)</SelectItem>
                        <SelectItem value="urgent">Urgent (- d'1 mois)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.typeTravaux === 'isolation' && (
                    <div className="flex items-center space-x-2 bg-green-50 p-4 rounded-lg">
                      <Checkbox
                        id="aides"
                        checked={formData.aides}
                        onCheckedChange={(checked) => setFormData({ ...formData, aides: checked as boolean })}
                      />
                      <Label htmlFor="aides" className="cursor-pointer">
                        Je souhaite bénéficier de MaPrimeRénov' (jusqu'à 50% de réduction)
                      </Label>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Étape 3: Estimation */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <Calculator className="w-8 h-8 text-green-700" />
                  </div>
                  <h2 className="text-3xl mb-2">Votre Estimation</h2>
                  <p className="text-gray-600">Basée sur les informations fournies</p>
                </div>

                {(() => {
                  const result = calculateEstimation();
                  return (
                    <div className="space-y-4">
                      <Card className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-8 text-center">
                        <p className="text-lg mb-2">Estimation totale</p>
                        <div className="text-5xl mb-2">{result.total.toLocaleString('fr-FR')} €</div>
                        <p className="text-blue-200 text-sm">
                          Fourchette : {result.min.toLocaleString('fr-FR')} - {result.max.toLocaleString('fr-FR')} €
                        </p>
                      </Card>

                      {formData.aides && formData.typeTravaux === 'isolation' && result.aides > 0 && (
                        <Card className="bg-green-50 p-6">
                          <div className="flex items-center justify-between mb-3">
                            <span>Aides MaPrimeRénov' estimées</span>
                            <span className="text-2xl text-green-700">- {result.aides.toLocaleString('fr-FR')} €</span>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t">
                            <span className="font-semibold">Reste à charge estimé</span>
                            <span className="text-3xl text-green-700">{result.final.toLocaleString('fr-FR')} €</span>
                          </div>
                        </Card>
                      )}

                      <div className="bg-orange-50 p-6 rounded-lg">
                        <h3 className="text-lg mb-3">📋 Ce qui est inclus :</h3>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>Fournitures et matériaux de qualité</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>Main d'œuvre qualifiée</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>Protection et nettoyage du chantier</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>Garantie décennale</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg text-sm text-center">
                        <p className="text-gray-700">
                          ⚠️ Cette estimation est indicative. Un devis précis sera établi après visite technique gratuite.
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Étape 4: Coordonnées */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl mb-2">Recevez votre devis détaillé</h2>
                  <p className="text-gray-600">Nous vous contactons sous 24h pour affiner votre projet</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom complet *</Label>
                    <Input
                      id="nom"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      placeholder="Jean Dupont"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telephone">Téléphone *</Label>
                    <Input
                      id="telephone"
                      type="tel"
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      placeholder="06 12 34 56 78"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jean.dupont@email.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ville">Ville *</Label>
                    <Input
                      id="ville"
                      value={formData.ville}
                      onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
                      placeholder="Paris"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="codePostal">Code postal *</Label>
                    <Input
                      id="codePostal"
                      value={formData.codePostal}
                      onChange={(e) => setFormData({ ...formData, codePostal: e.target.value })}
                      placeholder="75013"
                    />
                  </div>
                </div>

                <Card className="bg-blue-50 p-6">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-2">Prochaines étapes :</h3>
                      <ol className="text-sm space-y-1 text-gray-700">
                        <li>1. Réception de votre estimation par email sous 5 min</li>
                        <li>2. Appel d'un expert sous 24h pour discuter de votre projet</li>
                        <li>3. Visite technique gratuite à domicile</li>
                        <li>4. Devis détaillé et personnalisé</li>
                      </ol>
                    </div>
                  </div>
                </Card>

                <div className="text-xs text-gray-500 text-center">
                  En soumettant ce formulaire, vous acceptez d'être contacté par H-BAT Rénovation. 
                  Vos données sont sécurisées et ne seront jamais partagées.
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour
                </Button>
              )}
              
              {step < 4 ? (
                <Button
                  onClick={handleNext}
                  disabled={
                    (step === 1 && (!formData.typeTravaux || !formData.typeClient)) ||
                    (step === 2 && (!formData.etat || !formData.urgence))
                  }
                  className="ml-auto bg-blue-900 hover:bg-blue-800"
                >
                  Continuer
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!formData.nom || !formData.email || !formData.telephone || !formData.ville}
                  className="ml-auto bg-orange-500 hover:bg-orange-600"
                >
                  Recevoir mon Devis Gratuit
                </Button>
              )}
            </div>
          </Card>
        </div>
      </section>

      {/* Contact rapide */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 mb-4">Vous préférez nous parler directement ?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const phone = document.createElement('a');
                phone.href = 'tel:+33123456789';
                phone.click();
              }}
            >
              <Phone className="mr-2 h-5 w-5" />
              01 23 45 67 89
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const email = document.createElement('a');
                email.href = 'mailto:contact@hbatrenovation.com';
                email.click();
              }}
            >
              <Mail className="mr-2 h-5 w-5" />
              contact@hbatrenovation.com
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
