import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { FeaturedProjects } from '@/components/home/featured-projects';
import { projects } from '@/data/projects';
import { projectAnchor } from '@/lib/project-anchor';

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

const [lead, ...others] = projects.filter((project) => project.featured);

describe('FeaturedProjects', () => {
  it('mostra os featured dos dados, na ordem, e nenhum outro projeto', async () => {
    render(await FeaturedProjects());

    const names = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(names.map((name) => name?.replace('→', ''))).toEqual(
      [lead, ...others].map((project) => project?.name),
    );
  });

  it('a manchete tem os links do projeto; as chamadas levam à âncora na /projects', async () => {
    render(await FeaturedProjects());

    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'));
    expect(hrefs).toEqual([
      ...lead!.links.map(({ kind, href }) => (kind === 'article' ? `/pt${href}` : href)),
      ...others.map((project) => `/pt/projects#${projectAnchor(project.name)}`),
      '/pt/projects',
    ]);
  });
});

describe('projectAnchor', () => {
  it('gera um id único por projeto', () => {
    const anchors = projects.map((project) => projectAnchor(project.name));
    expect(new Set(anchors).size).toBe(projects.length);
    expect(projectAnchor('Mandatômetro')).toBe('mandatometro');
    expect(projectAnchor('Freedom.AI · SDR')).toBe('freedomai-sdr');
  });
});
