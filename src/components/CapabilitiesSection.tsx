import { SITE_ASSETS, TRANSLATIONS } from '../data/translations';
import { Language, ToolTab } from '../types';

interface CapabilitiesSectionProps {
  lang: Language;
  onSelectCapability: (tab: ToolTab) => void;
}

export function CapabilitiesSection({
  lang,
  onSelectCapability,
}: CapabilitiesSectionProps) {
  const { apparel, parts, freight } = TRANSLATIONS.capabilities.cards;

  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-24 bg-[#F8F7F4]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#9A6E3A] mb-2">
            {TRANSLATIONS.capabilities.kicker[lang]}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121B22]">
            {TRANSLATIONS.capabilities.title[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article
            role="button"
            tabIndex={0}
            onClick={() => onSelectCapability('catalog')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCapability('catalog');
              }
            }}
            className="group lg:col-span-7 bg-white border border-stone-200 hover:border-[#9A6E3A]/70 hover:shadow-lg rounded-xl overflow-hidden flex flex-col sm:flex-row transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6E3A]"
          >
            <div className="sm:w-5/12 bg-stone-200 shrink-0 overflow-hidden">
              <img
                src={SITE_ASSETS.apparelCard}
                alt={apparel.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-56 sm:h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
              <div>
                <p className="font-mono-tabular text-xs font-semibold text-[#9A6E3A] mb-2">
                  {apparel.num}
                </p>
                <h3 className="font-display text-xl font-bold text-[#121B22] mb-3">
                  {apparel.title[lang]}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
                  {apparel.desc[lang]}
                </p>
                <ul className="space-y-2 text-xs text-[#2C353D] mb-6">
                  {apparel.bullets[lang].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="text-[#9A6E3A] font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <span className="self-start text-sm font-semibold text-[#9A6E3A] group-hover:text-[#7D572B] transition-colors whitespace-nowrap">
                {apparel.action[lang]}
              </span>
            </div>
          </article>

          <article
            role="button"
            tabIndex={0}
            onClick={() => onSelectCapability('oem')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCapability('oem');
              }
            }}
            className="group lg:col-span-5 bg-white border border-stone-200 hover:border-[#9A6E3A]/70 hover:shadow-lg rounded-xl overflow-hidden flex flex-col transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6E3A]"
          >
            <div className="h-48 bg-stone-900 shrink-0 overflow-hidden">
              <img
                src={SITE_ASSETS.spareParts}
                alt={parts.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
              <div>
                <p className="font-mono-tabular text-xs font-semibold text-[#9A6E3A] mb-2">
                  {parts.num}
                </p>
                <h3 className="font-display text-xl font-bold text-[#121B22] mb-3">
                  {parts.title[lang]}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed mb-4">
                  {parts.desc[lang]}
                </p>
                <ul className="space-y-1.5 text-xs text-[#2C353D] mb-6">
                  {parts.bullets[lang].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="text-[#9A6E3A] font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <span className="self-start text-sm font-semibold text-[#9A6E3A] group-hover:text-[#7D572B] transition-colors whitespace-nowrap">
                {parts.action[lang]}
              </span>
            </div>
          </article>

          <article
            role="button"
            tabIndex={0}
            onClick={() => onSelectCapability('freight')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCapability('freight');
              }
            }}
            className="group lg:col-span-12 bg-white border border-stone-200 hover:border-[#9A6E3A]/70 hover:shadow-lg rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6E3A]"
          >
            <div className="relative lg:col-span-5 bg-stone-200 h-56 lg:h-auto lg:min-h-[300px] overflow-hidden">
              <img
                src={SITE_ASSETS.freightInspection}
                alt={freight.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full lg:absolute lg:inset-0 object-cover object-[center_35%] group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono-tabular text-xs font-semibold text-[#9A6E3A] mb-2">
                  {freight.num}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#121B22] mb-3">
                  {freight.title[lang]}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed max-w-2xl mb-5">
                  {freight.desc[lang]}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#2C353D] mb-6 pt-4 border-t border-stone-100">
                  {freight.bullets[lang].map((bullet) => (
                    <div key={bullet} className="flex items-start gap-2">
                      <span className="text-[#9A6E3A] font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <span className="self-start px-5 py-2.5 text-sm font-semibold text-white bg-[#121B22] group-hover:bg-[#9A6E3A] rounded-lg transition-colors whitespace-nowrap">
                {freight.action[lang]}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
