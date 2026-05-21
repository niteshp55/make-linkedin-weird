"use client";

import { useState } from "react";
import { ArrowCurly, Burst, Heart, MarkerUnderline, Star } from "./decor";

type Status = "idle" | "loading" | "success" | "error";

export function Signup() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setMessage(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Something went sideways.");
      setStatus("success");
      setMessage(
        data?.message ??
          "You're on the list. We'll email you when the next cohort opens — and not a single time more."
      );
      setEmail("");
      setName("");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Something went sideways."
      );
    }
  }

  return (
    <section
      id="signup"
      className="relative overflow-hidden border-t-2 border-ink bg-ink text-paper"
    >
      <Burst className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 text-pink/30" />
      <Burst className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 text-blue/20" />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-widest text-paper/60">
            Section 07 · Yes / No
          </p>
          <h2 className="mt-4 font-display text-[64px] font-black leading-[0.92] tracking-tight sm:text-[88px] md:text-[112px]">
            Get on the{" "}
            <span className="relative inline-block italic font-light text-pink">
              list
              <MarkerUnderline className="absolute -bottom-2 left-0 h-4 w-full text-yellow" />
            </span>
            .
          </h2>

          <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-paper/80">
            Next cohort opens for ten people. We don&apos;t spam, we
            don&apos;t drip, we don&apos;t &ldquo;nurture sequence&rdquo; you.
            One email when the doors open. That&apos;s the whole arrangement.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Star className="h-7 w-7 text-yellow" />
            <p className="font-hand text-2xl text-yellow">
              ten spots. we mean it. last cohort sold out in 41 hours.
            </p>
          </div>

          <div className="mt-12 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-paper/60 lg:flex">
            <Heart className="h-3 w-3 text-pink" /> built for tired professionals · est. 2025
          </div>
        </div>

        <div className="lg:col-span-5">
          <form
            onSubmit={onSubmit}
            className="relative ink-border bg-paper p-6 text-ink rotate-[1.2deg] md:p-8"
          >
            <span className="absolute -top-3 left-8 inline-block rotate-[-3deg] bg-yellow px-3 py-1 ink-border font-mono text-[10px] font-bold uppercase tracking-widest">
              The form
            </span>
            <p className="font-display text-3xl font-black leading-tight">
              Tell us where to find you.
            </p>
            <p className="mt-2 font-sans text-sm text-ink-soft">
              We&apos;ll email you exactly once when the next cohort opens.
            </p>

            <label className="mt-6 block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                Your name (or what you go by)
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Romina, recovering recruiter"
                className="mt-1 block w-full ink-border bg-cream px-3 py-3 font-sans text-base placeholder:text-ink-soft/50 focus:bg-yellow/40"
              />
            </label>

            <label className="mt-4 block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                Email address (the one you actually read)
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@imaperson.com"
                className="mt-1 block w-full ink-border bg-cream px-3 py-3 font-sans text-base placeholder:text-ink-soft/50 focus:bg-yellow/40"
              />
            </label>

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-6 inline-block w-full ink-border ink-shadow-pink rotate-[-1deg] bg-pink px-5 py-4 font-display text-2xl font-black text-paper hover:rotate-0 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none disabled:opacity-50"
            >
              {status === "loading" ? "Filing your paperwork…" : "Put me on the list →"}
            </button>

            {status === "success" && message && (
              <div
                role="status"
                className="mt-5 ink-border bg-yellow p-4 font-sans text-sm text-ink"
              >
                <p className="font-display text-lg font-black">You&apos;re in.</p>
                <p className="mt-1">{message}</p>
              </div>
            )}
            {status === "error" && message && (
              <div
                role="alert"
                className="mt-5 ink-border bg-pink-soft p-4 font-sans text-sm text-ink"
              >
                <p className="font-display text-lg font-black">Hm. That didn&apos;t go through.</p>
                <p className="mt-1">{message}</p>
              </div>
            )}

            <p className="mt-5 border-t border-ink/15 pt-3 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
              No drip sequence · No sales call · No &ldquo;hey just circling back&rdquo;
            </p>

            <ArrowCurly className="pointer-events-none absolute -right-14 -top-10 hidden h-20 w-20 -rotate-[30deg] text-paper md:block" />
          </form>
        </div>
      </div>
    </section>
  );
}
