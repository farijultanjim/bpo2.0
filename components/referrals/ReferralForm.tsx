"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/app/lib/company-contact";
import { CtaButton } from "@/components/ui/CtaButton";

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Business email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Business phone (optional)", type: "tel", autoComplete: "tel", required: false },
  { name: "company", label: "Company name", type: "text", autoComplete: "organization", required: true },
];

const inputClass = "w-full rounded-xl border border-line bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function ReferralForm() {
  const [draft, setDraft] = useState("");

  const prepareDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (name: string) => String(fields.get(name) ?? "").trim();
    const body = [
      `Name: ${value("name")}`,
      `Business email: ${value("email")}`,
      `Business phone: ${value("phone") || "Not provided"}`,
      `Company: ${value("company")}`,
      "",
      "Referral overview",
      value("referral"),
    ].join("\r\n");
    setDraft(body);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("NexG referral partner application")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={prepareDraft} className="grid gap-5 rounded-3xl bg-surface p-5 text-foreground sm:p-8" aria-label="Referral partner application">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(({ name, label, ...input }) => (
          <label key={name} className="grid gap-2 text-sm font-semibold">
            {label}
            <input name={name} {...input} className={inputClass} />
          </label>
        ))}
      </div>
      <label className="grid gap-2 text-sm font-semibold">
        Tell us about your referral
        <textarea name="referral" required maxLength={1000} rows={5} className={inputClass} placeholder="What kind of support might the business need?" />
      </label>
      <p className="text-xs leading-relaxed text-muted" data-skip-text-reveal>
        This opens a draft in your email app. Please leave out the prospect’s personal details until you have their permission to share them.
      </p>
      <div><CtaButton type="submit" magnetic={false}>Open email draft</CtaButton></div>
      {draft && (
        <details className="rounded-xl border border-line p-4 text-sm">
          <summary className="cursor-pointer font-semibold">Email app didn’t open?</summary>
          <p className="mt-2" data-skip-text-reveal>Copy this draft and email it to {CONTACT_EMAIL}.</p>
          <textarea readOnly rows={7} value={draft} aria-label="Your referral email draft" className={`mt-3 ${inputClass}`} />
        </details>
      )}
    </form>
  );
}
