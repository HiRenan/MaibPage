import type { LocalizedText } from '@/data/experience';

// Palestras e workshops do Renan — DADOS, não LABELS (mesma convenção de
// data/experience.ts). `date` em 'YYYY-MM' ou 'YYYY-MM-DD', do mais recente pro mais
// antigo. `context` diz o formato e onde foi; `href` é a gravação, quando existe.
export type TalkItem = {
  date: string;
  title: LocalizedText;
  context: LocalizedText;
  href?: string;
};

export const talks: TalkItem[] = [
  {
    date: '2026-10-31',
    title: { pt: 'Codex e Claude Code', en: 'Codex and Claude Code' },
    context: {
      pt: 'Workshop de 4 horas que ministrei no SENAI/SC',
      en: 'A 4-hour workshop I taught at SENAI/SC',
    },
  },
  {
    // Título oficial do vídeo no canal da LIA; o mês é o do post ai-as-po.
    date: '2026-07',
    title: {
      pt: 'Orquestrando IA na codificação: harness, skills e MCP na prática',
      en: 'Orchestrating AI for coding: harness, skills, and MCP in practice',
    },
    context: {
      pt: 'Palestra na LIA, a liga acadêmica de IA da UFSC',
      en: "Talk at LIA, UFSC's academic AI league (in Portuguese)",
    },
    href: 'https://www.youtube.com/watch?v=noLgzyD7VVA',
  },
];
