import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';

import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { ProjectCard } from '@/components/projects/project-card';
import { Container } from '@/components/ui/container';
import { DashedDivider } from '@/components/ui/dashed-divider';
import { Section } from '@/components/ui/section';
import { projects, type Project } from '@/data/projects';
import { routing } from '@/i18n/routing';
import { projectAnchor } from '@/lib/project-anchor';
import { ogImagePath, openGraphBase, pageAlternates } from '@/lib/seo';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'projects' });

  // Rota (não post) -> existe em todos os locales -> hreflang completo (lib/seo).
  const ogTitle = t('title');

  return {
    title: t('metaTitle'),
    description: t('lead'),
    alternates: pageAlternates(locale, (l) => `/${l}/projects`),
    openGraph: {
      ...openGraphBase(locale),
      type: 'website',
      url: `/${locale}/projects`,
      images: [{ url: ogImagePath(ogTitle), width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations();
  // DADOS (data/projects.ts) -> props string, escolhendo o idioma do locale. Os
  // `featured` abrem a página em tamanho grande; o resto vem numa seção própria, um
  // nível abaixo no outline.
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  const card = (project: Project) => ({
    id: projectAnchor(project.name),
    name: project.name,
    year: project.year,
    role: project.role[locale],
    description: project.description[locale],
    stack: project.stack,
    links: project.links.map(({ kind, href }) => ({
      kind,
      href,
      label: t(`projects.links.${kind}`),
    })),
    newTabLabel: t('a11y.opensInNewTab'),
  });

  return (
    <Container size="sm" className="flex flex-col py-20 sm:py-28">
      <header className="flex flex-col gap-4">
        <h1 className="enter-rise text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {t('projects.title')}
        </h1>
        <p className="enter-rise enter-rise-2 text-muted-foreground text-lg text-pretty">
          {t('projects.lead')}
        </p>
      </header>

      {featured.map((project) => (
        <Fragment key={project.name}>
          <DashedDivider className="my-12" />
          <ProjectCard {...card(project)} featured />
        </Fragment>
      ))}

      {others.length > 0 && (
        <>
          <DashedDivider className="my-12" />
          <Section id="projects-others" heading={t('projects.others')}>
            <div className="flex flex-col">
              {others.map((project, index) => (
                <Fragment key={project.name}>
                  {index > 0 && <DashedDivider />}
                  <ProjectCard {...card(project)} heading="h3" />
                </Fragment>
              ))}
            </div>
          </Section>
        </>
      )}
    </Container>
  );
}
