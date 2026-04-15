'use client'

import { FaLinkedin } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { siteMeta } from '../../config/site'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-black py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
        <motion.div
          className="flex flex-col items-center md:items-start gap-1"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p>© {new Date().getFullYear()} {siteMeta.name}. All rights reserved.</p>
          <Link
            to="/contact"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Contact
          </Link>
        </motion.div>

        <motion.a
          href={siteMeta.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 md:mt-0 hover:text-blue-500"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          aria-label="LinkedIn profile"
        >
          <FaLinkedin size={22} />
        </motion.a>
      </div>
    </footer>
  )
}

export default Footer
