import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import femaleImg from "@/assets/female.png";
import gogoMascot2 from "@/assets/image-2.png";
import quotationImg from "@/assets/quatation.png";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";
import { testimonials } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

function highlightQuote(quote: string, highlights: readonly string[]) {
  if (!highlights.length) return quote;

  const pattern = new RegExp(
    `(${highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi",
  );
  const parts = quote.split(pattern);

  return parts.map((part, index) => {
    const isHighlight = highlights.some(
      (h) => h.toLowerCase() === part.toLowerCase(),
    );
    return isHighlight ? (
      <span key={index} className="text-brand">
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    );
  });
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const item = testimonials[active];

  const prev = () => {
    setDirection(-1);
    setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  };
  const next = () => {
    setDirection(1);
    setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-x-clip overflow-y-visible bg-[#f4f4f4] pt-6 pb-20 sm:pt-8 sm:pb-24 md:pt-10 md:pb-28"
    >
      <img
        src={gogoMascot2}
        alt=""
        width={388}
        height={583}
        className="pointer-events-none absolute -top-[260px] right-0 z-20 hidden aspect-[388/583] h-auto w-[200px] translate-x-[25%] select-none object-contain md:block lg:-top-[320px] lg:w-[300px] xl:-top-[360px] xl:w-[388px]"
      />

      <Container>
        <Reveal>
          <h2 className="mx-auto max-w-[720px] text-center text-[40px] leading-[1.1] font-medium tracking-[-1px] text-neutral-09 md:text-[52px] md:tracking-[-1.4px] xl:text-[64px] xl:tracking-[-1.8px]">
            Ervaringen van
            <br />
            onze <span className="text-brand">klanten</span>
          </h2>
        </Reveal>

        <Reveal direction="scale" delay={0.1} className="relative z-10 mt-10 md:mt-14">
          <div className="rounded-[24px] bg-white p-3 sm:p-4 lg:rounded-[28px] lg:p-5">
            <div className="grid gap-3 sm:gap-4 lg:grid-cols-2 lg:gap-5">
              <div className="relative min-h-[280px] overflow-hidden rounded-[16px] sm:min-h-[360px] lg:min-h-[480px] lg:rounded-[20px]">
                <img
                  src={femaleImg}
                  alt="CleanGo tevreden klant"
                  className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
                />
                <div className="absolute bottom-4 left-4 flex h-[105.59px] w-[290px] flex-col justify-center rounded-lg bg-black px-5 py-4 sm:bottom-5 sm:left-5 sm:rounded-[10px] sm:px-6">
                  <p className="text-base leading-snug font-medium text-white sm:text-lg">
                    <span className="text-brand">100%</span> Tevredenheid
                  </p>
                  <p className="text-base leading-snug font-medium text-white sm:text-lg">
                    Gegarandeerd!
                  </p>
                </div>
              </div>

              <div className="relative flex min-h-[320px] flex-col overflow-hidden rounded-[16px] bg-neutral-09 p-7 sm:p-9 lg:min-h-[480px] lg:rounded-[20px] lg:p-10 xl:p-12">
                <img
                  src={quotationImg}
                  alt=""
                  aria-hidden
                  className="relative z-[1] h-8 w-auto object-contain object-left mix-blend-screen sm:h-9 lg:h-10"
                />

                <img
                  src={quotationImg}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute top-8 right-6 h-[100px] w-auto rotate-180 opacity-20 mix-blend-screen select-none sm:right-10 sm:h-[130px] lg:top-10 lg:h-[160px]"
                />

                <div className="relative z-[1] mt-4 flex flex-1 flex-col">
                  <div className="relative min-h-[8.5em] overflow-hidden">
                    <AnimatePresence
                      mode="wait"
                      initial={false}
                      custom={direction}
                    >
                      <motion.p
                        key={active}
                        custom={direction}
                        initial={{
                          opacity: 0,
                          y: direction > 0 ? 28 : -28,
                          filter: "blur(6px)",
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          filter: "blur(0px)",
                        }}
                        exit={{
                          opacity: 0,
                          y: direction > 0 ? -28 : 28,
                          filter: "blur(6px)",
                        }}
                        transition={{ duration: 0.45, ease }}
                        className="max-w-[520px] text-lg leading-relaxed font-medium text-white sm:text-xl lg:text-[22px] lg:leading-[1.45]"
                      >
                        {highlightQuote(item.quote, item.highlights)}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <div className="mt-auto flex items-center gap-3 pt-10">
                    <img
                      src={femaleImg}
                      alt=""
                      className="size-11 rounded-full object-cover ring-2 ring-white/10 sm:size-12"
                    />
                    <div>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={active}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.35, ease }}
                        >
                          <p className="font-medium text-white">{item.name}</p>
                          <p className="text-sm text-white/55">{item.role}</p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="relative z-[1] mt-6 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Vorige review"
                    className="inline-flex size-10 items-center justify-center rounded-[8px] bg-brand text-white transition-colors hover:bg-brand-hover sm:size-11"
                  >
                    <ChevronLeft className="size-5" strokeWidth={2.5} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Volgende review"
                    className="inline-flex size-10 items-center justify-center rounded-[8px] bg-brand text-white transition-colors hover:bg-brand-hover sm:size-11"
                  >
                    <ChevronRight className="size-5" strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
