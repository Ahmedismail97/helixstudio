'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { TEAM } from '@/constants'

gsap.registerPlugin(ScrollTrigger)

export default function Team() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.team-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="team" ref={sectionRef} className="bg-bg py-24 px-5 sm:px-10 lg:px-16 xl:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-yellow text-[10px] tracking-[0.3em] uppercase font-mono font-bold">
              The People
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">Our Team</h2>
          </div>
          <p className="text-muted text-sm max-w-xs text-right hidden sm:block font-light leading-relaxed">
            A small, dedicated studio. Every person you see works on your project.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {TEAM.map((member, i) => (
            <div key={member.name} className="team-card group cursor-pointer">
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-surface mb-4">
                <Image
                  src={`https://picsum.photos/seed/${member.seed}/600/800`}
                  alt={member.name}
                  fill
                  className="team-img object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {/* Yellow corner accent on hover */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow transition-all duration-500 group-hover:w-full" />
              </div>

              {/* Info */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-black text-sm sm:text-base tracking-tight">{member.name}</h3>
                  <p className="text-muted text-xs font-mono mt-0.5">{member.role}</p>
                </div>
                <span className="text-[10px] font-mono text-border tabular-nums mt-1">
                  0{i + 1}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Join CTA */}
        <div className="mt-20 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-muted text-sm font-light">
            We&apos;re always on the lookout for exceptional talent.
          </p>
          <a
            href="mailto:careers@helixstudio.co"
            className="text-sm font-bold tracking-wide text-yellow border-b border-yellow pb-0.5 hover:text-text hover:border-text transition-colors whitespace-nowrap"
          >
            See open roles →
          </a>
        </div>
      </div>
    </section>
  )
}
