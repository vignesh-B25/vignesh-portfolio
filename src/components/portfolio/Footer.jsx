import React from "react";
import { Command, Sparkles } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";

const Footer = ({ onOpenCmd, onOpenAI }) => {
  return (
    <footer
      className="border-t py-8"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-primary)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6">
        <div className="flex items-center gap-2" style={{ color: "var(--color-t-secondary)" }}>
          <span className="font-mono font-bold" style={{ color: "var(--color-highlight)" }}>
            {PROFILE.monogram}
          </span>
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.roleHeadline} · Built with React, Vite &amp; Tailwind CSS.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCmd}
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono transition hover:border-[var(--color-highlight)]"
            style={{
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
              color: "var(--color-t-secondary)",
            }}
          >
            <Command className="h-3 w-3" />
            <span>Ctrl / Cmd + K</span>
          </button>

          <button
            type="button"
            onClick={onOpenAI}
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-medium transition hover:border-[var(--color-highlight)]"
            style={{
              backgroundColor: "var(--color-highlight-dim)",
              borderColor: "var(--color-border)",
              color: "var(--color-highlight)",
            }}
          >
            <Sparkles className="h-3 w-3" />
            <span>Ask AI Assistant</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
