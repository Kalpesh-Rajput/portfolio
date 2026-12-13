export enum SkillNames {
  PYTHON = "python",
  LANGGRAPH = "langgraph",
  LANGCHAIN = "langchain",
  MCP = "mcp",
  ADK = "adk",
  FASTAPI = "fastapi",
  DOCKER = "docker",
  AWS = "aws",
  POSTGRESQL = "postgresql",
  REACT = "react",
  JAVASCRIPT = "javascript",
  MLFLOW = "mlflow",
  REDIS = "redis",
  MONGODB = "mongodb",
  TENSORFLOW = "tensorflow",
  CELERY = "celery",
  GIT = "git",
  GITHUB = "github",
  HTML = "html",
  CSS = "css",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription: "Primary language for Agentic AI, ML pipelines & FastAPI backends",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.LANGGRAPH]: {
    id: 2,
    name: "langgraph",
    label: "LangGraph",
    shortDescription: "Supervisor orchestration, parallel agents, checkpointing & state machines",
    color: "#1c3c3c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.LANGCHAIN]: {
    id: 3,
    name: "langchain",
    label: "LangChain",
    shortDescription: "LCEL pipelines, RAG, tool calling, structured outputs & memory",
    color: "#0f766e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.MCP]: {
    id: 4,
    name: "mcp",
    label: "MCP",
    shortDescription: "Model Context Protocol integrations for tools and multi-step reasoning",
    color: "#6366f1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/openapi/openapi-original.svg",
  },
  [SkillNames.ADK]: {
    id: 5,
    name: "adk",
    label: "Google ADK",
    shortDescription: "Google Agent Development Kit, CrewAI & AutoGen multi-agent workflows",
    color: "#4285f4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
  },
  [SkillNames.FASTAPI]: {
    id: 6,
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "High-performance async REST APIs, WebSockets & JWT authentication",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 7,
    name: "docker",
    label: "Docker",
    shortDescription: "Containerized AI services, ML pipelines & reproducible deployments",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.AWS]: {
    id: 8,
    name: "aws",
    label: "AWS",
    shortDescription: "AWS Bedrock, Transcribe, Polly & scalable cloud infrastructure",
    color: "#ff9900",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
  },
  [SkillNames.POSTGRESQL]: {
    id: 9,
    name: "postgresql",
    label: "PostgreSQL",
    shortDescription: "Relational storage with SQLAlchemy, Alembic & vector databases (FAISS, Chroma, Qdrant)",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.REACT]: {
    id: 10,
    name: "react",
    label: "React",
    shortDescription: "Interactive AI interfaces, real-time voice & coding assessment UIs",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.JAVASCRIPT]: {
    id: 11,
    name: "javascript",
    label: "JavaScript",
    shortDescription: "Frontend interactivity, WebSocket clients & Monaco Editor integrations",
    color: "#f7df1e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.MLFLOW]: {
    id: 12,
    name: "mlflow",
    label: "MLflow & LLMOps",
    shortDescription: "Experiment tracking, DVC, LangSmith tracing & evaluation pipelines",
    color: "#0194e2",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.REDIS]: {
    id: 13,
    name: "redis",
    label: "Redis",
    shortDescription: "Caching, Celery broker & low-latency conversational state",
    color: "#dc382d",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  },
  [SkillNames.MONGODB]: {
    id: 14,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Document storage alongside Pinecone, Weaviate & SQL Server",
    color: "#47a248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  [SkillNames.TENSORFLOW]: {
    id: 15,
    name: "tensorflow",
    label: "TensorFlow & ML",
    shortDescription: "Deep Learning, NLP, Computer Vision, Keras & Scikit-learn",
    color: "#ff6f00",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  },
  [SkillNames.CELERY]: {
    id: 16,
    name: "celery",
    label: "Celery",
    shortDescription: "Asynchronous task queues, retry mechanisms & timed workflows",
    color: "#37814a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.GIT]: {
    id: 17,
    name: "git",
    label: "Git",
    shortDescription: "Version control & collaborative branching workflows",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 18,
    name: "github",
    label: "GitHub",
    shortDescription: "CI/CD pipelines, code reviews & open-source repositories",
    color: "#6e7681",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.HTML]: {
    id: 19,
    name: "html",
    label: "HTML",
    shortDescription: "Semantic web markup for AI dashboards and web apps",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 20,
    name: "css",
    label: "CSS",
    shortDescription: "Responsive styling and clean UI layouts",
    color: "#264de4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
};

export const SKILL_CATEGORIES = [
  {
    category: "Programming",
    items: ["Python", "SQL", "HTML", "CSS", "JavaScript", "React"],
  },
  {
    category: "Agentic AI",
    items: [
      "AI Agents",
      "Multi-Agent Systems",
      "LangGraph",
      "LangChain",
      "CrewAI",
      "Google ADK",
      "Microsoft AutoGen",
      "MCP (Model Context Protocol)",
    ],
  },
  {
    category: "LLM Engineering",
    items: [
      "Prompt Engineering",
      "RAG",
      "Function & Tool Calling",
      "Structured Outputs",
      "AI Guardrails",
      "Context Engineering",
    ],
  },
  {
    category: "LLMOps & MLOps",
    items: [
      "Prompt Versioning",
      "Evaluation Pipelines",
      "A/B Testing",
      "LangSmith",
      "AI Observability",
      "MLflow",
      "DVC",
      "Model Monitoring",
      "CI/CD",
    ],
  },
  {
    category: "AI / ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      "FastAPI",
      "Streamlit",
      "SQLAlchemy",
      "Alembic",
      "REST APIs",
      "WebSockets",
      "JWT Auth",
      "FAISS",
      "ChromaDB",
      "Qdrant",
      "Pinecone",
      "Weaviate",
      "PostgreSQL",
      "Redis",
      "SQL Server",
      "MongoDB",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: ["Docker", "AWS", "Git", "GitHub", "Celery"],
  },
];

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Mar 2026",
    endDate: "Present",
    title: "AI/ML Engineer",
    company: "Aptino Technologies Inc., Pune, Maharashtra",
    description: [
      "Designed and implemented advanced LangGraph-based multi-agent architectures using supervisor orchestration, parallel agent execution, state management, checkpointing, and validation workflows to automate candidate evaluation, LinkedIn analysis, KPI-based assessment, and intelligent recruitment decisions.",
      "Engineered multi-step reasoning and RAG pipelines integrating LangChain, Model Context Protocol (MCP), external tools, semantic search, embeddings, and FAISS vector retrieval for contextual resume analysis and automated candidate ranking.",
      "Developed production-grade LLM orchestration systems using LangChain, LangGraph, Groq, OpenRouter, and AWS Bedrock with structured outputs, tool calling, conversational memory, model routing, fallback strategies, and AI guardrails.",
      "Architected an AI-powered Interview Intelligence Platform using Python, FastAPI, React, WebSockets, LangGraph, AWS Transcribe, and AWS Polly with real-time voice interviews, dynamic follow-ups, telephony/SMS integrations, and recruiter insights.",
      "Developed automated technical interview workflows integrating Monaco Editor, Judge0, Celery, and MinIO for browser-based coding assessments, asynchronous evaluation, timed stages, and screenshot-based proctoring.",
      "Improved production reliability and AI observability using LangSmith tracing, structured logging, Celery retry mechanisms, and Docker deployments.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.LANGGRAPH,
      SkillNames.LANGCHAIN,
      SkillNames.MCP,
      SkillNames.FASTAPI,
      SkillNames.REACT,
      SkillNames.AWS,
      SkillNames.CELERY,
      SkillNames.DOCKER,
    ],
  },
  {
    id: 2,
    startDate: "Apr 2025",
    endDate: "Nov 2025",
    title: "AI ML Engineer",
    company: "WeyBee Solutions Pvt. Ltd, Ahmedabad, Gujarat",
    description: [
      "Developed and maintained scalable backend services using Python, FastAPI, and REST APIs, implementing asynchronous request handling, API integrations, data processing, and robust exception management for AI-powered application workflows.",
      "Contributed to the development and integration of Agentic AI and LLM-powered workflows, including AI agent architectures, workflow orchestration, API-based model integration, and backend communication between intelligent components.",
      "Implemented centralized application logging and monitoring using the ELK Stack (Elasticsearch, Filebeat, and Kibana), integrating structured JSON logging, request tracking, exception monitoring, and Docker-based deployment configurations.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.FASTAPI,
      SkillNames.LANGCHAIN,
      SkillNames.DOCKER,
      SkillNames.GIT,
    ],
  },
  {
    id: 3,
    startDate: "Oct 2023",
    endDate: "Mar 2025",
    title: "AI ML Engineer",
    company: "Indian ION Exchange & Chemical Limited, Ahmedabad, Gujarat",
    description: [
      "Developed a customer order booking classification model trained on ~30,000 leads, identifying 352 high-probability customers likely to convert into orders.",
      "Built and evaluated multiple regression models for lead conversion prediction, achieving top performance with XGBoost and identifying 64 high-probability leads for dispatch prioritization.",
      "Built an AI-based voice transcription system to convert CRM call recordings into text using a local Whisper model with a FastAPI service and fallback to online APIs to reduce costs.",
      "Designed and implemented end-to-end MLOps pipelines automating data preprocessing, feature engineering, model training, experiment tracking (MLflow), model versioning, and Dockerized FastAPI deployments.",
      "Designed and deployed a production-grade RAG-based AI system — 'AI-Driven City Water Demand and Supply Insights' — using Gemini Pro LLM combining internal data with real-time web search via a Dockerized FastAPI service.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.FASTAPI,
      SkillNames.MLFLOW,
      SkillNames.TENSORFLOW,
      SkillNames.DOCKER,
      SkillNames.POSTGRESQL,
    ],
  },
];

export type Education = {
  id: number;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
};

export const EDUCATION: Education[] = [
  {
    id: 1,
    degree: "Masters in Computer Science – Data Science & Artificial Intelligence",
    institution: "Woolf University",
    location: "Online",
    startDate: "June 2024",
    endDate: "June 2026",
  },
  {
    id: 2,
    degree: "Bachelor of Commerce",
    institution: "Veer Narmad South Gujarat University",
    location: "Surat, Gujarat",
    startDate: "Jul 2018",
    endDate: "Jul 2021",
  },
];

export const CERTIFICATIONS: string[] = [
  "Generative AI (Udemy - Krish Naik)",
  "Full Stack Data Scientist (AlmaBetter)",
  "Complete MLOps Bootcamp (Udemy)",
  "AI Engineer Core Track (Udemy)",
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
