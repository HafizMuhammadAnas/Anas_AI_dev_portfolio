// src/components/about/CTASection.jsx
import React from 'react'
import { Link } from 'react-router-dom'

const CTASection = () => {
  return (
    <section className="mt-16 bg-zinc-100 dark:bg-zinc-900 rounded-2xl border dark:border-zinc-700 p-8 text-center shadow">
      <h2 className="text-2xl font-bold mb-3">Let’s work together</h2>
      <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-6">
        I’m always open to collaborating on projects where AI can make a real difference — whether it’s revolutionizing agriculture, creating intelligent assistants, or building scalable AI platforms.
Let’s connect and turn ideas into impactful solutions.
      </p>
      <Link
        to="/contact"
        className="inline-block bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-medium transition hover:scale-105"
      >
        Get in Touch
      </Link>
    </section>
  )
}

export default CTASection
