import type { MetadataRoute } from 'next';

import { routing } from '@/i18n/routing';
import { getAllPosts, type Locale } from '@/lib/posts';
import { hreflangAlternates, SITE_URL } from '@/lib/seo';

// Segmentos de rota (não posts). '' = a home /[locale].
const STATIC_SEGMENTS = ['', '/about', '/experience', '/projects', '/blog'] as const;
const LISTS_POSTS = new Set<string>(['', '/blog']);

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Rotas estáticas × locales. Existem em todos os locales -> hreflang completo. A home
  // e o índice listam posts, então mudam junto com o mais recente; as outras ficam sem
  // lastModified, porque não há uma data verdadeira pra dar.
  for (const segment of STATIC_SEGMENTS) {
    for (const locale of routing.locales) {
      const newest = LISTS_POSTS.has(segment) ? getAllPosts(locale)[0]?.date : undefined;
      entries.push({
        url: `${SITE_URL}/${locale}${segment}`,
        ...(newest && { lastModified: newest }),
        alternates: { languages: hreflangAlternates((l) => `${SITE_URL}/${l}${segment}`) },
      });
    }
  }

  // Locais onde cada slug existe (respeita fallback: getAllPosts(locale) só traz os
  // presentes naquele idioma). Ordem = routing.locales, igual às páginas.
  const localesBySlug = new Map<string, Locale[]>();
  for (const locale of routing.locales) {
    for (const post of getAllPosts(locale)) {
      localesBySlug.set(post.slug, [...(localesBySlug.get(post.slug) ?? []), locale]);
    }
  }

  // A revisão preserva a publicação original e informa aos buscadores a última alteração.
  for (const locale of routing.locales) {
    for (const post of getAllPosts(locale)) {
      const existing = localesBySlug.get(post.slug) ?? [locale];
      entries.push({
        url: `${SITE_URL}/${locale}/blog/${post.slug}`,
        lastModified: post.updated ?? post.date,
        alternates: {
          languages: hreflangAlternates((l) => `${SITE_URL}/${l}/blog/${post.slug}`, existing),
        },
      });
    }
  }

  return entries;
}
