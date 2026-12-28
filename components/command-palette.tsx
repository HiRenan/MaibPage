'use client';

import { Briefcase, FileText, FolderGit2, Home, Languages, User } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { RefObject } from 'react';
import { Dialog } from 'radix-ui';

import type { MenuContent } from '@/components/command-menu';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { formatDate } from '@/lib/dates';

type CommandPaletteProps = MenuContent & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  search: string;
  onSearchChange: (search: string) => void;
  triggerRef?: RefObject<HTMLButtonElement | null>;
};

// Aceita também nomes sem acento, como "mandatometro".
function searchable(value: string) {
  const plain = value.normalize('NFD').replace(/\p{M}/gu, '');
  return plain === value ? value : `${value} ${plain}`;
}

const navItems = [
  { href: '/', key: 'home', Icon: Home },
  { href: '/about', key: 'about', Icon: User },
  { href: '/experience', key: 'experience', Icon: Briefcase },
  { href: '/projects', key: 'projects', Icon: FolderGit2 },
  { href: '/blog', key: 'blog', Icon: FileText },
] as const;

// O componente-assinatura e o único vidro do sistema: slab frosted matte
// (metáfora Spotlight/Raycast) sobre um scrim quente que escurece a página.
// Vidro = --popover translúcido + backdrop-blur; NUNCA luz colorida atrás (= neon).
// Entrada coreografada (ease-out-expo) via globals.css; reduced-motion zera lá.
export function CommandPalette({
  open,
  onOpenChange,
  search,
  onSearchChange,
  triggerRef,
  posts,
  projects,
}: CommandPaletteProps) {
  const t = useTranslations('command');
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const other = routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;
  const switchLabel = tCommon('switchLanguage', { target: other.toUpperCase() });

  // Fecha antes de agir: a paleta não fica pendurada sobre a navegação.
  function run(action: () => void) {
    onOpenChange(false);
    action();
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-background/60 fixed inset-0 z-50 backdrop-blur-sm data-[state=closed]:animate-[cmdk-overlay-out_120ms_ease-out] data-[state=open]:animate-[cmdk-overlay-in_160ms_var(--ease-out-expo)]" />
        <Dialog.Content
          aria-label={t('title')}
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            // Devolve o foco ao trigger (a11y): Radix não restaura sozinho porque
            // a abertura é por estado manual, não por Dialog.Trigger.
            event.preventDefault();
            // O botão fica no topo. Devolver o foco não deve tirar o projeto da tela.
            triggerRef?.current?.focus({ preventScroll: true });
          }}
          className="border-border bg-popover/80 fixed inset-x-4 top-[15vh] z-50 mx-auto max-w-xl origin-top overflow-hidden rounded-sm border shadow-2xl shadow-black/40 backdrop-blur-xl outline-none data-[state=closed]:animate-[cmdk-panel-out_140ms_ease-out] data-[state=open]:animate-[cmdk-panel-in_240ms_var(--ease-out-expo)]"
        >
          <Dialog.Title className="sr-only">{t('title')}</Dialog.Title>
          <Command loop className="bg-transparent">
            <CommandInput
              placeholder={t('placeholder')}
              value={search}
              onValueChange={onSearchChange}
            />
            <CommandList>
              <CommandEmpty>{t('empty')}</CommandEmpty>

              <CommandGroup heading={t('group.navigation')}>
                {navItems.map(({ href, key, Icon }) => (
                  <CommandItem
                    key={href}
                    value={tNav(key)}
                    onSelect={() => run(() => router.push(href))}
                  >
                    <Icon aria-hidden />
                    <span>{tNav(key)}</span>
                    <CommandShortcut>↵</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading={t('group.settings')}>
                <CommandItem
                  value={switchLabel}
                  onSelect={() => run(() => router.replace(pathname, { locale: other }))}
                >
                  <Languages aria-hidden />
                  <span>{switchLabel}</span>
                  <CommandShortcut>↵</CommandShortcut>
                </CommandItem>
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading={tNav('projects')}>
                {projects.map(({ name, href, stack }) => (
                  <CommandItem
                    key={href}
                    value={`${searchable(name)} ${stack.join(' ')}`}
                    onSelect={() => run(() => router.push(href))}
                  >
                    <FolderGit2 aria-hidden />
                    <span>{name}</span>
                    <CommandShortcut>↵</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading={t('group.posts')}>
                {posts.length === 0 ? (
                  <p className="text-muted-foreground px-2.5 py-2 font-mono text-sm">
                    {t('noPosts')}
                  </p>
                ) : (
                  posts.map((post) => (
                    <CommandItem
                      key={post.slug}
                      value={`${searchable(post.title)} ${post.slug} ${post.tags.join(' ')}`}
                      onSelect={() => run(() => router.push(post.href))}
                    >
                      <FileText aria-hidden />
                      <span>{post.title}</span>
                      <span className="text-muted-foreground ml-auto shrink-0 font-mono text-xs whitespace-nowrap">
                        {formatDate(post.date, locale)}
                      </span>
                    </CommandItem>
                  ))
                )}
              </CommandGroup>
            </CommandList>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
