import React, { useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { FREELANCE_SERVICES, PROFILE } from "../../data/portfolioData";

const ContactSection = ({ preselectedService }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    track: "Freelance Project",
    service: FREELANCE_SERVICES[0].title,
    message: "",
  });
  const [copied, setCopied] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        track: "Freelance Project",
        service: preselectedService,
      }));
    }
  }, [preselectedService]);

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const buildInquiryText = () =>
    [
      `Hi Vignesh,`,
      `Name: ${form.name || "Not specified"}`,
      `Email: ${form.email || "Not specified"}`,
      `Inquiry Type: ${form.track}`,
      form.track === "Freelance Project" ? `Service: ${form.service}` : null,
      `Details: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        text: "Please enter your name, email, and project or role details.",
      });
      return;
    }

    const customEndpoint =
      import.meta.env.VITE_CONTACT_FORM_ENDPOINT || PROFILE.formEndpoint;
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (web3FormsKey || customEndpoint) {
      setSubmitting(true);
      try {
        const targetUrl = web3FormsKey
          ? "https://api.web3forms.com/submit"
          : customEndpoint;
        const payload = web3FormsKey
          ? {
              access_key: web3FormsKey,
              subject: `[${form.track}] ${form.name} — Portfolio Inquiry`,
              from_name: form.name,
              email: form.email,
              track: form.track,
              service:
                form.track === "Freelance Project" ? form.service : "N/A",
              message: form.message,
            }
          : form;

        const res = await fetch(targetUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          setStatus({
            type: "success",
            text: "Message sent! Vignesh will get back to you shortly.",
          });
          setForm((prev) => ({ ...prev, name: "", email: "", message: "" }));
          setSubmitting(false);
          return;
        }
      } catch {
        // Fall through to instant mailto dispatch
      }
      setSubmitting(false);
    }

    const subject = encodeURIComponent(
      `[${form.track}] ${form.name} — Portfolio Inquiry`
    );
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: "success",
      text: "Opened your email client with the pre-filled inquiry! You can also click WhatsApp below for an instant reply.",
    });
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      buildInquiryText() || `Hi Vignesh, I visited your portfolio and would like to connect.`
    );
    window.open(`${PROFILE.whatsappUrl}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--color-highlight)" }}
          >
            Get In Touch
          </p>
          <h2
            className="font-display mt-1 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--color-t-primary)" }}
          >
            Let&apos;s Build Something Exceptional
          </h2>
          <p
            className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--color-t-secondary)" }}
          >
            Hiring for a Full-Stack / AI Engineering role or looking to launch a web app, mobile app, website, or creative campaign? Reach out directly.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-3 lg:col-span-5">
            <div className="surface-card flex items-center justify-between gap-3 rounded-2xl p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: "var(--color-highlight-dim)",
                    borderColor: "var(--color-border-strong)",
                    color: "var(--color-highlight)",
                  }}
                >
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase" style={{ color: "var(--color-t-muted)" }}>
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold hover:underline"
                    style={{ color: "var(--color-t-primary)" }}
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue("email", PROFILE.email)}
                className="rounded-lg border p-2"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-t-secondary)",
                }}
                title="Copy email"
              >
                {copied === "email" ? (
                  <Check className="h-4 w-4" style={{ color: "var(--color-highlight)" }} />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="surface-card flex items-center justify-between gap-3 rounded-2xl p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: "var(--color-highlight-dim)",
                    borderColor: "var(--color-border-strong)",
                    color: "var(--color-highlight)",
                  }}
                >
                  <Phone className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase" style={{ color: "var(--color-t-muted)" }}>
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="block truncate text-sm font-semibold hover:underline"
                    style={{ color: "var(--color-t-primary)" }}
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border p-2 transition hover:border-[var(--color-highlight)]"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-highlight)",
                  }}
                  title="Chat on WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("phone", PROFILE.phone)}
                  className="rounded-lg border p-2"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-t-secondary)",
                  }}
                  title="Copy phone"
                >
                  {copied === "phone" ? (
                    <Check className="h-4 w-4" style={{ color: "var(--color-highlight)" }} />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <a
              href={PROFILE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="surface-card flex items-center justify-between gap-3 rounded-2xl p-4 transition hover:border-[var(--color-highlight)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: "var(--color-highlight-dim)",
                    borderColor: "var(--color-border-strong)",
                    color: "var(--color-highlight)",
                  }}
                >
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase" style={{ color: "var(--color-t-muted)" }}>
                    Location &amp; Relocation
                  </p>
                  <p className="truncate text-sm font-semibold" style={{ color: "var(--color-t-primary)" }}>
                    {PROFILE.location}
                  </p>
                  <p className="truncate text-xs" style={{ color: "var(--color-highlight)" }}>
                    {PROFILE.relocation}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0" style={{ color: "var(--color-t-muted)" }} />
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="surface-card flex items-center justify-center gap-2 rounded-2xl p-3.5 text-sm font-semibold transition hover:border-[var(--color-highlight)]"
                style={{ color: "var(--color-t-primary)" }}
              >
                <Linkedin className="h-4 w-4" style={{ color: "var(--color-highlight)" }} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="surface-card flex items-center justify-center gap-2 rounded-2xl p-3.5 text-sm font-semibold transition hover:border-[var(--color-highlight)]"
                style={{ color: "var(--color-t-primary)" }}
              >
                <Github className="h-4 w-4" style={{ color: "var(--color-highlight)" }} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="surface-card space-y-4 rounded-3xl p-6 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs uppercase"
                  style={{ color: "var(--color-t-secondary)" }}
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex / Hiring Lead / Founder"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-highlight)]"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-t-primary)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs uppercase"
                  style={{ color: "var(--color-t-secondary)" }}
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-highlight)]"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-t-primary)",
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-track"
                  className="mb-1.5 block font-mono text-xs uppercase"
                  style={{ color: "var(--color-t-secondary)" }}
                >
                  Inquiry Type
                </label>
                <select
                  id="contact-track"
                  value={form.track}
                  onChange={(e) => setForm({ ...form, track: e.target.value })}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-highlight)]"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-t-primary)",
                  }}
                >
                  <option value="Freelance Project">Freelance Project</option>
                  <option value="Full-Time Engineering Role">Full-Time Engineering Role</option>
                  <option value="Technical Consultation">Technical Consultation</option>
                </select>
              </div>

              {form.track === "Freelance Project" && (
                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block font-mono text-xs uppercase"
                    style={{ color: "var(--color-t-secondary)" }}
                  >
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-highlight)]"
                    style={{
                      backgroundColor: "var(--color-secondary)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-t-primary)",
                    }}
                  >
                    {FREELANCE_SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.title}>
                        {srv.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs uppercase"
                style={{ color: "var(--color-t-secondary)" }}
              >
                Project Scope or Role Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your timeline, product idea, or engineering role..."
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-highlight)]"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-t-primary)",
                }}
              />
            </div>

            {status.text && (
              <div
                className="rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm"
                style={{
                  backgroundColor:
                    status.type === "error"
                      ? "rgba(239, 68, 68, 0.1)"
                      : "var(--color-highlight-dim)",
                  borderColor:
                    status.type === "error"
                      ? "rgba(239, 68, 68, 0.4)"
                      : "var(--color-highlight)",
                  color:
                    status.type === "error" ? "#f87171" : "var(--color-highlight)",
                }}
              >
                {status.text}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60"
                style={{
                  backgroundColor: "var(--color-highlight)",
                  color: "var(--color-highlight-text)",
                }}
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? "Sending..." : "Send via Email"}</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--color-highlight)]"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-t-primary)",
                }}
              >
                <MessageCircle className="h-4 w-4" style={{ color: "var(--color-highlight)" }} />
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
