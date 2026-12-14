'use client'

import { useRef } from 'react'
import { cubicBezier, motion, useScroll, useTransform } from 'motion/react'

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

function pixelRow(word, row, startX = 0, startY = 0) {
  let path = ''
  for (const [index, letter] of [...word].entries()) {
    for (const [column, filled] of [...letters[letter][row]].entries()) {
      if (filled !== '1') continue
      for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
          path += `M${startX + index * 18 + column * 3 + x} ${startY + row * 3 + y}h.78v.78h-.78z`
        }
      }
    }
  }
  return path
}

const rows = Array.from({ length: 7 }, (_, row) => ({
  desktop: pixelRow('GREAT', row) + pixelRow('ADAMS', row, 99),
  mobile: pixelRow('GREAT', row) + pixelRow('ADAMS', row, 0, 27),
}))
const weaveOrder = [5, 3, 1, 0, 2, 4, 6]
const settle = cubicBezier(0.22, 1, 0.36, 1)

function RasterBand({ path, index, progress, reduceMotion }) {
  const rank = weaveOrder[index]
  const start = 0.04 + rank * 0.055
  const end = start + 0.56
  const direction = index % 2 === 0 ? 1 : -1
  const transform = useTransform(
    progress,
    [start, end],
    [`translateX(${direction * (12 + rank * 1.5)}%)`, 'translateX(0%)'],
    { ease: settle },
  )
  const opacity = useTransform(progress, [start, end], [0.12, 1])
  const accentOpacity = useTransform(
    progress,
    [start, start + 0.14, end],
    [0, 0.75, 0],
  )

  return (
    <motion.g
      className="name-band js-reveal"
      style={{
        transform: reduceMotion ? 'none' : transform,
        opacity: reduceMotion ? 1 : opacity,
        transformBox: 'view-box',
      }}
    >
      <path d={path} />
      <motion.path
        d={path}
        className="name-accent fill-teal-500 dark:fill-teal-400"
        style={{ opacity: reduceMotion ? 0 : accentOpacity }}
      />
    </motion.g>
  )
}

function Pixels({ progress, reduceMotion }) {
  return (
    <>
      <svg
        viewBox="0 0 186 21"
        fill="currentColor"
        className="relative -left-[0.75%] hidden h-auto w-[101.5%] max-w-none sm:block"
      >
        {rows.map((row, index) => (
          <RasterBand
            key={index}
            path={row.desktop}
            index={index}
            progress={progress}
            reduceMotion={reduceMotion}
          />
        ))}
      </svg>
      <svg
        viewBox="0 0 87 48"
        fill="currentColor"
        className="relative -left-[0.75%] h-auto w-[101.5%] max-w-none sm:hidden"
      >
        {rows.map((row, index) => (
          <RasterBand
            key={index}
            path={row.mobile}
            index={index}
            progress={progress}
            reduceMotion={reduceMotion}
          />
        ))}
      </svg>
    </>
  )
}

export function NameSignature() {
  const ref = useRef(null)
  const reduceMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'center 55%'],
  })

  return (
    <section
      ref={ref}
      aria-label="Great Adams"
      className="relative mt-24 overflow-hidden py-12 md:mt-28 md:py-20"
    >
      <div aria-hidden="true" className="text-zinc-800 dark:text-zinc-100">
        <Pixels progress={scrollYProgress} reduceMotion={reduceMotion} />
      </div>
    </section>
  )
}
