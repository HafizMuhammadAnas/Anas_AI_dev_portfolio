import { motion } from 'framer-motion'
import Layout from './shared/Layout'

const projects = [
  {
    title: 'EmpowerID Agent Service – AI-Powered Workflow Automation Platform',
    description: 'Built a microservices-driven AI orchestration system enabling creation, management, and execution of intelligent workflows. Designed 9 core microservices including AgentService, VectorService, RelayService, CRUDService, IdP, AgentDesigner, BotService, Planner Service, and Executor Service. Integrated LLMs (OpenAI GPT, Anthropic Claude) for semantic reasoning through LiteLLM abstraction layer. Engineered vector search pipelines using Pinecone, ChromaDB, FAISS, and Azure Cognitive Search. Implemented secure authentication via OAuth2/OpenID Connect with Azure AD. Built real-time communication using WebSockets.',
    tech: ['Python', 'FastAPI', 'React', '.NET', 'Docker', 'Redis', 'CosmosDB', 'MongoDB', 'Azure', 'OpenAI', 'Anthropic', 'Pinecone', 'FAISS', 'ChromaDB', 'OAuth2', 'WebSocket'],
    link: 'https://github.com/yourusername/empowerid-agent-service',
  },
  {
    title: 'AI Pipeline for Sales Automation | E-strat',
    description: 'Architected and built a comprehensive AI-driven pipeline to streamline sales operations by processing CRM data, indexing documents, and generating personalized guidance for sales representatives. Implemented document indexing service for chunking and embedding sales transcripts/emails using Azure OpenAI, enabling semantic search across opportunities. Built AI guidance generation module that queries indexed data to provide context-aware recommendations, reducing manual analysis time by 60%. Developed opportunity similarity analysis using vector embeddings to identify comparable past deals, improving cross-deal learning and win rates. Created risk assessment engine for automated detection of deal risks from unstructured data, with parallel processing for handling high-volume inputs.',
    tech: ['Python', 'Azure Functions', 'Azure Blob Storage', 'Azure Cognitive Search', 'Azure OpenAI', 'FastAPI', 'SQL Server', 'LangChain'],
    link: 'https://github.com/yourusername/ai-sales-automation',
  },
  {
    title: 'MCP-Based AI Developer Assistant MVP',
    description: 'Developed a comprehensive AI-driven tool to assist developers in generating and modifying code for PHP/Laravel and React applications, leveraging the Model Context Protocol (MCP) for standardized AI interactions. Built MCP server tools for code search, analysis, patch suggestions, and explanations, utilizing OpenAI GPT models to provide context-aware responses. Implemented a RAG layer with ChromaDB to embed and query project codebases, enabling precise retrieval of relevant code snippets. Designed a TypeScript VS Code extension with a chat panel, approval/rejection buttons, and inline diff previews. Ensured robust architecture with Docker containerization, logging, and error handling.',
    tech: ['Python', 'TypeScript', 'MCP SDK', 'ChromaDB', 'OpenAI API', 'Docker', 'VS Code API', 'Git'],
    link: 'https://github.com/yourusername/mcp-ai-developer-assistant',
  },
  {
    title: 'AI Chatbot with RAG',
    description: 'An end-to-end RAG pipeline integrated with OpenAI, Pinecone, and LangChain for document Q&A.',
    tech: ['LangChain', 'OpenAI', 'Next.js', 'Pinecone'],
    link: 'https://github.com/yourusername/rag-chatbot',
  },
  {
    title: 'E-commerce Dashboard',
    description: 'A modern analytics dashboard for e-commerce businesses using React, Tailwind, and Chart.js.',
    tech: ['React', 'TailwindCSS', 'Chart.js', 'Firebase'],
    link: 'https://github.com/yourusername/ecommerce-dashboard',
  },
  {
    title: 'Multi-Modal AI Assistant',
    description: 'An AI assistant that supports text, image, and voice input for intelligent multi-modal interaction.',
    tech: ['Whisper', 'Vision API', 'OpenAI', 'Vercel'],
    link: 'https://github.com/yourusername/ai-assistant',
  },
  {
    title: 'E-Commerce AI Tool Research & Prototype',
    description: 'Conducted market research and competitor analysis (Helium10, JungleScout, Keepa) to identify gaps in e-commerce seller tools. Investigated data sourcing strategies from platforms (Amazon, eBay, Walmart) and third-party providers. Designed and implemented data pipelines (SQL Server) for product trend analysis, with initial focus on product demand shift prediction. Evaluated feasibility of large-scale training datasets and identified key data quality limitations.',
    tech: ['Python', 'SQL Server', 'Keepa API', 'Data Cleaning', 'E-commerce Analytics'],
    link: 'https://github.com/yourusername/ecommerce-ai-tool',
  },
  {
    title: 'AI-Driven Educational Assistant',
    description: 'Designed and developed an AI-powered educational assistant using the MPT7B language model to provide real-time, personalized learning support. Fine-tuned MPT7B on educational datasets to generate accurate and contextually relevant responses for subjects like math, science, and history. Built a Flask API to serve fine-tune model and integrated it with a user-friendly interface for text and voice interactions using OpenAI Whisper and Google TTS.',
    tech: ['Python', 'MPT7B', 'Hugging Face Transformers', 'Flask', 'OpenAI Whisper', 'TTS'],
    link: 'https://github.com/yourusername/ai-educational-assistant',
  },
  {
    title: 'AI-Powered Virtual Travel Assistant',
    description: 'Designed and developed a SaaS-based AI chatbot using GPT-3.5 and TensorFlow to enhance customer service in the tourism industry. Fine-tuned it for domain-specific recommendations, leveraging NLP & Generative AI for personalized user interactions. Integrated real-time data from APIs and scraped data using BeautifulSoup for accurate and up-to-date responses.',
    tech: ['Python', 'GPT-3.5', 'TensorFlow', 'BERT', 'spaCy', 'Flask', 'Docker', 'BeautifulSoup'],
    link: 'https://github.com/yourusername/ai-travel-assistant',
  },
  {
    title: 'CRM Development on Azure',
    description: 'Led the development of a CRM system on Azure to enhance customer service efficiency and satisfaction. Designed AI/ML algorithms for automatic task assignment, matching service requests with technicians based on skills and availability. Built a chatbot using Azure Bot Framework to automate customer interactions. Integrated a feedback mechanism to capture customer satisfaction and identify areas for improvement.',
    tech: ['Python', 'Azure Bot Framework', 'Azure Services', 'AI/ML Algorithms', 'Flask', 'Docker'],
    link: 'https://github.com/yourusername/crm-azure',
  },
  {
    title: 'Business Plan Buddy',
    description: 'Developed a platform to simplify business plan creation using Generative AI (AutoGen) and ChatGPT API (Turbo 3.5). Automated the generation of executive summaries, business proposals, and financial models using Prompt Engineering. Built a PostgreSQL database to store user data, preferences, and generated content.',
    tech: ['Python', 'AutoGen', 'ChatGPT API', 'Prompt Engineering', 'PostgreSQL', 'Flask'],
    link: 'https://github.com/yourusername/business-plan-buddy',
  },
  {
    title: 'Crop Classification using Satellite Data',
    description: 'Developed AI models for crop classification using satellite imagery and geospatial analysis. Integrated Google Earth Engine for efficient satellite data processing and storage. Optimized models for real-time performance, achieving high accuracy in crop classification.',
    tech: ['Python', 'Google Earth Engine', 'Geopandas', 'Rasterio', 'NDVI Analysis'],
    link: 'https://github.com/yourusername/crop-classification',
  },
  {
    title: 'Sugarcane Variety Detection Using YOLOv8',
    description: 'Implemented YOLOv8 for sugarcane variety detection and classification. Fine-tuned the model on agricultural datasets to achieve high accuracy in identifying different sugarcane varieties from images.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Computer Vision', 'Deep Learning'],
    link: 'https://github.com/yourusername/sugarcane-detection',
  },
]

const FeaturedProjects = () => {
  return (
    <Layout>
    <section id="featured-projects" className="w-full py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Featured Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <h3 className="text-xl font-semibold mb-2 text-foreground">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </Layout>
  )
}

export default FeaturedProjects
