import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function About() {
  return (
    <section id="about" aria-label="About Oness Infra" className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-semibold text-primary text-balance">About Us</h2>
          <p className="mt-4 leading-relaxed text-pretty">
            Oness Infra offers comprehensive services for complete construction solutions, including Design Consultancy,
            Civil Construction, Project Management, Survey, Field &amp; Lab Tests, and Labor Management.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Tech-Enabled", desc: "Adopting new technologies for best construction services." },
            { title: "Professional Approach", desc: "Commitment to standout growth." },
            { title: "Experienced Team", desc: "50+ Engineers and Architects, 500+ projects completed." },
            { title: "Ethics", desc: "Honest and trustworthy in the industry." },
          ].map((item) => (
            <Card key={item.title} className="bg-card">
              <CardHeader>
                <CardTitle className="text-primary">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "500+ Successful Projects" },
            { label: "1,000,000 Sq. Ft. Constructed" },
            { label: "50+ Qualified Team" },
            { label: "6+ States" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center">
              <Badge className="bg-primary text-primary-foreground">{stat.label}</Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
