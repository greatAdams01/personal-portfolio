'use client'

import Link from 'next/link'

import { ContainerInner, ContainerOuter } from '@/components/Container'
import { Magnetic } from '@/components/motion/Magnetic'
import { useContact } from '@/contexts/ContactContext'
import { primaryNavigation, socialLinks } from '@/lib/navigation'

const linkStyle =
  'inline-flex min-h-9 items-center text-sm text-zinc-500 transition-colors duration-150 hover:text-teal-600 dark:text-zinc-400 dark:hover:text-teal-400'

export function Footer() {
  const { setIsOpen } = useContact()

  return (
    <footer aria-label="Footer" className="mt-32 flex-none">
      <ContainerOuter>
        <div className="border-t border-zinc-100 pt-12 pb-10 dark:border-zinc-700/40">
          <ContainerInner>
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[2fr_1fr_1fr] sm:gap-12">
              <div className="col-span-2 sm:col-span-1">
                <Link
                  href="/"
                  className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
                >
                  Great Adams<span className="text-teal-500">.</span>
                </Link>
                <p className="mt-4 max-w-xs text-sm text-zinc-600 dark:text-zinc-400">
                  Engineering useful software. Teaching what I learn. Building
                  the communities around it.
                </p>
                <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                  Port Harcourt, Nigeria
                </p>
                <a
                  href="mailto:adamsgreat001@gmail.com"
                  className={`${linkStyle} mt-2`}
                >
                  adamsgreat001@gmail.com
                </a>
                <div className="mt-4">
                  <Magnetic strength={0.2} max={6} className="inline-flex">
                    <button
                      type="button"
                      onClick={() => setIsOpen(true)}
                      className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
                    >
                      Get in touch
                      <span aria-hidden="true">↗</span>
                    </button>
                  </Magnetic>
                </div>
              </div>
              <nav aria-label="Footer navigation">
                <h2 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Explore
                </h2>
                <ul>
                  {[
                    ...primaryNavigation,
                    { href: '/uses', label: 'Toolkit' },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkStyle}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Social links">
                <h2 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Elsewhere
                </h2>
                <ul>
                  {socialLinks.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${linkStyle} group gap-2`}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className="text-zinc-400 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                &copy; {new Date().getFullYear()} Great Adams. All rights
                reserved.
              </p>
              <a href="#top" className={`${linkStyle} gap-2`}>
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
