import { CascadeList } from '@/components/ui/cascade-list';
import { ExternalLink } from '@/components/ui/external-link';
import { MonoTag } from '@/components/ui/mono-tag';
import type { ProjectLink } from '@/data/projects';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export type ProjectCardLink = {
  kind: ProjectLink['kind'];
  href: string;
  label: string; // resolvido pelo locale na página (messages.projects.links[kind])
};

export type ProjectCardProps = {
  id?: string; // âncora (projectAnchor), alvo dos destaques da home
  name: string;
  year: string;
  role: string;
  description: string;
  stack: string[];
  links: ProjectCardLink[];
  newTabLabel: string; // messages.a11y.opensInNewTab, resolvido na página
  featured?: boolean; // título grande e texto em foreground
  heading?: 'h2' | 'h3'; // nível que cabe no outline de quem chama
};

// Um projeto: nome à esquerda e ano em mono na mesma linha de base, à direita. Aqui
// quem puxa é o nome (na Timeline é a data), então o texto corre na coluna inteira.
// Apresentacional/server: a página resolve idioma e rótulos antes de passar.
export function ProjectCard({
  id,
  name,
  year,
  role,
  description,
  stack,
  links,
  newTabLabel,
  featured = false,
  heading: Heading = 'h2',
}: ProjectCardProps) {
  return (
    <article id={id} className="flex scroll-mt-12 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-6">
          <Heading
            className={cn(
              'text-foreground tracking-tight text-balance',
              featured ? 'text-3xl font-bold sm:text-4xl' : 'text-xl font-semibold',
            )}
          >
            {name}
          </Heading>
          <time dateTime={year} className="text-muted-foreground shrink-0 font-mono text-sm">
            {year}
          </time>
        </div>
        <p className="text-muted-foreground text-sm">{role}</p>
      </div>
      <p className={cn('text-pretty', featured ? 'text-foreground' : 'text-muted-foreground')}>
        {description}
      </p>
      {stack.length > 0 && (
        <CascadeList className="flex flex-wrap items-center gap-2">
          {stack.map((tech) => (
            <li key={tech}>
              <MonoTag size="sm">{tech}</MonoTag>
            </li>
          ))}
        </CascadeList>
      )}
      {links.length > 0 && (
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {links.map((link) => (
            <li key={link.kind}>
              {link.kind === 'article' ? (
                <Link
                  href={link.href}
                  className="text-primary decoration-primary/40 hover:decoration-primary font-medium underline underline-offset-2"
                >
                  {link.label}
                  <span className="sr-only"> ({name})</span>
                </Link>
              ) : (
                <ExternalLink
                  href={link.href}
                  label={link.label}
                  srHint={`${name}, ${newTabLabel}`}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
