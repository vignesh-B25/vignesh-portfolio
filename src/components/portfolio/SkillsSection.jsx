import React, { useState } from "react";
import { Cpu, Sparkles } from "lucide-react";
import { SKILL_CATEGORIES } from "../../data/portfolioData";

const SkillsSection = () => {
  const [selectedTab, setSelectedTab] = useState("all");

  const visibleCategories =
    selectedTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedTab);

  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--color-highlight)" }}
            >
              Technical Matrix
            </p>
            <h2
              className="font-display mt-1 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-t-primary)" }}
            >
              AI-Era Engineering Stack
            </h2>
            <p
              className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--color-t-secondary)" }}
            >
              Combining enterprise full-stack web &amp; mobile engineering (React, React Native, Flutter, Node.js, PostgreSQL, Redis) with Python, LLMs, SLMs, RAG, MCP, and agentic workflows.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTab("all")}
            className="rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm"
            style={
              selectedTab === "all"
                ? {
                    backgroundColor: "var(--color-highlight)",
                    borderColor: "var(--color-highlight)",
                    color: "var(--color-highlight-text)",
                  }
                : {
                    backgroundColor: "var(--color-primary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-t-secondary)",
                  }
            }
          >
            All Capabilities
          </button>

          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedTab(category.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm"
              style={
                selectedTab === category.id
                  ? {
                      backgroundColor: "var(--color-highlight)",
                      borderColor: "var(--color-highlight)",
                      color: "var(--color-highlight-text)",
                    }
                  : {
                      backgroundColor: "var(--color-primary)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-t-secondary)",
                    }
              }
            >
              {category.highlight && <Sparkles className="h-3.5 w-3.5" />}
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className={`surface-card rounded-3xl p-6 ${
                category.highlight ? "md:col-span-2" : ""
              }`}
              style={
                category.highlight
                  ? { borderColor: "var(--color-border-strong)" }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: "var(--color-highlight-dim)",
                      borderColor: "var(--color-border-strong)",
                      color: "var(--color-highlight)",
                    }}
                  >
                    {category.highlight ? (
                      <Sparkles className="h-4 w-4" />
                    ) : (
                      <Cpu className="h-4 w-4" />
                    )}
                  </div>
                  <h3
                    className="font-display text-lg font-bold sm:text-xl"
                    style={{ color: "var(--color-t-primary)" }}
                  >
                    {category.label}
                  </h3>
                </div>
                {category.highlight && (
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                    style={{
                      backgroundColor: "var(--color-highlight-dim)",
                      color: "var(--color-highlight)",
                    }}
                  >
                    AI-Era Focus
                  </span>
                )}
              </div>

              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: "var(--color-t-secondary)" }}
              >
                {category.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition hover:border-[var(--color-highlight)]"
                    style={{
                      backgroundColor: "var(--color-secondary)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-t-primary)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
