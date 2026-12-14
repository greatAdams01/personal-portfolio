'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react'
import clsx from 'clsx'
import { motion } from 'motion/react'

import { Container } from '@/components/Container'
import { useContact } from '@/contexts/ContactContext'
import { primaryNavigation } from '@/lib/navigation'
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion'
import avatarImage from '@/images/profile.jpg'

function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="m17.25 6.75-10.5 10.5M6.75 6.75l10.5 10.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronDownIcon(props) {
  return (
    <svg viewBox="0 0 8 6" aria-hidden="true" {...props}>
      <path
        d="M1.75 1.75 4 4.25l2.25-2.5"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SunIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M8 12.25A4.25 4.25 0 0 1 12.25 8v0a4.25 4.25 0 0 1 4.25 4.25v0a4.25 4.25 0 0 1-4.25 4.25v0A4.25 4.25 0 0 1 8 12.25v0Z" />
      <path
        d="M12.25 3v1.5M21.5 12.25H20M18.791 18.791l-1.06-1.06M18.791 5.709l-1.06 1.06M12.25 20v1.5M4.5 12.25H3M6.77 6.77 5.709 5.709M6.77 17.73l-1.061 1.061"
        fill="none"
      />
    </svg>
  )
}

function MoonIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M17.25 16.22a6.937 6.937 0 0 1-9.47-9.47 7.451 7.451 0 1 0 9.47 9.47ZM12.75 7C17 7 17 2.75 17 2.75S17 7 21.25 7C17 7 17 11.25 17 11.25S17 7 12.75 7Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MobileNavItem({ href, children }) {
  const isActive = usePathname() === href

  return (
    <li>
      <PopoverButton
        as={Link}
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={clsx(
          'flex items-center justify-between py-3',
          isActive && 'font-semibold text-teal-600 dark:text-teal-400',
        )}
      >
        {children}
        {isActive && (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-current"
          />
        )}
      </PopoverButton>
    </li>
  )
}

function MobileNavigation(props) {
  const { setIsOpen } = useContact()

  return (
    <Popover {...props}>
      <PopoverButton className="group flex items-center rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-zinc-800 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm dark:bg-zinc-800/90 dark:text-zinc-200 dark:ring-white/10 dark:hover:ring-white/20">
        Menu
        <ChevronDownIcon className="ml-3 h-auto w-2 stroke-zinc-500 group-hover:stroke-zinc-700 dark:group-hover:stroke-zinc-400" />
      </PopoverButton>
      <PopoverBackdrop
        transition
        className="fixed inset-0 z-50 bg-zinc-800/40 backdrop-blur-xs duration-150 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in dark:bg-black/80"
      />
      <PopoverPanel
        focus
        transition
        className="fixed inset-x-4 top-8 z-50 max-h-[calc(100dvh-4rem)] origin-top-right overflow-y-auto rounded-3xl bg-white p-8 ring-1 ring-zinc-900/5 duration-200 ease-out data-closed:scale-95 data-closed:opacity-0 motion-reduce:transition-none dark:bg-zinc-900 dark:ring-zinc-800"
      >
        {({ close }) => (
          <>
            <div className="flex flex-row-reverse items-center justify-between">
              <PopoverButton aria-label="Close menu" className="-m-1 p-1">
                <CloseIcon className="h-6 w-6 text-zinc-500 dark:text-zinc-400" />
              </PopoverButton>
              <h2 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Great Adams
              </h2>
            </div>
            <nav aria-label="Mobile navigation" className="mt-6">
              <ul className="-my-2 divide-y divide-zinc-100 text-base text-zinc-800 dark:divide-zinc-100/5 dark:text-zinc-300">
                {primaryNavigation.map((item) => (
                  <MobileNavItem key={item.href} href={item.href}>
                    {item.label}
                  </MobileNavItem>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      close()
                      setIsOpen(true)
                    }}
                    className="block w-full cursor-pointer py-3 text-left font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </nav>
            <p className="mt-6 border-t border-zinc-100 pt-5 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              Engineer, educator and builder. Based in Port Harcourt, Nigeria.
            </p>
          </>
        )}
      </PopoverPanel>
    </Popover>
  )
}

function NavItem({ href, children }) {
  let isActive = usePathname() === href
  const reduceMotion = usePrefersReducedMotion()

  return (
    <li>
      <Link
        href={href}
        aria-current={isActive ? 'page' : undefined}
        aria-label={href === '/' ? 'Home' : undefined}
        className={clsx(
          'nav-item relative flex min-h-10 items-center rounded-full px-3 py-2 transition-colors duration-150',
          isActive
            ? 'text-teal-700 dark:text-teal-300'
            : 'hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-700/50 dark:hover:text-white',
        )}
      >
        {isActive && (
          <motion.span
            layoutId="primary-nav-active"
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-teal-500/10 ring-1 ring-teal-500/10 ring-inset dark:bg-teal-400/10"
            transition={{
              duration: reduceMotion ? 0 : 0.2,
              ease: [0.23, 1, 0.32, 1],
            }}
          />
        )}
        <span className="relative">
          {href === '/' ? (
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path
                d="m3 8 7-5.5L17 8v8.5H12v-5H8v5H3V8Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            children
          )}
        </span>
      </Link>
    </li>
  )
}

function DesktopNavigation(props) {
  const { setIsOpen } = useContact()

  return (
    <nav aria-label="Primary navigation" {...props}>
      <ul className="flex items-center gap-0.5 rounded-full bg-white/95 p-1.5 text-sm font-medium text-zinc-700 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-md dark:bg-zinc-800/95 dark:text-zinc-300 dark:ring-white/10">
        {primaryNavigation.map((item) => (
          <NavItem key={item.href} href={item.href}>
            {item.label}
          </NavItem>
        ))}
        <li>
          <button
            onClick={() => setIsOpen(true)}
            type="button"
            className="min-h-10 cursor-pointer rounded-full bg-zinc-800 px-4 py-2 font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-zinc-700 active:scale-[0.97] dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
          >
            Contact
          </button>
        </li>
      </ul>
    </nav>
  )
}

function ThemeToggle() {
  let { resolvedTheme, setTheme } = useTheme()
  let otherTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
  let [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <button
      type="button"
      aria-label={mounted ? `Switch to ${otherTheme} theme` : 'Toggle theme'}
      className="group rounded-full bg-white/90 px-3 py-2 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm transition dark:bg-zinc-800/90 dark:ring-white/10 dark:hover:ring-white/20"
      onClick={() => setTheme(otherTheme)}
    >
      <SunIcon className="h-6 w-6 fill-zinc-100 stroke-zinc-500 transition group-hover:fill-zinc-200 group-hover:stroke-zinc-700 dark:hidden [@media(prefers-color-scheme:dark)]:fill-teal-50 [@media(prefers-color-scheme:dark)]:stroke-teal-500 [@media(prefers-color-scheme:dark)]:group-hover:fill-teal-50 [@media(prefers-color-scheme:dark)]:group-hover:stroke-teal-600" />
      <MoonIcon className="hidden h-6 w-6 fill-zinc-700 stroke-zinc-500 transition not-[@media_(prefers-color-scheme:dark)]:fill-teal-400/10 not-[@media_(prefers-color-scheme:dark)]:stroke-teal-500 dark:block [@media(prefers-color-scheme:dark)]:group-hover:stroke-zinc-400" />
    </button>
  )
}

function clamp(number, a, b) {
  let min = Math.min(a, b)
  let max = Math.max(a, b)
  return Math.min(Math.max(number, min), max)
}

function AvatarContainer({ className, ...props }) {
  return (
    <div
      className={clsx(
        className,
        'h-11 w-11 flex-none rounded-full bg-white/90 p-0.5 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm dark:bg-zinc-800/90 dark:ring-white/10',
      )}
      {...props}
    />
  )
}

function Avatar({ large = false, className, ...props }) {
  return (
    <Link
      href="/"
      aria-label="Home"
      className={clsx(className, 'pointer-events-auto')}
      {...props}
    >
      <Image
        src={avatarImage}
        alt=""
        sizes={large ? '4.5rem' : '2.5rem'}
        className={clsx(
          'rounded-full bg-zinc-100 object-cover dark:bg-zinc-800',
          large ? 'h-18 w-18' : 'h-10 w-10',
        )}
        priority
      />
    </Link>
  )
}

export function Header() {
  let isHomePage = usePathname() === '/'

  let headerRef = useRef(null)
  let avatarRef = useRef(null)
  let isInitial = useRef(true)

  useEffect(() => {
    isInitial.current = true
    let downDelay = avatarRef.current?.offsetTop ?? 0
    let upDelay = 64
    let frame = 0

    function setProperty(property, value) {
      document.documentElement.style.setProperty(property, value)
    }

    function removeProperty(property) {
      document.documentElement.style.removeProperty(property)
    }

    function updateHeaderStyles() {
      if (!headerRef.current) {
        return
      }

      let { top, height } = headerRef.current.getBoundingClientRect()
      let scrollY = clamp(
        window.scrollY,
        0,
        document.body.scrollHeight - window.innerHeight,
      )

      if (isInitial.current) {
        setProperty('--header-position', 'sticky')
      }

      setProperty('--content-offset', `${downDelay}px`)

      if (isInitial.current || scrollY < downDelay) {
        setProperty('--header-height', `${downDelay + height}px`)
        setProperty('--header-mb', `${-downDelay}px`)
      } else if (top + height < -upDelay) {
        let offset = Math.max(height, scrollY - upDelay)
        setProperty('--header-height', `${offset}px`)
        setProperty('--header-mb', `${height - offset}px`)
      } else if (top === 0) {
        setProperty('--header-height', `${scrollY + height}px`)
        setProperty('--header-mb', `${-scrollY}px`)
      }

      if (top === 0 && scrollY > 0 && scrollY >= downDelay) {
        setProperty('--header-inner-position', 'fixed')
        removeProperty('--header-top')
        removeProperty('--avatar-top')
      } else {
        removeProperty('--header-inner-position')
        setProperty('--header-top', '0px')
        setProperty('--avatar-top', '0px')
      }
    }

    function updateAvatarStyles() {
      if (!isHomePage) {
        return
      }

      let fromScale = 1
      let toScale = 40 / 72
      let fromX = 0
      let toX = 2 / 16

      let scrollY = downDelay - window.scrollY

      let scale = (scrollY * (fromScale - toScale)) / downDelay + toScale
      scale = clamp(scale, fromScale, toScale)

      let x = (scrollY * (fromX - toX)) / downDelay + toX
      x = clamp(x, fromX, toX)

      setProperty(
        '--avatar-image-transform',
        `translate3d(${x}rem, 0, 0) scale(${scale})`,
      )

      let borderScale = 1 / (toScale / scale)
      let borderX = (-toX + x) * borderScale
      let borderTransform = `translate3d(${borderX}rem, 0, 0) scale(${borderScale})`

      setProperty('--avatar-border-transform', borderTransform)
      setProperty('--avatar-border-opacity', scale === toScale ? '1' : '0')

      let brandOpacity = clamp(
        (downDelay * 0.6 - window.scrollY) / (downDelay * 0.18),
        0,
        1,
      )
      setProperty('--header-brand-opacity', String(brandOpacity))
      setProperty(
        '--header-brand-visibility',
        brandOpacity === 0 ? 'hidden' : 'visible',
      )
    }

    function updateStyles() {
      updateHeaderStyles()
      updateAvatarStyles()
      isInitial.current = false
    }

    function scheduleUpdate() {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        updateStyles()
      })
    }

    function resize() {
      downDelay = avatarRef.current?.offsetTop ?? 0
      isInitial.current = true
      scheduleUpdate()
    }

    updateStyles()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', resize)
    }
  }, [isHomePage])

  return (
    <>
      <header
        className="pointer-events-none relative z-50 flex flex-none flex-col"
        style={{
          height: 'var(--header-height)',
          marginBottom: 'var(--header-mb)',
        }}
      >
        {isHomePage && (
          <>
            <div
              ref={avatarRef}
              className="order-last mt-[calc(--spacing(16)-(--spacing(3)))]"
            />
            <Container
              className="top-0 order-last -mb-2 pt-2 md:-mb-3.5 md:pt-3.5"
              style={{
                position: 'var(--header-position)',
              }}
            >
              <div
                className="top-(--avatar-top,--spacing(2)) w-full md:top-(--avatar-top,--spacing(3.5))"
                style={{
                  position: 'var(--header-inner-position)',
                }}
              >
                <div className="relative">
                  <AvatarContainer
                    className="absolute top-3.5 left-0 origin-left"
                    style={{
                      opacity: 'var(--avatar-border-opacity, 0)',
                      transform: 'var(--avatar-border-transform)',
                    }}
                  />
                  <Avatar
                    large
                    className="block h-18 w-18 origin-left"
                    style={{ transform: 'var(--avatar-image-transform)' }}
                  />
                </div>
              </div>
            </Container>
          </>
        )}
        <div
          ref={headerRef}
          className="top-0 z-10 h-16 pt-6"
          style={{
            position: 'var(--header-position)',
          }}
        >
          <Container
            className="top-(--header-top,--spacing(6)) w-full"
            style={{
              position: 'var(--header-inner-position)',
            }}
          >
            <div className="relative flex items-center gap-4">
              <div className="flex flex-1 items-center gap-3">
                {isHomePage && (
                  <div
                    aria-hidden="true"
                    className="hidden h-11 w-12 flex-none lg:block"
                  />
                )}
                {!isHomePage && (
                  <AvatarContainer>
                    <Avatar />
                  </AvatarContainer>
                )}
                <Link
                  href="/"
                  className={clsx(
                    'pointer-events-auto relative isolate text-sm font-semibold tracking-tight whitespace-nowrap text-zinc-800 transition-colors before:absolute before:-inset-x-3 before:-inset-y-2 before:-z-10 before:rounded-full before:bg-white/95 before:backdrop-blur-sm hover:text-teal-600 dark:text-zinc-100 dark:before:bg-zinc-800/95 dark:hover:text-teal-400',
                    isHomePage
                      ? '[visibility:var(--header-brand-visibility,visible)] [opacity:var(--header-brand-opacity,1)] before:opacity-(--avatar-border-opacity,0) md:hidden lg:visible lg:block lg:opacity-100'
                      : 'hidden before:opacity-100 lg:block',
                  )}
                >
                  Great Adams<span className="text-teal-500">.</span>
                </Link>
              </div>
              <div className="flex flex-1 justify-end md:justify-center">
                <MobileNavigation className="pointer-events-auto md:hidden" />
                <DesktopNavigation className="pointer-events-auto hidden md:block" />
              </div>
              <div className="flex justify-end md:flex-1">
                <div className="pointer-events-auto">
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </Container>
        </div>
      </header>
      {isHomePage && (
        <div
          className="flex-none"
          style={{ height: 'var(--content-offset)' }}
        />
      )}
    </>
  )
}
