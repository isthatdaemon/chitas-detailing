import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export default function Header({ t, brand, lang, isDark, toggleLang, toggleTheme, scrollToSection, onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'packages', label: t.nav.packages },
    { id: 'location', label: t.nav.map },
  ];

  const handleNav = (id) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${
        isDark ? 'bg-neutral-950/90 border-neutral-800' : 'bg-white/90 border-neutral-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <button
          onClick={() => handleNav('hero')}
          className="text-left flex items-center gap-2 focus:outline-none shrink-0"
        >
          <span
            className={`font-display text-2xl sm:text-[26px] font-bold tracking-tight uppercase leading-none ${
              isDark ? 'text-white' : 'text-neutral-950'
            }`}
          >
            CHITA&apos;S <span className="text-[#FF3B00]">DETAILING</span>
          </span>
        </button>

        {/* Center Pill Nav */}
        <nav
          className={`hidden lg:flex items-center gap-1 rounded-full border px-2 py-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-colors ${
            isDark ? 'border-neutral-800 bg-neutral-900' : 'border-neutral-200 bg-white'
          }`}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition ${
                isDark
                  ? 'text-neutral-300 hover:text-white hover:bg-neutral-800'
                  : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => onOpenContact('')}
            className="ml-1 px-5 py-2 rounded-full bg-[#FF3B00] hover:bg-[#e53500] text-white text-xs font-bold transition shadow-sm"
          >
            {t.nav.book}
          </button>
        </nav>

        {/* Right Contact + Theme + Language */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end leading-tight">
            <a
              href={`tel:${brand.phoneIntl}`}
              className={`text-xs font-extrabold hover:text-[#FF3B00] transition ${
                isDark ? 'text-white' : 'text-neutral-950'
              }`}
            >
              {brand.phoneDisplay}
            </a>
            <span className={`text-[11px] font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
              {t.locationShort}
            </span>
          </div>

          <button
            onClick={toggleTheme}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition ${
              isDark
                ? 'bg-neutral-900 border-neutral-700 text-amber-400 hover:bg-neutral-800'
                : 'bg-neutral-100 border-neutral-200 text-neutral-800 hover:bg-neutral-200'
            }`}
            aria-label={isDark ? 'Light mode' : 'Dark mode'}
            title={isDark ? (lang === 'ka' ? 'დღის რეჟიმი' : 'Light mode') : (lang === 'ka' ? 'ღამის რეჟიმი' : 'Dark mode')}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div
            className={`inline-flex items-center p-0.5 rounded-full border ${
              isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-neutral-100 border-neutral-200'
            }`}
          >
            <button
              onClick={() => toggleLang('ka')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                lang === 'ka'
                  ? isDark
                    ? 'bg-white text-neutral-950 shadow-sm'
                    : 'bg-neutral-950 text-white shadow-sm'
                  : isDark
                  ? 'text-neutral-400 hover:text-white'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              ქარ
            </button>
            <button
              onClick={() => toggleLang('en')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                lang === 'en'
                  ? isDark
                    ? 'bg-white text-neutral-950 shadow-sm'
                    : 'bg-neutral-950 text-white shadow-sm'
                  : isDark
                  ? 'text-neutral-400 hover:text-white'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={`lg:hidden p-2 rounded-full border transition ${
              isDark
                ? 'border-neutral-800 text-white hover:bg-neutral-900'
                : 'border-neutral-200 text-neutral-900 hover:bg-neutral-100'
            }`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 space-y-2 shadow-lg ${
            isDark ? 'border-neutral-800 bg-neutral-950' : 'border-neutral-100 bg-white'
          }`}
        >
          {[...navItems, { id: 'showcase', label: t.nav.works }].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                isDark ? 'text-neutral-200 hover:bg-neutral-900' : 'text-neutral-800 hover:bg-neutral-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact('');
            }}
            className="w-full mt-2 px-5 py-3 rounded-full bg-[#FF3B00] text-white text-sm font-bold"
          >
            {t.nav.bookVisit}
          </button>
        </div>
      )}
    </header>
  );
}
