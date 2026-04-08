'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="text-center p-10 bg-gray-100">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-4"
      >
        Bem-vindo ao Sabor & Arte
      </motion.h2>
      <p>Uma experiência gastronômica única</p>
    </section>
  )
}
