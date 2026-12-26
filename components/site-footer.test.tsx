import { render, screen, within } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SiteFooter } from '@/components/site-footer';
import messages from '@/messages/pt.json';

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

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('SiteFooter', () => {
  it('renderiza o link público do Umami com contrato externo e a11y', async () => {
    vi.stubEnv('NEXT_PUBLIC_UMAMI_SHARE_URL', 'https://cloud.umami.is/share/public-maib');

    render(await SiteFooter());

    const analytics = screen.getByRole('link', {
      name: 'Ver estatísticas públicas do site (abre em nova aba)',
    });
    expect(analytics).toHaveAttribute('href', 'https://cloud.umami.is/share/public-maib');
    expect(analytics).toHaveAttribute('target', '_blank');
    expect(analytics.getAttribute('rel')).toContain('noopener');
    expect(analytics).toHaveAttribute(
      'title',
      'Ver estatísticas públicas do site (abre em nova aba)',
    );
    expect(analytics.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

    expect(screen.getByRole('link', { name: 'Perfil do Renan no GitHub' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Assinar o feed RSS' })).toHaveAttribute(
      'href',
      '/api/rss/pt.xml',
    );
  });

  it('omite o link público quando a Share URL não está configurada', async () => {
    render(await SiteFooter());

    expect(screen.queryByRole('link', { name: /estatísticas públicas/i })).toBeNull();
    expect(screen.getAllByRole('link')).toHaveLength(8);
  });

  it('diz quem é e leva às páginas do site numa nav com nome próprio', async () => {
    render(await SiteFooter());

    expect(screen.getByText(messages.footer.tagline)).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: messages.a11y.footerNav });
    const hrefs = within(nav)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));
    expect(hrefs).toEqual(['/pt/about', '/pt/experience', '/pt/projects', '/pt/blog']);
  });
});
