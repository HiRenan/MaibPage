import { getTranslations } from 'next-intl/server';

import { getAllPosts } from '@/lib/posts';
import { buildRssXml } from '@/lib/rss';

export const dynamic = 'force-static';

export async function GET() {
  const locale = 'en';
  const t = await getTranslations({ locale });
  const xml = buildRssXml({
    locale,
    posts: getAllPosts(locale).slice(0, 20),
    channelTitle: t('meta.title'),
    channelDescription: t('meta.description'),
    subscribeLabel: t('footer.social.rss'),
    blogLabel: t('nav.blog'),
  });
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
