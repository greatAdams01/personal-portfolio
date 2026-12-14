'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

const letters = {
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
}

function pixelWord(word, startX = 0, startY = 0) {
  let path = ''
  for (const [index, letter] of [...word].entries()) {
    for (const [row, cells] of letters[letter].entries()) {
      for (const [column, filled] of [...cells].entries()) {
        if (filled !== '1') continue
        for (let y = 0; y < 3; y++) {
          for (let x = 0; x < 3; x++) {
            path += `M${startX + index * 18 + column * 3 + x} ${startY + row * 3 + y}h.78v.78h-.78z`
          }
        }
      }
    }
  }
  return path
}

const desktopPath = pixelWord('GREAT') + pixelWord('ADAMS', 99)
const mobilePath = pixelWord('GREAT') + pixelWord('ADAMS', 0, 27)

function Pixels() {
  return (
    <>
      <svg
        viewBox="0 0 186 21"
        fill="currentColor"
        className="hidden h-auto w-full sm:block"
      >
        <path d={desktopPath} />
      </svg>
      <svg
        viewBox="0 0 87 48"
        fill="currentColor"
        className="h-auto w-full sm:hidden"
      >
        <path d={mobilePath} />
      </svg>
    </>
  )
}

export function NameSignature() {
  const ref = useRef(null)
  const reduceMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'center 55%'],
  })
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
  )

  return (
    <section
      ref={ref}
      aria-label="Great Adams"
      className="relative py-8 sm:py-12"
    >
      <div aria-hidden="true" className="relative">
        <div className="text-zinc-200/70 dark:text-zinc-800">
          <Pixels />
        </div>
        <motion.div
          className="name-ink js-reveal absolute inset-0 text-zinc-800 dark:text-zinc-100"
          style={{ clipPath: reduceMotion ? 'inset(0)' : clipPath }}
        >
          <Pixels />
        </motion.div>
      </div>
    </section>
  )
}
