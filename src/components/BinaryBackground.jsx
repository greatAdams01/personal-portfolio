'use client'

import { useEffect, useRef } from 'react'

export function BinaryBackground({ frameRef }) {
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    const canvases = [leftRef.current, rightRef.current]
    const contexts = canvases.map((canvas) => canvas.getContext('2d'))
    const frame = frameRef.current
    if (!frame || contexts.some((context) => !context)) return

    const media = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let gutters = []
    let particles = []
    let target = null
    let head = null
    let animation = 0
    let previousTime = 0
    let lastSpawn = 0
    let color

    function clear() {
      cancelAnimationFrame(animation)
      animation = 0
      particles = []
      target = null
      head = null
      previousTime = 0
      lastSpawn = 0
      contexts.forEach((context, index) => {
        const gutter = gutters[index]
        if (gutter) context.clearRect(0, 0, gutter.width, gutter.height)
      })
    }

    function resize() {
      clear()
      const bounds = frame.getBoundingClientRect()
      const width = document.documentElement.clientWidth
      const height = window.innerHeight
      const left = Math.max(0, Math.floor(bounds.left) - 1)
      const right = Math.min(width, Math.ceil(bounds.right) + 1)
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      gutters = [
        { x: 0, width: left, height },
        { x: right, width: width - right, height },
      ]
      canvases.forEach((canvas, index) => {
        const gutter = gutters[index]
        canvas.style.width = `${gutter.width}px`
        canvas.width = Math.round(gutter.width * ratio)
        canvas.height = Math.round(height * ratio)
        contexts[index].setTransform(ratio, 0, 0, ratio, 0, 0)
      })
    }

    function draw(time) {
      animation = 0
      const delta = previousTime ? Math.min(time - previousTime, 50) : 16
      previousTime = time
      if (target && time - target.time < 180) {
        const distance = Math.hypot(target.x - head.x, target.y - head.y)
        const follow = 1 - Math.exp(-delta / 45)
        head.x += (target.x - head.x) * follow
        head.y += (target.y - head.y) * follow
        if ((distance > 1 || lastSpawn === 0) && time - lastSpawn > 32) {
          particles.push({
            x: head.x + (Math.random() - 0.5) * 12,
            y: head.y + (Math.random() - 0.5) * 16,
            drift: (Math.random() - 0.5) * 12,
            digit: Math.random() > 0.5 ? '1' : '0',
            born: time,
          })
          if (particles.length > 36) particles.shift()
          lastSpawn = time
        }
      }

      contexts.forEach((context, index) => {
        context.clearRect(0, 0, gutters[index].width, gutters[index].height)
        context.font = '12px ui-monospace, monospace'
        context.fillStyle = color
        context.textAlign = 'center'
      })
      particles = particles.filter((particle) => time - particle.born < 850)
      for (const particle of particles) {
        const age = (time - particle.born) / 850
        const x = particle.x + particle.drift * age
        const index = x < gutters[0].width ? 0 : 1
        const context = contexts[index]
        context.globalAlpha = Math.min(age / 0.08, 1) * (1 - age) ** 2 * 0.4
        context.fillText(
          particle.digit,
          x - gutters[index].x,
          particle.y - age * 18,
        )
      }

      if (particles.length) animation = requestAnimationFrame(draw)
      else clear()
    }

    function move(event) {
      if (event.pointerType !== 'mouse' || document.hidden) return
      if (
        event.target instanceof Element &&
        event.target.closest(
          'a, button, input, textarea, select, svg, img, video, [role="dialog"]',
        )
      ) {
        target = null
        return
      }
      const outside =
        event.clientX < gutters[0].width || event.clientX > gutters[1].x
      if (!outside) {
        target = null
        return
      }
      const next = {
        x: event.clientX,
        y: event.clientY,
        time: performance.now(),
      }
      if (!target) head = { x: next.x, y: next.y }
      target = next
      if (!animation) animation = requestAnimationFrame(draw)
    }

    function leave(event) {
      if (!event.relatedTarget) target = null
    }

    function configure() {
      clear()
      window.removeEventListener('pointermove', move)
      if (media.matches) {
        window.addEventListener('pointermove', move, { passive: true })
      }
    }

    function updateColor() {
      color = getComputedStyle(canvases[0]).color
    }

    const resizeObserver = new ResizeObserver(resize)
    const themeObserver = new MutationObserver(updateColor)
    resizeObserver.observe(frame)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    resize()
    updateColor()
    configure()
    media.addEventListener('change', configure)
    window.addEventListener('resize', resize)
    window.addEventListener('pointerout', leave)
    window.addEventListener('blur', clear)
    document.addEventListener('visibilitychange', clear)

    return () => {
      clear()
      resizeObserver.disconnect()
      themeObserver.disconnect()
      media.removeEventListener('change', configure)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', clear)
      document.removeEventListener('visibilitychange', clear)
    }
  }, [frameRef])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden text-teal-600 motion-reduce:hidden dark:text-teal-400"
    >
      <canvas ref={leftRef} className="absolute inset-y-0 left-0 h-full" />
      <canvas ref={rightRef} className="absolute inset-y-0 right-0 h-full" />
    </div>
  )
}
