"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Brain, Shield, Globe, Code, Blocks, Rocket, Users, Building, Award, Zap } from "lucide-react"
import AnimatedSection from "@/components/animated-section"
import AnimatedCard from "@/components/animated-card"
import HeroSection from "@/components/hero-section"

const services = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "Smart automation, behavior models, and intelligent interaction systems.",
  },
  {
    icon: Globe,
    title: "Internet of Things (IoT)",
    description: "Connected platforms, real-time device sync, and smart architecture.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Secure systems, encrypted flows, and privacy-first engineering.",
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Scalable, cloud-native, enterprise-ready platforms and solutions.",
  },
  {
    icon: Blocks,
    title: "Blockchain Systems",
    description: "Decentralized logic, smart contracts, and verifiable data layers.",
  },
  {
    icon: Rocket,
    title: "Innovation Lab",
    description: "Applied R&D, prototyping, and intellectual property development.",
  },
]

const whyBrexe = [
  {
    icon: Building,
    title: "Italian-based IP",
    desc: "Software powerhouse with Italian heritage and European standards",
  },
  {
    icon: Zap,
    title: "Real-world Focus",
    desc: "Focused on solving actual business challenges with proven results",
  },
  {
    icon: Award,
    title: "Innovation-first",
    desc: "Cutting-edge approach with global reach and local expertise",
  },
  {
    icon: Users,
    title: "Open Collaboration",
    desc: "Ready for strategic partnerships and long-term relationships",
  },
]

const stats = [
  { number: "10+", label: "Projects Delivered" },
  { number: "5+", label: "Countries Served" },
  { number: "99+", label: "Client Satisfaction" },
  { number: "24/7", label: "Support Available" },
]

export default function HomePage() {
  return (
    <div className="pt-17">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="https://img.freepik.com/free-photo/ai-biometric-technology-fingerprint-cyber-security_53876-129782.jpg?t=st=1752753499~exp=1752757099~hmac=778dee5d19d2efb92ab21ad684e57a84e9ec9e376b95064cc07a0e629a9503d7&w=996"
        title="Empowering the Future of Technology"
        description="We design, build, and scale world-class solutions in software, AI, cybersecurity, and smart systems."
        subtitle="Built in Italy. Engineered for the world."
        height="full"
        darkness={40}
      >

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center w-full px-8 py-4 border-2 border-blue-600 hover:border-white bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/services"
              className="inline-flex items-center justify-center w-full px-8 py-4 border-2 border-white hover:border-blue-600 text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-colors duration-200"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>
      </HeroSection>

      {/* Stats Section */}
      {/* <AnimatedSection className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection> */}

      {/* What We Do Section */}
      <AnimatedSection className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">What We Do</h2>
              <p className="text-lg text-gray-600 mb-6">
                At BREXE, we merge advanced software engineering with deep tech innovation to solve global challenges.
                Our work spans across multiple industries - from AI and automation to secure infrastructure and
                next-generation platforms.
              </p>
              <p className="text-lg text-gray-600">
                Whether powering smart cities, enabling seamless digital trust, or building privacy-focused systems - we
                architect future-ready solutions that scale with your business.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.02 }} className="relative h-96 rounded-lg overflow-hidden">
              <div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage:"url(https://brexe-public-bucket.s3.eu-north-1.amazonaws.com/brxinte.png)",
  }}
/>







              {/* <div className="absolute inset-0 bg-black/20" /> */}
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Core Focus Areas */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Core Focus Areas</h2>
            <p className="text-xl text-gray-600">
              Our core verticals combine software precision with real-world adaptability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedCard key={service.title} delay={index * 0.1}>
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 text-gray-700 rounded-lg mb-4"
                  >
                    <service.icon size={24} />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Mission Section with Image */}
      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative h-96 rounded-lg overflow-hidden order-2 lg:order-1"
            >
              <div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage:
      "url(https://img.freepik.com/free-photo/business-hands-joined-together-teamwork_53876-163991.jpg?t=st=1751986588~exp=1751990188~hmac=7551324667191f9cb3b75e23ec6c3bc713ec33e38fd5e427279b9d6dc97570f7&w=826)",
  }}
/>



              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                To build resilient, intelligent, and scalable solutions that make technology more human, more secure,
                and more powerful - one line of code at a time.
              </p>
              <p className="text-lg text-gray-600">
                We believe in creating technology that not only solves today's problems but anticipates tomorrow's
                challenges, ensuring our clients stay ahead in an ever-evolving digital landscape.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Why BREXE Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Why BREXE?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyBrexe.map((item, index) => (
              <AnimatedCard key={item.title} delay={index * 0.1}>
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 text-gray-700 rounded-lg mb-4"
                  >
                    <item.icon size={24} />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Let's Collaborate</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            We work with enterprises, startups, government partners, and research institutions to bring innovative
            solutions to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Let's Talk
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}