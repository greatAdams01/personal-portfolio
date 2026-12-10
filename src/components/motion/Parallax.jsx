'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

export function Parallax({
  children,
  className,
  distance = 40,
  scale = false,
}) {
  const ref = useRef(null)
  const reduceMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduceMotion ? undefined : { y, willChange: 'transform' }}
    >
      <motion.div
        className="relative h-full w-full"
        style={reduceMotion || !scale ? undefined : { scale: imageScale }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
