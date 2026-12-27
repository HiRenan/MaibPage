import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import type { Locale, Post } from '@/lib/posts';
import { buildRssXml } from '@/lib/rss';
import { SITE_URL } from '@/lib/seo';

// Post mínimo; cada caso sobrescreve só o que precisa (espelha seo.test.ts).
function makePost(overrides: Partial<Post> = {}): Post {
  return {
    slug: 'hello-world',
    lang: 'pt',
    title: 'Olá, mundo',
    description: 'um post',
    date: '2026-06-21',
    tags: ['meta'],
    fallback: false,
    readingTime: 1,
    ...overrides,
  };
}

function build(posts: Post[], locale: Locale = 'pt'): string {
  return buildRssXml({
    locale,
    posts,
    channelTitle: 'MAIB — Renan Mocelin',
    channelDescription: 'Feed do blog',
    subscribeLabel: 'Assinar o feed RSS',
    blogLabel: 'Blog',
  });
}

describe('buildRssXml', () => {
  it('gera um <item> por post, com URLs absolutas, guid e pubDate RFC-822', () => {
    const xml = build([
      makePost({ slug: 'a', date: '2026-06-21' }),
      makePost({ slug: 'b', date: '2026-06-20' }),
    ]);
    expect((xml.match(/<item>/g) ?? []).length).toBe(2);
    expect(xml).toContain(`<link>${SITE_URL}/pt/blog/a</link>`);
    expect(xml).toContain(`<guid isPermaLink="true">${SITE_URL}/pt/blog/a</guid>`);
    expect(xml).toContain(`<pubDate>${new Date('2026-06-21').toUTCString()}</pubDate>`);
    expect(xml).toMatch(/<pubDate>\w{3}, \d{2} \w{3} \d{4} \d{2}:\d{2}:\d{2} GMT<\/pubDate>/);
  });

  it('inclui dc:creator, uma <category> por tag e lastBuildDate = post mais recente', () => {
    const xml = build([
      makePost({ slug: 'a', date: '2026-06-21', tags: ['meta', 'rss'] }),
      makePost({ slug: 'b', date: '2026-06-20' }),
    ]);
    expect(xml).toContain('<dc:creator>Renan Mocelin</dc:creator>');
    expect(xml).toContain('<category>meta</category>');
    expect(xml).toContain('<category>rss</category>');
    expect(xml).toContain(`<lastBuildDate>${new Date('2026-06-21').toUTCString()}</lastBuildDate>`);
  });

  it('escapa & < > " \' em title e description, sem deixar o & cru vazar', () => {
    const xml = build([makePost({ title: `A & B <c> "d" 'e'`, description: 'x & y' })]);
    expect(xml).toContain('<title>A &amp; B &lt;c&gt; &quot;d&quot; &apos;e&apos;</title>');
    expect(xml).toContain('<description>x &amp; y</description>');
    expect(xml).not.toContain('A & B');
  });

  it('mantém acentos crus (UTF-8), sem virar entidade', () => {
    const xml = build([makePost({ title: 'Programação é ótimo', description: 'ação & cia' })]);
    expect(xml).toContain('<title>Programação é ótimo</title>');
    expect(xml).toContain('<description>ação &amp; cia</description>');
  });

  it('feed vazio: XML válido, sem <item> nem <lastBuildDate>', () => {
    const xml = build([]);
    expect(xml).toContain('<channel>');
    expect(xml).toContain('</channel>');
    expect(xml).toContain('</rss>');
    expect(xml).not.toContain('<item>');
    expect(xml).not.toContain('<lastBuildDate>');
  });

  it('<language> reflete o locale (pt-BR / en)', () => {
    expect(build([makePost()], 'pt')).toContain('<language>pt-BR</language>');
    expect(build([makePost({ lang: 'en' })], 'en')).toContain('<language>en</language>');
  });

  it('atom:link self aponta pro /api/rss/{locale}.xml', () => {
    expect(build([makePost()], 'pt')).toContain(
      `<atom:link href="${SITE_URL}/api/rss/pt.xml" rel="self" type="application/rss+xml" />`,
    );
    expect(build([makePost({ lang: 'en' })], 'en')).toContain(
      `<atom:link href="${SITE_URL}/api/rss/en.xml" rel="self" type="application/rss+xml" />`,
    );
  });

  it('limita a 20 itens mesmo com 21+ posts', () => {
    const posts = Array.from({ length: 25 }, (_, i) =>
      makePost({ slug: `post-${i}`, date: '2026-06-21' }),
    );
    const xml = build(posts);
    expect((xml.match(/<item>/g) ?? []).length).toBe(20);
  });

  it('declara a folha de estilo antes do <rss>, senão o navegador mostra o XML cru', () => {
    const [, stylesheet, root] = build([makePost()]).split('\n');
    expect(stylesheet).toBe('<?xml-stylesheet type="text/css" href="/rss.css"?>');
    expect(root).toMatch(/^<rss /);
  });

  it('é XML bem-formado, com a lista legível fora do <channel> e links clicáveis', () => {
    const xml = build([
      makePost({ slug: 'a', title: 'A & <b>', date: '2026-12-26' }),
      makePost({ slug: 'b' }),
    ]);
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    expect(doc.querySelector('parsererror')).toBeNull();
    expect(Array.from(doc.documentElement.children, (el) => el.localName)).toEqual([
      'channel',
      'main',
    ]);

    const main = doc.documentElement.lastElementChild!;
    expect(main.namespaceURI).toBe('http://www.w3.org/1999/xhtml');
    const links = Array.from(main.querySelectorAll('li a'));
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      `${SITE_URL}/pt/blog/a`,
      `${SITE_URL}/pt/blog/b`,
    ]);
    expect(links[0]?.textContent).toBe('A & <b>');
    expect(main.querySelector('time')?.textContent).toBe('26 dez 2026');
    expect(main.querySelector('code')?.textContent).toBe(`${SITE_URL}/api/rss/pt.xml`);
  });
});

// O feed não carrega o CSS do Next, então o public/rss.css repete alguns tokens.
describe('public/rss.css', () => {
  it('usa os mesmos valores de token do globals.css', () => {
    const tokens = (file: string) =>
      Array.from(
        readFileSync(file, 'utf8').matchAll(/^\s*(--[\w-]+): (oklch\([^)]+\));/gm),
        (m) => [m[1], m[2]],
      );
    const site = Object.fromEntries(tokens('app/globals.css'));
    const feed = tokens('public/rss.css');
    expect(feed.length).toBeGreaterThan(0);
    for (const [name, value] of feed) expect(value, name).toBe(site[name!]);
  });
});
