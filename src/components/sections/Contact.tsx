// src/components/sections/Contact.tsx
"use client";

import { useState } from "react";
import {
  Mail,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";
import { contactInfo } from "../../data/contact";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 2000);
    } catch {
      setCopiedType(null);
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
