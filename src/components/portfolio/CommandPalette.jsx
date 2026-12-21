import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { CASE_STUDIES, PROFILE } from "../../data/portfolioData";

const CommandPalette = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onSelectStudy,
  onOpenAI,
}) => {
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setFeedback("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const actions = useMemo(() => {
    const scrollTo = (id) => {
      onClose();
      setTimeout(() => {
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    };

    const copyText = async (label, value) => {
      try {
        await navigator.clipboard.writeText(value);
        setFeedback(`Copied ${label}: ${value}`);
        setTimeout(() => {
          setFeedback("");
          onClose();
        }, 900);
      } catch {
        onClose();
      }
    };

    return [
      {
        group: "AI & Controls",
        id: "ask-ai",
        label: "Ask AI Assistant About Vignesh",
        icon: Sparkles,
        run: () => {
          onClose();
          onOpenAI();
        },
      },
      {
        group: "AI & Controls",
        id: "toggle-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        group: "AI & Controls",
        id: "download-resume",
        label: "Download Resume PDF",
        icon: Download,
        run: () => {
          const link = document.createElement("a");
          link.href = PROFILE.resumePath;
          link.download = "Vignesh-B-Resume.pdf";
          link.click();
          onClose();
        },
      },
      {
        group: "Navigate",
        id: "nav-about",
        label: "Jump to About & Recruiter / Client Switcher",
        icon: ArrowRight,
        run: () => scrollTo("#about"),
      },
      {
        group: "Navigate",
        id: "nav-projects",
        label: "Jump to Enterprise Case Studies",
        icon: ArrowRight,
        run: () => scrollTo("#projects"),
      },
      {
        group: "Navigate",
        id: "nav-services",
        label: "Jump to Freelance Services & Process",
        icon: ArrowRight,
        run: () => scrollTo("#services"),
      },
      {
        group: "Navigate",
        id: "nav-skills",
        label: "Jump to AI, Mobile & Full-Stack Skills",
        icon: ArrowRight,
        run: () => scrollTo("#skills"),
      },
      {
        group: "Navigate",
        id: "nav-contact",
        label: "Jump to Contact & Inquiry Form",
        icon: ArrowRight,
        run: () => scrollTo("#contact"),
      },
      ...CASE_STUDIES.map((study) => ({
        group: "Inspect Case Studies",
        id: `study-${study.id}`,
        label: `Inspect Architecture: ${study.title}`,
        icon: Layers,
        run: () => {
          onClose();
          onSelectStudy(study);
        },
      })),
      {
        group: "Quick Contact & Links",
        id: "copy-email",
        label: `Copy Email (${PROFILE.email})`,
        icon: Copy,
        run: () => copyText("email", PROFILE.email),
      },
      {
        group: "Quick Contact & Links",
        id: "copy-phone",
        label: `Copy Phone (${PROFILE.phone})`,
        icon: Copy,
        run: () => copyText("phone", PROFILE.phone),
      },
      {
        group: "Quick Contact & Links",
        id: "open-ocrm",
        label: "Open Live Product: OCRM (ocrm.inklidox.com)",
        icon: ExternalLink,
        run: () => {
          window.open("https://ocrm.inklidox.com/", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        group: "Quick Contact & Links",
        id: "open-github",
        label: "Open GitHub (vignesh-B25)",
        icon: ExternalLink,
        run: () => {
          window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        group: "Quick Contact & Links",
        id: "open-linkedin",
        label: "Open LinkedIn Profile",
        icon: ExternalLink,
        run: () => {
          window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [theme, onClose, onToggleTheme, onSelectStudy, onOpenAI]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="surface-card w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: "var(--color-border)" }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: "var(--color-highlight)" }} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, skill, project, or action..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--color-t-primary)" }}
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1"
            style={{ color: "var(--color-t-muted)" }}
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {feedback && (
          <div
            className="border-b px-4 py-2 font-mono text-xs"
            style={{
              backgroundColor: "var(--color-highlight-dim)",
              borderColor: "var(--color-border)",
              color: "var(--color-highlight)",
            }}
          >
            {feedback}
          </div>
        )}

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p
              className="px-3 py-6 text-center text-sm"
              style={{ color: "var(--color-t-muted)" }}
            >
              No matching commands. Try &ldquo;AI&rdquo;, &ldquo;OCRM&rdquo;, or &ldquo;Resume&rdquo;.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--color-highlight)" }}
                    />
                    <span
                      className="truncate text-sm font-medium"
                      style={{ color: "var(--color-t-primary)" }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span
                    className="shrink-0 font-mono text-[10px] uppercase"
                    style={{ color: "var(--color-t-muted)" }}
                  >
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
