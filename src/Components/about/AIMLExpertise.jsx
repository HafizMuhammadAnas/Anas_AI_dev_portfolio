// AIMLExpertise.jsx

// import { cn } from "../../lib/utils"


// import { motion } from 'framer-motion'
// import { FaRobot, FaCogs, FaBrain, FaDatabase, FaRocket, FaProjectDiagram } from 'react-icons/fa'

// const expertiseAreas = [
//   {
//     icon: <FaRobot size={24} />, title: 'Large Language Models',
//     technologies: ['GPT', 'BERT', 'T5'],
//     achievements: [
//       'Fine-tuned custom LLMs',
//       'Integrated LLMs into production apps',
//       'Prompt optimization for better reasoning'
//     ]
//   },
//   {
//     icon: <FaCogs size={24} />, title: 'Transformer Architecture',
//     technologies: ['Attention', 'Encoder-Decoder', 'Positional Encoding'],
//     achievements: [
//       'Custom transformer modules for search',
//       'Explainable AI outputs via attention maps'
//     ]
//   },
//   {
//     icon: <FaBrain size={24} />, title: 'Generative AI & GANs',
//     technologies: ['StyleGAN', 'VQGAN', 'Diffusion Models'],
//     achievements: [
//       'Built GAN pipelines for image/video',
//       'Text-to-image generation using Diffusion'
//     ]
//   },
//   {
//     icon: <FaRocket size={24} />, title: 'MLOps & Model Deployment',
//     technologies: ['Docker', 'FastAPI', 'CI/CD'],
//     achievements: [
//       'Deployed models using CI/CD pipelines',
//       'Built model monitoring dashboards'
//     ]
//   },
//   {
//     icon: <FaDatabase size={24} />, title: 'Vector DBs & RAG',
//     technologies: ['Pinecone', 'Weaviate', 'ChromaDB'],
//     achievements: [
//       'RAG-based Q&A with embeddings',
//       'Combined search with summarization'
//     ]
//   },
//   {
//     icon: <FaProjectDiagram size={24} />, title: 'AI Agent Systems',
//     technologies: ['LangGraph', 'AutoGen', 'CrewAI'],
//     achievements: [
//       'Built multi-agent pipelines',
//       'Tool-using agents for real-world tasks'
//     ]
//   }
// ]

// export default function AIMLExpertise() {
//   return (
//     <section className="py-16">
//       <div className="container text-center space-y-4">
//         <h2 className="text-3xl sm:text-4xl font-bold">
//           AI & ML <span className="text-violet-500">Expertise</span>
//         </h2>
//         <p className="text-muted-foreground max-w-3xl mx-auto">
//           Specialized in cutting-edge AI technologies and modern machine learning architectures.
//         </p>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
//           {expertiseAreas.map((item, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               className="bg-muted/30 backdrop-blur rounded-2xl border border-border p-6 text-left shadow hover:shadow-md hover:border-primary"
//             >
//               <div className="flex items-center gap-3 mb-4 text-primary">
//                 {item.icon}
//                 <h3 className="text-lg font-semibold">{item.title}</h3>
//               </div>
//               <div className="flex flex-wrap gap-2 text-sm mb-3">
//                 {item.technologies.map((tech, i) => (
//                   <span
//                     key={i}
//                     className="bg-muted text-foreground px-2 py-1 rounded-full"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//               <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
//                 {item.achievements.map((point, i) => (
//                   <li key={i}>{point}</li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }


// src/components/about/AIMLExpertise.jsx
import React from 'react'
import {
  Bot,
  Image as ImageIcon,
  BrainCircuit,
  Workflow,
  Building2
} from 'lucide-react'

const expertiseAreas = [
  {
    title: 'Generative AI & NLP Solutions',
    icon: <Bot className="w-6 h-6 text-purple-500" />,
    description:
      'Designing and fine-tuning large language models for chatbots, educational assistants, and summarization tools. Applying prompt engineering to optimize outputs for specific business domains.',
  },
  {
    title: 'Computer Vision & Geospatial AI',
    icon: <ImageIcon className="w-6 h-6 text-pink-500" />,
    description:
      'Building models for crop classification, disease detection, and variety recognition using YOLOv8 and satellite imagery. Integrating AI with Google Earth Engine for large-scale agricultural insights.',
  },
  {
    title: 'End-to-End AI Pipelines',
    icon: <BrainCircuit className="w-6 h-6 text-blue-500" />,
    description:
      'Creating scalable ML workflows for both real-time and batch processing. Deploying AI models via REST APIs, cloud services, and containerized environments.',
  },
  {
    title: 'MLOps & Deployment',
    icon: <Workflow className="w-6 h-6 text-yellow-500" />,
    description:
      'Implementing CI/CD with Docker, FastAPI, and GitHub Actions. Deploying solutions on AWS, Azure, and other cloud platforms.',
  },
  {
    title: 'Industry Applications',
    icon: <Building2 className="w-6 h-6 text-green-500" />,
    description:
      'Delivering AI solutions in agriculture, education, CRM automation, and travel tech — transforming concepts into practical, impactful products.',
  },
]

const AIMLExpertise = () => {
  return (
    <section className="mt-10 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border dark:border-zinc-700 p-6">
      {/* Heading */}
      <h2 className="text-2xl font-bold mb-2">AI / ML Expertise</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Areas where I’ve focused in my journey
      </p>

      {/* Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {expertiseAreas.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-4 bg-zinc-100 dark:bg-zinc-800 p-5 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div className="p-2 bg-white dark:bg-zinc-700 rounded-md shadow">
              {item.icon}
            </div>
            <div>
              <h3 className="font-semibold text-md">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AIMLExpertise
