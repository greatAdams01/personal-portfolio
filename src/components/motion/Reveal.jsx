'use client'

import { motion } from 'motion/react'

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

const ease = [0.16, 1, 0.3, 1]

export function Reveal({
  as = 'div',
  children,
  className,
  delay = 0,
  y = 26,
  duration = 0.75,
  amount = 0.25,
  once = true,
  ...props
}) {
  const reduceMotion = usePrefersReducedMotion()
  const Tag = as

  if (reduceMotion) {
    return (
      <Tag className={className} {...props}>
        {children}
      </Tag>
    )
  }

  const MotionTag = motion[as]

  return (
    <MotionTag
      className={className ? `js-reveal ${className}` : 'js-reveal'}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount, margin: '0px 0px -8% 0px' }}
      transition={{ duration, delay, ease }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
