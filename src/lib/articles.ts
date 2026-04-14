import glob from 'fast-glob'

interface Article {
  title: string
  description: string
  author: string
  date: string
  tags?: string[]
}

export interface ArticleWithSlug extends Article {
  slug: string
}

function normalizeArticleTags(tags: string[] = []) {
  return [...new Set(tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean))]
}

async function importArticle(
  articleFilename: string,
): Promise<ArticleWithSlug> {
  let { article } = (await import(`../app/articles/${articleFilename}`)) as {
    default: React.ComponentType
    article: Article
  }

  return {
    ...article,
    slug: articleFilename.replace(/(\/page)?\.mdx$/, ''),
    tags: normalizeArticleTags(article.tags),
  }
}

export async function getAllArticles() {
  let articleFilenames = await glob('*/page.mdx', {
    cwd: './src/app/articles',
  })

  let articles = await Promise.all(articleFilenames.map(importArticle))

  return articles.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}

export async function getAllArticleTags() {
  let articles = await getAllArticles()

  return [...new Set(articles.flatMap((article) => article.tags ?? []))].sort(
    (a, b) => a.localeCompare(b),
  )
}
