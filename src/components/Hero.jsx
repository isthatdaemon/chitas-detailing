import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { IMAGES } from '../data/images';

export default function Hero({ t, isDark, scrollToSection }) {
  return (
    <section id="hero" className="relative pt-8 pb-16 sm:pt-12 sm:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tagline */}
        <div className="flex flex-wrap items-center gap-3 mb-4 sm:mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF3B00] text-white text-[11px] font-bold shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            {t.hero.badge}
          </span>
          <span className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
            {t.hero.tagline}
          </span>
        </div>

        {/* Clean Headline */}
        <div className="relative z-10 text-center -mb-6 sm:-mb-12 lg:-mb-16">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-6 top-6 bottom-0 blur-3xl rounded-full ${
              isDark
                ? 'bg-gradient-to-b from-[#FF3B00]/25 via-orange-500/10 to-transparent'
                : 'bg-gradient-to-b from-sky-200/45 via-sky-300/20 to-transparent'
            }`}
          />
          <h1
            className={`relative font-display font-bold uppercase leading-[0.88] select-none text-[clamp(3.3rem,12.5vw,10.5rem)] tracking-[-0.03em] ${
              isDark ? 'text-white' : 'text-neutral-950'
            }`}
          >
            CHITA&apos;S DETAILING
          </h1>
        </div>

        {/* Hero Image + Floating Cards */}
        <div className="relative">
          <div
            className={`rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-neutral-950 shadow-2xl border ${
              isDark ? 'border-neutral-800' : 'border-neutral-200/60'
            }`}
          >
            <img
              src={IMAGES.heroPorsche}
              alt="Chita's Detailing"
              fetchPriority="high"
              decoding="async"
              className="w-full h-[340px] sm:h-[480px] lg:h-[560px] object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent rounded-[2rem] sm:rounded-[2.5rem]" />
          </div>

          <div className="relative z-20 -mt-14 sm:-mt-24 px-3 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div
              className={`lg:col-span-7 rounded-3xl p-4 sm:p-5 shadow-[0_14px_40px_rgba(0,0,0,0.22)] border flex flex-col sm:flex-row gap-4 sm:items-center ${
                isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-100'
              }`}
            >
              <div className="flex-1 space-y-3">
                <h2
                  className={`text-lg sm:text-xl font-extrabold leading-snug ${
                    isDark ? 'text-white' : 'text-neutral-950'
                  }`}
                >
                  {t.hero.cardTitle}
                </h2>
                <button
                  onClick={() => scrollToSection('about')}
                  className={`inline-flex items-center gap-2 text-xs font-bold hover:text-[#FF3B00] transition ${
                    isDark ? 'text-neutral-200' : 'text-neutral-900'
                  }`}
                >
                  {t.hero.learnMore} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="w-full sm:w-44 h-28 sm:h-32 rounded-2xl overflow-hidden shrink-0 bg-neutral-900">
                <img
                  src={IMAGES.mercedesEmblem}
                  alt="Mercedes-Benz"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div
              className={`lg:col-span-5 rounded-3xl p-5 shadow-[0_14px_40px_rgba(0,0,0,0.22)] border flex flex-col justify-between gap-4 ${
                isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-100'
              }`}
            >
              <p className={`text-xs sm:text-[13px] font-medium leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
                {t.hero.quote}
              </p>
              <div className="flex items-end justify-between gap-3">
                <div className={`font-display text-5xl font-bold leading-none ${isDark ? 'text-white' : 'text-neutral-950'}`}>
                  4.9
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <div className="flex -space-x-2">
                    {t.hero.initials.map((init, i) => (
                      <span
                        key={init}
                        className={`w-8 h-8 rounded-full border-2 border-neutral-900 flex items-center justify-center text-[10px] font-bold text-white ${
                          i === 0 ? 'bg-neutral-700' : i === 1 ? 'bg-[#FF3B00]' : 'bg-sky-600'
                        }`}
                      >
                        {init}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FF3B00] text-[#FF3B00]" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
