import React, { useState } from 'react'
import { companies } from '../../config/site'

function PartnerLogo({ company }) {
  const [failed, setFailed] = useState(false)
  const showImage = company.logo && !failed

  return (
    <div className="flex h-14 w-[7.5rem] sm:h-16 sm:w-[8.5rem] shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 shadow-sm dark:border-zinc-600 dark:bg-zinc-100">
      {showImage ? (
        <img
          src={company.logo}
          alt={company.name}
          className="max-h-11 max-w-full object-contain object-center sm:max-h-12"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-sm font-bold tracking-tight text-zinc-600" aria-hidden>
          {company.abbr}
        </span>
      )}
    </div>
  )
}

const TrustedBy = () => {
  return (
    <section
      id="trusted"
      className="w-full py-10 sm:py-14 px-6 sm:px-12 lg:px-24 bg-zinc-50/80 dark:bg-[#0B0B0F] transition-colors duration-300 border-y border-zinc-200/80 dark:border-zinc-800"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center text-gray-900 dark:text-gray-100 text-2xl sm:text-3xl font-semibold tracking-tight">
          Trusted by teams at
        </h2>
        <p className="mt-3 text-center text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Collaborated with startups and research teams across agriculture, fintech, and enterprise AI — delivering production-ready solutions.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {companies.map((company) => (
            <div
              key={company.name}
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-700/90 bg-white/90 dark:bg-zinc-900/60 p-5 shadow-sm hover:shadow-md hover:border-blue-500/35 dark:hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="flex items-start gap-3">
                <PartnerLogo company={company} />
              </div>
              <div className="min-w-0 pt-0.5">
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base leading-snug">
                  {company.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {company.tagline}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedBy
