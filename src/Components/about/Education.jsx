import React from 'react'
import { GraduationCap, Award, Calendar } from 'lucide-react'

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Information Technology - Honors',
      institution: 'University of Education',
      location: 'Lahore, Pakistan',
      period: '2018 - 2022',
      achievements: [
        'Graduated with Honors',
        'Specialized in Information Technology',
        'Focus on software development and system design'
      ]
    }
  ]

  const certifications = [
    {
      title: 'Data Science Professional Certification',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/professional-cert/data-science-ibm',
      skills: ['Data Science', 'Machine Learning', 'Python', 'Data Analysis']
    },
    {
      title: 'NLP with Classification and Vector Spaces',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/nlp-classification-vector-spaces',
      skills: ['Natural Language Processing', 'Text Classification', 'Vector Spaces']
    },
    {
      title: 'Applied Data Science Capstone',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/applied-data-science-capstone',
      skills: ['Data Science Methodology', 'Project Management', 'Data Visualization']
    },
    {
      title: 'Python Project For Data Science',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/python-project-data-science',
      skills: ['Python Programming', 'Data Analysis', 'Jupyter Notebooks']
    },
    {
      title: 'Data Science Methodology',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/data-science-methodology',
      skills: ['Data Science Process', 'CRISP-DM', 'Problem Solving']
    },
    {
      title: 'Data Visualization With Python',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/data-visualization-python',
      skills: ['Matplotlib', 'Seaborn', 'Data Visualization']
    },
    {
      title: 'Databases And Sql For Data Science With Python',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/databases-sql-data-science-python',
      skills: ['SQL', 'Database Design', 'Python-SQL Integration']
    },
    {
      title: 'Machine Learning With Python',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/machine-learning-python',
      skills: ['Machine Learning', 'Scikit-learn', 'Model Evaluation']
    },
    {
      title: 'Python For Data Science, Ai & Development',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/python-data-science-ai-development',
      skills: ['Python', 'AI Development', 'Data Science']
    },
    {
      title: 'Data Analysis With Python',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/data-analysis-python',
      skills: ['Pandas', 'NumPy', 'Data Analysis']
    },
    {
      title: 'What Is Data Science?',
      issuer: 'IBM',
      date: '2022',
      link: 'https://coursera.org/verify/specialization/what-is-data-science',
      skills: ['Data Science Fundamentals', 'Industry Applications']
    }
  ]

  return (
    <section className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-foreground">Education & </span>
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">Certifications</span>
        </h2>
        <p className="text-muted-foreground">
          Academic background and professional certifications in AI/ML and Data Science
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
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Award className="w-6 h-6 text-purple-500" />
          <h3 className="text-xl font-semibold">Professional Certifications</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert, index) => (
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
    </section>
  )
}

export default Education
