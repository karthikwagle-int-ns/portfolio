"use client";

import { Check, Copy, Mail, Send, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Modal } from "@/components/ui/Modal";
import { button, iconButton } from "@/components/ui/styles";

const field =
  "w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent";

export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy the email address:", profile.email);
    }
  };

  // No backend: the message is handed to the visitor's own mail app.
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(String(data.get("message")));
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Modal open={open} onClose={onClose} label="Contact Karthik" className="w-full sm:max-w-md">
      <div className="max-h-[92dvh] space-y-4 overflow-y-auto rounded-t-3xl border border-white/10 bg-surface p-6 shadow-2xl sm:rounded-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-extrabold">Let&apos;s talk</h2>
            <p className="text-sm text-muted">Roles, projects or a quick hello.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 hover:bg-white/10">
            <X className="size-5" />
          </button>
        </div>

        <div className="glass flex items-center gap-3 rounded-xl p-3">
          <Mail className="size-5 shrink-0 text-accent" aria-hidden="true" />
          <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate text-sm hover:text-accent">
            {profile.email}
          </a>
          <button type="button" onClick={copy} aria-label="Copy email address" className={iconButton}>
            {copied ? <Check className="size-4 text-emerald-300" /> : <Copy className="size-4" />}
          </button>
          <span role="status" className="sr-only">
            {copied ? "Email copied" : ""}
          </span>
        </div>

        <form onSubmit={send} className="space-y-3">
          <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
          <textarea name="message" required rows={4} placeholder="Your message" aria-label="Your message" className={field} />
          <button type="submit" className={`${button.primary} w-full`}>
            <Send className="size-4" /> Open in email app
          </button>
        </form>

        <div className="grid grid-cols-2 gap-2">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={button.secondary}>
            <LinkedInIcon className="size-4" /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={button.secondary}>
            <GitHubIcon className="size-4" /> GitHub
          </a>
        </div>
      </div>
    </Modal>
  );
}
