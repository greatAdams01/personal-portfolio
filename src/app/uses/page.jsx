import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

function ToolsSection({ children, ...props }) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function Tool({ title, href, children }) {
  return (
    <Card as="li">
      {href ? (
        <Card.Title as="h3" href={href}>
          {title}
        </Card.Title>
      ) : (
        <Card.Title as="h3">{title}</Card.Title>
      )}
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

export const metadata = {
  title: 'Toolkit',
  description:
    'The stack Great Adams builds with — software, protocols and tools for engineering, teaching and exploring.',
}

export default function Uses() {
  return (
    <SimpleLayout
      title="The tools I reach for."
      intro="A working list of the software and protocols I use to build products, teach developers and keep exploring. It changes as the work does."
    >
      <div className="space-y-20">
        <ToolsSection title="Product engineering">
          <Tool title="Next.js, React & TypeScript">
            Most of the web I ship is React, usually on Next.js with TypeScript.
            This site is built the same way — server components, static where it
            can be, interactive where it matters.
          </Tool>
          <Tool title="Tailwind CSS">
            Design and implementation in the same file. I use Tailwind to keep
            the visual system honest and the interface consistent.
          </Tool>
          <Tool title="Node.js & Supabase">
            APIs, background jobs and the data layer. Supabase handles auth and
            Postgres when a project needs to get to production quickly.
          </Tool>
        </ToolsSection>

        <ToolsSection title="Blockchain & protocols">
          <Tool title="Solidity & Foundry">
            Smart contracts and tests. Foundry is my default for anything that
            needs to be poked at from the command line.
          </Tool>
          <Tool title="Base & Farcaster">
            Consumer onchain apps and mini apps — the DEPE arena lives here, and
            it is where I prototype most new ideas about social software.
          </Tool>
          <Tool title="Zero-knowledge tooling">
            I am currently building VerifiedOnchain, a zero-knowledge protocol
            for onchain verification, and learning the proving systems from the
            inside.
          </Tool>
        </ToolsSection>

        <ToolsSection title="Teaching & exploring">
          <Tool title="Live demos over slides">
            My favourite teaching tool is a terminal and a small project that
            breaks on purpose. Slides are for the ideas that need a picture.
          </Tool>
          <Tool title="AI agents & small experiments">
            Agent tooling, sensors and microcontrollers — small builds that make
            abstract ideas about intelligence, privacy and physical computing
            tangible.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}
