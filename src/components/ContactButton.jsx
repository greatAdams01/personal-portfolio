'use client'

import { Button } from '@/components/Button'
import { Magnetic } from '@/components/motion/Magnetic'
import { useContact } from '@/contexts/ContactContext'

export function ContactButton({ children = 'Start a conversation' }) {
  const { setIsOpen } = useContact()

  return (
    <Magnetic className="inline-flex" strength={0.2} max={8}>
      <Button type="button" onClick={() => setIsOpen(true)}>
        {children}
      </Button>
    </Magnetic>
  )
}
