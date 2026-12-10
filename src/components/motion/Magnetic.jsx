'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

export function Magnetic({ children, className, strength = 0.3, max = 14 }) {
  const reduceMotion = usePrefersReducedMotion()
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse' || !ref.current) {
      return
    }

    const bounds = ref.current.getBoundingClientRect()
    const offsetX = event.clientX - (bounds.left + bounds.width / 2)
    const offsetY = event.clientY - (bounds.top + bounds.height / 2)

    x.set(Math.max(-max, Math.min(max, offsetX * strength)))
    y.set(Math.max(-max, Math.min(max, offsetY * strength)))
  }

  function handlePointerLeave() {
    x.set(0)
    y.set(0)
  }

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </motion.div>
  )
}
