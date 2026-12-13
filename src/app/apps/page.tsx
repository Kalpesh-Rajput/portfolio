import "./apps.css";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cpu,
  FileAudio,
  HeartPulse,
  Workflow,
} from "lucide-react";
import { apps } from "@/data/apps";
import { appMetadata } from "@/lib/app-metadata";
import { config } from "@/data/config";

export const metadata = appMetadata(
  "Apps & Projects | Kalpesh Rajput",
  "Explore Agentic AI systems, RAG pipelines, fine-tuned LLM chatbots, and speech-to-text tools built by Kalpesh Rajput.",
  "/apps",
);

export default function AppsPage() {
  return (
    <main id="main-content" className="apps-directory">
      <div className="apps-container">
        <nav className="apps-nav" aria-label="App directory navigation">
          <Link href="/">
            <ArrowLeft size={16} /> Back to portfolio
          </Link>
          <span>KALPESH RAJPUT / PROJECTS</span>
        </nav>
        <header className="apps-intro">
          <span className="apps-eyebrow">THE COLLECTION</span>
          <h1>AI Systems &amp; Projects</h1>
          <p>
            Explore Agentic AI workflows, RAG pipelines, and applied ML tools, or visit{" "}
            <a href={config.social.github} target="_blank" rel="noopener noreferrer">
              <u>GitHub</u>
            </a>
            .
          </p>
        </header>
        <div className="apps-section-label">
          <h2>Featured work</h2>
          <span>{String(apps.length).padStart(2, "0")} PROJECTS</span>
        </div>
        <div className="apps-grid">
          {apps.map((app, index) => (
            <article className={`directory-card ${app.slug}`} key={app.slug}>
              <div className="directory-art" aria-hidden="true">
                <span className="directory-index">0{index + 1}</span>
                {app.slug === "ai-lead-generation" ? (
                  <Workflow strokeWidth={1.3} />
                ) : app.slug === "dg-workshop-whatsapp" ? (
                  <Bot strokeWidth={1.3} />
                ) : app.slug === "edubot-pro" ? (
                  <Cpu strokeWidth={1.3} />
                ) : app.slug === "audio-transcriber-whisper" ? (
                  <FileAudio strokeWidth={1.3} />
                ) : (
                  <HeartPulse strokeWidth={1.3} />
                )}
                <span className="directory-art-caption">{app.platform}</span>
              </div>
              <div className="directory-card-body">
                <span className="apps-eyebrow">{app.category}</span>
                <h3>{app.name}</h3>
                <p>{app.description}</p>
                <span className="directory-platform">{app.platform}</span>
                {app.external ? (
                  <a
                    className="directory-action"
                    href={app.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {app.action}
                    <ArrowUpRight size={18} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link className="directory-action" href={app.href}>
                    {app.action}
                    <ArrowRight size={18} />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
        <footer className="apps-footer">
          <span>AI/ML systems &amp; open-source projects.</span>
          <Link href="/">Return home</Link>
        </footer>
      </div>
    </main>
  );
}
