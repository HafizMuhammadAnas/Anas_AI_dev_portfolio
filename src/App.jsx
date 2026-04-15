
import {ReactLenis} from 'lenis/react';
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP,ScrollTrigger);


// import Headers from './Components/Headers'
import ThemeToggle from './Components/ThemeToggle'
import { lazy, Suspense } from 'react'
import { Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion'

const HeroSection = lazy(() => import('./Components/HeroSection'))
const About = lazy(() => import('./Components/About'))
const ExperienceTimeline = lazy(() => import('./Components/ExperienceTimeline'))
const FeaturedProjects = lazy(() => import('./Components/FeaturedProjects'))
const Contact = lazy(() => import('./Components/Contact'))

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen bg-white dark:bg-[#0B0B0F]">
    <motion.div
      className="flex flex-col items-center gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <motion.p
        className="text-gray-600 dark:text-gray-400"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Loading...
      </motion.p>
    </motion.div>
  </div>
)

function App() {
  useGSAP(()=>{
    const elements=gsap.utils.toArray(".reveal-up");
    elements.forEach((element)=>{
      gsap.to(element,{

        ScrollTrigger:{
          trigger:element,
          scrub:true,
          start:'-200 bottom',
          end:"'bottom 80%"
        },
        y:0,
        opacity:1,
        duration:1,
        ease:"power2.Out",
      }
      )
    })

  })

  return (
    <div className="bg-white dark:bg-[#0B0B0F] text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
    {/* <Headers /> */}
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<HeroSection/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/experience" element={<ExperienceTimeline/>} />
        <Route path="/projects" element={<FeaturedProjects/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </Suspense>
    </div>
  )
}

export default App
