import type { ReactNode } from 'react';

import { Link } from '@/i18n/navigation';

// Link interno de "ver mais" no fim de uma seção: mono, com a seta que desliza no
// hover e no foco.
export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group text-muted-foreground hover:text-primary focus-visible:text-primary duration-base ease-out-expo self-start font-mono text-sm underline-offset-4 transition-colors hover:underline"
    >
      {children}{' '}
      <span
        aria-hidden
        className="duration-base ease-out-expo inline-block transition group-hover:translate-x-1 group-focus-visible:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
