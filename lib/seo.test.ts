import { describe, expect, it } from 'vitest';

import { awards } from '@/data/experience';
import type { Post } from '@/lib/posts';
import {
  blogPostingJsonLd,
  hreflangAlternates,
  ogImagePath,
  ogImageUrl,
  openGraphBase,
  pageAlternates,
  personJsonLd,
  SITE_URL,
} from '@/lib/seo';

describe('ogImagePath / ogImageUrl', () => {
  it('monta ?title=&kicker= com encodeURIComponent (%20, não +)', () => {
    expect(ogImagePath('Engenharia de contexto')).toBe(
      '/api/og?title=Engenharia%20de%20contexto&kicker=maib.com.br',
    );
  });

  it('codifica acentos e default do kicker = maib.com.br', () => {
    expect(ogImagePath('Programação')).toBe(
      '/api/og?title=Programa%C3%A7%C3%A3o&kicker=maib.com.br',
    );
  });

  it('ogImageUrl é a versão absoluta (SITE_URL + path)', () => {
    expect(ogImageUrl('Sobre')).toBe(`${SITE_URL}/api/og?title=Sobre&kicker=maib.com.br`);
  });
});

describe('hreflangAlternates', () => {
  it('rota (todos os locales): pt-BR, en e x-default no default', () => {
    expect(hreflangAlternates((l) => `/${l}/about`)).toEqual({
      'pt-BR': '/pt/about',
      en: '/en/about',
      'x-default': '/en/about',
    });
  });

  it('post só em pt (default ausente): x-default cai no primeiro existente (pt)', () => {
    expect(hreflangAlternates((l) => `/${l}/blog/x`, ['pt'])).toEqual({
      'pt-BR': '/pt/blog/x',
      'x-default': '/pt/blog/x',
    });
  });

  it('post só em en: sem pt; x-default no en', () => {
    expect(hreflangAlternates((l) => `/${l}/blog/x`, ['en'])).toEqual({
      en: '/en/blog/x',
      'x-default': '/en/blog/x',
    });
  });
});

describe('pageAlternates', () => {
  it('canonical do idioma, hreflang completo e o feed RSS do idioma', () => {
    expect(pageAlternates('pt', (l) => `/${l}/about`)).toEqual({
      canonical: '/pt/about',
      languages: { 'pt-BR': '/pt/about', en: '/en/about', 'x-default': '/en/about' },
      types: { 'application/rss+xml': '/api/rss/pt.xml' },
    });
  });

  it('respeita os locales existentes de um post', () => {
    expect(pageAlternates('pt', (l) => `/${l}/blog/x`, ['pt']).languages).toEqual({
      'pt-BR': '/pt/blog/x',
      'x-default': '/pt/blog/x',
    });
  });
});

describe('openGraphBase', () => {
  it('nome do site e locale no formato do Open Graph', () => {
    expect(openGraphBase('pt')).toEqual({ siteName: 'MAIB · Renan Mocelin', locale: 'pt_BR' });
    expect(openGraphBase('en').locale).toBe('en_US');
  });
});

describe('personJsonLd', () => {
  it('cidade e prêmios vêm no idioma da página', () => {
    const ld = personJsonLd('en');
    expect(ld.address).toMatchObject({ addressLocality: 'Florianópolis', addressCountry: 'BR' });
    const award = ld.award as string[];
    expect(award).toHaveLength(awards.length);
    expect(award[0]).toContain(awards[0]?.result.en);
  });

  it('Person com worksFor MAIB e sameAs = github + linkedin (sem email)', () => {
    const ld = personJsonLd('pt');
    expect(ld['@type']).toBe('Person');
    expect(ld.name).toBe('Renan Mocelin');
    expect(ld.url).toBe(SITE_URL);
    expect(ld.image).toBe(`${SITE_URL}/renan-mocelin.png`);
    expect(ld.worksFor).toMatchObject({ '@type': 'Organization', name: 'MAIB', url: SITE_URL });
    const sameAs = ld.sameAs as string[];
    expect(sameAs).toContain('https://github.com/HiRenan');
    expect(sameAs).toContain('https://www.linkedin.com/in/renan-mocelin-br');
    expect(sameAs.some((href) => href.startsWith('mailto:'))).toBe(false);
  });

  it('jobTitle é locale-aware', () => {
    expect(personJsonLd('pt').jobTitle).toBe('Engenheiro de IA');
    expect(personJsonLd('en').jobTitle).toBe('AI Engineer');
  });
});

describe('blogPostingJsonLd', () => {
  const post: Post = {
    slug: 'hello-world',
    lang: 'pt',
    title: 'Olá, mundo',
    description: 'um post',
    date: '2026-06-21',
    tags: ['meta', 'build-in-public'],
    fallback: false,
    readingTime: 1,
  };

  it('BlogPosting com campos do post + image OG absoluta + canonical', () => {
    const ld = blogPostingJsonLd(post, 'pt');
    expect(ld['@type']).toBe('BlogPosting');
    expect(ld.headline).toBe('Olá, mundo');
    expect(ld.description).toBe('um post');
    expect(ld.datePublished).toBe('2026-06-21');
    const revision = blogPostingJsonLd({ ...post, updated: '2026-12-26' }, 'pt');
    expect(revision.datePublished).toBe('2026-06-21');
    expect(revision.dateModified).toBe('2026-12-26');
    expect(ld.inLanguage).toBe('pt-BR');
    expect(ld.author).toMatchObject({ '@type': 'Person', name: 'Renan Mocelin' });
    expect(ld.image).toBe(ogImageUrl('Olá, mundo'));
    expect(ld.image as string).toContain('/api/og?title=');
    expect(ld.mainEntityOfPage).toBe(`${SITE_URL}/pt/blog/hello-world`);
    expect(ld.keywords).toEqual(['meta', 'build-in-public']);
  });

  it('inLanguage segue o locale (en -> en)', () => {
    expect(blogPostingJsonLd(post, 'en').inLanguage).toBe('en');
  });
});
