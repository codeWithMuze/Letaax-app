"use client"

import { motion } from "framer-motion"
import { Shield, Smartphone, Users } from "lucide-react"

const solutions = [
  {
    icon: Smartphone,
    title: "Technology Platform",
    description: "LetaaX is a modern technology platform that simplifies how you access typing services in Dubai.",
  },
  {
    icon: Shield,
    title: "Verified Typing Centers",
    description: "We connect you only with licensed, verified typing centers that meet our quality standards.",
  },
  {
    icon: Users,
    title: "WhatsApp Communication",
    description: "Submit your request online and communicate directly with typing centers via WhatsApp.",
  },
]

export function SolutionSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-base font-semibold text-primary uppercase tracking-wider">
              The Solution
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-foreground text-balance">
              LetaaX Makes It Simple
            </h2>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              We bridge the gap between you and trusted typing centers, making government 
              documentation services accessible, transparent, and hassle-free.
            </p>

            <div className="mt-10 space-y-6">
              {solutions.map((solution, index) => (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-secondary flex items-center justify-center">
                    <solution.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {solution.title}
                    </h3>
                    <p className="mt-2 text-lg text-muted-foreground">
                      {solution.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-primary to-[#0B5E46] rounded-2xl p-8 lg:p-12 text-white overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative">
                <div className="text-base font-medium text-white/80 uppercase tracking-wider">
                  Why Choose LetaaX?
                </div>
                <h3 className="mt-4 text-3xl lg:text-4xl font-bold text-balance">
                  Trusted by hundreds of expats and businesses in Dubai
                </h3>
                <div className="mt-10 grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-4xl lg:text-5xl font-bold text-[#C9A24D]">50+</div>
                    <div className="mt-2 text-base text-white/80">Verified Centers</div>
                  </div>
                  <div>
                    <div className="text-4xl lg:text-5xl font-bold text-[#C9A24D]">500+</div>
                    <div className="mt-2 text-base text-white/80">Happy Customers</div>
                  </div>
                  <div>
                    <div className="text-4xl lg:text-5xl font-bold text-[#C9A24D]">24/7</div>
                    <div className="mt-2 text-base text-white/80">Support Available</div>
                  </div>
                  <div>
                    <div className="text-4xl lg:text-5xl font-bold text-[#C9A24D]">100%</div>
                    <div className="mt-2 text-base text-white/80">Transparency</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
