import { Feed } from 'feed'
import { getAllArticles } from '@/lib/articles'

export async function GET(req) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin

  const author = {
    name: 'Great Adams',
    email: 'adamsgreat001@gmail.com',
    link: siteUrl,
  }

  const feed = new Feed({
    title: 'Great Adams',
    description:
      'Notes on building software, teaching developers, and exploring what comes next.',
    author,
    id: siteUrl,
    link: siteUrl,
    image: `${siteUrl}/favicon.ico`,
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, Great Adams`,
    feedLinks: {
      rss2: `${siteUrl}/feed.xml`,
    },
  })

  let articles = []

  try {
    articles = await getAllArticles()
  } catch {
    articles = []
  }

  for (const article of articles) {
    const publicUrl = `${siteUrl}/articles/${article.slug}`

    feed.addItem({
      title: article.title,
      id: publicUrl,
      link: publicUrl,
      description: article.description,
      content: article.description,
      author: [author],
      contributor: [author],
      date: new Date(article.date),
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
