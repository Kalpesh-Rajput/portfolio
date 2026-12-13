import { config } from "./config";

export const apps = [
  {
    slug: "ai-lead-generation",
    name: "AI Lead Generation & Outreach",
    category: "Automation / LLM Agents",
    description:
      "End-to-end n8n automation pipeline extracting leads via Apify, summarizing websites with Hugging Face LLMs, and generating personalized outreach.",
    platform: "n8n · Hugging Face · Google Sheets",
    href: "/#projects",
    action: "View Project",
    external: false,
  },
  {
    slug: "dg-workshop-whatsapp",
    name: "DG Workshop AI Agent",
    category: "Agentic AI / Multi-Channel",
    description:
      "Production WhatsApp & Telegram customer service agent powered by OpenClaw and Google Gemini 2.0 Flash with automated reminders and bookings.",
    platform: "OpenClaw · Gemini 2.0 Flash · Docker",
    href: "/#projects",
    action: "View Project",
    external: false,
  },
  {
    slug: "edubot-pro",
    name: "EduBot Pro",
    category: "Fine-Tuning / RAG",
    description:
      "Education-domain LLM chatbot using QLoRA fine-tuning on TinyLlama (1.1B), FAISS RAG, LangChain LCEL, and Groq LLaMA-3.3-70B.",
    platform: "PyTorch · FAISS · Gradio",
    href: "/#projects",
    action: "View Project",
    external: false,
  },
  {
    slug: "audio-transcriber-whisper",
    name: "Audio Transcriber (Whisper)",
    category: "Speech AI / Local Inference",
    description:
      "Offline multi-language speech-to-text system using faster-whisper (CTranslate2) with .srt/.vtt subtitle generation, VAD, Streamlit UI, and CLI.",
    platform: "faster-whisper · Streamlit · CLI",
    href: "/#projects",
    action: "View Project",
    external: false,
  },
  {
    slug: "medical-rag-digital-twin",
    name: "Medical RAG + Digital Twin",
    category: "Healthcare AI / RAG",
    description:
      "Grounded medical RAG chatbot with ChromaDB, sentence-transformers, Groq LLM, voice input, and a patient vitals Digital Twin.",
    platform: "ChromaDB · Groq · Streamlit",
    href: config.social.github,
    action: "View on GitHub",
    external: true,
  },
];
