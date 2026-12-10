'use client'

import { motion, useScroll, useSpring } from 'motion/react'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-linear-to-r from-teal-500/0 via-teal-500 to-teal-400/0 dark:from-teal-400/0 dark:via-teal-400 dark:to-teal-400/0"
      style={{ scaleX }}
    />
  )
}
