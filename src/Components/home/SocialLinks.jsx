import React from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa'
import { siteMeta, contactLinks } from '../../config/site'

const SocialLinks = () => {
  const socials = [
    {
      icon: FaLinkedin,
      href: siteMeta.socials.linkedin,
      label: 'LinkedIn',
      external: true,
    },
    {
      icon: FaWhatsapp,
      href: contactLinks.whatsapp,
      label: 'WhatsApp',
      external: true,
    },
    {
      icon: FaEnvelope,
      href: contactLinks.mailto,
      label: 'Email',
      external: false,
    },
  ]

  return (
    <motion.div
      className="flex gap-4 mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      {socials.map(({ icon: Icon, href, label, external }) => (
        <motion.a
          key={label}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={label}
          className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <Icon
            className={`text-xl text-gray-700 dark:text-gray-300 ${label === 'WhatsApp' ? 'text-green-600 dark:text-green-400' : ''}`}
          />
        </motion.a>
      ))}
    </motion.div>
  )
}

export default SocialLinks
