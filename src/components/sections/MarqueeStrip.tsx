import starIcon from "@/assets/star.png"
import { Reveal } from "@/components/shared/Reveal"
import { marqueeItems } from "@/data/content"

export function MarqueeStrip() {
  const loop = [...marqueeItems, ...marqueeItems]

  return (
    <section
      aria-label="Diensten marquee"
      className="overflow-hidden bg-brand py-7 sm:py-8 md:py-10"
    >
      <Reveal duration={0.45} amount={0.4}>
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap px-4 sm:gap-12 md:gap-14 [animation-duration:22s]">
          {loop.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="inline-flex items-center gap-10 sm:gap-12 md:gap-14"
            >
              <span className="font-heading text-lg font-semibold tracking-[0.04em] text-white uppercase sm:text-xl md:text-2xl lg:text-[28px]">
                {item}
              </span>
              <img
                src={starIcon}
                alt=""
                aria-hidden
                className="size-5 shrink-0 object-contain sm:size-6 md:size-7"
              />
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
