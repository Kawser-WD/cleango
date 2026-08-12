import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import type { ComponentPropsWithoutRef, ReactNode } from "react"

import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const
const duration = 0.5

const variantStyles = {
  dark: "bg-neutral-09 text-white hover:bg-black",
  brand: "bg-brand text-white hover:bg-brand-hover",
  outline:
    "border border-neutral-02 bg-white text-neutral-09 hover:border-brand hover:text-brand",
} as const

type MotionSwapButtonProps = {
  children: ReactNode
  icon?: ReactNode
  variant?: keyof typeof variantStyles
  className?: string
  href?: string
  onClick?: ComponentPropsWithoutRef<"a">["onClick"]
  type?: ComponentPropsWithoutRef<"button">["type"]
}

function DefaultArrowIcon() {
  return <ArrowRight className="size-4" strokeWidth={2.25} />
}

export function MotionSwapButton({
  children,
  icon,
  variant = "dark",
  className,
  href,
  onClick,
  type = "button",
}: MotionSwapButtonProps) {
  const resolvedIcon = icon ?? <DefaultArrowIcon />

  const content = (
    <>
      <span className="relative inline-flex h-[1.5em] items-center overflow-hidden px-0.5">
        <motion.span
          className="inline-block whitespace-nowrap leading-[1.5]"
          initial={false}
          variants={{
            rest: { y: "0%" },
            hover: { y: "-110%" },
          }}
          transition={{ duration, ease }}
        >
          {children}
        </motion.span>
        <motion.span
          aria-hidden
          className="absolute inset-0 inline-flex items-center whitespace-nowrap leading-[1.5]"
          initial={false}
          variants={{
            rest: { y: "110%" },
            hover: { y: "0%" },
          }}
          transition={{ duration, ease }}
        >
          {children}
        </motion.span>
      </span>

      <span
        className={cn(
          "relative inline-flex size-8 shrink-0 items-center justify-center rounded-full md:size-9",
          variant === "brand"
            ? "bg-neutral-09 text-white"
            : "bg-brand text-neutral-09"
        )}
      >
        {/* Clip mask — inset so exiting arrow never peeks at the circle edge */}
        <span className="absolute inset-[3px] overflow-hidden rounded-full">
          <motion.span
            className="absolute inset-0 inline-flex items-center justify-center"
            initial={false}
            variants={{
              rest: { x: 0 },
              hover: { x: "100%" },
            }}
            transition={{ duration, ease }}
          >
            {resolvedIcon}
          </motion.span>
          <motion.span
            aria-hidden
            className="absolute inset-0 inline-flex items-center justify-center"
            initial={false}
            variants={{
              rest: { x: "-100%" },
              hover: { x: 0 },
            }}
            transition={{ duration, ease }}
          >
            {resolvedIcon}
          </motion.span>
        </span>
      </span>
    </>
  )

  const classes = cn(
    "group inline-flex h-12 items-center gap-3 rounded-full px-5 text-[15px] font-medium transition-colors duration-300 ease-in-out select-none",
    variantStyles[variant],
    className
  )

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        className={classes}
        initial="rest"
        whileHover="hover"
        animate="rest"
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick as ComponentPropsWithoutRef<"button">["onClick"]}
      className={classes}
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      {content}
    </motion.button>
  )
}
