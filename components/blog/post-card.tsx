import { CascadeList } from '@/components/ui/cascade-list';
import { MonoTag } from '@/components/ui/mono-tag';
import { Link } from '@/i18n/navigation';

export type PostCardProps = {
  slug: string;
  title: string;
  description: string;
  dateTime: string; // ISO 'YYYY-MM-DD' pro atributo <time> (machine-readable)
  dateLabel: string; // data formatada pra leitura (dia + mês; o ano vive no grupo)
  readingTimeLabel: string;
  tags: string[];
};

// Apresentacional (MAI-509): data e tempo de leitura na coluna de 9rem (a mesma da
// Timeline), conteúdo à direita. O Link embrulha o card inteiro -> um único alvo focável. Plano em repouso; no hover/foco pinta um painel quente (luz, não glow,
// via --accent) e acende o título em ember. Tags = display-only (span), nunca
// links aninhados (= <a> dentro de <a>, HTML inválido + a11y ruim); o mecanismo
// de filtro é a linha do topo.
export function PostCard({
  slug,
  title,
  description,
  dateTime,
  dateLabel,
  readingTimeLabel,
  tags,
}: PostCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group hover:bg-accent focus-visible:bg-accent duration-base ease-out-expo -mx-4 grid gap-x-8 gap-y-2 rounded-sm px-4 py-6 transition-colors sm:grid-cols-[9rem_minmax(0,1fr)]"
    >
      <p className="text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground duration-base ease-out-expo flex flex-wrap items-baseline gap-x-3 font-mono text-sm leading-7 transition-colors sm:flex-col sm:gap-y-0">
        <time dateTime={dateTime}>{dateLabel}</time>
        <span className="text-xs leading-7 sm:leading-5">{readingTimeLabel}</span>
      </p>

      <div>
        <h3 className="text-foreground group-hover:text-primary group-focus-visible:text-primary duration-base ease-out-expo text-xl font-semibold tracking-tight text-pretty transition-colors">
          {title}
          {/* Indicador visível em repouso (affordance de link sem hover — crítica P2);
              no hover desliza e acende junto do título. Decorativo: aria-hidden. */}
          <span
            aria-hidden
            className="text-muted-foreground group-hover:text-primary group-focus-visible:text-primary duration-base ease-out-expo ml-2 inline-block font-mono text-sm font-normal transition group-hover:translate-x-1 group-focus-visible:translate-x-1"
          >
            →
          </span>
        </h3>

        <p className="text-muted-foreground mt-2 text-pretty">{description}</p>

        {tags.length > 0 && (
          <CascadeList className="mt-4 flex flex-wrap items-center gap-2">
            {tags.map((tag) => (
              <li key={tag}>
                <MonoTag size="sm">{tag}</MonoTag>
              </li>
            ))}
          </CascadeList>
        )}
      </div>
    </Link>
  );
}
