"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ChevronDown, ArrowRight } from "lucide-react"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-8 py-3">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png" // 🔹 replace with your actual logo path
            alt="Oness Infra Logo"
            width={50}
            height={50}
            className="object-contain"
          />
          <span className="font-semibold text-xl tracking-wide text-[#1b1b1b]">
            ONESS INFRA
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-gray-800">
          <Link href="/" className="hover:text-[#0056b3] transition-colors duration-200">
            Home
          </Link>
          <Link href="/#about" className="hover:text-[#0056b3] transition-colors duration-200">
            About Us
          </Link>
          <div className="relative group">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex items-center gap-1 hover:text-[#0056b3] transition-colors duration-200"
            >
              Segments
              <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown */}
            {open && (
              <div className="absolute left-0 mt-2 w-40 rounded-md border bg-white shadow-md z-50">
                <Link
                  href="/segments/residential"
                  className="block px-4 py-2 hover:bg-gray-100 text-sm text-gray-700"
                  onClick={() => setOpen(false)}
                >
                  Residential
                </Link>
                <Link
                  href="/segments/commercial"
                  className="block px-4 py-2 hover:bg-gray-100 text-sm text-gray-700"
                  onClick={() => setOpen(false)}
                >
                  Commercial
                </Link>
                <Link
                  href="/segments/industrial"
                  className="block px-4 py-2 hover:bg-gray-100 text-sm text-gray-700"
                  onClick={() => setOpen(false)}
                >
                  Industrial
                </Link>
              </div>
            )}
          </div>

          <Link href="/corporate-profile" className="hover:text-[#0056b3] transition-colors duration-200">
            Corporate Profile
          </Link>
          <Link href="/projects" className="hover:text-[#0056b3] transition-colors duration-200">
            Project
          </Link>
          <Link href="/knowledge-center" className="hover:text-[#0056b3] transition-colors duration-200">
            Knowledge Center
          </Link>
        </nav>

        {/* Contact Button */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 rounded-md bg-[#f6b300] px-5 py-2 font-semibold text-white hover:bg-[#e0a100] transition-all duration-200"
        >
          Contact Us <ArrowRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button className="md:hidden border px-3 py-2 rounded text-sm" onClick={() => setOpen(!open)}>
          Menu
        </button>
      </div>
    </header>
  )
}
