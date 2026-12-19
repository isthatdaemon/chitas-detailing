import { useState } from 'react';
import { ChevronDown, Clock } from 'lucide-react';
import { IMAGES } from '../data/images';

export default function Services({ t, isDark, onOpenContact }) {
  const [activeServiceId, setActiveServiceId] = useState('interior');
  const activeService = t.services.items.find((s) => s.id === activeServiceId) || t.services.items[0];

  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-neutral-950'}`}>
            {t.services.title}
          </h2>
          <p className={`mt-3 text-sm sm:text-base ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
            {t.services.subtitle}
          </p>
        </div>

        <div className={`border-t ${isDark ? 'border-neutral-800' : 'border-neutral-200'}`}>
          {t.services.items.map((service) => {
            const isActive = service.id === activeService.id;
            return (
              <div key={service.id} className={`border-b ${isDark ? 'border-neutral-800' : 'border-neutral-200'}`}>
                <button
                  onClick={() => setActiveServiceId(service.id)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group focus:outline-none"
                >
                  <span
                    className={`text-lg sm:text-2xl font-extrabold transition ${
                      isActive
                        ? isDark
                          ? 'text-white'
                          : 'text-neutral-950'
                        : isDark
                        ? 'text-neutral-400 group-hover:text-white'
                        : 'text-neutral-600 group-hover:text-neutral-950'
                    }`}
                  >
                    {service.title}
                  </span>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden sm:inline-flex text-sm font-bold text-[#FF3B00]">
                      {service.price}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                        isActive
                          ? 'bg-[#FF3B00] text-white rotate-180'
                          : isDark
                          ? 'bg-neutral-800 text-neutral-300 group-hover:bg-neutral-700'
                          : 'bg-neutral-100 text-neutral-700 group-hover:bg-neutral-200'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                {isActive && (
                  <div className="pb-8 space-y-6">
                    <div
                      className={`flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl p-5 border ${
                        isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-neutral-50 border-neutral-100'
                      }`}
                    >
                      <p className={`text-sm sm:text-base max-w-2xl leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
                        {service.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold ${
                            isDark
                              ? 'bg-neutral-800 border-neutral-700 text-neutral-200'
                              : 'bg-white border-neutral-200 text-neutral-800'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5 text-[#FF3B00]" />
                          {service.duration}
                        </span>
                        <button
                          onClick={() => onOpenContact(`${service.title} (${service.price})`)}
                          className="px-5 py-2 rounded-full bg-[#FF3B00] hover:bg-[#e53500] text-white text-xs font-bold transition shadow-sm"
                        >
                          {t.services.bookBtn} · {service.price}
                        </button>
                      </div>
                    </div>

                    <div className="rounded-[2rem] overflow-hidden shadow-xl bg-neutral-900">
                      <img
                loading="lazy"
                decoding="async"
                        src={IMAGES[service.imageKey]}
                        alt={service.title}
                        className="w-full h-[280px] sm:h-[420px] lg:h-[480px] object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stats Banner */}
        <div
          className={`mt-14 rounded-3xl px-6 py-9 sm:py-11 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x text-center border ${
            isDark
              ? 'bg-neutral-900 border-neutral-800 divide-neutral-800'
              : 'bg-neutral-100 border-transparent divide-neutral-300/70'
          }`}
        >
          {t.stats.map((stat) => (
            <div key={stat.label} className="py-4 sm:py-0">
              <div className={`font-display text-4xl sm:text-5xl font-bold ${isDark ? 'text-white' : 'text-neutral-950'}`}>
                {stat.value}
              </div>
              <div className={`mt-1.5 text-xs sm:text-sm font-semibold ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
