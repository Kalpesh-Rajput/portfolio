const config = {
  title: "Kalpesh Rajput | AI/ML Engineer",
  description: {
    long: "Explore the portfolio of Kalpesh Rajput, an AI/ML Engineer with 2+ years of experience designing and deploying production-grade Agentic AI applications, LLM-powered systems, and Retrieval-Augmented Generation (RAG) solutions. Skilled in LangChain, LangGraph, Google ADK, FastAPI, Docker, AWS, and PostgreSQL.",
    short:
      "Portfolio of Kalpesh Rajput — AI/ML Engineer specializing in Agentic AI, LLM orchestration, RAG pipelines, and scalable backend systems.",
  },
  keywords: [
    "Kalpesh Rajput",
    "portfolio",
    "AI/ML Engineer",
    "Agentic AI",
    "Multi-Agent Systems",
    "LangGraph",
    "LangChain",
    "Google ADK",
    "MCP",
    "RAG",
    "LLM Engineering",
    "LLMOps",
    "MLOps",
    "FastAPI",
    "Python",
    "Docker",
    "AWS",
    "PostgreSQL",
    "Pune",
  ],
  author: "Kalpesh Rajput",
  email: "kr342803@gmail.com",
  phone: "+91 7405542960",
  location: "Pune, Maharashtra",
  site: "https://kalpeshrajput.dev",

  // for github stars button
  githubUsername: "Kalpesh-Rajput",
  githubRepo: "portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/kalpesh-rajput",
    github: "https://github.com/Kalpesh-Rajput",
  },
};
export { config };
