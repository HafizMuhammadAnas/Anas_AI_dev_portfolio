import { motion } from 'framer-motion'
import Layout from './shared/Layout'
import { portfolioStats } from '../config/site'

const projects = [
  {
    title: 'NAVTTC Government Infrastructure Platform (12 Systems)',
    description:
      'Designed and delivered end-to-end architecture for 12 government systems covering the full TVET lifecycle: qualification development, institute registration, accreditation, certification, testing, LMS, and job placement. Built three AI pipelines: PaddleOCR for document digitization, a multi-agent system for automated qualification content generation, and AI-powered dynamic report generation — eliminating manual government workflows. Owned complete database design (MySQL), DevOps (IIS/Plesk), Azure DevOps pipelines, and GitHub management across all 12 repositories.',
    aiAutomation: [
      {
        label: 'PaddleOCR',
        detail: 'Document digitization for paper-heavy qualification and accreditation workflows.',
      },
      {
        label: 'Auto qualification generation',
        detail: 'Multi-agent automation for qualification content and structured outputs.',
      },
      {
        label: 'Dynamic report generation',
        detail: 'AI-powered reporting from operational data for oversight and compliance.',
      },
    ],
    methodologies: [
      'Requirements and alignment with GIZ and NAVTTC stakeholders',
      'MySQL modeling with Navicat, MySQL Workbench, and XAMPP',
      'IIS and Plesk deployment; Azure DevOps and GitHub across 12 repositories',
      'Team coordination via Slack, Google Chat, and Trello',
    ],
    tech: [
      'Python',
      'PaddleOCR',
      'LangChain',
      'Multi-Agent System',
      'PHP',
      'MySQL',
      'IIS',
      'Plesk',
      'Azure DevOps',
      'GitHub',
      'REST APIs',
    ],
    link: '#',
  },
  {
    title: 'EmpowerNow – Agentic AI Workflow Engine',
    description:
      'Built a WebSocket-driven agentic AI engine generating structured enterprise workflows from user queries using GPT-4o and custom RAG. Designed a LangGraph orchestration layer supporting parallel agent execution, tool calling, and memory-safe state management with low-latency streaming responses.',
    tech: [
      'Python',
      'AsyncIO',
      'GPT-4o',
      'LangChain',
      'LangGraph',
      'OpenAI API',
      'WebSockets',
      'ChromaDB',
      'RAG',
      'FastAPI',
      'Pydantic',
      'Docker',
      'CouchDB',
    ],
    link: '#',
  },
  {
    title: 'AI Sales Intelligence Pipeline',
    description:
      'Engineered an end-to-end pipeline to process sales conversations, documents, and emails — generating actionable insights and automating CRM updates. Implemented document indexing, AI-driven guidance generation, and opportunity analysis using Azure OpenAI and Cognitive Search.',
    tech: [
      'Azure Functions',
      'Azure Storage',
      'Azure Cognitive Search',
      'Azure OpenAI',
      'SQL Server',
      'REST APIs',
      'Docker',
    ],
    link: '#',
  },
  {
    title: 'AI Educational Assistant',
    description:
      'Fine-tuned MPT7B on educational datasets for contextually accurate responses across math, science, and history. Integrated OpenAI Whisper (STT) and Google TTS for voice-based interaction via a Flask API.',
    tech: ['Python', 'MPT7B', 'Hugging Face Transformers', 'Flask', 'OpenAI Whisper', 'Google TTS'],
    link: '#',
  },
  {
    title: 'AI Virtual Travel Assistant (SaaS Chatbot)',
    description:
      'Built a domain-fine-tuned GPT-3.5 chatbot for tourism SaaS, integrating live API data and web-scraped content for real-time recommendations.',
    tech: ['Python', 'GPT-3.5', 'BERT', 'spaCy', 'Flask', 'Docker', 'BeautifulSoup', 'Skyscanner API'],
    link: '#',
  },
  {
    title: 'CRM on Azure (Bot Framework)',
    description:
      'Cloud-native CRM with AI-driven task routing and Azure Bot Framework for automated customer handling and feedback loops (Aircod Tech delivery).',
    tech: ['Azure', 'Bot Framework', 'Python', 'Docker'],
    link: '#',
  },
  {
    title: 'Business Plan Buddy',
    description:
      'AutoGen + GPT-powered business plan generation with structured outputs.',
    tech: ['Python', 'AutoGen', 'PostgreSQL', 'Flask'],
    link: '#',
  },
  {
    title: 'LangChain Document Summarization',
    description:
      'RAG-style document ingestion and summarization workflows using LangChain for structured text outputs.',
    tech: ['Python', 'LangChain', 'Embeddings', 'LLM APIs'],
    link: '#',
  },
  {
    title: 'Precision agriculture — CV & geospatial',
    description:
      'Other notable work: crop classification via satellite data; sugarcane variety detection (YOLOv8); BPH disease detection and risk mapping; crop sowing date prediction — with GEE and GCP for large-scale imagery.',
    tech: ['YOLOv8', 'Detectron2', 'GEE', 'GCP', 'Python', 'OpenCV'],
    link: '#',
  },
]

const FeaturedProjects = () => {
  return (
    <Layout>
      <section id="featured-projects" className="w-full py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 text-center text-foreground"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Featured Projects
          </motion.h2>
          <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto mb-12">
            <span className="font-semibold text-foreground">{portfolioStats.projectsDelivered}</span> major initiatives
            across enterprise AI, government platforms, automation, and CV/geospatial work — key projects and other
            notable deliverables from my resume.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.08, 0.6), duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <h3 className="text-xl font-semibold mb-2 text-foreground">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>

                {project.aiAutomation?.length ? (
                  <div className="mb-4 rounded-lg border border-purple-500/20 bg-purple-500/5 dark:bg-purple-500/10 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-purple-700 dark:text-purple-300 mb-2">
                      AI automation focus
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {project.aiAutomation.map((item) => (
                        <li key={item.label}>
                          <span className="font-medium text-foreground">{item.label}</span>
                          <span className="text-muted-foreground"> — {item.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {project.methodologies?.length ? (
                  <div className="mb-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                      Methodologies & delivery
                    </p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {project.methodologies.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2 mb-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.link && project.link !== '#' ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline mt-2"
                  >
                    View Project →
                  </a>
                ) : (
                  <p className="text-xs text-muted-foreground mt-2">Details available on request.</p>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default FeaturedProjects
