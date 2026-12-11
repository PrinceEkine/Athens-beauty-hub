import { useEffect } from 'react';
import { business } from '../data/site';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function Seo({ title, description, path = '/', image = '/og-cover.jpg' }: SeoProps) {
  useEffect(() => {
    const fullTitle = `${title} | ${business.name}`;
    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', `${business.siteUrl}${image}`);
    upsertMeta('property', 'og:url', `${business.siteUrl}${path}`);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${business.siteUrl}${path}`);
  }, [title, description, path, image]);

  return null;
}
