"use client"

import { motion } from "framer-motion"

export default function ItalianFlag() {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 h-1 flex"
    >
      <div className="flex-1 bg-green-600" />
      <div className="flex-1 bg-white" />
      <div className="flex-1 bg-red-600" />
    </motion.div>
  )
}
