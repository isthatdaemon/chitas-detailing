import { useEffect } from 'react';

export default function SeoHead({ lang, seo }) {
  useEffect(() => {
    if (!seo) return;
    document.documentElement.lang = lang;
    document.title = seo.title;

    let desc = document.querySelector('meta[name="description"]');
    if (!desc) {
      desc = document.createElement('meta');
      desc.name = 'description';
      document.head.appendChild(desc);
    }
    desc.content = seo.description;

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = seo.title;

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = seo.description;
  }, [lang, seo]);

  return null;
}