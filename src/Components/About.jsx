import React from 'react'
import Layout from './shared/Layout'
import ProfileCard from './about/ProfileCard'
import TechStack from './about/TechStack'
import AIMLExpertise from './about/AIMLExpertise'
import Education from './about/Education'
import LanguageSkills from './about/LanguageSkills'
import CTASection from './about/CTASection'

const SectionShell = ({ kicker, title, description, children, className = '' }) => (
  <section className={`scroll-mt-24 ${className}`}>
    {kicker && (
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-600 dark:text-purple-400 mb-2">
        {kicker}
      </p>
    )}
    {title && (
      <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight mb-1">{title}</h2>
    )}
    {description && (
      <p className="text-sm text-muted-foreground max-w-2xl mb-6">{description}</p>
    )}
    {children}
  </section>
)

const About = () => {
  return (
    <Layout>
      <div className="min-h-screen px-4 py-10 md:px-12 text-gray-900 dark:text-white transition-colors duration-300">
        <div className="max-w-6xl mx-auto space-y-14 md:space-y-20">
          <header className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              About{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                me
              </span>
            </h1>
            <p className="mt-3 text-base text-muted-foreground">
              Technical Project Lead and AI/ML Engineer — agentic AI, RAG, government-scale platforms, and MLOps.
            </p>
          </header>

          <SectionShell
            kicker="Overview"
            title="Profile"
            description="Who I am, how I work, and what I optimize for: stakeholder alignment, architecture, and measurable outcomes."
          >
            <ProfileCard />
          </SectionShell>

          <SectionShell
            kicker="Expertise"
            title="What I focus on"
            description="Agentic AI, automation pipelines, ML/CV, MLOps, and national-scale platform delivery."
          >
            <AIMLExpertise />
          </SectionShell>

          <SectionShell
            kicker="Stack"
            title="Technical stack"
            description="Tools and platforms I use in production. Listed skills reflect real project use — not self-rated percentages."
          >
            <TechStack />
          </SectionShell>

          <Education />

          <LanguageSkills />

          <CTASection />
        </div>
      </div>
    </Layout>
  )
}

export default About
