"use client"

import { motion } from "framer-motion"
import type React from "react"

interface HeroSectionProps {
  backgroundImage: string
  title: string
  subtitle?: string
  description?: string
  children?: React.ReactNode
  height?: "sm" | "md" | "lg" | "full"
  style?: React.CSSProperties
  darkness?: number
}

export default function HeroSection({
  backgroundImage,
  title,
  subtitle,
  description,
  children,
  height = "lg",
  style = {},
  darkness = 70,
}: HeroSectionProps) {
  const heightClasses = {
    sm: "min-h-[50vh]",
    md: "min-h-[60vh]",
    lg: "min-h-[80vh]",
    full: "min-h-screen",
  }

  return (
    <section className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden`}>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          ...style,
        }}
      />

      {/* Black overlay @ 20% */}
      <div className={`absolute inset-0 bg-black/${darkness}`} />

      {/* Optional extra darkening (you can adjust or remove this) */}
      {/* <div className="absolute inset-0 bg-black/50" /> */}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-lg md:text-xl text-gray-200 mb-4"
            >
              {subtitle}
            </motion.p>
          )}

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              className="text-lg md:text-xl text-gray-200 mb-8 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              {description}
            </motion.p>
          )}

          {children && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1 }}
            >
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
