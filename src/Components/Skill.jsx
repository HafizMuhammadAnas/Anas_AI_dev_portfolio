import React from 'react'
import Skillcard from './Skillcard';
import Image1 from "../assets/images/figma.svg"
import Image2 from "../assets/images/css3.svg"
import Image3 from "../assets/images/javascript.svg"
import Image4 from "../assets/images/nodejs.svg"
import Image5 from "../assets/images/react.svg"
import Image6 from "../assets/images/expressjs.svg"
import Image7 from "../assets/images/mongodb.svg"
import Image8 from "../assets/images/tailwindcss.svg"
function Skill() {
    const skillItem = [
        {
          imgSrc: Image1,
          label: 'Figma',
          desc: 'Design tool'
        },
        {
          imgSrc: Image2,
          label: 'CSS',
          desc: 'User Interface'
        },
        {
          imgSrc: Image3,
          label: 'JavaScript'
        },
        {
          imgSrc:Image4,
          label: 'NodeJS',
          desc: 'Web Server'
        },
        {
          imgSrc: Image6,
          label: 'ExpressJS',
          desc: 'Node Framework'
        },
        {
          imgSrc:Image7,
          label: 'MongoDB',
          desc: 'Database'
        },
        {
          imgSrc:Image5,
          label: 'React',
          desc: 'Framework'
        },
        {
          imgSrc:Image8,
          label: 'TailwindCSS',
          desc: 'User Interface'
        },
        {
          label: 'Python',
          desc: 'Backend Development'
        },
        {
          label: 'FastAPI',
          desc: 'Python Framework'
        },
        {
          label: '.NET',
          desc: 'Enterprise Framework'
        },
        {
          label: 'Docker',
          desc: 'Containerization'
        },
        {
          label: 'Redis',
          desc: 'Caching'
        },
        {
          label: 'CosmosDB',
          desc: 'NoSQL Database'
        },
        {
          label: 'CouchDB',
          desc: 'Document Database'
        },
        {
          label: 'Azure',
          desc: 'Cloud Platform'
        },
        {
          label: 'OpenAI',
          desc: 'AI/ML Platform'
        },
        {
          label: 'Anthropic',
          desc: 'AI Platform'
        },
        {
          label: 'Pinecone',
          desc: 'Vector Database'
        },
        {
          label: 'FAISS',
          desc: 'Vector Search'
        },
        {
          label: 'ChromaDB',
          desc: 'Vector Database'
        },
        {
          label: 'OAuth2',
          desc: 'Authentication'
        },
        {
          label: 'WebSocket',
          desc: 'Real-time Communication'
        },
        {
          label: 'REST APIs',
          desc: 'API Development'
        },
        {
          label: 'Azure Functions',
          desc: 'Serverless Compute'
        },
        {
          label: 'Azure Blob Storage',
          desc: 'Object Storage'
        },
        {
          label: 'Azure Cognitive Search',
          desc: 'Vector Search'
        },
        {
          label: 'Azure OpenAI',
          desc: 'AI/ML Service'
        },
        {
          label: 'SQL Server',
          desc: 'Relational Database'
        },
        {
          label: 'Parallel Processing',
          desc: 'Scalability'
        },
        {
          label: 'TypeScript',
          desc: 'Typed JavaScript'
        },
        {
          label: 'MCP SDK',
          desc: 'Model Context Protocol'
        },
        {
          label: 'VS Code API',
          desc: 'Extension Development'
        },
        {
          label: 'Git',
          desc: 'Version Control'
        },
        {
          label: 'Deep Learning',
          desc: 'Neural Networks'
        },
        {
          label: 'Transfer Learning',
          desc: 'Model Adaptation'
        },
        {
          label: 'Ensemble Learning',
          desc: 'Model Combination'
        },
        {
          label: 'spaCy',
          desc: 'NLP Library'
        },
        {
          label: 'NLTK',
          desc: 'NLP Toolkit'
        },
        {
          label: 'Gensim',
          desc: 'Topic Modeling'
        },
        {
          label: 'Hugging Face',
          desc: 'ML Platform'
        },
        {
          label: 'OpenCV',
          desc: 'Computer Vision'
        },
        {
          label: 'YOLOv8',
          desc: 'Object Detection'
        },
        {
          label: 'Detectron2',
          desc: 'Object Detection'
        },
        {
          label: 'TensorFlow',
          desc: 'ML Framework'
        },
        {
          label: 'PyTorch',
          desc: 'ML Framework'
        },
        {
          label: 'Scikit-learn',
          desc: 'ML Library'
        },
        {
          label: 'Pandas',
          desc: 'Data Analysis'
        },
        {
          label: 'NumPy',
          desc: 'Scientific Computing'
        },
        {
          label: 'Matplotlib',
          desc: 'Data Visualization'
        },
        {
          label: 'Seaborn',
          desc: 'Data Visualization'
        },
        {
          label: 'AWS',
          desc: 'Cloud Platform'
        },
        {
          label: 'GCP',
          desc: 'Cloud Platform'
        },
        {
          label: 'Kubernetes',
          desc: 'Container Orchestration'
        },
        {
          label: 'Flask',
          desc: 'Web Framework'
        },
        {
          label: 'Django',
          desc: 'Web Framework'
        },
        {
          label: 'Jupyter Notebook',
          desc: 'Data Science'
        },
        {
          label: 'Google Colab',
          desc: 'Cloud Computing'
        },
        {
          label: 'Google Earth Engine',
          desc: 'Geospatial Analysis'
        },
        {
          label: 'Geopandas',
          desc: 'Geospatial Data'
        },
        {
          label: 'Rasterio',
          desc: 'Geospatial Library'
        },
      ];
  return (
    <section className='section'>
        <div className="container">
            <h2 className="headline-2 reveal-up">
                Essential Tools i use
            </h2>
            <p className="text-zinc-400 mt-3 mb-8 max-w-[50ch] ">
            Discover the powerful tools and technologies I use to create exceptional, high-performing websites & applications.
            </p>
            <div className='grid grid-cols-[repeat(auto-fill,_minmax(250px,_1fr))] gap-3'>
                {
                    skillItem.map(({imgSrc,label,desc,classes},key)=>(
                        
                        <Skillcard key={key} imgSrc={imgSrc} label={label} desc={desc}  classes={"reveal-up"}  />
                    ))
                }
            </div>
        </div>

    </section>
  )
}


export default Skill