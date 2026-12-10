import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { Lines } from '@/components/Lines'
import { PhotoStrip } from '@/components/PhotoStrip'
import { Counter } from '@/components/motion/Counter'
import { Reveal } from '@/components/motion/Reveal'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XIcon,
} from '@/components/SocialIcons'
import { dimensions, experience, metrics } from '@/lib/profile'

function BriefcaseIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function CodeIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="m8 8-4 4 4 4M16 8l4 4-4 4M12 3l-2 18"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function SocialLink({ icon: Icon, ...props }) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

function Impact() {
  return (
    <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-100 pt-6 dark:border-zinc-700/40">
      {metrics.map((metric, index) => (
        <div key={metric.label}>
          <p className="text-2xl font-semibold tracking-tight text-zinc-800 tabular-nums sm:text-3xl dark:text-zinc-100">
            <Counter
              value={metric.value}
              prefix={metric.prefix}
              suffix={metric.suffix}
            />
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {metric.label}
          </p>
        </div>
      ))}
    </div>
  )
}

function Role({ role, index }) {
  let hasDates = Boolean(role.start)

  return (
    <Reveal as="li" delay={index * 0.05} className="group flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-lg shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 transition duration-300 group-hover:ring-teal-500/40 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0 dark:group-hover:border-teal-400/30">
        {role.logo ? (
          <Image
            src={role.logo}
            alt=""
            className="h-7 w-7 rounded-lg transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
        ) : (
          <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
            {role.monogram}
          </span>
        )}
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">
          {role.title}
        </dd>
        {hasDates ? (
          <>
            <dt className="sr-only">Date</dt>
            <dd
              className="ml-auto text-xs text-zinc-400 tabular-nums dark:text-zinc-500"
              aria-label={`${role.start} until ${role.end}`}
            >
              <time>{role.start}</time> <span aria-hidden="true">—</span>{' '}
              <time>{role.end}</time>
            </dd>
          </>
        ) : null}
      </dl>
    </Reveal>
  )
}

function Resume() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Work</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {experience.map((role, roleIndex) => (
          <Role key={role.company} role={role} index={roleIndex} />
        ))}
      </ol>
    </div>
  )
}

function Dimensions() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <CodeIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">What I do</span>
      </h2>
      <ul className="mt-6 space-y-5">
        {dimensions.map((dimension, index) => (
          <Reveal as="li" key={dimension.id} delay={index * 0.06}>
            <Link href={dimension.href} className="group block">
              <p className="text-sm font-medium text-zinc-800 transition group-hover:text-teal-500 dark:text-zinc-100 dark:group-hover:text-teal-400">
                {dimension.title}
              </p>
              <p className="mt-1 text-xs text-zinc-500 transition group-hover:text-zinc-600 dark:text-zinc-400 dark:group-hover:text-zinc-300">
                {dimension.summary}
              </p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

function formatTweetDate(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now - date) / 1000)

  if (diffInSeconds < 60) return 'just now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  })
}

function TweetCard({ tweet }) {
  const tweetUrl = `https://twitter.com/greatAdams01/status/${tweet.id}`
  const images = tweet.media?.filter((media) => media.type === 'photo') || []

  return (
    <a
      href={tweetUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl border border-zinc-100 p-6 transition duration-500 hover:-translate-y-0.5 hover:border-zinc-200 dark:border-zinc-700/40 dark:hover:border-zinc-700"
    >
      <div className="flex items-start gap-4">
        <XIcon className="mt-1 h-5 w-5 flex-none fill-zinc-500" />
        <div className="min-w-0 flex-1">
          <p className="text-sm break-words whitespace-pre-wrap text-zinc-600 dark:text-zinc-400">
            {tweet.text}
          </p>

          {images.length > 0 && (
            <div
              className={`mt-4 grid gap-2 ${
                images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
              }`}
            >
              {images.slice(0, 4).map((image, index) => {
                const isFirstInThree = images.length === 3 && index === 0

                return (
                  <div
                    key={image.media_key || index}
                    className={`relative overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800 ${
                      images.length === 1
                        ? 'aspect-video'
                        : isFirstInThree
                          ? 'col-span-2 aspect-video'
                          : 'aspect-square'
                    }`}
                  >
                    <Image
                      src={image.url || image.preview_image_url}
                      alt={image.alt_text || `Image ${index + 1} from tweet`}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {index === 3 && images.length > 4 && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <span className="text-sm font-medium text-white">
                          +{images.length - 4} more
                        </span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <time dateTime={tweet.created_at}>
              {formatTweetDate(tweet.created_at)}
            </time>
            {tweet.public_metrics ? (
              <>
                {tweet.public_metrics.like_count > 0 && (
                  <span>{tweet.public_metrics.like_count} likes</span>
                )}
                {tweet.public_metrics.retweet_count > 0 && (
                  <span>{tweet.public_metrics.retweet_count} retweets</span>
                )}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </a>
  )
}

function RecentTweets({ tweets }) {
  if (!tweets || tweets.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
        <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          <XIcon className="h-6 w-6 flex-none" />
          <span className="ml-3">Recent Posts</span>
        </h2>
        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
          No posts available at the moment.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <XIcon className="h-6 w-6 fill-zinc-500" />
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Recent Posts
        </h2>
      </div>
      <div className="space-y-6">
        {tweets.map((tweet, index) => (
          <Reveal key={tweet.id} delay={Math.min(index * 0.05, 0.2)}>
            <TweetCard tweet={tweet} />
          </Reveal>
        ))}
      </div>
      <a
        href="https://twitter.com/greatAdams01"
        target="_blank"
        rel="noopener noreferrer"
        className="block text-sm text-teal-500 transition hover:text-teal-600 dark:hover:text-teal-400"
      >
        View all posts on X →
      </a>
    </div>
  )
}

async function getTweets() {
  try {
    const BEARER_TOKEN = process.env.X_BEARER_TOKEN

    if (!BEARER_TOKEN) {
      console.warn('X_BEARER_TOKEN not configured')
      return []
    }

    const { TwitterApi } = await import('twitter-api-v2')
    const client = new TwitterApi(BEARER_TOKEN)
    const readOnlyClient = client.readOnly

    const user = await readOnlyClient.v2.userByUsername('greatAdams01', {
      'user.fields': ['id', 'name', 'username'],
    })

    if (!user.data) {
      console.warn('User greatAdams01 not found')
      return []
    }

    const tweets = await readOnlyClient.v2.userTimeline(user.data.id, {
      max_results: 5,
      exclude: ['replies', 'retweets'],
      'tweet.fields': ['created_at', 'public_metrics', 'text', 'attachments'],
      expansions: ['attachments.media_keys'],
      'media.fields': [
        'type',
        'url',
        'preview_image_url',
        'alt_text',
        'width',
        'height',
      ],
    })

    const mediaMap = {}
    if (tweets.data.includes?.media) {
      tweets.data.includes.media.forEach((media) => {
        mediaMap[media.media_key] = media
      })
    }

    return (tweets.data.data || []).map((tweet) => {
      const media = []
      if (tweet.attachments?.media_keys) {
        tweet.attachments.media_keys.forEach((key) => {
          if (mediaMap[key]) {
            media.push(mediaMap[key])
          }
        })
      }
      return { ...tweet, media }
    })
  } catch (error) {
    if (
      error.code === 429 ||
      error?.rateLimit ||
      error?.message?.includes('429')
    ) {
      if (process.env.NODE_ENV === 'development') {
        console.warn(
          'Twitter API rate limit exceeded. Tweets temporarily unavailable.',
        )
      }
      return []
    }

    if (error.message && !error.message.includes('429')) {
      console.error('Error fetching tweets:', error.message)
    }

    return []
  }
}

export const revalidate = 3600

export default async function Home() {
  const tweets = await getTweets()

  return (
    <>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <Lines
            lines={[
              'Engineering is my profession.',
              'Building is my nature.',
              'Curiosity is my driving force.',
            ]}
            className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100"
          />
          <p
            className="fade-up mt-6 text-base text-zinc-600 dark:text-zinc-400"
            style={{ animationDelay: '0.18s' }}
          >
            I’m Great Ifeanyichukwu Adams, a multidisciplinary engineer and
            community builder based in Rivers State, Nigeria. I work across
            full-stack software, distributed systems, AI agents and
            privacy-preserving cryptography — building products, teaching the
            people who use them, and growing the communities around them.
          </p>
          <div
            className="fade-up mt-6 flex gap-6"
            style={{ animationDelay: '0.26s' }}
          >
            <SocialLink
              href="https://twitter.com/greatAdams01"
              target="_blank"
              aria-label="Follow on X"
              icon={XIcon}
            />
            <SocialLink
              href="https://www.instagram.com/greatadams01?igsh=MXRjZnl1NTJqMXZpeg%3D%3D&utm_source=qr"
              target="_blank"
              aria-label="Follow on Instagram"
              icon={InstagramIcon}
            />
            <SocialLink
              href="https://github.com/greatAdams01"
              target="_blank"
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />
            <SocialLink
              href="https://www.linkedin.com/in/great-adams-606b22187/"
              target="_blank"
              aria-label="Follow on LinkedIn"
              icon={LinkedInIcon}
            />
            <SocialLink
              href="https://whatsapp.com/channel/0029VbBTvR3A89Me6PL5vb0S"
              target="_blank"
              aria-label="Follow on WhatsApp"
              icon={WhatsAppIcon}
            />
          </div>
          <Impact />
        </div>
      </Container>
      <PhotoStrip />
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            <RecentTweets tweets={tweets} />
            <Dimensions />
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <Resume />
          </div>
        </div>
      </Container>
    </>
  )
}
