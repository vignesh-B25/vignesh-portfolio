import React, { useState } from "react";
import {
  Command,
  Download,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PROFILE } from "../../data/portfolioData";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Case Studies", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Skills & AI", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ theme, onToggleTheme, onOpenCmd, onOpenAI }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: "var(--color-glass)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-mono font-semibold"
            style={{
              backgroundColor: "var(--color-highlight-dim)",
              borderColor: "var(--color-highlight)",
              color: "var(--color-highlight)",
            }}
          >
            {PROFILE.monogram}
          </span>
          <span style={{ color: "var(--color-t-primary)" }}>{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-[var(--color-highlight)]"
              style={{ color: "var(--color-t-secondary)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAI}
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition hover:border-[var(--color-highlight)]"
            style={{
              backgroundColor: "var(--color-highlight-dim)",
              borderColor: "var(--color-border-strong)",
              color: "var(--color-highlight)",
            }}
            title="Ask AI about Vignesh"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>

          <button
            type="button"
            onClick={onOpenCmd}
            className="hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-mono transition hover:border-[var(--color-border-strong)] sm:inline-flex"
            style={{
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
              color: "var(--color-t-secondary)",
            }}
            title="Open Command Palette (Ctrl+K / Cmd+K)"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition hover:border-[var(--color-border-strong)]"
            style={{
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
              color: "var(--color-t-secondary)",
            }}
            aria-label="Toggle dark or light theme"
            title="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href={PROFILE.resumePath}
            download="Vignesh-B-Resume.pdf"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:opacity-90 sm:inline-flex"
            style={{
              backgroundColor: "var(--color-highlight)",
              color: "var(--color-highlight-text)",
            }}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border md:hidden"
            style={{
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
              color: "var(--color-t-primary)",
            }}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-4 md:hidden"
          style={{
            backgroundColor: "var(--color-primary)",
            borderColor: "var(--color-border)",
          }}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium"
                style={{ color: "var(--color-t-primary)" }}
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCmd();
                }}
                className="flex-1 rounded-lg border px-3 py-2 text-xs font-mono"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-t-secondary)",
                }}
              >
                Command Menu
              </button>
              <a
                href={PROFILE.resumePath}
                download="Vignesh-B-Resume.pdf"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--color-highlight)",
                  color: "var(--color-highlight-text)",
                }}
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
