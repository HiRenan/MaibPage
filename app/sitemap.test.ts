import { describe, expect, it } from 'vitest';

import sitemap from '@/app/sitemap';
import { routing } from '@/i18n/routing';
import { getAllPosts } from '@/lib/posts';
import { SITE_URL } from '@/lib/seo';

describe('sitemap', () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  it('inclui as rotas estáticas × locales (/, /about, /experience, /projects, /blog)', () => {
    for (const locale of routing.locales) {
      expect(urls).toContain(`${SITE_URL}/${locale}`);
      expect(urls).toContain(`${SITE_URL}/${locale}/about`);
      expect(urls).toContain(`${SITE_URL}/${locale}/experience`);
      expect(urls).toContain(`${SITE_URL}/${locale}/projects`);
      expect(urls).toContain(`${SITE_URL}/${locale}/blog`);
    }
  });

  it('inclui posts × locales espelhando getAllPosts (fallback respeitado)', () => {
    for (const locale of routing.locales) {
      const expected = getAllPosts(locale).map((p) => `${SITE_URL}/${locale}/blog/${p.slug}`);
      const actual = urls.filter((u) => u.startsWith(`${SITE_URL}/${locale}/blog/`));
      // Igualdade de conjuntos: nenhum post a mais (cross-locale) nem a menos.
      expect(new Set(actual)).toEqual(new Set(expected));
    }
  });

  it('hello-world (simétrico) aparece nos dois locales', () => {
    expect(urls).toContain(`${SITE_URL}/pt/blog/hello-world`);
    expect(urls).toContain(`${SITE_URL}/en/blog/hello-world`);
  });

  it('entry de post simétrico lista hreflang dos dois locales + x-default', () => {
    const entry = entries.find((e) => e.url === `${SITE_URL}/pt/blog/hello-world`);
    expect(entry?.alternates?.languages).toEqual({
      'pt-BR': `${SITE_URL}/pt/blog/hello-world`,
      en: `${SITE_URL}/en/blog/hello-world`,
      'x-default': `${SITE_URL}/en/blog/hello-world`,
    });
  });

  it('informa a revisão mais recente ou a publicação original em cada idioma', () => {
    for (const locale of routing.locales) {
      for (const post of getAllPosts(locale)) {
        const entry = entries.find((e) => e.url === `${SITE_URL}/${locale}/blog/${post.slug}`);
        expect(entry?.lastModified).toBe(post.updated ?? post.date);
      }
    }
  });

  it('home e índice do blog acompanham o post mais recente; as outras rotas ficam sem data', () => {
    const newest = getAllPosts('pt')[0]?.date;
    const find = (path: string) => entries.find((e) => e.url === `${SITE_URL}${path}`);
    expect(find('/pt')?.lastModified).toBe(newest);
    expect(find('/pt/blog')?.lastModified).toBe(newest);
    expect(find('/pt/about')?.lastModified).toBeUndefined();
  });

  it('rota estática traz hreflang completo + x-default', () => {
    const entry = entries.find((e) => e.url === `${SITE_URL}/pt/about`);
    expect(entry?.alternates?.languages).toEqual({
      'pt-BR': `${SITE_URL}/pt/about`,
      en: `${SITE_URL}/en/about`,
      'x-default': `${SITE_URL}/en/about`,
    });
  });
});
