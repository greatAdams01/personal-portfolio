import logoDepe from '@/images/logos/depe.png'
import logoLBAcademy from '@/images/logos/lbdao.jpg'
import logoStreamlivr from '@/images/logos/streamlivr.jpg'
import logoTraddify from '@/images/logos/traddify.jpg'

export const projects = [
  {
    name: 'Traddify',
    kind: 'Consumer product',
    year: 'Web app',
    description:
      'A platform for creating and managing your own trading cards — design, collect and trade without a middleman.',
    link: { href: 'https://traddify.com/', label: 'traddify.com' },
    logo: logoTraddify,
  },
  {
    name: 'DEPE',
    kind: 'Mini app & community',
    year: 'Farcaster · Base',
    description:
      'A decentralised meme contest arena where creators submit work, compete and earn rewards inside Farcaster and Base.',
    link: { href: 'https://miniapp.depe.online/', label: 'depe.online' },
    logo: logoDepe,
  },
  {
    name: 'Streamlivr',
    kind: 'Creator platform',
    year: 'Streaming',
    description:
      'A place to stream video to the world and earn crypto for the work — creator monetisation without the platform tax.',
    link: { href: 'https://streamlivr.com/', label: 'streamlivr.com' },
    logo: logoStreamlivr,
  },
  {
    name: 'LB Academy',
    kind: 'Education',
    year: 'Lets Build DAO',
    description:
      'A learning platform that teaches blockchain fundamentals and rewards progress — education as an onramp, not a paywall.',
    link: { href: 'https://academy.lbdao.xyz/', label: 'academy.lbdao.xyz' },
    logo: logoLBAcademy,
  },
]

export const talks = [
  {
    href: 'https://www.canva.com/design/DAGYlpsiOt0/BKQQGF4jV3RNlEAecwUMRw/edit?utm_content=DAGYlpsiOt0&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
    title: 'Journey into the future of the internet',
    description:
      'A theoretical and philosophical talk on the future of the internet and how it will shape the future of the world.',
    event: 'Web3 Conference, Port Harcourt 2024',
    cta: 'View presentation',
    year: '2024',
  },
  {
    href: 'https://www.canva.com/design/DAGgEg_4sIg/uNJx6RpZfv6VE0oGjhjZxw/edit?utm_content=DAGgEg_4sIg&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
    title: 'A brave new world: a peek into blockchains',
    description:
      'An introduction to the world of blockchains and how they work.',
    event: 'Roqqu campus tour, Rivers State 2025',
    cta: 'View presentation',
    year: '2025',
  },
  {
    href: 'https://www.canva.com/design/DAGw4GyfUdk/w2au73-_Q2Yhw4vuuvOEWQ/edit?utm_content=DAGw4GyfUdk&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
    title: 'Data sovereignty: the future of data monetisation with web3',
    description:
      'Insights on who should own — and profit from — the data we generate every day.',
    event: 'BizMerchant Conference, Rivers State 2025',
    cta: 'View presentation',
    year: '2025',
  },
]
