import React, { useState } from "react";
import { Briefcase, Building2, ExternalLink, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { AUDIENCE_MODES, EXPERIENCE_TIMELINE, PROFILE } from "../../data/portfolioData";

const AudienceSwitcher = () => {
  const [mode, setMode] = useState("recruiter");
  const active = AUDIENCE_MODES[mode];

  return (
    <section id="about" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Dual Audience Switcher */}
        <div className="surface-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <p
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--color-highlight)" }}
              >
                Dual-Track Positioning
              </p>
              <h2
                className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: "var(--color-t-primary)" }}
              >
                {active.title}
              </h2>
            </div>

            <div
              className="inline-flex rounded-xl border p-1 self-start"
              style={{
                backgroundColor: "var(--color-secondary)",
                borderColor: "var(--color-border)",
              }}
            >
              <button
                type="button"
                onClick={() => setMode("recruiter")}
                className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm"
                style={
                  mode === "recruiter"
                    ? {
                        backgroundColor: "var(--color-highlight)",
                        color: "var(--color-highlight-text)",
                      }
                    : { color: "var(--color-t-secondary)" }
                }
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>For Recruiters</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("client")}
                className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm"
                style={
                  mode === "client"
                    ? {
                        backgroundColor: "var(--color-highlight)",
                        color: "var(--color-highlight-text)",
                      }
                    : { color: "var(--color-t-secondary)" }
                }
              >
                <Users className="h-3.5 w-3.5" />
                <span>For Freelance Clients</span>
              </button>
            </div>
          </div>

          <p
            className="mt-4 max-w-3xl text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--color-t-secondary)" }}
          >
            {active.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {active.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border p-4 transition hover:border-[var(--color-border-strong)]"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border)",
                }}
              >
                <h3
                  className="font-display text-base font-semibold"
                  style={{ color: "var(--color-t-primary)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-1.5 text-sm leading-relaxed"
                  style={{ color: "var(--color-t-secondary)" }}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* AI-Era Engineering Philosophy */}
          <div
            className="mt-6 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-start sm:p-5"
            style={{
              backgroundColor: "var(--color-highlight-dim)",
              borderColor: "var(--color-border-strong)",
            }}
          >
            <ShieldCheck
              className="h-5 w-5 shrink-0 mt-0.5"
              style={{ color: "var(--color-highlight)" }}
            />
            <div className="space-y-1">
              <p
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--color-highlight)" }}
              >
                Engineering Philosophy in the AI Era
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-t-primary)" }}
              >
                {PROFILE.philosophy}
              </p>
            </div>
          </div>
        </div>

        {/* Experience & Education Timeline */}
        <div className="mt-10">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--color-highlight)" }}
              >
                Track Record
              </p>
              <h3
                className="font-display mt-1 text-2xl font-bold"
                style={{ color: "var(--color-t-primary)" }}
              >
                Experience &amp; Education
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {EXPERIENCE_TIMELINE.map((entry, idx) => (
              <div key={entry.role + entry.period} className="surface-card flex flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-md px-2.5 py-1 font-mono text-[11px] font-medium"
                      style={{
                        backgroundColor: "var(--color-secondary)",
                        color: "var(--color-highlight)",
                      }}
                    >
                      {entry.period}
                    </span>
                    {idx === 2 ? (
                      <GraduationCap className="h-4 w-4" style={{ color: "var(--color-t-muted)" }} />
                    ) : (
                      <Building2 className="h-4 w-4" style={{ color: "var(--color-t-muted)" }} />
                    )}
                  </div>
                  <h4
                    className="font-display mt-3 text-lg font-bold"
                    style={{ color: "var(--color-t-primary)" }}
                  >
                    {entry.role}
                  </h4>
                  <p
                    className="mt-0.5 text-sm font-medium"
                    style={{ color: "var(--color-t-secondary)" }}
                  >
                    {entry.company}
                  </p>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--color-t-secondary)" }}
                  >
                    {entry.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: "var(--color-border)" }}>
                  <span style={{ color: "var(--color-t-muted)" }}>{entry.location}</span>
                  {entry.liveLink && (
                    <a
                      href={entry.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium hover:underline"
                      style={{ color: "var(--color-highlight)" }}
                    >
                      <span>{entry.liveLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AudienceSwitcher;
