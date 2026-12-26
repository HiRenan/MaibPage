import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Awards, type AwardEntry } from '@/components/experience/awards';

const entries: AwardEntry[] = [
  {
    year: '2026',
    event: 'ActInSpace',
    result:
      'Airbus Prize, prêmio especial da Airbus na final mundial, em Bordeaux, representando o Brasil.',
  },
  { year: '2025', event: 'AKCIT', result: '2º lugar com um projeto de IA generativa.' },
];

describe('Awards', () => {
  it('renderiza o ano em <time> com dateTime machine-readable', () => {
    render(<Awards entries={entries} />);
    const year = screen.getByText('2026');
    expect(year.tagName).toBe('TIME');
    expect(year).toHaveAttribute('datetime', '2026');
  });

  it('renderiza evento (heading) e resultado', () => {
    render(<Awards entries={entries} />);
    expect(screen.getByRole('heading', { name: 'ActInSpace' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'Airbus Prize, prêmio especial da Airbus na final mundial, em Bordeaux, representando o Brasil.',
      ),
    ).toBeInTheDocument();
  });

  it('com link, aponta pra publicação em nova aba; sem link, não renderiza nada', () => {
    render(
      <Awards
        entries={[
          {
            ...entries[0]!,
            link: {
              href: 'https://example.com/post',
              label: 'Ver no LinkedIn',
              srHint: 'ActInSpace, abre em nova aba',
            },
          },
          entries[1]!,
        ]}
      />,
    );
    const link = screen.getByRole('link', {
      name: 'Ver no LinkedIn (ActInSpace, abre em nova aba)',
    });
    expect(link).toHaveAttribute('href', 'https://example.com/post');
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('separa os itens com DashedDivider (n - 1 separadores)', () => {
    render(<Awards entries={entries} />);
    expect(screen.getAllByRole('separator')).toHaveLength(entries.length - 1);
  });
});
