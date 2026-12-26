import { describe, expect, it } from 'vitest';
import manifest from '@/app/manifest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { SITE_URL, buildStructuredData, serializeJsonLd } from '@/lib/seo/structuredData';

describe('SEO metadata routes & structured data', () => {
  it('robots.ts allows indexing root, disallows /api/, and links sitemap.xml', () => {
    const config = robots();
    expect(config.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    expect(config.rules).toEqual(
      expect.objectContaining({
        userAgent: '*',
        allow: '/',
        disallow: '/api/'
      })
    );
  });

  it('sitemap.ts exposes canonical homepage URL', () => {
    const entries = sitemap();
    expect(entries).toHaveLength(1);
    expect(entries[0]).toEqual(
      expect.objectContaining({
        url: SITE_URL,
        priority: 1
      })
    );
  });

  it('manifest.ts defines Software Engineer portfolio metadata cleanly', () => {
    const data = manifest();
    expect(data.name).toBe('Jesús Valero — Software Engineer');
    expect(data.short_name).toBe('JValero');
    expect(data.start_url).toBe('/');
    expect(JSON.stringify(data)).not.toMatch(/mérida|merida|instagram|facebook/i);
  });

  it('structured data defines Person and WebSite without forbidden info and escapes < in JSON-LD', () => {
    const graph = buildStructuredData();
    const serialized = serializeJsonLd(graph);

    expect(serialized).not.toContain('<');
    expect(serialized).not.toMatch(/mérida|merida|instagram|facebook|412\s*765/i);

    const parsed = JSON.parse(serialized) as {
      '@context': string;
      '@graph': Array<Record<string, unknown>>;
    };
    expect(parsed['@context']).toBe('https://schema.org');
    const person = parsed['@graph'].find((n) => n['@type'] === 'Person');
    const website = parsed['@graph'].find((n) => n['@type'] === 'WebSite');

    expect(person).toBeDefined();
    expect(person?.name).toBe('Jesús Valero');
    expect(person?.jobTitle).toBe('Software Engineer');
    expect(person?.sameAs).toEqual([
      'https://github.com/jvalerodev',
      'https://www.linkedin.com/in/jesusvalerog'
    ]);
    expect(website).toBeDefined();
    expect(website?.url).toBe(SITE_URL);
  });
});
