import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { config } from "./config";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            GitHub
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Py</span>,
  },
  langchain: {
    title: "LangChain",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">LC</span>,
  },
  rag: {
    title: "RAG",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">RAG</span>,
  },
  llm: {
    title: "LLMs",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">LLM</span>,
  },
  groq: {
    title: "Groq",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Gq</span>,
  },
  gemini: {
    title: "Gemini 2.0",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Gm</span>,
  },
  faiss: {
    title: "FAISS",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">FS</span>,
  },
  chromadb: {
    title: "ChromaDB",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">CD</span>,
  },
  streamlit: {
    title: "Streamlit",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">St</span>,
  },
  gradio: {
    title: "Gradio",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Gr</span>,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Dk</span>,
  },
  n8n: {
    title: "n8n",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">n8n</span>,
  },
  whisper: {
    title: "Whisper",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Wh</span>,
  },
  restapi: {
    title: "REST APIs",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">API</span>,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  summary: string;
  contribution: string;
  preview?: { src: string; caption: string };
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "ai-lead-generation",
    category: "Automation / LLM Agents",
    title: "AI Lead Generation & Outreach Automation System",
    summary:
      "End-to-end automation pipeline extracting leads via Apify, scraping company websites, and generating personalized cold outreach emails.",
    contribution:
      "Designed n8n workflow orchestration, Hugging Face LLM summarization, and Google Sheets lead tracking.",
    src: "/assets/projects-screenshots/ai-lead-generation.png",
    screenshots: [],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.n8n,
        PROJECT_SKILLS.llm,
        PROJECT_SKILLS.restapi,
      ],
    },
    live: "#",
    github: config.social.github,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Automated Lead Extraction &amp; Context-Aware Outreach
          </TypographyP>
          <TypographyP className="font-mono">
            An end-to-end automation pipeline built with n8n, Apify, Hugging Face LLM APIs, and Google Sheets to turn raw company data into tailored outreach campaigns.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <p className="font-mono mb-2">
            • Designed an end-to-end automation pipeline using n8n to extract leads via Apify, scrape company websites, and structure raw data for processing.
            <br />
            • Leveraged Hugging Face LLM APIs to generate business summaries and create personalized, context-aware cold emails based on extracted website data.
            <br />
            • Built a scalable workflow integrating APIs and Google Sheets for lead tracking, reducing manual effort and enabling efficient outreach automation.
          </p>
        </div>
      );
    },
  },
  {
    id: "dg-workshop-whatsapp",
    category: "Agentic AI / Multi-Channel",
    title: "DG Workshop – AI WhatsApp Service Agent",
    summary:
      "Production-ready AI WhatsApp chatbot handling customer queries, service history lookup, appointment booking, and Telegram admin alerts.",
    contribution:
      "Built the OpenClaw + Gemini 2.0 Flash agent, multi-channel WhatsApp/Telegram orchestration, and Dockerized integrations.",
    src: "/assets/projects-screenshots/dg-workshop.png",
    screenshots: [],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.gemini,
        PROJECT_SKILLS.llm,
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.restapi,
      ],
    },
    live: "#",
    github: config.social.github,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            24/7 Multi-Channel AI Customer Service Agent
          </TypographyP>
          <TypographyP className="font-mono">
            A production-ready AI-powered WhatsApp chatbot using OpenClaw and Google Gemini 2.0 Flash with real-time Telegram admin notifications and Google Sheets data retrieval.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <p className="font-mono mb-2">
            • Built a production-ready AI-powered WhatsApp chatbot using OpenClaw and Google Gemini 2.0 Flash to handle customer queries, service history lookup, appointment booking, and automated responses.
            <br />
            • Designed a multi-channel system integrating WhatsApp (customer interaction) and Telegram (admin alerts) with real-time notifications and workflow orchestration using Docker and API integrations.
            <br />
            • Implemented intelligent automation including insurance/service reminders, multi-language support, and Google Sheets-based data retrieval, enabling 24/7 AI-driven customer engagement.
          </p>
        </div>
      );
    },
  },
  {
    id: "edubot-pro",
    category: "Fine-Tuning / RAG",
    title: "EduBot Pro – Education Domain LLM Chatbot",
    summary:
      "Domain-specific education AI chatbot combining QLoRA fine-tuning on TinyLlama (1.1B), FAISS RAG, and Groq LLaMA-3.3-70B inference.",
    contribution:
      "Fine-tuned TinyLlama on 52K+ samples, engineered history-aware LangChain LCEL retrieval, and deployed the Gradio UI.",
    src: "/assets/projects-screenshots/edubot-pro.png",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.gradio],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.langchain,
        PROJECT_SKILLS.faiss,
        PROJECT_SKILLS.groq,
        PROJECT_SKILLS.rag,
      ],
    },
    live: "#",
    github: config.social.github,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Fine-Tuned Education Chatbot with History-Aware RAG
          </TypographyP>
          <TypographyP className="font-mono">
            An end-to-end education domain AI assistant combining QLoRA fine-tuning, FAISS semantic retrieval, LangChain LCEL, and high-speed Groq inference.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <p className="font-mono mb-2">
            • Built an end-to-end domain-specific AI chatbot using QLoRA fine-tuning on TinyLlama (1.1B) with 52K+ HuggingFace dataset samples, adapting the model for education industry use cases.
            <br />
            • Designed a RAG pipeline using FAISS, LangChain LCEL, and history-aware retrieval to generate context-grounded responses with multi-turn conversation memory.
            <br />
            • Integrated Groq LLaMA-3.3-70B for high-speed inference and deployed an interactive chatbot using Gradio, enabling real-time AI-driven user interaction.
          </p>
        </div>
      );
    },
  },
  {
    id: "audio-transcriber-whisper",
    category: "Speech AI / Local Inference",
    title: "Audio Transcriber (Whisper) – Offline Speech-to-Text System",
    summary:
      "Offline multi-language speech-to-text system built with faster-whisper (CTranslate2), supporting .srt/.vtt subtitles, VAD, and streaming output.",
    contribution:
      "Engineered the shared transcription core, Streamlit web UI, CLI tool, and CPU/GPU optimization with VAD.",
    src: "/assets/projects-screenshots/audio-transcriber.png",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.streamlit],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.whisper],
    },
    live: "#",
    github: config.social.github,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Offline Multi-Language Speech-to-Text &amp; Subtitle Engine
          </TypographyP>
          <TypographyP className="font-mono">
            A fast, private offline transcription suite powered by faster-whisper (CTranslate2) with both a Streamlit web interface and a terminal CLI sharing a unified core.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <p className="font-mono mb-2">
            • Built an offline speech-to-text application using faster-whisper (CTranslate2) with support for multi-language transcription, subtitle generation (.srt/.vtt), and real-time streaming output.
            <br />
            • Developed both a Streamlit-based web application and CLI tool sharing a common transcription core, enabling scalable and flexible usage across UI and terminal workflows.
            <br />
            • Optimized performance with CPU/GPU support, configurable model sizes, and optional VAD (voice activity detection), ensuring efficient and reliable transcription without external APIs.
          </p>
        </div>
      );
    },
  },
  {
    id: "medical-rag-digital-twin",
    category: "Healthcare AI / RAG",
    title: "Medical RAG Chatbot with Digital Twin",
    summary:
      "Medical-domain RAG chatbot with ChromaDB, sentence-transformer embeddings, Groq LLM, voice input, and a patient vitals Digital Twin.",
    contribution:
      "Built the document scraping and chunking pipeline, ChromaDB retrieval, voice-enabled Streamlit UI, and Digital Twin simulation.",
    src: "/assets/projects-screenshots/medical-rag.png",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.streamlit],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.chromadb,
        PROJECT_SKILLS.groq,
        PROJECT_SKILLS.rag,
      ],
    },
    live: "#",
    github: config.social.github,
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Grounded Medical RAG with Patient Vitals Digital Twin
          </TypographyP>
          <TypographyP className="font-mono">
            A medical-domain conversational assistant delivering source-cited answers alongside an interactive Digital Twin module simulating patient vitals.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Key Highlights</TypographyH3>
          <p className="font-mono mb-2">
            • Built a medical-domain chatbot using Retrieval-Augmented Generation (RAG) with ChromaDB vector store and sentence-transformer embeddings for context-aware response generation.
            <br />
            • Designed an end-to-end pipeline integrating document scraping, text chunking, semantic retrieval, and Groq LLM for grounded and source-cited answers.
            <br />
            • Developed a Streamlit-based interface with voice input and a Digital Twin module to simulate patient vitals, along with caching to optimize repeated query performance.
          </p>
        </div>
      );
    },
  },
];

export default projects;
