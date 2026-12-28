import { PRESENT } from '@/data/experience';
import { formatDate } from '@/lib/dates';
import type { Locale } from '@/lib/posts';

type DateRangeProps = {
  start: string;
  end: string; // data ('YYYY'|'YYYY-MM') OU o sentinela PRESENT -> vira presentLabel
  presentLabel: string;
  locale: Locale;
};

// Período em mono, sem repetir ano: início = fim sai uma vez só ("2025") e meses do
// mesmo ano dividem o ano ("abr → dez 2026"). A seta é decorativa (aria-hidden) e
// fica colada ao início, então quando não cabe quem desce de linha é o fim.
export function DateRange({ start, end, presentLabel, locale }: DateRangeProps) {
  const single = start === end;
  const ongoing = end === PRESENT;
  const sameYear = start.slice(0, 4) === end.slice(0, 4);

  return (
    <p className="text-muted-foreground flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-mono text-sm">
      <span className="flex gap-x-1.5 whitespace-nowrap">
        <time dateTime={start}>{formatDate(start, locale, { year: single || !sameYear })}</time>
        {!single && <span aria-hidden>→</span>}
      </span>
      {ongoing && <span className="text-foreground">{presentLabel}</span>}
      {!ongoing && !single && (
        <time dateTime={end} className="whitespace-nowrap">
          {formatDate(end, locale)}
        </time>
      )}
    </p>
  );
}
