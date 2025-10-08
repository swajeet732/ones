import Link from "next/link"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Projects } from "@/components/projects"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <header className="sr-only">
        <h1>Oness Infra - Construction Company in India</h1>
      </header>
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Link href="#top" className="sr-only">
        Back to top
      </Link>
    </main>
  )
}
