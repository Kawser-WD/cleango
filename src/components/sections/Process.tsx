import calenderIcon from "@/assets/calender.png";
import eraserIcon from "@/assets/eraser.png";
import homeIcon from "@/assets/home.png";
import { Container } from "@/components/shared/Container";
import { MotionSwapButton } from "@/components/shared/MotionSwapButton";
import { Reveal, RevealItem, RevealStagger } from "@/components/shared/Reveal";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/utils";

const iconMap = {
  calender: calenderIcon,
  eraser: eraserIcon,
  home: homeIcon,
} as const;

type ProcessCardProps = {
  step: string;
  title: string;
  description: string;
  icon: keyof typeof iconMap;
  className?: string;
};

function ProcessCard({
  step,
  title,
  description,
  icon,
  className,
}: ProcessCardProps) {
  return (
    <article
      className={cn(
        "relative flex h-[339.17px] w-[423.34px] max-w-full flex-col rounded-[24px] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.06)] sm:p-7 md:p-8",
        className,
      )}
    >
      <div className="mb-8 flex items-start justify-between gap-4">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand sm:size-11">
          <img
            src={iconMap[icon]}
            alt=""
            className="size-5 object-contain sm:size-6"
          />
        </span>
        <span className="font-heading text-5xl font-medium tracking-tight text-neutral-01 md:text-6xl">
          {step}
        </span>
      </div>
      <h3 className="mb-3 text-xl font-medium tracking-tight text-neutral-09 md:text-2xl">
        {title}
      </h3>
      <p className="text-[15px] leading-relaxed text-brand md:text-base">
        {description}
      </p>
    </article>
  );
}

export function Process() {
  return (
    <section id="process" className="section-pad overflow-hidden bg-[#f5f5f5]">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal>
            <div className="flex max-w-[720px] flex-col gap-4">
              <p className="text-sm font-medium tracking-wide text-brand uppercase">
                • Ons proces
              </p>
              <h2 className="font-heading text-[40px] leading-[1.08] font-medium tracking-[-1px] text-neutral-09 text-balance md:text-[52px] md:tracking-[-1.4px] xl:text-[64px] xl:tracking-[-1.8px]">
                Uw ruimte weer instapklaar in{" "}
                <span className="text-brand">drie stappen.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <MotionSwapButton href="#contact" variant="dark">
              Boek nu
            </MotionSwapButton>
          </Reveal>
        </div>

        <RevealStagger
          className="relative mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:items-start md:gap-6 lg:gap-8"
          stagger={0.12}
        >
          {processSteps.map((step, index) => (
            <RevealItem
              key={step.step}
              className={cn(
                index === 1 && "md:mt-12 lg:mt-16",
                index === 2 && "md:mt-24 lg:mt-32",
              )}
            >
              <ProcessCard
                step={step.step}
                title={step.title}
                description={step.description}
                icon={step.icon}
              />
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
