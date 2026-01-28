"use client"

import { motion } from "framer-motion"
import { Clock, Languages, HelpCircle, Search } from "lucide-react"

const problems = [
  {
    icon: Clock,
    title: "Multiple Visits Required",
    description: "Wasting hours visiting different typing centers just to complete simple paperwork.",
  },
  {
    icon: Languages,
    title: "Language & Legal Complexity",
    description: "Navigating Arabic documents and legal requirements without proper guidance.",
  },
  {
    icon: HelpCircle,
    title: "No Price Clarity",
    description: "Hidden fees and inconsistent pricing across different typing centers.",
  },
  {
    icon: Search,
    title: "No Status Tracking",
    description: "Uncertainty about application status with no way to track progress.",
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

export function ProblemSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted">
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
            The Challenge
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-foreground text-balance">
            Typing Services Shouldn&apos;t Be This Hard
          </h2>
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
            Expats and residents in Dubai face common frustrations when dealing with typing centers and government services.
          </p>
        </motion.div>

        {/* Problems Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.title}
              variants={itemVariants}
              className="bg-background rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-destructive/10 flex items-center justify-center mb-5">
                <problem.icon className="w-7 h-7 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {problem.title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
