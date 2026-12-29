import { ImageResponse } from 'next/og';

import { LOGO_HEX, MaibSymbol } from '@/components/maib-logo';

// Apple touch icon gerado em runtime (sem asset binário no repo). O símbolo da MAIB
// sobre carvão quente (--background). O iOS arredonda os cantos sozinho.
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#110f0d',
      }}
    >
      <MaibSymbol width={108} height={108} colors={LOGO_HEX} />
    </div>,
    size,
  );
}
