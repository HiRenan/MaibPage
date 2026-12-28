import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { TalkList } from '@/components/talk-list';
import { talks } from '@/data/talks';

// Mock lê o pt.json real pelo caminho completo da chave: chave errada quebra aqui.
vi.mock('next-intl/server', async () => {
  const { default: pt } = await import('@/messages/pt.json');
  const read = (key: string) =>
    key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], pt);
  return { getLocale: async () => 'pt', getTranslations: async () => read };
});

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, ...props }: ComponentProps<'a'>) => <a href={`/pt${href}`} {...props} />,
}));

describe('TalkList', () => {
  it('lista toda palestra com data, título e onde foi', async () => {
    render(await TalkList());

    expect(screen.getAllByRole('listitem')).toHaveLength(talks.length);
    for (const { title, context } of talks) {
      expect(screen.getByRole('heading', { level: 3, name: title.pt })).toBeInTheDocument();
      expect(screen.getByText(context.pt)).toBeInTheDocument();
    }
    expect(screen.getByText('31 out 2026')).toHaveAttribute('datetime', '2026-10-31');
  });

  it('só a palestra gravada tem link, e ele diz qual é', async () => {
    render(await TalkList());

    const recorded = talks.filter((talk) => talk.href);
    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      recorded.map((talk) => talk.href),
    );
    expect(links[0]).toHaveAccessibleName(new RegExp(recorded[0]!.title.pt));
  });
});
