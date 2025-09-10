import React from 'react'
import { companies } from '../../config/site'

const TrustedBy = () => {
  return (
    <section
      id="trusted"
      className="w-full py-12 sm:py-20 px-6 sm:px-12 lg:px-24 bg-white dark:bg-[#0B0B0F] transition-colors duration-300"
    >
      <h2 className="text-center text-gray-800 dark:text-gray-200 text-2xl sm:text-3xl font-semibold mb-10">
        Trusted by teams at
      </h2>
      <p> Collaborated with startups and research teams across agriculture, fintech, and enterprise AI — delivering production-ready solutions.</p><br></br>

      <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
        {companies.map((company, index) => (
          <div
            key={index}
            className="opacity-90 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
          >
            <img
              src={company.src}
              alt={company.name}
              className="h-10 sm:h-16 object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default TrustedBy
