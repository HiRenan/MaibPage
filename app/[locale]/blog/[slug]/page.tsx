import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ComponentType } from 'react';

import { JsonLd } from '@/components/json-ld';
import { ShareLinks } from '@/components/share-links';
import { TableOfContents } from '@/components/table-of-contents';
import { CascadeList } from '@/components/ui/cascade-list';
import { Container } from '@/components/ui/container';
import { DashedDivider } from '@/components/ui/dashed-divider';
import { MonoTag } from '@/components/ui/mono-tag';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { formatDate } from '@/lib/dates';
import { adjacentInIndex, getAllPosts, getPostBySlug, getPostHeadings } from '@/lib/posts';
import { blogPostingJsonLd, ogImagePath, openGraphBase, pageAlternates, SITE_URL } from '@/lib/seo';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

// Conjunto fechado de posts, conhecido no build: SSG estrito, 404 pro resto.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllPosts(locale).map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const post = getPostBySlug(slug, locale);
  if (!post) notFound();

  // alternates só pros locales onde o post existe (respeita fallback); x-default no
  // default se existir, senão no primeiro existente (lib/seo).
  const existing = routing.locales.filter((l) => getPostBySlug(slug, l) != null);

  return {
    title: post.title,
    description: post.description,
    alternates: pageAlternates(locale, (l) => `/${l}/blog/${slug}`, existing),
    openGraph: {
      ...openGraphBase(locale),
      type: 'article',
      url: `/${locale}/blog/${slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: ['Renan Mocelin'],
      tags: post.tags,
      images: [{ url: ogImagePath(post.title), width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const posts = getAllPosts(locale);
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const { previous, next } = adjacentInIndex(posts, slug);
  const headings = getPostHeadings(slug, locale);

  const t = await getTranslations();

  const otherLocale = routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;
  const hasOther = getPostBySlug(slug, otherLocale) != null;

  // Corpo MDX: o loader do @next/mdx compila o arquivo e aplica o mdx-components da
  // raiz sozinho. Prefixo/sufixo estáticos deixam o bundler montar o contexto.
  const { default: PostBody } = (await import(`@/content/posts/${slug}.${locale}.mdx`)) as {
    default: ComponentType;
  };

  const shareUrl = `${SITE_URL}/${locale}/blog/${slug}`;

  return (
    <Container size="sm" className="relative py-20 sm:py-28">
      <JsonLd data={blogPostingJsonLd(post, locale)} />
      <article>
        <header>
          <h1 className="enter-rise text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {post.title}
          </h1>
          <p className="enter-rise enter-rise-2 text-muted-foreground mt-4 text-lg text-pretty">
            {post.description}
          </p>

          <div className="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-sm">
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            {post.updated && (
              <time dateTime={post.updated}>
                {t('post.revised', { date: formatDate(post.updated, locale) })}
              </time>
            )}
            <span>{t('post.readingTime', { minutes: post.readingTime })}</span>
            {post.tags.length > 0 && (
              <CascadeList className="flex flex-wrap items-center gap-2">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <MonoTag size="sm">{tag}</MonoTag>
                  </li>
                ))}
              </CascadeList>
            )}
            {hasOther && (
              // aria-label leads with the visible "{locale} → {otherLocale}" so it's a
              // substring of the accessible name (WCAG 2.5.3 Label in Name — MAI-661).
              <Link
                href={`/blog/${slug}`}
                locale={otherLocale}
                aria-label={`${locale} → ${otherLocale}, ${t('common.switchLanguage', { target: otherLocale.toUpperCase() })}`}
                className="hover:text-primary focus-visible:text-primary duration-base ease-out-expo ml-auto uppercase transition-colors"
              >
                {locale} → {otherLocale}
              </Link>
            )}
          </div>
        </header>

        <DashedDivider />

        <TableOfContents headings={headings} />

        <PostBody />
      </article>

      <DashedDivider />
      <ShareLinks url={shareUrl} title={post.title} />

      {(previous || next) && (
        <>
          <DashedDivider />
          <nav aria-label={t('nav.blog')} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {previous ? (
              <Link href={`/blog/${previous.slug}`} className="group flex flex-col gap-1">
                <span className="text-muted-foreground font-mono text-xs tracking-wide uppercase">
                  <span
                    aria-hidden
                    className="duration-base ease-out-expo inline-block transition group-hover:-translate-x-1 group-focus-visible:-translate-x-1"
                  >
                    ←
                  </span>{' '}
                  {t('post.previous')}
                </span>
                <span className="text-foreground group-hover:text-primary group-focus-visible:text-primary duration-base ease-out-expo text-pretty transition-colors">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden />
            )}
            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="group flex flex-col gap-1 sm:items-end sm:text-right"
              >
                <span className="text-muted-foreground font-mono text-xs tracking-wide uppercase">
                  {t('post.next')}{' '}
                  <span
                    aria-hidden
                    className="duration-base ease-out-expo inline-block transition group-hover:translate-x-1 group-focus-visible:translate-x-1"
                  >
                    →
                  </span>
                </span>
                <span className="text-foreground group-hover:text-primary group-focus-visible:text-primary duration-base ease-out-expo text-pretty transition-colors">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden />
            )}
          </nav>
        </>
      )}
    </Container>
  );
}
