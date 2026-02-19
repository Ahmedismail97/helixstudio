'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { STATS } from '@/constants'

gsap.registerPlugin(ScrollTrigger)

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      counterRefs.current.forEach((el, i) => {
        if (!el) return
        const target = STATS[i].value
        const counter = { val: 0 }

        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate() {
            el.textContent = String(Math.round(counter.val))
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        })
      })

      // Stagger the stat items
      gsap.fromTo(
        '.stat-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-surface py-24 px-5 sm:px-10 lg:px-16 xl:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-8 h-px bg-yellow" />
          <span className="text-yellow text-[10px] tracking-[0.3em] uppercase font-mono font-bold">
            By the Numbers
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="stat-item bg-surface px-8 py-12 flex flex-col justify-between"
            >
              <div className="text-[clamp(3rem,7vw,6rem)] font-black leading-none tabular-nums text-text">
                <span ref={(el) => { counterRefs.current[i] = el }}>0</span>
                <span className="text-yellow">{stat.suffix}</span>
              </div>
              <p className="mt-4 text-muted text-xs tracking-[0.2em] uppercase font-mono">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom copy */}
        <p className="mt-16 text-muted text-sm leading-relaxed max-w-lg font-light">
          Eight years of craft. From early-stage startups to global brands — we bring the same
          relentless attention to every brief.
        </p>
      </div>
    </section>
  )
}
