import { describe, expect, it } from 'vitest';

import { formatDate } from '@/lib/dates';

describe('formatDate', () => {
  it('formata ano, mês e dia no padrão de cada idioma', () => {
    expect(formatDate('2026', 'pt')).toBe('2026');
    expect(formatDate('2026-04', 'pt')).toBe('abr 2026');
    expect(formatDate('2026-12-26', 'pt')).toBe('26 dez 2026');
    expect(formatDate('2026', 'en')).toBe('2026');
    expect(formatDate('2026-04', 'en')).toBe('Apr 2026');
    expect(formatDate('2026-12-26', 'en')).toBe('Dec 26, 2026');
  });

  it('year: false tira o ano, menos quando ele é a data inteira', () => {
    expect(formatDate('2026-04', 'pt', { year: false })).toBe('abr');
    expect(formatDate('2026-12-26', 'pt', { year: false })).toBe('26 dez');
    expect(formatDate('2026-12-26', 'en', { year: false })).toBe('Dec 26');
    expect(formatDate('2026', 'pt', { year: false })).toBe('2026');
  });

  it('não desloca o primeiro dia do mês por causa do fuso', () => {
    expect(formatDate('2026-01-01', 'pt')).toBe('1 jan 2026');
    expect(formatDate('2026-01', 'en')).toBe('Jan 2026');
  });
});
