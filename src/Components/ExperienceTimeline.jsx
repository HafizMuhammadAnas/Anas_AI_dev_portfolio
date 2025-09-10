import { Briefcase, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';
// import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import Layout from './shared/Layout';

const experiences = [
  {
    title: 'AI Developer',
    company: 'E-Strats',
    achievements: [
      'Led development of EmpowerID Agent Service - microservices-based AI orchestration platform with 9 core services using Python, FastAPI, and .NET',
      'Architected AI Pipeline for Sales Automation integrating Azure Functions, Cognitive Search, and OpenAI for CRM data processing and guidance generation',
      'Developed MCP-Based AI Developer Assistant MVP using Python MCP server, ChromaDB RAG, and VS Code extension for code generation and modification',
      'Implemented vector search systems with Pinecone, ChromaDB, FAISS, and Azure AI Search for semantic retrieval and similarity matching',
      'Integrated LLMs (OpenAI GPT, Anthropic Claude) with LangChain for multi-provider AI capabilities and tool calling',
      'Built real-time communication features using WebSockets and REST APIs with OAuth2/OpenID Connect authentication',
      'Optimized system performance through Docker containerization, Redis caching, and horizontal scaling strategies',
      'Delivered enterprise-ready solutions with measurable impact: 30% reduction in development time, 60% decrease in manual analysis, and improved sales forecasting accuracy',
    ],
    type: 'April 2025 – Present',
    side: 'left',
    badgeColor: 'bg-sky-500',
  },
  {
    title: 'ML & Computer Vision Engineer',
    company: 'Farmdar',
    achievements: [
     'Developed AI-driven solutions for agriculture using ML, Computer Vision, and Geospatial Analysis.',
      'Designed and deployed scalable ML pipelines for crop classification, disease detection, and sowing date prediction.',
      'Optimized models for real-time performance, achieving high accuracy in crop classification.',
      'Integrated Google Earth Engine (GEE) and Google Cloud Storage for efficient satellite data processing.',
      'Mentored junior engineers and promoted best practices in AI/ML development.',
    ],
    type: 'Nov 2023 – April 2025',
    side: 'right',
    badgeColor: 'bg-yellow-500',
  },
  {
    title: 'ML/NLP Engineer',
    company: 'Aircod Tech',
    achievements: [
     'Led CRM system development on Azure, automating customer service workflows.',
      'Built AI/ML algorithms for automatic task assignment, reducing response times.',
      'Developed chatbot with Azure Bot Framework, improving customer satisfaction.',
      'Integrated feedback mechanisms to enhance CRM system performance.',
      'Collaborated with backend developers to ensure scalability and reliability on Azure.',
    ],
    type: 'Jul 2023 – Nov 2023',
    side: 'left',
    badgeColor: 'bg-green-500',
  },
  {
    title: 'Artificial Intelligence Engineer',
    company: '46 Labs Lo',
    achievements: [
      'Developed AI-powered solutions for education, travel, and agriculture domains.',
      'Fine-tuned Generative AI models (GPT-3.5, MPT7B) for recommendations and document generation.',
      'Built NLP pipelines for intent recognition, entity extraction, and text summarization.',
      'Integrated Speech-to-Text and Text-to-Speech technologies for voice-based applications.',
      'Delivered scalable solutions that improved customer engagement and operational efficiency.',
    ],
    type: 'Aug 2021 – Jun 2023',
    side: 'right',
    badgeColor: 'bg-orange-500',
  },
];

const ExperienceCard = ({ exp, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className={`w-full md:w-1/2 p-4 ${exp.side === 'left' ? 'text-left' : 'text-left'} `}
    >
      <div className="relative bg-card border border-border rounded-2xl shadow-md p-6">
        <div className="absolute -top-4 -left-4">
          <div className={`w-3 h-3 rounded-full ${exp.badgeColor}`}></div>
        </div>
        <h3 className="text-xl font-semibold">{exp.title}</h3>
        <p className="text-muted-foreground text-sm mb-2">@ {exp.company}</p>
        <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full inline-flex items-center gap-1">
          <CalendarDays size={12} /> {exp.type}
        </span>
        <ul className="mt-4 list-disc pl-5 space-y-1 text-sm text-muted-foreground">
          {exp.achievements.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const ExperienceTimeline = () => {
//   const { theme } = useTheme();

  return (
    <Layout>
    <section id="experience" className="py-16 px-4 md:px-12 lg:px-24 bg-background">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          <span className="text-foreground">My</span>{' '}
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">Journey</span>
        </h2>
        <p className="mt-2 text-muted-foreground text-sm">
          A timeline of growth, innovation, and impact in the world of technology
        </p>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="border-l border-border absolute h-full left-1/2 transform -translate-x-1/2" />
        {experiences.map((exp, i) => (
          <div
            key={i}
            className={`w-full flex justify-${exp.side === 'left' ? 'start' : 'end'} my-6`}
          >
            <ExperienceCard exp={exp} index={i} />
          </div>
        ))}
      </div>
    </section>
    </Layout>
  );
};

export default ExperienceTimeline;
