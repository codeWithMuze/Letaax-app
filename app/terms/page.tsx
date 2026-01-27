"use client"

import { motion } from "framer-motion"

export default function TermsPage() {
  return (
    <div className="pt-20 lg:pt-24">
      <section className="py-16 lg:py-20 bg-gradient-to-br from-secondary via-background to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              Terms & Conditions
            </h1>
            <p className="mt-4 text-muted-foreground">
              Last updated: January 2026
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="prose prose-gray max-w-none"
          >
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using LetaaX, you agree to be bound by these Terms & Conditions. 
                  If you do not agree to these terms, please do not use our platform.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">2. Platform Description</h2>
                <p className="text-muted-foreground leading-relaxed">
                  LetaaX is a technology platform that connects users with licensed typing centers 
                  in Dubai. We facilitate the connection between customers seeking typing services 
                  and verified typing centers. LetaaX does not directly provide typing services, 
                  process government applications, or guarantee government approvals.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">3. User Responsibilities</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Users of LetaaX agree to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Use the platform only for lawful purposes</li>
                  <li>Not misrepresent their identity or intentions</li>
                  <li>Respect the terms agreed upon with typing centers</li>
                  <li>Pay for services as agreed with typing centers</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">4. Service Providers</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Typing centers listed on our platform are independent service providers. 
                  While we verify their credentials, LetaaX is not responsible for the quality, 
                  accuracy, or timeliness of services provided by these typing centers. 
                  Any disputes regarding services should be resolved directly with the typing center.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">5. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  LetaaX shall not be liable for any direct, indirect, incidental, or consequential 
                  damages arising from the use of our platform or services provided by typing centers. 
                  We do not guarantee the approval of any government applications or the outcome of 
                  any typing services.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">6. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on the LetaaX platform, including logos, text, and design, is the 
                  property of LetaaX and protected by intellectual property laws. Users may not 
                  copy, modify, or distribute our content without prior written consent.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">7. Modifications</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these Terms & Conditions at any time. 
                  Continued use of the platform after changes constitutes acceptance of the 
                  modified terms.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">8. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms & Conditions are governed by the laws of the United Arab Emirates. 
                  Any disputes shall be subject to the exclusive jurisdiction of the courts in Dubai.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">9. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms & Conditions, please contact us via WhatsApp 
                  or email at info@letaax.ae.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
