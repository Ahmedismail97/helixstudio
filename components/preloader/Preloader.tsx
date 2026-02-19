'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface PreloaderProps {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const counterRef = useRef<HTMLSpanElement>(null)
  const loaderRef = useRef<HTMLDivElement>(null)
  const wipeRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // Animate counter 0 → 100
      const counter = { val: 0 }
      tl.to(counter, {
        val: 100,
        duration: 2,
        ease: 'power2.inOut',
        onUpdate() {
          const v = Math.round(counter.val)
          setDisplay(v)
        },
      })

      // Loading bar grows left to right
      tl.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 2, ease: 'power2.inOut', transformOrigin: 'left' },
        0
      )

      // Brief pause at 100, then yellow wipe across
      tl.to(wipeRef.current, {
        scaleX: 1,
        duration: 0.6,
        ease: 'power4.inOut',
        transformOrigin: 'left',
      })

      // Wipe exits to the right
      tl.to(wipeRef.current, {
        scaleX: 0,
        duration: 0.5,
        ease: 'power4.inOut',
        transformOrigin: 'right',
      })

      // Fade out the whole loader
      tl.to(loaderRef.current, {
        opacity: 0,
        duration: 0.3,
        onComplete,
      })
    })

    return () => ctx.revert()
  }, [onComplete])

  return (
    <>
      {/* Yellow wipe overlay */}
      <div
        ref={wipeRef}
        className="fixed inset-0 z-[9999] bg-yellow"
        style={{ transform: 'scaleX(0)', transformOrigin: 'left' }}
      />

      {/* Loader */}
      <div
        ref={loaderRef}
        className="fixed inset-0 z-[9998] bg-bg flex flex-col items-center justify-center px-8"
      >
        {/* Studio name */}
        <p className="text-muted text-xs tracking-[0.3em] uppercase mb-12 font-mono">
          HelixStudio
        </p>

        {/* Big counter */}
        <div className="text-[clamp(5rem,18vw,14rem)] font-black leading-none text-text tabular-nums">
          <span ref={counterRef}>{display}</span>
          <span className="text-yellow">%</span>
        </div>

        {/* Progress bar */}
        <div className="mt-12 w-full max-w-sm h-px bg-border overflow-hidden">
          <div
            ref={lineRef}
            className="h-full bg-yellow"
            style={{ transformOrigin: 'left', transform: 'scaleX(0)' }}
          />
        </div>

        <p className="mt-4 text-muted text-xs tracking-widest font-mono">
          Loading experience
        </p>
      </div>
    </>
  )
}
