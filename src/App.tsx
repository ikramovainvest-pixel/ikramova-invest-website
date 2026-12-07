import { useEffect, useState } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { TradeDeskSection } from './components/TradeDeskSection';
import { TRANSLATIONS } from './data/translations';
import { Language, ServiceCategory, ToolTab } from './types';

const STORAGE_KEY = 'ikramova_lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en' || saved === 'fr') {
      return saved;
    }
    const browserLang = window.navigator.language.toLowerCase();
    if (browserLang.startsWith('ar')) return 'ar';
    if (browserLang.startsWith('fr')) return 'fr';
  } catch {
    // Ignore storage access errors inside restricted iframes
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activeTab, setActiveTab] = useState<ToolTab>('freight');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('freight');
  const [attachedContext, setAttachedContext] = useState<string>('');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = TRANSLATIONS.pageTitle[lang];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', TRANSLATIONS.pageDescription[lang]);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors inside restricted iframes
    }
  }, [lang]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToTool = (tab: ToolTab) => {
    setActiveTab(tab);
    scrollToSection('tools');
  };

  const handleTransferToQuote = (category: ServiceCategory, context: string) => {
    setSelectedCategory(category);
    setAttachedContext(context);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#121B22]">
      <Navbar lang={lang} onChangeLang={setLang} />
      <main className="flex-1">
        <HeroSection
          lang={lang}
          onJumpToTool={handleJumpToTool}
          onJumpToContact={() => scrollToSection('contact')}
        />
        <CapabilitiesSection lang={lang} onSelectCapability={handleJumpToTool} />
        <TradeDeskSection
          lang={lang}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onTransferToQuote={handleTransferToQuote}
        />
        <ProcessSection lang={lang} />
        <ContactSection
          lang={lang}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          attachedContext={attachedContext}
          onClearAttachedContext={() => setAttachedContext('')}
        />
      </main>
      <Footer lang={lang} onSelectCapability={handleJumpToTool} />
    </div>
  );
}
