import { Star } from 'lucide-react';

export default function Reviews({ t, isDark }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className={`text-xs font-bold ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
            {t.reviews.eyebrow}
          </span>
          <h2 className={`mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-neutral-950'}`}>
            {t.reviews.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.reviews.items.map((rev) => (
            <div
              key={rev.id}
              className={`rounded-3xl p-7 flex flex-col justify-between gap-6 border ${
                rev.highlighted
                  ? isDark
                    ? 'bg-neutral-900 border-neutral-700'
                    : 'bg-neutral-100 border-neutral-200'
                  : isDark
                  ? 'bg-neutral-900/60 border-neutral-800'
                  : 'bg-white border-neutral-200/80'
              }`}
            >
              <div>
                <div className="flex items-center gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
                  {rev.text}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white ${rev.color}`}>
                  {rev.initials}
                </span>
                <div className="leading-tight">
                  <div className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-neutral-950'}`}>
                    {rev.name}
                  </div>
                  <div className={`text-xs font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    {rev.car}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
