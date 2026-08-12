import carImg from "@/assets/car.png"
import { Container } from "@/components/shared/Container"
import { Reveal } from "@/components/shared/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data/content"
import { cn } from "@/lib/utils"

export function FAQ() {
  return (
    <section id="faq" className="bg-[#f4f4f4] py-16 sm:py-20 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-12 xl:gap-16">
          {/* Left — independent, fixed image size */}
          <Reveal direction="left">
            <div className="flex flex-col gap-8 lg:gap-10">
              <div>
                <p className="text-sm font-medium tracking-wide text-brand uppercase">
                  • FAQ
                </p>
                <h2 className="mt-3 text-[32px] leading-[1.15] font-medium tracking-[-0.8px] md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]">
                  <span className="text-brand">Nog vragen?</span>
                  <br />
                  <span className="whitespace-nowrap text-neutral-09">
                    Wij helpen u graag verder.
                  </span>
                </h2>
              </div>

              <div className="overflow-hidden rounded-[16px] sm:rounded-[20px]">
                <img
                  src={carImg}
                  alt="CleanGo bestelwagen"
                  width={479.81}
                  height={307.08}
                  className="h-[307.08px] w-full max-w-[479.81px] object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Right — accordion */}
          <Reveal delay={0.1} className="w-full">
            <Accordion className="flex w-full flex-col gap-3 sm:gap-4">
              {faqs.map((item, index) => (
                <AccordionItem
                  key={item.q}
                  value={`item-${index}`}
                  className="overflow-hidden rounded-[14px] border-0 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] not-last:border-b-0"
                >
                  <AccordionTrigger
                    className={cn(
                      "cursor-pointer items-center px-5 py-5 hover:no-underline sm:px-6 sm:py-6",
                      "text-base font-medium text-neutral-09 md:text-lg",
                      "**:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-neutral-09",
                    )}
                  >
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pb-5 text-[15px] leading-relaxed text-neutral-06 sm:px-6 sm:pb-6">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
