"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Eye, Scale } from "lucide-react"

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Verified Typing Centers Only",
    description: "Every typing center in our network is licensed and verified. We conduct thorough checks to ensure quality and reliability.",
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description: "LetaaX does not process government applications directly. We connect you with trusted centers who handle your documentation professionally.",
  },
  {
    icon: Scale,
    title: "Transparency-First Approach",
    description: "Clear pricing, honest timelines, and direct communication. No hidden fees, no surprises – just straightforward service.",
  },
]

export function TrustSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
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
            Why Trust Us
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-foreground text-balance">
            Built on Trust & Transparency
          </h2>
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
            LetaaX is committed to providing a trustworthy platform that prioritizes 
            your interests and ensures quality service delivery.
          </p>
        </motion.div>

        {/* Trust Points */}
        <div className="grid lg:grid-cols-3 gap-8">
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary mb-8">
                <point.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                {point.title}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 bg-secondary/50 rounded-xl p-6 lg:p-8 border border-border"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h4 className="text-xl font-semibold text-foreground mb-2">
                Important Disclosure
              </h4>
              <p className="text-base text-muted-foreground leading-relaxed">
                LetaaX is a technology platform that connects users with licensed typing centers. 
                We do not process government applications directly or guarantee government approvals. 
                All services are provided by independent, licensed typing centers who are responsible 
                for the quality and accuracy of their work.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
