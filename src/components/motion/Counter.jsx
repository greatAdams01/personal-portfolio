'use client'

import { useEffect, useRef } from 'react'
import { animate, useInView } from 'motion/react'

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

export function Counter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduceMotion = usePrefersReducedMotion()

  const format = (current) => {
    const formatted = current.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })

    return `${prefix}${formatted}${suffix}`
  }

  useEffect(() => {
    if (!inView || !ref.current) {
      return
    }

    if (reduceMotion) {
      ref.current.textContent = format(value)
      return
    }

    const controls = animate(0, value, {
      duration: 1.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = format(latest)
        }
      },
      onComplete: () => {
        if (ref.current) {
          ref.current.textContent = format(value)
        }
      },
    })

    return () => controls.stop()
  }, [inView, reduceMotion, value])

  return (
    <span ref={ref} className={className} aria-label={format(value)}>
      {format(value)}
    </span>
  )
}
