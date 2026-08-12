import calenderIcon from "@/assets/calender.png";
import eraserIcon from "@/assets/eraser.png";
import homeIcon from "@/assets/home.png";
import { Container } from "@/components/shared/Container";
import { MotionSwapButton } from "@/components/shared/MotionSwapButton";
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
          <div className="flex max-w-[720px] flex-col gap-4">
            <p className="text-sm font-medium tracking-wide text-brand uppercase">
              • Ons proces
            </p>
            <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-neutral-09 text-balance md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]">
              Uw ruimte weer instapklaar in{" "}
              <span className="text-brand">drie stappen.</span>
            </h2>
          </div>
          <MotionSwapButton href="#contact" variant="dark">
            Boek nu
          </MotionSwapButton>
        </div>

        <div className="relative mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:items-start md:gap-6 lg:gap-8">
          {processSteps.map((step, index) => (
            <ProcessCard
              key={step.step}
              step={step.step}
              title={step.title}
              description={step.description}
              icon={step.icon}
              className={cn(
                index === 1 && "md:mt-12 lg:mt-16",
                index === 2 && "md:mt-24 lg:mt-32",
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
