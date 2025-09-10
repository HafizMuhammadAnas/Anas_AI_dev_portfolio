'use client'

import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { siteMeta } from '../../config/site'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-black py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          © {new Date().getFullYear()} Anas Hafeez. All rights reserved.
        </motion.p>

        <motion.div
          className="flex space-x-4 mt-4 md:mt-0"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <a
            href={siteMeta.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={siteMeta.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500"
          >
            <FaLinkedin size={20} />
          </a>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
