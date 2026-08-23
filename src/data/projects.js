// PRIMARY SOURCE: Nihal Reddy Vanga's Resume
// Project URLs: Set to null until actual URLs are available. Do NOT invent URLs.

export const projectCategories = ["All", "Full-Stack", "AI / ML"];

export const projects = [
  {
    id: "aiss-aes",
    title: "AISS-AES – AI Answer Sheet Evaluation System",
    category: "AI / ML",
    featured: true,
    date: "May 2026 – Present",
    tagline: "Multi-tenant AI-powered answer sheet evaluation platform with RAG-based context-aware grading.",
    description:
      "Collaborated in a team of three to develop a multi-tenant AI-powered answer sheet evaluation platform, primarily contributing to the backend by designing secure REST APIs, role-based authentication, and institution-specific data management using Node.js, Express.js, and MongoDB.",
    aiPipeline:
      "Developed the AI evaluation pipeline using LangChain and Hugging Face LLMs, integrating OCR.Space API for handwritten text extraction, Mathpix API for mathematical expression recognition, and a Pinecone-based Retrieval-Augmented Generation (RAG) pipeline using Maximal Marginal Relevance (MMR) for improved semantic retrieval and context-aware answer evaluation.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "React.js",
      "LangChain",
      "Hugging Face",
      "Pinecone",
      "OCR.Space API",
      "Mathpix API",
      "JWT",
    ],
    // Set these fields when the URLs are available
    githubUrl: "https://github.com/aissaes/AISS_AES",
    liveUrl: "https://aiss-aes-frontend.vercel.app/",
  },
  {
    id: "anand-utsav",
    title: "Anand Utsav – Festival & Event Management Platform",
    category: "Full-Stack",
    featured: false,
    date: "July 2025 – September 2025",
    tagline: "Full-stack MERN event management platform with real-time messaging and role-based dashboards.",
    description:
      "Designed and developed a full-stack MERN-based event management platform with responsive React.js interfaces for users, service providers, and administrators, featuring role-based authentication, service-provider and user dashboards, and event booking workflows.",
    aiPipeline:
      "Built secure REST APIs using Node.js, Express.js, and MongoDB, integrated real-time messaging with Socket.io, and automated email notifications using Nodemailer.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "React.js",
      "Socket.io",
      "JWT",
      "Nodemailer",
      "Vercel",
    ],
    // Set these fields when the URLs are available
    githubUrl: "https://github.com/reddyn2k6/AnandUtsav",
    liveUrl: "https://anand-utsav.vercel.app/",
  },
  {
    id: "medical-chatbot",
    title: "Medical Chatbot using Retrieval-Augmented Generation (RAG)",
    category: "AI / ML",
    featured: false,
    date: "December 2025 – January 2026",
    tagline: "AI-powered medical chatbot using RAG for context-aware, low-hallucination responses.",
    description:
      "Built an AI-powered medical chatbot by generating semantic embeddings from the Encyclopedia of Medicine and indexing them in Pinecone for efficient vector search.",
    aiPipeline:
      "Implemented a Retrieval-Augmented Generation (RAG) pipeline with LangChain, similarity-based retrieval, and Hugging Face LLMs to deliver context-aware, low-hallucination responses.",
    technologies: [
      "LangChain",
      "Hugging Face Inference API",
      "Pinecone",
      "RAG",
      "Sentence Transformers",
      "Streamlit",
    ],
    // Set these fields when the URLs are available
    githubUrl: "https://github.com/reddyn2k6/Medical_ChatBot",
    liveUrl: "https://medicalchatbot-ey57ickk3hx6vkieu9wsvv.streamlit.app/",
  },
];
