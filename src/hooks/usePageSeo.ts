import { useEffect } from 'react';
import {
  buildAbsoluteUrl,
  buildPageJsonLd,
  OG_IMAGE_URL,
  resolveRouteSeo,
} from '../data/seoData';
import type { Locale } from '../i18n/types';

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSeo(pathname: string, locale: Locale): void {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const meta = resolveRouteSeo(pathname);
    const title = meta.title[locale];
    const description = meta.description[locale];
    const keywords = meta.keywords[locale];
    const canonicalUrl = buildAbsoluteUrl(meta.canonicalPath, locale);
    const enUrl = buildAbsoluteUrl(meta.canonicalPath, 'en');
    const arUrl = buildAbsoluteUrl(meta.canonicalPath, 'ar');

    document.title = title;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'keywords', keywords);

    upsertLinkTag('canonical', canonicalUrl);
    upsertLinkTag('alternate', enUrl, 'en');
    upsertLinkTag('alternate', arUrl, 'ar');
    upsertLinkTag('alternate', enUrl, 'x-default');

    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', OG_IMAGE_URL);
    upsertMetaTag('property', 'og:locale', locale === 'ar' ? 'ar_EG' : 'en_US');
    upsertMetaTag('property', 'og:locale:alternate', locale === 'ar' ? 'en_US' : 'ar_EG');

    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', OG_IMAGE_URL);

    const jsonLd = buildPageJsonLd(pathname, locale);
    let scriptEl = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"][data-seo-jsonld="true"]'
    );
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-seo-jsonld', 'true');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [pathname, locale]);
}
