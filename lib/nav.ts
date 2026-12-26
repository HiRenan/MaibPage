// Páginas da navegação principal, na ordem de exibição. Header e footer consomem
// daqui; o rótulo vem de messages.nav[key].
export const NAV_ITEMS = [
  { href: '/about', key: 'about' },
  { href: '/experience', key: 'experience' },
  { href: '/projects', key: 'projects' },
  { href: '/blog', key: 'blog' },
] as const;
