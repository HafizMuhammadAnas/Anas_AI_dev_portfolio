 // src/pages/About.jsx
import React from 'react'
import Layout from './shared/Layout'
import ProfileCard from './about/ProfileCard'
import TechStack from './about/TechStack'
import AIMLExpertise from './about/AIMLExpertise'
import Education from './about/Education'
import LanguageSkills from './about/LanguageSkills'
// import ExperienceTimeline from './ExperienceTimeline'
import CTASection from './about/CTASection'

const About = () => {
  return (
    <Layout>
    <div className="min-h-screen px-4 py-8 md:px-12 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Page Heading */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            Solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Architect</span>
          </h1>
          <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">
            Crafting intelligent systems that push the boundaries of what's possible with AI
          </p>
        </div>

        {/* Profile Card */}
        <ProfileCard />

        {/* Technical Stack */}
        <TechStack />

        {/* AI & ML Expertise */}
        <AIMLExpertise />

        {/* Education & Certifications */}
        <Education />

        {/* Language Skills */}
        <LanguageSkills />

        {/* <ExperienceTimeline /> */}

        {/* CTA Section */}
        <CTASection />
      </div>
    </div>
    </Layout>
  )
}

export default About
