import { Check } from "lucide-react";

import gogoMascot from "@/assets/image-1.png";
import { Container } from "@/components/shared/Container";
import { MotionSwapButton } from "@/components/shared/MotionSwapButton";
import { pricingCards } from "@/data/content";
import { cn } from "@/lib/utils";

type PricingCardProps = (typeof pricingCards)[number];

function PricingCard({
  title,
  description,
  price,
  note,
  tone,
  features,
}: PricingCardProps) {
  const isDark = tone === "dark";

  return (
    <article
      className={cn(
        "flex h-[490.77px] w-full min-w-0 flex-col rounded-[20px] border-4 border-[#636363] p-5 sm:rounded-[12px] sm:p-6 lg:p-7",
        isDark ? "bg-neutral-09" : "bg-white",
      )}
    >
      <h3 className="text-lg font-medium tracking-tight text-brand lg:text-xl xl:text-2xl">
        {title}
      </h3>
      <p
        className={cn(
          "mt-2 text-sm leading-relaxed",
          isDark ? "text-white/75" : "text-neutral-07",
        )}
      >
        {description}
      </p>

      <div className="mt-5">
        <p
          className={cn(
            "font-heading text-2xl font-medium tracking-tight lg:text-3xl xl:text-4xl",
            isDark ? "text-white" : "text-neutral-09",
          )}
        >
          {price}
        </p>
        <p
          className={cn(
            "mt-1 text-sm",
            isDark ? "text-white/50" : "text-neutral-05",
          )}
        >
          {note}
        </p>
      </div>

      <div className="mt-5 w-full">
        {isDark ? (
          <MotionSwapButton
            href="#contact"
            variant="brand"
            className="w-full justify-between bg-brand text-neutral-09 hover:bg-brand-hover"
          >
            Boek nu
          </MotionSwapButton>
        ) : (
          <MotionSwapButton
            href="#contact"
            variant="dark"
            className="w-full justify-between"
          >
            Boek nu
          </MotionSwapButton>
        )}
      </div>

      <ul className="mt-auto space-y-2.5 pt-5">
        {features.map((feature) => (
          <li
            key={feature}
            className={cn(
              "flex items-start gap-2.5 text-sm",
              isDark ? "text-white/85" : "text-neutral-08",
            )}
          >
            <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
              <Check className="size-3" strokeWidth={3} />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

// export function Pricing() {
//   return (
//     <section
//       id="pricing"
//       className="bg-[#f4f4f4] px-3 py-3 sm:px-4 sm:py-4 md:px-5 md:py-5 lg:px-6 lg:py-6"
//     >
//       {/* GoGo — flush top-left, no padding/margin */}
//       <div className="relative z-20 -left-30 top-[278px]">
//         <img
//           src={gogoMascot}
//           alt=""
//           width={388}
//           height={583}
//           className="pointer-events-none hidden aspect-[388/583] h-auto w-[200px] select-none object-contain md:block lg:w-[300px] xl:w-[388px]"
//         />
//       </div>
//       <div className="relative overflow-hidden rounded-[28px] bg-brand sm:rounded-[32px] lg:rounded-[16px]">
//         <Container className="relative z-[1] py-12 sm:py-14 md:py-16 lg:py-20">
//           <div className="mx-auto flex max-w-[720px] flex-col items-center gap-4 text-center">
//             <p className="text-sm font-medium tracking-wide text-white uppercase">
//               • Onze prijzen
//             </p>
//             <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-neutral-09 text-balance md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]">
//               Een eerlijke prijs voor elke opdracht.
//             </h2>
//           </div>

//           {/* 4 cards one row on lg+; responsive below */}
//           <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-16 md:gap-5 xl:grid-cols-4">
//             {pricingCards.map((card) => (
//               <PricingCard key={card.title} {...card} />
//             ))}
//           </div>
//         </Container>
//       </div>
//       <div className="relative z-20 top-0 left-40">
//         <img
//           src={gogoMascot2}
//           alt=""
//           width={388}
//           height={583}
//           className="pointer-events-none hidden aspect-[388/583] h-auto w-[200px] select-none object-contain md:block lg:w-[300px] xl:w-[388px]"
//         />
//       </div>
//     </section>
//   );
// }

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-x-clip bg-[#f4f4f4] px-3 pt-3 pb-8 sm:px-4 sm:pt-4 sm:pb-10 md:px-5 md:pt-5 md:pb-12 lg:px-6 lg:pt-6 lg:pb-14"
    >
      {/* GoGo — top-left overlay, hangs ABOVE the brand box */}
      <img
        src={gogoMascot}
        alt=""
        width={388}
        height={583}
        className="pointer-events-none absolute -top-[280px]  left-0 z-20 hidden aspect-[388/583] h-auto w-[200px] -translate-x-1/4 select-none object-contain md:block lg:w-[300px] xl:w-[388px]"
      />

      <div className="relative overflow-hidden rounded-[28px] bg-brand sm:rounded-[32px] lg:rounded-[16px]">
        <div className="relative z-[1] py-12 sm:py-14 md:py-16 lg:py-20">
          <Container>
            <div className="mx-auto flex max-w-[720px] flex-col items-center gap-4 text-center">
              <p className="text-sm font-medium tracking-wide text-white uppercase">
                • Onze prijzen
              </p>
              <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-neutral-09 text-balance md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]">
                Een eerlijke prijs voor elke opdracht.
              </h2>
            </div>
          </Container>

          <div className="mt-12 grid w-full grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-5 md:mt-16 md:gap-5 md:px-6 xl:grid-cols-4 xl:px-8">
            {pricingCards.map((card) => (
              <PricingCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
