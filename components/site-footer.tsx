import Link from "next/link"

export function SiteFooter() {
  return (
    <footer aria-label="Footer" className="bg-secondary">
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div>
            <p className="text-sm">&copy; 2025 Oness Infra. All rights reserved.</p>
          </div>
          <nav aria-label="Footer Navigation" className="flex items-center gap-4">
            <Link href="#about" className="text-sm hover:underline">
              About
            </Link>
            <Link href="#services" className="text-sm hover:underline">
              Services
            </Link>
            <Link href="#projects" className="text-sm hover:underline">
              Projects
            </Link>
            <Link href="#why-us" className="text-sm hover:underline">
              Why Us
            </Link>
            <Link href="#testimonials" className="text-sm hover:underline">
              Testimonials
            </Link>
            <Link href="#contact" className="text-sm hover:underline">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="LinkedIn" className="text-sm hover:underline">
              LinkedIn
            </a>
            <a href="#" aria-label="Twitter" className="text-sm hover:underline">
              Twitter
            </a>
            <a href="#" aria-label="Facebook" className="text-sm hover:underline">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
