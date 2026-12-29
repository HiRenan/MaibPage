import type { ComponentProps } from 'react';

// A logo da MAIB, o único lugar do código com o desenho: o topo do site, o apple-icon e
// o card OG usam estes dois componentes. O app/icon.svg fica à parte porque é outro
// desenho, com os olhos maiores e encaixados nos pixels de 16px.
// O desenho está fechado: não mudar forma, espaço nem proporção. Parada, a marca aparece
// sempre piscando (um olho em pé, o outro deitado).
const SIMBOLO = {
  corpo: 'M10 190L10 94A84 84 0 0 1 94 10L190 10L190 106A84 84 0 0 1 106 190Z',
  olhos:
    'M58.5 71.5C58.5 65.149 63.649 60 70 60L70 60C76.351 60 81.5 65.149 81.5 71.5L81.5 116.5C81.5 122.851 76.351 128 70 128L70 128C63.649 128 58.5 122.851 58.5 116.5ZM106 108C106 101.649 111.149 96.5 117.5 96.5L142.5 96.5C148.851 96.5 154 101.649 154 108L154 108C154 114.351 148.851 119.5 142.5 119.5L117.5 119.5C111.149 119.5 106 114.351 106 108Z',
};
const NOME = {
  letras:
    'M0 100L0 21.296A21.296 21.296 0 0 1 21.296 0L27.685 0L62 52.235L96.315 0L124 0L124 78.704A21.296 21.296 0 0 1 102.704 100L102.704 29.062L69.241 80L54.759 80L21.296 29.062L21.296 100ZM138.5 100L138.5 60A60 60 0 0 1 198.5 0L246.833 0L246.833 78.704A21.296 21.296 0 0 1 225.537 100L225.537 21.296L198.5 21.296A38.704 38.704 0 0 0 159.796 60L159.796 100ZM309.13 0L366.13 0A26 26 0 0 1 382.988 45.794A22 22 0 0 1 399.13 67A33 33 0 0 1 366.13 100L309.13 100ZM330.426 18.954L330.426 39.013L360.804 39.013A10.03 10.03 0 0 0 360.804 18.954ZM330.426 57.967L330.426 81.046L363.986 81.046A13.848 13.848 0 0 0 377.834 67.199A9.232 9.232 0 0 0 368.602 57.967Z',
  olhos:
    'M181.093 46.759L204.241 46.759A10.648 10.648 0 0 1 204.241 68.056L181.093 68.056A10.648 10.648 0 0 1 181.093 46.759ZM266.833 8.648A10.648 10.648 0 0 1 288.13 8.648L288.13 91.352A10.648 10.648 0 0 1 266.833 91.352Z',
};

// Hexes dos tokens --logo-orange e --logo-cream, pro ImageResponse (apple-icon e card
// OG), que não lê variável CSS. O teste confere se os dois lados batem.
export const LOGO_HEX = { orange: '#e8792a', cream: '#f1ebdf' };
const LOGO_TOKENS = { orange: 'var(--logo-orange)', cream: 'var(--logo-cream)' };

type LogoProps = ComponentProps<'svg'> & { colors?: typeof LOGO_HEX };

// Símbolo + nome. Largura mínima de 120px: abaixo disso o olho dentro do A fecha.
// Decorativa: quem usa dá o nome acessível.
export function MaibLogo({ colors = LOGO_TOKENS, ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 655.06 180" aria-hidden {...props}>
      <g transform="translate(-10 -10)" fillRule="evenodd">
        <path fill={colors.orange} d={SIMBOLO.corpo} />
        <path fill={colors.cream} d={SIMBOLO.olhos} />
      </g>
      <g transform="translate(224 36) scale(1.08)" fillRule="evenodd">
        <path fill={colors.cream} d={NOME.letras} />
        <path fill={colors.orange} d={NOME.olhos} />
      </g>
    </svg>
  );
}

// Só o símbolo, pra espaço quadrado.
export function MaibSymbol({ colors = LOGO_TOKENS, ...props }: LogoProps) {
  return (
    <svg viewBox="10 10 180 180" aria-hidden {...props}>
      <path fill={colors.orange} fillRule="evenodd" d={SIMBOLO.corpo} />
      <path fill={colors.cream} fillRule="evenodd" d={SIMBOLO.olhos} />
    </svg>
  );
}
