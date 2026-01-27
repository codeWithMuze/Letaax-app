"use client"

import { motion } from "framer-motion"
import { MousePointer, FileText, Users, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const steps = [
  {
    number: "01",
    icon: MousePointer,
    title: "Choose Your Service",
    description: "Browse our comprehensive list of typing services and select the one that matches your needs. From visa applications to document attestation, we cover it all.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Submit Your Request",
    description: "Fill in your basic details and service requirements. You can reach out via WhatsApp or through our contact form. It takes just a few minutes.",
  },
  {
    number: "03",
    icon: Users,
    title: "Connect with Verified Center",
    description: "We match you with a licensed, verified typing center in Dubai. They will contact you directly to discuss your requirements and provide a quote.",
  },
  {
    number: "04",
    icon: CheckCircle,
    title: "Complete with Guidance",
    description: "The typing center guides you through the process, handles your documentation, and keeps you updated until completion. Simple and stress-free.",
  },
]

const benefits = [
  "No more visiting multiple typing centers",
  "Transparent pricing with no hidden fees",
  "Direct communication via WhatsApp",
  "Only verified and licensed typing centers",
  "Track your application status easily",
  "Expert guidance throughout the process",
]

export default function HowItWorksPage() {
  const whatsappLink = "https://wa.me/971500000000?text=Hi%20LetaaX%2C%20I%27d%20like%20to%20apply%20for%20a%20typing%20service."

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
              How It Works
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Simple Process, Reliable Results
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              Getting your typing services done in Dubai has never been easier. 
              Follow these four simple steps to get started.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-border lg:-translate-x-1/2 hidden sm:block" />

            {/* Steps */}
            <div className="space-y-12 lg:space-y-16">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col lg:flex-row items-start gap-6 lg:gap-12 ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Icon */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                      <step.icon className="w-7 h-7" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 lg:w-1/2 ${index % 2 === 1 ? "lg:text-right" : ""}`}>
                    <div className="bg-muted rounded-xl p-6 lg:p-8">
                      <span className="text-sm font-bold text-primary">
                        Step {step.number}
                      </span>
                      <h3 className="mt-2 text-xl font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Why LetaaX
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
                Benefits of Using LetaaX
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We&apos;ve designed our platform to make typing services as convenient 
                and transparent as possible.
              </p>

              <ul className="mt-8 space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary to-[#0B5E46] rounded-2xl p-8 lg:p-12 text-white">
                <h3 className="text-2xl font-bold">Ready to Get Started?</h3>
                <p className="mt-4 text-white/80">
                  Join hundreds of satisfied customers who trust LetaaX for their 
                  typing and documentation needs.
                </p>
                <Button variant="secondary" size="lg" asChild className="mt-8">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    Apply Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Have Questions?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our team is here to help. Reach out via WhatsApp and we&apos;ll be happy 
              to answer any questions about our services or the process.
            </p>
            <Button size="lg" asChild className="mt-8">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Contact Us on WhatsApp
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
