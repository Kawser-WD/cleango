import { Plus } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { Reveal, RevealItem, RevealStagger } from "@/components/shared/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { services } from "@/data/content";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section
      id="services"
      className="bg-[#f4f4f4] px-3 py-3 sm:px-4 sm:py-4 md:px-5 md:py-5 lg:px-6 lg:py-6"
    >
      <div className="overflow-hidden rounded-[24px] bg-black sm:rounded-[32px] lg:rounded-[14px]">
        <Container className="py-12 sm:py-14 md:py-16 lg:py-20">
          <RevealStagger className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-12">
            <RevealItem>
              <div className="flex flex-col gap-4">
                <p className="text-sm font-medium tracking-wide text-brand uppercase">
                  • Onze diensten
                </p>
                <h2 className="max-w-[640px] text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-white text-balance md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]">
                  Wij maken elke ruimte weer{" "}
                  <span className="text-brand">instapklaar.</span>
                </h2>
              </div>
            </RevealItem>
            <RevealItem className="lg:justify-self-end lg:pb-1">
              <p className="max-w-[420px] text-base leading-[1.6] text-white/75 md:text-[17px] md:leading-[1.55]">
                Of het nu gaat om een woning, appartement of bedrijfspand, ons
                ervaren team verzorgt elke leeghaling snel, zorgvuldig en met oog
                voor elk detail.
              </p>
            </RevealItem>
          </RevealStagger>

          <Reveal className="mt-12 w-full md:mt-16">
            <Accordion
              defaultValue={["service-01"]}
              className="w-full border-t border-white/15"
            >
              {services.map((service) => (
                <AccordionItem
                  key={service.id}
                  value={`service-${service.id}`}
                  className="border-white/15"
                >
                  <AccordionTrigger
                    className={cn(
                      "group/service cursor-pointer py-6 hover:no-underline md:py-7",
                      "**:data-[slot=accordion-trigger-icon]:hidden",
                    )}
                  >
                    <div className="relative flex w-full cursor-pointer items-center justify-center">
                      {/* Number — left, vertically centered with title */}
                      <span className="absolute left-0 text-base font-medium text-brand md:text-lg">
                        ({service.id})
                      </span>

                      {/* Title — centered column, text starts at column start */}
                      <h3 className="w-full max-w-[640px] px-12 text-left text-xl font-medium tracking-tight text-white md:px-16 md:text-2xl lg:text-[28px]">
                        {service.title}
                      </h3>

                      {/* Plus — right, vertically centered with title */}
                      <span className="absolute right-0 inline-flex size-11 items-center justify-center text-brand md:size-12">
                        <Plus
                          className="size-8 transition-transform duration-300 ease-in-out group-aria-expanded/service:rotate-45 md:size-9"
                          strokeWidth={2}
                        />
                      </span>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="pb-6 md:pb-7">
                    {/* Same centered column as title — description starts under title */}
                    <p className="mx-auto w-full max-w-[640px] px-12 text-left text-base leading-relaxed text-white/80 md:px-16 md:text-lg md:leading-[1.55]">
                      {service.description}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
