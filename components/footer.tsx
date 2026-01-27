import Link from "next/link"
import { Logo } from "@/components/logo"
import { ArabicBorder } from "@/components/arabic-pattern"

const footerLinks = {
  services: [
    { href: "/services#visa", label: "Visa Services" },
    { href: "/services#emirates-id", label: "Emirates ID Services" },
    { href: "/services#labour", label: "Labour & Work Services" },
    { href: "/services#attestation", label: "Attestation & Legal" },
  ],
  company: [
    { href: "/about", label: "About LetaaX" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/for-typing-centers", label: "For Typing Centers" },
    { href: "/contact", label: "Contact Us" },
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-[#0B5E46] text-white relative overflow-hidden">
      {/* Decorative Arabic border at top */}
      <ArabicBorder className="opacity-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="dark" size="md" />
            <p className="mt-4 text-sm text-white/80 leading-relaxed">
              Trusted Typing Services, Made Simple. Connecting you with licensed typing centers in Dubai.
            </p>
            <p className="mt-4 text-sm text-white/60">
              Dubai, United Arab Emirates
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-white/60 leading-relaxed max-w-4xl">
            <strong>Disclaimer:</strong> LetaaX is a technology platform connecting users with licensed typing centers. 
            LetaaX does not process or guarantee government approvals. All services are provided by independent, 
            licensed typing centers.
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} LetaaX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
