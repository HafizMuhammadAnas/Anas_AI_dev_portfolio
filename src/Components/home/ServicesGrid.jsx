import React from 'react'
import { motion } from 'framer-motion'
import { FaLaptopCode, FaCogs, FaRobot, FaGlobe } from 'react-icons/fa'
import { services as servicesData } from '../../config/site'

const ServicesGrid = () => {
  return (
    <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {servicesData.map((service, index) => (
          <motion.div
            key={index}
            className="bg-card border border-border p-6 rounded-2xl shadow hover:shadow-lg transition duration-300"
            initial={{opacity:0, y:16}}
            whileInView={{opacity:1, y:0}}
            viewport={{ once: true, amount: 0.2 }}
            transition={{duration:0.4, delay:index*0.05}}
            whileHover={{ y: -4 }}
          >
            <div className={`mb-4 ${service.iconColor}`}><FaLaptopCode className="text-3xl" /></div>
            <h3 className="text-lg font-semibold text-zinc-800 dark:text-white mb-2">
              {service.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default ServicesGrid