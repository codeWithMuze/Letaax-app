"use client"

import { motion } from "framer-motion"
import { FileText, CreditCard, Briefcase, Scale, PenTool, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: FileText,
    title: "Visa Services",
    description: "Tourist visa, employment visa, family visa, visa renewal, and cancellation services.",
    href: "/services#visa",
  },
  {
    icon: CreditCard,
    title: "Emirates ID Services",
    description: "New Emirates ID applications, renewals, replacements, and status updates.",
    href: "/services#emirates-id",
  },
  {
    icon: Briefcase,
    title: "Labour & Work Services",
    description: "Labour cards, work permits, contract amendments, and employment documentation.",
    href: "/services#labour",
  },
  {
    icon: Scale,
    title: "Attestation & Legal Typing",
    description: "Document attestation, legal translations, notary services, and certifications.",
    href: "/services#attestation",
  },
  {
    icon: PenTool,
    title: "General Typing Assistance",
    description: "PRO services, form filling, document preparation, and general typing support.",
    href: "/services#general",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-base font-semibold text-primary uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-foreground text-balance">
            Comprehensive Typing Services
          </h2>
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
            From visa applications to document attestation, LetaaX connects you with 
            typing centers that handle all your documentation needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group bg-background rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-5">
                {service.description}
              </p>
              <Link 
                href={service.href}
                className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Learn more
                <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-primary to-[#0B5E46] rounded-xl p-6 text-white flex flex-col justify-center"
          >
            <h3 className="text-2xl font-semibold mb-3">
              Need a Different Service?
            </h3>
            <p className="text-white/80 text-base mb-8">
              Contact us to discuss your specific requirements. Our network of typing centers can help with various documentation needs.
            </p>
            <Button variant="secondary" asChild className="w-fit">
              <a 
                href="https://wa.me/918089922373?text=Hi%20LetaaX%2C%20I%20need%20help%20with%20a%20typing%20service."
                target="_blank" 
                rel="noopener noreferrer"
              >
                Contact Us
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
