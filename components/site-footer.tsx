import { ChartLine } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { GithubIcon, LinkedinIcon, MailIcon, RssIcon } from '@/components/icons';
import { Container } from '@/components/ui/container';
import { Link } from '@/i18n/navigation';
import { NAV_ITEMS } from '@/lib/nav';
import { socialLinks, type SocialKey } from '@/lib/social';

const ICONS: Record<SocialKey, typeof GithubIcon> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: MailIcon,
};

const iconLinkClass =
  'text-muted-foreground hover:text-primary hover:bg-accent focus-visible:bg-accent duration-base ease-out-expo inline-flex size-9 shrink-0 items-center justify-center rounded-sm transition-colors';

// Chrome global base. Em cima, quem é e as páginas do site (quem chega por um post não
// passou pela home); embaixo, copyright, sociais e RSS. As URLs sociais vêm de
// lib/social.ts (MAI-499, fonte única); o RSS aponta pro feed do locale. O footer
// mantém os ÍCONES e os aria-labels descritivos de footer.social.* — não vira texto.
export async function SiteFooter() {
  const t = await getTranslations();
  const locale = await getLocale();
  const year = new Date().getFullYear();
  const analyticsShareUrl = process.env.NEXT_PUBLIC_UMAMI_SHARE_URL;

  return (
    <footer className="border-border border-t border-dashed">
      <Container size="lg" className="flex flex-col gap-8 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-foreground font-medium">{t('footer.tagline')}</p>
          <nav aria-label={t('a11y.footerNav')}>
            <ul className="flex flex-wrap items-center gap-x-6">
              {NAV_ITEMS.map(({ href, key }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-muted-foreground hover:text-primary focus-visible:text-primary duration-base ease-out-expo inline-block py-1.5 text-sm underline-offset-4 transition-colors hover:underline"
                  >
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1">
            <p className="text-muted-foreground text-sm">
              © {year} MAIB. {t('footer.rights')}
            </p>
            {analyticsShareUrl ? (
              <a
                href={analyticsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={t('footer.social.analytics')}
                aria-label={t('footer.social.analytics')}
                className={iconLinkClass}
              >
                <ChartLine aria-hidden="true" className="size-[18px]" />
              </a>
            ) : null}
          </div>

          <ul className="-mx-2 flex items-center gap-1">
            {socialLinks.map(({ key, href, external }) => {
              const Icon = ICONS[key];
              return (
                <li key={key}>
                  <a
                    href={href}
                    aria-label={t(`footer.social.${key}`)}
                    {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className={iconLinkClass}
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={`/api/rss/${locale}.xml`}
                aria-label={t('footer.social.rss')}
                className={iconLinkClass}
              >
                <RssIcon className="size-[18px]" />
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
