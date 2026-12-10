import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

function Article({ article }) {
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

export const metadata = {
  title: 'Articles',
  description:
    'Long-form notes from Great Adams on building software, teaching developers and exploring new technology.',
}

export default async function ArticlesIndex() {
  let articles = await getAllArticles()

  return (
    <SimpleLayout
      title="Notes on building, teaching, and what comes next."
      intro="Longer thoughts than a post can hold — on engineering, education, community and the ideas I keep circling back to."
    >
      {articles.length > 0 ? (
        <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
          <div className="flex max-w-3xl flex-col space-y-16">
            {articles.map((article) => (
              <Article key={article.slug} article={article} />
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-100 bg-zinc-50/60 p-8 dark:border-zinc-800 dark:bg-zinc-800/20">
          <p className="text-sm text-pretty text-zinc-600 dark:text-zinc-400">
            The first long-form pieces are in progress. In the meantime, I think
            out loud on{' '}
            <a
              href="https://twitter.com/greatAdams01"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-teal-600 underline decoration-teal-500/30 underline-offset-4 dark:text-teal-400"
            >
              X
            </a>{' '}
            — and there are talks to watch on the{' '}
            <a
              href="/speaking"
              className="font-medium text-teal-600 underline decoration-teal-500/30 underline-offset-4 dark:text-teal-400"
            >
              speaking
            </a>{' '}
            page.
          </p>
        </div>
      )}
    </SimpleLayout>
  )
}
