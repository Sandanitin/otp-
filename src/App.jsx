import { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import HomePage from './components/HomePage';
import ApproachPage from './components/ApproachPage';
import ServicesPage from './components/ServicesPage';
import TeamPage from './components/TeamPage';
import TransparencyPage from './components/TransparencyPage';
import ContactPage from './components/ContactPage';
import ApplicationForm from './components/ApplicationForm';
import Footer from './components/Footer';

function PageWrapper({ children }) {
  return (
    <div className="animate-fade-in min-h-screen pt-20 relative z-10">
      {children}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    // Default to light mode if no preference is saved
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <HeroSlider onApply={() => handleTabChange('apply')} />
            <PageWrapper>
              <HomePage onApply={() => handleTabChange('apply')} />
            </PageWrapper>
          </>
        );
      case 'approach':
        return (
          <PageWrapper>
            <ApproachPage onApply={() => handleTabChange('apply')} />
          </PageWrapper>
        );
      case 'services':
        return (
          <PageWrapper>
            <ServicesPage onApply={() => handleTabChange('apply')} />
          </PageWrapper>
        );
      case 'team':
        return (
          <PageWrapper>
            <TeamPage />
          </PageWrapper>
        );
      case 'transparency':
        return (
          <PageWrapper>
            <TransparencyPage />
          </PageWrapper>
        );
      case 'contact':
        return (
          <PageWrapper>
            <ContactPage onApply={() => handleTabChange('apply')} />
          </PageWrapper>
        );
      case 'apply':
        return (
          <PageWrapper>
            <ApplicationForm />
          </PageWrapper>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] dark:bg-[#0a0f1e] text-slate-950 dark:text-white transition-colors duration-300 relative">
      {/* Global background glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#ff8540]/5 dark:bg-[#ff8540]/3 blur-[150px]" />
      </div>

      <Navbar activeTab={activeTab} setActiveTab={handleTabChange} theme={theme} toggleTheme={toggleTheme} />

      <main className="relative z-10">
        {renderPage()}
      </main>

      <Footer setActiveTab={handleTabChange} />
    </div>
  );
}
