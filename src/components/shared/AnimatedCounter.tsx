import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

type AnimatedCounterProps = {
  to: number
  duration?: number
  className?: string
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

function DigitSlot({
  digit,
  direction,
  slotKey,
}: {
  digit: string
  direction: "up" | "down"
  slotKey: string
}) {
  const enterY = direction === "up" ? "110%" : "-110%"
  const exitY = direction === "up" ? "-110%" : "110%"

  return (
    <span className="relative inline-flex h-[1.1em] min-w-[0.55em] items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${slotKey}-${digit}`}
          initial={{ y: enterY }}
          animate={{ y: "0%" }}
          exit={{ y: exitY }}
          transition={{ duration: 0.38, ease }}
          className="absolute inset-0 inline-flex items-center justify-center"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
      <span className="invisible">{digit}</span>
    </span>
  )
}

export function AnimatedCounter({
  to,
  duration = 1800,
  className,
}: AnimatedCounterProps) {
  const [value, setValue] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setValue(Math.round(easeOutCubic(progress) * to))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [started, to, duration])

  const chars = String(value).split("")

  return (
    <span ref={ref} className={cn("inline-flex tabular-nums", className)}>
      {chars.map((digit, index) => {
        const fromRight = chars.length - 1 - index
        // 1st digit (units): up · 2nd (tens): down · 3rd (hundreds): up
        const direction = fromRight % 2 === 0 ? "up" : "down"

        return (
          <DigitSlot
            key={`pos-${fromRight}`}
            slotKey={`pos-${fromRight}`}
            digit={digit}
            direction={direction}
          />
        )
      })}
    </span>
  )
}
