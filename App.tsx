
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import LawyerConnect from './components/LawyerConnect';
import Chatbot from './components/Chatbot';
import Summarizer from './components/Summarizer';
import Templates from './components/Templates';
import Vault from './components/Vault';
import Lessons from './components/Lessons';
import Guides from './components/Guides';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Smooth scroll to top when changing pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Hero onNavigate={setCurrentPage} />;
      case 'lawyers':
        return <LawyerConnect />;
      case 'chatbot':
        return <Chatbot />;
      case 'summarizer':
        return <Summarizer />;
      case 'templates':
        return <Templates />;
      case 'vault':
        return <Vault />;
      case 'lessons':
        return <Lessons />;
      case 'guides':
        return <Guides />;
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

export default App;
