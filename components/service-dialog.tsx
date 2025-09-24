"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle } from "lucide-react"
import Link from "next/link"

interface ServiceDialogProps {
  isOpen: boolean
  onClose: () => void
  service: {
    title: string
    description: string
    features: string[]
    image: string
    details: string[]
    technologies: string[]
  }
}

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  delay?: number
  onClick?: () => void
}

export default function ServiceDialog({ isOpen, onClose, service }: ServiceDialogProps) {
  const AnimatedCard = ({ children, className = "", delay = 0, onClick }: AnimatedCardProps) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
        transition={{ duration: 0.6, delay }}
        viewport={{ once: true }}
        onClick={onClick}
        className={`bg-white rounded-lg border border-gray-200 p-6 transition-all duration-300 ${className}`}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto modal-scroll bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with Image */}
            <div className="relative h-64 overflow-hidden rounded-t-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              <div className="absolute inset-0 bg-black/40" />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-6 left-6 text-white">
                <h2 className="text-3xl font-bold mb-2">{service.title}</h2>
                <p className="text-lg text-gray-200">{service.description}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 text-white">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Features */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start"
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-200">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Details */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">What We Deliver</h3>
                  <ul className="space-y-3">
                    {service.details.map((detail, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index + service.features.length) * 0.1 }}
                        className="flex items-start"
                      >
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                        <span className="text-gray-200">{detail}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Technologies & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-gray-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              {/* <div className="mt-8 text-center">
                <Link href="/services" className="inline-block">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Get Started with This Service
                </motion.button>
                </Link>
              </div> */}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
