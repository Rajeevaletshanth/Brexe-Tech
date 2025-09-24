"use client"
import { motion } from "framer-motion"
import { FileText, Shield, Globe, Scale, AlertCircle, Mail } from "lucide-react"
import AnimatedSection from "@/components/animated-section"
import HeroSection from "@/components/hero-section"

export default function TermsOfServicePage() {
  const sections = [
    {
      id: "agreement",
      title: "Agreement to Terms",
      icon: Scale,
      content: `By accessing or using the BREXE SRL website (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of the terms, then you may not access the Service. These terms constitute a legally binding agreement between you and BREXE SRL.`,
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property Rights",
      icon: FileText,
      content: `The Service and its original content, features, and functionality are and will remain the exclusive property of BREXE SRL and its licensors. The Service is protected by copyright, trademark, and other laws of both Italy and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of BREXE SRL. This includes all content, software concepts, and proprietary methodologies described on this website.`,
    },
    {
      id: "acceptable-use",
      title: "Acceptable Use Policy",
      icon: AlertCircle,
      content: `You agree not to use the website for any purpose that is unlawful or prohibited by these Terms. You may not use the website in any manner that could damage, disable, overburden, or impair the website or interfere with any other party's use and enjoyment of the website. Prohibited activities include but are not limited to: unauthorized access attempts, distribution of malware, harassment of other users, or any activity that violates applicable laws.`,
    },
    {
      id: "liability",
      title: "Limitation of Liability",
      icon: Shield,
      content: `In no event shall BREXE SRL, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service. Our total liability shall not exceed the amount paid by you, if any, for accessing the Service.`,
    },
    {
      id: "disclaimer",
      title: "Service Disclaimer",
      icon: AlertCircle,
      content: `Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. The Service is provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement or course of performance. We do not warrant that the Service will be uninterrupted, secure, or error-free.`,
    },
    {
      id: "governing-law",
      title: "Governing Law & Jurisdiction",
      icon: Globe,
      content: `These Terms shall be governed and construed in accordance with the laws of Italy, without regard to its conflict of law provisions. All disputes arising from these Terms will be subject to the exclusive jurisdiction of the courts of Milan, Italy. Any legal action or proceeding relating to these Terms shall be brought exclusively in such courts.`,
    },
    {
      id: "modifications",
      title: "Modifications to Terms",
      icon: FileText,
      content: `We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion. Your continued use of the Service after any such changes constitutes acceptance of the new Terms.`,
    },
  ]

  return (
    <div className="pt-17">
      <HeroSection
        backgroundImage="https://img.freepik.com/free-photo/busy-professional-looking-businesspeople-writing_1150-1698.jpg?t=st=1752750140~exp=1752753740~hmac=54a73344ec401ac1ce7fc8331a6fc3b212c4f9b99a0423d2556d56db1dd7b7de&w=996"
        title="Terms of Service"
        description="Please read these terms and conditions carefully before using Our Service."
        height="md"
      />

      {/* Introduction Section */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Scale className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Legal Agreement</h1>
                <p className="text-sm text-gray-500">Last updated: July 17, 2025</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              This Terms of Service agreement ("Agreement") is a legal contract between you and BREXE SRL regarding your
              use of our website and services. By accessing or using our Service, you acknowledge that you have read,
              understood, and agree to be bound by these terms.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Terms Sections */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                    <section.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                      {index + 1}. {section.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed">{section.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Questions About These Terms?</h2>
                <p className="text-blue-100">We're here to help clarify any concerns you may have.</p>
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-6">
              <p className="text-blue-100 mb-4">
                If you have any questions about these Terms of Service, need clarification on any provisions, or require
                assistance with compliance, please don't hesitate to contact our legal team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:info@brexe.com"
                  className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200"
                >
                  <Mail className="w-4 h-4" />
                  info@brexe.com
                </a>
                <div className="text-blue-100 text-sm flex items-center">
                  We typically respond within 24 hours during business days.
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Footer Notice */}
      {/* <AnimatedSection className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} BREXE SRL. All rights reserved. These terms are governed by Italian law and
              subject to the jurisdiction of Milan courts.
            </p>
          </div>
        </div>
      </AnimatedSection> */}
    </div>
  )
}
