import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_ASSETS, TRANSLATIONS } from '../data/translations';
import { Language, ToolTab } from '../types';
import { BrandMark } from './BrandMark';

interface HeroSectionProps {
  lang: Language;
  onJumpToTool: (tab: ToolTab) => void;
  onJumpToContact: () => void;
}

export function HeroSection({
  lang,
  onJumpToTool,
  onJumpToContact,
}: HeroSectionProps) {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const ctaButtonClass =
    'inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-white bg-[#121B22]/70 hover:bg-[#121B22]/90 backdrop-blur-md border border-white/30 hover:border-[#E2C298] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C298]';

  return (
    <section
      id="top"
      className="relative bg-[#121B22] text-white overflow-hidden flex flex-col min-h-[510px] sm:min-h-[565px] lg:min-h-[610px]"
    >
      <img
        src={SITE_ASSETS.heroPort}
        alt="Container ship bow sailing at golden sunset"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-[40%_bottom] lg:object-bottom"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D151C]/72 via-[#0D151C]/28 to-transparent sm:bg-[radial-gradient(ellipse_62%_78%_at_82%_54%,rgba(12,20,28,0.62)_0%,rgba(12,20,28,0.34)_52%,transparent_84%)]"
      />

      <div className="relative z-10 w-full max-w-[1340px] mx-auto px-4 sm:px-6 pt-24 pb-20 sm:pt-24 sm:pb-24 lg:pt-24 lg:pb-28 flex-1 flex flex-col justify-end">
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          className={`w-full ml-auto mr-0 ${
            isAr ? 'max-w-[560px] lg:mr-5' : 'max-w-[505px]'
          }`}
        >
          <div className="flex items-center gap-3 mb-2.5">
            <BrandMark size="sm" onDark={true} />
            <div>
              <p className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                {TRANSLATIONS.brand}
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-[#F0D5AC] tracking-wide mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)]">
                {TRANSLATIONS.hero.metaLine[lang]}
              </p>
            </div>
          </div>

          <h1
            className="font-display font-bold tracking-tight text-white leading-[1.18] mb-2.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
            style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.15rem)' }}
          >
            {TRANSLATIONS.hero.headline[lang]}
          </h1>

          <p className="text-xs sm:text-sm font-medium text-white/95 leading-relaxed whitespace-pre-line drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]">
            {TRANSLATIONS.hero.subheadline[lang]}
          </p>
        </div>

        <div
          dir={isAr ? 'rtl' : 'ltr'}
          className={`w-full ml-auto mr-0 mt-14 sm:mt-16 lg:mt-22 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5 ${
            isAr ? 'max-w-[560px] lg:mr-5' : 'max-w-[505px]'
          }`}
        >
          <button
            type="button"
            onClick={() => onJumpToTool('freight')}
            className={ctaButtonClass}
          >
            <span>{TRANSLATIONS.hero.primaryCta[lang]}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onJumpToTool('oem')}
            className={ctaButtonClass}
          >
            {TRANSLATIONS.hero.secondaryCta[lang]}
          </button>

          <button
            type="button"
            onClick={onJumpToContact}
            className={ctaButtonClass}
          >
            {TRANSLATIONS.nav.requestQuote[lang]}
          </button>
        </div>
      </div>
    </section>
  );
}
