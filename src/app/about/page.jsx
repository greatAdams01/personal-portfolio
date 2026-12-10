import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/sit.jpg'

function SocialLink({ href, children, icon: Icon, target }) {
  return (
    <Link
      href={href}
      target={target}
      className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
    >
      <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
      <span className="ml-4">{children}</span>
    </Link>
  )
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata = {
  title: 'About',
  description:
    'I’m Great Adams, a multidisciplinary engineer, educator and community builder in Port Harcourt, Nigeria.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <Reveal y={18}>
            <Parallax distance={12} className="max-w-xs px-2.5 lg:max-w-none">
              <Image
                src={portraitImage}
                alt=""
                sizes="(min-width: 1024px) 32rem, 20rem"
                className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
              />
            </Parallax>
          </Reveal>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="fade-up text-4xl font-bold tracking-tight text-balance text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I’m Great Adams, a multidisciplinary engineer and builder.
          </h1>
          <Reveal delay={0.12}>
            <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
              <p>
                My journey into technology began with curiosity. As a kid
                growing up in Nigeria, I’d dismantle home appliances, wall
                switches, and gadgets just to figure them out — often landing me
                in hot water with my family. That instinct never really left.
              </p>
              <p>
                My formal path into software started on the web, then took a
                sharp turn in 2022 after I read a Facebook post on programmable
                money by Oluwashina Peter. That post began a three-year dive
                into blockchains, cryptography, and the question underneath all
                of it: who gets to own what they build?
              </p>
              <p>
                The engineering came first as a craft: full-stack web
                applications and APIs at Ensio Creative, then blockchain
                infrastructure for fintech at Pay4Me. I wrote smart contracts
                for Streamlivr and the DEPE mini app on Farcaster and Base,
                built full-stack apps like VerifiedCreators, and today I lead
                development of VerifiedOnchain — a zero-knowledge protocol for
                seamless onchain verification.
              </p>
              <p>
                Teaching found me at Borderless Dev Hub, where I volunteered as
                a Blockchain and JavaScript tutor. More than 500 developers have
                come through my sessions since. As a DevRel Ambassador at Lisk,
                a Layer 2 on Ethereum, I onboarded over 1,000 developers into
                the ecosystem and grew the community in Nigeria through
                workshops, meetups and collaborations. I was part of building
                the Web3 Port Harcourt community, and its 2024 conference drew
                roughly 1,200 people. I also spoke at DevFests about AI agents
                integrated with blockchain.
              </p>
              <p>
                Today I’m the founder of LB Labs and the driving force behind
                Lets Build DAO, building human-centered Web3 tools that make a
                real difference in emerging markets.
              </p>
              <p id="explorer" className="scroll-mt-32">
                Curiosity doesn’t stay inside one industry. Lately I’m spending
                time with AI safety and agentic systems, cryptography and
                privacy-preserving verification, robotics, IoT and physical
                computing. I build small experiments to understand big ideas,
                and I share what I learn along the way. When I’m not at a
                keyboard, you’ll find me at a snooker table, taking apart
                something that still works, or in a room full of developers
                arguing about how the internet should work next.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <Reveal as="li" className="flex">
              <SocialLink
                href="https://twitter.com/greatAdams01"
                target="_blank"
                icon={XIcon}
              >
                Follow on X
              </SocialLink>
            </Reveal>
            <Reveal as="li" className="mt-4 flex" delay={0.05}>
              <SocialLink
                href="https://www.instagram.com/greatadams01?igsh=MXRjZnl1NTJqMXZpeg%3D%3D&utm_source=qr"
                target="_blank"
                icon={InstagramIcon}
              >
                Follow on Instagram
              </SocialLink>
            </Reveal>
            <Reveal as="li" className="mt-4 flex" delay={0.1}>
              <SocialLink
                href="https://github.com/greatAdams01"
                target="_blank"
                icon={GitHubIcon}
              >
                Follow on GitHub
              </SocialLink>
            </Reveal>
            <Reveal as="li" className="mt-4 flex" delay={0.15}>
              <SocialLink
                href="https://www.linkedin.com/in/great-adams-606b22187/"
                target="_blank"
                icon={LinkedInIcon}
              >
                Follow on LinkedIn
              </SocialLink>
            </Reveal>
            <Reveal as="li" className="mt-4 flex" delay={0.2}>
              <SocialLink
                href="https://whatsapp.com/channel/0029VbBTvR3A89Me6PL5vb0S"
                target="_blank"
                icon={WhatsAppIcon}
              >
                Follow on WhatsApp
              </SocialLink>
            </Reveal>
            <Reveal
              as="li"
              className="mt-8 flex border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
              delay={0.25}
            >
              <SocialLink href="mailto:adamsgreat001@gmail.com" icon={MailIcon}>
                adamsgreat001@gmail.com
              </SocialLink>
            </Reveal>
          </ul>
        </div>
      </div>
    </Container>
  )
}
