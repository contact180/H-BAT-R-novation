import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { RavalementFacadePage } from './pages/RavalementFacadePage';
import { PeintureInterieurePage } from './pages/PeintureInterieurePage';
import { IsolationThermiquePage } from './pages/IsolationThermiquePage';
import { EchafaudagePage } from './pages/EchafaudagePage';
import { ContactPage } from './pages/ContactPage';
import { EstimationPage } from './pages/EstimationPage';
import { RealisationsPage } from './pages/RealisationsPage';
import { ActualitesPage } from './pages/ActualitesPage';
import { NewsPage } from './pages/NewsPage';
import { ServiceArticlePage } from './pages/ServiceArticlePage';
import { ParticuliersPage, SyndicsPage, ProfessionnelsPage, ClientsOverviewPage } from './pages/ClientsPages';

// Importer les fonctions de démonstration (disponibles dans la console)
// Temporarily disabled to debug white screen
// import './utils/globalDemo';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    // Handle service article pages (service-article-{articleId})
    if (currentPage.startsWith('service-article-')) {
      const articleId = currentPage.replace('service-article-', '');
      return <ServiceArticlePage onNavigate={navigate} articleId={articleId} />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'ravalement-facade':
        return <RavalementFacadePage onNavigate={navigate} />;
      case 'peinture-interieure':
        return <PeintureInterieurePage onNavigate={navigate} />;
      case 'isolation-thermique':
        return <IsolationThermiquePage onNavigate={navigate} />;
      case 'echafaudage':
        return <EchafaudagePage onNavigate={navigate} />;
      case 'particuliers':
        return <ParticuliersPage onNavigate={navigate} />;
      case 'syndics':
        return <SyndicsPage onNavigate={navigate} />;
      case 'professionnels':
        return <ProfessionnelsPage onNavigate={navigate} />;
      case 'realisations':
        return <RealisationsPage onNavigate={navigate} />;
      case 'news':
        return <NewsPage onNavigate={navigate} />;
      case 'actualites':
        return <ActualitesPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'estimation':
        return <EstimationPage onNavigate={navigate} />;
      case 'clients':
        return <ClientsOverviewPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={navigate} />
      <main>
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
      <Chatbot />
    </div>
  );
}

// Placeholder page for services/clients overview
function ComingSoonPage({ title, onNavigate }: { title: string; onNavigate: (page: string) => void }) {
  const titles = {
    'services': 'Nos Services',
    'clients': 'Nos Clients'
  };

  return (
    <div className="py-20 px-4 text-center">
      <h1 className="text-4xl mb-4">{titles[title as keyof typeof titles] || title}</h1>
      <p className="text-xl text-gray-600 mb-8">Page en construction</p>
      <button onClick={() => onNavigate('home')} className="text-blue-900 hover:underline">
        Retour à l'accueil
      </button>
    </div>
  );
  
}
