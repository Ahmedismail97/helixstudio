'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SERVICES } from '@/constants'

gsap.registerPlugin(ScrollTrigger)

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current
      const list = listRef.current
      if (!section || !list) return

      const items = list.querySelectorAll<HTMLElement>('.service-item')

      // Pin the section while scrolling through services
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${window.innerHeight * (SERVICES.length - 1)}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.round(self.progress * (SERVICES.length - 1))
          setActiveIndex(idx)
        },
      })

      // Animate each service number on scroll
      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0.2 },
          {
            opacity: 1,
            scrollTrigger: {
              trigger: section,
              start: () =>
                `top+=${(i / SERVICES.length) * window.innerHeight * (SERVICES.length - 1)} top`,
              end: () =>
                `top+=${((i + 1) / SERVICES.length) * window.innerHeight * (SERVICES.length - 1)} top`,
              scrub: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const active = SERVICES[activeIndex]

  return (
    <div ref={sectionRef} id="services" className="h-screen bg-bg overflow-hidden">
      <div className="h-full flex flex-col px-5 sm:px-10 lg:px-16 xl:px-24 py-16">
        <div className="max-w-7xl mx-auto w-full flex flex-col flex-1 min-h-0">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-yellow text-[10px] tracking-[0.3em] uppercase font-mono font-bold">
              What We Do
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">Services</h2>
          </div>
          <span className="text-muted text-xs font-mono hidden sm:block">
            {String(activeIndex + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
          </span>
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col lg:flex-row gap-12 lg:gap-20 min-h-0">
          {/* Left: service list */}
          <div ref={listRef} className="flex flex-col justify-center gap-3 lg:w-1/2">
            {SERVICES.map((service, i) => (
              <div
                key={service.number}
                className={`service-item flex items-baseline gap-4 border-b border-border pb-3 transition-all duration-300 ${
                  i === activeIndex ? 'opacity-100' : 'opacity-25'
                }`}
              >
                <span className="text-[10px] font-mono text-muted tabular-nums">
                  {service.number}
                </span>
                <span
                  className={`font-black tracking-tight transition-all duration-300 ${
                    i === activeIndex
                      ? 'text-[clamp(1.5rem,4vw,3rem)] text-text'
                      : 'text-xl text-muted'
                  }`}
                >
                  {service.title}
                </span>
              </div>
            ))}
          </div>

          {/* Right: active service detail */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div
              key={activeIndex}
              style={{ animation: 'fadeServiceIn 0.4s ease forwards' }}
            >
              <p className="text-muted text-base sm:text-lg leading-relaxed mb-8 font-light max-w-md">
                {active.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] tracking-[0.2em] uppercase font-mono border border-border px-3 py-1.5 text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-10">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-yellow border-b border-yellow pb-0.5 hover:text-text hover:border-text transition-colors"
                >
                  Start a project
                  <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>

    </div>
  )
}
