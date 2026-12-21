import React, { useEffect } from "react";
import { ArrowRight, CheckCircle2, ExternalLink, Lock, Layers, X } from "lucide-react";

const CaseStudyModal = ({ study, onClose }) => {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="surface-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border transition hover:border-[var(--color-highlight)]"
          style={{
            backgroundColor: "var(--color-secondary)",
            borderColor: "var(--color-border)",
            color: "var(--color-t-primary)",
          }}
          aria-label="Close case study"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium"
              style={{
                backgroundColor: "var(--color-highlight-dim)",
                color: "var(--color-highlight)",
              }}
            >
              {study.nda && <Lock className="h-3 w-3" />}
              {study.badge}
            </span>
            <span className="font-mono text-xs" style={{ color: "var(--color-t-muted)" }}>
              {study.period}
            </span>
          </div>

          <h3
            className="font-display mt-3 text-2xl font-bold sm:text-3xl"
            style={{ color: "var(--color-t-primary)" }}
          >
            {study.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-t-secondary)" }}>
            {study.oneLiner}
          </p>

          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: "var(--color-highlight)",
                color: "var(--color-highlight-text)",
              }}
            >
              <span>Visit Live Product</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Interactive System Architecture Flow */}
        <div
          className="mt-6 rounded-2xl border p-4 sm:p-5"
          style={{
            backgroundColor: "var(--color-canvas)",
            borderColor: "var(--color-border)",
          }}
        >
          <div className="mb-3 flex items-center gap-2">
            <Layers className="h-4 w-4" style={{ color: "var(--color-highlight)" }} />
            <p
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-highlight)" }}
            >
              System Architecture Flow
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
            {study.architectureFlow.map((node, idx) => (
              <div
                key={node.step}
                className="relative rounded-xl border p-3"
                style={{
                  backgroundColor: "var(--color-primary)",
                  borderColor: "var(--color-border-strong)",
                }}
              >
                <span
                  className="font-mono text-[10px] font-semibold uppercase"
                  style={{ color: "var(--color-highlight)" }}
                >
                  0{idx + 1} · {node.step}
                </span>
                <p
                  className="mt-1 text-xs font-medium leading-snug"
                  style={{ color: "var(--color-t-primary)" }}
                >
                  {node.detail}
                </p>
                {idx < study.architectureFlow.length - 1 && (
                  <ArrowRight
                    className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 z-10"
                    style={{ color: "var(--color-highlight)" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div
            className="rounded-2xl border p-4"
            style={{
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
            }}
          >
            <p
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-highlight)" }}
            >
              The Problem
            </p>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-t-secondary)" }}>
              {study.problem}
            </p>
          </div>
          <div
            className="rounded-2xl border p-4"
            style={{
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
            }}
          >
            <p
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-highlight)" }}
            >
              Hardest Engineering Challenge
            </p>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-t-secondary)" }}>
              {study.challenge}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p
            className="font-mono text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--color-highlight)" }}
          >
            Measurable Execution &amp; Impact
          </p>
          <ul className="mt-3 space-y-2.5">
            {study.impact.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed"
                style={{ color: "var(--color-t-primary)" }}
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--color-highlight)" }}
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--color-border)" }}>
          <div className="flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border px-2.5 py-1 font-mono text-xs"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-t-secondary)",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;
