import { Check } from "lucide-react";

import carousel1 from "@/assets/carusel-1.png";
import carousel2 from "@/assets/carusel-2.png";
import carousel3 from "@/assets/carusel-3.png";
import gogoBanner from "@/assets/image-3.png";
import menWaterImg from "@/assets/men-water.png";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { Container } from "@/components/shared/Container";
import { MotionSwapButton } from "@/components/shared/MotionSwapButton";
import { Reveal, RevealItem, RevealStagger } from "@/components/shared/Reveal";
import { aboutFeatures } from "@/data/content";

const heroSlides = [
  {
    id: "c1",
    src: carousel1,
    width: 653,
    height: 555,
    alt: "CleanGo leeghaling in actie",
  },
  {
    id: "c2",
    src: carousel2,
    width: 634,
    height: 520,
    alt: "CleanGo team aan het werk",
  },
  {
    id: "c3",
    src: carousel3,
    width: 538,
    height: 667,
    alt: "CleanGo professionele schoonmaak",
  },
] as const;

const heroStats = [
  {
    to: 99,
    accent: "%",
    suffixTo: null as number | null,
    label:
      "Klanttevredenheid: Onze klanten waarderen onze service en kwaliteit.",
  },
  {
    to: 24,
    accent: "/",
    suffixTo: 7,
    label: "Vraag op elk moment eenvoudig uw offerte aan.",
  },
  {
    to: 100,
    accent: "%",
    suffixTo: null as number | null,
    label: "Transparante afspraken en heldere prijzen vooraf.",
  },
] as const;

function HeroSlideTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-end"
    >
      {heroSlides.map((slide) => (
        <figure
          key={slide.id}
          className="mr-3 w-[220px] shrink-0 overflow-hidden rounded-[18px] sm:mr-4 sm:w-[280px] sm:rounded-[22px] md:mr-5 md:w-[340px] md:rounded-[24px] lg:mr-6 lg:w-[380px]"
        >
          <img
            src={slide.src}
            alt={ariaHidden ? "" : slide.alt}
            width={slide.width}
            height={slide.height}
            className="h-auto w-full object-cover"
            style={{ aspectRatio: `${slide.width} / ${slide.height}` }}
            draggable={false}
          />
        </figure>
      ))}
    </div>
  );
}

function HeroCarousel() {
  return (
    <div className="overflow-hidden">
      <div className="animate-marquee flex w-max [animation-duration:10s]">
        <HeroSlideTrack />
        <HeroSlideTrack ariaHidden />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="bg-[#f4f4f4] px-3 pt-3 pb-3 sm:px-4 sm:pt-4 sm:pb-4 md:px-5 md:pt-5 lg:px-6 lg:pt-6">
      <div className="overflow-hidden rounded-[28px] bg-black sm:rounded-[32px] lg:rounded-[40px]">
        <Container className="pt-12 sm:pt-14 md:pt-16 lg:pt-20">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-12">
            {/* Figma: white #FFFFFF + brand orange; display ~64–80px */}
            <Reveal direction="up">
              <h1 className="max-w-[700px] font-heading text-[40px] leading-[1.05] font-medium tracking-[-1.2px] text-white text-balance sm:text-[52px] sm:tracking-[-1.6px] md:text-[64px] md:tracking-[-1.8px] xl:text-[80px] xl:tracking-[-2.2px]">
                Ruimte voor
                <br />
                een nieuwe
                <br />
                <span className="text-brand">start.</span>
              </h1>
            </Reveal>

            <Reveal
              delay={0.15}
              direction="up"
              className="lg:justify-self-end"
            >
              <div className="flex max-w-[460px] flex-col items-start gap-6 lg:pb-2">
                {/* Figma body ~16–18px, white */}
                <p className="text-[16px] leading-[1.6] text-white md:text-[18px] md:leading-[1.55]">
                  Professionele leeghalingen, algemene schoonmaak en ramenwas —
                  zorgvuldig uitgevoerd, zodat u meteen geniet van een frisse,
                  opgeruimde ruimte.
                </p>
                <MotionSwapButton href="#contact" variant="brand">
                  Boek nu
                </MotionSwapButton>
              </div>
            </Reveal>
          </div>
        </Container>

        <div className="mt-12 w-full md:mt-16 lg:mt-20">
          <HeroCarousel />
        </div>

        <Container className="pb-12 sm:pb-14 md:pb-16 lg:pb-20">
          <RevealStagger
            className="mt-12 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3 sm:gap-6 md:mt-16 md:pt-12"
            stagger={0.12}
          >
            {heroStats.map((stat, index) => (
              <RevealItem
                key={index}
                className="flex flex-col items-center gap-3 text-center"
              >
                <p className="font-heading text-4xl font-medium tracking-tight text-white md:text-5xl xl:text-[56px]">
                  <AnimatedCounter to={stat.to} duration={1800} />
                  <span className="text-brand">{stat.accent}</span>
                  {stat.suffixTo != null ? (
                    <AnimatedCounter to={stat.suffixTo} duration={1800} />
                  ) : null}
                </p>
                <p className="max-w-[260px] text-sm leading-relaxed text-white/65 md:text-[15px]">
                  {stat.label}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section-pad bg-white">
      {/* GoGo banner — wider than content below */}
      <Reveal>
        <div className="mb-12 flex w-full items-center gap-3 px-3 sm:mb-14 sm:gap-4 sm:px-4 md:mb-16 md:gap-5 md:px-5 lg:mb-20 lg:px-6">
          <p className="shrink-0 [writing-mode:vertical-rl] rotate-180 text-lg font-medium tracking-wide text-neutral-09 sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
            Dit is <span className="font-semibold text-brand">GoGo</span>
          </p>
          <div className="min-w-0 flex-1">
            <img
              src={gogoBanner}
              alt="Dit is GoGo — CleanGo mascots"
              className="h-auto w-full object-contain object-center"
            />
          </div>
        </div>
      </Reveal>

      {/* Content grid — normal container width */}
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <Reveal direction="left">
            <div className="relative">
              <div className="overflow-hidden rounded-[24px]">
                <img
                  src={menWaterImg}
                  alt="CleanGo professional aan het werk"
                  className="aspect-[4/5] w-full object-cover md:aspect-[5/6]"
                />
              </div>
              <div className="absolute bottom-4 left-4 max-w-[260px] rounded-2xl bg-white p-5 shadow-[0_16px_40px_rgba(0,0,0,0.12)] sm:bottom-6 sm:left-6 sm:max-w-[280px] sm:p-6">
                <p className="font-heading text-3xl font-medium tracking-tight text-brand md:text-4xl">
                  24<span className="text-brand">/</span>7
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-07">
                  Vraag eenvoudig online een offerte aan. Wij nemen zo snel
                  mogelijk contact met u op.
                </p>
              </div>
            </div>
          </Reveal>

          <RevealStagger
            className="flex flex-col gap-7 md:gap-8"
            stagger={0.12}
          >
            <RevealItem className="flex flex-col gap-4">
              <p className="text-sm font-medium tracking-wide text-brand uppercase">
                • Over ons
              </p>
              <h2 className="max-w-[520px] text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-neutral-09 text-balance md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]">
                Waar elke leeghaling{" "}
                <span className="text-brand">met zorg</span> gebeurt.
              </h2>
              <p className="max-w-[520px] text-base leading-[1.6] text-neutral-06 md:text-lg md:leading-[1.5]">
                Bij CleanGo geloven we dat een professionele leeghaling de basis
                vormt voor een nieuwe start. Daarom voeren wij elke opdracht uit
                met respect, zorg en oog voor elk detail, zodat elke ruimte
                netjes en instapklaar wordt opgeleverd.
              </p>
            </RevealItem>

            <RevealItem>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {aboutFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-[15px] font-medium text-neutral-08 md:text-base"
                  >
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-09 text-white">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </RevealItem>

            <RevealItem className="flex flex-wrap items-center gap-5 pt-1">
              <MotionSwapButton href="#contact" variant="dark">
                Boek nu
              </MotionSwapButton>
              <a
                href="#services"
                className="text-[15px] font-medium text-neutral-09 transition-colors duration-300 ease-in-out hover:text-brand"
              >
                Onze diensten &gt;
              </a>
            </RevealItem>
          </RevealStagger>
        </div>
      </Container>
    </section>
  );
}
