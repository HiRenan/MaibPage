import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { BlogList } from '@/components/blog/blog-list';
import { Container } from '@/components/ui/container';
import { routing } from '@/i18n/routing';
import { formatDate } from '@/lib/dates';
import { getAllPosts, getAllTags } from '@/lib/posts';
import { ogImagePath, openGraphBase, pageAlternates } from '@/lib/seo';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'blog' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  // O índice existe em todos os locales (é rota, não post) -> hreflang completo (lib/seo).
  const ogTitle = tNav('blog');

  return {
    title: t('metaTitle'),
    description: t('description'),
    alternates: pageAlternates(locale, (l) => `/${l}/blog`),
    openGraph: {
      ...openGraphBase(locale),
      type: 'website',
      url: `/${locale}/blog`,
      images: [{ url: ogImagePath(ogTitle), width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function BlogIndexPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const posts = getAllPosts(locale);
  // Filtro só com tag que junta posts: a de um post só já aparece no próprio card.
  const tags = getAllTags(locale).filter(
    (tag) => posts.filter((post) => post.tags.includes(tag)).length > 1,
  );
  const t = await getTranslations();

  // Só o serializável cruza a fronteira RSC -> client (sem lang/fallback).
  const items = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    dateLabel: formatDate(post.date, locale, { year: false }),
    tags: post.tags,
    readingTime: post.readingTime,
  }));

  return (
    <Container size="sm" className="py-20 sm:py-28">
      <header>
        <h1 className="enter-rise text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {t('nav.blog')}
        </h1>
        <p className="enter-rise enter-rise-2 text-muted-foreground mt-4 text-lg text-pretty">
          {t('blog.description')}
        </p>
      </header>

      <div className="mt-12">
        <BlogList posts={items} tags={tags} />
      </div>
    </Container>
  );
}
