import { cn } from '@/lib/utils';

type ExternalLinkProps = {
  href: string;
  label: string;
  // Complemento só pro leitor de tela: do que é o link + aviso de nova aba. Sem ele,
  // uma lista de projetos vira "Código, Código, Código".
  srHint: string;
};

// Link externo em ember, SEMPRE sublinhado (significado nunca só por cor), nova aba
// com rel seguro e ↗ que desliza na própria diagonal.
export function ExternalLink({ href, label, srHint }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group text-primary decoration-primary/40 font-medium underline underline-offset-2',
        'duration-base ease-out-expo hover:decoration-primary transition-colors',
      )}
    >
      {label}
      <span
        aria-hidden
        className="duration-base ease-out-expo ml-0.5 inline-block font-mono text-sm transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
      >
        ↗
      </span>{' '}
      <span className="sr-only">({srHint})</span>
    </a>
  );
}
