import type { MetadataRoute } from 'next';

import messages from '@/messages/pt.json';

// Web app manifest. theme/background = carvão quente (--background, hex do token
// OKLCH). Ícones apontam pros routes gerados (icon.svg + apple-icon).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MAIB · Renan Mocelin',
    short_name: 'MAIB',
    description: messages.meta.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#110f0d',
    theme_color: '#110f0d',
    icons: [
      { src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/apple-icon', type: 'image/png', sizes: '180x180' },
    ],
  };
}
