import React from 'react'
import { GraduationCap, Award, Calendar } from 'lucide-react'

const Education = () => {
  const education = [
    {
      degree: 'BSc (Hons) Information Technology',
      institution: 'University of Education',
      location: 'Lahore, Pakistan',
      period: '2021',
      achievements: [
        'Graduated with Honors',
        'Specialized in Information Technology',
        'Focus on software development and system design'
      ]
    }
  ]

  /** Matches RESUME.md — formal specializations from DeepLearning.AI (Coursera) */
  const deepLearningAISpecializations = [
    {
      title: 'Deep Learning Specialization',
      issuer: 'DeepLearning.AI · Coursera',
      date: '',
      link: 'https://www.coursera.org/specializations/deep-learning',
      skills: ['Neural networks', 'CNNs', 'RNNs', 'Transformers', 'TensorFlow'],
    },
    {
      title: 'Natural Language Processing Specialization',
      issuer: 'DeepLearning.AI · Coursera',
      date: '',
      link: 'https://www.coursera.org/specializations/natural-language-processing',
      skills: ['Classification', 'NER', 'Attention', 'BERT', 'Seq2seq'],
    },
    {
      title: 'Generative AI with LLMs',
      issuer: 'DeepLearning.AI · Coursera',
      date: '',
      link: 'https://www.coursera.org/learn/generative-ai-with-llms',
      skills: ['LLMs', 'Fine-tuning', 'RLHF', 'Inference', 'Responsible AI'],
    },
  ]

  /** Full program verification — the cards below are the 10 Coursera courses in this professional certificate */
  const ibmDataScienceProfessionalProgram = {
    title: 'IBM Data Science Professional Certificate',
    issuer: 'IBM / Coursera',
    date: 'Jul 2022',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/F3LMXV4F9V9E',
    blurb:
      'The following 10 IBM / Coursera courses are the components I completed toward this professional certificate.',
  }

  const ibmProfessionalCertificateCourses = [
    {
      title: 'What Is Data Science?',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/2X8W4GRQGWUH',
      skills: ['Data Science Fundamentals', 'Industry Applications'],
    },
    {
      title: 'Tools for Data Science',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/P3MKG4FMRF8L',
      skills: ['Numpy', 'Pandas', 'Matplotlib', 'Seaborn'],
    },
    {
      title: 'Data Science Methodology',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/L8S3TB9QX3M4',
      skills: ['Data Science Process', 'CRISP-DM', 'Problem Solving'],
    },
    {
      title: 'Python For Data Science, Ai & Development',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/TVG7X3GBFKZP',
      skills: ['Python', 'AI Development', 'Data Science'],
    },
    {
      title: 'Python Project For Data Science',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/KS5UAB9ZSVFR',
      skills: ['Python Programming', 'Data Analysis', 'Jupyter Notebooks'],
    },
    {
      title: 'Databases And Sql For Data Science With Python',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/BVTWGJXXLX7Y',
      skills: ['SQL', 'Database Design', 'Python-SQL Integration'],
    },
    {
      title: 'Data Analysis With Python',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/NEV72KWBP3GU',
      skills: ['Pandas', 'NumPy', 'Data Analysis'],
    },
    {
      title: 'Data Visualization With Python',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/FCDA67Y65TUQ',
      skills: ['Matplotlib', 'Seaborn', 'Data Visualization'],
    },
    {
      title: 'Machine Learning With Python',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/GHRYPHY9X4PT',
      skills: ['Machine Learning', 'Scikit-learn', 'Model Evaluation'],
    },
    {
      title: 'Applied Data Science Capstone',
      issuer: 'IBM',
      date: '2022',
      link: 'https://www.coursera.org/account/accomplishments/verify/Q8JLXQ7J6BJ9',
      skills: ['Data Science Methodology', 'Project Management', 'Data Visualization'],
    },
  ]

  return (
    <section className="space-y-8">
      <div className="mb-2">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
          Education & certifications
        </h2>
        <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
          Degree, DeepLearning.AI specializations, and IBM Data Science professional program.
        </p>
      </div>

      {/* Education */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap className="w-6 h-6 text-purple-500" />
          <h3 className="text-xl font-semibold">Education</h3>
        </div>
        {education.map((edu, index) => (
          <div key={index} className="border-l-2 border-purple-500 pl-4 ml-3">
            <h4 className="text-lg font-medium text-foreground">{edu.degree}</h4>
            <p className="text-muted-foreground font-medium">{edu.institution}</p>
            <p className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4" />
              {edu.period} • {edu.location}
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              {edu.achievements.map((achievement, idx) => (
                <li key={idx}>{achievement}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="bg-card border border-border rounded-2xl p-6 space-y-8">
        <div className="flex items-center gap-3">
          <Award className="w-6 h-6 text-purple-500" />
          <h3 className="text-xl font-semibold">Professional Certifications</h3>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-purple-600 dark:text-purple-400 mb-3">
            DeepLearning.AI specializations
          </h4>
          <p className="text-sm text-muted-foreground mb-4">
            Core graduate-level training in deep learning, NLP, and generative AI—aligned with how I build production LLM and agentic systems today.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {deepLearningAISpecializations.map((cert, index) => (
              <div key={index} className="border border-purple-500/25 bg-purple-500/5 dark:bg-purple-500/10 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h4 className="font-medium text-foreground mb-1">{cert.title}</h4>
                <p className="text-sm text-muted-foreground mb-2">{cert.issuer}{cert.date ? ` · ${cert.date}` : ''}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {cert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View program →
                </a>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-purple-600 dark:text-purple-400 mb-3">
            IBM Data Science Professional Certificate
          </h4>
          <p className="text-sm text-muted-foreground mb-4 max-w-3xl">
            {ibmDataScienceProfessionalProgram.blurb}
          </p>

          <div className="border border-purple-500/25 bg-purple-500/5 dark:bg-purple-500/10 rounded-lg p-4 hover:shadow-md transition-shadow mb-6">
            <h5 className="font-semibold text-foreground">{ibmDataScienceProfessionalProgram.title}</h5>
            <p className="text-sm text-muted-foreground mt-1">
              {ibmDataScienceProfessionalProgram.issuer} • {ibmDataScienceProfessionalProgram.date}
            </p>
            <a
              href={ibmDataScienceProfessionalProgram.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Verify professional certificate →
            </a>
          </div>

          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-3">
            10 courses in this program
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ibmProfessionalCertificateCourses.map((cert, index) => (
              <div key={index} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
                <h4 className="font-medium text-foreground mb-1">{cert.title}</h4>
                <p className="text-sm text-muted-foreground mb-2">{cert.issuer} • {cert.date}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {cert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View Certificate →
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
