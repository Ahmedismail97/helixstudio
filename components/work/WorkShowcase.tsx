'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { WORK_PROJECTS } from '@/constants'

gsap.registerPlugin(ScrollTrigger)

export default function WorkShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current
      const section = sectionRef.current
      if (!track || !section) return

      // Horizontal scroll: pin section, slide track left
      const totalWidth = track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={sectionRef} className="overflow-hidden bg-bg">
      {/* Section header — visible above the pinned viewport */}
      <div className="flex items-end justify-between px-5 sm:px-10 lg:px-16 xl:px-24 pt-20 pb-8">
        <div>
          <span className="text-yellow text-[10px] tracking-[0.3em] uppercase font-mono font-bold">
            Selected Work
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
            Our Projects
          </h2>
        </div>
        <span className="text-muted text-xs font-mono hidden sm:block">
          Scroll horizontally →
        </span>
      </div>

      {/* Horizontal track */}
      <div ref={trackRef} className="work-track">
        {WORK_PROJECTS.map((project) => (
          <div
            key={project.id}
            className="relative w-screen h-[80vh] flex-shrink-0 flex items-end p-10 sm:p-16 group overflow-hidden"
          >
            {/* Background */}
            <div
              className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
              style={{ background: project.gradient }}
            />

            {/* Noise-style overlay */}
            <div className="absolute inset-0 bg-bg/20" />

            {/* Large project number */}
            <div
              className="absolute top-10 right-10 font-black text-[120px] sm:text-[180px] leading-none tabular-nums pointer-events-none select-none"
              style={{ color: project.accentColor, opacity: 0.12 }}
            >
              {project.id}
            </div>

            {/* Content */}
            <div className="relative z-10 flex items-end justify-between w-full">
              <div>
                <p
                  className="text-[10px] tracking-[0.25em] uppercase font-mono mb-3"
                  style={{ color: project.accentColor }}
                >
                  {project.category} · {project.year}
                </p>
                <h3 className="text-3xl sm:text-5xl font-black tracking-tight text-text">
                  {project.name}
                </h3>
              </div>

              <a
                href="#"
                className="flex items-center justify-center w-12 h-12 border border-text/20 text-text hover:bg-yellow hover:text-bg hover:border-yellow transition-all duration-200"
                aria-label={`View ${project.name}`}
              >
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
