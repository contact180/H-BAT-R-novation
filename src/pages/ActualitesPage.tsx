import React from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { SEOHead } from '../components/SEOHead';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface ActualitesPageProps {
  onNavigate: (page: string) => void;
}

export function ActualitesPage({ onNavigate }: ActualitesPageProps) {
  const articles = [
    {
      title: 'MaPrimeRénov\' 2025 : Les Nouveautés à Connaître',
      excerpt: 'Découvrez les changements majeurs de MaPrimeRénov\' en 2025 et comment en bénéficier pour vos travaux d\'isolation.',
      date: '1 Novembre 2025',
      author: 'Équipe H-BAT',
      category: 'Aides Financières',
image: 'https://lh3.googleusercontent.com/d/1UzaDFph0QkCFZb8nHAwsGSffhUxyIZmf=w1000'
    },
    {
      title: 'Ravalement Obligatoire à Paris : Ce Que Dit la Loi en 2025',
      excerpt: 'L\'obligation de ravalement tous les 10 ans à Paris : démarches, sanctions et conseils pour être en règle.',
      date: '25 Octobre 2025',
      author: 'Équipe H-BAT',
      category: 'Réglementation',
      image: ' https://lh3.googleusercontent.com/d/1PjU7ZY3i3SRyzFV9UtQB9wtSSi2W9fCu=w1080'
    },
    {
      title: 'Isolation Thermique : ROI et Économies d\'Énergie',
      excerpt: 'Combien pouvez-vous économiser avec une ITE ? Analyse chiffrée du retour sur investissement.',
      date: '18 Octobre 2025',
      author: 'Expert Énergie',
      category: 'Conseils',
      image: 'https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVybWFsJTIwaW5zdWxhdGlvbiUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjE5NjUzMDF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Guide : Choisir la Bonne Peinture Intérieure',
      excerpt: 'Mat, satiné ou brillant ? Découvrez quelle finition choisir pour chaque pièce de votre logement.',
      date: '10 Octobre 2025',
      author: 'Équipe H-BAT',
      category: 'Guide Pratique',
      image: ' https://lh3.googleusercontent.com/d/1a7IkoN-_IcmO5x_hH1jKmlZYwZWub1MN=w1000'
    },
    {
      title: 'Ravalement ou Nettoyage de Façade : Comment Choisir ?',
      excerpt: 'Les critères pour déterminer si votre façade nécessite un simple nettoyage ou un ravalement complet.',
      date: '2 Octobre 2025',
      author: 'Expert Façades',
      category: 'Conseils',
      image: 'https://lh3.googleusercontent.com/d/1a5jLnjFXaYcj203iC-l1Z_VMsKN5t3fF=w1080'
    },
    {
      title: 'Copropriété : Organiser un Vote pour des Travaux',
      excerpt: 'Syndics : comment présenter et faire voter un projet de ravalement en assemblée générale.',
      date: '20 Septembre 2025',
      author: 'Conseiller Copropriété',
      category: 'Syndics',
      image: 'https://images.unsplash.com/photo-1758518730384-be3d205838e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMGhhbmRzaGFrZXxlbnwxfHx8fDE3NjE5NjcxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <>
      <SEOHead
        title="Blog Rénovation H-BAT | Conseils & Actualités Paris"
        description="Actualités, conseils et guides pratiques sur la rénovation : ravalement, isolation, aides MaPrimeRénov', réglementation à Paris."
        canonical="https://www.hbatrenovation.com/actualites"
      />

      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl mb-6">Actualités & Conseils</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Restez informé des dernières actualités en rénovation, aides financières et réglementations à Paris
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button variant="outline">Tous les articles</Button>
            <Button variant="outline">Aides Financières</Button>
            <Button variant="outline">Réglementation</Button>
            <Button variant="outline">Conseils</Button>
            <Button variant="outline">Guides</Button>
          </div>

          {/* Featured Article */}
          <Card className="mb-12 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-96 lg:h-auto">
                <ImageWithFallback
                  src={articles[0].image}
                  alt={articles[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm">
                  À la Une
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="inline-block bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-sm w-fit mb-4">
                  {articles[0].category}
                </span>
                <h2 className="text-3xl mb-4">{articles[0].title}</h2>
                <p className="text-lg text-gray-600 mb-6">{articles[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{articles[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{articles[0].author}</span>
                  </div>
                </div>
                <Button className="bg-blue-900 hover:bg-blue-800 w-fit" onClick={() => onNavigate('news')}>
                  Lire l'article <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Other Articles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article) => (
              <Card key={article.title} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-blue-900 text-white px-3 py-1 rounded-full text-xs">
                    {article.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-3 line-clamp-2">{article.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3 text-sm">{article.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <Button variant="link" className="p-0 text-blue-900" onClick={() => onNavigate('news')}>
                    Lire la suite <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Charger Plus d'Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Restez Informé</h2>
          <p className="text-gray-600 mb-8">
            Recevez nos derniers articles et conseils en rénovation directement dans votre boîte mail
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded-lg border"
            />
            <Button className="bg-blue-900 hover:bg-blue-800">
              S'abonner
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
