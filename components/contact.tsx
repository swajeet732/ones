"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export function Contact() {
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    try {
      const form = e.currentTarget
      const data = {
        name: (form.elements.namedItem("name") as HTMLInputElement)?.value,
        email: (form.elements.namedItem("email") as HTMLInputElement)?.value,
        message: (form.elements.namedItem("message") as HTMLTextAreaElement)?.value,
      }
      console.log("[v0] Contact form submission:", data)
      // You can wire an API route or integration here if needed
      alert("Thank you! We'll get back to you shortly.")
      form.reset()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" aria-label="Contact Us" className="bg-secondary">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-semibold text-primary text-balance">Contact Us</h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <form onSubmit={onSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input id="name" name="name" placeholder="Your name" required />
            </div>
            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea id="message" name="message" placeholder="Tell us about your project..." rows={5} required />
            </div>
            <div>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {submitting ? "Submitting..." : "Submit"}
              </Button>
            </div>
          </form>

          <div className="grid gap-4">
            <div>
              <h3 className="text-lg font-medium text-primary">Contact Information</h3>
              <ul className="mt-2 space-y-1 text-pretty">
                <li>Email: info@demo.com</li>
                <li>Phone: +91-123123123123</li>
                <li>Location: Indore, India</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium text-primary">Map</h3>
              <div className="mt-2 aspect-video w-full overflow-hidden rounded-md border bg-card">
                <img
                  src="/map-placeholder-indore-india.jpg"
                  alt="Map placeholder showing Indore, India"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
