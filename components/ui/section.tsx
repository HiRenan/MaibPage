import type { ReactNode } from 'react';

type SectionProps = { id: string; heading: string; children: ReactNode };

// Seção de página: rótulo mono ▸ (o h2) + conteúdo. O rótulo é quieto de propósito;
// quem faz a hierarquia é o tamanho dos títulos que vêm dentro. O ▸ é aria-hidden,
// então fica fora do nome acessível da região.
export function Section({ id, heading, children }: SectionProps) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6">
      <h2 id={id} className="text-muted-foreground font-mono text-sm font-medium tracking-[0.12em]">
        <span aria-hidden>▸ </span>
        {heading}
      </h2>
      {children}
    </section>
  );
}
