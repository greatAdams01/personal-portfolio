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
    title: 'Product engineering',
    summary:
      'I build web applications, APIs and onchain infrastructure, connecting the user-facing product to the systems behind it.',
    evidence:
      'Full-stack at VerifiedCreators. Blockchain infrastructure at Pay4Me.',
    href: '/projects',
    cta: 'Explore my projects',
  },
  {
    id: 'educator',
    title: 'Developer education & advocacy',
    summary:
      'I turn technical ideas into practical workshops, working demos and resources that help developers get started.',
    evidence: '500+ developers mentored. 1,000+ onboarded at Lisk.',
    href: '/speaking',
    cta: 'See my talks',
  },
  {
    id: 'builder',
    title: 'Community & ecosystem building',
    summary:
      'I bring builders together through communities, events and hands-on collaboration, alongside building products of my own.',
    evidence: 'LB Labs, Lets Build DAO and Web3 Port Harcourt.',
    href: '/about',
    cta: 'More about my journey',
  },
]

export const experience = [
  {
    company: 'Capy AI',
    title: 'Ambassador',
    logo: capyLogo,
    summary:
      'I build software with Capy and share what I learn with other developers.',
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
