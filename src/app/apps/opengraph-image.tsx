import { socialImage } from "@/components/apps/social-image";
export const alt =
  "Projects by Kalpesh Rajput — Agentic AI, RAG Pipelines, and LLM Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return socialImage({
    label: "KALPESH RAJPUT / PROJECTS",
    headline: "Agentic AI. RAG Pipelines. LLM Systems.",
    accent: "#94a3b8",
    background: "#020817",
    color: "#f8fafc",
  });
}
