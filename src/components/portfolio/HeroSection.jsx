import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import profilePhoto from "../../assets/vignesh-profile.jpg";
import { PROFILE, PROOF_METRICS } from "../../data/portfolioData";

const HeroSection = ({ onOpenAI }) => {
  const [copiedField, setCopiedField] = useState("");
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 1800);
    } catch {
      // Fallback ignored if clipboard permission blocked
    }
  };

  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Hero Content */}
          <div className="space-y-6 lg:col-span-7">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--color-primary)",
                borderColor: "var(--color-border)",
                color: "var(--color-t-secondary)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: "var(--color-highlight)" }}
              />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-4">
              <p
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--color-highlight)" }}
              >
                {PROFILE.name} · {PROFILE.roleHeadline}
              </p>
              <h1
                className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[3.25rem]"
                style={{ color: "var(--color-t-primary)" }}
              >
                Engineering Multi-Tenant{" "}
                <span style={{ color: "var(--color-highlight)" }}>SaaS</span>, Mobile
                Apps &amp;{" "}
                <span style={{ color: "var(--color-highlight)" }}>AI Systems</span>{" "}
                Built for Production.
              </h1>
              <p
                className="max-w-2xl text-base leading-relaxed sm:text-lg"
                style={{ color: "var(--color-t-secondary)" }}
              >
                {PROFILE.subHeadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="highlight-glow inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-95"
                style={{
                  backgroundColor: "var(--color-highlight)",
                  color: "var(--color-highlight-text)",
                }}
              >
                <span>Explore Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition hover:border-[var(--color-highlight)]"
                style={{
                  backgroundColor: "var(--color-primary)",
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-t-primary)",
                }}
              >
                <span>Hire / Book Freelance</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download="Vignesh-B-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition hover:border-[var(--color-border-strong)]"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-t-secondary)",
                }}
              >
                <Download className="h-4 w-4" />
                <span>Resume PDF</span>
              </a>

              <button
                type="button"
                onClick={onOpenAI}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition hover:border-[var(--color-highlight)]"
                style={{
                  backgroundColor: "var(--color-highlight-dim)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-highlight)",
                }}
              >
                <Sparkles className="h-4 w-4" />
                <span>Ask My AI</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 transition hover:border-[var(--color-highlight)]"
                style={{
                  backgroundColor: "var(--color-primary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-t-secondary)",
                }}
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub · vignesh-B25</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 transition hover:border-[var(--color-highlight)]"
                style={{
                  backgroundColor: "var(--color-primary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-t-secondary)",
                }}
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 transition hover:border-[var(--color-highlight)]"
                style={{
                  backgroundColor: "var(--color-primary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-t-secondary)",
                }}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Identity & Quick Contact Card (Evolved from Starter ProfileCard) */}
          <div className="lg:col-span-5">
            <div className="surface-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-4 border-b pb-5" style={{ borderColor: "var(--color-border)" }}>
                <div
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border"
                  style={{ borderColor: "var(--color-border-strong)" }}
                >
                  {/* Natural 3:4 editorial portrait framing */}
                  <img
                    src={profilePhoto}
                    alt="Vignesh B — Software Engineer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <h2
                    className="font-display text-xl font-bold tracking-tight"
                    style={{ color: "var(--color-t-primary)" }}
                  >
                    {PROFILE.name}
                  </h2>
                  <p
                    className="inline-block rounded-md px-2.5 py-1 font-mono text-xs font-medium"
                    style={{
                      backgroundColor: "var(--color-highlight-dim)",
                      color: "var(--color-highlight)",
                    }}
                  >
                    Full-Stack · Mobile · AI/LLM
                  </p>
                  <div
                    className="flex items-center gap-1.5 text-xs"
                    style={{ color: "var(--color-t-muted)" }}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>{istTime ? `${istTime} IST` : "IST (UTC+5:30)"}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 py-4">
                <div
                  className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Mail
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--color-highlight)" }}
                    />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate text-xs font-medium sm:text-sm"
                      style={{ color: "var(--color-t-primary)" }}
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("email", PROFILE.email)}
                    className="shrink-0 rounded-md p-1.5 transition hover:bg-black/10"
                    style={{ color: "var(--color-t-secondary)" }}
                    title="Copy email"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3.5 w-3.5" style={{ color: "var(--color-highlight)" }} />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div
                  className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Phone
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--color-highlight)" }}
                    />
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                      className="truncate text-xs font-medium sm:text-sm"
                      style={{ color: "var(--color-t-primary)" }}
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", PROFILE.phone)}
                    className="shrink-0 rounded-md p-1.5 transition hover:bg-black/10"
                    style={{ color: "var(--color-t-secondary)" }}
                    title="Copy phone number"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-3.5 w-3.5" style={{ color: "var(--color-highlight)" }} />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition hover:border-[var(--color-highlight)]"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--color-highlight)" }}
                    />
                    <span
                      className="truncate text-xs font-medium sm:text-sm"
                      style={{ color: "var(--color-t-primary)" }}
                    >
                      {PROFILE.location}
                    </span>
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: "var(--color-t-muted)" }}
                  />
                </a>
              </div>

                <div
                  className="rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
                  style={{
                    backgroundColor: "var(--color-canvas)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-t-secondary)",
                  }}
                >
                  <span className="font-mono font-semibold" style={{ color: "var(--color-highlight)" }}>
                    RELOCATION:
                  </span>{" "}
                  {PROFILE.relocation}
                </div>
            </div>
          </div>
        </div>

        {/* Proof Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="surface-card rounded-2xl p-4 sm:p-5">
              <p
                className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: "var(--color-highlight)" }}
              >
                {metric.value}
              </p>
              <p
                className="mt-1 text-sm font-semibold"
                style={{ color: "var(--color-t-primary)" }}
              >
                {metric.label}
              </p>
              <p
                className="mt-0.5 text-xs leading-relaxed"
                style={{ color: "var(--color-t-secondary)" }}
              >
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
