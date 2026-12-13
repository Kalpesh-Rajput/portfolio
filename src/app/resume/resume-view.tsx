"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/data/config";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  SKILL_CATEGORIES,
} from "@/data/constants";
import projects from "@/data/projects";

export default function ResumeView() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width: 767px){ header { display: none !important; } } @media print { header, footer, .no-print { display: none !important; } }",
        }}
      />

      {/* Top bar: back (left) + print/save PDF (right) */}
      <div className="no-print mx-auto w-full max-w-4xl shrink-0 px-4 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <Button onClick={() => window.print()} className="gap-2 text-sm">
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </Button>
        </motion.div>
      </div>

      {/* Structured Resume Document */}
      <div className="mx-auto w-full max-w-4xl flex-1 px-4 pb-20">
        <motion.article
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-border bg-card p-6 md:p-10 text-card-foreground shadow-sm space-y-8"
        >
          {/* Header */}
          <header className="border-b border-border pb-6 text-center space-y-2">
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              {config.author}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              AI/ML Engineer · Agentic AI &amp; LLM Systems
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs md:text-sm text-muted-foreground pt-1">
              <a href={config.social.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
                GitHub
              </a>
              <a href={config.social.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
                LinkedIn
              </a>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5" /> {config.phone}
              </span>
              <a href={`mailto:${config.email}`} className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-foreground">
                <Mail className="h-3.5 w-3.5" /> {config.email}
              </a>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {config.location}
              </span>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-1">
              Summary
            </h2>
            <p className="text-sm leading-relaxed text-foreground/90">
              {config.description.long}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-1">
              Technical Skills
            </h2>
            <div className="space-y-1.5 text-sm">
              {SKILL_CATEGORIES.map((group) => (
                <p key={group.category} className="leading-relaxed">
                  <strong className="text-foreground">{group.category}:</strong>{" "}
                  <span className="text-muted-foreground">{group.items.join(", ")}</span>
                </p>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="space-y-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-1">
              Experience
            </h2>
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-base text-foreground">{exp.title}</h3>
                    <p className="text-sm text-muted-foreground">{exp.company}</p>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {exp.startDate} – {exp.endDate}
                  </span>
                </div>
                <ul className="list-disc list-outside ml-4 space-y-1 text-sm text-muted-foreground leading-relaxed">
                  {exp.description.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Education */}
          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-1">
              Education
            </h2>
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-sm">
                <div>
                  <p className="font-semibold text-foreground">{edu.institution}</p>
                  <p className="text-muted-foreground">{edu.degree}</p>
                </div>
                <div className="text-xs text-muted-foreground sm:text-right">
                  <p>{edu.location}</p>
                  <p className="font-mono">{edu.startDate} – {edu.endDate}</p>
                </div>
              </div>
            ))}
          </section>

          {/* Certifications */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-1">
              Certifications
            </h2>
            <p className="text-sm text-muted-foreground">{CERTIFICATIONS.join(" · ")}</p>
          </section>

          {/* Projects */}
          <section className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-1">
              Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <h3 className="font-semibold text-sm text-foreground">{proj.title}</h3>
                <p className="text-sm text-muted-foreground">{proj.summary}</p>
                <p className="text-xs text-muted-foreground/90">{proj.contribution}</p>
              </div>
            ))}
          </section>
        </motion.article>
      </div>
    </div>
  );
}
