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

function Role({ role }) {
  return (
    <li className="flex gap-4 py-6 first:pt-0 last:pb-0">
      <div className="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-zinc-900/5 dark:bg-zinc-800 dark:ring-white/10">
        {role.logo ? (
          <Image
            src={role.logo}
            alt=""
            className="h-7 w-7 rounded-lg"
            unoptimized
          />
        ) : (
          <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
            {role.monogram}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
            {role.company}
          </h3>
          {role.start && (
            <p
              className="flex-none text-xs text-zinc-500 tabular-nums dark:text-zinc-400"
              aria-label={`${role.start} until ${role.end}`}
            >
              <time dateTime={String(role.start)}>{role.start}</time>
              <span aria-hidden="true"> — </span>
              {role.end === 'Present' ? (
                <span>{role.end}</span>
              ) : (
                <time dateTime={String(role.end)}>{role.end}</time>
              )}
            </p>
          )}
        </div>
        <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {role.title}
        </p>
        {role.summary && (
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {role.summary}
          </p>
        )}
      </div>
    </li>
  )
}

function Resume() {
  return (
    <section aria-labelledby="work-heading">
      <div className="border-b border-zinc-100 pb-4 dark:border-zinc-700/40">
        <h2
          id="work-heading"
          className="text-lg font-semibold text-zinc-800 sm:text-xl dark:text-zinc-100"
        >
          Work
        </h2>
        <p className="mt-3 max-w-lg text-sm text-zinc-600 dark:text-zinc-400">
          Engineering roles, developer advocacy and hands-on teaching.
        </p>
      </div>
      <ol className="mt-6 divide-y divide-zinc-100 dark:divide-zinc-700/40">
        {experience.map((role) => (
          <Role key={role.company} role={role} />
        ))}
      </ol>
    </section>
  )
}

function Dimensions() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="rounded-2xl border border-zinc-100 p-6 sm:p-8 dark:border-zinc-700/40"
    >
      <h2
        id="capabilities-heading"
        className="text-lg font-semibold text-zinc-800 sm:text-xl dark:text-zinc-100"
      >
        What I do
      </h2>
      <ul className="mt-6 divide-y divide-zinc-100 dark:divide-zinc-700/40">
        {dimensions.map((dimension) => (
          <li key={dimension.id} className="py-6 first:pt-0 last:pb-0">
            <h3 className="text-base font-medium text-zinc-800 dark:text-zinc-100">
              {dimension.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {dimension.summary}
            </p>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              {dimension.evidence}
            </p>
            <Link
              href={dimension.href}
              className="mt-3 inline-flex text-sm font-medium text-teal-600 transition-colors duration-150 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
            >
              {dimension.cta}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Home() {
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
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          <Resume />
          <Dimensions />
        </div>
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
            View projects
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
        <ProjectGrid
          projects={projects.slice(0, 3)}
          columns={2}
          className="mt-10"
        />
      </Container>

      <NameSignature />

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
