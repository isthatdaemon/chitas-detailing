import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';

export default function Showcase({ t, isDark, onOpenContact }) {
  return (
    <section id="showcase" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h2
            className={`text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight ${
              isDark ? 'text-white' : 'text-neutral-950'
            }`}
          >
            {t.showcase.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.showcase.cards.map((card) => (
            <button
              key={card.id}
              onClick={() => onOpenContact(`${card.title} (${card.price})`)}
              className={`group relative aspect-[3/4] rounded-3xl overflow-hidden bg-neutral-900 text-left shadow-md hover:shadow-xl transition-all duration-300 border ${
                isDark ? 'border-neutral-800' : 'border-transparent'
              }`}
            >
              <img
                loading="lazy"
                decoding="async"
                src={IMAGES[card.imageKey]}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white text-neutral-950 text-[11px] font-bold shadow-sm">
                {card.tag}
              </span>
              <div className="absolute bottom-5 left-5 right-5">
                <div className="text-white text-xl sm:text-2xl font-black uppercase leading-tight tracking-tight">
                  {card.title}
                </div>
                <div className="mt-2 flex items-center justify-between text-xs font-semibold text-white/85">
                  <span>{card.price}</span>
                  <span className="inline-flex items-center gap-1 text-white group-hover:translate-x-1 transition-transform">
                    {t.showcase.bookCta} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
