import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { Career } from '@/components/home/career';
import { FeaturedPosts } from '@/components/home/featured-posts';
import { FeaturedProjects } from '@/components/home/featured-projects';
import { Hero } from '@/components/home/hero';
import { JsonLd } from '@/components/json-ld';
import { MaibBlock } from '@/components/maib-block';
import { TalkList } from '@/components/talk-list';
import { Container } from '@/components/ui/container';
import { DashedDivider } from '@/components/ui/dashed-divider';
import { Section } from '@/components/ui/section';
import { routing } from '@/i18n/routing';
import { getFeaturedPosts, type Locale } from '@/lib/posts';
import { ogImagePath, openGraphBase, personJsonLd } from '@/lib/seo';

type Props = {
  params: Promise<{ locale: string }>;
};

// Title/description/canonical/hreflang vêm do root layout. Aqui só o que falta na
// home: openGraph (type website) + card OG + twitter. og:title/og:description caem
// por fallback no title/description herdados — sem redefinir. A imagem é o card
// dinâmico (/api/og); título = role do hero, kicker fixo = maib.com.br.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'home' });

  const ogTitle = t('hero.role');

  return {
    openGraph: {
      ...openGraphBase(locale),
      type: 'website',
      url: `/${locale}`,
      images: [{ url: ogImagePath(ogTitle), width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: 'summary_large_image',
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const t = await getTranslations('talks');
  const posts = getFeaturedPosts(locale as Locale, 3);

  // Ordem da jornada: quem é e a prova (hero), o trabalho, o caminho, o que ensina, o
  // que escreve e, quieta no fim, a oferta da MAIB. Projetos, trajetória e palestras
  // saem de data/*.ts; os posts, do índice do blog.
  return (
    <Container size="sm" className="flex flex-col py-20 sm:py-28">
      <JsonLd data={personJsonLd(locale as Locale)} />
      <Hero />

      <DashedDivider className="my-14" />
      <FeaturedProjects />

      <DashedDivider className="my-14" />
      <Career />

      <DashedDivider className="my-14" />
      <Section id="home-talks" heading={t('heading')}>
        <TalkList />
      </Section>

      {/* Posts só aparecem se há post: evita seção (e divisor) órfãos sem conteúdo. */}
      {posts.length > 0 && (
        <>
          <DashedDivider className="my-14" />
          <FeaturedPosts posts={posts} />
        </>
      )}

      <DashedDivider className="my-14" />
      <MaibBlock />
    </Container>
  );
}
