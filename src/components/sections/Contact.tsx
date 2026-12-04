// src/components/sections/Contact.tsx
"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Copy,
  Check,
  MessageCircle,
  Send,
} from "lucide-react";
import { contactInfo } from "../../data/contact";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

type SubmissionState = "idle" | "sending" | "sent" | "error";

const Contact = () => {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [formError, setFormError] = useState("");

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 2000);
    } catch {
      setCopiedType(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmissionState("sending");
    setFormError("");

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
      companyWebsite: String(formData.get("companyWebsite") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        throw new Error(result?.error ?? "Your message could not be sent. Please try again.");
      }

      form.reset();
      setSubmissionState("sent");
    } catch (error) {
      setSubmissionState("error");
      setFormError(error instanceof Error ? error.message : "Your message could not be sent. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 px-6 bg-zinc-50 dark:bg-zinc-950"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Section Header Pill */}
        <div className="flex flex-col items-center mb-6">
          <span className="px-4 py-1.5 rounded-full bg-zinc-200/60 dark:bg-zinc-800 text-xs font-semibold tracking-wider text-zinc-800 dark:text-zinc-300 uppercase border border-zinc-300/40 dark:border-zinc-700">
            Get in touch
          </span>
        </div>

        {/* Section Heading Description */}
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4">
          Let’s build something meaningful
        </h2>
        <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto mb-10">
          Have a project, role, or idea in mind? Send me a note and I’ll get back to you.
        </p>

        {/* Large Interactive Contact Triggers */}
        <div className="flex flex-col items-center gap-6 mb-12">
          {/* Email Row */}
          <div className="flex items-center gap-4 group">
            <Mail className="size-6 md:size-8 text-zinc-500 dark:text-zinc-400" />
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-xl md:text-3xl font-extrabold tracking-tighter text-zinc-950 dark:text-zinc-50 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
            >
              {contactInfo.email}
            </a>
            <button
              onClick={() => handleCopy(contactInfo.email, "email")}
              className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
              aria-label="Copy email address"
            >
              {copiedType === "email" ? (
                <Check size={20} className="text-sky-500" />
              ) : (
                <Copy size={20} />
              )}
            </button>
          </div>

          {/* WhatsApp Row */}
          <div className="flex items-center gap-4 group">
            <MessageCircle className="size-6 md:size-8 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
            <a
              href={`https://wa.me/${contactInfo.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Message ${contactInfo.phone} on WhatsApp`}
              className="text-left text-xl font-extrabold tracking-tighter text-zinc-950 transition-colors hover:text-sky-500 dark:text-zinc-50 dark:hover:text-sky-400 md:text-3xl"
            >
              {contactInfo.phone}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(contactInfo.phone, "phone")}
              className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
              aria-label="Copy phone number"
            >
              {copiedType === "phone" ? (
                <Check size={20} className="text-sky-500" />
              ) : (
                <Copy size={20} />
              )}
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-5 text-left shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8"
        >
          <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">Send a message</h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Your message will be delivered privately to my email.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
              Your name
              <input name="name" autoComplete="name" required maxLength={100} className="min-h-12 rounded-xl border border-zinc-300 bg-white px-4 text-base text-zinc-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
              Email address
              <input name="email" type="email" autoComplete="email" required maxLength={254} className="min-h-12 rounded-xl border border-zinc-300 bg-white px-4 text-base text-zinc-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 sm:col-span-2">
              Subject
              <input name="subject" required maxLength={150} className="min-h-12 rounded-xl border border-zinc-300 bg-white px-4 text-base text-zinc-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 sm:col-span-2">
              Message
              <textarea name="message" required minLength={10} maxLength={5000} rows={5} className="resize-y rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50" />
            </label>
          </div>

          <label aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
            Leave this field empty
            <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
          </label>

          <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={submissionState === "sending"}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-wait disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-sky-300 sm:w-auto"
            >
              <Send size={16} aria-hidden="true" />
              {submissionState === "sending" ? "Sending…" : "Send message"}
            </button>
            <p aria-live="polite" role="status" className="text-sm text-zinc-600 dark:text-zinc-400">
              {submissionState === "sent" && "Thanks — your message has been sent."}
              {submissionState === "error" && formError}
            </p>
          </div>
        </form>

        {/* Secondary Social Interconnectivity Subtitle */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            You may also find me on these platforms:
          </p>
          <div className="flex items-center gap-4 text-zinc-500 dark:text-zinc-400">
            <a
              href={contactInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-500 transition-colors p-2"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href={contactInfo.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-500 transition-colors p-2"
              aria-label="X (Twitter)"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href={contactInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-500 transition-colors p-2"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
