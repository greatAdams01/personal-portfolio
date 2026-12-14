'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import clsx from 'clsx'

import { Reveal } from '@/components/motion/Reveal'
import image1 from '@/images/h1.jpg'
import image2 from '@/images/h2.jpg'
import image3 from '@/images/h3.jpg'
import image4 from '@/images/h4.jpg'
import image5 from '@/images/h5.jpg'
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'

const images = [image1, image2, image3, image4, image5]
const rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']

export function PhotoStrip() {
  const ref = useRef(null)
  const reduceMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const x = useTransform(scrollYProgress, [0, 1], [22, -22])

  return (
    <div ref={ref} className="mt-16 overflow-x-clip sm:mt-20">
      <motion.div
        className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8"
        style={reduceMotion ? undefined : { x }}
      >
        {images.map((image, imageIndex) => (
          <Reveal
            key={image.src}
            delay={imageIndex * 0.06}
            y={18}
            className={clsx(
              'relative w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 transition duration-700 ease-out hover:scale-[1.02] hover:rotate-0 sm:w-72 sm:rounded-2xl dark:bg-zinc-800',
              rotations[imageIndex % rotations.length],
            )}
          >
            <div className="aspect-9/10">
              <Image
                src={image}
                alt=""
                sizes="(min-width: 640px) 18rem, 11rem"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
        ))}
      </motion.div>
    </div>
  )
}
