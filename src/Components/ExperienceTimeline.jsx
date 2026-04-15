import { CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from './shared/Layout';

const experiences = [
  {
    title: 'AI Developer & Technical Project Lead',
    company: 'E-strats',
    location: 'Islamabad, Pakistan',
    achievements: [
      'Led full lifecycle delivery of 12 interconnected government information systems for NAVTTC, covering Qualification Development, Institute Registration, Accreditation, Reporting, Testing, Certification, LMS, and Job Portal — from requirements gathering to production deployment.',
      'Developed three Python-based AI pipelines for the NAVTTC platform: OCR document processing (PaddleOCR), multi-agent Auto Qualification Development, and AI-powered dynamic Report Generation — automating critical government workflows.',
      'Conducted direct stakeholder engagement with GIZ and NAVTTC representatives for requirements gathering and domain analysis; translated complex regulatory workflows into technical specifications.',
      'Designed and managed the full MySQL database architecture across all 12 systems using Navicat, MySQL Workbench, and XAMPP; maintained data integrity, schema consistency, and cross-system relationships.',
      'Managed all DevOps operations: IIS and Plesk deployment pipelines, Azure DevOps integration, and GitHub repository management across 12 project repositories.',
      'Architected the Agentic AI module for the EmpowerNow enterprise platform using LangGraph, LangChain, GPT-4o, and WebSocket pipelines — enabling real-time AI-driven workflow orchestration.',
      'Built an AI Sales Intelligence Pipeline integrating Azure OpenAI, Azure Functions, and SQL Server — automating CRM updates, document indexing, and opportunity analysis.',
      'Mentored 3–4 interns on AI workflow automation and enterprise development practices; coordinated project tracking via Slack, Google Chat, and Trello.',
    ],
    type: 'Apr 2025 – Present',
    side: 'left',
    badgeColor: 'bg-sky-500',
  },
  {
    title: 'ML & Computer Vision Engineer',
    company: 'FARMDAR',
    location: 'Lahore, Pakistan',
    achievements: [
      'Led AI solution development for precision agriculture: crop classification, BPH disease detection, sowing date prediction, and Sugarcane Variety Detection using YOLOv8, Detectron2, and satellite imagery pipelines.',
      'Integrated Google Earth Engine (GEE) and Google Cloud Storage for large-scale satellite data ingestion and processing; optimized inference pipelines for real-time performance.',
      'Mentored junior engineers and established ML best practices across the team.',
    ],
    type: 'Nov 2023 – Apr 2025',
    side: 'right',
    badgeColor: 'bg-yellow-500',
  },
  {
    title: 'ML / NLP Engineer',
    company: 'Aircod Tech',
    location: 'Lahore, Pakistan',
    achievements: [
      'Developed a cloud-native CRM on Azure with AI/ML-driven task assignment and routing, significantly reducing manual response times.',
      'Built and deployed an Azure Bot Framework chatbot for automated customer query handling with a continuous feedback loop for model improvement.',
    ],
    type: 'Jul 2023 – Nov 2023',
    side: 'left',
    badgeColor: 'bg-green-500',
  },
  {
    title: 'AI Engineer',
    company: '46 Labs',
    location: 'Lahore, Pakistan',
    achievements: [
      'Fine-tuned Generative AI models (GPT-3.5, MPT7B) for personalized recommendations, document generation, and educational support across multiple verticals.',
      'Built NLP pipelines for intent recognition, entity extraction, and text summarization; integrated OpenAI Whisper (STT) and Google TTS for voice-based AI assistants.',
    ],
    type: 'Aug 2021 – Jun 2023',
    side: 'right',
    badgeColor: 'bg-orange-500',
  },
];

const ExperienceCard = ({ exp, index }) => {
  const isMultiRole = Array.isArray(exp.roles) && exp.roles.length > 0

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className={`w-full md:w-1/2 p-4 text-left ${isMultiRole ? 'md:max-w-xl lg:max-w-2xl' : ''}`}
    >
      <div className="relative bg-card border border-border rounded-2xl shadow-md p-6">
        <div className="absolute -top-4 -left-4">
          <div className={`w-3 h-3 rounded-full ${exp.badgeColor}`}></div>
        </div>
        {isMultiRole ? (
          <>
            <h3 className="text-xl font-semibold">{exp.company}</h3>
            {exp.location ? (
              <p className="text-muted-foreground text-sm mb-2">{exp.location}</p>
            ) : null}
            <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full inline-flex items-center gap-1">
              <CalendarDays size={12} /> {exp.type}
            </span>
            <div className="mt-6 space-y-8 border-t border-border pt-6">
              {exp.roles.map((role, ri) => (
                <div key={ri}>
                  <h4 className="text-base font-semibold text-foreground leading-snug pr-2">
                    {role.title}
                  </h4>
                  {role.period ? (
                    <p className="mt-1 text-xs font-medium text-muted-foreground">{role.period}</p>
                  ) : null}
                  <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                    {role.achievements.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <h3 className="text-xl font-semibold">{exp.title}</h3>
            <p className="text-muted-foreground text-sm mb-1">@ {exp.company}</p>
            {exp.location ? (
              <p className="text-muted-foreground text-xs mb-2">{exp.location}</p>
            ) : null}
            <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full inline-flex items-center gap-1">
              <CalendarDays size={12} /> {exp.type}
            </span>
            <ul className="mt-4 list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              {exp.achievements.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </motion.div>
  )
}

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
            className={`w-full flex my-6 ${exp.side === 'left' ? 'justify-start' : 'justify-end'}`}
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
