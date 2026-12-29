import { readFileSync } from 'node:fs';

import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LOGO_HEX, MaibLogo, MaibSymbol } from '@/components/maib-logo';

// OKLCH -> hex sRGB (Ottosson).
function oklchToHex(L: number, C: number, H: number) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  const channel = (v: number) => {
    const srgb = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
    return Math.round(srgb * 255)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${linear.map(channel).join('')}`;
}

describe.each([
  ['MaibLogo', MaibLogo],
  ['MaibSymbol', MaibSymbol],
])('%s', (_name, Mark) => {
  it('é decorativa, escalável e usa os tokens da logo', () => {
    const { container } = render(<Mark className="h-9" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden');
    expect(svg).toHaveAttribute('viewBox');
    expect(svg).toHaveClass('h-9');

    const fills = [...container.querySelectorAll('path')].map((path) => path.getAttribute('fill'));
    expect(new Set(fills)).toEqual(new Set(['var(--logo-orange)', 'var(--logo-cream)']));
  });

  it('troca as cores por hex pro ImageResponse, que não lê variável CSS', () => {
    const { container } = render(<Mark colors={LOGO_HEX} />);
    expect(container.innerHTML).not.toContain('var(');
    expect(container.innerHTML).toContain(LOGO_HEX.orange);
  });
});

describe('cores da logo', () => {
  it.each(Object.entries(LOGO_HEX))('--logo-%s do globals.css é o mesmo %s', (name, hex) => {
    const css = readFileSync('app/globals.css', 'utf8');
    const token = css.match(new RegExp(`--logo-${name}: oklch\\(([\\d.]+) ([\\d.]+) ([\\d.]+)\\)`));
    expect(token).not.toBeNull();
    expect(oklchToHex(Number(token![1]), Number(token![2]), Number(token![3]))).toBe(hex);
  });
});
