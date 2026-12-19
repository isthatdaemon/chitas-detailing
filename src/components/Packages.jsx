import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Packages({ t, tiers, isDark, onOpenContact }) {
  const [selectedCeramicTier, setSelectedCeramicTier] = useState('3y');
  const activeTier = tiers.find((tier) => tier.id === selectedCeramicTier) || tiers[1];

  return (
    <section id="packages" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF3B00]">
            {t.packages.eyebrow}
          </span>
          <h2 className={`mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-neutral-950'}`}>
            {t.packages.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {t.packages.items.map((pkg) => {
            const isCeramic = Boolean(pkg.isCeramic);
            const displayPrice = isCeramic ? activeTier.price : pkg.price;
            const label = isCeramic
              ? `${pkg.name} — ${activeTier.label} (${activeTier.price})`
              : `${pkg.name} (${pkg.price})`;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-[2rem] p-8 sm:p-9 flex flex-col justify-between transition ${
                  pkg.highlighted
                    ? isDark
                      ? 'bg-neutral-900 border border-neutral-700 shadow-xl lg:-my-3'
                      : 'bg-neutral-100 border border-neutral-200 shadow-lg lg:-my-3'
                    : isDark
                    ? 'bg-neutral-900/60 border border-neutral-800 shadow-sm hover:border-neutral-700'
                    : 'bg-white border border-neutral-200/80 shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`text-xl sm:text-2xl font-black uppercase tracking-tight ${isDark ? 'text-white' : 'text-neutral-950'}`}>
                      {pkg.name}
                    </h3>
                    {isCeramic && (
                      <span className="px-3 py-1 rounded-full bg-[#FF3B00] text-white text-[10px] font-bold shrink-0">
                        {t.packages.popularBadge}
                      </span>
                    )}
                  </div>

                  <div className={`mt-4 font-display text-4xl font-bold ${isDark ? 'text-white' : 'text-neutral-950'}`}>
                    {displayPrice}
                  </div>

                  <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
                    {pkg.subtitle}
                  </p>

                  {isCeramic && (
                    <div className="mt-5 space-y-2">
                      {tiers.map((tier) => {
                        const active = tier.id === selectedCeramicTier;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => setSelectedCeramicTier(tier.id)}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-left transition ${
                              active
                                ? isDark
                                  ? 'bg-white text-neutral-950 border-white shadow-sm'
                                  : 'bg-neutral-950 text-white border-neutral-950 shadow-sm'
                                : isDark
                                ? 'bg-neutral-950 text-neutral-200 border-neutral-800 hover:border-neutral-600'
                                : 'bg-white text-neutral-900 border-neutral-200 hover:border-neutral-400'
                            }`}
                          >
                            <div className="flex flex-col">
                              <span className="text-xs font-extrabold">{tier.label}</span>
                              <span
                                className={`text-[10px] mt-0.5 ${
                                  active
                                    ? isDark
                                      ? 'text-neutral-600'
                                      : 'text-white/75'
                                    : isDark
                                    ? 'text-neutral-400'
                                    : 'text-neutral-500'
                                }`}
                              >
                                {tier.detail}
                              </span>
                            </div>
                            <span
                              className={`text-sm font-black shrink-0 ${
                                active
                                  ? isDark
                                    ? 'text-[#FF3B00]'
                                    : 'text-[#FF6B3D]'
                                  : isDark
                                  ? 'text-white'
                                  : 'text-neutral-950'
                              }`}
                            >
                              {tier.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className={`my-7 h-px ${isDark ? 'bg-neutral-800' : 'bg-neutral-200'}`} />

                  <ul className="space-y-3.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-3 text-sm font-semibold ${
                          isDark ? 'text-neutral-200' : 'text-neutral-800'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isDark ? 'text-[#FF3B00]' : 'text-neutral-950'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenContact(label)}
                  className="mt-9 w-full py-3.5 rounded-full bg-[#FF3B00] hover:bg-[#e53500] text-white text-sm font-bold transition shadow-sm"
                >
                  {t.packages.chooseBtn}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
