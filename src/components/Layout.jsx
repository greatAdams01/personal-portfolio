'use client'

import { useRef } from 'react'

import { BinaryBackground } from '@/components/BinaryBackground'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { ContactModal } from '@/components/ContactModal'
import { PageTransition } from '@/components/motion/PageTransition'
import { ScrollProgress } from '@/components/motion/ScrollProgress'
import { useContact } from '@/contexts/ContactContext'

export function Layout({ children }) {
  const { isOpen, setIsOpen } = useContact()
  const frameRef = useRef(null)

  return (
    <>
      <div className="fixed inset-0 flex justify-center sm:px-8">
        <div className="flex w-full max-w-7xl lg:px-8">
          <div
            ref={frameRef}
            className="w-full bg-white ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-300/20"
          />
        </div>
      </div>
      <BinaryBackground frameRef={frameRef} />
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only z-[80] rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <div id="top" className="relative flex w-full flex-col">
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-auto">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </div>
      <ContactModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}
