import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { MaibBlock } from '@/components/maib-block';
import { ArrowLink } from '@/components/ui/arrow-link';
import { Container } from '@/components/ui/container';
import { DashedDivider } from '@/components/ui/dashed-divider';
import { Section } from '@/components/ui/section';
import { routing } from '@/i18n/routing';
import { ogImagePath, openGraphBase, pageAlternates } from '@/lib/seo';
import { cn } from '@/lib/utils';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'about' });

  // Rota (não post) -> existe em todos os locales -> hreflang completo (lib/seo).
  const ogTitle = t('title');

  return {
    title: t('metaTitle'),
    description: t('lead'),
    alternates: pageAlternates(locale, (l) => `/${l}/about`),
    openGraph: {
      ...openGraphBase(locale),
      type: 'website',
      url: `/${locale}/about`,
      images: [{ url: ogImagePath(ogTitle), width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations('about');
  // Reuso da home: o nome (alt do avatar) e o rótulo do link pra /experience.
  const tHome = await getTranslations('home');
  const values = t.raw('values.items') as { term: string; description: string }[];

  return (
    <Container size="sm" className="flex flex-col py-20 sm:py-28">
      {/* O título vem primeiro no HTML. No celular, a foto aparece acima dele. */}
      <header className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:gap-10">
        <div className="flex flex-1 flex-col gap-4">
          <h1 className="enter-rise text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {t('title')}
          </h1>
          <p className="enter-rise enter-rise-2 text-muted-foreground text-lg text-pretty">
            {t('lead')}
          </p>
        </div>
        <Image
          src="/renan-mocelin.png"
          alt={tHome('hero.name')}
          width={176}
          height={176}
          sizes="(min-width: 640px) 176px, 160px"
          className="h-auto w-40 shrink-0 self-start rounded-sm border sm:w-44"
        />
      </header>

      <DashedDivider className="my-12" />

      {/* Bio longa: abre sem heading — é o read primário da página, igual à seção
          Sobre da home. Lead em destaque já vive no header acima. */}
      <section className="flex flex-col gap-4">
        <p className="text-foreground text-lg text-pretty">{t('bio.p1')}</p>
        <p className="text-muted-foreground text-pretty">{t('bio.p2')}</p>
        <p className="text-muted-foreground text-pretty">{t('bio.p3')}</p>
      </section>

      <DashedDivider className="my-12" />

      {/* Valores: <dl> com hairlines tracejadas entre as linhas. Termo na grotesca
          (foreground), explicação numa linha (muted). Sem card, sem bullet — e o
          par termo/descrição é separado por layout, nunca por em dash no DOM. */}
      <Section id="about-values" heading={t('values.heading')}>
        <dl className="flex flex-col">
          {values.map(({ term, description }, index) => (
            <div
              key={term}
              className={cn(
                'flex flex-col gap-1 py-4 sm:flex-row sm:gap-8',
                index > 0 && 'border-border border-t border-dashed',
              )}
            >
              <dt className="text-foreground shrink-0 font-medium sm:w-36">{term}</dt>
              <dd className="text-muted-foreground text-pretty">{description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <DashedDivider className="my-12" />

      {/* Jornada: o caminho e os prêmios em dois parágrafos, com os fatos de
          data/experience.ts. O detalhe por cargo fica na /experience. */}
      <Section id="about-journey" heading={t('journey.heading')}>
        <div className="flex flex-col gap-4">
          <p className="text-muted-foreground text-pretty">{t('journey.body')}</p>
          <p className="text-muted-foreground text-pretty">{t('journey.awards')}</p>
        </div>
        <ArrowLink href="/experience">{tHome('career.viewAll')}</ArrowLink>
      </Section>

      <DashedDivider className="my-12" />

      {/* Fecho igual ao da home: o bloco da MAIB (oferta + contato). */}
      <MaibBlock />
    </Container>
  );
}
