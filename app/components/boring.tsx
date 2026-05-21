import { MarkerUnderline, Scribble, Squiggle } from "./decor";

export function Boring() {
  return (
    <section id="boring" className="relative border-t-2 border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-20">
        {/* kicker */}
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
          <span className="ink-border bg-paper px-2 py-1">Section 01 · The Bad News</span>
          <Squiggle className="hidden h-3 w-40 text-ink/40 sm:block" />
        </div>

        <h2 className="mt-6 font-display text-[56px] font-black leading-[0.92] tracking-tight sm:text-[88px] md:text-[120px]">
          LinkedIn is{" "}
          <span className="relative inline-block italic font-light">
            boring
            <MarkerUnderline className="absolute -bottom-2 left-0 h-4 w-full text-blue" />
          </span>
          .
        </h2>
        <p className="mt-4 max-w-2xl font-hand text-3xl leading-tight text-pink">
          Sorry. Someone had to put it in a font this big.
        </p>

        {/* asymmetric magazine columns */}
        <div className="mt-14 grid gap-8 md:grid-cols-12">
          {/* big column */}
          <article className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              Symptom #1 — the chorus
            </p>
            <h3 className="mt-2 font-display text-5xl font-black leading-[0.95] md:text-6xl">
              Everyone sounds like{" "}
              <span className="italic font-light">the same memo.</span>
            </h3>
            <p className="mt-5 max-w-prose font-sans text-lg leading-relaxed text-ink-soft">
              You&apos;ve seen the post. <em>&ldquo;I&apos;m humbled and excited
              to announce…&rdquo;</em> The same five hooks. The same three-act
              vulnerability arc. The same picture of a half-eaten breakfast
              shaped like a metaphor.
            </p>
            <p className="mt-4 max-w-prose font-sans text-lg leading-relaxed text-ink-soft">
              It&apos;s not because people are bad writers. It&apos;s because
              they&apos;re writing in a costume — one that fits nobody and
              flatters fewer.
            </p>
            <p className="mt-6 font-hand text-2xl text-pink">
              the costume is the problem. take it off.
            </p>
          </article>

          {/* two stacked smaller columns */}
          <div className="flex flex-col gap-8 md:col-span-5">
            <article className="ink-border ink-shadow-pink bg-cream p-6 rotate-[1deg]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                Symptom #2 — the freeze
              </p>
              <h3 className="mt-2 font-display text-3xl font-black leading-tight">
                You have thoughts. You also have a panic attack about typing them.
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink-soft">
                What if a coworker reads it? What if a customer reads it? What
                if <em>nobody</em> reads it? (All three are equally terrifying
                and that&apos;s the secret.)
              </p>
            </article>

            <article className="ink-border ink-shadow-blue bg-yellow p-6 rotate-[-1.5deg]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink">
                Symptom #3 — the void
              </p>
              <h3 className="mt-2 font-display text-3xl font-black leading-tight">
                4,812 connections. Zero actual humans.
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink">
                A network is what you have when the people in it would reply to
                a real message at 9pm on a Tuesday. Anything else is a
                spreadsheet.
              </p>
            </article>
          </div>
        </div>

        {/* footer transition */}
        <div className="mt-16 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-display text-2xl italic leading-snug text-ink md:text-3xl">
            Ready to stop posting like a Linkedin-shaped chatbot and start
            posting like, you know.{" "}
            <span className="highlight-yellow not-italic font-black">a person?</span>
          </p>
          <a
            href="#signup"
            className="ink-border ink-shadow rotate-[-1deg] bg-ink px-5 py-3 font-mono text-[12px] font-bold uppercase tracking-widest text-paper hover:bg-pink hover:rotate-0"
          >
            yes please →
          </a>
        </div>

        <Scribble className="mt-12 h-5 w-32 text-ink/30" />
      </div>
    </section>
  );
}
