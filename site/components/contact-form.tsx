"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { type ContactIntent, budgetRanges, businessSizes, visibleContactServices } from "@/lib/contact";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  businessSize: string;
  budget: string;
  message: string;
  companyWebsite: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  businessSize: "",
  budget: "",
  message: "",
  companyWebsite: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.company.trim()) errors.company = "Enter your company or business name.";
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (form.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a phone number with at least 7 digits.";
  if (!form.service) errors.service = "Choose an option.";
  if (form.message.trim().length < 10) errors.message = "Add a few more details (at least 10 characters).";
  return errors;
}

export function ContactForm({
  intent = "project",
  defaultService = "",
  submitLabel = "Send",
  messageLabel = "Message",
  turnstileSiteKey = "",
}: {
  intent?: ContactIntent;
  defaultService?: string;
  submitLabel?: string;
  messageLabel?: string;
  turnstileSiteKey?: string;
}) {
  const [form, setForm] = useState<FormState>({ ...initial, service: defaultService });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!turnstileSiteKey) return;
    if (document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    document.body.appendChild(script);
  }, [turnstileSiteKey]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("submitting");
    setError("");
    try {
      const turnstileToken =
        document.querySelector<HTMLInputElement>('[name="cf-turnstile-response"]')?.value ?? "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, intent, turnstileToken }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setError(data.error || "Could not send your message. Please try again.");
        return;
      }
      trackEvent("enquiry_submitted", { intent, service: form.service });
      setStatus("success");
      setForm({ ...initial, service: defaultService });
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg border border-blue-200 bg-blue-50 p-6 text-slate-800">
        <p className="font-semibold">Thank you — we have received your {intent === "demo" ? "demo request" : intent === "support" ? "support request" : "project details"}.</p>
        <p className="mt-2 text-sm text-slate-600">Our team will reply by email.</p>
      </div>
    );
  }

  const fieldProps = (key: keyof FormState) => ({
    id: `contact-${key}`,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    className: `${inputClass} ${errors[key] ? "border-red-500" : ""}`,
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required error={errors.name}>
          <input {...fieldProps("name")} autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} />
        </Field>
        <Field label="Company" name="company" required error={errors.company}>
          <input
            {...fieldProps("company")}
            autoComplete="organization"
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" name="email" required error={errors.email}>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </Field>
        <Field label="Phone" name="phone" required error={errors.phone}>
          <input
            {...fieldProps("phone")}
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={intent === "demo" ? "Interested in" : intent === "support" ? "Request type" : "Project type"}
          name="service"
          required
          error={errors.service}
        >
          <select {...fieldProps("service")} value={form.service} onChange={(e) => update("service", e.target.value)}>
            <option value="">Select an option</option>
            {visibleContactServices.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        {intent === "demo" ? (
          <Field label="Team size" name="businessSize">
            <select {...fieldProps("businessSize")} value={form.businessSize} onChange={(e) => update("businessSize", e.target.value)}>
              {businessSizes.map((item) => (
                <option key={item.value || "none"} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>
        ) : intent === "project" ? (
          <Field label="Budget range" name="budget">
            <select {...fieldProps("budget")} value={form.budget} onChange={(e) => update("budget", e.target.value)}>
              {budgetRanges.map((item) => (
                <option key={item.value || "none"} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>
        ) : null}
      </div>
      <Field label={messageLabel} name="message" required error={errors.message}>
        <textarea {...fieldProps("message")} rows={6} value={form.message} onChange={(e) => update("message", e.target.value)} />
      </Field>
      <div className="hidden" aria-hidden>
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={(e) => update("companyWebsite", e.target.value)}
        />
      </div>
      {turnstileSiteKey ? <div className="cf-turnstile max-w-full overflow-x-auto" data-sitekey={turnstileSiteKey} /> : null}
      {status === "error" ? (
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--primary-dark)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#004fb3] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#087bff]/40 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : submitLabel}
      </button>
      <p className="text-xs text-[var(--muted)]">
        We use your details only to respond to this enquiry. See our{" "}
        <a href="/privacy" className="underline">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  required = false,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="block text-sm font-medium text-slate-800">
        {label}
        {required ? (
          <span className="text-red-600" aria-hidden>
            {" "}
            *
          </span>
        ) : null}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p id={`contact-${name}-error`} className="mt-1 text-xs font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-[var(--border)] bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition duration-200 hover:border-slate-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[#087bff]/25";
