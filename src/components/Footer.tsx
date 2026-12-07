import { SITE_ASSETS, TRANSLATIONS } from '../data/translations';
import { Language, ToolTab } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  lang: Language;
  onSelectCapability: (tab: ToolTab) => void;
}

export function Footer({ lang, onSelectCapability }: FooterProps) {
  return (
    <footer className="relative bg-[#121B22] text-white border-t border-white/15 overflow-hidden">
      <img
        src={SITE_ASSETS.footerWorldMap}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-[center_45%] opacity-45 brightness-90 contrast-95 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#121B22]/75 via-[#121B22]/55 to-[#121B22]/85 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/20">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <BrandMark size="md" onDark />
              <p className="font-display text-lg font-bold text-white">
                {TRANSLATIONS.brand}
              </p>
            </div>
            <p className="text-sm text-[#F3EFE8] leading-relaxed max-w-md">
              {TRANSLATIONS.footer.tagline[lang]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold tracking-wider text-[#F3D9B1] mb-3">
              {TRANSLATIONS.footer.linksTitle[lang]}
            </p>
            <a
              href="#services"
              className="block text-white/90 hover:text-[#F3D9B1] transition-colors"
            >
              {TRANSLATIONS.nav.services[lang]}
            </a>
            <a
              href="#tools"
              className="block text-white/90 hover:text-[#F3D9B1] transition-colors"
            >
              {TRANSLATIONS.nav.tools[lang]}
            </a>
            <a
              href="#process"
              className="block text-white/90 hover:text-[#F3D9B1] transition-colors"
            >
              {TRANSLATIONS.nav.process[lang]}
            </a>
            <a
              href="#contact"
              className="block text-white/90 hover:text-[#F3D9B1] transition-colors"
            >
              {TRANSLATIONS.nav.contact[lang]}
            </a>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold tracking-wider text-[#F3D9B1] mb-3">
              {TRANSLATIONS.footer.servicesTitle[lang]}
            </p>
            <button
              type="button"
              onClick={() => onSelectCapability('catalog')}
              className="block text-start text-white/90 hover:text-[#F3D9B1] transition-colors cursor-pointer"
            >
              {TRANSLATIONS.capabilities.cards.apparel.title[lang]}
            </button>
            <button
              type="button"
              onClick={() => onSelectCapability('oem')}
              className="block text-start text-white/90 hover:text-[#F3D9B1] transition-colors cursor-pointer"
            >
              {TRANSLATIONS.capabilities.cards.parts.title[lang]}
            </button>
            <button
              type="button"
              onClick={() => onSelectCapability('freight')}
              className="block text-start text-white/90 hover:text-[#F3D9B1] transition-colors cursor-pointer"
            >
              {TRANSLATIONS.capabilities.cards.freight.title[lang]}
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/90">
          <p className="text-white/90">{TRANSLATIONS.footer.copyright[lang]}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[#F3D9B1] font-medium">
            <a
              href="mailto:ikramova.invest@gmail.com"
              className="hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              ikramova.invest@gmail.com
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://wa.me/213558712714"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-mono-tabular hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              (+213) 558 712 714
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
