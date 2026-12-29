import { getLocale, getTranslations } from 'next-intl/server';

import { CommandMenu } from '@/components/command-menu';
import { LocaleSwitcher } from '@/components/LocaleSwitcher';
import { MaibLogo } from '@/components/maib-logo';
import { NavLinks } from '@/components/nav-links';
import { Container } from '@/components/ui/container';
import { DashedDivider } from '@/components/ui/dashed-divider';
import { projects } from '@/data/projects';
import { Link } from '@/i18n/navigation';
import { getPostCommandItems, type Locale } from '@/lib/posts';
import { projectAnchor } from '@/lib/project-anchor';

// Apenas o índice de busca chega ao cliente. O texto completo fica na página de projetos.
const projectIndex = projects.map(({ name, stack }) => ({
  name,
  stack,
  href: `/projects#${projectAnchor(name)}`,
}));

// Chrome global topo. No mobile a nav quebra pra linha de baixo (order + wrap),
// sem hambúrguer — público é desktop-quase-sempre e são só 4 itens. Do md pra cima,
// grid 1fr·auto·1fr: a nav fica no eixo da página (o mesmo das colunas de conteúdo),
// não no meio do que sobra entre a marca e os controles. Controles em w-max: perto
// de 768px a nav sai uns px do eixo em vez de o "pt → en" quebrar em duas linhas.
export async function SiteHeader() {
  const t = await getTranslations();
  // Posts indexados no servidor (lê fs); passados como prop pra paleta client (MAI-483).
  const locale = (await getLocale()) as Locale;
  const posts = getPostCommandItems(locale);

  return (
    <header className="border-border border-b border-dashed">
      <Container
        size="lg"
        className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3 py-4 md:grid md:h-16 md:grid-cols-[1fr_auto_1fr] md:gap-x-6 md:py-0"
      >
        {/* A logo completa, com o nome desenhado. Fora de link, foco e estado ativo, é o
            único laranja da página (Regra do Mono Quente: a cor aponta a marca). O
            -my-px deixa os 33px caberem na linha de 32px do mobile sem crescer o topo, e o
            gap-x-2 segura os controles ao lado da logo em 320px com texto espaçado (WCAG
            1.4.12). */}
        <Link
          href="/"
          aria-label={`MAIB · ${t('nav.home')}`}
          className="duration-base ease-out-expo order-1 inline-flex items-center transition-opacity hover:opacity-80 md:justify-self-start"
        >
          <MaibLogo className="-my-px h-8.25 w-auto md:h-9" />
        </Link>

        <nav aria-label={t('a11y.mainNav')} className="order-3 w-full md:order-2 md:w-auto">
          <NavLinks />
        </nav>

        <div className="order-2 flex items-center gap-3 md:order-3 md:w-max md:justify-self-end">
          <DashedDivider orientation="vertical" className="mx-0 hidden h-5 self-center md:block" />
          <LocaleSwitcher />
          <CommandMenu posts={posts} projects={projectIndex} />
        </div>
      </Container>
    </header>
  );
}
