import fastIcon from "@/assets/fast.png";
import featureIcon from "@/assets/feature.png";
import leafIcon from "@/assets/leaf.png";
import priceIcon from "@/assets/price.png";
import { Container } from "@/components/shared/Container";
import { MotionSwapButton } from "@/components/shared/MotionSwapButton";
import { RevealItem, RevealStagger } from "@/components/shared/Reveal";
import { whyChoose } from "@/data/content";
import { cn } from "@/lib/utils";

const iconMap = {
  fast: fastIcon,
  feature: featureIcon,
  leaf: leafIcon,
  price: priceIcon,
} as const;

type FeatureCardProps = {
  title: string;
  description: string;
  icon: keyof typeof iconMap;
  tone: "dark" | "light";
};

function FeatureCard({ title, description, icon, tone }: FeatureCardProps) {
  const isDark = tone === "dark";

  return (
    <RevealItem>
      <article
        className={cn(
          "flex h-[224.59px] w-[311.97px] max-w-full flex-col justify-between rounded-[20px] p-6 sm:rounded-[24px] sm:p-7",
          isDark ? "bg-neutral-09" : "bg-white",
        )}
      >
        <img
          src={iconMap[icon]}
          alt=""
          className="size-7 object-contain sm:size-8"
        />
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <h3
            className={cn(
              "text-lg font-medium tracking-tight sm:text-xl",
              isDark ? "text-white" : "text-neutral-09",
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "text-sm leading-relaxed sm:text-[15px]",
              isDark ? "text-white/70" : "text-neutral-06",
            )}
          >
            {description}
          </p>
        </div>
      </article>
    </RevealItem>
  );
}

export function WhyChooseUs() {
  const leftCards = whyChoose.filter((item) => item.column === "left");
  const rightCards = whyChoose.filter((item) => item.column === "right");

  return (
    <section id="why-us" className="section-pad bg-[#f5f5f5]">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <RevealStagger
            className="flex flex-col items-start gap-4"
            stagger={0.1}
          >
            <RevealItem direction="left">
              <p className="text-sm font-medium tracking-wide text-brand uppercase">
                • Waarom kiezen voor ons
              </p>
            </RevealItem>
            <RevealItem direction="left">
              <h2 className="max-w-[520px] text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-neutral-09 text-balance md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]">
                Meer dan alleen{" "}
                <span className="text-brand">een leeghaling.</span>
              </h2>
            </RevealItem>
            <RevealItem direction="left">
              <p className="max-w-[480px] text-base leading-[1.6] text-neutral-06 md:text-lg md:leading-[1.5]">
                Wij combineren ervaring, snelheid en betrouwbaarheid om elke
                leeghaling professioneel uit te voeren. Wenst u aansluitend ook
                een schoonmaak of ramenwas? Dan zorgen wij voor een perfect
                instapklare oplevering.
              </p>
            </RevealItem>
            <RevealItem direction="left" className="mt-2 md:mt-4">
              <div className="flex flex-wrap items-center gap-5">
                <MotionSwapButton href="#contact" variant="dark">
                  Boek nu
                </MotionSwapButton>
                <a
                  href="#process"
                  className="text-[15px] font-medium text-neutral-09 transition-colors duration-300 ease-in-out hover:text-brand"
                >
                  Onze proces &gt;
                </a>
              </div>
            </RevealItem>
          </RevealStagger>

          {/*
            Screenshot layout:
            Left  → Fast (top) + Leaf (bottom) — starts higher
            Right → Feature + Price — offset downward (~half card)
          */}
          <RevealStagger
            className="grid grid-cols-2 items-start gap-3 sm:gap-4 md:gap-5"
            stagger={0.12}
          >
            <div className="flex flex-col gap-3 sm:gap-4">
              {leftCards.map((item) => (
                <FeatureCard
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  tone={item.tone}
                />
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:gap-4 md:mt-8 lg:mt-10">
              {rightCards.map((item) => (
                <FeatureCard
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  tone={item.tone}
                />
              ))}
            </div>
          </RevealStagger>
        </div>
      </Container>
    </section>
  );
}
