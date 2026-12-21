import React from "react";
import {
  ArrowRight,
  Bot,
  Check,
  Globe,
  Palette,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  DELIVERY_PROCESS,
  ENGINEERING_GUARANTEES,
  FREELANCE_SERVICES,
  TESTIMONIALS,
} from "../../data/portfolioData";

const SERVICE_ICONS = {
  "web-mobile-apps": Smartphone,
  "ai-custom-apps": Bot,
  "websites-maintenance": Globe,
  "social-posters": Palette,
};

const ServicesSection = ({ onSelectService }) => {
  return (
    <section id="services" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--color-highlight)" }}
            >
              Freelance &amp; Consulting
            </p>
            <h2
              className="font-display mt-1 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-t-primary)" }}
            >
              Services Built for Outcomes
            </h2>
            <p
              className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--color-t-secondary)" }}
            >
              From cross-platform mobile apps and custom AI-powered software to high-speed websites, maintenance, and promotional posters—transparent scope, weekly demos, and clean handoff.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 self-start rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90 sm:self-auto"
            style={{
              backgroundColor: "var(--color-highlight)",
              color: "var(--color-highlight-text)",
            }}
          >
            <span>Book a Discovery Call</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FREELANCE_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Globe;
            return (
              <div
                key={service.id}
                className="surface-card flex flex-col justify-between rounded-3xl p-6 transition hover:border-[var(--color-highlight)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border"
                      style={{
                        backgroundColor: "var(--color-highlight-dim)",
                        borderColor: "var(--color-border-strong)",
                        color: "var(--color-highlight)",
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className="rounded-md px-2.5 py-1 font-mono text-[11px]"
                      style={{
                        backgroundColor: "var(--color-secondary)",
                        color: "var(--color-t-secondary)",
                      }}
                    >
                      {service.tag}
                    </span>
                  </div>

                  <h3
                    className="font-display mt-4 text-xl font-bold"
                    style={{ color: "var(--color-t-primary)" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: "var(--color-t-secondary)" }}
                  >
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm"
                        style={{ color: "var(--color-t-primary)" }}
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: "var(--color-highlight)" }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="mt-6 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--color-t-muted)" }}
                  >
                    Fixed-Scope or Retainer
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:translate-x-0.5 sm:text-sm"
                    style={{ color: "var(--color-highlight)" }}
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4-Step Delivery Process */}
        <div className="surface-card mt-8 rounded-3xl p-6 sm:p-8">
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--color-highlight)" }}
          >
            How We Work Together
          </p>
          <h3
            className="font-display mt-1 text-xl font-bold sm:text-2xl"
            style={{ color: "var(--color-t-primary)" }}
          >
            4-Step Execution Sprint
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border p-4"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border)",
                }}
              >
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: "var(--color-highlight)" }}
                >
                  STEP {item.step}
                </span>
                <h4
                  className="font-display mt-2 text-base font-bold"
                  style={{ color: "var(--color-t-primary)" }}
                >
                  {item.title}
                </h4>
                <p
                  className="mt-1.5 text-xs leading-relaxed sm:text-sm"
                  style={{ color: "var(--color-t-secondary)" }}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Standards (or Testimonials if populated later) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.length > 0
            ? TESTIMONIALS.map((t) => (
                <div key={t.name} className="surface-card rounded-2xl p-5">
                  <p className="text-sm italic leading-relaxed" style={{ color: "var(--color-t-primary)" }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold" style={{ color: "var(--color-highlight)" }}>
                    {t.name} · {t.role}
                  </p>
                </div>
              ))
            : ENGINEERING_GUARANTEES.map((g) => (
                <div key={g.title} className="surface-card rounded-2xl p-5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--color-highlight)" }}
                    />
                    <h4
                      className="font-display text-sm font-bold"
                      style={{ color: "var(--color-t-primary)" }}
                    >
                      {g.title}
                    </h4>
                  </div>
                  <p
                    className="mt-2 text-xs leading-relaxed sm:text-sm"
                    style={{ color: "var(--color-t-secondary)" }}
                  >
                    {g.detail}
                  </p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
