import React from 'react'
import { Globe } from 'lucide-react'

const LanguageSkills = () => {
  const languages = [
    {
      language: 'Urdu',
      proficiency: 'Mother Tongue',
      level: 'Native'
    },
    {
      language: 'English',
      proficiency: 'Professional Working',
      level: 'Fluent'
    }
  ]

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-foreground">Language </span>
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">Skills</span>
        </h2>
        <p className="text-muted-foreground">
          Communication skills for global collaboration
        </p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Globe className="w-6 h-6 text-purple-500" />
          <h3 className="text-xl font-semibold">Languages</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {languages.map((lang, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-foreground">{lang.language}</h4>
                <span className="text-sm text-muted-foreground">{lang.level}</span>
              </div>
              <p className="text-sm text-muted-foreground">{lang.proficiency}</p>
              <div className="mt-2 bg-muted rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: lang.level === 'Native' ? '100%' : '90%' }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LanguageSkills
