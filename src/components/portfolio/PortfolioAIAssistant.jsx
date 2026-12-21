import React, { useEffect, useRef, useState } from "react";
import { Bot, ExternalLink, Send, Sparkles, X } from "lucide-react";
import {
  CASE_STUDIES,
  DELIVERY_PROCESS,
  EXPERIENCE_TIMELINE,
  FREELANCE_SERVICES,
  PROFILE,
  PROOF_METRICS,
  SKILL_CATEGORIES,
} from "../../data/portfolioData";

const SUGGESTED_PROMPTS = [
  "Give me his phone number & email",
  "Can he relocate to Bangalore, Chennai or Hyderabad?",
  "What AI, LLM, SLM & Python skills does he have?",
  "Can he build a mobile app, website or posters?",
  "How does he ensure code quality & security?",
];

const INTENT_RULES = [
  {
    id: "phone",
    keywords: [
      "number",
      "phone",
      "mobile",
      "call",
      "whatsapp",
      "wa",
      "contact number",
      "telephone",
      "ring",
    ],
    build: () => ({
      text: `You can reach Vignesh directly by phone or WhatsApp:\n• Phone: ${PROFILE.phone}\n• Location & Hours: ${PROFILE.location} (IST / UTC+5:30)`,
      bullets: [
        "Available for recruiter calls, technical interviews & freelance project discussions.",
      ],
      links: [
        { label: `Call ${PROFILE.phone}`, href: `tel:${PROFILE.phone.replace(/\s+/g, "")}`, external: false },
        { label: "Chat on WhatsApp", href: PROFILE.whatsappUrl, external: true },
      ],
      actionLabel: "Go to Contact Section",
      actionHref: "#contact",
    }),
  },
  {
    id: "email",
    keywords: ["email", "mail", "gmail", "e-mail", "inbox", "write to him"],
    build: () => ({
      text: `Vignesh's direct email is ${PROFILE.email}.`,
      bullets: [
        `Phone / WhatsApp: ${PROFILE.phone}`,
        "Typical use: full-time interview scheduling, freelance quotes, or architecture inquiries.",
      ],
      links: [
        { label: `Email ${PROFILE.email}`, href: `mailto:${PROFILE.email}`, external: false },
      ],
      actionLabel: "Open Inquiry Form",
      actionHref: "#contact",
    }),
  },
  {
    id: "location",
    keywords: [
      "location",
      "where",
      "address",
      "city",
      "coimbatore",
      "tamil nadu",
      "india",
      "timezone",
      "remote",
      "relocate",
      "relocation",
      "bangalore",
      "bengaluru",
      "chennai",
      "hyderabad",
      "hydrabad",
      "onsite",
      "on-site",
      "hybrid",
      "wfo",
      "map",
      "maps",
    ],
    build: () => ({
      text: `Vignesh is currently based in ${PROFILE.location} (${PROFILE.timezone} / IST) and is open to relocating anywhere—including Bengaluru, Chennai, Hyderabad—as well as remote or hybrid roles.`,
      bullets: [
        PROFILE.relocation,
        "Available for on-site/hybrid full-time engineering roles across major tech hubs and worldwide remote freelance projects.",
      ],
      links: [
        { label: "View Google Maps Pin", href: PROFILE.mapsUrl, external: true },
      ],
      actionLabel: "Contact Vignesh",
      actionHref: "#contact",
    }),
  },
  {
    id: "socials",
    keywords: [
      "linkedin",
      "github",
      "git",
      "repo",
      "profile",
      "social",
      "links",
      "portfolio link",
    ],
    build: () => ({
      text: "Here are Vignesh's verified developer & professional links:",
      bullets: [
        "GitHub: github.com/vignesh-B25",
        "LinkedIn: linkedin.com/in/vignesh-b-202391296",
        "Live Product Work: ocrm.inklidox.com",
      ],
      links: [
        { label: "Open GitHub", href: PROFILE.githubUrl, external: true },
        { label: "Open LinkedIn", href: PROFILE.linkedinUrl, external: true },
      ],
    }),
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "pdf", "download", "biodata"],
    build: () => ({
      text: "You can download Vignesh's full PDF resume directly below (includes complete role history, education, and technical breakdown).",
      bullets: [
        "Note: Public portfolio case studies anonymize his current employer under NDA, while the downloadable PDF provides his full resume.",
      ],
      links: [
        {
          label: "Download Resume PDF",
          href: PROFILE.resumePath,
          download: "Vignesh-B-Resume.pdf",
        },
      ],
    }),
  },
  {
    id: "contact_general",
    keywords: [
      "contact",
      "reach",
      "talk",
      "connect",
      "book",
      "meeting",
      "schedule",
      "interview",
      "hire",
      "available",
      "availability",
    ],
    build: () => ({
      text: `Vignesh is currently open to both Full-Time Software/AI Engineering roles (open to relocating anywhere: Bengaluru, Chennai, Hyderabad, or remote) and select Freelance projects.\n• Email: ${PROFILE.email}\n• Phone / WhatsApp: ${PROFILE.phone}\n• Base Location: ${PROFILE.location}`,
      bullets: [
        "Fastest response: WhatsApp or direct email.",
        "You can also submit a project brief or role inquiry right in the Contact section.",
      ],
      links: [
        { label: "WhatsApp Now", href: PROFILE.whatsappUrl, external: true },
        { label: `Email ${PROFILE.email}`, href: `mailto:${PROFILE.email}`, external: false },
      ],
      actionLabel: "Go to Contact Form",
      actionHref: "#contact",
    }),
  },
  {
    id: "pricing",
    keywords: [
      "price",
      "pricing",
      "cost",
      "rate",
      "budget",
      "charge",
      "quote",
      "fees",
      "hourly",
      "package",
    ],
    build: () => ({
      text: "Freelance pricing depends on scope—for example, a promotional poster or business website vs. a full custom web/mobile app with AI/backend integration. Vignesh offers transparent Fixed-Scope Milestones and Monthly Retainers.",
      bullets: DELIVERY_PROCESS.map((p) => `Step ${p.step}: ${p.title} — ${p.detail}`),
      links: [
        { label: "Ask for Quote on WhatsApp", href: PROFILE.whatsappUrl, external: true },
      ],
      actionLabel: "Request a Custom Quote",
      actionHref: "#contact",
    }),
  },
  {
    id: "ai_skills",
    keywords: [
      "ai",
      "llm",
      "slm",
      "python",
      "rag",
      "mcp",
      "agent",
      "agentic",
      "claude",
      "cursor",
      "antigravity",
      "chatbot",
      "model",
      "prompt",
      "eval",
      "openai",
    ],
    build: () => {
      const aiCategory = SKILL_CATEGORIES.find((c) => c.id === "ai");
      return {
        text: "Vignesh builds practical, production-oriented AI systems using Python, LLMs, and Small Language Models (SLMs)—backed by disciplined testing and validation rather than blind code generation.",
        bullets: aiCategory ? aiCategory.items : [],
        actionLabel: "View AI & Tech Stack",
        actionHref: "#skills",
      };
    },
  },
  {
    id: "mobile_and_freelance",
    keywords: [
      "freelance",
      "mobile",
      "app",
      "android",
      "ios",
      "react native",
      "flutter",
      "website",
      "websites",
      "maintenance",
      "maintain",
      "poster",
      "posters",
      "social media",
      "design",
      "custom",
      "service",
      "services",
      "ecommerce",
      "startup",
      "mvp",
    ],
    build: () => ({
      text: "Vignesh helps founders and businesses go from brand visuals to launched web & mobile apps across 4 freelance pillars:",
      bullets: FREELANCE_SERVICES.map((s) => `${s.title} (${s.tag}): ${s.description}`),
      links: [
        { label: "Discuss Your Project on WhatsApp", href: PROFILE.whatsappUrl, external: true },
      ],
      actionLabel: "Explore Services & Process",
      actionHref: "#services",
    }),
  },
  {
    id: "projects_live",
    keywords: [
      "project",
      "projects",
      "work",
      "portfolio",
      "ocrm",
      "inklidox",
      "crm",
      "payroll",
      "hrms",
      "esign",
      "signature",
      "gst",
      "billing",
      "accounting",
      "live",
      "demo",
      "case study",
      "nda",
    ],
    build: () => ({
      text: "Vignesh has engineered 4 production enterprise SaaS platforms across CRM, multi-tenant Payroll/HRMS, Enterprise E-Signature, and GST Billing. OCRM (built at Inklidox Technologies) is publicly live; his current employer's 3 enterprise platforms are presented under NDA.",
      bullets: CASE_STUDIES.map((c) => `${c.title} — ${c.metrics.join(" · ")}`),
      links: [
        { label: "Visit Live OCRM Product", href: "https://ocrm.inklidox.com/", external: true },
      ],
      actionLabel: "Inspect Case Studies",
      actionHref: "#projects",
    }),
  },
  {
    id: "quality_testing_security",
    keywords: [
      "test",
      "testing",
      "qa",
      "quality",
      "playwright",
      "vitest",
      "mocha",
      "rtl",
      "security",
      "tenant",
      "multi-tenant",
      "rbac",
      "abac",
      "jwt",
      "auth",
      "firebase",
      "bug",
      "reliable",
      "trust",
    ],
    build: () => ({
      text: "For engineering teams, Vignesh's strongest differentiator is production reliability: he has contributed 2,600+ automated tests (Mocha, Vitest, React Testing Library, Playwright), hardened multi-tenant isolation, fixed cross-org ID collisions, and implemented JWT RBAC/ABAC and Firebase OTP authentication.",
      bullets: [
        "118+ frontend modules & 50+ REST API controllers shipped",
        "800+ commits & 160+ merged merge requests with peer code reviews",
        "Strict validation using Zod, TypeScript, and automated regression suites",
      ],
      actionLabel: "See Recruiter Highlights",
      actionHref: "#about",
    }),
  },
  {
    id: "databases_backend",
    keywords: [
      "database",
      "db",
      "postgres",
      "postgresql",
      "mongo",
      "mongodb",
      "mysql",
      "redis",
      "sql",
      "backend",
      "api",
      "node",
      "loopback",
      "express",
      "aws",
      "s3",
      "docker",
      "queue",
      "optimization",
      "performance",
    ],
    build: () => ({
      text: "Vignesh is a backend-focused Full-Stack Engineer skilled in Node.js, Express, LoopBack 4, and Python APIs paired with PostgreSQL, MongoDB, MySQL, and Redis.",
      bullets: [
        "Schema design, indexing, query optimization, aggregation pipelines, transactions & connection pooling",
        "Redis real-time web/mobile presence tracking & caching",
        "Queue-based bulk Excel imports, chunked AWS S3 large-file uploads & Dockerized deployments",
      ],
      actionLabel: "Inspect Architecture Diagrams",
      actionHref: "#projects",
    }),
  },
  {
    id: "experience_education",
    keywords: [
      "experience",
      "years",
      "year",
      "how long",
      "background",
      "company",
      "companies",
      "education",
      "degree",
      "college",
      "university",
      "bsc",
      "certification",
      "certificate",
      "great learning",
      "gandhigram",
    ],
    build: () => ({
      text: "Vignesh B has 2+ years of production software engineering experience (Dec 2024 – Present), a B.Sc. in Computer Science from Gandhigram Rural Institute (2021–2024), and a Master Course in Full Stack Web Development from Great Learning.",
      bullets: EXPERIENCE_TIMELINE.map(
        (e) => `${e.role} · ${e.company} (${e.period})`
      ),
      actionLabel: "View Full Timeline",
      actionHref: "#about",
    }),
  },
  {
    id: "why_hire",
    keywords: [
      "why",
      "hire",
      "best",
      "strength",
      "summary",
      "about",
      "who is",
      "tell me",
      "overview",
      "recruiter",
    ],
    build: () => ({
      text: "Why teams and clients choose Vignesh: rare combination of real multi-tenant enterprise SaaS depth (118 modules, 50+ controllers, 2,600+ tests) + modern AI/LLM/SLM & Python capability + cross-platform React Native & Flutter execution.",
      bullets: PROOF_METRICS.map((m) => `${m.value} ${m.label} — ${m.detail}`),
      actionLabel: "Explore Case Studies",
      actionHref: "#projects",
    }),
  },
];

function buildGroundedAnswer(rawInput) {
  const q = rawInput.toLowerCase().trim();
  if (!q) return INTENT_RULES[INTENT_RULES.length - 1].build();

  let bestRule = null;
  let bestScore = 0;

  for (const rule of INTENT_RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (q === kw) {
        score += 10;
      } else if (new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(q)) {
        score += kw.includes(" ") ? 6 : 4;
      } else if (q.includes(kw)) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule && bestScore > 0) {
    return bestRule.build();
  }

  // Honest fallback when question is outside verified portfolio data
  return {
    text: `I don't have a specific verified answer for "${rawInput}" in Vignesh's portfolio data, so I won't guess. You can ask me about his phone/email, AI/LLM/SLM & Python skills, React Native/Flutter apps, OCRM & enterprise case studies, database/testing experience, or freelance services—or message him directly!`,
    bullets: [
      `Email: ${PROFILE.email}`,
      `Phone / WhatsApp: ${PROFILE.phone}`,
    ],
    links: [
      { label: "Ask on WhatsApp", href: PROFILE.whatsappUrl, external: true },
    ],
    actionLabel: "Open Contact Form",
    actionHref: "#contact",
  };
}

const PortfolioAIAssistant = ({ isOpen, onOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! Ask me anything as a recruiter or client—like Vignesh's phone/email, AI/LLM/SLM & Python skills, React Native/Flutter work, enterprise testing & databases, or freelance pricing.",
      bullets: [],
      links: [],
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const askQuestion = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildGroundedAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", ...reply },
    ]);
    setInput("");
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="highlight-glow fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold shadow-xl transition hover:scale-105 sm:text-sm"
        style={{
          backgroundColor: "var(--color-highlight)",
          color: "var(--color-highlight-text)",
        }}
      >
        <Sparkles className="h-4 w-4" />
        <span>Ask AI About Vignesh</span>
      </button>
    );
  }

  return (
    <div
      className="surface-card fixed right-4 bottom-4 z-50 flex h-[540px] max-h-[84vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-3xl shadow-2xl"
    >
      {/* Header */}
      <div
        className="flex items-center justify-between border-b px-4 py-3.5"
        style={{
          backgroundColor: "var(--color-secondary)",
          borderColor: "var(--color-border)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--color-highlight-dim)",
              color: "var(--color-highlight)",
            }}
          >
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <p
              className="font-display text-sm font-bold"
              style={{ color: "var(--color-t-primary)" }}
            >
              Vignesh AI Assistant
            </p>
            <p className="font-mono text-[10px]" style={{ color: "var(--color-highlight)" }}>
              Instant verified answers for recruiters &amp; clients
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5"
          style={{ color: "var(--color-t-secondary)" }}
          aria-label="Close AI Assistant"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className="max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm"
              style={
                msg.role === "user"
                  ? {
                      backgroundColor: "var(--color-highlight)",
                      color: "var(--color-highlight-text)",
                    }
                  : {
                      backgroundColor: "var(--color-secondary)",
                      color: "var(--color-t-primary)",
                      border: "1px solid var(--color-border)",
                    }
              }
            >
              <p className="whitespace-pre-line">{msg.text}</p>

              {msg.bullets && msg.bullets.length > 0 && (
                <ul
                  className="mt-2 space-y-1 border-t pt-2 text-xs"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  {msg.bullets.map((b) => (
                    <li key={b} style={{ color: "var(--color-t-secondary)" }}>
                      • {b}
                    </li>
                  ))}
                </ul>
              )}

              {msg.links && msg.links.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {msg.links.map((lnk) => (
                    <a
                      key={lnk.label}
                      href={lnk.href}
                      target={lnk.external ? "_blank" : undefined}
                      rel={lnk.external ? "noreferrer" : undefined}
                      download={lnk.download || undefined}
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition hover:border-[var(--color-highlight)]"
                      style={{
                        backgroundColor: "var(--color-primary)",
                        borderColor: "var(--color-border-strong)",
                        color: "var(--color-highlight)",
                      }}
                    >
                      <span>{lnk.label}</span>
                      {lnk.external && <ExternalLink className="h-3 w-3" />}
                    </a>
                  ))}
                </div>
              )}

              {msg.actionHref && (
                <a
                  href={msg.actionHref}
                  onClick={onClose}
                  className="mt-2 inline-block font-mono text-[11px] font-semibold underline"
                  style={{ color: "var(--color-highlight)" }}
                >
                  {msg.actionLabel} →
                </a>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Quick Prompts */}
      <div
        className="flex gap-1.5 overflow-x-auto border-t px-3 py-2"
        style={{ borderColor: "var(--color-border)" }}
      >
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => askQuestion(prompt)}
            className="shrink-0 rounded-lg border px-2.5 py-1 text-[11px] transition hover:border-[var(--color-highlight)]"
            style={{
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
              color: "var(--color-t-secondary)",
            }}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          askQuestion(input);
        }}
        className="flex items-center gap-2 border-t p-3"
        style={{ borderColor: "var(--color-border)" }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask: phone number, AI/SLM, mobile, OCRM, rates..."
          className="flex-1 rounded-xl border px-3 py-2 text-xs outline-none focus:border-[var(--color-highlight)] sm:text-sm"
          style={{
            backgroundColor: "var(--color-secondary)",
            borderColor: "var(--color-border)",
            color: "var(--color-t-primary)",
          }}
        />
        <button
          type="submit"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition hover:opacity-90"
          style={{
            backgroundColor: "var(--color-highlight)",
            color: "var(--color-highlight-text)",
          }}
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};

export default PortfolioAIAssistant;
