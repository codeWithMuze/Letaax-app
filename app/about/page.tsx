"use client"

import { motion } from "framer-motion"
import { Target, Eye, Heart, Users, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const values = [
  {
    icon: Shield,
    title: "Trust",
    description: "We only partner with licensed, verified typing centers that meet our quality standards.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear pricing, honest timelines, and open communication at every step of the process.",
  },
  {
    icon: Zap,
    title: "Simplicity",
    description: "We make complex government processes simple and accessible for everyone.",
  },
  {
    icon: Heart,
    title: "Care",
    description: "We genuinely care about your experience and work hard to exceed expectations.",
  },
]

export default function AboutPage() {
  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-secondary via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                About LetaaX
              </span>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                Trusted Typing Services, Made Simple
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                LetaaX is a technology platform that simplifies how expats and residents 
                in Dubai access typing and government-related documentation services. 
                We connect you with verified, licensed typing centers you can trust.
              </p>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/services">
                    Explore Our Services
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold text-primary">50+</div>
                  <div className="mt-2 text-sm text-muted-foreground">Verified Centers</div>
                </div>
                <div className="bg-muted rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold text-primary">500+</div>
                  <div className="mt-2 text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="bg-muted rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold text-primary">24/7</div>
                  <div className="mt-2 text-sm text-muted-foreground">Support</div>
                </div>
                <div className="bg-muted rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold text-primary">100%</div>
                  <div className="mt-2 text-sm text-muted-foreground">Transparency</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-primary to-[#0B5E46] rounded-2xl p-8 lg:p-10 text-white"
            >
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-white/80 leading-relaxed">
                To simplify access to typing and government-related services in Dubai 
                by connecting customers with trusted, verified typing centers. We aim 
                to make every documentation process transparent, efficient, and stress-free.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-muted rounded-2xl p-8 lg:p-10"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To become the most trusted typing services platform in the UAE, 
                recognized for reliability, transparency, and exceptional customer 
                experience. We envision a future where accessing government services 
                is as easy as a few clicks.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
              What We Stand For
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do at LetaaX.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-background rounded-xl p-6 text-center border border-border"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-secondary mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why LetaaX */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Why LetaaX
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
                Built for Dubai&apos;s Diverse Community
              </h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Dubai is home to millions of expats who need reliable typing and 
                documentation services. We understand the challenges you face with 
                language barriers, complex processes, and finding trustworthy service providers.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                LetaaX was created to solve these problems. We&apos;ve built a platform 
                that vets every typing center, ensures transparent pricing, and provides 
                you with direct communication channels. Your satisfaction is our priority.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="bg-secondary/50 rounded-2xl p-8 border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Community-First</h3>
                    <p className="text-sm text-muted-foreground">Built for Dubai&apos;s residents</p>
                  </div>
                </div>
                <blockquote className="text-foreground italic">
                  &ldquo;LetaaX made my visa renewal process so much easier. I found a 
                  reliable typing center within minutes and the whole experience was 
                  transparent and professional.&rdquo;
                </blockquote>
                <p className="mt-4 text-sm text-muted-foreground">
                  — Satisfied Customer, Dubai
                </p>
              </div>
            </motion.div>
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
              Ready to Experience the Difference?
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who trust LetaaX for their typing needs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="secondary" size="lg" asChild>
                <Link href="/contact">
                  Get Started Today
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-white/30 text-white hover:bg-white/10 bg-transparent">
                <Link href="/how-it-works">
                  Learn How It Works
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
