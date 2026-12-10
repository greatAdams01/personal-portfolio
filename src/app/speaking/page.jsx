import { Card } from '@/components/Card'
import { Reveal } from '@/components/motion/Reveal'
import { SimpleLayout } from '@/components/SimpleLayout'
import { talks } from '@/lib/projects'

function SpeakingSection({ children, ...props }) {
  return (
    <section {...props}>
      <h2 className="text-xs font-semibold text-zinc-800 uppercase dark:text-zinc-100">
        {props.title}
      </h2>
      <div className="mt-8 space-y-16 border-l border-zinc-100 pl-6 dark:border-zinc-700/40">
        {children}
      </div>
    </section>
  )
}

function Appearance({ href, title, description, event, cta, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <Card as="article">
        <Card.Title as="h3" href={href}>
          {title}
        </Card.Title>
        <Card.Eyebrow decorate>{event}</Card.Eyebrow>
        <Card.Description>{description}</Card.Description>
        <Card.Cta>{cta}</Card.Cta>
      </Card>
    </Reveal>
  )
}

export const metadata = {
  title: 'Speaking',
  description:
    'Talks and workshops by Great Adams on the future of the internet, blockchain fundamentals, data sovereignty and AI agents.',
}

export default function Speaking() {
  return (
    <SimpleLayout
      title="I’ve spoken at events across the country, sharing what I know with as many people as I can."
      intro="Having benefited immensely from the insights and inspiration shared at tech events throughout my career, I view speaking invitations as both an honor and a responsibility. I’m deeply committed to giving back by sharing practical knowledge, lessons learned, and emerging ideas with the community — from conference stages to campus tours and DevFests."
    >
      <div className="space-y-20">
        <SpeakingSection title="Events">
          {talks.map((talk, index) => (
            <Appearance
              key={talk.href}
              href={talk.href}
              title={talk.title}
              description={talk.description}
              event={talk.event}
              cta={talk.cta}
              index={index}
            />
          ))}
        </SpeakingSection>
      </div>
    </SimpleLayout>
  )
}
