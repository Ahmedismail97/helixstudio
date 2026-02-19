'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const FOOTER_LINKS = [
  {
    heading: 'Work',
    links: [
      { label: 'Case Studies', href: '#work' },
      { label: 'Brand Identity', href: '#services' },
      { label: 'Web Design', href: '#services' },
      { label: 'Motion', href: '#services' },
    ],
  },
  {
    heading: 'Studio',
    links: [
      { label: 'About', href: '#' },
      { label: 'Team', href: '#team' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Twitter/X', href: '#' },
      { label: 'Instagram', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Behance', href: '#' },
    ],
  },
]

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clip-path slide-up reveal
      gsap.fromTo(
        footerRef.current,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-yellow text-bg px-5 sm:px-10 lg:px-16 xl:px-24 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 pb-16 border-b border-bg/20">
          {/* Brand + tagline */}
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase font-mono font-bold opacity-60 mb-3">
              Est. 2016
            </p>
            <h2 className="text-[clamp(3rem,10vw,9rem)] font-black leading-none tracking-tighter">
              Helix
              <br />
              Studio
            </h2>
          </div>

          {/* Start a project */}
          <div className="flex flex-col gap-4 lg:items-end">
            <p className="text-bg/70 text-sm font-light leading-relaxed max-w-xs lg:text-right">
              Ready to make something remarkable?
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-bg text-yellow font-bold text-sm tracking-wide px-7 py-3.5 hover:bg-bg/90 transition-colors"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Links grid */}
        <div className="py-12 grid grid-cols-2 sm:grid-cols-3 gap-8">
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[10px] tracking-[0.3em] uppercase font-mono font-bold opacity-50 mb-4">
                {col.heading}
              </h3>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-bg/80 hover:text-bg transition-colors font-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-bg/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[10px] font-mono opacity-50">
            © {new Date().getFullYear()} HelixStudio Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((s) => (
              <a key={s} href="#" className="text-[10px] font-mono opacity-50 hover:opacity-100 transition-opacity">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
