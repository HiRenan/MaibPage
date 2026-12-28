import { describe, expect, it } from 'vitest';

import { AWARD_LINKS } from '@/data/award-links';
import { awards } from '@/data/experience';
import { talks } from '@/data/talks';

describe('talks', () => {
  it('vem do mais recente pro mais antigo, com texto nos dois idiomas', () => {
    const dates = talks.map((talk) => talk.date);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const { title, context } of talks) {
      for (const text of [title, context]) {
        expect(text.pt).not.toBe('');
        expect(text.en).not.toBe('');
      }
    }
  });
});

describe('AWARD_LINKS', () => {
  it('toda chave corresponde a um prêmio existente', () => {
    const events = awards.map((award) => award.event);
    for (const event of Object.keys(AWARD_LINKS)) expect(events).toContain(event);
  });
});
