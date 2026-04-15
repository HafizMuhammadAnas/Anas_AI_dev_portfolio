// src/components/about/TechStack.jsx
import React, { useState } from 'react'
import { portfolioStats } from '../../config/site'

/** Mirrors resume CORE TECHNICAL SKILLS */
const skills = [
  { name: 'LangChain', category: 'Agentic AI & LLMs' },
  { name: 'LangGraph', category: 'Agentic AI & LLMs' },
  { name: 'AutoGen', category: 'Agentic AI & LLMs' },
  { name: 'CrewAI', category: 'Agentic AI & LLMs' },
  { name: 'OpenAI API', category: 'Agentic AI & LLMs' },
  { name: 'Anthropic', category: 'Agentic AI & LLMs' },
  { name: 'RAG', category: 'Agentic AI & LLMs' },
  { name: 'MCP Server', category: 'Agentic AI & LLMs' },
  { name: 'Prompt Engineering', category: 'Agentic AI & LLMs' },
  { name: 'Multi-Agent Orchestration', category: 'Agentic AI & LLMs' },
  { name: 'OCR (PaddleOCR)', category: 'AI Pipelines' },
  { name: 'Auto Qualification Generation', category: 'AI Pipelines' },
  { name: 'Auto Report Generation', category: 'AI Pipelines' },
  { name: 'Document Indexing', category: 'AI Pipelines' },
  { name: 'Azure Cognitive Search', category: 'AI Pipelines' },
  { name: 'Technical Project Lead', category: 'Project Leadership' },
  { name: 'End-to-End Project Delivery', category: 'Project Leadership' },
  { name: 'Stakeholder Management', category: 'Project Leadership' },
  { name: 'Business Domain Analysis', category: 'Project Leadership' },
  { name: 'Team Mentoring', category: 'Project Leadership' },
  { name: 'TensorFlow', category: 'ML & Deep Learning' },
  { name: 'PyTorch', category: 'ML & Deep Learning' },
  { name: 'Scikit-learn', category: 'ML & Deep Learning' },
  { name: 'Hugging Face Transformers', category: 'ML & Deep Learning' },
  { name: 'Transfer Learning', category: 'ML & Deep Learning' },
  { name: 'GANs', category: 'ML & Deep Learning' },
  { name: 'Reinforcement Learning', category: 'ML & Deep Learning' },
  { name: 'spaCy', category: 'NLP & Computer Vision' },
  { name: 'NLTK', category: 'NLP & Computer Vision' },
  { name: 'OpenCV', category: 'NLP & Computer Vision' },
  { name: 'YOLOv8', category: 'NLP & Computer Vision' },
  { name: 'Detectron2', category: 'NLP & Computer Vision' },
  { name: 'Embeddings', category: 'NLP & Computer Vision' },
  { name: 'ChromaDB', category: 'NLP & Computer Vision' },
  { name: 'FAISS', category: 'NLP & Computer Vision' },
  { name: 'AWS', category: 'MLOps & Cloud' },
  { name: 'GCP', category: 'MLOps & Cloud' },
  { name: 'Azure (OpenAI, Functions, Storage, Search)', category: 'MLOps & Cloud' },
  { name: 'Docker', category: 'MLOps & Cloud' },
  { name: 'Kubernetes', category: 'MLOps & Cloud' },
  { name: 'MLflow', category: 'MLOps & Cloud' },
  { name: 'CI/CD', category: 'MLOps & Cloud' },
  { name: 'REST APIs', category: 'MLOps & Cloud' },
  { name: 'IIS (Windows)', category: 'DevOps & Deployment' },
  { name: 'Plesk', category: 'DevOps & Deployment' },
  { name: 'Azure DevOps', category: 'DevOps & Deployment' },
  { name: 'GitHub', category: 'DevOps & Deployment' },
  { name: 'Git', category: 'DevOps & Deployment' },
  { name: 'Python', category: 'Backend & Databases' },
  { name: 'PHP', category: 'Backend & Databases' },
  { name: 'FastAPI', category: 'Backend & Databases' },
  { name: 'Flask', category: 'Backend & Databases' },
  { name: 'Django', category: 'Backend & Databases' },
  { name: 'MySQL', category: 'Backend & Databases' },
  { name: 'PostgreSQL', category: 'Backend & Databases' },
  { name: 'SQL Server', category: 'Backend & Databases' },
  { name: 'CouchDB', category: 'Backend & Databases' },
  { name: 'Navicat', category: 'Backend & Databases' },
  { name: 'MySQL Workbench', category: 'Backend & Databases' },
  { name: 'XAMPP', category: 'Backend & Databases' },
  { name: 'Pandas', category: 'Data & Analytics' },
  { name: 'NumPy', category: 'Data & Analytics' },
  { name: 'Matplotlib', category: 'Data & Analytics' },
  { name: 'Seaborn', category: 'Data & Analytics' },
  { name: 'ETL Pipelines', category: 'Data & Analytics' },
  { name: 'Google Earth Engine (GEE)', category: 'Data & Analytics' },
  { name: 'Geospatial Analysis', category: 'Data & Analytics' },
]

const categories = [
  'All',
  'Agentic AI & LLMs',
  'AI Pipelines',
  'Project Leadership',
  'ML & Deep Learning',
  'NLP & Computer Vision',
  'MLOps & Cloud',
  'DevOps & Deployment',
  'Backend & Databases',
  'Data & Analytics',
]

const TechStack = () => {
  const [active, setActive] = useState('All')

  const filteredSkills =
    active === 'All' ? skills : skills.filter((skill) => skill.category === active)

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border dark:border-zinc-700 p-6 md:p-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
              active === cat
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 border-zinc-200 dark:border-zinc-600 hover:border-purple-300 dark:hover:border-purple-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-5 list-none p-0 m-0"
        aria-label="Skills list"
      >
        {filteredSkills.map((skill) => (
          <li key={`${skill.category}-${skill.name}`}>
            <span className="flex h-full items-center rounded-lg border border-border bg-zinc-50/80 dark:bg-zinc-800/60 px-3 py-2.5 text-sm font-medium text-foreground leading-snug">
              {skill.name}
            </span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-border text-center">
        {[
          { label: 'Projects delivered', value: String(portfolioStats.projectsDelivered) },
          { label: 'Years experience', value: '4+' },
          { label: 'Focus areas', value: 'AI · CV · MLOps' },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-lg md:text-xl font-bold text-foreground">{stat.value}</div>
            <div className="text-[11px] md:text-xs text-muted-foreground mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TechStack
