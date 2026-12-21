import React from "react";
import { ArrowUpRight, ExternalLink, Github, Layers, Lock } from "lucide-react";
import { CASE_STUDIES, PROFILE } from "../../data/portfolioData";

const CaseStudiesSection = ({ onSelectStudy }) => {
  return (
    <section id="projects" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--color-highlight)" }}
            >
              Production Case Studies
            </p>
            <h2
              className="font-display mt-1 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-t-primary)" }}
            >
              Enterprise Systems Engineered
            </h2>
            <p
              className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--color-t-secondary)" }}
            >
              Deep architectural breakdowns across CRM, multi-tenant payroll, e-signature, and GST accounting. Current-employer details are NDA-protected; OCRM is publicly linked.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border px-4 py-2.5 text-xs font-semibold transition hover:border-[var(--color-highlight)] sm:self-auto"
            style={{
              backgroundColor: "var(--color-primary)",
              borderColor: "var(--color-border-strong)",
              color: "var(--color-t-primary)",
            }}
          >
            <Github className="h-4 w-4" />
            <span>Explore GitHub Code</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-60" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="surface-card group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--color-highlight)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--color-highlight-dim)",
                      color: "var(--color-highlight)",
                    }}
                  >
                    {study.nda && <Lock className="h-3 w-3" />}
                    {study.badge}
                  </span>

                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition hover:border-[var(--color-highlight)]"
                      style={{
                        backgroundColor: "var(--color-secondary)",
                        borderColor: "var(--color-border)",
                        color: "var(--color-highlight)",
                      }}
                    >
                      <span>Live Site</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <h3
                  className="font-display mt-4 text-xl font-bold tracking-tight sm:text-2xl"
                  style={{ color: "var(--color-t-primary)" }}
                >
                  {study.title}
                </h3>

                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: "var(--color-t-secondary)" }}
                >
                  {study.oneLiner}
                </p>

                {/* Metrics chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-md px-2.5 py-1 font-mono text-[11px] font-medium"
                      style={{
                        backgroundColor: "var(--color-secondary)",
                        color: "var(--color-t-primary)",
                      }}
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5 pb-4">
                  {study.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: "var(--color-canvas)",
                        borderColor: "var(--color-border)",
                        color: "var(--color-t-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  className="flex items-center justify-between border-t pt-4"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-xs"
                    style={{ color: "var(--color-t-muted)" }}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{study.architectureFlow.length}-Stage Architecture</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectStudy(study)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold transition group-hover:translate-x-0.5 sm:text-sm"
                    style={{ color: "var(--color-highlight)" }}
                  >
                    <span>Inspect Architecture</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
