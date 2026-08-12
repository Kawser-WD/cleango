import { Menu } from "lucide-react"
import { useState } from "react"

import navLogo from "@/assets/nav-logo.png"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Container } from "@/components/shared/Container"
import { MotionSwapButton } from "@/components/shared/MotionSwapButton"
import { navLinks } from "@/data/content"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between gap-4 md:h-[84px]">
        <a href="#top" className="shrink-0" aria-label="CleanGo home">
          <img
            src={navLogo}
            alt="CleanGo"
            className="h-7 w-auto md:h-8"
          />
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-[15px] font-medium text-neutral-08 transition-colors duration-300 ease-in-out hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <MotionSwapButton href="#contact" variant="dark">
            Offerte Aanvraag
          </MotionSwapButton>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-lg border border-neutral-02 lg:hidden"
            )}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(100%,320px)]">
            <SheetHeader>
              <SheetTitle className="text-left">
                <img src={navLogo} alt="CleanGo" className="h-7 w-auto" />
              </SheetTitle>
            </SheetHeader>
            <div className="mt-6 flex flex-col gap-1 px-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-neutral-08 transition-colors duration-300 ease-in-out hover:bg-neutral-01 hover:text-brand"
                >
                  {link.label}
                </a>
              ))}
              <MotionSwapButton
                href="#contact"
                variant="dark"
                className="mt-4 w-full justify-between"
                onClick={() => setOpen(false)}
              >
                Offerte Aanvraag
              </MotionSwapButton>
            </div>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  )
}
