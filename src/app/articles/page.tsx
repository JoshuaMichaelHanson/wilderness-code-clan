import { type Metadata } from 'next'
import Link from 'next/link'
import clsx from 'clsx'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import {
  type ArticleWithSlug,
  getAllArticles,
  getAllArticleTags,
} from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

function TagLink({
  tag,
  active = false,
}: {
  tag: string
  active?: boolean
}) {
  return (
    <Link
      href={`/articles?tag=${encodeURIComponent(tag)}#tag-filter`}
      className={clsx(
        'rounded-full px-3 py-1 text-sm transition',
        active
          ? 'bg-teal-500 text-white'
          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-zinc-100',
      )}
    >
      #{tag}
    </Link>
  )
}

function Article({ article }: { article: ArticleWithSlug }) {
  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline">
      <Card className="md:col-span-3">
        <Card.Title href={`/articles/${article.slug}`}>
          {article.title}
        </Card.Title>
        <Card.Eyebrow
          as="time"
          dateTime={article.date}
          className="md:hidden"
          decorate
        >
          {formatDate(article.date)}
        </Card.Eyebrow>
        <Card.Description>{article.description}</Card.Description>
        {article.tags && article.tags.length > 0 ? (
          <div className="relative z-10 mt-4 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <TagLink key={tag} tag={tag} />
            ))}
          </div>
        ) : null}
        <Card.Cta>Read article</Card.Cta>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={article.date}
        className="mt-1 max-md:hidden"
      >
        {formatDate(article.date)}
      </Card.Eyebrow>
    </article>
  )
}

export const metadata: Metadata = {
  title: 'Articles',
  description:
    'Notes from life in code, family trips, outdoor weekends, side projects, and the other things worth writing down.',
}

export default async function ArticlesIndex({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>
}) {
  let articles = await getAllArticles()
  let allTags = await getAllArticleTags()
  let params = searchParams ? await searchParams : undefined
  let selectedTag = params?.tag?.trim().toLowerCase() ?? ''
  let filteredArticles = selectedTag
    ? articles.filter((article) => article.tags?.includes(selectedTag))
    : articles

  return (
    <SimpleLayout
      title="Writing about code, family, travel, the outdoors, and whatever else earns a spot in the archive."
      intro="This is the running archive for the site. Some posts are about software and side projects, some are about family trips, cabin weekends, snowboarding, bikes, or the random things I end up caring enough about to document."
    >
      <div className="space-y-12">
        <div id="tag-filter" className="max-w-3xl scroll-mt-24 space-y-6">
          <form action="/articles" className="max-w-xl">
            <label
              htmlFor="tag"
              className="mb-2 block text-sm font-medium text-zinc-800 dark:text-zinc-200"
            >
              Filter by tag
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="tag"
                name="tag"
                type="text"
                list="article-tags"
                defaultValue={selectedTag}
                placeholder="Try travel, family, code, outdoors..."
                className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-teal-400 dark:focus:ring-teal-400/10"
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-md bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-100 transition hover:bg-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                >
                  Apply
                </button>
                {selectedTag ? (
                  <Link
                    href="/articles#tag-filter"
                    className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  >
                    Clear
                  </Link>
                ) : null}
              </div>
            </div>
            <datalist id="article-tags">
              {allTags.map((tag) => (
                <option key={tag} value={tag} />
              ))}
            </datalist>
          </form>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <TagLink key={tag} tag={tag} active={tag === selectedTag} />
            ))}
          </div>
          {selectedTag ? (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Showing {filteredArticles.length} article
              {filteredArticles.length === 1 ? '' : 's'} tagged #{selectedTag}.
            </p>
          ) : null}
        </div>
        <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <div className="flex max-w-3xl flex-col space-y-16">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <Article key={article.slug} article={article} />
            ))
          ) : (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              No articles match that tag yet.
            </p>
          )}
        </div>
        </div>
      </div>
    </SimpleLayout>
  )
}
