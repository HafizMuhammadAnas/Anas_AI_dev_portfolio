// src/components/about/TechStack.jsx
import React, { useState } from 'react'

const skills = [
  { name: 'Deep Learning', category: 'Core AI & ML Skills', level: 95 },
  { name: 'Transfer Learning', category: 'Core AI & ML Skills', level: 95 },
  { name: 'Ensemble Learning', category: 'Core AI & ML Skills', level: 95 },
  { name: 'Generative Modeling (GPT models, AutoGen, LangChain)', category: 'Core AI & ML Skills', level: 95 },
  { name: 'Prompt Engineering', category: 'Core AI & ML Skills', level: 95 },
  { name: 'spaCy', category: 'NLP & Computer Vision', level: 95 },
  { name: 'NLTK', category: 'NLP & Computer Vision', level: 95 },
  { name: 'Gensim', category: 'NLP & Computer Vision', level: 95 },
  { name: 'Hugging Face', category: 'NLP & Computer Vision', level: 95 },
  { name: 'LangChain', category: 'NLP & Computer Vision', level: 95 },
  { name: 'OpenCV', category: 'NLP & Computer Vision', level: 95 },
  { name: 'YOLOv8', category: 'NLP & Computer Vision', level: 95 },
  { name: 'Detectron2', category: 'NLP & Computer Vision', level: 95 },
  { name: 'OpenAI APIs', category: 'NLP & Computer Vision', level: 95 },
  { name: 'Python', category: 'Programming & Data Analysis', level: 85 },
  { name: 'TensorFlow', category: 'Programming & Data Analysis', level: 85 },
  { name: 'PyTorch', category: 'Programming & Data Analysis', level: 85 },
  { name: 'Scikit-learn', category: 'Programming & Data Analysis', level: 85 },
  { name: 'Pandas', category: 'Programming & Data Analysis', level: 85 },
  { name: 'NumPy', category: 'Programming & Data Analysis', level: 85 },
  { name: 'Matplotlib', category: 'Programming & Data Analysis', level: 85 },
  { name: 'Seaborn', category: 'Programming & Data Analysis', level: 85 },
  { name: 'ETL Pipelines', category: 'Programming & Data Analysis', level: 85 },
  { name: 'AWS', category: 'Cloud & Deployment', level: 90 },
  { name: 'GCP', category: 'Cloud & Deployment', level: 90 },
  { name: 'Azure', category: 'Cloud & Deployment', level: 90 },
  { name: 'Docker', category: 'Cloud & Deployment', level: 90 },
  { name: 'Kubernetes', category: 'Cloud & Deployment', level: 90 },
  { name: 'RESTful APIs', category: 'Cloud & Deployment', level: 90 },
  { name: 'Flask', category: 'Cloud & Deployment', level: 90 },
  { name: 'Django', category: 'Cloud & Deployment', level: 90 },
  { name: 'FastAPI', category: 'Cloud & Deployment', level: 90 },
  { name: 'Git', category: 'Development Tools', level: 80 },
  { name: 'Jupyter Notebook', category: 'Development Tools', level: 80 },
  { name: 'Google Colab', category: 'Development Tools', level: 80 },
  { name: 'Visual Studio Code', category: 'Development Tools', level: 80 },
]

const categories = ['All','Core AI & ML Skills', 'NLP & Computer Vision','Programming & Data Analysis', 'Cloud & Deployment', 'Development Tools']

const TechStack = () => {
  const [active, setActive] = useState('All')

  const filteredSkills =
    active === 'All' ? skills : skills.filter(skill => skill.category === active)

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg border dark:border-zinc-700 p-6">
      {/* Heading */}
      <h2 className="text-2xl font-bold mb-2">Technical Stack</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        A refined blend of tools and technologies I’ve mastered.
      </p>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setActive(cat)}
            className={`px-4 py-1 rounded-full text-sm font-medium border ${
              active === cat
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent'
                : 'bg-zinc-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 border-zinc-300 dark:border-zinc-600'
            } transition`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSkills.map((skill, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-800 shadow-sm">
            <div className="flex justify-between mb-1">
              <span className="font-medium">{skill.name}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
            </div>
            <div className="w-full h-2 bg-zinc-300 dark:bg-zinc-600 rounded-full">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 mt-8 gap-4 text-center">
        {[
          { label: 'Projects Completed', value: '50+' },
          { label: 'Frameworks Used', value: '12+' },
          { label: 'Tooling Expertise', value: '15+' },
        ].map((stat, i) => (
          <div key={i} className="border-t pt-4 dark:border-zinc-700">
            <div className="text-xl font-bold">{stat.value}</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TechStack

