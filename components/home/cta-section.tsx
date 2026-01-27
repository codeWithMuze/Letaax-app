"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ArabicPattern } from "@/components/arabic-pattern"

export function CTASection() {
  const whatsappLink = "https://wa.me/971500000000?text=Hi%20LetaaX%2C%20I%27d%20like%20to%20apply%20for%20a%20typing%20service."

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-primary to-[#0B5E46] relative overflow-hidden">
      {/* Arabic Pattern Background */}
      <ArabicPattern className="text-white" opacity={0.05} />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance">
            Ready to Get Started?
          </h2>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who trust LetaaX for their typing and 
            documentation needs in Dubai. Get connected with a verified typing center today.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              variant="secondary" 
              asChild 
              className="text-base px-8"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Apply / Enroll Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              asChild 
              className="text-base px-8 border-white/30 text-white hover:bg-white/10 bg-transparent"
            >
              <a href="/how-it-works">
                Learn How It Works
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
