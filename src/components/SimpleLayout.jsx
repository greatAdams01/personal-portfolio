import { Container } from '@/components/Container'
import { Reveal } from '@/components/motion/Reveal'

export function SimpleLayout({ title, intro, children }) {
  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl">
        <h1 className="fade-up text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          {title}
        </h1>
        <p
          className="fade-up mt-6 text-base text-zinc-600 dark:text-zinc-400"
          style={{ animationDelay: '0.1s' }}
        >
          {intro}
        </p>
      </header>
      {children && (
        <Reveal delay={0.18} className="mt-16 sm:mt-20">
          {children}
        </Reveal>
      )}
    </Container>
  )
}
