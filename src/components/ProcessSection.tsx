import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface ProcessSectionProps {
  lang: Language;
}

export function ProcessSection({ lang }: ProcessSectionProps) {
  return (
    <section id="process" className="scroll-mt-24 py-16 sm:py-24 bg-[#F8F7F4] border-t border-stone-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#9A6E3A] mb-2">
            {TRANSLATIONS.process.kicker[lang]}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121B22]">
            {TRANSLATIONS.process.title[lang]}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {TRANSLATIONS.process.steps.map((step, index) => {
            const isSecondCard = index === 1;
            return (
              <div
                key={step.num}
                tabIndex={0}
                className="group relative overflow-hidden bg-white border border-stone-200 hover:border-[#9A6E3A]/60 focus:border-[#9A6E3A]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6E3A] rounded-xl p-6 min-h-[250px] flex flex-col justify-between transition-all duration-300 shadow-xs hover:shadow-md"
              >
                <img
                  src={step.image}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none absolute inset-0 w-full h-full object-cover ${step.imagePosition} opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100 group-focus:opacity-100 group-focus:scale-100 transition-all duration-500 ease-out`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-500 ${
                    isSecondCard
                      ? 'bg-gradient-to-t from-white/85 via-white/75 to-white/60'
                      : 'bg-gradient-to-t from-[#121B22]/85 via-[#121B22]/65 to-[#121B22]/55'
                  }`}
                />

                <div className="relative z-10">
                  <p
                    className={`font-mono-tabular text-base font-semibold transition-colors duration-300 mb-3 ${
                      isSecondCard
                        ? 'text-[#9A6E3A] group-hover:text-[#7D572B] group-focus:text-[#7D572B]'
                        : 'text-[#9A6E3A] group-hover:text-white group-focus:text-white group-hover:drop-shadow-xs'
                    }`}
                  >
                    {step.num}
                  </p>
                  <h3
                    className={`font-display text-lg font-bold transition-colors duration-300 mb-2.5 ${
                      isSecondCard
                        ? 'text-[#121B22]'
                        : 'text-[#121B22] group-hover:text-white group-focus:text-white group-hover:drop-shadow-xs'
                    }`}
                  >
                    {step.title[lang]}
                  </h3>
                  <p
                    className={`text-[15px] transition-colors duration-300 leading-relaxed ${
                      isSecondCard
                        ? 'text-[#4B5563] group-hover:text-[#121B22] group-focus:text-[#121B22] group-hover:font-medium'
                        : 'text-[#4B5563] group-hover:text-white group-focus:text-white group-hover:drop-shadow-xs'
                    }`}
                  >
                    {step.desc[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#121B22] text-white rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x md:rtl:divide-x-reverse divide-white/15">
          {TRANSLATIONS.process.metrics.map((metric) => (
            <div key={metric.value} className="pt-4 md:pt-0 md:px-6 first:pt-0 first:px-0">
              <p className="font-mono-tabular text-xl sm:text-2xl font-semibold text-[#E2C298] mb-2">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
