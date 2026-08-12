import { Reveal, RevealItem, RevealStagger } from "@/components/shared/Reveal"
import { cn } from "@/lib/utils"

type SectionHeaderProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  tone?: "light" | "dark"
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeaderProps) {
  return (
    <RevealStagger
      className={cn(
        "flex max-w-[700px] flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
      stagger={0.1}
    >
      {eyebrow ? (
        <RevealItem>
          <p
            className={cn(
              "text-sm font-medium tracking-wide",
              tone === "dark" ? "text-brand" : "text-brand",
            )}
          >
            {eyebrow}
          </p>
        </RevealItem>
      ) : null}
      <RevealItem>
        <h2
          className={cn(
            "text-[32px] leading-[1.2] font-medium tracking-[-0.8px] text-balance md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]",
            tone === "dark" ? "text-white" : "text-neutral-09",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </RevealItem>
      {description ? (
        <RevealItem>
          <p
            className={cn(
              "text-base leading-[1.6] text-pretty md:text-lg md:leading-[1.5]",
              tone === "dark" ? "text-neutral-03" : "text-neutral-06",
              descriptionClassName,
            )}
          >
            {description}
          </p>
        </RevealItem>
      ) : null}
    </RevealStagger>
  )
}

export { Reveal, RevealItem, RevealStagger }
