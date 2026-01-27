"use client"

import { motion } from "framer-motion"
import { TrendingUp, Users, Shield, Zap, Globe, HeadphonesIcon, ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description: "Reach more customers actively looking for typing services in Dubai. Expand your client base effortlessly.",
  },
  {
    icon: Users,
    title: "Quality Leads",
    description: "Receive inquiries from verified customers who need your specific services. No time wasted on unqualified leads.",
  },
  {
    icon: Shield,
    title: "Build Trust",
    description: "Being part of LetaaX's verified network increases your credibility and trustworthiness with potential clients.",
  },
  {
    icon: Zap,
    title: "Simple Onboarding",
    description: "Our straightforward registration process gets you listed quickly. Start receiving inquiries within days.",
  },
  {
    icon: Globe,
    title: "Online Presence",
    description: "Get discovered by customers searching online. We handle the marketing so you can focus on your services.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Our team is here to help you succeed. Get assistance whenever you need it with our responsive support.",
  },
]

const requirements = [
  "Valid UAE trade license",
  "Registered typing center in Dubai",
  "Professional service standards",
  "Transparent pricing policy",
  "Reliable communication",
]

const steps = [
  {
    number: "1",
    title: "Register Your Interest",
    description: "Contact us via WhatsApp or fill out our registration form.",
  },
  {
    number: "2",
    title: "Verification Process",
    description: "We verify your trade license and business credentials.",
  },
  {
    number: "3",
    title: "Get Listed",
    description: "Once verified, your typing center is added to our network.",
  },
  {
    number: "4",
    title: "Start Receiving Leads",
    description: "Customers are matched to your services based on their needs.",
  },
]

export default function ForTypingCentersPage() {
  const whatsappLink = "https://wa.me/971500000000?text=Hi%20LetaaX%2C%20I%27d%20like%20to%20register%20my%20typing%20center."

  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-secondary via-background to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                Partner With Us
              </span>
              <h1 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                Grow Your Typing Center with LetaaX
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Join our network of verified typing centers and connect with customers 
                actively looking for professional typing services in Dubai.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    Register Your Center
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary to-[#0B5E46] rounded-2xl p-8 lg:p-10 text-white">
                <div className="text-sm font-medium text-white/80 uppercase tracking-wider">
                  Join Today
                </div>
                <div className="mt-4 grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-4xl font-bold text-[#C9A24D]">50+</div>
                    <div className="mt-1 text-sm text-white/80">Partner Centers</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#C9A24D]">500+</div>
                    <div className="mt-1 text-sm text-white/80">Monthly Leads</div>
                  </div>
                </div>
                <p className="mt-6 text-white/80">
                  Be part of Dubai&apos;s fastest growing typing services platform
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Benefits
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              Why Partner with LetaaX?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Joining our network gives you access to quality leads and tools to grow your business.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-muted rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join Section */}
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
                Simple Process
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
                How to Join Our Network
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our onboarding process is designed to be quick and straightforward. 
                Get listed and start receiving leads in no time.
              </p>

              <div className="mt-8 space-y-6">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-background rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-6">
                  Requirements to Join
                </h3>
                <ul className="space-y-4">
                  {requirements.map((req) => (
                    <li key={req} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-border">
                  <Button size="lg" className="w-full" asChild>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      Register Your Typing Center
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-[#0B5E46]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to Grow Your Business?
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Join LetaaX today and become part of Dubai&apos;s trusted network of typing centers. 
              Registration is free and simple.
            </p>
            <Button variant="secondary" size="lg" asChild className="mt-8">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Get Started Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
