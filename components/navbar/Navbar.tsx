'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { X } from 'lucide-react'
import { NAV_LINKS } from '@/constants'
import { useTextScramble } from '@/hooks/useTextScramble'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const { scramble } = useTextScramble()

  useEffect(() => {
    const ctx = gsap.context(() => {
      tlRef.current = gsap.timeline({ paused: true })

      tlRef.current
        .to(overlayRef.current, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.6,
          ease: 'power4.inOut',
        })
        .fromTo(
          linkRefs.current.filter(Boolean),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        )
    })

    return () => ctx.revert()
  }, [])

  const openMenu = () => {
    setMenuOpen(true)
    tlRef.current?.play()
  }

  const closeMenu = () => {
    tlRef.current?.reverse().then(() => setMenuOpen(false))
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 sm:px-10 lg:px-16 xl:px-24 h-16 mix-blend-difference">
        <a href="#" className="text-sm font-black tracking-[0.2em] uppercase text-text">
          Helix<span className="text-yellow">Studio</span>
        </a>
        <button
          onClick={openMenu}
          className="text-xs tracking-[0.25em] uppercase font-semibold text-text hover:text-yellow transition-colors"
        >
          Menu
        </button>
      </nav>

      {/* Full-screen overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-50 bg-yellow flex flex-col justify-between px-5 sm:px-10 lg:px-16 xl:px-24 py-10"
        style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        aria-hidden={!menuOpen}
      >
        {/* Header row */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-black tracking-[0.2em] uppercase text-bg">HelixStudio</span>
          <button
            onClick={closeMenu}
            className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase font-semibold text-bg hover:opacity-70 transition-opacity"
          >
            <X className="w-4 h-4" />
            Close
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-2">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              ref={(el) => { linkRefs.current[i] = el }}
              href={link.href}
              onClick={closeMenu}
              className="group flex items-baseline gap-4 text-bg overflow-hidden"
              onMouseEnter={(e) => {
                const span = e.currentTarget.querySelector('span.label') as HTMLElement
                if (span) scramble(span, link.label.toUpperCase())
              }}
            >
              <span className="text-[11px] font-mono opacity-50 tabular-nums">0{i + 1}</span>
              <span className="label text-[clamp(2.5rem,7vw,6rem)] font-black leading-none tracking-tighter">
                {link.label.toUpperCase()}
              </span>
            </a>
          ))}
        </nav>

        {/* Footer row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-bg/60 text-xs font-mono">hello@helixstudio.co</p>
          <div className="flex gap-6">
            {['Twitter/X', 'Instagram', 'LinkedIn', 'GitHub'].map((s) => (
              <a key={s} href="#" className="text-xs text-bg/60 hover:text-bg transition-colors font-mono">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
