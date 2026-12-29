import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { SiteHeader } from '@/components/site-header';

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

// Os controles client têm teste próprio; aqui só interessa a marca.
vi.mock('@/components/command-menu', () => ({ CommandMenu: () => null }));
vi.mock('@/components/LocaleSwitcher', () => ({ LocaleSwitcher: () => null }));
vi.mock('@/components/nav-links', () => ({ NavLinks: () => null }));

describe('SiteHeader', () => {
  it('leva à home pela logo desenhada, com nome acessível e sem "MAIB" em fonte ao lado', async () => {
    render(await SiteHeader());

    const home = screen.getByRole('link', { name: 'MAIB · Início' });
    expect(home).toHaveAttribute('href', '/pt/');
    expect(home.querySelector('svg')).toHaveAttribute('aria-hidden');
    expect(home.textContent).toBe('');
  });
});
