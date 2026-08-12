import contactIcon from "@/assets/contact-section-icon.png";
import footerIcon from "@/assets/footer-icon.png";
import locationIcon from "@/assets/location.png";
import mailIcon from "@/assets/mail.png";
import phoneIcon from "@/assets/phone.png";
import { Container } from "@/components/shared/Container";
import { Reveal, RevealItem, RevealStagger } from "@/components/shared/Reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  contactInfo,
  contactServices,
  footerServiceLinks,
  footerWebsiteLinks,
} from "@/data/content";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 rounded-[10px] border-0 bg-white px-4 text-sm text-neutral-09 placeholder:text-neutral-05 focus-visible:ring-brand/30 md:h-[52px] md:text-base";

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#f4f4f4] px-3 pt-3 pb-0 sm:px-4 sm:pt-4 md:px-5 md:pt-5 lg:px-6 lg:pt-6"
    >
      <div className="relative overflow-hidden rounded-t-[28px] bg-brand sm:rounded-t-[32px] lg:rounded-t-[16px]">
        {/* Background brand mark */}
        <img
          src={contactIcon}
          alt=""
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-[-8%] z-0 hidden w-[min(52vw,560px)] -translate-y-1/2 opacity-[0.18] brightness-0 invert select-none lg:block"
        />

        <Container className="relative z-[1] py-16 sm:py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16">
            {/* Form — black card */}
            <Reveal direction="left">
              <form
                className="rounded-[20px] bg-neutral-09 p-5 sm:rounded-[24px] sm:p-7 md:p-8 lg:p-9"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                  <Input
                    name="firstName"
                    placeholder="Voornaam"
                    required
                    className={fieldClass}
                  />
                  <Input
                    name="lastName"
                    placeholder="Achternaam"
                    required
                    className={fieldClass}
                  />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Emailadres"
                    required
                    className={fieldClass}
                  />
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="Telefoonnummer"
                    className={fieldClass}
                  />
                </div>

                <div className="relative mt-3 sm:mt-4">
                  <select
                    name="service"
                    defaultValue=""
                    required
                    className={cn(
                      fieldClass,
                      "w-full appearance-none bg-white pr-10 text-neutral-09",
                    )}
                  >
                    <option value="" disabled>
                      Kies een service
                    </option>
                    {contactServices.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-4 size-0 -translate-y-1/2 border-x-[5px] border-t-[6px] border-x-transparent border-t-neutral-06"
                  />
                </div>

                <Textarea
                  name="message"
                  placeholder="Bericht"
                  className="mt-3 min-h-[140px] rounded-[10px] border-0 bg-white px-4 py-3 text-sm text-neutral-09 placeholder:text-neutral-05 focus-visible:ring-brand/30 sm:mt-4 md:min-h-[160px] md:text-base"
                />

                <button
                  type="submit"
                  className="mt-5 inline-flex h-12 items-center justify-center rounded-[10px] bg-brand px-6 text-sm font-medium text-neutral-09 transition-colors hover:bg-brand-hover sm:mt-6 md:h-[52px] md:px-8 md:text-base"
                >
                  Vraag offerte aan
                </button>
              </form>
            </Reveal>

            {/* Copy + contact details */}
            <Reveal delay={0.15} direction="right">
              <div className="relative flex flex-col gap-8 lg:pl-2">
                <div className="flex flex-col gap-4">
                  <p className="text-sm font-medium tracking-wide text-white uppercase">
                    • Contact
                  </p>
                  <h2 className="max-w-[480px] text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-neutral-09 text-balance md:text-[42px] md:tracking-[-1.2px] xl:text-[50px]">
                    Vraag vandaag nog uw offerte aan.
                  </h2>
                  <p className="max-w-[460px] text-base leading-relaxed text-neutral-09/90 md:text-[17px]">
                    Heeft u een woning, appartement of bedrijfspand dat
                    leeggemaakt of schoongemaakt moet worden? Neem contact op —
                    wij helpen u graag verder met een duidelijke offerte.
                  </p>
                </div>

                <ul className="space-y-5">
                  <li className="flex items-start gap-3.5">
                    <img
                      src={mailIcon}
                      alt=""
                      className="mt-0.5 size-5 shrink-0 object-contain brightness-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-neutral-09">
                        Emailadres
                      </p>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-sm text-neutral-09/85 transition-opacity hover:opacity-70 md:text-base"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <img
                      src={phoneIcon}
                      alt=""
                      className="mt-0.5 size-5 shrink-0 object-contain brightness-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-neutral-09">
                        Telefoonnummer
                      </p>
                      <a
                        href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                        className="block text-sm text-neutral-09/85 transition-opacity hover:opacity-70 md:text-base"
                      >
                        {contactInfo.phone}
                      </a>
                      <a
                        href={`tel:${contactInfo.phoneAlt.replace(/\s/g, "")}`}
                        className="block text-sm text-neutral-09/85 transition-opacity hover:opacity-70 md:text-base"
                      >
                        {contactInfo.phoneAlt}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <img
                      src={locationIcon}
                      alt=""
                      className="mt-0.5 size-5 shrink-0 object-contain brightness-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-neutral-09">
                        Locatie
                      </p>
                      <p className="text-sm text-neutral-09/85 md:text-base">
                        {contactInfo.location}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#f4f4f4] px-3 pt-0 pb-3 sm:px-4 sm:pb-4 md:px-5 md:pb-5 lg:px-6 lg:pb-6">
      <div className="overflow-hidden rounded-b-[28px] bg-black text-white sm:rounded-b-[32px] lg:rounded-b-[16px]">
        <Container className="py-12 md:py-16 lg:py-20">
          {/* Top CTA + cities — Figma: left heading, right cities (~3 lines) */}
          <Reveal>
            <div className="flex flex-col gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pb-12">
              <h2 className="shrink-0 text-[32px] leading-[1.15] font-medium tracking-[-0.8px] text-white md:text-[40px] md:tracking-[-1.1px] xl:text-[48px]">
                Vraag <span className="text-brand">vandaag</span> nog
                <br />
                uw offerte aan
              </h2>

              <div className="w-full max-w-[520px] text-left text-[14px] leading-[1.75] text-brand sm:text-[15px] lg:ml-auto lg:w-[520px] lg:shrink-0">
                {(
                  [
                    ["Brugge", "Knokke-Heist", "Oostende", "Blankenberge"],
                    [
                      "De Haan",
                      "Jabbeke",
                      "Gistel",
                      "Torhout",
                      "Diksmuide",
                      "Veurne",
                    ],
                    [
                      "Nieuwpoort",
                      "Middelkerke",
                      "Ieper",
                      "Roeselare",
                      "Tielt",
                    ],
                    [
                      "Kortrijk",
                      "Waregem",
                      "Gent",
                      "Eeklo",
                      "Deinze",
                      "Antwerpen",
                    ],
                  ] as const
                ).map((line, lineIndex, lines) => (
                  <p key={line[0]} className="m-0">
                    {line.map((city, cityIndex) => (
                      <span key={city} className="whitespace-nowrap">
                        {city}
                        {cityIndex < line.length - 1 ||
                        lineIndex < lines.length - 1 ? (
                          <span aria-hidden className="mx-1.5">
                            •
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Columns */}
          <RevealStagger
            className="grid gap-10 pt-10 sm:grid-cols-2 md:pt-12 lg:grid-cols-4 lg:gap-8"
            stagger={0.12}
          >
            <RevealItem className="flex flex-col gap-6">
              <img
                src={footerIcon}
                alt="CleanGo"
                className="h-[72px] w-auto self-start object-contain sm:h-20"
              />
              <div>
                <p className="text-[15px] leading-[1.25] font-semibold tracking-[0.06em] text-white uppercase sm:text-base md:text-lg">
                  Ruimte voor een
                  <br />
                  Nieuwe <span className="text-brand">start</span>
                </p>
                <div className="mt-5 h-px w-14 bg-white/25" />
                <p className="mt-5 text-sm font-semibold tracking-[0.1em] text-brand uppercase">
                  24/7 Beschikbaar
                </p>
                <p className="mt-1.5 text-sm text-white/70">
                  Dag en nacht bereikbaar voor uw aanvraag.
                </p>
              </div>
            </RevealItem>

            <RevealItem>
              <p className="mb-4 text-base font-medium text-white">Website</p>
              <ul className="space-y-2.5">
                {footerWebsiteLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-brand"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </RevealItem>

            <RevealItem>
              <p className="mb-4 text-base font-medium text-white">Diensten</p>
              <ul className="space-y-2.5">
                {footerServiceLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-brand"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </RevealItem>

            <RevealItem>
              <p className="mb-4 text-base font-medium text-white">Contact</p>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="transition-colors hover:text-brand"
                  >
                    {contactInfo.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-brand"
                  >
                    {contactInfo.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contactInfo.phoneAlt.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-brand"
                  >
                    {contactInfo.phoneAlt}
                  </a>
                </li>
              </ul>
            </RevealItem>
          </RevealStagger>
        </Container>

        <div className="border-t border-white/10">
          <Container className="py-8 text-center text-sm text-white/50">
            <p>
              © {new Date().getFullYear()} CleanGo. Alle rechten voorbehouden.
            </p>
          </Container>
        </div>
      </div>
    </footer>
  );
}
