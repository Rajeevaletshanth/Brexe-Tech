"use client"
import { motion } from "framer-motion"
import type React from "react"

import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  ExternalLink,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  Users,
  Building,
  Globe,
} from "lucide-react"
import { useState } from "react"
import AnimatedSection from "@/components/animated-section"
import AnimatedCard from "@/components/animated-card"
import HeroSection from "@/components/hero-section"

interface FormData {
  name: string
  email: string
  message: string
}

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    value: "info@brexe.com",
    description: "For business inquiries",
    href: "mailto:info@brexe.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+39 351 4359 647",
    description: "Direct line",
    href: "tel:+393514359647",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Piazza Velasca 3, Milano 20122, Italy",
    description: "BREXE SRL Headquarters",
    href: "https://maps.google.com/?q=Piazza+Velasca+3,+Milano+20122,+Italy",
  },
]

const collaborationTypes = [
  {
    icon: Building,
    title: "Enterprises & OEMs",
    description: "Modernizing technology infrastructure and scaling operations",
    features: ["Digital Transformation", "Legacy System Modernization", "Enterprise Architecture"],
  },
  {
    icon: Users,
    title: "Founders & Startups",
    description: "Bringing innovative product ideas to market",
    features: ["MVP Development", "Technical Strategy", "Scalable Solutions"],
  },
  {
    icon: Globe,
    title: "Government & Research",
    description: "Solving complex challenges with secure, scalable solutions",
    features: ["Secure Systems", "Research Collaboration", "Public Sector Solutions"],
  },
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const formData = new FormData(event.currentTarget)
      const data: FormData = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        message: formData.get("message") as string,
      }

      const response = await fetch("https://api.brexe.com/bulk_email/simpleMail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          templateName: "NEW-EMAIL",
          sender: data.email,
          name: data.name,
          message: data.message,
          subject: "Contact Us",
        }),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setStatusMessage("Thank you for your message! We'll get back to you within 24 hours during business days.")
        // Reset form
        ;(event.target as HTMLFormElement).reset()
      } else {
        throw new Error("Failed to submit message")
      }
    } catch (error) {
      setSubmitStatus("error")
      setStatusMessage(
        "There was an error sending your message. Please try again or contact us directly at info@brexe.com.",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleNDARequest = () => {
    window.open("/nda-request", "_self")
  }

  const handleScheduleMeeting = () => {
    window.open("https://calendly.com/brexe", "_blank")
  }

  return (
    <div className="pt-17">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="https://img.freepik.com/free-photo/closeup-office-wired-telephone_53876-64737.jpg?t=st=1752751527~exp=1752755127~hmac=24609d5e0d491315c1c15e085389978b0568446a0a289b467e071ba9618e83e7&w=996"
        title="Contact Us"
        description="Whether you're exploring a partnership, seeking enterprise solutions, or interested in our innovation lab - we're ready to connect."
        height="md"
      />

      

      {/* Contact Methods */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-lg text-gray-600">Choose the method that works best for you</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow duration-300"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-xl mb-4"
                >
                  <method.icon className="w-6 h-6" />
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.title}</h3>
                <a
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : "_self"}
                  rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-blue-600 font-medium hover:text-blue-700 transition-colors duration-200 block mb-1"
                >
                  {method.value}
                </a>
                <p className="text-gray-600 text-sm">{method.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

{/* Introduction Section */}
      {/* <AnimatedSection className="py-16 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Let's Connect</h1>
                <p className="text-sm text-gray-500">Ready to discuss your next project</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              At BREXE, we believe great partnerships start with great conversations. Whether you're looking to
              transform your business with cutting-edge technology, need expert consultation, or want to explore
              innovative solutions, we're here to help you achieve your goals.
            </p>
          </div>
        </div>
      </AnimatedSection> */}

      {/* Contact Form */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
            <p className="text-lg text-gray-600">
              Ready to discuss your project? Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          <AnimatedCard>
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <motion.div whileFocus={{ scale: 1.02 }}>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed"
                />
              </motion.div>

              <motion.div whileFocus={{ scale: 1.02 }}>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed"
                />
              </motion.div>

              <motion.div whileFocus={{ scale: 1.02 }}>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none disabled:bg-gray-50 disabled:cursor-not-allowed"
                  placeholder="Tell us about your project, requirements, or how we can help you..."
                />
              </motion.div>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800"
                >
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="text-sm">{statusMessage}</p>
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800"
                >
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <p className="text-sm">{statusMessage}</p>
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className="w-full bg-blue-600 text-white font-semibold py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center disabled:bg-blue-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </AnimatedCard>
        </div>
      </AnimatedSection>

      {/* Collaboration Types */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Work With</h2>
            <p className="text-lg text-gray-600">
              We partner with organizations of all sizes across various industries
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collaborationTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <type.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{type.description}</p>
                <ul className="space-y-1">
                  {type.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* NDA and Meeting Section */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready for Deeper Discussions?</h2>
            <p className="text-lg text-gray-600">
              For confidential projects or detailed consultations, we offer secure communication channels.
            </p>
          </div>
          <div className="grid md:grid-cols-1 gap-8">
            {/* NDA Request */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Confidential Discussions</h3>
                <p className="text-gray-600 mb-6">
                  For sensitive project discussions, IP collaborations, or strategic partnerships requiring legal
                  protection.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNDARequest}
                  className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200"
                >
                  Request NDA
                  <ExternalLink className="ml-2 h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>

            {/* Schedule Meeting */}
            {/* <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Schedule a Call</h3>
                <p className="text-gray-600 mb-6">
                  Prefer to speak directly? Book a consultation call with our team to discuss your project in detail.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleScheduleMeeting}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Meeting
                </motion.button>
              </div>
            </motion.div> */}
          </div>
        </div>
      </AnimatedSection>

      {/* Footer Notice */}
      <AnimatedSection className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-gray-500">
              We typically respond to all inquiries within 24 hours during business days. For urgent matters, please
              call us directly.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
