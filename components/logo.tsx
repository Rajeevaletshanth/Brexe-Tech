"use client"

import { motion } from "framer-motion"
import Link from "next/link"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  }

  return (
    <Link href="/" className={`inline-block ${className}`}>
      <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-start">
        <span
          className={`font-bold text-gray-900  tracking-wider text-3xl ${sizeClasses[size]}`}
          style={{ fontFamily: "SF Pro Display, system-ui, -apple-system, sans-serif" }}
        >
          BREXE
        </span>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-0.5 w-full flex mt-1"
        >
          <div className="flex-1 bg-green-600" />
          <div className="flex-1 bg-white border-t border-gray-300" />
          <div className="flex-1 bg-red-600" />
        </motion.div>
      </motion.div>
    </Link>
  )
}
