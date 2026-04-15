'use client'

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { siteMeta } from '../../config/site'

const emailSubject = encodeURIComponent('Portfolio inquiry')
const mailtoHref = `mailto:${siteMeta.socials.email}?subject=${emailSubject}`

const ContactSection = () => {
  return (
    <section id="contact" className="w-full py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Let’s Build Something Great Together
        </motion.h2>

        <motion.p
          className="text-gray-600 dark:text-gray-300 text-md mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Whether it’s AI automation, a generative chatbot, or a complete ML pipeline — I’m always open to new challenges.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Link
            to="/contact"
            className="inline-block px-6 py-3 rounded-full bg-blue-600 text-white dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 transition duration-300 font-medium text-sm"
          >
            Email me
          </Link>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 rounded-full border border-gray-300 dark:border-zinc-600 text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 transition duration-300 font-medium text-sm"
          >
            Phone, WhatsApp & LinkedIn
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection
