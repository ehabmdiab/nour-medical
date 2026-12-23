import { describe, expect, it } from 'vitest';
import robotsTxt from '../../public/robots.txt?raw';
import sitemapXml from '../../public/sitemap.xml?raw';
import llmsTxt from '../../public/llms.txt?raw';
import manifestJson from '../../public/site.webmanifest?raw';
import indexHtml from '../../index.html?raw';
import {
  buildAbsoluteUrl,
  buildPageJsonLd,
  resolveRouteSeo,
  ROUTE_SEO_META,
  SITE_URL,
} from './seoData';

const ogCoverFiles = Object.keys(import.meta.glob('../../public/og-cover.jpg'));

describe('SEO & AEO Data and Assets', () => {
  it('defines unique English and Arabic titles and non-empty descriptions for every route', () => {
    const entries = Object.values(ROUTE_SEO_META);
    expect(entries.length).toBe(8);

    const enTitles = new Set<string>();
    const arTitles = new Set<string>();

    for (const meta of entries) {
      expect(meta.title.en.length).toBeGreaterThan(20);
      expect(meta.title.ar.length).toBeGreaterThan(20);
      expect(meta.description.en.length).toBeGreaterThan(80);
      expect(meta.description.ar.length).toBeGreaterThan(60);
      expect(meta.keywords.en.length).toBeGreaterThan(10);
      expect(meta.keywords.ar.length).toBeGreaterThan(10);
      enTitles.add(meta.title.en);
      arTitles.add(meta.title.ar);
    }

    expect(enTitles.size).toBe(entries.length);
    expect(arTitles.size).toBe(entries.length);
  });

  it('canonicalizes duplicate alias routes cleanly', () => {
    expect(resolveRouteSeo('/partners').canonicalPath).toBe('/suppliers');
    expect(resolveRouteSeo('/maintenance').canonicalPath).toBe('/services');
    expect(resolveRouteSeo('/unknown-route').canonicalPath).toBe('/');
    expect(buildAbsoluteUrl('/products', 'en')).toBe(`${SITE_URL}/products`);
    expect(buildAbsoluteUrl('/products', 'ar')).toBe(`${SITE_URL}/products?lang=ar`);
  });

  it('builds valid JSON-LD graphs with Product, FAQPage, Service, and VideoObject nodes', () => {
    const productsJsonLd = buildPageJsonLd('/products', 'en');
    const productsGraph = productsJsonLd['@graph'] as Array<Record<string, unknown>>;
    expect(
      productsGraph.some(
        (n) => Array.isArray(n['@type']) && n['@type'].includes('MedicalBusiness')
      )
    ).toBe(true);
    expect(productsGraph.some((n) => n['@type'] === 'WebSite')).toBe(true);
    expect(productsGraph.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
    expect(productsGraph.some((n) => n['@type'] === 'ItemList')).toBe(true);
    expect(productsGraph.some((n) => n['@type'] === 'FAQPage')).toBe(true);

    const servicesGraph = buildPageJsonLd('/services', 'ar')['@graph'] as Array<
      Record<string, unknown>
    >;
    expect(servicesGraph.some((n) => n['@type'] === 'Service')).toBe(true);

    const galleryGraph = buildPageJsonLd('/gallery', 'en')['@graph'] as Array<
      Record<string, unknown>
    >;
    const videoNode = galleryGraph.find((n) => n['@type'] === 'VideoObject');
    expect(videoNode).toBeDefined();
    expect(videoNode?.contentUrl).toContain('eftar-ramadan-2026.mp4');
  });

  it('ships valid robots.txt, sitemap.xml, llms.txt, site.webmanifest, and og-cover.jpg', () => {
    expect(ogCoverFiles.some((f) => f.endsWith('/og-cover.jpg'))).toBe(true);

    expect(robotsTxt).toContain('GPTBot');
    expect(robotsTxt).toContain('PerplexityBot');
    expect(robotsTxt).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

    expect(sitemapXml).toContain('<urlset');
    expect(sitemapXml).toContain(`${SITE_URL}/products`);
    expect(sitemapXml).toContain('hreflang="ar"');

    expect(llmsTxt).toContain('# Nour Medical Company');
    expect(llmsTxt).toContain('Ultrasound');
    expect(llmsTxt).toContain('ECO');

    expect(manifestJson).toContain('"Nour Medical — Healthcare Technology"');

    expect(indexHtml).toContain('property="og:image"');
    expect(indexHtml).toContain('name="twitter:card"');
    expect(indexHtml).toContain('rel="canonical"');
    expect(indexHtml).toContain('hreflang="ar"');
  });
});
