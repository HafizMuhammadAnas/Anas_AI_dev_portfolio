// src/components/about/AIMLExpertise.jsx
import React from 'react'
import {
  Bot,
  Image as ImageIcon,
  BrainCircuit,
  Workflow,
  Building2,
  Users,
} from 'lucide-react'

const expertiseAreas = [
  {
    title: 'Agentic AI & LLMs',
    icon: <Bot className="w-6 h-6 text-purple-500" />,
    description:
      'LangChain, LangGraph, AutoGen, CrewAI, OpenAI and Anthropic APIs, RAG, MCP servers, prompt engineering, and multi-agent orchestration for enterprise workflows.',
  },
  {
    title: 'AI Pipelines & Search',
    icon: <BrainCircuit className="w-6 h-6 text-blue-500" />,
    description:
      'PaddleOCR, auto qualification generation, dynamic report generation, document indexing, and Azure Cognitive Search for operational automation.',
  },
  {
    title: 'Project Leadership',
    icon: <Users className="w-6 h-6 text-amber-500" />,
    description:
      'Technical project lead responsibilities: end-to-end delivery, stakeholder management, business domain analysis, and team mentoring on large multi-system programs.',
  },
  {
    title: 'ML, NLP & Computer Vision',
    icon: <ImageIcon className="w-6 h-6 text-pink-500" />,
    description:
      'TensorFlow, PyTorch, scikit-learn, Hugging Face, spaCy, NLTK, OpenCV, YOLOv8, Detectron2, embeddings, ChromaDB, and FAISS.',
  },
  {
    title: 'MLOps & Cloud',
    icon: <Workflow className="w-6 h-6 text-yellow-500" />,
    description:
      'AWS, GCP, Azure (OpenAI, Functions, Storage, Search), Docker, Kubernetes, MLflow, CI/CD, and REST APIs.',
  },
  {
    title: 'Industry delivery',
    icon: <Building2 className="w-6 h-6 text-green-500" />,
    description:
      'Government TVET platforms (NAVTTC), enterprise agentic automation, precision agriculture with GEE, CRM on Azure, and education-focused AI.',
  },
]

const AIMLExpertise = () => {
  return (
    <section className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border dark:border-zinc-700 p-6 md:p-8">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 max-w-3xl">
        Core technical skills align with my resume: DeepLearning.AI specializations plus production work in
        agents, vision, geospatial ML, and MLOps.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {expertiseAreas.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-4 bg-zinc-100 dark:bg-zinc-800 p-5 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div className="p-2 bg-white dark:bg-zinc-700 rounded-md shadow">{item.icon}</div>
            <div>
              <h3 className="font-semibold text-md">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AIMLExpertise
