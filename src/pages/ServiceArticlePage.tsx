import React, { useEffect, useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Phone, Mail, Calendar, Tag, ArrowLeft, Check, Award, Users, Clock, Euro } from 'lucide-react';
import { getArticleById } from '../utils/articleStorage';
import { StoredArticle } from '../utils/articleStorage';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ServiceArticlePageProps {
  onNavigate: (page: string) => void;
  articleId?: string;
}

export function ServiceArticlePage({ onNavigate, articleId }: ServiceArticlePageProps) {
  const [article, setArticle] = useState<StoredArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!articleId) {
      setLoading(false);
      return;
    }

    // Get article from storage
    const foundArticle = getArticleById(articleId);
    
    if (foundArticle) {
      setArticle(foundArticle);
    }
    
    setLoading(false);
  }, [articleId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de l'article...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl mb-4">Article non trouvé</h1>
          <Button onClick={() => onNavigate('news')} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux actualités
          </Button>
        </div>
      </div>
    );
  }

  const getServicePageRoute = (category: string): string => {
    const routes: Record<string, string> = {
      'ravalement': 'ravalement-facade',
      'peinture': 'peinture-interieure',
      'isolation': 'isolation-thermique',
      'echafaudage': 'echafaudage',
      'services': 'services'
    };
    return routes[category] || 'services';
  };

  const getServiceName = (category: string): string => {
    const names: Record<string, string> = {
      'ravalement': 'Ravalement de Façade',
      'peinture': 'Peinture Intérieure',
      'isolation': 'Isolation Thermique',
      'echafaudage': 'Échafaudage',
      'services': 'Nos Services'
    };
    return names[category] || 'Service';
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <>
      <SEOHead
        title={`${article.title} | H-BAT Rénovation Paris`}
        description={article.description}
        canonical={`https://www.hbatrenovation.com/service-article/${article.id}`}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button
            onClick={() => onNavigate('news')}
            variant="ghost"
            className="text-white hover:bg-white/10 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux actualités
          </Button>
          
          <div className="max-w-4xl">
            <Badge className="bg-orange-500 text-white mb-4">
              <Tag className="w-3 h-3 mr-1" />
              {getServiceName(article.category)}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{article.title}</h1>
            <div className="flex items-center gap-4 text-blue-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(article.date)}</span>
              </div>
              {article.source && (
                <>
                  <span>•</span>
                  <span>{article.source}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Company Information Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl mb-4">
                  H-BAT <span className="text-orange-500">Rénovation</span>
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Expert en rénovation à Paris depuis 2019, H-BAT Rénovation accompagne 
                  particuliers, syndics et professionnels dans leurs projets de rénovation.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Certification RGE Qualibat</p>
                      <p className="text-sm text-gray-600">Reconnue par l'État pour l'éligibilité aux aides</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">15+ années d'expérience</p>
                      <p className="text-sm text-gray-600">Équipe de professionnels qualifiés</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Devis sous 24h</p>
                      <p className="text-sm text-gray-600">Réponse rapide et professionnelle</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Euro className="w-5 h-5 text-blue-900 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Aides MaPrimeRénov'</p>
                      <p className="text-sm text-gray-600">Accompagnement complet pour vos dossiers</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={() => onNavigate('contact')}
                    className="bg-blue-900 hover:bg-blue-800"
                  >
                    Demander un Devis
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      const phone = document.createElement('a');
                      phone.href = 'tel:+33177997286';
                      phone.click();
                    }}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    01 77 99 72 86
                  </Button>
                </div>
              </div>

              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              {article.description}
            </p>
            
            {article.content ? (
              <div 
                dangerouslySetInnerHTML={{ __html: article.content }}
                className="article-content"
              />
            ) : (
              <div className="space-y-4">
                <p className="text-gray-700">
                  H-BAT Rénovation continue d'innover dans le domaine de la rénovation à Paris. 
                  Notre expertise en {getServiceName(article.category).toLowerCase()} nous permet 
                  d'offrir des solutions adaptées à tous vos besoins.
                </p>
                
                <h3 className="text-2xl font-semibold mt-8 mb-4">Pourquoi choisir H-BAT Rénovation ?</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Certification RGE Qualibat pour l'éligibilité aux aides de l'État</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>15+ années d'expérience dans la rénovation à Paris</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Garantie décennale sur tous nos chantiers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>485+ chantiers réalisés avec satisfaction client</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Devis gratuit sous 24h</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Service Images Gallery - Before/After */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Nos Réalisations - {getServiceName(article.category)}
          </h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Découvrez nos transformations avant/après pour ce type de projet
          </p>
          
          {/* Before/After Gallery */}
          <div className="grid md:grid-cols-2 gap-8">
            {article.category === 'peinture' ? (
              <>
                {/* Before/After Pair 1 */}
                <Card className="overflow-hidden shadow-lg">
                  <div className="grid grid-cols-2 gap-0">
                    <div className="relative h-64">
                      <ImageWithFallback
                        src="https://lh3.googleusercontent.com/d/1ws84RBJIUCffTPYWkgcznHVcF4lQtL24=w1000"
                        alt="Avant - Peinture Intérieure"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-center py-2 text-sm font-semibold">
                        AVANT
                      </div>
                    </div>
                    <div className="relative h-64">
                      <ImageWithFallback
                        src="https://lh3.googleusercontent.com/d/1A48bFu19Na0A9HzkRHdSijpbIC8u18XH=w1000"
                        alt="Après - Peinture Intérieure"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-green-600 bg-opacity-80 text-white text-center py-2 text-sm font-semibold">
                        APRÈS
                      </div>
                    </div>
                  </div>
                </Card>
                {/* Add more before/after pairs here when you have the URLs */}
              </>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>Les réalisations avant/après pour ce service seront ajoutées prochainement.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Intéressé par {getServiceName(article.category)} ?</h2>
          <p className="text-xl mb-8">
            Contactez-nous pour un devis gratuit sous 24h. Nos experts vous conseillent.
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
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => onNavigate(getServicePageRoute(article.category))}
            >
              En savoir plus sur {getServiceName(article.category)}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

