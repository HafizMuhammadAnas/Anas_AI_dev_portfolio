/**
 * Distinct initiatives: NAVTTC (12 systems), EmpowerNow, Sales Intelligence, Educational assistant,
 * Travel assistant, precision agriculture (crop, sugarcane, BPH, sowing), LangChain summarization,
 * CRM Azure, Business Plan Buddy.
 *
 * aiModelsDeployed: trained / fine-tuned / production-deployed model lines (MPT7B, GPT-3.5 travel,
 * crop classification, YOLOv8 sugarcane, BPH, sowing, Detectron2, CRM/Azure routing,
 * agentic LLM stacks, sales embeddings/rankers, NAVTTC OCR/LLM reporting).
 */
export const portfolioStats = {
  projectsDelivered: 9,
  aiModelsDeployed: 12,
}

export const siteMeta = {
  name: 'Muhammad Anas',
  title:
    'Muhammad Anas — Technical Project Lead | AI/ML Engineer | Agentic AI & LLM Systems',
  description:
    'Technical Project Lead and AI/ML Engineer: agentic AI, LLMs (OpenAI, Anthropic), RAG, multi-agent orchestration, government-scale platforms (NAVTTC), MLOps, and cloud (AWS, GCP, Azure).',
  author: 'Muhammad Anas',
  socials: {
    linkedin: 'https://www.linkedin.com/in/muhammad-anas-748203247',
    email: 'hafiz.anas.official@gmail.com',
  },
};

/** Phone digits only with country code (no +) — used for tel: and WhatsApp wa.me */
export const contact = {
  phoneDisplay: '+92 346 490 3925',
  phoneE164: '923464903925',
  location: 'Islamabad / Lahore, Pakistan',
};

export const contactLinks = {
  get mailto() {
    return `mailto:${siteMeta.socials.email}`;
  },
  get tel() {
    return `tel:+${contact.phoneE164}`;
  },
  get whatsapp() {
    return `https://wa.me/${contact.phoneE164}`;
  },
  get linkedin() {
    return siteMeta.socials.linkedin;
  },
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

/** Partner cards — brand logos in /public/partners/ (replace files to update; fallback: abbr in UI) */
export const companies = [
  {
    name: 'E-strats',
    abbr: 'ES',
    tagline: 'Enterprise AI · NAVTTC-scale platforms',
    logo: '/partners/e-strats_logo.png',
  },
  {
    name: 'FARMDAR',
    abbr: 'FD',
    tagline: 'Precision ag · CV & satellite ML',
    logo: '/partners/farmdar.svg',
  },
  {
    name: 'Aircod Tech',
    abbr: 'AC',
    tagline: 'Azure CRM · NLP automation',
    logo: '/partners/aircod.png',
  },
  {
    name: '46 Labs',
    abbr: '46',
    tagline: 'Generative AI · NLP products',
    logo: '/partners/46labs.png',
  },
];

export const services = [
  {
    iconColor: 'text-blue-500 dark:text-blue-400',
    title: 'Agentic AI & LLM Systems',
    desc: 'LangChain, LangGraph, AutoGen, CrewAI, RAG, MCP, and multi-agent orchestration with OpenAI and Anthropic APIs.',
  },
  {
    iconColor: 'text-purple-500 dark:text-purple-400',
    title: 'Technical Project Leadership',
    desc: 'End-to-end delivery on national-scale platforms: stakeholder engagement, MySQL architecture, AI pipelines, DevOps, and mentoring 3–4 interns.',
  },
  {
    iconColor: 'text-pink-500 dark:text-pink-400',
    title: 'MLOps, Cloud & DevOps',
    desc: 'AWS, GCP, Azure, Docker, Kubernetes, MLflow, CI/CD, IIS, Plesk, and Azure DevOps for production AI and backends.',
  },
  {
    iconColor: 'text-green-500 dark:text-green-400',
    title: 'Computer Vision & Geospatial AI',
    desc: 'YOLOv8, Detectron2, OpenCV, and Google Earth Engine for precision agriculture and satellite pipelines.',
  },
  {
    iconColor: 'text-amber-500 dark:text-amber-400',
    title: 'AI Automation Pipelines',
    desc: 'PaddleOCR, auto qualification generation, dynamic report generation, document indexing, and Azure Cognitive Search.',
  },
];

/** Short list for future components; full copy lives in FeaturedProjects.jsx and RESUME.md */
export const projects = [
  {
    title: 'NAVTTC Government Infrastructure Platform (12 systems)',
    description:
      'Full TVET lifecycle: qualification development, institute registration, accreditation, certification, testing, LMS, and job placement—with three AI pipelines (OCR, auto qualification, dynamic reporting).',
    tech: ['Python', 'PaddleOCR', 'LangChain', 'PHP', 'MySQL', 'IIS', 'Plesk', 'Azure DevOps'],
    link: '#featured-projects',
  },
  {
    title: 'EmpowerNow — Agentic AI workflow engine',
    description:
      'WebSocket-driven LangGraph engine with GPT-4o, RAG, parallel agents, tool calling, and memory-safe streaming.',
    tech: ['LangGraph', 'LangChain', 'FastAPI', 'ChromaDB', 'CouchDB', 'Docker'],
    link: '#featured-projects',
  },
  {
    title: 'AI Sales Intelligence pipeline',
    description:
      'Azure OpenAI, Functions, and Cognitive Search for documents, CRM automation, and opportunity analysis.',
    tech: ['Azure Functions', 'Azure OpenAI', 'Cognitive Search', 'SQL Server', 'Docker'],
    link: '#featured-projects',
  },
];


