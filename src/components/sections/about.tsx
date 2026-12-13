import { CERTIFICATIONS, EDUCATION } from "@/data/constants";

export default function AboutSection() {
  return (
    <section id="about" className="home-about home-content" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <div className="home-about-content">
        <p>
          I&apos;m Kalpesh Rajput, an AI/ML Engineer based in Pune with 2+ years of experience designing and deploying production-grade Agentic AI applications, LLM-powered systems, and Retrieval-Augmented Generation (RAG) solutions.
        </p>
        <p>
          My work spans LangGraph multi-agent orchestration, Google ADK, Model Context Protocol (MCP), LLMOps/MLOps pipelines, and scalable FastAPI backends with Docker, AWS, and PostgreSQL.
        </p>
      </div>
      <ul className="home-specialties" aria-label="Areas of focus">
        <li>Agentic AI &amp; Multi-Agent Systems</li>
        <li>RAG &amp; LLM Engineering</li>
        <li>MLOps &amp; Scalable Backends</li>
      </ul>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            Education
          </h3>
          <ul className="space-y-4">
            {EDUCATION.map((edu) => (
              <li key={edu.id} className="border-l-2 border-border pl-4">
                <p className="font-semibold text-foreground">{edu.degree}</p>
                <p className="text-sm text-muted-foreground">
                  {edu.institution} · {edu.location}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {edu.startDate} – {edu.endDate}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            Certifications
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
