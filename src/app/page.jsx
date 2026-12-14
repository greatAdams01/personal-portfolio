import Image from 'next/image'
import Link from 'next/link'

import { ContactButton } from '@/components/ContactButton'
import { Container } from '@/components/Container'
import { Lines } from '@/components/Lines'
import { NameSignature } from '@/components/NameSignature'
import { PhotoStrip } from '@/components/PhotoStrip'
import { ProjectGrid } from '@/components/ProjectGrid'
import { Section } from '@/components/Section'
import { Counter } from '@/components/motion/Counter'
import { Reveal } from '@/components/motion/Reveal'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XIcon,
} from '@/components/SocialIcons'
import { projects, talks } from '@/lib/projects'
import {
  dimensions,
  experience,
  explorations,
  metrics,
  stack,
} from '@/lib/profile'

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
        {role.summary && (
          <>
            <dt className="sr-only">Contribution</dt>
            <dd className="mt-2 w-full text-xs text-zinc-500 dark:text-zinc-400">
              {role.summary}
            </dd>
          </>
        )}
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
          <p className="fade-up mb-4 text-base font-medium text-zinc-600 dark:text-zinc-400">
            Hi, I’m Great Adams.
          </p>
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
        <Section
          title="About"
          titleClassName="text-lg font-semibold text-zinc-800 sm:text-xl dark:text-zinc-100"
        >
          <Reveal>
            <div className="max-w-2xl space-y-6 text-base text-zinc-600 dark:text-zinc-400">
              <p>
                I’m a multidisciplinary engineer working across full-stack
                software, distributed systems, AI agents and privacy-preserving
                cryptography. I like the whole arc of a product — the
                architecture, the demo, and the person using it for the first
                time.
              </p>
              <p>
                Over the last few years I’ve written smart contracts for
                Streamlivr and the DEPE mini app, built blockchain
                infrastructure at Pay4Me, and shipped full-stack products like
                VerifiedCreators. Today I lead development of VerifiedOnchain, a
                zero-knowledge protocol for onchain verification.
              </p>
              <p>
                Teaching runs alongside the engineering: 500+ developers
                mentored, 1,000+ onboarded into Lisk as a DevRel Ambassador, and
                a role in building the Web3 Port Harcourt community. I’m also
                the founder of LB Labs and the driving force behind Lets Build
                DAO.
              </p>
              <p>
                Outside of work I’m exploring AI safety, robotics, IoT and
                physical computing — and still taking apart anything that works.
              </p>
              <Link
                href="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-500 transition hover:text-teal-600 dark:hover:text-teal-400"
              >
                More about me
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </Reveal>
        </Section>
      </Container>

      <Container className="mt-24 md:mt-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-700/40">
          <h2 className="text-lg font-semibold text-zinc-800 sm:text-xl dark:text-zinc-100">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-500 transition hover:text-teal-500 dark:text-zinc-400 dark:hover:text-teal-400"
          >
            All projects
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
        <ProjectGrid projects={projects} columns={2} className="mt-10" />
      </Container>

      <Container className="mt-24 md:mt-28">
        <NameSignature />
      </Container>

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

      <Container className="mt-24 md:mt-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-700/40">
          <h2 className="text-lg font-semibold text-zinc-800 sm:text-xl dark:text-zinc-100">
            Speaking
          </h2>
          <Link
            href="/speaking"
            className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-500 transition hover:text-teal-500 dark:text-zinc-400 dark:hover:text-teal-400"
          >
            All talks
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
        <ol className="divide-y divide-zinc-100 dark:divide-zinc-700/40">
          {talks.map((talk, index) => (
            <Reveal as="li" key={talk.href} delay={index * 0.05}>
              <a
                href={talk.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-1 py-5"
              >
                <span className="text-xs text-zinc-400 tabular-nums dark:text-zinc-500">
                  {talk.year}
                </span>
                <span>
                  <span className="block text-sm font-medium text-zinc-900 transition group-hover:text-teal-500 dark:text-zinc-100 dark:group-hover:text-teal-400">
                    {talk.title}
                  </span>
                  <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                    {talk.event}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-zinc-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-500 dark:text-zinc-600"
                >
                  ↗
                </span>
              </a>
            </Reveal>
          ))}
        </ol>
      </Container>

      <Container className="mt-24 md:mt-28">
        <Section
          title="Stack"
          titleClassName="text-lg font-semibold text-zinc-800 sm:text-xl dark:text-zinc-100"
        >
          <div className="space-y-8">
            {stack.map((group) => (
              <Reveal key={group.label}>
                <h3 className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {group.label}
                </h3>
                <ul role="list" className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-zinc-200/80 px-3.5 py-1.5 text-sm text-zinc-600 dark:border-zinc-700/70 dark:text-zinc-400"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <div className="border-t border-zinc-100 pt-8 dark:border-zinc-700/40">
              <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                On my workbench
              </h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                Open questions and areas I’m exploring—not finished products.
              </p>
              <dl className="mt-6 space-y-5">
                {explorations.map((item) => (
                  <div key={item.title}>
                    <dt className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      {item.title}
                    </dt>
                    <dd className="mt-1 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>
      </Container>

      <Container className="mt-24 md:mt-28">
        <Reveal>
          <div className="rounded-2xl border border-zinc-100 p-6 sm:p-8 dark:border-zinc-700/40">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Have something worth building?
            </h2>
            <p className="mt-3 max-w-xl text-base text-zinc-600 dark:text-zinc-400">
              I’m always interested in a hard problem, a new community, or a
              team that needs someone who can move between the layers. Tell me
              what you’re working on.
            </p>
            <ul className="mt-6 grid gap-5 border-t border-zinc-100 pt-6 sm:grid-cols-3 dark:border-zinc-700/40">
              {[
                {
                  title: 'Product engineering',
                  text: 'From full-stack applications to contracts and protocol infrastructure.',
                  href: '/projects',
                },
                {
                  title: 'Technical education',
                  text: 'Practical workshops, product demos and talks that make complex ideas usable.',
                  href: '/speaking',
                },
                {
                  title: 'Developer ecosystems',
                  text: 'Community programmes, developer onboarding and partnerships.',
                  href: '/about',
                },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-semibold text-zinc-800 transition-colors hover:text-teal-600 dark:text-zinc-100 dark:hover:text-teal-400"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ContactButton />
              <a
                href="mailto:adamsgreat001@gmail.com"
                className="text-sm font-medium text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-500 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-teal-400"
              >
                adamsgreat001@gmail.com
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  )
}
