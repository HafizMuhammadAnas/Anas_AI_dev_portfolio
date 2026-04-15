import React from 'react'
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'
import TypingAnimation from './TypingAnimation'
import Particles from 'react-particles'
import { loadFull } from 'tsparticles'
import SocialLinks from './SocialLinks'

const Hero = () => {
  const particlesInit = async (engine) => {
    await loadFull(engine)
  }

  return (
    <section className="py-10 md:py-14 lg:py-16 flex flex-col justify-start items-start px-6 sm:px-12 lg:px-24 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 transition-colors duration-300 relative overflow-hidden rounded-2xl">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: { value: 'transparent' } },
          fpsLimit: 120,
          interactivity: {
            events: { onClick: { enable: true, mode: 'push' }, onHover: { enable: true, mode: 'repulse' } },
            modes: { push: { quantity: 4 }, repulse: { distance: 200, duration: 0.4 } }
          },
          particles: {
            color: { value: '#3b82f6' },
            links: { color: '#3b82f6', distance: 150, enable: true, opacity: 0.5, width: 1 },
            collisions: { enable: true },
            move: { direction: 'none', enable: true, outModes: { default: 'bounce' }, random: false, speed: 2, straight: false },
            number: { density: { enable: true, area: 800 }, value: 50 },
            opacity: { value: 0.5 },
            shape: { type: 'circle' },
            size: { value: { min: 1, max: 5 } }
          },
          detectRetina: true
        }}
        className="absolute inset-0"
      />
      <motion.div className="max-w-4xl relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8" initial={{opacity:0, y:24}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
        <div className="flex-1">
          <motion.p className="text-sm text-gray-600 dark:text-gray-400 mb-4" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.1}}>
            👋 Hi, my name is
          </motion.p>
          <TypingAnimation />
          <motion.h6 className="mt-2 text-xl font-semibold text-blue-600 dark:text-blue-400" initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:0.25, duration:0.5}}>
            Technical Project Lead&nbsp;&nbsp;|&nbsp;&nbsp;AI/ML Engineer&nbsp;&nbsp;|&nbsp;&nbsp;Agentic AI &amp; LLM Systems&nbsp;&nbsp;|&nbsp;&nbsp;RAG Pipelines&nbsp;&nbsp;|&nbsp;&nbsp;MLOps
          </motion.h6>
          <br />
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.35}}>
            Technical Project Lead and AI/ML Engineer with 4+ years, delivering production-grade AI systems and large-scale government technology platforms. Led end-to-end development of a 12-system digital infrastructure for NAVTTC — Pakistan&apos;s national vocational training authority — spanning qualification development, certification, LMS, and job placement. Expert in Agentic AI, LLM integration (OpenAI, Anthropic), RAG pipelines, and multi-agent orchestration (LangChain, LangGraph, AutoGen). Experienced across the full delivery lifecycle: stakeholder engagement, database architecture, AI pipeline engineering, DevOps, and cloud deployment on AWS, GCP, and Azure. Thrives in fast-paced environments leading cross-functional teams and driving measurable outcomes.
          </motion.p>
        </div>
        <motion.div className="flex-shrink-0" initial={{opacity:0, scale:0.8}} animate={{opacity:1, scale:1}} transition={{delay:0.4, duration:0.6}}>
          <img
            src="/profile.png"
            alt="Muhammad Anas — Technical Project Lead & AI/ML Engineer"
            className="w-48 h-48 rounded-full object-cover object-top shadow-2xl border-4 border-white dark:border-zinc-800"
          />
        </motion.div>
      </motion.div>

      <motion.ul className="mt-6 space-y-2 text-lg text-gray-700 dark:text-gray-300" initial="hidden" animate="show" variants={{hidden:{opacity:0}, show:{opacity:1, transition:{staggerChildren:0.08}}}}>
        {[
          'I architect agentic AI, RAG, and multi-agent systems for real enterprise and government workflows.',
          'I lead delivery on NAVTTC-scale platforms: MySQL architecture, AI pipelines (OCR, qualification automation, reporting), and DevOps.',
          'I engage stakeholders, mentor engineers, and ship outcomes across AWS, GCP, and Azure.',
        ].map((item)=> (
          <motion.li key={item} variants={{hidden:{opacity:0, y:6}, show:{opacity:1, y:0}}}>• {item}</motion.li>
        ))}
      </motion.ul>

      <motion.div className="mt-10 flex gap-3" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/projects"
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            View My Work
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link to="/contact" className="inline-block bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-zinc-800 dark:to-zinc-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">Contact</Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
