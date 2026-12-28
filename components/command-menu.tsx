'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';

import { CommandTrigger } from '@/components/command-trigger';
import type { PostCommandItem } from '@/lib/posts';

export type MenuContent = {
  posts: PostCommandItem[];
  projects: { name: string; stack: string[]; href: string }[];
};

// A paleta é puramente client (atrás de um Dialog) e fora do caminho crítico:
// carrega só na 1ª abertura. ssr:false é permitido aqui porque o arquivo é client.
const CommandPalette = dynamic(
  () => import('@/components/command-palette').then((m) => m.CommandPalette),
  { ssr: false },
);

// Instância única da paleta ⌘K. Vive no header (não-hot file) pra evitar tocar o
// layout.tsx; fia o trigger inerte da F4 ao estado + atalho global. O Dialog
// portaliza pro body, então a posição de montagem não importa visualmente.
export function CommandMenu({ posts, projects }: MenuContent) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  // Latch: monta a paleta na 1ª interação (atalho/clique) e a mantém montada —
  // reaberturas instantâneas. Setado nos handlers, não num effect (lint:
  // react-hooks/set-state-in-effect). open só vira true por estes dois caminhos.
  const [loaded, setLoaded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Atalho, Escape, clique externo e seleção compartilham o mesmo reset.
  const handleOpenChange = useCallback((next: boolean) => {
    setLoaded(true);
    setOpen(next);
    if (!next) setSearch('');
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // ⌘K (Mac) / Ctrl+K (Win/Linux) alterna a paleta. Esc fecha (Radix Dialog).
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        handleOpenChange(!open);
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, handleOpenChange]);

  return (
    <>
      <CommandTrigger ref={triggerRef} onClick={() => handleOpenChange(true)} />
      {loaded && (
        <CommandPalette
          open={open}
          onOpenChange={handleOpenChange}
          search={search}
          onSearchChange={setSearch}
          triggerRef={triggerRef}
          posts={posts}
          projects={projects}
        />
      )}
    </>
  );
}
