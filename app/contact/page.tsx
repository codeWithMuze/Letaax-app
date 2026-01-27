"use client"

import { motion } from "framer-motion"
import { MessageCircle, Mail, MapPin, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Chat with us directly for quick responses",
    action: "Message Us",
    href: "https://wa.me/971500000000?text=Hi%20LetaaX%2C%20I%27d%20like%20to%20apply%20for%20a%20typing%20service.",
    primary: true,
  },
  {
    icon: Mail,
    title: "Email",
    description: "Send us a detailed inquiry",
    action: "info@letaax.ae",
    href: "mailto:info@letaax.ae",
    primary: false,
  },
]

const faqs = [
  {
    question: "How does LetaaX work?",
    answer: "LetaaX connects you with verified typing centers in Dubai. Simply choose your service, submit your request, and we'll match you with a trusted typing center that handles your documentation professionally.",
  },
  {
    question: "Is LetaaX a typing center?",
    answer: "No, LetaaX is a technology platform that connects customers with licensed, verified typing centers. We don't process government applications directly.",
  },
  {
    question: "How are typing centers verified?",
    answer: "We verify trade licenses, check business credentials, and ensure all partner typing centers meet our quality and professionalism standards.",
  },
  {
    question: "What services are available?",
    answer: "Our network covers visa services, Emirates ID, labour cards, attestation, legal typing, and general documentation services.",
  },
  {
    question: "How do I contact a typing center?",
    answer: "After you submit your request through LetaaX, we'll connect you with a verified typing center who will contact you directly via WhatsApp.",
  },
]

export default function ContactPage() {
  const whatsappLink = "https://wa.me/971500000000?text=Hi%20LetaaX%2C%20I%27d%20like%20to%20apply%20for%20a%20typing%20service."

  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-secondary via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Contact Us
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions or ready to get started? Reach out to us and we&apos;ll 
              help you find the right typing service for your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-2xl p-8 ${
                  method.primary 
                    ? "bg-gradient-to-br from-primary to-[#0B5E46] text-white" 
                    : "bg-muted border border-border"
                }`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  method.primary ? "bg-white/10" : "bg-secondary"
                }`}>
                  <method.icon className={`w-7 h-7 ${method.primary ? "text-white" : "text-primary"}`} />
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${method.primary ? "text-white" : "text-foreground"}`}>
                  {method.title}
                </h3>
                <p className={`mb-6 ${method.primary ? "text-white/80" : "text-muted-foreground"}`}>
                  {method.description}
                </p>
                <Button 
                  variant={method.primary ? "secondary" : "default"} 
                  size="lg" 
                  asChild
                >
                  <a href={method.href} target="_blank" rel="noopener noreferrer">
                    {method.action}
                    {method.primary && <ArrowRight className="ml-2 w-4 h-4" />}
                  </a>
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 grid sm:grid-cols-2 gap-6"
          >
            <div className="flex items-start gap-4 p-6 bg-muted rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Location</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Dubai, United Arab Emirates
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-muted rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Support Hours</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  24/7 via WhatsApp
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-background rounded-xl p-6 border border-border"
              >
                <h3 className="font-semibold text-foreground mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-[#0B5E46]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to Get Started?
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Connect with a verified typing center today and get your documentation 
              needs handled professionally.
            </p>
            <Button variant="secondary" size="lg" asChild className="mt-8">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Apply / Enroll Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
