'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import SplitText from 'gsap/SplitText'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { ArrowDownRight } from 'lucide-react'
import { useTextScramble } from '@/hooks/useTextScramble'

gsap.registerPlugin(SplitText, ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLSpanElement>(null)
  const orb1Ref = useRef<HTMLDivElement>(null)
  const orb2Ref = useRef<HTMLDivElement>(null)
  const { scramble } = useTextScramble()

  useEffect(() => {
    const ctx = gsap.context(() => {
      // SplitText headline word-by-word reveal
      if (headlineRef.current) {
        const split = new SplitText(headlineRef.current, { type: 'words,chars' })
        gsap.fromTo(
          split.words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.9,
            ease: 'power3.out',
            delay: 0.2,
          }
        )
      }

      // Sub + CTA fade up
      gsap.fromTo(
        [subRef.current, ctaRef.current],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power2.out', delay: 0.8 }
      )

      // Cursor parallax on orbs
      const section = sectionRef.current
      if (!section) return
      const onMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e
        const cx = clientX / window.innerWidth - 0.5
        const cy = clientY / window.innerHeight - 0.5

        gsap.to(orb1Ref.current, {
          x: cx * 60,
          y: cy * 60,
          duration: 1.2,
          ease: 'power2.out',
        })
        gsap.to(orb2Ref.current, {
          x: cx * -80,
          y: cy * -50,
          duration: 1.5,
          ease: 'power2.out',
        })
      }
      section.addEventListener('mousemove', onMouseMove)
      return () => section.removeEventListener('mousemove', onMouseMove)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-end bg-bg overflow-hidden pb-16 sm:pb-24 px-5 sm:px-10 lg:px-16 xl:px-24"
    >
      {/* Background orbs */}
      <div
        ref={orb1Ref}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,255,71,0.06) 0%, transparent 70%)' }}
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,255,71,0.04) 0%, transparent 70%)' }}
      />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#f5f5f0 1px, transparent 1px), linear-gradient(90deg, #f5f5f0 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Top meta row */}
      <div className="absolute top-20 left-5 sm:left-10 lg:left-16 xl:left-24 flex items-center gap-6">
        <span className="text-muted text-[10px] tracking-[0.25em] uppercase font-mono">
          Est. 2016
        </span>
        <div className="w-12 h-px bg-border" />
        <span className="text-muted text-[10px] tracking-[0.25em] uppercase font-mono">
          London · NYC · Berlin
        </span>
      </div>

      <div className="relative z-10 max-w-7xl w-full">
        {/* Tagline scramble */}
        <div className="mb-6">
          <span
            ref={taglineRef}
            className="scramble-wrap text-[10px] tracking-[0.3em] uppercase text-yellow font-mono font-bold"
            onMouseEnter={() => {
              if (taglineRef.current) scramble(taglineRef.current, '— CREATIVE AGENCY —')
            }}
          >
            — CREATIVE AGENCY —
          </span>
        </div>

        {/* Main headline */}
        <h1
          ref={headlineRef}
          className="text-[clamp(2.8rem,8vw,8rem)] font-black leading-[0.92] tracking-tighter text-text mb-8 max-w-5xl"
        >
          We Build Digital Experiences
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <p
            ref={subRef}
            className="text-muted text-base sm:text-lg leading-relaxed max-w-md font-light"
          >
            Strategy, design, and development for brands that want to make a mark.
            We work with founders and teams who refuse to be forgettable.
          </p>

          <div ref={ctaRef} className="flex items-center gap-4">
            <a
              href="#work"
              className="group flex items-center gap-3 bg-yellow text-bg font-bold text-sm tracking-wide px-7 py-3.5 hover:bg-text transition-colors"
            >
              View Our Work
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-8">
            {['Brand', 'Web', 'Motion', 'Strategy'].map((s) => (
              <span key={s} className="text-muted text-xs tracking-[0.2em] uppercase font-mono">
                {s}
              </span>
            ))}
          </div>
          <span className="text-muted text-xs font-mono">Scroll to explore ↓</span>
        </div>
      </div>

      {/* SVG decorative line that draws on scroll */}
      <svg
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block"
        width="2"
        height="300"
        viewBox="0 0 2 300"
      >
        <line
          x1="1" y1="0" x2="1" y2="300"
          stroke="#e8ff47"
          strokeWidth="1"
          strokeOpacity="0.3"
          className="draw-path"
          id="hero-line"
        />
      </svg>
    </section>
  )
}
