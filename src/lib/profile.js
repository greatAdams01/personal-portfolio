import logoEnsio from '@/images/logos/ensio.png'
import logoLisk from '@/images/logos/lisk.png'
import logoPay4Me from '@/images/logos/pay4me.jpeg'
import logoVerified from '@/images/logos/vcIcon.svg'
import capyLogo from '@/images/logos/capy.png'
import boderlessLogo from '@/images/logos/BLOGO1.svg'
import { summary } from 'motion/react-client'

export const metrics = [
  {
    value: 500,
    suffix: '+',
    label: 'developers mentored',
  },
  {
    value: 1000,
    suffix: '+',
    label: 'onboarded at Lisk',
  },
  {
    value: 1200,
    prefix: '≈',
    label: 'at Web3 PHC ’24',
  },
]

export const dimensions = [
  {
    id: 'engineer',
    title: 'The Engineer',
    summary:
      'Shipping production software and digging into the systems underneath it.',
    href: '/projects',
  },
  {
    id: 'educator',
    title: 'The Educator',
    summary:
      'Teaching 500+ developers and turning dense ideas into working demos.',
    href: '/speaking',
  },
  {
    id: 'builder',
    title: 'The Builder',
    summary:
      'Starting companies, convening communities, and growing ecosystems.',
    href: '/about',
  },
  {
    id: 'explorer',
    title: 'The Explorer',
    summary:
      'Following curiosity into AI, cryptography, robotics and physical computing.',
    href: '/about#explorer',
  },
]

export const experience = [
  {
    company: 'Capy AI',
    title: 'Ambassador',
    logo: capyLogo,
    summary: 'I develop and build real software with Capy and share what they learn with other developers.',
    start: 2026,
    end: 'Present',
  },
  {
    company: 'VerifiedCreators',
    title: 'Full-stack Engineer',
    logo: logoVerified,
    summary:
      'Full-stack product development across user-facing applications and backend services.',
    start: '2023',
    end: 'Present',
  },
  {
    company: 'Lisk',
    title: 'DevRel Ambassador',
    logo: logoLisk,
    summary:
      'Workshops, meetups and developer education, helping 1,000+ developers enter the ecosystem.',
    start: '2024',
    end: '2025',
  },
  {
    company: 'Pay4Me',
    title: 'Blockchain Engineer',
    logo: logoPay4Me,
    summary: 'Built blockchain infrastructure for a fintech product.',
    start: '2023',
    end: '2024',
  },
  {
    company: 'Borderless Dev Hub',
    title: 'Blockchain & JavaScript Tutor',
    logo: boderlessLogo,
    summary:
      'Volunteered as a Blockchain and JavaScript tutor, teaching developers through practical sessions.',
    start: '2022',
    end: '2025',
  },
  {
    company: 'Ensio Creative',
    title: 'Full Stack Developer',
    logo: logoEnsio,
    summary:
      'Built web applications and APIs before moving deeper into distributed systems.',
    start: '2020',
    end: '2023',
  },
]

export const explorations = [
  {
    title: 'AI & agentic systems',
    description:
      'How can autonomous software stay useful, understandable and safe? Exploring agentic systems alongside AI safety.',
  },
  {
    title: 'Cryptography & privacy',
    description:
      'Zero-knowledge verification through VerifiedOnchain: proving what matters without exposing everything else.',
  },
  {
    title: 'Robotics & physical computing',
    description:
      'Following the connection between software, sensors and the physical world through robotics and IoT.',
  },
]

export const stack = [
  {
    label: 'Engineering',
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'Node.js',
      'Tailwind CSS',
      'Supabase',
    ],
  },
  {
    label: 'Onchain',
    items: [
      'Solidity',
      'Foundry',
      'Base',
      'Farcaster',
      'Zero-knowledge proofs',
    ],
  },
  {
    label: 'Working with people',
    items: [
      'Developer relations',
      'Technical teaching',
      'Workshops',
      'Community building',
    ],
  },
]
