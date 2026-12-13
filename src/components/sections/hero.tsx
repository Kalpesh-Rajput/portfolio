import Link from "next/link";
import { ArrowRight, File } from "lucide-react";
import { buttonVariants } from "../ui/button";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";

export default function HeroSection() {
  return (
    <section id="hero" className="home-hero" aria-labelledby="hero-name">
      <div className="home-hero-copy">
        <p className="home-role">AI/ML Engineer · Agentic AI &amp; LLM Systems</p>
        <h1 id="hero-name">Kalpesh<br />Rajput<span>.</span></h1>
        <p className="home-introduction">
          I design and deploy production-grade Agentic AI applications, RAG pipelines, and scalable LLM backends.
        </p>
        <div className="home-hero-actions">
          <Link href="#projects" className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
            Explore Projects <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/resume"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "gap-2")}>
            <File size={18} aria-hidden="true" /> Resume
          </Link>
        </div>
        <nav className="home-social-links" aria-label="Contact and profiles">
          <Link href="#contact">Hire Me</Link>
          <a href={config.social.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
          <a href={config.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
          <a href={`mailto:${config.email}`}>Email</a>
        </nav>
      </div>
    </section>
  );
}
