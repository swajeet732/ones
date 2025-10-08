"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useIsMobile } from "@/components/ui/use-mobile"
import { motion } from "framer-motion"

export function WhyChooseUs() {
  const isMobile = useIsMobile()

  const Wrapper = isMobile ? motion.section : "section"
  const Item = isMobile ? motion.div : "div"

  return (
    <Wrapper
      id="why-us"
      aria-label="Why Choose Us"
      className="bg-secondary"
      {...(isMobile
        ? {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.2 },
            transition: { duration: 0.35, ease: "easeOut" },
          }
        : {})}
    >
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-semibold text-primary text-balance">Why Choose Us</h2>
        <p className="mt-4 leading-relaxed text-pretty">
          Delivering exceptional quality with an experienced team, attention to detail, and on-time project delivery.
        </p>

        {/* Quick highlights */}
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Item
            className="rounded-md border bg-background p-3 text-sm"
            {...(isMobile
              ? { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.05 } }
              : {})}
          >
            ISO 9001:2015
          </Item>
          <Item
            className="rounded-md border bg-background p-3 text-sm"
            {...(isMobile
              ? { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.1 } }
              : {})}
          >
            ISO 45001:2018
          </Item>
          <Item
            className="rounded-md border bg-background p-3 text-sm"
            {...(isMobile
              ? { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.15 } }
              : {})}
          >
            MSME Udhyam
          </Item>
          <Item
            className="rounded-md border bg-background p-3 text-sm"
            {...(isMobile
              ? { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, transition: { delay: 0.2 } }
              : {})}
          >
            PWD Licensed
          </Item>
        </div>

        <div className="mt-8">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="quality">
              <AccordionTrigger className="text-left">Quality</AccordionTrigger>
              <AccordionContent>ISO 9001:2015 certified for robust quality management systems.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="safety">
              <AccordionTrigger className="text-left">Safety</AccordionTrigger>
              <AccordionContent>
                ISO 45001:2018 certified, enforcing strong occupational health and safety practices.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="sustainability">
              <AccordionTrigger className="text-left">Sustainability</AccordionTrigger>
              <AccordionContent>
                Embracing new technologies and materials for efficiency and sustainability.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="certifications">
              <AccordionTrigger className="text-left">Certifications &amp; Licenses</AccordionTrigger>
              <AccordionContent>
                Udyog Adhaar, MSME Udhyam, Startup India learning/recognition, PWD Licensed Contractor.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </Wrapper>
  )
}
