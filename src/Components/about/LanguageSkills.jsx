import React from 'react'
import { Globe } from 'lucide-react'

const LanguageSkills = () => {
  const languages = [
    {
      language: 'Urdu',
      proficiency: 'Native',
    },
    {
      language: 'English',
      proficiency: 'Professional Proficiency',
    },
  ]

  return (
    <section>
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
        <div className="flex items-center gap-3 mb-5">
          <Globe className="w-6 h-6 text-purple-500 shrink-0" />
          <div>
            <h2 className="text-xl font-semibold text-foreground">Languages</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Communication for global teams and stakeholders
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {languages.map((lang) => (
            <div
              key={lang.language}
              className="border border-border rounded-xl p-4 bg-zinc-50/50 dark:bg-zinc-900/40"
            >
              <h3 className="font-semibold text-foreground">{lang.language}</h3>
              <p className="text-sm text-muted-foreground mt-1">{lang.proficiency}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LanguageSkills
