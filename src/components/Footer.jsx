import { Facebook, Globe, MessageCircle, Phone } from 'lucide-react';

export default function Footer({ t, brand, lang, isDark, toggleLang, scrollToSection }) {
  return (
    <footer className="pb-10 px-4 sm:px-6 lg:px-8">
      <div
        className={`max-w-7xl mx-auto rounded-[2rem] px-6 sm:px-10 py-12 border ${
          isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-neutral-100 border-transparent'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <div className={`font-display text-2xl font-bold uppercase tracking-tight ${isDark ? 'text-white' : 'text-neutral-950'}`}>
              CHITA&apos;S <span className="text-[#FF3B00]">DETAILING</span>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed max-w-xs ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
              {t.footer.desc}
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={brand.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition"
                aria-label="Facebook"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={brand.messengerUrl}
                target="_blank"
                rel="noreferrer"
                className={`w-9 h-9 rounded-full border flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition ${
                  isDark ? 'bg-neutral-800 border-neutral-700 text-white' : 'bg-white border-neutral-200 text-neutral-900'
                }`}
                aria-label="Messenger"
                title="Messenger"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={brand.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={`w-9 h-9 rounded-full border flex items-center justify-center hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition ${
                  isDark ? 'bg-neutral-800 border-neutral-700 text-white' : 'bg-white border-neutral-200 text-neutral-900'
                }`}
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-white' : 'text-neutral-950'}`}>
              {t.footer.colNav}
            </h4>
            <ul className={`space-y-2 text-xs font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
              <li>
                <button onClick={() => scrollToSection('hero')} className="hover:text-[#FF3B00]">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-[#FF3B00]">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#FF3B00]">
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('packages')} className="hover:text-[#FF3B00]">
                  {t.nav.packages}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-white' : 'text-neutral-950'}`}>
              {t.footer.colServices}
            </h4>
            <ul className={`space-y-2 text-xs font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
              {t.footer.serviceLinks.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className={`text-xs font-extrabold uppercase tracking-wider ${isDark ? 'text-white' : 'text-neutral-950'}`}>
              {t.footer.colContact}
            </h4>
            <ul className={`space-y-2 text-xs font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
              <li>{t.address}</li>
              <li>
                <a href={`tel:${brand.phoneIntl}`} className="hover:text-[#FF3B00] transition font-semibold">
                  {brand.phoneDisplay}
                </a>
              </li>
              <li>{brand.email}</li>
              <li>{t.hours}</li>
            </ul>
          </div>
        </div>

        <div
          className={`mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-medium ${
            isDark ? 'border-neutral-800 text-neutral-400' : 'border-neutral-200/80 text-neutral-500'
          }`}
        >
          <span>{t.footer.rights}</span>
          <button
            onClick={() => toggleLang(lang === 'ka' ? 'en' : 'ka')}
            className={`inline-flex items-center gap-1.5 hover:text-[#FF3B00] font-semibold transition ${
              isDark ? 'text-neutral-300' : 'text-neutral-700'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            {t.footer.switchLang}
          </button>
        </div>
      </div>
    </footer>
  );
}
