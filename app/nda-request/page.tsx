"use client"
import { motion } from "framer-motion"
import type React from "react"

import { Shield, FileLock, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import { useState } from "react"
import AnimatedSection from "@/components/animated-section"
import AnimatedCard from "@/components/animated-card"
import HeroSection from "@/components/hero-section"

interface FormData {
  name: string
  company: string
  email: string
  message: string
}

interface ApiResponse {
  success: boolean
  message?: string
}

export default function NdaRequestPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")

  const handleNDARequest = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const formData = new FormData(event.currentTarget)
      const data: FormData = {
        name: formData.get("name") as string,
        company: formData.get("company") as string,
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
          message: `NDA Request from ${data.name} (${data.company})\n\nProject Overview:\n${data.message}`,
          subject: "NDA Request",
        }),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setStatusMessage(
          "Your NDA request has been submitted successfully. We will send you our standard mutual NDA within 24 hours.",
        )
        // Reset form
        ;(event.target as HTMLFormElement).reset()
      } else {
        throw new Error("Failed to submit request")
      }
    } catch (error) {
      setSubmitStatus("error")
      setStatusMessage(
        "There was an error submitting your request. Please try again or contact us directly at info@brexe.com.",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const features = [
    {
      icon: Shield,
      title: "Mutual Protection",
      description: "Our standard NDA protects both parties' confidential information equally.",
    },
    {
      icon: FileLock,
      title: "Industry Standard",
      description: "We use legally vetted, comprehensive NDAs that meet industry best practices.",
    },
    {
      icon: CheckCircle,
      title: "Quick Turnaround",
      description: "Receive your NDA within 24 hours of submitting this request.",
    },
  ]

  const process = [
    {
      step: "1",
      title: "Submit Your Request",
      description: "Fill out the form with your details and a brief, non-confidential overview of your project.",
    },
    {
      step: "2",
      title: "Receive & Review",
      description: "We will send our standard mutual NDA to your email for you and your legal team to review.",
    },
    {
      step: "3",
      title: "Secure Discussion",
      description: "Once the NDA is executed, we can schedule a secure call to discuss your project in full detail.",
    },
  ]

  return (
    <div className="pt-17">
      <HeroSection
        backgroundImage="https://img.freepik.com/free-photo/handshake-businessmen_1098-742.jpg?t=st=1752750209~exp=1752753809~hmac=6defbc6a5c93b50a6513ed1417d8736d020f2d8668ce3193c4a5b0346ad42ba0&w=996"
        title="Confidential Discussions"
        description="We are committed to protecting your intellectual property. Let's establish a formal confidentiality agreement before we dive deep."
        height="md"
      />

      {/* Introduction Section */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <FileLock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Non-Disclosure Agreement</h1>
                <p className="text-sm text-gray-500">Protecting your intellectual property</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              At BREXE, we frequently work with sensitive information, proprietary technology, and valuable intellectual
              property. Our reputation is built on trust, and that begins with robust information security. We provide a
              standard Mutual Non-Disclosure Agreement (NDA) to ensure that any information you share with us is legally
              protected, allowing for open, productive discussions about your most ambitious projects.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Our NDA Process</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We've streamlined our confidentiality process to be both comprehensive and efficient.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Process Section */}
      <AnimatedSection className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple 3-Step Process</h2>
            <p className="text-lg text-gray-600">Getting your NDA in place is straightforward and quick.</p>
          </div>
          <div className="space-y-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-blue-600 text-white font-bold text-lg">
                    {item.step}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 flex-1 shadow-sm border border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Form Section */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Your NDA</h2>
            <p className="text-lg text-gray-600">Your information will be used solely to initiate the NDA process.</p>
          </div>

          <AnimatedCard>
            <form onSubmit={handleNDARequest} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed"
                  />
                </motion.div>
              </div>
              <motion.div whileFocus={{ scale: 1.02 }}>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Business Email *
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
                  Brief Project Overview (Non-Confidential) *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none disabled:bg-gray-50 disabled:cursor-not-allowed"
                  placeholder="e.g., 'Developing an AI-powered logistics platform' or 'Exploring a secure IoT solution for industrial monitoring'."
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
                    Submitting Request...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Request NDA
                  </>
                )}
              </motion.button>
            </form>
          </AnimatedCard>
        </div>
      </AnimatedSection>

      {/* Footer Notice */}
      <AnimatedSection className="py-8 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-gray-500">
              All NDA requests are processed securely and confidentially. We typically respond within 24 hours during
              business days.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
