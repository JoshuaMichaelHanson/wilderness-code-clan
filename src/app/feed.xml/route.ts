import assert from 'assert'
import * as cheerio from 'cheerio'
import { Feed } from 'feed'

export async function GET() {
  let siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!siteUrl) {
    throw Error('Missing NEXT_PUBLIC_SITE_URL environment variable')
  }

  let publicOrigin = new URL(siteUrl).origin
  let feedUrl = new URL('/feed.xml', publicOrigin).href
  let iconUrl = new URL('/favicon.ico', publicOrigin).href
  // Next sets its listener origin before serving requests behind the HTTPS proxy.
  let articleOrigin = new URL(
    process.env.__NEXT_PRIVATE_ORIGIN ??
      `http://localhost:${process.env.PORT ?? '3000'}`,
  )

  let author = {
    name: 'Joshua M. Hanson',
    email: 'josh@hansonslogic.com',
  }

  let feed = new Feed({
    title: author.name,
    description:
      'Notes from life in code, family trips, outdoor weekends, side projects, and the other things worth writing down.',
    author,
    id: publicOrigin,
    link: publicOrigin,
    image: iconUrl,
    favicon: iconUrl,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    feedLinks: {
      rss: feedUrl,
    },
  })

  let articleIds = require
    .context('../articles', true, /\/page\.mdx$/)
    .keys()
    .filter((key) => key.startsWith('./'))
    .map((key) => key.slice(2).replace(/\/page\.mdx$/, ''))

  for (let id of articleIds) {
    let articlePath = `/articles/${id}`
    let options: RequestInit = {
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(10_000),
    }
    let response = await fetch(
      new URL(articlePath, articleOrigin),
      options,
    ).catch((error: unknown) => {
      if (
        articleOrigin.hostname !== 'localhost' ||
        !(error instanceof TypeError) ||
        (error.cause as NodeJS.ErrnoException | undefined)?.code !==
          'ECONNREFUSED'
      ) {
        throw error
      }

      // Next advertises localhost even when bound to an IPv4 wildcard.
      articleOrigin.hostname = '127.0.0.1'
      return fetch(new URL(articlePath, articleOrigin), options)
    })
    if (!response.ok) {
      throw new Error(
        `Could not load RSS article ${id} (HTTP ${response.status})`,
      )
    }
    let html = await response.text()
    let $ = cheerio.load(html)

    let publicUrl = new URL(articlePath, publicOrigin).href
    let article = $('article').first()
    let title = article.find('h1').first().text()
    let date = article.find('time').first().attr('datetime')
    let content = article.find('[data-mdx-content]').first().html()

    assert(typeof title === 'string')
    assert(typeof date === 'string')
    assert(typeof content === 'string')

    feed.addItem({
      title,
      id: publicUrl,
      link: publicUrl,
      content,
      author: [author],
      contributor: [author],
      date: new Date(date),
    })
  }

  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml',
      'cache-control': 's-maxage=31556952',
    },
  })
}
