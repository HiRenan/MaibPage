'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/i18n/navigation';
import { NAV_ITEMS } from '@/lib/nav';
import { cn } from '@/lib/utils';

// Nav principal. Client por causa do usePathname (estado ativo). Item ativo
// sinaliza por cor + peso + aria-current — nunca só por cor (daltônico-safe).
// flex-wrap: com espaçamento de texto aumentado (WCAG 1.4.12), em 320px o "Blog"
// desce de linha em vez de vazar da tela. O py-1.5 dá 32px de alvo de toque.
export function NavLinks() {
  const t = useTranslations('nav');
  const pathname = usePathname();

  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-6">
      {NAV_ITEMS.map(({ href, key }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'duration-base ease-out-expo relative inline-block py-1.5 text-sm transition-colors',
                // Underline animado por pseudo-elemento: transform-only (scale-x,
                // origem à esquerda), nunca width — física do vocabulário.
                'after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current',
                'after:duration-base after:ease-out-expo after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100',
                active ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {t(key)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
