import { useState } from 'react';
import { Car, Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';

export default function Location({ t, brand, isDark }) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t.address);
      } else {
        const temp = document.createElement('textarea');
        temp.value = t.address;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
    } finally {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="location"
      className={`py-16 sm:py-24 transition-colors duration-300 ${
        isDark ? 'bg-neutral-900/50' : 'bg-neutral-50/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF3B00]">
            {t.location.eyebrow}
          </span>
          <h2 className={`mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-neutral-950'}`}>
            {t.location.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className={`lg:col-span-4 rounded-[2rem] p-7 border shadow-sm flex flex-col justify-between gap-6 ${
              isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200/80'
            }`}
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF3B00]/10 text-[#FF3B00] text-xs font-bold">
                <MapPin className="w-3.5 h-3.5" />
                {t.locationShort}
              </div>

              <div>
                <h3 className={`text-xl font-extrabold ${isDark ? 'text-white' : 'text-neutral-950'}`}>
                  {t.location.studioName}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  {t.address}
                </p>
              </div>

              <div className={`space-y-3 pt-3 border-t text-sm ${isDark ? 'border-neutral-800' : 'border-neutral-100'}`}>
                <div className={`flex items-center gap-3 font-semibold ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>
                  <Clock className="w-4 h-4 text-[#FF3B00] shrink-0" />
                  <span>{t.hours}</span>
                </div>
                <div className={`flex items-center gap-3 font-semibold ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>
                  <Phone className="w-4 h-4 text-[#FF3B00] shrink-0" />
                  <a href={`tel:${brand.phoneIntl}`} className="hover:text-[#FF3B00] transition">
                    {brand.phoneDisplay}
                  </a>
                </div>
                <div className={`flex items-center gap-3 font-semibold ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>
                  <Car className="w-4 h-4 text-[#FF3B00] shrink-0" />
                  <span>{t.location.parking}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={brand.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <a
                  href={brand.messengerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Messenger
                </a>
              </div>

              <button
                onClick={handleCopyAddress}
                className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border text-xs font-bold transition ${
                  isDark
                    ? 'border-neutral-700 bg-neutral-800 hover:bg-neutral-700 text-white'
                    : 'border-neutral-200 bg-neutral-50 hover:bg-neutral-100 text-neutral-900'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    {t.location.copiedBtn}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    {t.location.copyBtn}
                  </>
                )}
              </button>

              <a
                href={brand.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#FF3B00] hover:bg-[#e53500] text-white text-xs font-bold transition shadow-sm"
              >
                <Navigation className="w-4 h-4" />
                {t.location.openMapsBtn}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Live Google Map */}
          <div
            className={`lg:col-span-8 relative min-h-[380px] sm:min-h-[440px] rounded-[2rem] overflow-hidden border shadow-sm ${
              isDark ? 'border-neutral-800 bg-neutral-900' : 'border-neutral-200 bg-neutral-100'
            }`}
          >
            <iframe
              title="Chita's Detailing — Google Maps"
              src={brand.googleMapsEmbedUrl}
              className="w-full h-full min-h-[380px] sm:min-h-[440px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
