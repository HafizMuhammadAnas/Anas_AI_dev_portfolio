import React  from "react";
import Layout from './shared/Layout'
import Hero from './home/Hero'
import TrustedBy from './home/TrustedBy'
import ServicesGrid from './home/ServicesGrid'
import CodeShowcase from './home/CodeShowcase'
import ContactSection from './home/ContactSection'


const HeroSection = () => {
  return (
    <Layout>
      <div className="min-h-0 px-4 py-4 md:py-6 md:px-12 text-gray-900 dark:text-white transition-colors duration-300">
        <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
          {/* Page Heading */}
          <div className="text-center pt-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                Technical Project Lead
              </span>
              <span className="text-foreground"> · AI/ML Engineer</span>
            </h1>
            <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Agentic AI &amp; LLM systems · RAG pipelines · MLOps · Government &amp; enterprise delivery
            </p>
          </div>

          {/* Hero */}
          <Hero />

          {/* Service Gride */}
          <ServicesGrid />

          {/* CodeShowcase Section */}
          <CodeShowcase />

          {/* TrustedBy By */}
          <TrustedBy />

          {/* FeaturedProjects Section */}
          {/* <FeaturedProjects /> */}

          {/* ContactSection By */}
          <ContactSection />
          
        </div>
      </div>
    </Layout>
  )
}
export default HeroSection