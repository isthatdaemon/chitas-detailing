import React from 'react';
import { Check } from 'lucide-react';
import { IMAGES } from '../data/images';

export default function About({ t, isDark }) {
  return (
    <section
      id="about"
      className={`py-16 sm:py-24 transition-colors duration-300 ${isDark ? 'bg-neutral-950' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-6">
          <h2
            className={`text-3xl sm:text-4xl font-extrabold leading-[1.15] tracking-tight ${
              isDark ? 'text-white' : 'text-neutral-950'
            }`}
          >
            {t.about.title}
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
            {t.about.desc}
          </p>

          <ul className="space-y-3.5 pt-2">
            {t.about.checklist.map((item) => (
              <li
                key={item}
                className={`flex items-center gap-3 text-sm font-bold ${
                  isDark ? 'text-neutral-100' : 'text-neutral-900'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-[#FF3B00]/15 text-[#FF3B00] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="pt-4 flex items-center gap-4">
            <div className="flex -space-x-2.5">
              {t.about.initials.map((init, i) => (
                <span
                  key={init}
                  className={`w-10 h-10 rounded-full border-2 border-neutral-900 flex items-center justify-center text-xs font-bold text-white shadow-sm ${
                    i === 0 ? 'bg-neutral-700' : i === 1 ? 'bg-[#FF3B00]' : 'bg-emerald-600'
                  }`}
                >
                  {init}
                </span>
              ))}
            </div>
            <div className="leading-tight">
              <div className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-neutral-950'}`}>
                {t.about.clientsTitle}
              </div>
              <div className="text-xs font-semibold text-[#FF3B00]">{t.about.clientsSub}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div
            className={`rounded-[2rem] overflow-hidden shadow-xl border ${
              isDark ? 'border-neutral-800 bg-neutral-900' : 'border-neutral-100 bg-neutral-100'
            }`}
          >
            <img
                loading="lazy"
                decoding="async"
              src={IMAGES.featureWash}
              alt={t.about.title}
              className="w-full h-[360px] sm:h-[460px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
