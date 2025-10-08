import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Services() {
  const services = [
    {
      title: "Commercial Construction",
      desc: "Industrial, warehouse, water treatment plants, intake wells.",
    },
    {
      title: "Project Consultancy",
      desc: "Architectural/structural design, interior, supervision, project management.",
    },
    {
      title: "Real Estate",
      desc: "Sales, purchase, consultancy for residential, commercial, industrial, agricultural land.",
    },
    {
      title: "Residential Construction",
      desc: "Bungalows, farmhouses, row houses, villas with conventional and modern tech.",
    },
  ]

  return (
    <section id="services" aria-label="Our Services" className="bg-secondary">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-semibold text-primary text-balance">Services</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Card key={s.title}>
              <CardHeader>
                <CardTitle className="text-primary">{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-pretty">{s.desc}</p>
              </CardContent>
              <CardFooter>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" variant="default">
                  View More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
