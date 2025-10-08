"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="top" aria-label="Hero" className="relative isolate">
      <div
        className="relative min-h-[70svh] md:min-h-[80svh] flex items-center"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=900&width=1600&query=construction%20infrastructure%20site%20hero)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-bold text-primary text-balance">Oness Infra</h2>
            <p className="mt-4 text-lg md:text-xl text-white leading-relaxed">
              One of the fastest growing construction companies in India
            </p>
            <div className="mt-8">
              <Link href="#contact">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
