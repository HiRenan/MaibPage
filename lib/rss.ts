import { formatDate } from '@/lib/dates';
import type { Locale, Post } from '@/lib/posts';
import { HREFLANG, SITE_URL } from '@/lib/seo';

// Núcleo PURO do feed RSS 2.0 (MAI-526). Summary-only: title/link/guid/pubDate/
// description/categories por item — sem o corpo do post (full-text é MAI-660). Sem
// lib de feed: hand-rolled e testável. O IO (posts, getTranslations) fica nas rotas.

// Só os 5 caracteres especiais de XML. & PRIMEIRO, senão re-escaparia os &lt; etc.
// Acento (é, ã, ç) passa cru — o documento é UTF-8, não vira entidade.
function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// post.date é 'YYYY-MM-DD' -> Date parseia como UTC 00:00 -> RFC-822 (pub/lastBuild).
function toRfc822(date: string): string {
  return new Date(date).toUTCString();
}

// Feed = últimos 20 posts do locale (date desc). A rota já faz slice; o núcleo
// reaplica pra ser auto-contido (testável sem depender de quem chama).
const FEED_LIMIT = 20;

type FeedInput = {
  locale: Locale;
  posts: Post[];
  channelTitle: string;
  channelDescription: string;
  subscribeLabel: string;
  blogLabel: string;
};

// Quem abre o feed no navegador vê esta lista em vez da árvore XML crua. É XHTML com
// namespace próprio, fora do <channel>: o leitor de RSS ignora, e o public/rss.css
// esconde o <channel>. CSS e não XSLT, que o Chrome 159 já não tem.
function browserView(input: FeedInput, selfUrl: string, blogUrl: string): string[] {
  const { locale, posts, channelTitle, channelDescription, subscribeLabel, blogLabel } = input;
  return [
    `  <main xmlns="http://www.w3.org/1999/xhtml" xml:lang="${HREFLANG[locale]}" lang="${HREFLANG[locale]}">`,
    '    <meta name="viewport" content="width=device-width, initial-scale=1" />',
    `    <h1>${escapeXml(channelTitle)}</h1>`,
    `    <p>${escapeXml(channelDescription)}</p>`,
    `    <h2>${escapeXml(subscribeLabel)}</h2>`,
    `    <p><code>${selfUrl}</code></p>`,
    `    <h2><a href="${blogUrl}">${escapeXml(blogLabel)}</a></h2>`,
    '    <ul>',
    ...posts.flatMap((post) => [
      '      <li>',
      `        <a href="${blogUrl}/${post.slug}">${escapeXml(post.title)}</a>`,
      `        <time datetime="${post.date}">${formatDate(post.date, locale)}</time>`,
      `        <p>${escapeXml(post.description)}</p>`,
      '      </li>',
    ]),
    '    </ul>',
    '  </main>',
  ];
}

export function buildRssXml(input: FeedInput): string {
  const { locale, posts, channelTitle, channelDescription } = input;
  const items = posts.slice(0, FEED_LIMIT);
  const blogUrl = `${SITE_URL}/${locale}/blog`;
  const selfUrl = `${SITE_URL}/api/rss/${locale}.xml`;

  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/css" href="/rss.css"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '  <channel>',
    `    <title>${escapeXml(channelTitle)}</title>`,
    `    <link>${blogUrl}</link>`,
    `    <description>${escapeXml(channelDescription)}</description>`,
    `    <language>${HREFLANG[locale]}</language>`,
    `    <atom:link href="${selfUrl}" rel="self" type="application/rss+xml" />`,
  ];

  // posts vêm date desc, então o primeiro é o mais recente. Omite se vazio.
  const newest = posts[0];
  if (newest) {
    lines.push(`    <lastBuildDate>${toRfc822(newest.date)}</lastBuildDate>`);
  }

  for (const post of items) {
    const url = `${SITE_URL}/${locale}/blog/${post.slug}`;
    lines.push(
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${toRfc822(post.date)}</pubDate>`,
      `      <description>${escapeXml(post.description)}</description>`,
      '      <dc:creator>Renan Mocelin</dc:creator>',
    );
    for (const tag of post.tags) {
      lines.push(`      <category>${escapeXml(tag)}</category>`);
    }
    lines.push('    </item>');
  }

  lines.push(
    '  </channel>',
    ...browserView({ ...input, posts: items }, selfUrl, blogUrl),
    '</rss>',
    '',
  );
  return lines.join('\n');
}
