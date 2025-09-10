// // src/components/about/ProfileCard.jsx
// import React from 'react'
// import { FaCheckCircle } from 'react-icons/fa'

// const ProfileCard = () => {
//   return (
//     <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border dark:border-zinc-700 p-6">
//       <div className="flex items-center space-x-4">
//         <div className="w-16 h-16 bg-purple-500 text-white flex items-center justify-center rounded-full font-bold text-xl">
//           AM
//         </div>
//         <div>
//           <h3 className="text-xl font-semibold">Muhammad Anas</h3>
//           <p className="text-sm text-gray-500 dark:text-gray-400">Senior AI Solution Architect</p>
//           <div className="flex items-center text-green-500 mt-1 text-sm">
//             <FaCheckCircle className="mr-1" />
//             Available for new projects
//           </div>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="flex items-center mt-6 space-x-4">
//         {['Vision', 'Expertise', 'Innovation'].map((tab, index) => (
//           <button
//             key={index}
//             className={`text-sm py-1 px-4 rounded-full font-medium ${
//               tab === 'Vision'
//                 ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
//                 : 'bg-zinc-200 dark:bg-zinc-700 text-gray-600 dark:text-gray-300'
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Description */}
//       <div className="mt-4 text-sm md:text-base text-gray-700 dark:text-gray-300">
//         I’m Muhammad Anas, an AI/ML Engineer with 3+ years of experience building real-world AI solutions that merge innovation with impact.
// My expertise spans Generative AI, NLP, and Computer Vision, with hands-on success in agriculture, education, CRM automation, and travel tech.
// From designing LLM-powered chatbots to deploying scalable geospatial analysis pipelines, I thrive in fast-paced environments where technology solves critical problems.
// Based in Lahore, I’m driven by a passion for using AI to turn data into actionable insights.
//       </div>

//       {/* Tags */}
//       <div className="mt-4 flex flex-wrap gap-2">
//         {['Strategic Planning', 'AI Innovation', 'Solution Architecture'].map((tag, idx) => (
//           <span
//             key={idx}
//             className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-zinc-800 dark:text-purple-400 border border-purple-300 dark:border-purple-600"
//           >
//             {tag}
//           </span>
//         ))}
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
//         {[
//           { title: 'AI Models Deployed', value: '25+' },
//           { title: 'Projects Delivered', value: '50+' },
//           { title: 'Years Experience', value: '4+' },
//           { title: 'Technologies Mastered', value: '20+' },
//         ].map((item, index) => (
//           <div key={index} className="text-center border-t pt-4 dark:border-zinc-700 border-zinc-200">
//             <div className="text-xl font-bold">{item.value}</div>
//             <div className="text-xs text-gray-600 dark:text-gray-400">{item.title}</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default ProfileCard




// src/components/about/ProfileCard.jsx
import React, { useState } from 'react'
import { FaCheckCircle } from 'react-icons/fa'

const tabContent = {
  Vision: `To design AI systems that bridge the gap between cutting-edge research and real-world impact — 
           focusing on sustainable solutions in agriculture, education, and enterprise automation. 
           My vision is to leverage AI as a transformative tool that empowers people and industries 
           rather than replacing them.`,

  Expertise: `Specialized in Generative AI, NLP, and Computer Vision with strong capabilities in MLOps 
              and cloud deployment. Skilled in building LLM-powered assistants, geospatial AI pipelines, 
              and large-scale data processing workflows. Proficient with TensorFlow, PyTorch, YOLOv8, 
              OpenCV, and cloud platforms like AWS, Azure, and Vercel.`,

  Innovation: `I thrive on exploring novel applications of AI — from AI-driven crop variety recognition 
               to smart CRM automation. I enjoy pushing boundaries by integrating emerging tech like 
               transformers, multimodal AI, and real-time inference systems into products that solve 
               high-impact problems.`,
}

const ProfileCard = () => {
  const [activeTab, setActiveTab] = useState('Vision')

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border dark:border-zinc-700 p-6">
      {/* Profile Header */}
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-purple-500 text-white flex items-center justify-center rounded-full font-bold text-xl">
          AM
        </div>
        <div>
          <h3 className="text-xl font-semibold">Muhammad Anas</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Senior AI Solution Architect
          </p>
          <div className="flex items-center text-green-500 mt-1 text-sm">
            <FaCheckCircle className="mr-1" />
            Available for new projects
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center mt-6 space-x-4">
        {Object.keys(tabContent).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm py-1 px-4 rounded-full font-medium transition-colors ${
              activeTab === tab
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'bg-zinc-200 dark:bg-zinc-700 text-gray-600 dark:text-gray-300 hover:bg-zinc-300 dark:hover:bg-zinc-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Dynamic Description */}
      <div className="mt-4 text-sm md:text-base text-gray-700 dark:text-gray-300">
        {tabContent[activeTab]}
      </div>

      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {['Strategic Planning', 'AI Innovation', 'Solution Architecture'].map(
          (tag, idx) => (
            <span
              key={idx}
              className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-zinc-800 dark:text-purple-400 border border-purple-300 dark:border-purple-600"
            >
              {tag}
            </span>
          )
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { title: 'AI Models Deployed', value: '25+' },
          { title: 'Projects Delivered', value: '50+' },
          { title: 'Years Experience', value: '4+' },
          { title: 'Technologies Mastered', value: '20+' },
        ].map((item, index) => (
          <div
            key={index}
            className="text-center border-t pt-4 dark:border-zinc-700 border-zinc-200"
          >
            <div className="text-xl font-bold">{item.value}</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {item.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProfileCard
