import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LANGUAGE_OPTIONS, SITE_ASSETS, TRANSLATIONS } from '../data/translations';
import { Language } from '../types';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

const FLAG_NAMES: Record<Language, string> = {
  ar: 'العربية',
  en: 'English',
  fr: 'Français',
};

function FlagIcon({ code }: { code: Language }) {
  if (code === 'en') {
    return (
      <svg
        viewBox="0 0 60 40"
        aria-hidden="true"
        className="w-[22px] h-[15px] rounded-[2px] shrink-0 block"
      >
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0 L60 40 M60 0 L0 40" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M0 0 L60 40 M60 0 L0 40" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0 V40 M0 20 H60" stroke="#FFFFFF" strokeWidth="12" />
        <path d="M30 0 V40 M0 20 H60" stroke="#C8102E" strokeWidth="7" />
      </svg>
    );
  }

  if (code === 'fr') {
    return (
      <svg
        viewBox="0 0 60 40"
        aria-hidden="true"
        className="w-[22px] h-[15px] rounded-[2px] shrink-0 block"
      >
        <rect width="20" height="40" x="0" fill="#002395" />
        <rect width="20" height="40" x="20" fill="#FFFFFF" />
        <rect width="20" height="40" x="40" fill="#ED2939" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden="true"
      className="w-[22px] h-[15px] rounded-[2px] shrink-0 block"
    >
      <rect width="60" height="40" fill="#006C35" />
      <path
        d="M15 15.5 C17 12.5 20 12.5 21.5 15.5 C23 12.5 25.5 13 27 15.5 L29.5 15.5 M31.5 12 V16.5 M34 14.5 C36 12.5 39 13 40.5 15.5 C42 13 44 13.5 45 15.5 M18 18.2 H42"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 25.5 H42 L45 24 L42 26.8 H18 L15.5 28 Z M38 23.5 V27.5"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems = [
    { href: '#services', label: TRANSLATIONS.nav.services[lang] },
    { href: '#tools', label: TRANSLATIONS.nav.tools[lang] },
    { href: '#process', label: TRANSLATIONS.nav.process[lang] },
    { href: '#contact', label: TRANSLATIONS.nav.contact[lang] },
  ];

  const whatsappGreeting = encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً فريق IKRAMOVA INVEST، أرغب في الاستفسار عن خدمات الاستيراد والشحن.'
      : lang === 'fr'
        ? 'Bonjour l’équipe IKRAMOVA INVEST, je souhaite me renseigner sur vos services d’importation et de fret.'
        : 'Hello IKRAMOVA INVEST team, I would like to inquire about your import and freight services.'
  );

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-[1256px] mx-auto flex items-center justify-center gap-2 sm:gap-3">
        <div
          className={`pointer-events-auto flex-1 min-w-0 max-w-[1200px] px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 md:gap-8 rounded-2xl border backdrop-blur-xl transition-colors duration-200 ${
            scrolled
              ? 'bg-[#BFB9AE]/90 border-stone-500/45 shadow-lg'
              : 'bg-[#121B22]/38 border-black/25 shadow-lg'
          }`}
        >
          <a
            href="#top"
            className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-sm sm:text-lg font-bold tracking-tight text-black whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9A6E3A] rounded-sm"
          >
            <BrandMark size="sm" onDark={false} />
            <span className="text-black">{TRANSLATIONS.brand}</span>
          </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-black">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 text-black border-b-2 border-transparent hover:border-[#9A6E3A] hover:text-black transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#9A6E3A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center gap-2"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                aria-label={FLAG_NAMES[opt.code]}
                aria-pressed={lang === opt.code}
                title={FLAG_NAMES[opt.code]}
                className={`p-0.5 transition-all duration-150 shrink-0 cursor-pointer flex items-center justify-center ${
                  lang === opt.code
                    ? 'opacity-100 scale-105'
                    : 'opacity-55 hover:opacity-100'
                }`}
              >
                <FlagIcon code={opt.code} />
              </button>
            ))}
          </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/20 text-black hover:bg-black/10 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <a
          href={`https://wa.me/213558712714?text=${whatsappGreeting}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={TRANSLATIONS.contact.whatsappLabel[lang]}
          title={TRANSLATIONS.contact.whatsappLabel[lang]}
          className="pointer-events-auto shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] overflow-hidden shadow-lg hover:scale-105 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6E3A]"
        >
          <img
            src={SITE_ASSETS.whatsappIcon}
            alt="WhatsApp"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.58]"
          />
        </a>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto md:hidden max-w-[1200px] mx-auto mt-2 rounded-2xl border border-stone-300/80 bg-[#F8F7F4]/95 backdrop-blur-xl px-4 py-4 space-y-1.5 shadow-xl">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-black hover:bg-black/8 hover:text-black"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-4 py-2.5 mt-2 rounded-lg text-sm font-semibold text-white bg-[#9A6E3A] hover:bg-[#7D572B]"
          >
            {TRANSLATIONS.nav.requestQuote[lang]}
          </a>
        </div>
      )}
    </header>
  );
}
