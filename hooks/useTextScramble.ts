'use client'

import { useCallback, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&'

export function useTextScramble() {
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const scramble = useCallback((el: HTMLElement, finalText: string) => {
    if (frameRef.current) clearTimeout(frameRef.current)

    const totalFrames = 16
    let frame = 0

    const tick = () => {
      const ratio = frame / totalFrames
      let output = ''

      for (let i = 0; i < finalText.length; i++) {
        if (i < Math.floor(ratio * finalText.length)) {
          output += finalText[i]
        } else if (finalText[i] === ' ') {
          output += ' '
        } else {
          output += CHARS[Math.floor(Math.random() * CHARS.length)]
        }
      }

      el.textContent = output

      if (frame < totalFrames) {
        frame++
        frameRef.current = setTimeout(tick, 40)
      } else {
        el.textContent = finalText
      }
    }

    tick()
  }, [])

  const cancel = useCallback(() => {
    if (frameRef.current) clearTimeout(frameRef.current)
  }, [])

  return { scramble, cancel }
}
