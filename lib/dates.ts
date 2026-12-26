import type { Locale } from '@/lib/posts';

const INTL_LOCALE: Record<Locale, string> = { pt: 'pt-BR', en: 'en-US' };

// Formato único de data do site, pra 'YYYY', 'YYYY-MM' ou 'YYYY-MM-DD':
//   pt: 2026 · abr 2026 · 26 dez 2026      en: 2026 · Apr 2026 · Dec 26, 2026
// `year: false` tira o ano quando ele já aparece ao lado (grupo do blog, período
// dentro do mesmo ano). O valor cru continua no <time dateTime>. Só o nome do mês
// passa pelo Intl, em UTC, então a data nunca desloca um dia por fuso.
export function formatDate(value: string, locale: Locale, { year = true } = {}): string {
  const [y = '', m, d] = value.split('-');
  if (!m) return y;

  const month = new Intl.DateTimeFormat(INTL_LOCALE[locale], { month: 'short', timeZone: 'UTC' })
    .format(new Date(Date.UTC(Number(y), Number(m) - 1, 1)))
    .replace('.', '');

  if (!d) return year ? `${month} ${y}` : month;
  if (locale === 'pt') return `${Number(d)} ${month}${year ? ` ${y}` : ''}`;
  return `${month} ${Number(d)}${year ? `, ${y}` : ''}`;
}
