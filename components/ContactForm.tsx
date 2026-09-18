"use client";

import { useState } from "react";
import { services } from "@/data/services";
import Button from "./Button";
import { CheckIcon } from "./Icons";

export default function ContactForm({
  defaultService,
  compact = false,
}: {
  defaultService?: string;
  compact?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend is wired up yet — replace this with a real submit handler
    // (e.g. an API route or form service) before going live.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-3 border border-line bg-white p-8">
        <div className="flex h-10 w-10 items-center justify-center border border-cyan text-cyan-deep">
          <CheckIcon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg font-semibold text-navy">
          Message received
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">
          Thanks for reaching out. A member of the Temox team will get back to
          you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-line bg-white p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
            placeholder="Your name"
          />
        </Field>
        <Field label="Phone number" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="w-full border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
            placeholder="080X XXX XXXX"
          />
        </Field>
        <Field label="Email address" htmlFor="email" full={compact}>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
            placeholder="you@email.com"
          />
        </Field>
        <Field label="Service you're interested in" htmlFor="service" full={compact}>
          <select
            id="service"
            name="service"
            defaultValue={defaultService ?? ""}
            className="w-full border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </Field>
        <Field label="Message" htmlFor="message" full>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className="w-full border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
            placeholder="Tell us a bit about the project or site"
          />
        </Field>
      </div>

      <Button type="submit" variant="primary" className="mt-6 w-full sm:w-auto">
        Send message
      </Button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
  full,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
