"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

export function ContactForm() {
  const [statusMessage, setStatusMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a recruiter"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    setStatusMessage("Opening your email client with a pre-filled message...");
    window.location.href = `mailto:iamrajaman@gmail.com?subject=${subject}&body=${body}`;
    formRef.current?.reset();
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/10 px-4 py-4 text-sm leading-7 text-emerald-50">
        Best for recruiter outreach, interview coordination, freelance inquiries, and analytics
        project discussions.
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Name</span>
          <input
            required
            name="name"
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-300/35 focus:bg-white/[0.06]"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Email</span>
          <input
            required
            type="email"
            name="email"
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-300/35 focus:bg-white/[0.06]"
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-200">Message</span>
        <textarea
          required
          name="message"
          rows={6}
          className="w-full rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-300/35 focus:bg-white/[0.06]"
          placeholder="Tell Aman about the role, business problem, or analytics challenge."
        />
      </label>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 px-6 py-3 font-medium text-white shadow-[0_14px_40px_rgba(91,140,255,0.32)] hover:-translate-y-1 sm:w-auto"
        >
          Send Message
          <ArrowRight className="h-4 w-4" />
        </button>
        <a href="/aman-raj-resume.pdf" download className="text-sm text-slate-300 hover:text-white">
          Download Resume
        </a>
      </div>
      {statusMessage ? <p className="text-sm text-sky-200">{statusMessage}</p> : null}
    </form>
  );
}
