import { Droplets, Facebook, MessageCircle, Phone, X } from 'lucide-react';

export default function ContactModal({ open, onClose, t, brand, isDark, selectedService }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-md rounded-[2rem] p-6 sm:p-8 shadow-2xl border relative ${
          isDark ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-100 text-neutral-950'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className={`absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center transition ${
            isDark ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200' : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
          }`}
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-[#FF3B00] text-xs font-bold mb-1">
          <Droplets className="w-4 h-4" />
          Chita&apos;s Detailing
        </div>

        <h3 className={`text-2xl font-extrabold ${isDark ? 'text-white' : 'text-neutral-950'}`}>
          {t.contact.title}
        </h3>
        <p className={`mt-1.5 text-xs sm:text-sm ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
          {t.contact.subtitle}
        </p>

        {selectedService && (
          <div
            className={`mt-4 px-4 py-2.5 rounded-2xl border text-xs font-semibold ${
              isDark ? 'bg-neutral-950 border-neutral-800 text-neutral-200' : 'bg-neutral-50 border-neutral-200 text-neutral-800'
            }`}
          >
            <span className="text-[#FF3B00] font-bold">{t.contact.selectedLabel}: </span>
            {selectedService}
          </div>
        )}

        <div className="mt-6 space-y-3">
          <a
            href={`tel:${brand.phoneIntl}`}
            className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 rounded-full bg-[#FF3B00] hover:bg-[#e53500] text-white text-sm font-bold transition shadow-md"
          >
            <Phone className="w-4 h-4" />
            {t.contact.callBtn}
          </a>

          <a
            href={brand.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition"
          >
            <Phone className="w-4 h-4" />
            {t.contact.whatsappBtn}
          </a>

          <a
            href={brand.messengerUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition"
          >
            <MessageCircle className="w-4 h-4" />
            {t.contact.messengerBtn}
          </a>

          <a
            href={brand.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className={`w-full inline-flex items-center justify-center gap-2.5 py-3 rounded-full border text-sm font-bold transition ${
              isDark
                ? 'border-neutral-700 bg-neutral-800 hover:bg-neutral-700 text-white'
                : 'border-neutral-200 bg-neutral-50 hover:bg-neutral-100 text-neutral-900'
            }`}
          >
            <Facebook className="w-4 h-4 text-blue-500" />
            {t.contact.facebookBtn}
          </a>
        </div>
      </div>
    </div>
  );
}
