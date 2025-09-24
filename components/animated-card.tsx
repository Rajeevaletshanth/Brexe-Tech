"use client"

import type React from "react"
import { motion } from "framer-motion"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  delay?: number
  onClick?: () => void
}

export default function AnimatedCard({ children, className = "", delay = 0, onClick }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      onClick={onClick}
      // className={`bg-white rounded-lg border border-gray-200 p-6 transition-all duration-300 ${onClick ? "cursor-pointer" : ""} ${className}`}
      className={`bg-white rounded-lg border border-gray-200 transition-all duration-300 ${onClick ? "cursor-pointer" : ""} ${className.includes("p-") ? "" : "p-6"} ${className}`}
    >
      {children}
    </motion.div>
  )
}
