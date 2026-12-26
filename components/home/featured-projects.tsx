import { getLocale, getTranslations } from 'next-intl/server';

import { ProjectCard } from '@/components/projects/project-card';
import { ArrowLink } from '@/components/ui/arrow-link';
import { Section } from '@/components/ui/section';
import { projects } from '@/data/projects';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/lib/posts';
import { projectAnchor } from '@/lib/project-anchor';

// Destaques da home, direto dos `featured` de data/projects.ts: o primeiro abre como
// manchete (nome grande, texto inteiro, links), os outros viram chamadas em duas
// colunas que levam ao projeto na /projects. Sem card e sem moldura: a hierarquia é
// de tamanho, separada pela hairline tracejada.
export async function FeaturedProjects() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const [lead, ...others] = projects.filter((project) => project.featured);
  if (!lead) return null;

  return (
    <Section id="home-projects" heading={t('home.projects.heading')}>
      <ProjectCard
        name={lead.name}
        year={lead.year}
        role={lead.role[locale]}
        description={lead.description[locale]}
        stack={lead.stack}
        links={lead.links.map(({ kind, href }) => ({
          kind,
          href,
          label: t(`projects.links.${kind}`),
        }))}
        newTabLabel={t('a11y.opensInNewTab')}
        heading="h3"
        featured
      />

      {others.length > 0 && (
        <ul className="border-border grid gap-8 border-t border-dashed pt-6 sm:grid-cols-2">
          {others.map((project) => (
            <li key={project.name} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold tracking-tight">
                  <Link
                    href={`/projects#${projectAnchor(project.name)}`}
                    className="group text-foreground hover:text-primary focus-visible:text-primary duration-base ease-out-expo transition-colors"
                  >
                    {project.name}
                    <span
                      aria-hidden
                      className="text-muted-foreground group-hover:text-primary group-focus-visible:text-primary duration-base ease-out-expo ml-2 inline-block font-mono text-sm font-normal transition group-hover:translate-x-1 group-focus-visible:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </h3>
                <p className="text-muted-foreground text-sm">{project.role[locale]}</p>
              </div>
              <p className="text-muted-foreground text-pretty">{project.description[locale]}</p>
            </li>
          ))}
        </ul>
      )}

      <ArrowLink href="/projects">{t('home.projects.viewAll')}</ArrowLink>
    </Section>
  );
}
