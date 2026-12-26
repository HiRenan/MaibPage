import { getLocale, getTranslations } from 'next-intl/server';

import { ArrowLink } from '@/components/ui/arrow-link';
import { Section } from '@/components/ui/section';
import { Link } from '@/i18n/navigation';
import { formatDate } from '@/lib/dates';
import type { Locale, Post } from '@/lib/posts';

// Vitrine de posts da home (MAI-496): data mono à esquerda, título à direita. De
// propósito mais enxuta que o PostCard do /blog (sem descrição, tags ou reading time)
// — aqui é teaser, não índice. A data ocupa a mesma coluna de 9rem da trajetória. O
// Link inteiro é o alvo focável de cada item.
export async function FeaturedPosts({ posts }: { posts: Post[] }) {
  const t = await getTranslations('home.featured');
  const locale = (await getLocale()) as Locale;

  return (
    <Section id="home-featured" heading={t('heading')}>
      <ul className="flex flex-col">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group hover:bg-accent focus-visible:bg-accent duration-base ease-out-expo -mx-4 grid gap-x-8 gap-y-1 rounded-sm px-4 py-3 transition-colors sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline"
            >
              <time
                dateTime={post.date}
                className="text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground duration-base ease-out-expo font-mono text-sm transition-colors"
              >
                {formatDate(post.date, locale)}
              </time>
              <span className="text-foreground group-hover:text-primary group-focus-visible:text-primary duration-base ease-out-expo text-lg font-medium tracking-tight text-pretty transition-colors">
                {post.title}
                <span
                  aria-hidden
                  className="text-muted-foreground/60 group-hover:text-primary group-focus-visible:text-primary duration-base ease-out-expo ml-2 inline-block font-mono text-sm transition group-hover:translate-x-1 group-focus-visible:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <ArrowLink href="/blog">{t('viewAll')}</ArrowLink>
    </Section>
  );
}
