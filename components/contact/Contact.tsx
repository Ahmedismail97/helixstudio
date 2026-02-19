'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import SplitText from 'gsap/SplitText'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Send } from 'lucide-react'

gsap.registerPlugin(SplitText, ScrollTrigger)

const BUDGETS = ['Under $10k', '$10k – $30k', '$30k – $80k', '$80k+']

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const [budget, setBudget] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        const split = new SplitText(headlineRef.current, { type: 'words' })
        gsap.fromTo(
          split.words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        )
      }

      gsap.fromTo(
        '.contact-field',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="bg-bg py-24 px-5 sm:px-10 lg:px-16 xl:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div>
            <span className="text-yellow text-[10px] tracking-[0.3em] uppercase font-mono font-bold">
              Get In Touch
            </span>
            <h2
              ref={headlineRef}
              className="mt-4 text-[clamp(3rem,8vw,7rem)] font-black leading-[0.9] tracking-tighter"
            >
              Let&apos;s Build Something Great
            </h2>
            <p className="mt-8 text-muted text-base leading-relaxed font-light max-w-sm">
              We&apos;d love to hear about your project. Drop us a note and we&apos;ll get back to
              you within one business day.
            </p>

            {/* Contact details */}
            <div className="mt-12 flex flex-col gap-4">
              {[
                { label: 'Email', value: 'hello@helixstudio.co' },
                { label: 'Phone', value: '+44 20 7946 0123' },
                { label: 'Address', value: 'Shoreditch, London E1' },
              ].map((item) => (
                <div key={item.label} className="flex items-baseline gap-4 border-b border-border pb-4">
                  <span className="text-[10px] font-mono text-muted w-14 uppercase tracking-widest shrink-0">
                    {item.label}
                  </span>
                  <span className="text-sm text-text">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Social row */}
            <div className="mt-8 flex gap-6">
              {['Twitter/X', 'Instagram', 'LinkedIn', 'Behance'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs text-muted hover:text-yellow transition-colors font-mono"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div>
            {submitted ? (
              <div className="flex flex-col gap-4 py-12">
                <div className="w-12 h-12 border border-yellow flex items-center justify-center">
                  <span className="text-yellow text-xl">✓</span>
                </div>
                <h3 className="text-2xl font-black tracking-tight">Message received.</h3>
                <p className="text-muted font-light leading-relaxed max-w-xs">
                  Thanks for reaching out. We&apos;ll review your brief and get back to you within
                  24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {/* Name + Email */}
                <div className="contact-field grid sm:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] tracking-[0.2em] uppercase font-mono text-muted">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="contact-input w-full py-3 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] tracking-[0.2em] uppercase font-mono text-muted">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="contact-input w-full py-3 text-sm"
                    />
                  </div>
                </div>

                {/* Company */}
                <div className="contact-field flex flex-col gap-2">
                  <label className="text-[10px] tracking-[0.2em] uppercase font-mono text-muted">
                    Company
                  </label>
                  <input
                    type="text"
                    placeholder="Your company (optional)"
                    className="contact-input w-full py-3 text-sm"
                  />
                </div>

                {/* Budget */}
                <div className="contact-field flex flex-col gap-3">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-muted">
                    Estimated Budget
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BUDGETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`text-[10px] tracking-[0.15em] uppercase font-mono px-4 py-2 border transition-all duration-200 ${
                          budget === b
                            ? 'border-yellow text-yellow bg-yellow/10'
                            : 'border-border text-muted hover:border-text hover:text-text'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="contact-field flex flex-col gap-2">
                  <label className="text-[10px] tracking-[0.2em] uppercase font-mono text-muted">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your project, goals, and timeline..."
                    className="contact-input w-full py-3 text-sm resize-none"
                  />
                </div>

                {/* Submit */}
                <div className="contact-field">
                  <button
                    type="submit"
                    className="group flex items-center gap-3 bg-yellow text-bg font-bold text-sm tracking-wide px-8 py-4 hover:bg-text transition-colors"
                  >
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
