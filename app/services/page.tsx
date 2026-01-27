"use client"

import { motion } from "framer-motion"
import { FileText, CreditCard, Briefcase, Scale, PenTool, ChevronDown, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const services = [
  {
    id: "visa",
    icon: FileText,
    title: "Visa Services",
    description: "Comprehensive visa solutions for individuals and businesses in Dubai.",
    items: [
      "Tourist Visa Application",
      "Employment Visa Processing",
      "Family/Dependent Visa",
      "Visa Renewal Services",
      "Visa Cancellation",
      "Visit Visa Extension",
      "Transit Visa",
      "Visa Status Change",
    ],
  },
  {
    id: "emirates-id",
    icon: CreditCard,
    title: "Emirates ID Services",
    description: "Complete Emirates ID services for residents and citizens.",
    items: [
      "New Emirates ID Application",
      "Emirates ID Renewal",
      "Lost/Damaged ID Replacement",
      "Status Inquiry & Updates",
      "Emirates ID for Newborns",
      "Data Update Services",
      "Biometric Appointment Booking",
    ],
  },
  {
    id: "labour",
    icon: Briefcase,
    title: "Labour & Work Services",
    description: "Employment and labour-related documentation services.",
    items: [
      "Labour Card Application",
      "Work Permit Processing",
      "Contract Amendment",
      "Salary Certificate",
      "Employment Contract Typing",
      "Labour Card Renewal",
      "Job Offer Letter Typing",
      "NOC Preparation",
    ],
  },
  {
    id: "attestation",
    icon: Scale,
    title: "Attestation & Legal Typing",
    description: "Document attestation and legal typing services.",
    items: [
      "Educational Certificate Attestation",
      "Marriage Certificate Attestation",
      "Birth Certificate Attestation",
      "Commercial Document Attestation",
      "Legal Translation Services",
      "Notary Public Services",
      "Power of Attorney Typing",
      "Affidavit Preparation",
    ],
  },
  {
    id: "general",
    icon: PenTool,
    title: "General Typing Assistance",
    description: "Professional typing and document preparation services.",
    items: [
      "PRO Services",
      "Government Form Filling",
      "Document Preparation",
      "Medical Fitness Typing",
      "Insurance Document Typing",
      "Trade License Services",
      "Company Formation Documents",
      "General Correspondence",
    ],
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

function ServiceCard({ service }: { service: typeof services[0] }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const whatsappLink = `https://wa.me/971500000000?text=Hi%20LetaaX%2C%20I%27m%20interested%20in%20${encodeURIComponent(service.title)}.`

  return (
    <motion.div
      id={service.id}
      variants={itemVariants}
      className="bg-background rounded-xl border border-border overflow-hidden scroll-mt-24"
    >
      <div className="p-6 lg:p-8">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
            <service.icon className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-foreground">
              {service.title}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {service.description}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-6 flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          {isExpanded ? "Show less" : "View all services"}
          <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
        </button>

        <motion.div
          initial={false}
          animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {service.items.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-6 pt-6 border-t border-border">
          <Button asChild>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Enquire Now
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

export default function ServicesPage() {
  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-secondary via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Services
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Comprehensive Typing Services in Dubai
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              LetaaX connects you with verified typing centers offering a wide range of 
              documentation and government-related services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 lg:py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 bg-secondary/50 rounded-xl p-6 border border-border"
          >
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Disclaimer:</strong> LetaaX is a technology platform 
              connecting users with licensed typing centers. We do not process government applications 
              directly or guarantee government approvals. Service availability and pricing may vary 
              based on the typing center and current regulations.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
