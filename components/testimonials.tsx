import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const testimonials = [
  {
    name: "Mr. Prashant Verma",
    org: "Bridgestone India",
    quote: "Impressed by professional process for quality control, material, safety.",
  },
  {
    name: "Mr. S.K. Goel",
    org: "Dabur India",
    quote: "Supportive team for building, road, fencing near Katni.",
  },
  {
    name: "Mr. Ahmed Riyas Pathil",
    org: "Anjum Aeromatics",
    quote: "Handled project professionally, high-quality outputs.",
  },
  {
    name: "Mr. Himanshu Dubey",
    org: "Ujaas Energy",
    quote: "Efficient, high standards, recommend highly.",
  },
]

const logos = new Array(12).fill(0).map((_, i) => ({
  alt: `Client logo ${i + 1}`,
  src: `/placeholder.svg?height=48&width=120&query=client%20logo%20${i + 1}`,
}))

export function Testimonials() {
  return (
    <section id="testimonials" aria-label="Testimonials" className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-semibold text-primary text-balance">Testimonials</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <CardHeader>
                <CardTitle className="text-base">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-sm text-muted-foreground">{t.org}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed">“{t.quote}”</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-medium text-primary">Trusted by the Best</h3>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
            {logos.map((l, idx) => (
              <div key={idx} className="relative h-12 w-full">
                <Image src={l.src || "/placeholder.svg"} alt={l.alt} fill className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
