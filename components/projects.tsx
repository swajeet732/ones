import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sampleProjects = [
  {
    name: "Industrial Facility Expansion",
    client: "Bridgestone India",
    img: "/industrial-facility-construction.jpg",
  },
  {
    name: "Manufacturing Plant Upgrades",
    client: "Dabur India",
    img: "/manufacturing-plant-construction.jpg",
  },
  {
    name: "Aeromatics Unit Development",
    client: "Anjum Aeromatics",
    img: "/construction-unit-development.jpg",
  },
  {
    name: "Renewable Energy Site Works",
    client: "Ujaas Energy",
    img: "/renewable-energy-site.jpg",
  },
]

export function Projects() {
  return (
    <section id="projects" aria-label="Projects and Portfolio" className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-semibold text-primary text-balance">Projects &amp; Portfolio</h2>
          <p className="mt-4 leading-relaxed text-pretty">
            Presence across 6+ states (Madhya Pradesh, Rajasthan, Gujarat, Maharashtra, West Bengal, Odisha) and 30+
            cities (Indore, Bhopal, and more). From Blueprint to Reality: Best Construction Company in Indore. We
            deliver high-quality projects across houses, commercial buildings, bridges, roads, and infrastructure.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {sampleProjects.map((p) => (
            <Card key={p.name} className="overflow-hidden">
              <div className="aspect-[4/3] relative">
                <Image
                  src={p.img || "/placeholder.svg"}
                  alt={`${p.name} - ${p.client}`}
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-primary">{p.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">Client: {p.client}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
