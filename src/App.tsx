import { Navbar } from "@/components/layout/Navbar"
import { About, Hero } from "@/components/sections/HeroAbout"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { Services } from "@/components/sections/Services"
import { Process } from "@/components/sections/Process"
import { Pricing } from "@/components/sections/Pricing"
import { Testimonials } from "@/components/sections/Testimonials"
import { MarqueeStrip } from "@/components/sections/MarqueeStrip"
import { FAQ } from "@/components/sections/FAQ"
import { Contact, Footer } from "@/components/sections/ContactFooter"

export default function App() {
  return (
    <div id="top" className="min-h-svh overflow-x-clip bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Services />
        <Process />
        <Pricing />
        <Testimonials />
        <MarqueeStrip />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
