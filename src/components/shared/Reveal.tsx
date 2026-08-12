import { motion, type HTMLMotionProps } from "framer-motion"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Cleanora / Webflow-like easing */
export const revealEase = [0.25, 0.1, 0.25, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: { opacity: 1, x: 0 },
}

const fadeRight = {
  hidden: { opacity: 0, x: 36 },
  visible: { opacity: 1, x: 0 },
}

const fadeScale = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 },
}

const variantsMap = {
  up: fadeUp,
  left: fadeLeft,
  right: fadeRight,
  scale: fadeScale,
} as const

type RevealDirection = keyof typeof variantsMap

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: RevealDirection
  once?: boolean
  amount?: number
} & Omit<HTMLMotionProps<"div">, "children" | "initial" | "animate" | "variants">

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.7,
  direction = "up",
  once = true,
  amount = 0.2,
  ...props
}: RevealProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={variantsMap[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: revealEase }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

type RevealStaggerProps = {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  once?: boolean
  amount?: number
}

export function RevealStagger({
  children,
  className,
  stagger = 0.12,
  delay = 0,
  once = true,
  amount = 0.15,
}: RevealStaggerProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

type RevealItemProps = {
  children: ReactNode
  className?: string
  direction?: RevealDirection
  duration?: number
}

export function RevealItem({
  children,
  className,
  direction = "up",
  duration = 0.65,
}: RevealItemProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={variantsMap[direction]}
      transition={{ duration, ease: revealEase }}
    >
      {children}
    </motion.div>
  )
}
