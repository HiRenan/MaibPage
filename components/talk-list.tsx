import { getLocale, getTranslations } from 'next-intl/server';

import { ExternalLink } from '@/components/ui/external-link';
import { talks } from '@/data/talks';
import { formatDate } from '@/lib/dates';
import type { Locale } from '@/lib/posts';
import { cn } from '@/lib/utils';

// Palestras e workshops (home e /experience), direto de data/talks.ts: data em mono
// na mesma coluna da Timeline, título, onde foi e a gravação quando existe.
export async function TalkList() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();

  return (
    <ul className="flex flex-col">
      {talks.map(({ date, title, context, href }, index) => (
        <li
          key={`${date}-${title.pt}`}
          className={cn(
            'grid gap-x-8 gap-y-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[9rem_minmax(0,1fr)]',
            index > 0 && 'border-border border-t border-dashed',
          )}
        >
          <time dateTime={date} className="text-muted-foreground font-mono text-sm leading-7">
            {formatDate(date, locale)}
          </time>
          <div className="flex flex-col gap-1">
            <h3 className="text-foreground text-lg font-semibold tracking-tight text-pretty">
              {title[locale]}
            </h3>
            <p className="text-muted-foreground text-pretty">{context[locale]}</p>
            {href && (
              <p className="mt-1">
                <ExternalLink
                  href={href}
                  label={t('talks.watch')}
                  srHint={`${title[locale]}, ${t('a11y.opensInNewTab')}`}
                />
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
