import { getLocale, getTranslations } from 'next-intl/server';

import { ArrowLink } from '@/components/ui/arrow-link';
import { DateRange } from '@/components/ui/date-range';
import { Section } from '@/components/ui/section';
import { experience } from '@/data/experience';
import type { Locale } from '@/lib/posts';

// Trajetória em resumo na home: uma linha por trabalho, direto de data/experience.ts
// (período, cargo, empresa). O detalhe fica na /experience e na /about.
export async function Career() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();

  return (
    <Section id="home-career" heading={t('home.career.heading')}>
      <p className="text-foreground text-lg text-pretty">{t('home.about.p3')}</p>

      <ol className="flex flex-col">
        {experience.map((item) => (
          <li
            key={`${item.start}-${item.company}`}
            className="border-border grid gap-x-8 gap-y-1 border-t border-dashed py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline"
          >
            <DateRange
              start={item.start}
              end={item.end}
              presentLabel={t('experience.present')}
              locale={locale}
            />
            <div>
              <h3 className="text-foreground font-medium text-pretty">{item.role[locale]}</h3>
              <p className="text-muted-foreground text-sm">{item.company}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap gap-x-8 gap-y-3">
        <ArrowLink href="/experience">{t('home.career.viewAll')}</ArrowLink>
        <ArrowLink href="/about">{t('home.about.readMore')}</ArrowLink>
      </div>
    </Section>
  );
}
