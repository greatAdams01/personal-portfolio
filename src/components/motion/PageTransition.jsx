'use client'

import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

export function PageTransition({ children }) {
  const pathname = usePathname()
  const reduceMotion = usePrefersReducedMotion()

  if (reduceMotion) {
    return children
  }

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
