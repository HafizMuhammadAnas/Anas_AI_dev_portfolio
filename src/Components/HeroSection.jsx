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
      <div className="min-h-screen px-4 py-8 md:px-12 text-gray-900 dark:text-white transition-colors duration-300">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Page Heading */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold">
              AI/ML <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Engineer</span>
            </h1>
            <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">
             Turning Ideas into AI-Powered Solutions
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