import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import Layout from './shared/Layout'
import { siteMeta, contact, contactLinks } from '../config/site'

const channels = [
  {
    key: 'email',
    title: 'Email',
    description: 'Best for detailed inquiries, CV, and project briefs.',
    value: siteMeta.socials.email,
    href: contactLinks.mailto,
    icon: Mail,
    action: 'Send email',
    external: false,
  },
  {
    key: 'phone',
    title: 'Phone',
    description: 'Call or text for a quick conversation.',
    value: contact.phoneDisplay,
    href: contactLinks.tel,
    icon: Phone,
    action: 'Call',
    external: false,
  },
  {
    key: 'whatsapp',
    title: 'WhatsApp',
    description: 'Message me on WhatsApp for fast replies.',
    value: contact.phoneDisplay,
    href: contactLinks.whatsapp,
    icon: null,
    IconBrand: FaWhatsapp,
    action: 'Open WhatsApp',
    external: true,
  },
  {
    key: 'linkedin',
    title: 'LinkedIn',
    description: 'Connect for roles, collaborations, and updates.',
    value: contactLinks.linkedin.replace(/^https?:\/\//, ''),
    href: contactLinks.linkedin,
    icon: Linkedin,
    action: 'View LinkedIn',
    external: true,
  },
]

const Contact = () => {
  return (
    <Layout>
      <div className="min-h-screen px-4 py-10 md:px-12 text-gray-900 dark:text-white transition-colors duration-300">
        <div className="max-w-3xl mx-auto space-y-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold">
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">touch</span>
            </h1>
            <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm md:text-base max-w-xl mx-auto">
              Reach out for AI consulting, technical leadership roles, or enterprise automation. I typically respond within one business day.
            </p>
            <p className="mt-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 shrink-0" />
              {contact.location}
            </p>
          </motion.div>

          <div className="grid gap-4">
            {channels.map((item, index) => {
              const Icon = item.icon
              const Brand = item.IconBrand
              return (
                <motion.a
                  key={item.key}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="group flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-purple-500/40 transition-all duration-300"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * index, duration: 0.4 }}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/15 to-pink-500/15 text-purple-600 dark:text-purple-400">
                    {Brand ? (
                      <Brand className="w-6 h-6 text-green-600 dark:text-green-400" aria-hidden />
                    ) : (
                      <Icon className="w-6 h-6" aria-hidden />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <h2 className="font-semibold text-foreground">{item.title}</h2>
                    <p className="text-sm text-muted-foreground mt-0.5">{item.description}</p>
                    <p className="text-sm font-medium text-foreground mt-2 truncate" title={item.value}>
                      {item.value}
                    </p>
                  </div>
                  <span className="self-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:underline shrink-0">
                    {item.action} →
                  </span>
                </motion.a>
              )
            })}
          </div>

        </div>
      </div>
    </Layout>
  )
}

export default Contact
